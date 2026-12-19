import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = await mkdtemp(join(tmpdir(), 'dsh-doubao-accounts-'))
process.env.DSH_DOUBAO_DATA_DIR = dir
process.env.DOUBAO_WORK_VAULT = join(dir, 'vault')
process.env.DOUBAO_WORK_CACHE = join(dir, 'cache')
const { AccountManager, normalizeQuotaForUi, cookiesFromCdpResult } = await import('../src/accounts.js')

test.after(async () => { await rm(dir, { recursive: true, force: true }) })

function liveCatalogModels(manager, catalog) {
  return [...catalog].map(([id, model]) => manager._publicModel(id, model, manager.hiddenSet()))
}

function liveResult(manager, catalog) {
  return {
    ok: true,
    source: 'live',
    updatedAt: Date.now(),
    models: liveCatalogModels(manager, catalog),
    catalog,
  }
}

test('logged-out state exposes no hardcoded models and no session', async () => {
  let modelEvents = 0
  const manager = new AccountManager({ onModelsChanged: () => { modelEvents += 1 } })
  const status = await manager.getStatus()
  assert.equal(status.loggedIn, false)
  assert.equal(status.account, null)
  assert.equal(status.login.phase, 'idle')
  assert.equal(status.models.source, 'none')
  assert.equal(status.models.count, 0)

  const quota = await manager.readQuota()
  assert.equal(quota.ok, false)
  assert.equal(quota.code, 'sign_in_required')

  await assert.rejects(() => manager.getSession(), (error) => error.code === 'sign_in_required')
  const publicModels = await manager.getPublicModels()
  assert.equal(publicModels.ok, true)
  assert.equal(publicModels.source, 'none')
  assert.deepEqual(publicModels.models, [])
  assert.equal(modelEvents, 0)
  manager.dispose()
})

test('channel, account and batch controls preserve independent selections across restart', async () => {
  const previous = process.env.DSH_DOUBAO_DATA_DIR
  process.env.DSH_DOUBAO_DATA_DIR = join(dir, 'controls')
  let webCalls = 0, cliCalls = 0
  const acp = { cli: { identity: 'cli-one' }, async models() { cliCalls++; return [{ id:'acp-test', name:'Test · CLI', levels:['high'] }] } }
  const make = async () => {
    const manager = new AccountManager({acp})
    await manager.ensureReady()
    for (const uid of ['a','b']) manager.accounts.set(uid, {uid, name:uid})
    manager.account = manager.accounts.get('a')
    manager.getSession = async () => ({ catalogSource: 'live', async models() { webCalls++; return new Map([['one',{name:'one', levels:{}}],['two',{name:'two', levels:{}}]]) } })
    return manager
  }
  try {
    const m = await make()
    assert.equal((await m.listVisibleModels()).length, 3)
    assert.equal((await m.setModelVisibility(['one','missing'],true)).ok,false)
    assert.equal((await m.listVisibleModels()).length,3)
    assert.equal((await m.setModelVisibility(['one','acp-test'],true)).ok,true)
    assert.equal(await m.findModel('doubao-one'),null)
    assert.equal((await m.setModelLimits('acp-test',{contextWindow:500000,maxTokens:64000})).model.maxTokens,64000)
    await m.switchAccount('b')
    assert.deepEqual((await m.listVisibleModels()).map(x=>x.id),['one','two'])
    await m.setAccess('account',false,'b')
    const before = webCalls
    assert.equal((await m.listVisibleModels()).length,0)
    assert.equal(webCalls,before)
    await m.switchAccount('a')
    assert.equal((await m.switchAccount('b')).ok,false)
    await m.setAccess('cli',false)
    const n = cliCalls
    assert.deepEqual((await m.listVisibleModels()).map(x=>x.id),['two'])
    assert.equal(cliCalls,n)
    await m.setAccess('web',false)
    m.dispose()
    const restored = await make()
    assert.deepEqual(await restored.listVisibleModels(),[])
    assert.equal(restored.publicAccounts().find(a=>a.uid==='b').enabled,false)
    await restored.setAccess('cli',true)
    await restored.setAccess('web',true)
    assert.deepEqual((await restored.listVisibleModels()).map(x=>x.id),['two'])
    await restored.setModelVisibility(['one','acp-test'],false)
    assert.equal((await restored.findModel('acp-test')).maxTokens,64000)
    assert.equal((await restored.listVisibleModels()).length,3)
    restored.dispose()
  } finally { process.env.DSH_DOUBAO_DATA_DIR = previous }
})

