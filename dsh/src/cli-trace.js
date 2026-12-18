/**
 * Durable, clearly-labelled observation of tool activity inside the official
 * Doubao CLI agent loop. These records are never DSH tool calls and never enter
 * the model-visible session surface. They are read by our own conversation node.
 */
import { randomUUID } from 'node:crypto'
import {
  CLI_TRACE_RECORD, CLI_TRACE_VERSION, CLI_TOOL_KINDS, CLI_TOOL_STATUSES, foldCliTrace,
} from './cli-trace-state.mjs'

const MAX_REDACTED = 320
const SUMMARY_FIELDS = Object.freeze([
  'command', 'cmd', 'script', 'shell', 'path', 'file_path', 'filePath', 'target_file',
  'pattern', 'glob', 'query', 'url', 'description', 'agent', 'subagent_type',
])

/** Best-effort redaction for model/tool-supplied command summaries before display/persistence. */
export function redactTraceText(value, max = MAX_REDACTED) {
  if (typeof value !== 'string' && typeof value !== 'number') return ''
  let out = String(value)
  if (out.length > max * 8) out = `${out.slice(0, max * 8)}…`
  out = out
    .replace(/([?&](?:x-)?(?:signature|sig|token|access_token|api[_-]?key|authorization|auth|key|secret|expires)=)[^&#\s]+/gi, '$1[REDACTED]')
    .replace(/\b(Bearer\s+)[A-Za-z0-9._~+/=-]{10,}/gi, '$1[REDACTED]')
    .replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}\b/g, '[REDACTED]')
    .replace(/\b(?:sk|rk|pk)-(?:proj-)?[A-Za-z0-9_-]{14,}\b/g, '[REDACTED]')
    .replace(/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{18,}\b/g, '[REDACTED]')
    .replace(/\bgithub_pat_[A-Za-z0-9_]{18,}\b/g, '[REDACTED]')
    .replace(/\b((?:[A-Z][A-Z0-9_]*)?(?:TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|APIKEY|ACCESS_KEY|AUTHORIZATION|CREDENTIALS?)\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s;&|]+)/gi, '$1[REDACTED]')
    .replace(/((?:--?|\/)(?:password|passwd|pwd|token|secret|api[-_]?key|authorization|auth|access[-_]?token|credentials?)(?:=|\s+))(?:"[^"]*"|'[^']*'|[^\s;&|]+)/gi, '$1[REDACTED]')
  out = out.replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim()
  return out.length > max ? `${out.slice(0, Math.max(1, max - 1))}…` : out
}

