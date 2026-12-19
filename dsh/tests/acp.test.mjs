import test from 'node:test'
import assert from 'node:assert/strict'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { AcpManager } from '../src/acp.js'
import { createDoubaoAdapterClass, ROUTE } from '../src/adapter.js'
import { parseSseEvents } from '../src/conversion.js'

const here = dirname(fileURLToPath(import.meta.url))
const fixture = join(here, 'fixtures', 'fake-acp-agent.mjs')

const fakeModels = [
  { modelId: '9', name: 'Numeric', levels: ['low', 'high'], defaultEffort: 'low', contextWindow: 512000 },
  { modelId: 'person-abc-261017', name: 'ABC', levels: [] },
  { modelId: 'abc', name: 'ABC', levels: [] },
]
const request = { sessionKey: 's1', model: 'acp-9', rawModelId: '9', prompt: 'probe', cwd: tmpdir() }

async function runtime(t, { args = [], ...options } = {}) {
  process.env.FAKE_ACP_MODELS = JSON.stringify(fakeModels)
  const cli = {
    models: async () => fakeModels,
    status: () => ({ installed: true, loggedIn: true, version: 'fake', qrDataUrl: 'secret' }),
  }
  const acp = new AcpManager({ cli, exe: process.execPath, args: [fixture, ...args], ...options })
  t.after(() => acp.dispose())
  await acp.models({ force: true })
  return acp
}

async function run(acp, patch = {}) {
  const response = await acp.chat({ ...request, ...patch })
  if (!response.ok) throw new Error((await response.json()).error.code)
  const events = await Array.fromAsync(parseSseEvents(response.body))
  const failed = events.find(event => event.error)
  if (failed) throw Object.assign(new Error(failed.error.message || failed.error.code), { code: failed.error.code })
  return events.map(e => e.choices[0]?.delta?.content ?? '').join('')
}

test('CLI catalog aliases retain raw IDs and never export login QR material', async t => {
  const acp = await runtime(t)
  assert.equal(acp.status().autoApprove, false)
  assert.equal('qrDataUrl' in acp.status(), false)
  const models = acp.publicModels()
  assert.ok(models.every(m => m.name.endsWith(' · CLI')))
  assert.equal(new Set(models.map(m => m.id)).size, 3)
  assert.deepEqual(models.map(m => m.acpModelId), fakeModels.map(m => m.modelId))
  assert.equal(models[0].contextWindow, 1000000)
  assert.deepEqual(models[0].levels, ['low', 'high'])
  assert.equal(models[0].defaultEffort, 'low')
  await assert.rejects(run(acp, { rawModelId: 'abc' }), /不符|变化/)
  await assert.rejects(run(acp, { effort: 'max' }), /推理档位/)
  await assert.rejects(run(acp, { sessionKey: '' }), /会话/)
  await assert.rejects(run(acp, { cwd: 'relative' }), /工作目录/)
})

test('native CLI reuses one ACP conversation, switches model/effort in place, isolates sessions and denies filesystem RPC', async t => {
  const acp = await runtime(t)
  const first = JSON.parse(await run(acp, { prompt: 'fs-check' }))
  assert.equal(first.model, '9')
  assert.equal(first.effort, 'low')
  assert.deepEqual(first.clientCapabilities.fs, { readTextFile: false, writeTextFile: false })
  assert.equal(first.read.code, -32601)
  assert.equal(first.write.code, -32601)
  const second = JSON.parse(await run(acp))
  assert.equal(second.turn, 2)
  assert.equal(second.pid, first.pid)
  const third = JSON.parse(await run(acp, { effort: 'high' }))
  assert.equal(third.effort, 'high')
  assert.equal(third.pid, second.pid)
  assert.equal(third.turn, 3)
  for (const patch of [{ sessionKey: 's2' }, { cwd: here }]) {
    const otherSession = JSON.parse(await run(acp, patch))
    assert.equal(otherSession.turn, 1)
    assert.notEqual(otherSession.pid, first.pid)
  }
  const other = acp.publicModels()[1]
  const switched = JSON.parse(await run(acp, { model: other.id, rawModelId: other.acpModelId }))
  assert.equal(switched.model, 'person-abc-261017')
  assert.equal(switched.pid, first.pid)
})

