import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AcpClient } from '../src/magpie/acp.mjs'
import { attachPage } from '../src/magpie/cdp.mjs'
import { parseModels, parseSsrModels, fallbackModels, markFellBack } from '../src/magpie/models.mjs'
import { AcpManager } from '../src/acp.js'

const model = (key, name, extra = {}) => ({
  item_id: 10001, model_item_key: key, name, agent_mode: 1,
  conversation_mode_list: ['office', 'creation'],
  model_extra_params: { total_window_size: String(extra.context ?? 300000), memory_profile: '300k_230' },
  reasoning_effort_config: { default_level: 5, option_list: [3, 4, 5].map(level => ({ level, name: String(level) })) },
})
const menu = models => ({ data: { modeSelectData: { menuConfV2: { mode_list: { item_list: [
  { mode_id: '1', agent_mode: 2, default_conversation_mode: 'chat', model_list: { item_list: [] } },
  { mode_id: '3', agent_mode: 1, default_conversation_mode: 'office', model_list: { item_list: models } },
] } } } } })

test('0.5.8: markFellBack attaches real fallback reason to baseline list', () => {
  const list = [{ id: 'baseline' }]
  assert.equal(markFellBack(list, '豆包工作的模型列表没取到：连接超时'), list)
  assert.equal(list[Symbol.for('magpie.fellBack')], true)
  assert.equal(list[Symbol.for('magpie.fellBackWhy')], '豆包工作的模型列表没取到：连接超时')
})

test('0.5.8: 1M context declarations and known-model boundaries survive DSH bundle', () => {
  const parsed = parseModels(menu([
    model('person-deepseek-v4-1-flash-261017', 'DeepSeek V4.1 Flash'),
    model('person-glm-5-4', 'GLM 5.4'),
    model('person-kimi-k3-1-pro-261111', 'Kimi K3.1 Pro'),
    model('person-mimo-v2-6-pro', 'MiMo V2.6 Pro'),
    model('person-deepseek-v4-1-flash-261017', 'Duplicate key for another branch'),
  ]))
  for (const id of ['deepseek-v4-1-flash', 'glm-5-4', 'kimi-k3-1-pro']) {
    assert.equal(parsed.get(id).context, 1_000_000, id)
    assert.equal(parsed.get(id).memoryProfileKey, '1m', id)
  }
  assert.equal(parsed.get('mimo-v2-6-pro').context, 300_000)
  assert.equal(parsed.get('mimo-v2-6-pro').memoryProfileKey, undefined)
  assert.ok(fallbackModels().size > 0)
})

test('0.5.8: SSR parser accepts menuConfV2 placed directly on the page', () => {
  const conf = { mode_list: { item_list: [
    { mode_id: '3', agent_mode: 1, default_conversation_mode: 'office', model_list: { item_list: [
      model('person-glm-5-4', 'GLM 5.4'),
    ] } },
  ] } }
  const html = `<html><script>window.__INITIAL__={"menuConfV2":${JSON.stringify(conf)}};</script></html>`
  const parsed = parseSsrModels(html)
  assert.ok(parsed)
  assert.equal(parsed.get('glm-5-4')?.context, 1_000_000)
})

test('0.6.0-rc.2: attachPage rejects a debug port without a page target', async () => {
  const original = globalThis.fetch
  try {
    globalThis.fetch = async () => ({ json: async () => [{ type: 'service_worker' }] })
    await assert.rejects(attachPage(9222), /没有可用的页面/)
  } finally { globalThis.fetch = original }
})

test('0.6.0-rc.2: AcpClient reuses an already-open session without another session/load', async () => {
  const client = new AcpClient({ exe: process.execPath, idleMs: 0 })
  const calls = []
  let next = 1
  client.ensureStarted = async () => {}
  client.capabilities = { loadSession: true }
  client.request = async (method, params) => {
    calls.push([method, params.sessionId])
    if (method === 'session/new') return { sessionId: `s${next++}` }
    return { sessionId: params.sessionId, loaded: true }
  }
  const created = await client.newSession('/tmp')
  assert.equal(created.sessionId, 's1')
  const again = await client.loadSession('s1', '/tmp')
  assert.deepEqual(again, { sessionId: 's1', alreadyOpen: true })
  assert.deepEqual(calls, [['session/new', undefined]], 'same-process reuse must not request session/load')
  await client.loadSession('old-session', '/tmp')
  assert.deepEqual(calls.at(-1), ['session/load', 'old-session'])
  assert.equal(client.openSessions.has('old-session'), true)
  client.stop()
  assert.equal(client.openSessions.size, 0, 'stopping process clears open sessions')
  await client.loadSession('old-session', '/tmp')
  assert.equal(calls.filter(([method]) => method === 'session/load').length, 2, 'a new process may load it again')
})

test('0.1.11: native CLI permission asks live DSH policy and does not bypass it', async () => {
  const requests = []
  const manager = new AcpManager({
    exe: process.execPath,
    onPermission: async request => {
      requests.push(request)
      return { outcome: { outcome: 'selected', optionId: 'allow-once' } }
    },
  })
  const controller = new AbortController()
  const turn = { sessionKey: 'session-1', cwd: '/workspace', acpId: 'acp-1', signal: controller.signal }
  const params = {
    sessionId: 'acp-1',
    toolCall: { toolCallId: 't1', kind: 'execute', title: 'Run tests', rawInput: { command: 'npm test' } },
    options: [{ kind: 'allow_once', optionId: 'allow-once' }, { kind: 'reject_once', optionId: 'reject-once' }],
  }
  const result = await manager.permission({ turn, acpId: 'acp-1' }, params)
  assert.equal(result.outcome.optionId, 'allow-once')
  assert.equal(requests.length, 1)
  assert.equal(requests[0].sessionKey, 'session-1')
  assert.equal(requests[0].cwd, '/workspace')
  assert.equal(requests[0].toolCall.toolCallId, 't1')
  const denied = new AcpManager({ exe: process.execPath })
  assert.equal((await denied.permission({ turn, acpId: 'acp-1' }, params)).outcome.outcome, 'cancelled')
})
