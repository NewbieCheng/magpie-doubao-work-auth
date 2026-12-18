import test from 'node:test'
import assert from 'node:assert/strict'
import { buildUpstreamBody, convertMessages, convertTools, openAiEventsToChunks, parseSseEvents, lastUserTextFromMessages } from '../src/conversion.js'

test('buildUpstreamBody maps DSH roles, tools, reasoning effort, and images', async () => {
  const attachments = {
    async readImage(ref) {
      assert.equal(ref.attachmentId, 'sha256:abc')
      return { data: Buffer.from('hello'), ref: { mediaType: 'image/png' } }
    },
  }
  const body = await buildUpstreamBody({
    model: 'doubao-pro',
    system: 'be helpful',
    messages: [
      { role: 'system', content: [{ type: 'text', text: 'system from messages' }] },
      { role: 'developer', content: [{ type: 'text', text: 'dev note' }, { type: 'tool-addition', toolName: 'x' }] },
      { role: 'user', content: [{ type: 'text', text: 'look: ' }, { type: 'image', attachment: { attachmentId: 'sha256:abc', mediaType: 'image/png' } }] },
      {
        role: 'assistant',
        content: [
          { type: 'reasoning', text: 'hidden thought' },
          { type: 'text', text: 'calling' },
          { type: 'tool-call', id: 'call_1', name: 'read', arguments: '{"path":"a"}' },
        ],
      },
      { role: 'tool', toolCallId: 'call_1', content: [{ type: 'text', text: 'result ok' }] },
    ],
    tools: [{ name: 'read', description: 'Read a file', parameters: { type: 'object', properties: { path: { type: 'string' } } } }],
    maxTokens: 2048.9,
    temperature: 0.2,
    reasoningEffort: 'high',
  }, { attachments })

  assert.equal(body.model, 'doubao-pro')
  assert.equal(body.stream, true)
  assert.equal(body.max_tokens, 2048)
  assert.equal(body.temperature, 0.2)
  assert.equal(body.reasoning_effort, 'high')
  assert.deepEqual(body.tools, [{
    type: 'function',
    function: { name: 'read', description: 'Read a file', parameters: { type: 'object', properties: { path: { type: 'string' } } } },
  }])
  assert.deepEqual(body.messages, [
    { role: 'system', content: 'be helpful' },
    { role: 'system', content: 'system from messages' },
    { role: 'system', content: 'dev note' },
    {
      role: 'user',
      content: [
        { type: 'text', text: 'look: ' },
        { type: 'image_url', image_url: { url: `data:image/png;base64,${Buffer.from('hello').toString('base64')}` } },
      ],
    },
    { role: 'assistant', content: 'calling', tool_calls: [{ id: 'call_1', type: 'function', function: { name: 'read', arguments: '{"path":"a"}' } }] },
    { role: 'tool', content: 'result ok', tool_call_id: 'call_1' },
  ])
})

test('convertMessages rejects images when attachments are unavailable', async () => {
  await assert.rejects(
    () => convertMessages([{ role: 'user', content: [{ type: 'image', attachment: { attachmentId: 'sha256:x', mediaType: 'image/png' } }] }]),
    (error) => error.code === 'UNSUPPORTED_CONTENT',
  )
  assert.equal(convertTools([]), undefined)
})

test('lastUserTextFromMessages returns only the latest user text', () => {
  const messages = [
    { role: 'user', content: [{ type: 'text', text: 'old' }] },
    { role: 'assistant', content: [{ type: 'text', text: 'reply' }] },
    { role: 'user', content: [{ type: 'text', text: 'hello ' }, { type: 'image', attachment: { attachmentId: 'sha256:x' } }, { type: 'text', text: 'world' }] },
  ]
  assert.equal(lastUserTextFromMessages(messages), 'hello world')
  assert.equal(lastUserTextFromMessages([{ role: 'assistant', content: 'x' }]), '')
})