test('CLI rejects mismatched model, effort and unsafe permission acknowledgements', async t => {
  for (const [flag, code] of [['--report-model', 'acp_model_mismatch'], ['--report-effort', 'invalid_reasoning_effort'], ['--report-mode', 'acp_unsafe_mode']]) {
    const acp = await runtime(t, { args: [flag, 'unexpected'] })
    await assert.rejects(run(acp), new RegExp(code))
  }
})

test('AcpManager binds reverse MCP server to a chat step and releases its lease with the turn', async t => {
  const entered = [], released = []
  const bridge = {
    enter: (route, request) => { entered.push({ route, ...request }); return { route, schemas: [{ name: 'read', inputSchema: { type: 'object' } }], inFlight: 0, signal: request.signal } },
    serverConfig: async route => [{ name: 'dsh_tools', command: process.execPath, args: ['bridge'], env: [{ name: 'ROUTE', value: route }] }],
    release: route => released.push(route),
  }
  const acp = await runtime(t, { bridge })
  const tools = [{ name: 'read', description: 'Read a file', parameters: { type: 'object', properties: { path: { type: 'string' } } } }]
  const reply = JSON.parse(await run(acp, { prompt: 'probe', tools, system: 'DSH 系统上下文', purpose: 'chat' }))
  assert.deepEqual(reply.mcpServers, ['dsh_tools'])
  assert.equal(reply.systemPrompt.mode, 'override')
  assert.match(reply.systemPrompt.content[0].text, /^DSH 系统上下文/)
  assert.match(reply.systemPrompt.content[0].text, /DSH 工具桥/)
  assert.match(reply.systemPrompt.content[0].text, /需要审批的 CLI 原生写\/执行请求会被拒绝/)
  assert.equal(entered.length, 1)
  assert.deepEqual(entered[0].tools, tools)
  assert.equal(released.length, 1)
})

test('auxiliary model calls keep separate native sessions and do not block the active chat', { timeout: 5000 }, async t => {
  const acp = await runtime(t)
  const controller = new AbortController()
  const main = await acp.chat({ ...request, prompt: 'hang', purpose: 'chat', signal: controller.signal })
  const aux = JSON.parse(await run(acp, { prompt: 'probe', purpose: 'session-title', system: '只生成简短标题' }))
  assert.equal(aux.turn, 1)
  assert.equal(aux.systemPrompt.mode, 'override')
  assert.equal(aux.systemPrompt.content[0].text, '只生成简短标题')
  controller.abort()
  assert.equal(await main.text(), '')
})

test('dynamic tool-set changes reconnect MCP with the new catalog while preserving the native conversation', async t => {
  const entered = [], released = []
  const bridge = {
    enter: (route, request) => {
      entered.push({ route, ...request })
      return { route, schemas: request.tools.map(tool => ({ name: tool.name, description: tool.description, inputSchema: tool.parameters })), inFlight: 0, signal: request.signal }
    },
    serverConfig: async route => [{ name: 'dsh_tools', command: process.execPath, args: ['bridge'], env: [{ name: 'ROUTE', value: route }] }],
    release: route => released.push(route),
  }
  const acp = await runtime(t, { bridge })
  const read = { name: 'read', description: 'Read', parameters: { type: 'object', properties: {} } }
  const extra = { name: 'team_task_create', description: 'Create team task', parameters: { type: 'object', properties: {} } }
  const first = JSON.parse(await run(acp, { prompt: 'probe', tools: [read] }))
  assert.equal(first.loaded, false)
  const second = JSON.parse(await run(acp, { prompt: 'probe', tools: [read] }))
  assert.equal(second.pid, first.pid)
  assert.equal(second.turn, 2)
  const third = JSON.parse(await run(acp, { prompt: 'probe', tools: [read, extra] }))
  assert.notEqual(third.pid, second.pid)
  assert.equal(third.loaded, true)
  assert.deepEqual(third.mcpServers, ['dsh_tools'])
  assert.deepEqual(entered.map(entry => entry.tools.length), [1, 1, 2])
  const fourth = JSON.parse(await run(acp, { prompt: 'probe', tools: [read, extra] }))
  assert.equal(fourth.pid, third.pid)
  assert.equal(fourth.turn, 2)
  const fifth = JSON.parse(await run(acp, { prompt: 'probe', tools: [read, extra], system: '新的 DSH 系统提示' }))
  assert.notEqual(fifth.pid, fourth.pid)
  assert.equal(fifth.loaded, true)
  assert.equal(fifth.systemPrompt.mode, 'override')
  assert.match(fifth.systemPrompt.content[0].text, /^新的 DSH 系统提示/)
  assert.equal(released.length, 5)
})