test('live catalog replaces baseline and unavailable catalog stays empty', async () => {
  const manager = new AccountManager({ onModelsChanged: () => {} })
  await manager.ensureReady()
  manager.account = { uid: 'u1', name: 'Test', maskedUid: 'u*', savedAt: 1, profile: 'test' }
  const liveCatalog = new Map([
    ['qa-live-only', { name: '实时唯一模型', context: 512000, levels: { low: {}, high: {} }, defaultEffort: 'high', rate: 0.5 }],
  ])
  manager.getSession = async () => ({
    catalogSource: 'live',
    async models() { return liveCatalog },
  })
  const live = await manager.getModels({ force: true })
  assert.equal(live.source, 'live')
  assert.equal(live.models.length, 1)
  assert.equal(live.models[0].id, 'qa-live-only')
  assert.equal(live.models[0].contextWindow, 512000)
  assert.equal(live.models[0].defaultContextWindow, 512000)
  assert.equal(live.models[0].maxTokens, null)

  manager.modelsCache = null
  manager.getSession = async () => ({
    catalogSource: 'baseline',
    async models() { return new Map([['fallback-only', { name: '不应出现', context: 1000, levels: {} }]]) },
  })
  const unavailable = await manager.getModels({ force: true })
  assert.equal(unavailable.source, 'unavailable')
  assert.equal(unavailable.models.length, 0)
  assert.match(unavailable.warning, /没有返回模型目录|没有返回/)

  manager.modelsCache = null
  manager.getSession = async () => ({ async models() { throw new Error('network down') } })
  const failed = await manager.getModels({ force: true })
  assert.equal(failed.source, 'unavailable')
  assert.equal(failed.models.length, 0)
  assert.match(failed.warning, /network down/)
  manager.dispose()
})

test('setModelVisibility persists and emits a model update', async () => {
  let modelEvents = 0
  const manager = new AccountManager({ onModelsChanged: () => { modelEvents += 1 } })
  await manager.ensureReady()
  const catalog = new Map([
    ['seed-lite-7b', { name: '豆包 2.1 Lite', context: 256000, levels: { low: {}, medium: {}, high: {} }, defaultEffort: 'high', rate: 0.01 }],
    ['deepseek-v4-1-flash', { name: 'DeepSeek V4.1 Flash', context: 300000, levels: { low: {}, high: {} }, defaultEffort: 'high', rate: 0.01 }],
  ])
  manager.modelsCache = liveResult(manager, catalog)
  manager.getModels = async () => manager.modelsCache

  const result = await manager.setModelVisibility('seed-lite-7b', true)
  assert.deepEqual(result, { ok: true })
  assert.equal(modelEvents, 1)
  assert.equal((await manager.getPublicModels()).models.find((m) => m.id === 'seed-lite-7b').hidden, true)
  let raw = JSON.parse(await readFile(join(dir, 'settings.json'), 'utf8'))
  assert.deepEqual(raw.hiddenModels, ['seed-lite-7b'])
  const unknown = await manager.setModelVisibility('not-a-model', true)
  assert.equal(unknown.ok, false)
  manager.dispose()
})

test('setModelLimits persists context/max output overrides, updates cache, and can reset', async () => {
  let modelEvents = 0
  const manager = new AccountManager({ onModelsChanged: () => { modelEvents += 1 } })
  await manager.ensureReady()
  const catalog = new Map([
    ['deepseek-v4-1-flash', { name: 'DeepSeek V4.1 Flash', context: 300000, levels: { low: {}, high: {} }, defaultEffort: 'high', rate: 0.01 }],
  ])
  manager.modelsCache = liveResult(manager, catalog)
  manager.getModels = async () => manager.modelsCache

  const saved = await manager.setModelLimits('deepseek-v4-1-flash', { contextWindow: 512000, maxTokens: 32768 })
  assert.equal(saved.ok, true)
  assert.equal(saved.model.contextWindow, 512000)
  assert.equal(saved.model.defaultContextWindow, 300000)
  assert.equal(saved.model.contextOverridden, true)
  assert.equal(saved.model.maxTokens, 32768)
  assert.equal(saved.model.maxTokensOverridden, true)
  assert.equal(modelEvents, 1)
  const raw = JSON.parse(await readFile(join(dir, 'settings.json'), 'utf8'))
  assert.deepEqual(raw.modelOverrides, { 'deepseek-v4-1-flash': { contextWindow: 512000, maxTokens: 32768 } })

  const invalid = await manager.setModelLimits('deepseek-v4-1-flash', { contextWindow: 100 })
  assert.equal(invalid.ok, false)
  const invalidOutput = await manager.setModelLimits('deepseek-v4-1-flash', { maxTokens: 12.5 })
  assert.equal(invalidOutput.ok, false)
  const unknown = await manager.setModelLimits('not-a-model', { maxTokens: 1024 })
  assert.equal(unknown.ok, false)

  const reset = await manager.setModelLimits('deepseek-v4-1-flash', { contextWindow: null, maxTokens: null })
  assert.equal(reset.ok, true)
  assert.equal(reset.model.contextWindow, 300000)
  assert.equal(reset.model.maxTokens, null)
  assert.equal(reset.model.contextOverridden, false)
  assert.equal(reset.model.maxTokensOverridden, false)
  const rawAfter = JSON.parse(await readFile(join(dir, 'settings.json'), 'utf8'))
  assert.deepEqual(rawAfter.modelOverrides, {})

  // A fresh manager loads the persisted overrides and validates bad stored values away.
  await manager.setModelLimits('deepseek-v4-1-flash', { contextWindow: 640000, maxTokens: 16384 })
  manager.dispose()
  const reloaded = new AccountManager({ onModelsChanged: () => {} })
  await reloaded.ensureReady()
  assert.deepEqual(reloaded.settings.modelOverrides, { 'deepseek-v4-1-flash': { contextWindow: 640000, maxTokens: 16384 } })
  reloaded.dispose()
})

