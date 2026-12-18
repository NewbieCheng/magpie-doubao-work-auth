/**
 * DSH LlmAdapter for Doubao Work.
 *
 * 用 magpie 的 chat() 处理与豆包上游的完整协议（临时会话、工具 JSON 协议、
 * 图片上传、上下文复用、额度墙冷却），这里只负责 DSH 词汇的进出转换。
 */
import { BASE } from './magpie/session.mjs'
import { buildUpstreamBody, parseSseEvents, openAiEventsToChunks, lastUserTextFromMessages } from './conversion.js'

export const ROUTE = 'doubao-work'
export const DISPLAY_NAME = '豆包工作'

const EFFORT_LABELS = {
  low: '低',
  medium: '中',
  high: '高',
  xhigh: '超高',
  max: '最高',
  auto: '自动',
}

function rateBadge(model) {
  if (model.transport === 'acp') return { text: '本机 CLI', tone: 'info' }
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
    ...(model.transport !== 'acp' && model.maxTokens ? { defaultMaxTokens: Number(model.maxTokens) } : {}),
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

export function createDoubaoAdapterClass({ LlmAdapter, LlmError, chat, manager, getAttachments, resolveWorkDir }) {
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
            ? '豆包 CLI · 本机 ACP · 可读写本地文件'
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
      try {
        if (options.provider !== ROUTE) {
          throw new LlmError(`Unknown Doubao Work route "${options.provider}"`, 'UNKNOWN_MODEL')
        }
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
          // 本地 CLI 通路：只把最后一轮用户文本交给 ACP，工具由豆包 CLI 在本机执行。
          if (!manager.acp) throw new LlmError('本地 ACP 能力没有初始化。', 'UNKNOWN')
          const prompt = lastUserTextFromMessages(options.messages)
          if (!prompt.trim()) {
            throw new LlmError('ACP 本地模型只支持文本输入，请在最后一条消息里输入文字。', 'UNSUPPORTED_CONTENT')
          }
          let cwd
          try { cwd = typeof resolveWorkDir === 'function' ? resolveWorkDir(options.sessionId) : undefined } catch { cwd = undefined }
          if (!cwd) {
            try { cwd = typeof resolveWorkDir === 'function' ? resolveWorkDir() : process.cwd() } catch { cwd = process.cwd() }
          }
          response = await manager.acp.chat({
            model: options.model,
            prompt,
            cwd: cwd || process.cwd(),
            sessionKey: options.sessionId ? String(options.sessionId) : '',
            signal: options.signal,
          })
        } else {
          const session = await manager.getSession(options.signal)
          const attachments = typeof getAttachments === 'function' ? getAttachments() : undefined
          const body = await buildUpstreamBody(options, { attachments })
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
          for await (const chunk of openAiEventsToChunks(events, { provider: options.provider, model: options.model })) {
            yield chunk
          }
          return
        }

        const events = parseSseEvents(response.body, options.signal)
        for await (const chunk of openAiEventsToChunks(events, { provider: options.provider, model: options.model })) {
          yield chunk
        }
      } catch (error) {
        if (options.signal?.aborted) {
          failure = { code: 'ABORTED', message: '已取消请求。' }
          yield { type: 'finish', reason: { kind: 'aborted', failure } }
          return
        }
        const mapped = mapErrorToFailure(error, LlmError)
        const llmError = error instanceof LlmError ? error : new LlmError(mapped.message, mapped.code, mapped.status ? { status: mapped.status } : undefined)
        yield { type: 'finish', reason: { kind: 'error', failure: llmError.failure } }
      }
    }
  }
}
