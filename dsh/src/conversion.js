/**
 * DSH 的请求/流词汇 ↔ 豆包工作（OpenAI 兼容）词汇之间的纯转换。
 *
 * 这里不导入 DSH 运行时包，便于用 Node 内置测试器单独验证协议边界；
 * 真正的 LlmAdapter 错误映射在 adapter.js。
 */
import { randomUUID } from 'node:crypto'

function blocksOf(content) {
  if (Array.isArray(content)) return content
  if (typeof content === 'string') return [{ type: 'text', text: content }]
  return []
}

function imageDataUrl(stored, fallbackRef) {
  const mediaType = stored?.ref?.mediaType || fallbackRef?.mediaType || 'image/png'
  const base64 = Buffer.from(stored.data).toString('base64')
  return `data:${mediaType};base64,${base64}`
}

/**
 * 将 DSH 的 RequestMessage[] 转成 OpenAI chat completions 的 messages。
 * 图片会通过 DSH attachment 服务读取归一化后的字节，转成 data URL 交给 magpie 上传。
 */
export async function convertMessages(messages, { attachments, signal } = {}) {
  const out = []
  for (const message of messages ?? []) {
    if (!message || typeof message !== 'object') continue
    const role = String(message.role || 'user')
    const blocks = blocksOf(message.content)

    if (role === 'assistant') {
      const text = blocks.filter((b) => b?.type === 'text').map((b) => String(b.text ?? '')).join('')
      const toolCalls = blocks.filter((b) => b?.type === 'tool-call').map((b) => ({
        id: String(b.id || `call_${randomUUID().slice(0, 12)}`),
        type: 'function',
        function: { name: String(b.name || ''), arguments: typeof b.arguments === 'string' ? b.arguments : JSON.stringify(b.arguments ?? {}) },
      }))
      out.push({
        role: 'assistant',
        content: text,
        ...(toolCalls.length ? { tool_calls: toolCalls } : {}),
      })
      continue
    }

    if (role === 'system' || role === 'developer') {
      const text = blocks.filter((b) => b?.type === 'text').map((b) => String(b.text ?? '')).join('').trim()
      if (text) out.push({ role: 'system', content: text })
      continue
    }

    // user 或 tool：保留文本与图片。工具结果里的图片也按 OpenAI parts 形状传递。
    const parts = []
    for (const block of blocks) {
      if (!block || typeof block !== 'object') continue
      if (block.type === 'text') {
        if (block.text) parts.push({ type: 'text', text: String(block.text) })
      } else if (block.type === 'image') {
        if (block.offloaded) {
          parts.push({ type: 'text', text: `[图片已移出上下文${block.attachment?.name ? `：${block.attachment.name}` : ''}]` })
          continue
        }
        if (!attachments || typeof attachments.readImage !== 'function') {
          throw Object.assign(new Error('该请求需要读取图片附件，但附件服务不可用。'), { code: 'UNSUPPORTED_CONTENT' })
        }
        const stored = await attachments.readImage(block.attachment, signal)
        parts.push({ type: 'image_url', image_url: { url: imageDataUrl(stored, block.attachment) } })
      } else if (block.type === 'file') {
        const name = block.attachment?.name || '附件'
        parts.push({ type: 'text', text: `[文件附件：${name}]` })
      }
    }
    // 纯文本统一合并为字符串，减少提示词干扰；有图片时保留 parts 数组。
    const hasImages = parts.some((p) => p.type === 'image_url')
    const content = hasImages
      ? parts
      : parts.filter((p) => p.type === 'text').map((p) => p.text).join('')
    const entry = { role: role === 'tool' ? 'tool' : 'user', content }
    if (role === 'tool') {
      const toolCallId = message.toolCallId ?? message.tool_call_id ?? message.source?.callId
      if (!toolCallId) throw Object.assign(new Error('工具结果消息缺少 toolCallId。'), { code: 'INVALID_REQUEST' })
      entry.tool_call_id = String(toolCallId)
    }
    out.push(entry)
  }
  return out
}

export function convertTools(tools) {
  if (!Array.isArray(tools) || tools.length === 0) return undefined
  return tools.map((tool) => ({
    type: 'function',
    function: {
      name: String(tool.name),
      description: String(tool.description ?? ''),
      parameters: tool.parameters && typeof tool.parameters === 'object'
        ? tool.parameters
        : { type: 'object', properties: {} },
    },
  }))
}

