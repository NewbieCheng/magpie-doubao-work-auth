/**
 * Normalize generated image links returned as plain text by the CLI model into
 * real Markdown images. Only `[Image](http(s)://...image-extension...)` is
 * rewritten; ordinary links, existing images and code-like text are untouched.
 * The transform is incremental so a URL split across stream chunks is safe.
 */
const LABELS = ['Image', 'image', '图片', '图像']
const MARKERS = LABELS.map(label => `[${label}](`)
const MAX_MARKER = Math.max(...MARKERS.map(marker => marker.length))
const MAX_URL = 4096
const IMAGE_PATH = /\.(?:png|jpe?g|gif|webp|avif|bmp)(?:$|~)/i

export function isEmbeddableImageUrl(raw) {
  if (typeof raw !== 'string' || raw.length > MAX_URL || /[\s<>"']/.test(raw)) return false
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return false
    if (url.username || url.password) return false
    return IMAGE_PATH.test(url.pathname)
  } catch {
    return false
  }
}

export function createImageLinkEmbedder() {
  let pending = ''
  let emittedTail = ''

  const longestMarkerPrefix = text => {
    let keep = 0
    for (let n = Math.min(text.length, MAX_MARKER - 1); n > 0; n -= 1) {
      const suffix = text.slice(-n)
      if (MARKERS.some(marker => marker.startsWith(suffix))) { keep = n; break }
    }
    return keep
  }

  const emit = (out, text) => {
    if (!text) return out
    emittedTail = text.slice(-2)
    return out + text
  }

  const push = (chunk, final = false) => {
    pending += chunk
    let out = ''
    for (;;) {
      let at = -1
      let marker = ''
      for (const candidate of MARKERS) {
        const index = pending.indexOf(candidate)
        if (index >= 0 && (at < 0 || index < at)) { at = index; marker = candidate }
      }
      if (at < 0) {
        if (final) {
          out = emit(out, pending)
          pending = ''
        } else {
          const keep = longestMarkerPrefix(pending)
          out = emit(out, pending.slice(0, pending.length - keep))
          pending = pending.slice(pending.length - keep)
        }
        return out
      }
      out = emit(out, pending.slice(0, at))
      pending = pending.slice(at)
      const before = out.length > 0 ? out.at(-1) : emittedTail.at(-1)
      if (before === '!' || before === '\\') {
        // Already an image, or an explicitly escaped Markdown example.
        out = emit(out, marker)
        pending = pending.slice(marker.length)
        continue
      }
      const urlStart = marker.length
      let end = urlStart
      let stop = false
      while (end < pending.length) {
        const ch = pending[end]
        if (ch === ')') break
        if (ch === '\n' || ch === '\r' || /\s/.test(ch) || end - urlStart > MAX_URL) { stop = true; break }
        end += 1
      }
      if (stop) {
        out = emit(out, marker)
        pending = pending.slice(marker.length)
        continue
      }
      if (end >= pending.length) {
        if (final) {
          out = emit(out, pending)
          pending = ''
        }
        return out
      }
      const url = pending.slice(urlStart, end)
      if (!isEmbeddableImageUrl(url)) {
        out = emit(out, marker)
        pending = pending.slice(marker.length)
        continue
      }
      out = emit(out, `!${pending.slice(0, end + 1)}`)
      pending = pending.slice(end + 1)
    }
  }

  return {
    push,
    flush: () => push('', true),
  }
}

function rewriteChoice(choice, embedder) {
  const field = choice && Object.hasOwn(choice, 'delta') ? 'delta' : 'message'
  const source = choice?.[field]
  const finish = Boolean(choice?.finish_reason)
  if (typeof source?.content === 'string') {
    let content = embedder.push(source.content)
    if (finish) content += embedder.flush()
    if (content === source.content) return [choice, false]
    return [{ ...choice, [field]: { ...source, content } }, true]
  }
  if (finish) {
    const tail = embedder.flush()
    if (tail) return [{ ...choice, [field]: { ...(source ?? {}), content: tail } }, true]
  }
  return [choice, false]
}

/**
 * Transform OpenAI-style completion chunks without changing reasoning, tool
 * calls, usage or finish reasons. A trailing partial marker is flushed if the
 * upstream ends without a terminal finish_reason.
 */
export async function* normalizeCliImageEvents(events) {
  const embedder = createImageLinkEmbedder()
  let sawFinish = false
  for await (const payload of events) {
    if (!payload || !Array.isArray(payload.choices)) { yield payload; continue }
    let changed = false
    const choices = payload.choices.map((choice) => {
      if (choice?.finish_reason) sawFinish = true
      const [next, dirty] = rewriteChoice(choice, embedder)
      if (dirty) changed = true
      return next
    })
    yield changed ? { ...payload, choices } : payload
  }
  if (!sawFinish) {
    const tail = embedder.flush()
    if (tail) {
      yield { id: 'chatcmpl-acp-image-embed', object: 'chat.completion.chunk', choices: [{ index: 0, delta: { content: tail }, finish_reason: null }] }
    }
  }
}