test('normalizeQuotaForUi derives progress and checkin rows', () => {
  const windows = normalizeQuotaForUi({
    windows: [
      { name: '订阅额度', amount: 110, limit: 550, display: '110 / 550 积分', resetsAt: '2026-12-19T00:00:00.000Z' },
      { name: '活动赠送', amount: 5, limit: 1500, usedNote: '不足 1%' },
      { name: '每日签到（今日未签 · 可领 200 额度）', usedNote: '请去豆包电脑版签' },
      { name: '活动赠送 · 体验卡', amount: 3, limit: undefined, display: '剩 3 次' },
    ],
  })
  assert.equal(windows[0].kind, 'quota')
  assert.equal(windows[0].used, 20)
  assert.equal(windows[1].used, 0)
  assert.equal(windows[2].kind, 'checkin')
  assert.equal(windows[2].display, '今日未签 · 可领 200 额度')
  assert.equal(windows[2].checkin.note, '请去豆包电脑版签')
  assert.equal(windows[3].kind, 'quota')
  assert.equal(windows[3].used, undefined)
})

test('cookiesFromCdpResult unwraps the { cookies, port, browser } envelope from the debug port', () => {
  const cookies = [{ name: 'sessionid', value: 'redacted' }]
  assert.deepEqual(cookiesFromCdpResult({ cookies, port: 25386, browser: 'Edg/155' }), cookies)
  assert.deepEqual(cookiesFromCdpResult(cookies), cookies)
  assert.deepEqual(cookiesFromCdpResult(undefined), [])
  assert.deepEqual(cookiesFromCdpResult({ cookies: null }), [])
})

test('ACP models merge into catalog without a web account and keep local transport', async () => {
  let probes = 0
  const acp = {
    installed: () => true,
    async models() { probes += 1; return [{ modelId: 'kimi-cli', name: 'Kimi K3.1 Pro' }] },
    publicModels: () => [{ id: 'acp-kimi-cli', name: 'Kimi K3.1 Pro · ACP', transport: 'acp', acpModelId: 'kimi-cli', code: 'doubao-cli' }],
    status: () => ({ installed: true, executable: 'C:/doubao.exe', count: 1, ready: true, probed: true, updatedAt: Date.now(), error: null, loginRequired: false, autoApprove: true }),
  }
  const manager = new AccountManager({ acp, onModelsChanged: () => {} })
  const status = await manager.getStatus()
  assert.equal(status.loggedIn, false)
  assert.equal(status.acp.installed, true)
  const result = await manager.getModels({ force: true })
  assert.equal(result.source, 'live')
  assert.equal(result.models.length, 1)
  const model = result.models[0]
  assert.equal(model.id, 'acp-kimi-cli')
  assert.equal(model.transport, 'acp')
  assert.deepEqual(model.modalities, ['text'])
  assert.equal(model.localFiles, true)
  assert.equal(model.rate, '本机 CLI')
  assert.equal(model.contextWindow, 256000)
  assert.deepEqual(model.levels, [])
  assert.equal(probes, 1)
  assert.deepEqual((await manager.getPublicModels()).acp.count, 1)
  const hidden = await manager.setModelVisibility('acp-kimi-cli', true)
  assert.equal(hidden.ok, true)
  assert.equal(manager.modelsCache.models[0].hidden, true)
  await manager.setModelVisibility('acp-kimi-cli', false)
  manager.dispose()
})

