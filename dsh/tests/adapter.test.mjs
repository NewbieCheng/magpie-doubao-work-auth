import test from 'node:test'
import assert from 'node:assert/strict'
import { createDoubaoAdapterClass, ROUTE, mapErrorToFailure, nativeCliPrompt, nativeCliSystem } from '../src/adapter.js'
import { sseResponse } from '../src/magpie/chat.mjs'
import { prepareRequest } from '../src/magpie/protocol.mjs'
import { readDoubao } from '../src/magpie/stream.mjs'
import { buildUpstreamBody } from '../src/conversion.js'

class FakeLlmAdapter {
  providerInfo(provider) { return { id: provider, name: provider } }
}
class FakeLlmError extends Error {
  constructor(message, code, options = {}) {
    super(message)
    this.name = 'LlmError'
    this.failure = { message, code, ...(options.status ? { status: options.status } : {}) }
  }
}

const models = [{
  id: 'doubao-pro', name: '豆包 Pro', rate: '0.01x', contextWindow: 256000,
  maxTokens: 32768, levels: ['low', 'high', 'auto'], defaultEffort: 'auto', hidden: false,
}]

function makeHarness({ chat, visibleModels = models, acp, resolveWorkDir, getTrace } = {}) {
  const manager = {
    acp,
    getSessionCalls: 0,
    async listVisibleModels() { return visibleModels },
    async findModel(id) { return visibleModels.find((m) => m.id === id) ?? null },
    async getSession() { manager.getSessionCalls += 1; return { fake: true } },
  }
  const Adapter = createDoubaoAdapterClass({
    LlmAdapter: FakeLlmAdapter,
    LlmError: FakeLlmError,
    chat: chat ?? (async () => { throw new Error('chat not configured') }),
    manager,
    getAttachments: () => undefined,
    resolveWorkDir,
    getTrace,
  })
  const adapter = new Adapter()
  adapter.testManager = manager
  return adapter
}

const prompt = { provider: ROUTE, model: 'doubao-pro', messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }] }

const tools = [{ name: 'double', parameters: { type: 'object', properties: { n: { type: 'number' } } } }]

test('web: reasoning and code arrive while upstream is still open, even after 32 thoughts', { timeout: 3000 }, async () => {
  let wire
  const upstream = new Response(new ReadableStream({ start(c) { wire = c } }), { headers: { 'content-type': 'text/event-stream' } })
  const send = (event, value) => wire.enqueue(new TextEncoder().encode(`event: ${event}\r\ndata: ${JSON.stringify(value)}\r\n\r\n`))
  const block = (type, text) => send('STREAM_MSG_NOTIFY', { meta: { message_id: 'm' }, content: { content_block: [{ block_id: String(type), block_type: type, content: { text_block: { text } } }] } })
  const adapter = makeHarness({ chat: async (_, url, init) => sseResponse(readDoubao(upstream), {}, prepareRequest(JSON.parse(init.body)), new AbortController()) })
  const iter = adapter.stream({ ...prompt, tools })
  for (let i = 1; i <= 40; i++) {
    block(10040, '想'.repeat(i))
    if (i === 1) assert.equal((await iter.next()).value.blockType, 'reasoning')
    assert.equal((await iter.next()).value.text, '想')
  }
  block(10000, '```js\n')
  assert.equal((await iter.next()).value.blockType, 'text')
  assert.equal((await iter.next()).value.text, '```js\n')
  block(10000, '```js\n42\n```')
  assert.equal((await iter.next()).value.text, '42\n```')
  send('SSE_REPLY_END', { end_type: 3 })
  wire.close()
  assert.equal((await Array.fromAsync(iter)).at(-1).reason.kind, 'stop')
})

