import test from 'node:test'
import assert from 'node:assert/strict'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { AcpManager } from '../src/acp.js'
import { createDoubaoAdapterClass, ROUTE } from '../src/adapter.js'

const here = dirname(fileURLToPath(import.meta.url))
const fixture = join(here, 'fixtures', 'fake-acp-agent.mjs')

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
