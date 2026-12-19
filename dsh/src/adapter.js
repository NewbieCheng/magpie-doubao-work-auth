/**
 * DSH LlmAdapter for Doubao Work.
 *
 * 用 magpie 的 chat() 处理与豆包上游的完整协议（临时会话、工具 JSON 协议、
 * 图片上传、上下文复用、额度墙冷却），这里只负责 DSH 词汇的进出转换。
 */
import { BASE } from './magpie/session.mjs'
import { buildUpstreamBody, parseSseEvents, openAiEventsToChunks, lastUserTextFromMessages } from './conversion.js'
import { normalizeCliImageEvents } from './image-embed.mjs'

export const ROUTE = 'doubao-work'
export const DISPLAY_NAME = '豆包工作'

const EFFORT_LABELS = {
  none: '关闭',
  minimal: '极低',
  low: '低',
  medium: '中',
  high: '高',
  xhigh: '超高',
  max: '最高',
  auto: '自动',
}

function textOf(content) {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content.filter(block => block?.type === 'text').map(block => String(block.text ?? '')).join('\n\n')
}

/**
 * Native CLI sessions own their conversation history. Send only the current
 * DSH turn after the last assistant reply; auxiliary callers with no assistant
 * history send all their user messages on their isolated session.
 */
export function nativeCliPrompt(options) {
  const messages = Array.isArray(options.messages) ? options.messages : []
  let lastAssistant = -1
  for (let i = messages.length - 1; i >= 0; i -= 1) if (messages[i]?.role === 'assistant') { lastAssistant = i; break }
  const fresh = messages.slice(lastAssistant + 1)
  const parts = []
  for (const message of fresh) {
    if (Array.isArray(message?.content) && message.content.some(block => block?.type === 'image')) {
      throw Object.assign(new Error('本机 CLI 模型只支持文本输入；需要图片输入请选择网页模型。'), { code: 'UNSUPPORTED_CONTENT' })
    }
    if (message?.role === 'user') {
      const text = textOf(message.content)
      if (text.trim()) parts.push(text)
    } else if (message?.role === 'assistant') {
      const text = textOf(message.content)
      if (text.trim()) parts.push(`[之前的助手回复]\n${text}`)
    }
  }
  if (!parts.length) parts.push(lastUserTextFromMessages(messages))
  return parts.join('\n\n')
}

/**
 * DSH carries the agent system prompt as leading `role:"system"` messages.
 * Forward those (and developer updates) as one native system-prompt override;
 * `options.system` is still supported for auxiliary/third-party callers.
 */
export function nativeCliSystem(options) {
  const parts = []
  if (typeof options.system === 'string' && options.system.trim()) parts.push(options.system.trim())
  for (const message of options.messages ?? []) {
    if (message?.role !== 'system' && message?.role !== 'developer') continue
    const text = textOf(message.content).trim()
    if (text) parts.push(text)
  }
  return [...new Set(parts)].join('\n\n')
}

function rateBadge(model) {
  // CLI models are already identified by their "· CLI" name suffix.
  // Do not add a second "本机 CLI" badge in the DSH model picker.
  if (model.transport === 'acp') return undefined
  if (!model.rate) return undefined
  const tone = model.rate === '免费' || model.rate === '0.01x' ? 'success' : 'neutral'
  return { text: model.rate, tone }
}

function modelName(model) {
  return model.name || model.id
}

function resolvedInfo(provider, model) {
  const efforts = (model.levels || []).map((id) => {
    const label = EFFORT_LABELS[id] || id
    return {
      id,
      name: label,
      ...(id === 'auto' ? { description: '由豆包自动选择推理档位' } : {}),
    }
  })
  const defaultEffort = model.defaultEffort && (model.levels || []).includes(model.defaultEffort)
    ? model.defaultEffort : undefined
  return {
    provider,
    id: model.id,
    name: modelName(model),
    inputModalities: model.transport === 'acp' ? ['text'] : ['text', 'image'],
    context: { contextWindow: model.contextWindow || 256_000 },
    ...(model.maxTokens ? { defaultMaxTokens: Number(model.maxTokens) } : {}),
    ...(efforts.length ? { reasoning: { efforts, ...(defaultEffort ? { defaultEffort } : {}) } } : {}),
  }
}