test('web: fragmented tool JSON -> local pure functions -> parallel results survive reuse', async () => {
  async function* source() {
    yield { content: '```j' }; yield { content: 'son\n{"tool_calls":[' }
    yield { reasoning_content: '检查' }
    yield { content: '{"name":"double","arguments":{"n":2}},{"name":"double","arguments":{"n":3}}]}\n```' }
  }
  const adapter = makeHarness({ chat: async (_, url, init) => sseResponse(source(), {}, prepareRequest(JSON.parse(init.body)), new AbortController()) })
  const chunks = await Array.fromAsync(adapter.stream({ ...prompt, tools }))
  assert.equal(chunks.at(-1).reason.kind, 'tool-calls')
  assert.equal(chunks.some(c => c.type === 'text-delta'), false)
  const calls = chunks.filter(c => c.block?.type === 'tool-call').map(c => c.block)
  assert.equal(calls.length, 2)
  const results = calls.map(call => {
    assert.equal(call.name, 'double')
    const value = JSON.parse(call.arguments).n * 2
    return { role: 'tool', toolCallId: call.id, content: [{ type: 'text', text: String(value) }] }
  })
  const messages = [...prompt.messages, { role: 'assistant', content: calls }, ...results, ...prompt.messages]
  const { delta } = prepareRequest(await buildUpstreamBody({ ...prompt, tools, messages }))
  for (const result of results) {
    assert.ok(delta.includes(result.toolCallId))
    assert.ok(delta.includes(`"content":"${result.content[0].text}"`))
  }
})

test('500K/64K default reaches initial and reused prompts', async () => {
  let request
  const adapter = makeHarness({ visibleModels: [{ ...models[0], contextWindow: 500000, maxTokens: 64000 }], chat: async (_, url, init) => {
    request = prepareRequest(JSON.parse(init.body))
    return Response.json({ choices: [{ message: { content: 'ok' } }] })
  } })
  assert.equal((await adapter.resolveModel(ROUTE, prompt.model)).context.contextWindow, 500000)
  await Array.fromAsync(adapter.stream(prompt))
  assert.match(request.prompt, /64000 token/)
  assert.match(request.delta, /64000 token/)
})

test('adapter advertises models, badge, modalities and reasoning efforts', async () => {
  const adapter = makeHarness()
  assert.deepEqual(adapter.providerInfo(ROUTE), { id: ROUTE, name: '豆包工作' })
  const list = await adapter.listModels(ROUTE)
  assert.equal(list.length, 1)
  assert.deepEqual(list[0].badge, { text: '0.01x', tone: 'success' })
  assert.deepEqual(list[0].inputModalities, ['text', 'image'])
  const info = await adapter.resolveModel(ROUTE, 'doubao-pro')
  assert.equal(info.context.contextWindow, 256000)
  assert.equal(info.defaultMaxTokens, 32768)
  assert.equal(info.reasoning.defaultEffort, 'auto')
  assert.deepEqual(info.reasoning.efforts.map((e) => e.id), ['low', 'high', 'auto'])
})

test('adapter streams SSE into DSH chunks and passes attribution/request wire body', async () => {
  let seen
  const chat = async (session, url, init) => {
    seen = { session, url, init, body: JSON.parse(init.body) }
    const sse = [
      'data: {"choices":[{"delta":{"reasoning_content":"思考"}}]}\n\n',
      'data: {"choices":[{"delta":{"content":"你好"}}]}\n\n',
      'data: {"choices":[{"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":5,"completion_tokens":2,"total_tokens":7}}\n\n',
      'data: [DONE]\n\n',
    ].join('')
    return new Response(sse, { status: 200, headers: { 'content-type': 'text/event-stream; charset=utf-8' } })
  }
  const adapter = makeHarness({ chat })
  const chunks = []
  for await (const chunk of adapter.stream({ ...prompt, system: 'sys', maxTokens: 100, reasoningEffort: 'high' })) chunks.push(chunk)
  assert.equal(seen.url, 'https://www.doubao.com/v1/chat/completions')
  assert.equal(seen.body.model, 'doubao-pro')
  assert.equal(seen.body.reasoning_effort, 'high')
  assert.equal(seen.body.max_tokens, 100)
  assert.equal(seen.body.messages[0].content, 'sys')
  assert.deepEqual(chunks.map((c) => c.type), ['block-start', 'reasoning-delta', 'block-start', 'text-delta', 'block-end', 'block-end', 'usage', 'finish'])
  assert.deepEqual(chunks.at(-1), { type: 'finish', reason: { kind: 'stop' } })
})

