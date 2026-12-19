/** Native ACP chat transport. The CLI owns its agent loop; DSH tools arrive through the reverse MCP bridge. */
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { ProviderError } from './errors.mjs'
import { denyPermission } from './acp.mjs'

export const ACP_PREFIX = 'acp-'
export const isAcpModel = id => typeof id === 'string' && id.startsWith(ACP_PREFIX)

export function acpModelId(rawId) {
  const base = String(rawId ?? '').replace(/^person-/, '').replace(/-\d{6}$/, '')
  return ACP_PREFIX + base.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

export function rawModelId(modelId, available = []) {
  const candidates = available.filter(item => acpModelId(item.modelId) === modelId)
  return candidates.length === 1 ? candidates[0].modelId : undefined
}

export function workDirOf(request, fallback = process.cwd()) {
  for (const key of ['x-magpie-work-dir', 'x-magpie-cwd', 'x-working-directory', 'x-workspace-dir']) {
    let dir = request.headers.get(key)?.trim()
    if (!dir) continue
    try { dir = decodeURIComponent(dir) } catch { /* raw path */ }
    if (existsSync(dir)) return dir
  }
  return fallback
}

export function lastUserText(messages) {
  const content = messages?.findLast?.(message => message?.role === 'user')?.content
  return Array.isArray(content) ? content.map(part => typeof part === 'string' ? part : part?.type === 'text' ? part.text : '').join('') : String(content ?? '')
}

function usageOf(promptChars, replyChars) {
  const prompt_tokens = Math.max(1, Math.round(promptChars / 1.6))
  const completion_tokens = Math.max(1, Math.round(replyChars / 1.6))
  return { prompt_tokens, completion_tokens, total_tokens: prompt_tokens + completion_tokens }
}

function checkPermissions(info, initial = false) {
  const config = id => info?.configOptions?.find(option => option.id === id)?.currentValue
  if ((initial || config('_permissions') != null) && config('_permissions') !== 'ask_always') {
    throw new ProviderError('CLI 未启用逐次审批，已阻止发送。', 403, 'acp_unsafe_mode')
  }
}

function checkSelection(info, { rawModelId, effort }, initial = false) {
  checkPermissions(info, initial)
  const config = id => info?.configOptions?.find(option => option.id === id)?.currentValue
  for (const actual of [info?.models?.currentModelId, config('model')]) {
    if (actual != null && String(actual) !== rawModelId) throw new ProviderError('CLI 返回模型与所选模型不符，已阻止发送。', 400, 'acp_model_mismatch')
  }
  if (effort && config('effort') != null && config('effort') !== effort) {
    throw new ProviderError('CLI 返回推理档位与所选档位不符，已阻止发送。', 400, 'invalid_reasoning_effort')
  }
}

/** Reuse an active session directly. Only load after a process change and explicit capability negotiation. */
async function prepareSession(deps, signal) {
  const { client, entry, cwd } = deps
  const mcpServers = deps.mcpServers ?? []
  await client.ensureStarted()
  signal.throwIfAborted()
  if (entry.sessionId && entry.processGeneration === client.processGeneration) {
    if (deps.configureSession) await deps.configureSession(entry.sessionId, undefined, signal)
    signal.throwIfAborted()
    return entry.sessionId
  }
  let id = entry.sessionId
  let info
  let loaded = false
  if (id && client.capabilities?.loadSession === true) {
    try {
      info = await client.loadSession(id, cwd, { mcpServers, systemPrompt: deps.systemPrompt })
      loaded = true
    } catch (error) {
      if (![-32002, -32901].includes(error?.acpCode)) throw error
      id = null
    }
  } else id = null
  signal.throwIfAborted()
  if (!id) {
    info = await client.newSession(cwd, { mcpServers, systemPrompt: deps.systemPrompt })
    id = info?.sessionId
  }
  signal.throwIfAborted()
  if (!id || (info?.sessionId && info.sessionId !== id)) throw new ProviderError('CLI 未返回正确的会话标识。', 502, 'acp_no_session')
  if (loaded) checkPermissions(info, true)
  else checkSelection(info, deps, true)
  if (deps.configureSession) await deps.configureSession(id, info, signal)
  entry.sessionId = id
  entry.processGeneration = client.processGeneration
  return id
}

export const DEFAULT_IDLE_MS = 180_000
export const DEFAULT_HARD_MS = 600_000

export async function chatAcp(deps, input, init = {}) {
  const request = new Request(input, init)
  const signal = init.signal ?? request.signal
  const body = await request.json()
  const text = lastUserText(body.messages)
  if (!text.trim()) return jsonError(new ProviderError('请输入文字。', 400, 'invalid_request'))
  signal.throwIfAborted()
  const { client } = deps
  const stopPreparing = () => client.stop()
  signal.addEventListener('abort', stopPreparing, { once: true })
  let sessionId
  try {
    sessionId = await prepareSession(deps, signal)
  } catch (error) {
    client.stop()
    signal.throwIfAborted()
    return jsonError(error)
  } finally {
    signal.removeEventListener('abort', stopPreparing)
  }
  deps.onSession(sessionId)
  const meta = { id: `chatcmpl-acp-${randomUUID()}`, object: 'chat.completion.chunk', created: Math.floor(Date.now() / 1000), model: body.model }
  const encoder = new TextEncoder()
  const idleMs = deps.idleMs ?? (Number(process.env.DOUBAO_ACP_IDLE_MS) > 0 ? Number(process.env.DOUBAO_ACP_IDLE_MS) : DEFAULT_IDLE_MS)
  let cancel
  const stream = new ReadableStream({
    start(controller) {
      let closed = false
      let timer
      let chars = 0
      const send = data => controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
      const delta = (delta, finish_reason = null) => send({ ...meta, choices: [{ index: 0, delta, finish_reason }] })
      const close = (error, cancelled = false) => {
        if (closed) return
        closed = true
        clearTimeout(timer)
        unsubscribe()
        unsubscribeActivity()
        signal.removeEventListener('abort', cancel)
        if (error || cancelled) {
          client.cancel(sessionId)
          // Detach cancelled sessions immediately: delayed output must never hit a later turn.
          deps.entry.sessionId = null
          client.stop()
        }
        try {
          if (error && !cancelled) send({ error: { message: error.message, code: error.code || 'acp_error' } })
          if (!cancelled) controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()
        } catch { /* reader already cancelled */ }
        deps.onFinish()
      }
      cancel = () => close(null, true)
      const armIdle = () => {
        clearTimeout(timer)
        timer = setTimeout(() => close(new ProviderError('豆包 CLI 空闲超时，已取消。', 504, 'acp_idle_timeout')), idleMs)
        timer.unref?.()
      }
      const unsubscribeActivity = client.onActivity(armIdle)
      const unsubscribe = client.onUpdate(params => {
        if (closed || params?.sessionId !== sessionId) return
        const update = params.update
        const event = update?.sessionUpdate
        const piece = update?.content?.text
        try { deps.onTraceUpdate?.(update) } catch { /* observation must not affect the stream */ }
        if (event === 'config_option_update') {
          try { checkSelection(update, deps) } catch (error) { close(error) }
        } else if (event === 'agent_message_chunk' && piece) {
          chars += piece.length
          delta({ content: piece })
        } else if (event === 'agent_thought_chunk' && piece) {
          delta({ reasoning_content: piece })
        } else if (event === 'tool_call' || event === 'tool_call_update') {
          // DSH tools execute through the bridge and retain their own approval/result path.
          // Never disguise CLI tool activity as reasoning text.
          try {
            const rejected = deps.onToolCall?.(update)
            if (rejected instanceof Error) close(rejected)
          } catch (error) { close(error) }
        }
      })
      signal.addEventListener('abort', cancel, { once: true })
      armIdle()
      // Do not retry a dispatched prompt: a tool could already have changed a file.
      client.prompt(sessionId, text, deps.hardMs ?? DEFAULT_HARD_MS).then(result => {
        if (closed) return
        if (result?.stopReason === 'cancelled') return close(new ProviderError('豆包 CLI 已取消生成。', 499, 'acp_cancelled'))
        delta({}, result?.stopReason === 'max_tokens' ? 'length' : 'stop')
        const usage = result?.usage
        const reported = Number.isSafeInteger(usage?.inputTokens) && Number.isSafeInteger(usage?.outputTokens)
        send({ ...meta, choices: [], usage: reported ? {
          prompt_tokens: usage.inputTokens, completion_tokens: usage.outputTokens, estimated: false,
          total_tokens: usage.totalTokens ?? (usage.inputTokens + usage.outputTokens),
        } : { ...usageOf(text.length, chars), estimated: true } })
        close()
      }).catch(error => close(error))
    },
    cancel() { cancel?.() },
  })
  return new Response(stream, { headers: { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-cache, no-transform' } })
}

export function jsonError(error) {
  const status = error?.status >= 400 && error.status <= 599 ? error.status : 502
  const code = error?.code || 'internal_error'
  return Response.json({ error: { message: String(error?.message || error), type: code, code } }, { status })
}

export const defaultPermissionHandler = async method => method === 'session/request_permission' ? denyPermission() : undefined
export const _internal = { usageOf, workDirOf, lastUserText }