test('restart only uses session/load when the ACP peer advertised it', async t => {
  for (const load of [true, false]) {
    const acp = await runtime(t, { args: load ? [] : ['--no-load', '1'] })
    await run(acp)
    const entry = [...acp.pool.values()][0]
    entry.client.stop()
    assert.equal(JSON.parse(await run(acp)).loaded, load)
  }
})

test('hybrid mode lets read-only native activity through, denies approval-required native requests, and keeps MCP bridge calls', async t => {
  const acp = await runtime(t)
  assert.equal(await run(acp, { prompt: 'write' }), 'WRITE_DENIED')
  const activities = []
  let observed = false
  const allowed = await runtime(t, { nativeToolPolicy: 'allow', onActivity: event => activities.push(event) })
  assert.equal(await run(allowed, { prompt: 'write' }), 'WRITE_DENIED')
  assert.equal(await run(allowed, { prompt: 'mcp-write', onToolActivity: () => { observed = true } }), 'MCP_OK')
  assert.equal(observed, true)
  assert.ok(activities.length >= 4)
  assert.ok(activities.some(event => event.update.status === 'completed' && event.sessionKey === 's1'))
  const strict = await runtime(t, { nativeToolPolicy: 'block' })
  await assert.rejects(run(strict, { prompt: 'write' }), error => error.code === 'cli_native_tool_blocked' && /Write/.test(error.message))
})

test('approval-exempt native read/search activity succeeds by default and aborts only in strict bridge mode', async t => {
  process.env.FAKE_ACP_MODE = 'native-activity'
  try {
    const activities = []
    const acp = await runtime(t, { onActivity: event => activities.push(event) })
    assert.equal(await run(acp, { prompt: 'hello' }), '你好')
    assert.ok(activities.some(event => event.update.status === 'in_progress' && event.update.kind === 'read'))
    assert.ok(activities.some(event => event.update.status === 'completed'))
    const strict = await runtime(t, { nativeToolPolicy: 'block' })
    await assert.rejects(run(strict, { prompt: 'hello' }), error => error.code === 'cli_native_tool_blocked' && /Read/.test(error.message))
    const entry = [...strict.pool.values()][0]
    assert.equal(entry.sessionId, null)
    assert.equal(entry.turn, null)
    assert.equal(entry.client.child, null)
  } finally {
    delete process.env.FAKE_ACP_MODE
  }
})

test('per-turn trace observer receives real ACP thought and answer chunks, not synthetic reasoning', async t => {
  const observed = []
  const acp = await runtime(t)
  assert.equal(await run(acp, { prompt: 'hello', onTraceActivity: event => observed.push(event) }), '你好')
  const types = observed.map(event => event.update?.sessionUpdate)
  assert.ok(types.includes('agent_thought_chunk'))
  assert.ok(types.includes('agent_message_chunk'))
  assert.equal(observed.find(event => event.update?.sessionUpdate === 'agent_thought_chunk').update.content.text, '准备')
  assert.equal(observed.filter(event => event.update?.sessionUpdate === 'agent_message_chunk').map(event => event.update.content.text).join(''), '你好')
  assert.equal(types.includes('tool_call'), false)
  assert.ok(observed.every(event => event.sessionKey === 's1'))
})

test('abort, reader cancellation and account reset release pending ACP requests', { timeout: 5000 }, async t => {
  const acp = await runtime(t)
  const controller = new AbortController()
  const response = await acp.chat({ ...request, prompt: 'hang', signal: controller.signal })
  await assert.rejects(run(acp), /正在执行/)
  controller.abort()
  assert.equal(await response.text(), '')
  const next = await acp.chat({ ...request, prompt: 'hang' })
  await next.body.cancel()
  const last = await acp.chat({ ...request, prompt: 'hang' })
  acp.reset()
  assert.equal(await last.text(), '')
  assert.deepEqual(acp.publicModels(), [])
  assert.equal(acp.pool.size, 0)
})