/**
 * 取最后一条 user 消息里的纯文本。ACP（本机豆包 CLI）自己维护会话上下文，
 * 每次只发送最新一轮的用户输入；它不支持图片 / 外层工具调用。
 */
export function lastUserTextFromMessages(messages) {
  for (let index = (messages?.length ?? 0) - 1; index >= 0; index -= 1) {
    const message = messages[index]
    if (!message || message.role !== 'user') continue
    return blocksOf(message.content)
      .filter((block) => block?.type === 'text')
      .map((block) => String(block.text ?? ''))
      .join('')
  }
  return ''
}

/**
 * 组装发给 magpie chat() 的 OpenAI 兼容请求体。
 * @param {object} options DSH GenerateOptions
 * @param {{ attachments?: object }} [deps]
 */
export async function buildUpstreamBody(options, { attachments } = {}) {
  const messages = []
  if (typeof options.system === 'string' && options.system.trim()) {
    messages.push({ role: 'system', content: options.system })
  }
  messages.push(...await convertMessages(options.messages, { attachments, signal: options.signal }))
  const body = {
    model: options.model,
    messages,
    stream: true,
  }
  const tools = convertTools(options.tools)
  if (tools) tools.length && (body.tools = tools)
  if (typeof options.maxTokens === 'number' && Number.isFinite(options.maxTokens) && options.maxTokens > 0) {
    body.max_tokens = Math.floor(options.maxTokens)
  }
  if (typeof options.temperature === 'number' && Number.isFinite(options.temperature)) {
    body.temperature = options.temperature
  }
  if (options.reasoningEffort) body.reasoning_effort = String(options.reasoningEffort)
  return body
}

/** 解析 text/event-stream，产出每个 data: JSON 对象（忽略注释、空行和 [DONE]）。 */
export async function* parseSseEvents(body, signal) {
  if (!body) return
  const decoder = new TextDecoder()
  let buffer = ''
  const flushOne = function* (line) {
    const trimmed = line.replace(/\r$/, '')
    if (!trimmed.startsWith('data:')) return
    const data = trimmed.slice(5).trim()
    if (!data || data === '[DONE]') return
    let payload
    try {
      payload = JSON.parse(data)
    } catch {
      return
    }
    yield payload
  }
  try {
    for await (const chunk of body) {
      signal?.throwIfAborted()
      buffer += decoder.decode(chunk, { stream: true })
      let newline = buffer.indexOf('\n')
      while (newline >= 0) {
        yield* flushOne(buffer.slice(0, newline))
        buffer = buffer.slice(newline + 1)
        newline = buffer.indexOf('\n')
      }
    }
    buffer += decoder.decode()
    if (buffer.trim()) yield* flushOne(buffer)
  } catch (error) {
    if (signal?.aborted) error = signal.reason ?? error
    throw error
  }
}

export function mapUsage(usage) {
  if (!usage || typeof usage !== 'object') return undefined
  const prompt = Number(usage.prompt_tokens) || Number(usage.input_tokens) || 0
  const completion = Number(usage.completion_tokens) || Number(usage.output_tokens) || 0
  const cacheRead = Number(usage.prompt_tokens_details?.cached_tokens ?? usage.input_tokens_details?.cached_tokens) || 0
  const cacheWrite = Number(usage.prompt_tokens_details?.cache_creation_tokens) || 0
  const reasoning = Number(usage.completion_tokens_details?.reasoning_tokens) || 0
  const total = Number(usage.total_tokens)
  return {
    inputTokens: Math.max(0, prompt - cacheRead - cacheWrite),
    outputTokens: completion,
    ...(Number.isFinite(total) ? { totalTokens: total } : { totalTokens: prompt + completion }),
    ...(cacheRead ? { cacheReadTokens: cacheRead } : {}),
    ...(cacheWrite ? { cacheWriteTokens: cacheWrite } : {}),
    ...(reasoning ? { reasoningTokens: reasoning } : {}),
  }
}

function upstreamErrorFromFrame(payload) {
  const source = payload?.error ?? payload
  const message = String(source?.message || '豆包工作流式返回错误。')
  const status = Number(source?.status) || undefined
  const error = new Error(message)
  error.upstreamCode = String(source?.code || source?.type || 'upstream_error')
  if (status) error.status = status
  if (source?.resets_at) error.resetsAt = source.resets_at
  return error
}

/**
 * 把 OpenAI SSE 流翻译为 DSH StreamChunk 序列（reasoning / text / tool-call / usage / finish）。
 */