/**
 * 把任意上游/网络错误映射到 DSH 的 provider-neutral failure。
 * `LlmError` 实例直接返回自己的 failure。
 */
export function mapErrorToFailure(error, LlmError) {
  if (error instanceof LlmError) return error.failure
  const status = Number(error?.status) || undefined
  const rawCode = String(error?.upstreamCode || error?.code || '').toLowerCase()
  const message = String(error?.message || error || '豆包工作请求失败。')
  let code = 'UNKNOWN'
  if (error?.name === 'AbortError') code = 'ABORTED'
  if (code === 'UNKNOWN') {
    if (/sign_in|session_expired|credential_missing|expired|登录态|login_required|auth_unavailable|authentication required|未登录|还没登录|请先登录|doubao login/.test(rawCode + ' ' + message) || error?.signIn) {
      code = 'ACCOUNT_SIGN_IN_REQUIRED'
    } else if (rawCode === 'captcha_required' || rawCode === 'quota_wall') {
      // 风控/额度墙不应被 DSH 快速重试，否则会延长冷却。
      code = 'CONTENT_REFUSED'
    } else if (status === 401) {
      code = 'ACCOUNT_SIGN_IN_REQUIRED'
    } else if (status === 402) {
      code = 'QUOTA'
    } else if (status === 403) {
      code = 'AUTH'
    } else if (status === 404) {
      code = /model|模型/.test(rawCode + ' ' + message) ? 'UNKNOWN_MODEL' : 'INVALID_REQUEST'
    } else if (status === 400 || status === 422) {
      code = /reasoning_effort/.test(rawCode + ' ' + message) ? 'UNSUPPORTED_REASONING_EFFORT' : 'INVALID_REQUEST'
    } else if (status === 408) {
      code = 'TIMEOUT'
    } else if (rawCode === 'acp_idle_timeout' || /没有任何输出|空闲超时/.test(message)) {
      code = 'TIMEOUT'
    } else if (rawCode === 'acp_cli_missing') {
      code = 'UNKNOWN'
    } else if (rawCode === 'cli_native_tool_blocked') {
      code = 'INVALID_REQUEST'
    } else if (status === 429) {
      code = /quota|额度|积分/.test(rawCode + ' ' + message) ? 'QUOTA' : 'RATE_LIMIT'
    } else if (status >= 500) {
      code = 'SERVER'
    } else if (/fetch failed|econn|network|socket|terminated|und_err|timed? ?out/i.test(rawCode + ' ' + message)) {
      code = 'TRANSPORT'
    } else if (rawCode === 'unsupported_content' || rawCode === 'unsupported_image') {
      code = 'UNSUPPORTED_CONTENT'
    } else if (rawCode === 'invalid_request' || rawCode === 'prompt_too_long' || rawCode === 'invalid_reasoning_effort') {
      code = 'INVALID_REQUEST'
    }
  }
  return {
    code,
    message,
    ...(status ? { status } : {}),
  }
}

function retryAfterOf(response) {
  const raw = response?.headers?.get?.('retry-after')
  if (!raw) return undefined
  const seconds = Number(raw)
  if (Number.isFinite(seconds) && seconds > 0) return Math.round(seconds * 1000)
  const date = Date.parse(raw)
  if (Number.isFinite(date) && date > Date.now()) return date - Date.now()
  return undefined
}