class FakeLlmAdapter {}
class FakeLlmError extends Error {
  constructor(message, code, options = {}) {
    super(message)
    this.failure = { message, code, ...(options.status ? { status: options.status } : {}) }
  }
}

test('AcpManager discovers models from the ACP agent and adapter streams local CLI replies', async () => {
  process.env.FAKE_ACP_MODELS = JSON.stringify([
    { modelId: 'kimi-cli', name: 'Kimi K3.1 Pro' },
    { modelId: 'glm-cli', name: 'GLM 5.3' },
  ])
  delete process.env.FAKE_ACP_MODE
  const acp = new AcpManager({ exe: process.execPath, args: [fixture], fallbackCwd: tmpdir() })
  try {
    const raw = await acp.models({ force: true })
    assert.equal(raw.length, 2)
    const status = acp.status()
    assert.equal(status.installed, true)
    assert.equal(status.ready, true)
    assert.equal(status.count, 2)
    const pub = acp.publicModels()
    assert.deepEqual(pub.map((m) => m.id), ['acp-kimi-cli', 'acp-glm-cli'])
    assert.equal(pub[0].transport, 'acp')

    const visible = pub.map((m) => ({
      ...m, contextWindow: 256000, defaultContextWindow: 256000, maxTokens: null,
      contextOverridden: false, maxTokensOverridden: false, rate: '本机 CLI', levels: [], defaultEffort: null, hidden: false,
    }))
    let webSessionCalls = 0
    const manager = {
      acp,
      async listVisibleModels() { return visible },
      async findModel(id) { return visible.find((m) => m.id === id) ?? null },
      async getSession() { webSessionCalls += 1; throw new Error('web session must not be used for ACP models') },
    }
    const Adapter = createDoubaoAdapterClass({
      LlmAdapter: FakeLlmAdapter,
      LlmError: FakeLlmError,
      chat: async () => { throw new Error('web chat must not be used for ACP models') },
      manager,
      getAttachments: () => undefined,
      resolveWorkDir: () => tmpdir(),
    })
    const adapter = new Adapter()
    const chunks = []
    for await (const chunk of adapter.stream({
      provider: ROUTE, model: 'acp-kimi-cli', sessionId: 'dsh-session-1',
      messages: [{ role: 'user', content: [{ type: 'text', text: '你好' }] }],
    })) chunks.push(chunk)
    assert.equal(webSessionCalls, 0)
    const text = chunks.filter((c) => c.type === 'text-delta').map((c) => c.text).join('')
    assert.equal(text, '你好')
    const progress = chunks.filter(c => c.type === 'reasoning-delta').map(c => c.text).join('')
    assert.equal(progress, '准备')
    assert.doesNotMatch(chunks.map(c => c.text || '').join(''), /private|进行中|已完成/)
    assert.ok(!chunks.some(c => c.type === 'tool-call-delta'))
    assert.deepEqual(chunks.at(-1), { type: 'finish', reason: { kind: 'stop' } })
    assert.ok(chunks.some((c) => c.type === 'usage'))
  } finally {
    acp.dispose()
    delete process.env.FAKE_ACP_MODELS
  }
})

test('AcpManager reports CLI login requirement from ACP agent authentication errors', async () => {
  process.env.FAKE_ACP_MODE = 'login'
  delete process.env.FAKE_ACP_MODELS
  const acp = new AcpManager({ exe: process.execPath, args: [fixture], fallbackCwd: tmpdir() })
  try {
    const models = await acp.models({ force: true })
    assert.equal(models.length, 0)
    const status = acp.status()
    assert.equal(status.installed, true)
    assert.equal(status.ready, false)
    assert.equal(status.loginRequired, true)
    assert.match(status.error, /Authentication required|登录/i)
  } finally {
    acp.dispose()
    delete process.env.FAKE_ACP_MODE
  }
})