export async function* openAiEventsToChunks(events, { provider, model } = {}) {
  let nextIndex = 0
  let textBlock = null
  let reasoningBlock = null
  const toolBlocks = new Map()
  let usage
  let finishReason = null
  let sawAnyOutput = false

  const startBlock = (type) => {
    const block = type === 'reasoning'
      ? { index: nextIndex++, type, text: '' }
      : { index: nextIndex++, type: 'text', text: '' }
    return block
  }

  try {
    for await (const payload of events) {
      if (payload?.error) throw upstreamErrorFromFrame(payload)
      if (payload?.usage) usage = mapUsage(payload.usage)
      const choice = Array.isArray(payload?.choices) ? payload.choices[0] : undefined
      if (!choice) continue
      const delta = choice.delta ?? choice.message ?? {}

      if (typeof delta.reasoning_content === 'string' && delta.reasoning_content.length > 0) {
        if (!reasoningBlock) {
          reasoningBlock = startBlock('reasoning')
          yield { type: 'block-start', index: reasoningBlock.index, blockType: 'reasoning' }
        }
        reasoningBlock.text += delta.reasoning_content
        sawAnyOutput = true
        yield { type: 'reasoning-delta', index: reasoningBlock.index, text: delta.reasoning_content }
      }

      if (typeof delta.content === 'string' && delta.content.length > 0) {
        if (!textBlock) {
          textBlock = startBlock('text')
          yield { type: 'block-start', index: textBlock.index, blockType: 'text' }
        }
        textBlock.text += delta.content
        sawAnyOutput = true
        yield { type: 'text-delta', index: textBlock.index, text: delta.content }
      }

      if (Array.isArray(delta.tool_calls)) {
        for (const [position, call] of delta.tool_calls.entries()) {
          const key = call.index ?? call.id ?? position
          let block = toolBlocks.get(key)
          if (!block) {
            block = {
              index: nextIndex++,
              id: String(call.id || `call_${randomUUID().slice(0, 12)}`),
              name: String(call.function?.name || ''),
              arguments: '',
            }
            toolBlocks.set(key, block)
            sawAnyOutput = true
            yield { type: 'block-start', index: block.index, blockType: 'tool-call' }
            yield {
              type: 'tool-call-delta', index: block.index, id: block.id,
              ...(block.name ? { name: block.name } : {}), argumentsDelta: '',
            }
          } else if (!block.name && call.function?.name) {
            block.name = String(call.function.name)
            yield { type: 'tool-call-delta', index: block.index, id: block.id, name: block.name, argumentsDelta: '' }
          }
          const argsDelta = call.function?.arguments
          if (typeof argsDelta === 'string' && argsDelta.length > 0) {
            block.arguments += argsDelta
            yield { type: 'tool-call-delta', index: block.index, id: block.id, argumentsDelta: argsDelta }
          }
        }
      }

      if (choice.finish_reason) finishReason = choice.finish_reason
    }
  } catch (error) {
    if (error && typeof error === 'object' && error.upstreamCode) error.isUpstreamFrame = true
    throw error
  }

  // Close blocks in index order, so the assembler sees a complete, ordered stream.
  const endings = []
  if (textBlock) endings.push({ index: textBlock.index, block: { type: 'text', text: textBlock.text } })
  if (reasoningBlock) endings.push({ index: reasoningBlock.index, block: { type: 'reasoning', text: reasoningBlock.text } })
  for (const block of toolBlocks.values()) {
    endings.push({
      index: block.index,
      block: { type: 'tool-call', id: block.id, name: block.name, arguments: block.arguments },
    })
  }
  endings.sort((a, b) => a.index - b.index)
  for (const ending of endings) {
    yield { type: 'block-end', index: ending.index, block: ending.block }
  }
  if (usage) yield { type: 'usage', usage }

  if (!sawAnyOutput) {
    yield {
      type: 'finish',
      reason: {
        kind: 'error',
        failure: { code: 'EMPTY_RESPONSE', message: `模型 ${model || ''} 返回了空回复。`.trim() },
      },
    }
    return
  }
  if (finishReason === 'length') {
    yield { type: 'finish', reason: { kind: 'max-tokens' } }
  } else if (finishReason === 'tool_calls' || toolBlocks.size > 0) {
    yield { type: 'finish', reason: { kind: 'tool-calls' } }
  } else {
    yield { type: 'finish', reason: { kind: 'stop' } }
  }
}