test('adapter rejects unsupported reasoning effort and nonexistent models', async () => {
  const adapter = makeHarness()
  const collect = async (iter) => { const out = []; for await (const c of iter) out.push(c); return out }
  const badEffort = await collect(adapter.stream({ ...prompt, reasoningEffort: 'max' }))
  assert.equal(badEffort.at(-1).reason.failure.code, 'UNSUPPORTED_REASONING_EFFORT')
  const unknown = await collect(adapter.stream({ ...prompt, model: 'nope' }))
  assert.equal(unknown.at(-1).reason.failure.code, 'UNKNOWN_MODEL')
})

test('adapter maps HTTP error responses and retry-after to LlmError failures', async () => {
  const chat = async () => new Response(JSON.stringify({ error: { message: '登录过期', code: 'sign_in_expired' } }), {
    status: 401, headers: { 'content-type': 'application/json', 'retry-after': '7' },
  })
  const adapter = makeHarness({ chat })
  const chunks = []
  for await (const chunk of adapter.stream(prompt)) chunks.push(chunk)
  assert.equal(chunks.length, 1)
  assert.equal(chunks[0].reason.kind, 'error')
  assert.equal(chunks[0].reason.failure.code, 'ACCOUNT_SIGN_IN_REQUIRED')
  assert.equal(chunks[0].reason.failure.status, 401)
})

test('mapErrorToFailure handles rate limit, quota wall, network, and abort', () => {
  assert.equal(mapErrorToFailure({ status: 429, message: 'too many' }, FakeLlmError).code, 'RATE_LIMIT')
  assert.equal(mapErrorToFailure({ status: 403, upstreamCode: 'captcha_required', message: '冷却' }, FakeLlmError).code, 'CONTENT_REFUSED')
  assert.equal(mapErrorToFailure({ message: 'fetch failed' }, FakeLlmError).code, 'TRANSPORT')
  assert.equal(mapErrorToFailure({ name: 'AbortError' }, FakeLlmError).code, 'ABORTED')
})

const acpModels = [{
  id: 'acp-kimi', name: 'Kimi · ACP', rate: '本机 CLI', transport: 'acp',
  contextWindow: 256000, levels: [], defaultEffort: null, hidden: false,
}]

test('ACP models advertise text-only modality without duplicating a local CLI prefix badge', async () => {
  const adapter = makeHarness({ visibleModels: acpModels, acp: {} })
  const list = await adapter.listModels(ROUTE)
  assert.equal(list.length, 1)
  assert.deepEqual(list[0].inputModalities, ['text'])
  assert.equal('badge' in list[0], false)
  assert.equal(list[0].description, '工具与权限跟随 DSH 会话')
  const info = await adapter.resolveModel(ROUTE, 'acp-kimi')
  assert.deepEqual(info.inputModalities, ['text'])
  assert.equal(info.reasoning, undefined)
  assert.equal(info.defaultMaxTokens, undefined)
})

test('CLI native mode forwards current turn, tools and system to ACP without prompt-JSON tool proposals', async () => {
  const model = { ...acpModels[0], acpModelId: 'person-kimi-261111', levels: ['low', 'high'], defaultEffort: 'high' }
  let seen
  const acp = { async chat(input) {
    seen = input
    const sse = 'data: {"choices":[{"delta":{"content":"原生回复"}}]}\n\ndata: {"choices":[{"delta":{},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n'
    return new Response(sse, { headers: { 'content-type': 'text/event-stream' } })
  } }
  const adapter = makeHarness({ visibleModels: [model], acp, resolveWorkDir: () => process.cwd() })
  const messages = [{ role: 'user', content: [{ type: 'text', text: '旧问题' }] }, { role: 'assistant', content: [{ type: 'text', text: '旧回复' }] }, { role: 'user', content: [{ type: 'text', text: '新问题' }] }]
  const options = { ...prompt, model: model.id, messages, tools, system: 'DSH 系统指令', reasoningEffort: 'low', sessionId: 'integration', purpose: 'chat' }
  const chunks = await Array.fromAsync(adapter.stream(options))
  assert.equal(chunks.at(-1).reason.kind, 'stop')
  assert.equal(chunks.filter(c => c.type === 'text-delta').map(c => c.text).join(''), '原生回复')
  assert.equal(chunks.some(c => c.type === 'tool-call-delta'), false)
  assert.equal(seen.rawModelId, model.acpModelId)
  assert.equal(seen.effort, 'low')
  assert.equal('proposeOnly' in seen, false)
  assert.equal(seen.prompt.includes('旧问题'), false)
  assert.ok(seen.prompt.includes('新问题'))
  assert.equal(seen.system, 'DSH 系统指令')
  assert.deepEqual(seen.tools, tools)
  assert.equal(seen.sessionKey, 'integration')
  assert.equal(seen.purpose, 'chat')
})