function parseMaybeJson(value) {
  if (typeof value !== 'string') return value
  const raw = value.trim()
  if (!raw || raw.length > 64_000 || !/^[{["]/.test(raw)) return undefined
  try { return JSON.parse(raw) } catch { return undefined }
}

/**
 * Extract only allowlisted input hints (commands, paths, patterns...). Raw file
 * contents, result bodies, environment dumps and unknown fields are not copied.
 */
export function summarizeToolInput(rawInput) {
  if (rawInput === undefined || rawInput === null) return undefined
  if (typeof rawInput === 'string') {
    const parsed = parseMaybeJson(rawInput)
    if (parsed !== undefined) return summarizeToolInput(parsed)
    const value = redactTraceText(rawInput)
    return value || undefined
  }
  if (typeof rawInput !== 'object' || Array.isArray(rawInput)) return undefined
  const parts = []
  const seen = new Set()
  for (const field of SUMMARY_FIELDS) {
    if (!Object.hasOwn(rawInput, field)) continue
    const raw = rawInput[field]
    if (typeof raw !== 'string' && typeof raw !== 'number') continue
    let value = redactTraceText(String(raw))
    if (!value) continue
    if (field === 'url') {
      try {
        const url = new URL(value)
        if (url.protocol === 'https:' || url.protocol === 'http:') value = `${url.origin}${url.pathname}`
      } catch { /* keep redacted raw hint */ }
    }
    if (!value || seen.has(value)) continue
    seen.add(value)
    parts.push(value)
    if (parts.length >= 2) break
  }
  return parts.length ? parts.join(' · ') : undefined
}

/** Convert an ACP tool notification into the small allowlisted observation delta. */
export function traceToolUpdate(update) {
  if (!update || (update.sessionUpdate !== 'tool_call' && update.sessionUpdate !== 'tool_call_update')) return undefined
  if (typeof update.toolCallId !== 'string' || !update.toolCallId.trim()) return undefined
  const tool = { id: update.toolCallId.trim().slice(0, 140) }
  const title = redactTraceText(typeof update.title === 'string' ? update.title : '', 120)
  if (title) tool.title = title
  if (CLI_TOOL_KINDS.includes(update.kind)) tool.kind = update.kind
  if (CLI_TOOL_STATUSES.includes(update.status)) tool.status = update.status
  const summary = summarizeToolInput(update.rawInput)
  if (summary) tool.summary = summary
  return { id: tool.id, ...tool }
}

const NOOP_HANDLE = Object.freeze({ finish: async () => false })

async function defaultLoadAppender() {
  for (const specifier of ['@deepseek-ai/dsh-session-store', '@deepseek-ai/dsh-session']) {
    try {
      const module = await import(specifier)
      if (typeof module?.appendPluginRecord === 'function') return module.appendPluginRecord
    } catch { /* try the next compatible runtime module name */ }
  }
  return undefined
}

export class CliTrace {
  constructor({ ctx, logger = console, loadAppender = defaultLoadAppender } = {}) {
    this.ctx = ctx
    this.logger = logger
    this.loadAppender = loadAppender
    this.appendPluginRecord = undefined
    this.loading = undefined
    this.active = new Map()
    this.warned = false
  }

  warn(error) {
    if (this.warned) return
    this.warned = true
    this.logger?.warn?.(`[llm-doubao-work] CLI 活动时间线暂不可用（不影响模型回复）：${String(error?.message || error)}`)
  }

  async ready() {
    if (typeof this.appendPluginRecord === 'function') return true
    if (!this.loading) this.loading = Promise.resolve()
      .then(() => this.loadAppender())
      .then((fn) => {
        if (typeof fn !== 'function') throw new Error('DSH 会话存储未公开 appendPluginRecord')
        this.appendPluginRecord = fn
        return fn
      })
      .catch((error) => { this.warn(error); return undefined })
    return Boolean(await this.loading)
  }

  liveSession(sessionId) {
    try {
      const sessions = this.ctx?.get?.('sessions') ?? this.ctx?.sessions
      return sessions?.get?.(sessionId)
    } catch {
      return undefined
    }
  }

  append(session, payload) {
    try {
      return this.appendPluginRecord(session, CLI_TRACE_RECORD, payload)
    } catch (error) {
      this.warn(error)
      return undefined
    }
  }

  /**
   * Open a card for a main CLI turn. All failures are observational only and
   * return a no-op handle so they can never fail the model response.
   */
  async begin(sessionId, { model } = {}) {
    try {
      if (!sessionId) return NOOP_HANDLE
      if (!(await this.ready())) return NOOP_HANDLE
      const session = this.liveSession(sessionId)
      if (!session) return NOOP_HANDLE
      const traceId = randomUUID()
      const at = Date.now()
      const modelName = redactTraceText(model || '', 90)
      const payload = {
        version: CLI_TRACE_VERSION, traceId, phase: 'begin', at, ...(modelName ? { model: modelName } : {}),
      }
      const seq = this.append(session, payload)
      if (typeof seq !== 'number') return NOOP_HANDLE
      const key = String(sessionId)
      const active = { traceId, session, key, startedAt: at, finished: false, state: foldCliTrace(undefined, payload, { seq, time: at }) }
      this.active.set(key, active)
      return {
        update: event => this.onActivity(event),
        finish: async (details = {}) => this.finish(active, details),
      }
    } catch (error) {
      this.warn(error)
      return NOOP_HANDLE
    }
  }

  /** Called synchronously from AcpManager's per-tool observer. */
  onActivity(event) {
    try {
      if (!event || event.origin === 'bridge') return false
      const active = this.active.get(String(event.sessionKey ?? ''))
      if (!active || active.finished) return false
      const tool = traceToolUpdate(event.update)
      if (!tool) return false
      const at = Date.now()
      const payload = { version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'tool', at, tool }
      const next = foldCliTrace(active.state, payload, { seq: active.state?.seq, time: at })
      if (next === active.state) return false
      const seq = this.append(active.session, payload)
      if (typeof seq !== 'number') return false
      active.state = next
      return true
    } catch (error) {
      this.warn(error)
      return false
    }
  }

  finish(active, details = {}) {
    try {
      if (!active || active.finished) return false
      active.finished = true
      if (this.active.get(active.key) === active) this.active.delete(active.key)
      const at = Date.now()
      const status = ['failed', 'cancelled'].includes(details.status) ? details.status : 'completed'
      const payload = {
        version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'finish', at, status,
        durationMs: Math.max(0, at - active.startedAt),
      }
      const seq = this.append(active.session, payload)
      if (typeof seq === 'number') {
        active.state = foldCliTrace(active.state, payload, { seq, time: at })
        return true
      }
      return false
    } catch (error) {
      this.warn(error)
      return false
    }
  }

  dispose() {
    for (const active of this.active.values()) active.finished = true
    this.active.clear()
  }
}