test('parseSseEvents handles split UTF-8, comments, CRLF, and [DONE]', async () => {
  const raw = 'event: x\r\ndata: {"a":"你好"}\r\n\r\n: keepalive\n\ndata: [DONE]\n\n'
  const bytes = Buffer.from(raw, 'utf8')
  async function* body() {
    yield bytes.subarray(0, 17)
    yield bytes.subarray(17, 23)
    yield bytes.subarray(23)
  }
  const events = []
  for await (const event of parseSseEvents(body())) events.push(event)
  assert.deepEqual(events, [{ a: '你好' }])
})

test('openAiEventsToChunks streams reasoning, text, usage, and finish', async () => {
  async function* events() {
    yield { choices: [{ delta: { reasoning_content: '想' } }] }
    yield { choices: [{ delta: { reasoning_content: '一想' } }] }
    yield { choices: [{ delta: { content: '你' } }] }
    yield { choices: [{ delta: { content: '好' } }] }
    yield { choices: [{ delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 4, total_tokens: 14, prompt_tokens_details: { cached_tokens: 3 } } }
  }
  const chunks = []
  for await (const chunk of openAiEventsToChunks(events(), { provider: 'doubao-work', model: 'm' })) chunks.push(chunk)
  assert.deepEqual(chunks.map((c) => c.type), [
    'block-start', 'reasoning-delta', 'reasoning-delta',
    'block-start', 'text-delta', 'text-delta',
    'block-end', 'block-end', 'usage', 'finish',
  ])
  assert.deepEqual(chunks[6], { type: 'block-end', index: 0, block: { type: 'reasoning', text: '想一想' } })
  assert.deepEqual(chunks[7], { type: 'block-end', index: 1, block: { type: 'text', text: '你好' } })
  assert.deepEqual(chunks[8].usage, { inputTokens: 7, outputTokens: 4, totalTokens: 14, cacheReadTokens: 3 })
  assert.deepEqual(chunks[9], { type: 'finish', reason: { kind: 'stop' } })
})

test('openAiEventsToChunks emits tool-call blocks and tool-calls finish', async () => {
  async function* events() {
    yield { choices: [{ delta: { content: '稍等' } }] }
    yield { choices: [{ delta: { tool_calls: [{ index: 0, id: 'call_a', function: { name: 'bash', arguments: '{"cmd":' } }] } }] }
    yield { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '"ls"}' } }] }, finish_reason: 'tool_calls' }] }
  }
  const chunks = []
  for await (const chunk of openAiEventsToChunks(events(), { provider: 'doubao-work', model: 'm' })) chunks.push(chunk)
  const end = chunks.find((c) => c.type === 'block-end' && c.block.type === 'tool-call')
  assert.deepEqual(end.block, { type: 'tool-call', id: 'call_a', name: 'bash', arguments: '{"cmd":"ls"}' })
  assert.deepEqual(chunks.at(-1), { type: 'finish', reason: { kind: 'tool-calls' } })
})

test('openAiEventsToChunks surfaces mid-stream error frames and empty responses', async () => {
  async function* failed() {
    yield { choices: [{ delta: { content: 'a' } }] }
    yield { error: { message: '风控验证', code: 'captcha_required', status: 403 } }
  }
  await assert.rejects(async () => {
    for await (const _ of openAiEventsToChunks(failed(), { provider: 'doubao-work', model: 'm' })) { /* consume */ }
  }, (error) => error.upstreamCode === 'captcha_required' && error.status === 403)

  async function* empty() {
    yield { choices: [{ delta: {}, finish_reason: 'stop' }] }
  }
  const chunks = []
  for await (const chunk of openAiEventsToChunks(empty(), { provider: 'doubao-work', model: 'm' })) chunks.push(chunk)
  assert.equal(chunks.at(-1).reason.kind, 'error')
  assert.equal(chunks.at(-1).reason.failure.code, 'EMPTY_RESPONSE')
})
