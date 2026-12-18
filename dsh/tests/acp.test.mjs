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
  assert.equal(events.some(event => event.error), false)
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
  assert.equal(models[0].contextWindow, 512000)
  assert.deepEqual(models[0].levels, ['low', 'high'])
  assert.equal(models[0].defaultEffort, 'low')
  await assert.rejects(run(acp, { rawModelId: 'abc' }), /不符|变化/)
  await assert.rejects(run(acp, { effort: 'max' }), /推理档位/)
  await assert.rejects(run(acp, { sessionKey: '' }), /会话/)
  await assert.rejects(run(acp, { cwd: 'relative' }), /工作目录/)
})

test('CLI binds CLI arguments, reuses only matching session and denies filesystem RPC', async t => {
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
  assert.notEqual(third.pid, second.pid)
  for (const patch of [{ sessionKey: 's2' }, { cwd: here }, { proposeOnly: true }]) {
    assert.equal(JSON.parse(await run(acp, patch)).turn, 1)
  }
  const other = acp.publicModels()[1]
  assert.equal(JSON.parse(await run(acp, { model: other.id, rawModelId: other.acpModelId })).model, 'person-abc-261017')
})

test('CLI rejects mismatched model, effort and unsafe permission acknowledgements', async t => {
  for (const [flag, code] of [['--report-model', 'acp_model_mismatch'], ['--report-effort', 'invalid_reasoning_effort'], ['--report-mode', 'acp_unsafe_mode']]) {
    const acp = await runtime(t, { args: [flag, 'unexpected'] })
    await assert.rejects(run(acp), new RegExp(code))
  }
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

test('CLI approvals require the exact once option and are disabled in proposal mode', async t => {
  const acp = await runtime(t)
  assert.equal(await run(acp, { prompt: 'write' }), 'WRITE_DENIED')
  const activities = []
  let approvals = 0
  let optionId = 'not-a-valid-option'
  const allowed = await runtime(t, {
    onPermission: async ({ sessionKey, toolCall, signal }) => {
      assert.equal(signal.aborted, false)
      assert.equal(sessionKey, 's1')
      assert.equal(toolCall.kind, 'edit')
      approvals++
      return { outcome: { outcome: 'selected', optionId } }
    },
    onActivity: event => activities.push(event),
  })
  assert.equal(await run(allowed, { prompt: 'write' }), 'WRITE_DENIED')
  optionId = 'allow_once'
  assert.equal(await run(allowed, { prompt: 'write' }), 'WRITE_OK')
  let observed = false
  assert.equal(await run(allowed, { prompt: 'write', proposeOnly: true, onToolActivity: () => { observed = true } }), 'WRITE_DENIED')
  assert.equal(observed, true)
  assert.equal(approvals, 2)
  assert.equal(activities.length, 6)
  assert.equal(activities[3].update.status, 'completed')
  assert.equal(activities[3].sessionKey, 's1')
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
    assert.match(progress, /准备.*读取 · 进行中.*读取 · 已完成/s)
    assert.doesNotMatch(progress, /private/)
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