export function createDoubaoAdapterClass({ LlmAdapter, LlmError, chat, manager, getAttachments, resolveWorkDir, activity, policyFor, getTrace }) {
  if (typeof LlmAdapter !== 'function') throw new Error('createDoubaoAdapterClass requires LlmAdapter')
  if (typeof LlmError !== 'function') throw new Error('createDoubaoAdapterClass requires LlmError')
  if (typeof chat !== 'function') throw new Error('createDoubaoAdapterClass requires chat()')

  return class DoubaoWorkAdapter extends LlmAdapter {
    providerInfo(provider) {
      if (provider !== ROUTE) throw new LlmError(`Unknown Doubao Work route "${provider}"`, 'UNKNOWN_MODEL')
      return { id: provider, name: DISPLAY_NAME }
    }

    async listModels(provider) {
      if (provider !== ROUTE) return []
      const models = await manager.listVisibleModels()
      return models.map((model) => {
        const acp = model.transport === 'acp'
        return {
          provider,
          id: model.id,
          name: modelName(model),
          description: acp
            ? '工具与权限跟随 DSH 会话'
            : (model.rate ? `豆包工作 · ${model.rate} 倍率` : '豆包工作'),
          inputModalities: acp ? ['text'] : ['text', 'image'],
          ...(rateBadge(model) ? { badge: rateBadge(model) } : {}),
        }
      })
    }

    async resolveModel(provider, modelId, signal) {
      if (provider !== ROUTE) throw new LlmError(`Unknown Doubao Work route "${provider}"`, 'UNKNOWN_MODEL')
      const model = await manager.findModel(modelId, signal)
      if (!model) {
        throw new LlmError(`豆包工作当前账号没有模型 "${modelId}"，请刷新模型列表后重试。`, 'UNKNOWN_MODEL')
      }
      return resolvedInfo(provider, model)
    }

    async *stream(options) {
      let failure
      let traceHandle = null
      let traceStatus = 'completed'
      const start = Date.now()
      const mark = label => activity?.record('stream', label, options.sessionId, `${options.model} · ${Date.now() - start} ms`)
      let usageAccount
      try {
        if (options.provider !== ROUTE) {
          throw new LlmError(`Unknown Doubao Work route "${options.provider}"`, 'UNKNOWN_MODEL')
        }
        const webUid = manager.account?.uid
        const model = await manager.findModel(options.model, options.signal)
        if (!model) {
          throw new LlmError(`豆包工作当前账号没有模型 "${options.model}"，请刷新模型列表后重试。`, 'UNKNOWN_MODEL')
        }
        if (options.reasoningEffort && !(model.levels || []).includes(String(options.reasoningEffort))) {
          throw new LlmError(
            `模型 "${model.name || model.id}" 不支持推理档位 "${options.reasoningEffort}"（可选：${(model.levels || []).join(' / ') || '无'}）。`,
            'UNSUPPORTED_REASONING_EFFORT',
          )
        }
        let response
        if (model.transport === 'acp') {
          // Native CLI agent loop; every tool call comes back through the step-bound reverse MCP bridge.
          if (!manager.acp) throw new LlmError('本机 CLI 尚未初始化。', 'UNKNOWN')
          let prompt
          try { prompt = nativeCliPrompt(options) }
          catch (error) { throw new LlmError(error.message, error.code || 'UNSUPPORTED_CONTENT') }
          if (!prompt.trim()) throw new LlmError('本机 CLI 只支持文本输入，请在最后一条消息里输入文字。', 'UNSUPPORTED_CONTENT')
          const cwd = resolveWorkDir?.(options.sessionId)
          if (!cwd || !options.sessionId) throw new LlmError('CLI 需要绑定本机 DSH 会话与项目目录。', 'INVALID_REQUEST')
          const policy = policyFor?.(options.sessionId, cwd)
          if (policy) activity?.record('policy', `DSH · ${policy.preset}`, options.sessionId, `${policy.mode} / ${policy.approval} → 反向 MCP 工具桥`)
          const budget = options.maxTokens ?? model.maxTokens
          const hint = Number.isSafeInteger(budget) && budget > 0 ? `本轮输出预算为 ${budget} tokens，请在预算内完整回复。\n` : ''
          const text = hint + prompt
          usageAccount = manager.acp.cli?.identity || 'cli'
          mark('启动 CLI 请求')
          if ((options.purpose ?? 'chat') === 'chat') {
            try {
              traceHandle = await getTrace?.(options.sessionId, {
                model: model.name || model.id,
                // In-memory only: used to locate this turn's CLI-local trajectory.
                // Neither this prompt nor any trajectory path is appended to DSH.
                prompt,
                hasToolPolicy: Array.isArray(options.tools) && options.tools.length > 0,
              }) ?? null
            } catch { traceHandle = null }
          }
          response = await manager.acp.chat({
            model: options.model,
            rawModelId: model.acpModelId,
            effort: options.reasoningEffort ?? model.defaultEffort,
            prompt: text,
            tools: options.tools ?? [],
            system: nativeCliSystem(options),
            purpose: options.purpose,
            cwd,
            sessionKey: String(options.sessionId),
            signal: options.signal,
            onTraceActivity: traceHandle?.update,
          })
        } else {
          usageAccount = `web:${manager.account?.uid}`
          const session = await manager.getSession(options.signal)
          if (webUid && webUid !== manager.account?.uid) throw new LlmError('网页账号已变更，请重新发送请求。', 'INVALID_REQUEST')
          const attachments = typeof getAttachments === 'function' ? getAttachments() : undefined
          const body = await buildUpstreamBody({ ...options, maxTokens: options.maxTokens ?? model.maxTokens }, { attachments })
          response = await chat(session, `${BASE}/v1/chat/completions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: options.signal,
          })
        }

        if (!response.ok) {
          let payload
          try { payload = await response.json() } catch { /* 非 JSON 错误体 */ }
          const info = payload?.error ?? payload ?? {}
          const failureInfo = mapErrorToFailure({
            status: response.status,
            upstreamCode: info.code || info.type,
            message: info.message || `豆包工作请求失败（HTTP ${response.status}）。`,
          }, LlmError)
          const retryAfterMs = retryAfterOf(response)
          throw new LlmError(failureInfo.message, failureInfo.code, {
            ...(response.status ? { status: response.status } : {}),
            ...(retryAfterMs ? { providerRetryAfterMs: retryAfterMs } : {}),
          })
        }

        const contentType = String(response.headers.get('content-type') || '').toLowerCase()
        if (!contentType.includes('text/event-stream')) {
          // 兜底：非流式 JSON 响应也按同一条 chunk 管道翻译。
          const payload = await response.json()
          const choice = payload?.choices?.[0]
          const synthetic = [{
            choices: [{
              index: 0,
              delta: choice?.message ?? {},
              finish_reason: choice?.finish_reason ?? 'stop',
            }],
            ...(payload?.usage ? { usage: payload.usage } : {}),
          }]
          const events = (async function* () { yield* synthetic })()
          const normalized = model.transport === 'acp' ? normalizeCliImageEvents(events) : events
          for await (const chunk of openAiEventsToChunks(normalized, { provider: options.provider, model: options.model })) {
            yield chunk
          }
          return
        }

        const stream = parseSseEvents(response.body, options.signal)
        let first = true, text = true, estimated = true
        const events = (async function* () {
          for await (const event of stream) {
            if (event.usage?.estimated === false) estimated = false
            if (first) { mark('收到首个增量事件'); first = false }
            yield event
          }
        })()
        const normalized = model.transport === 'acp' ? normalizeCliImageEvents(events) : events
        for await (const chunk of openAiEventsToChunks(normalized, { provider: options.provider, model: options.model })) {
          if (chunk.type === 'usage') activity?.count(usageAccount, model.id, chunk.usage, estimated)
          if (text && chunk.type === 'text-delta') { mark('输出首段正文'); text = false }
          if (chunk.type === 'finish') mark(`结束 · ${chunk.reason.kind}`)
          yield chunk
        }
      } catch (error) {
        traceStatus = options.signal?.aborted ? 'cancelled' : 'failed'
        mark(options.signal?.aborted ? '已停止' : '请求失败')
        if (options.signal?.aborted) {
          failure = { code: 'ABORTED', message: '已取消请求。' }
          yield { type: 'finish', reason: { kind: 'aborted', failure } }
          return
        }
        const mapped = mapErrorToFailure(error, LlmError)
        const llmError = error instanceof LlmError ? error : new LlmError(mapped.message, mapped.code, mapped.status ? { status: mapped.status } : undefined)
        yield { type: 'finish', reason: { kind: 'error', failure: llmError.failure } }
      } finally {
        if (traceHandle) {
          const status = options.signal?.aborted ? 'cancelled' : traceStatus
          try { await traceHandle.finish({ status }) } catch { /* observation must never affect the model stream */ }
        }
      }
    }
  }
}