test('ACP unavailable state is reported when CLI is installed but has no models', async () => {
  const acp = {
    installed: () => true,
    async models() { return [] },
    publicModels: () => [],
    status: () => ({ installed: true, executable: 'C:/doubao.exe', count: 0, ready: false, probed: true, updatedAt: Date.now(), error: 'login_required: 当前未登录', loginRequired: true, autoApprove: true }),
  }
  const manager = new AccountManager({ acp })
  const result = await manager.getModels({ force: true })
  assert.equal(result.source, 'unavailable')
  assert.deepEqual(result.models, [])
  assert.match(result.warning, /ACP|CLI|登录/i)
  manager.dispose()
})

test('saved web accounts survive switching and restart; removal affects only the selected credential', async () => {
  const manager = new AccountManager({ fetcher: async (_url, init) => {
    const user_id_str = init.headers.Cookie.includes('test-a') ? '123456' : '456789'
    return Response.json({ data: { user_id_str, screen_name: `test-${user_id_str}` } })
  } })
  // Avoid scheduling a network catalog sync: only the two mocked identity checks matter.
  manager.getModels = async () => liveResult(manager, new Map())
  await manager.ensureReady()
  assert.equal(manager.settings.toolMode, 'dsh')
  assert.equal(manager.settings.nativeToolPolicy, 'allow')
  assert.equal(manager.settings.cliActivityDisplay, 'native')
  const overrides = structuredClone(manager.settings.modelOverrides)
  for (const value of ['test-a', 'test-b']) {
    await manager.completeLogin([{ name: 'sessionid', value, domain: '.doubao.com', path: '/' }])
  }
  const status = await manager.getStatus()
  assert.equal(status.account.uid, '456789')
  assert.deepEqual(status.accounts.map(a => a.uid).sort(), ['123456', '456789'])
  assert.ok(status.accounts.every(a => a.maskedUid.includes('*') && a.name && a.savedAt))
  assert.doesNotMatch(JSON.stringify(status), /test-a|test-b|sessionid|clientInfo|cookieCount/)
  assert.equal((await manager.switchAccount('123456')).account.uid, '123456')
  assert.equal((await manager.removeSavedAccount('../123456')).ok, false)
  manager.dispose()
  const restored = new AccountManager({ fetcher: async () => { throw new Error('offline only') } })
  const snapshot = await restored.getStatus()
  assert.equal(snapshot.accounts.length, 2)
  assert.equal(snapshot.account.uid, '123456')
  assert.deepEqual(restored.settings.modelOverrides, overrides)
  assert.equal((await restored.logout()).account.uid, '456789')
  assert.equal((await restored.switchAccount('123456')).ok, false)
  assert.equal((await restored.removeSavedAccount('456789')).account, null)
  assert.deepEqual((await restored.getStatus()).accounts, [])
  restored.dispose()
})

test('switching web account discards stale quota and catalog, leaving the new refresh intact', async () => {
  const manager = new AccountManager()
  await manager.ensureReady()
  await manager.setAccount({ uid: 'old' })
  manager.accounts.set('next', { uid: 'next' })
  const oldCatalog = Promise.withResolvers(), newCatalog = Promise.withResolvers(), summary = Promise.withResolvers()
  const oldStarted = Promise.withResolvers(), quotaStarted = Promise.withResolvers(), newStarted = Promise.withResolvers()
  manager.getSession = async () => manager.account.uid === 'old' ? {
    catalogSource: 'live',
    models() { oldStarted.resolve(); return oldCatalog.promise },
    json() { quotaStarted.resolve(); return summary.promise },
  } : { catalogSource: 'live', models() { newStarted.resolve(); return newCatalog.promise } }
  const stale = manager.getModels(), quota = manager.readQuota()
  await Promise.all([oldStarted.promise, quotaStarted.promise])
  await manager.switchAccount('next')
  const current = manager.getModels()
  await newStarted.promise
  const refresh = manager.modelsRefresh
  oldCatalog.resolve(new Map([['old-model', {}]]))
  summary.resolve({})
  assert.equal((await quota).code, 'account_changed')
  assert.deepEqual((await stale).models, [])
  assert.equal(manager.modelsRefresh, refresh)
  newCatalog.resolve(new Map([['next-model', { name: 'next', levels: { high: {} }, defaultEffort: 'high', context: 256000 }]]))
  assert.equal((await current).models[0].id, 'next-model')
  assert.equal(manager.modelsCache.models[0].id, 'next-model')
  await manager.setAccount(null)
  manager.dispose()
})
