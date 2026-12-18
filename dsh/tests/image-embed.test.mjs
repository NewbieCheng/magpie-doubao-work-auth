import test from 'node:test'
import assert from 'node:assert/strict'
import {
  createImageLinkEmbedder, isEmbeddableImageUrl, normalizeCliImageEvents,
} from '../src/image-embed.mjs'

const IMAGE_URL = 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc_gen_image/example.png~tplv-a9rns2rl98-cgen_lwm3.png?lk3s=test&x-expires=0&x-signature=TEST'
const original = `给你生成了：\n\n[Image](${IMAGE_URL})\n\n喜欢这个风格吗？`
const expected = `给你生成了：\n\n![Image](${IMAGE_URL})\n\n喜欢这个风格吗？`

async function collect(events) {
  const out = []
  for await (const event of normalizeCliImageEvents(events)) out.push(event)
  return out
}

test('image embedder recognizes image URLs only and preserves non-target markdown', () => {
  assert.equal(isEmbeddableImageUrl(IMAGE_URL), true)
  assert.equal(isEmbeddableImageUrl('https://example.com/a.webp?x=1'), true)
  assert.equal(isEmbeddableImageUrl('https://example.com/gallery?id=1'), false)
  assert.equal(isEmbeddableImageUrl('javascript:alert(1).png'), false)
  assert.equal(isEmbeddableImageUrl('file:///C:/a.png'), false)
  assert.equal(isEmbeddableImageUrl('https://user:pass@example.com/a.png'), false)
  const samples = [
    '[Image](https://example.com/gallery?id=1)',
    '[docs](https://example.com/a.png)',
    '![Image](https://example.com/a.png)',
    String.raw`\[Image](https://example.com/a.png)`,
  ]
  for (const sample of samples) {
    const embedder = createImageLinkEmbedder()
    assert.equal(embedder.push(sample) + embedder.flush(), sample)
  }
})

test('image embedder rewrites the generated image link across every two-chunk split', () => {
  const whole = createImageLinkEmbedder()
  assert.equal(whole.push(original) + whole.flush(), expected)
  for (let cut = 1; cut < original.length; cut += 1) {
    const embedder = createImageLinkEmbedder()
    let output = embedder.push(original.slice(0, cut))
    output += embedder.push(original.slice(cut))
    output += embedder.flush()
    assert.equal(output, expected, `cut ${cut}`)
  }
})

test('image normalization preserves reasoning, usage, finish and non-target events', async () => {
  const reasoning = { type: 'reason', text: '[Image](https://example.com/a.png)' }
  const mid = original.indexOf('rc_gen_image')
  const events = [
    { choices: [{ index: 0, delta: { reasoning_content: '[Image](https://example.com/a.png)' }, finish_reason: null }] },
    { choices: [{ index: 0, delta: { content: original.slice(0, mid) }, finish_reason: null }] },
    { choices: [{ index: 0, delta: { content: original.slice(mid) }, finish_reason: null }] },
    { choices: [{ index: 0, delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 3, completion_tokens: 4, total_tokens: 7 } },
  ]
  const out = await collect(events)
  assert.equal(out.length, 4)
  assert.equal(out[0].choices[0].delta.reasoning_content, reasoning.text)
  const content = out.flatMap(event => event.choices.map(choice => choice.delta.content || '')).join('')
  assert.equal(content, expected)
  assert.equal(out[3].choices[0].finish_reason, 'stop')
  assert.deepEqual(out[3].usage, events[3].usage)
})

test('image normalization flushes incomplete markers and links when a stream has no finish_reason', async () => {
  const complete = await collect([
    { choices: [{ index: 0, delta: { content: `前文[Image](${IMAGE_URL})` }, finish_reason: null }] },
  ])
  const joined = complete.map(event => event.choices?.[0]?.delta?.content || '').join('')
  assert.equal(joined, `前文![Image](${IMAGE_URL})`)
  const plain = await collect([
    { choices: [{ index: 0, delta: { content: 'a[Ima' }, finish_reason: null }] },
  ])
  assert.equal(plain.map(event => event.choices?.[0]?.delta?.content || '').join(''), 'a[Ima')
  const multiple = original.replace('\n\n喜欢', `\n\n[Image](${IMAGE_URL})\n\n喜欢`)
  const embedder = createImageLinkEmbedder()
  assert.equal((embedder.push(multiple) + embedder.flush()).match(/!\[Image\]/g).length, 2)
})