test('CLI stream embeds generated image links and opens/finishes one trace handle for the turn', async () => {
  const model = { ...acpModels[0], acpModelId: 'person-kimi-261111', levels: ['low', 'high'], defaultEffort: 'high' }
  const image = 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i/rc_gen_image/puppy.png~tplv-a9rns2rl98-cgen_lwm3.png?x-signature=TEST'
  let onTrace, begun, finished, traceUpdates = []
  const sse = [
    `data: ${JSON.stringify({ choices: [{ delta: { content: `给你生成了：\n\n[Ima` } }] })}\n\n`,
    `data: ${JSON.stringify({ choices: [{ delta: { content: `ge](${image.slice(0, 60)}` } }] })}\n\n`,
    `data: ${JSON.stringify({ choices: [{ delta: { content: `${image.slice(60)})\n\n喜欢吗？` } }] })}\n\n`,
    'data: {"choices":[{"delta":{},"finish_reason":"stop"}]}\n\n',
    'data: [DONE]\n\n',
  ].join('')
  const acp = { async chat(input) {
    onTrace = input.onTraceActivity
    return new Response(sse, { headers: { 'content-type': 'text/event-stream' } })
  } }
  const traceHandle = {
    update: event => traceUpdates.push(event),
    finish: async details => { finished = details },
  }
  const adapter = makeHarness({
    visibleModels: [model], acp, resolveWorkDir: () => process.cwd(),
    getTrace: async (sessionId, meta) => { begun = { sessionId, meta }; return traceHandle },
  })
  const options = {
    ...prompt, model: model.id, sessionId: 'trace-session', purpose: 'chat',
    messages: [{ role: 'user', content: [{ type: 'text', text: '画只小狗' }] }],
  }
  const chunks = await Array.fromAsync(adapter.stream(options))
  assert.deepEqual(begun, { sessionId: 'trace-session', meta: { model: model.name, prompt: '画只小狗', hasToolPolicy: false } })
  assert.equal(typeof onTrace, 'function')
  onTrace({ sessionKey: 'trace-session', origin: 'native', update: { sessionUpdate: 'tool_call', toolCallId: 't', kind: 'search', status: 'in_progress' } })
  assert.equal(traceUpdates.length, 1)
  const text = chunks.filter(chunk => chunk.type === 'text-delta').map(chunk => chunk.text).join('')
  assert.equal(text, `给你生成了：\n\n![Image](${image})\n\n喜欢吗？`)
  assert.equal(chunks.at(-1).reason.kind, 'stop')
  assert.deepEqual(finished, { status: 'completed' })

  const failingAcp = { async chat() { throw new Error('upstream unavailable') } }
  let failureTrace
  const failing = makeHarness({
    visibleModels: [model], acp: failingAcp, resolveWorkDir: () => process.cwd(),
    getTrace: async () => ({ finish: async details => { failureTrace = details } }),
  })
  const failedChunks = await Array.fromAsync(failing.stream(options))
  assert.equal(failedChunks.at(-1).reason.kind, 'error')
  assert.deepEqual(failureTrace, { status: 'failed' })
})

test('native CLI prompt keeps only current-turn text and rejects image blocks instead of silently dropping them', () => {
  const history = [
    { role: 'user', content: [{ type: 'text', text: '旧问题' }] },
    { role: 'assistant', content: [{ type: 'text', text: '旧回复' }] },
    { role: 'user', content: [{ type: 'text', text: '第一条提醒' }, { type: 'text', text: '第二条提醒' }] },
  ]
  assert.equal(nativeCliPrompt({ messages: history }), '第一条提醒\n\n第二条提醒')
  assert.throws(() => nativeCliPrompt({ messages: [{ role: 'user', content: [{ type: 'text', text: '看图' }, { type: 'image', attachment: {} }] }] }), error => error.code === 'UNSUPPORTED_CONTENT')
})

test('native CLI system prompt is collected from DSH role:system/developer messages, not only options.system', () => {
  const messages = [
    { role: 'system', content: [{ type: 'text', text: 'DSH 主系统提示' }] },
    { role: 'developer', content: [{ type: 'text', text: '动态工具更新' }] },
    { role: 'user', content: [{ type: 'text', text: '用户问题' }] },
  ]
  assert.equal(nativeCliSystem({ messages }), 'DSH 主系统提示\n\n动态工具更新')
  assert.equal(nativeCliSystem({ system: '辅助调用系统提示', messages: [] }), '辅助调用系统提示')
  assert.equal(nativeCliSystem({ system: '重复提示', messages: [{ role: 'system', content: '重复提示' }] }), '重复提示')
})

test('ACP stream routes to local CLI with workdir and session isolation, skipping web session', async () => {
  let seen
  const acp = {
    async chat(input) {
      seen = input
      const sse = [
        'data: {"choices":[{"delta":{"content":"读到了"}}]}\n\n',
        'data: {"choices":[{"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":3,"completion_tokens":2,"total_tokens":5}}\n\n',
        'data: [DONE]\n\n',
      ].join('')
      return new Response(sse, { status: 200, headers: { 'content-type': 'text/event-stream' } })
    },
  }
  const adapter = makeHarness({ visibleModels: acpModels, acp, resolveWorkDir: () => 'F:/work/project' })
  const messages = [
    { role: 'user', content: [{ type: 'text', text: '旧问题' }] },
    { role: 'assistant', content: [{ type: 'text', text: '旧回答' }] },
    { role: 'user', content: [{ type: 'text', text: '读一下 package.json' }] },
  ]
  const chunks = []
  for await (const chunk of adapter.stream({ provider: ROUTE, model: 'acp-kimi', messages, sessionId: 'sess-123', tools: [{ name: 'x' }] })) chunks.push(chunk)
  assert.equal(adapter.testManager.getSessionCalls, 0)
  assert.equal(seen.model, 'acp-kimi')
  assert.equal(seen.prompt, '读一下 package.json')
  assert.equal(seen.cwd, 'F:/work/project')
  assert.equal(seen.sessionKey, 'sess-123')
  assert.equal(seen.signal, undefined)
  assert.equal(chunks.at(-1).reason.kind, 'stop')
  assert.equal(chunks.find((c) => c.type === 'text-delta').text, '读到了')
})

test('ACP login errors and missing text map to actionable LLM failures', async () => {
  const acp = {
    async chat() { throw Object.assign(new Error('Authentication required: 请先运行 doubao login'), { code: 'acp_error' }) },
  }
  const adapter = makeHarness({ visibleModels: acpModels, acp, resolveWorkDir: () => 'F:/work/project' })
  const collect = async (iter) => { const out = []; for await (const c of iter) out.push(c); return out }
  const failed = await collect(adapter.stream({ ...prompt, model: 'acp-kimi', sessionId: 'test' }))
  assert.equal(failed.at(-1).reason.failure.code, 'ACCOUNT_SIGN_IN_REQUIRED')
  const empty = await collect(adapter.stream({ ...prompt, model: 'acp-kimi', messages: [{ role: 'user', content: [{ type: 'image', attachment: { attachmentId: 'sha256:x' } }] }] }))
  assert.equal(empty.at(-1).reason.failure.code, 'UNSUPPORTED_CONTENT')
})
