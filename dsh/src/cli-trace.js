/**
 * Durable, clearly-labelled observation of CLI-internal activity. Version 2
 * records every ACP-reported phase: returned thought text, tool inputs/outputs
 * and errors, each title/status transition, plan updates and measured phase
 * timing. These records are never DSH tool calls and never enter the
 * model-visible session surface.
 */
import { randomUUID } from 'node:crypto'
import {
  CLI_TRACE_RECORD, CLI_TRACE_VERSION, CLI_TOOL_KINDS, CLI_TOOL_STATUSES, foldCliTrace,
} from './cli-trace-state.mjs'
import {
  defaultLocalTrajectoryRoot, readLocalTrajectoryTurn, snapshotLocalTrajectories,
} from './cli-local-trajectory.mjs'

const MAX_REDACTED = 320
export const MAX_TRACE_TEXT = 48_000
const MAX_TRACE_DEPTH = 8
const MAX_TRACE_NODES = 1_600
const MAX_TRACE_KEYS = 240
const SUMMARY_FIELDS = Object.freeze([
  'command', 'cmd', 'script', 'shell', 'path', 'file_path', 'filePath', 'target_file',
  'pattern', 'glob', 'query', 'url', 'description', 'agent', 'subagent_type',
])
const TOOL_FIELDS = Object.freeze([
  'sessionUpdate', 'toolCallId', 'title', 'kind', 'status', 'rawInput', 'rawOutput',
  'content', 'locations', 'error', 'rawError',
])
const SENSITIVE_KEY = /^(?:authorization|proxy-authorization|cookie|cookies|set-cookie|token|access[_-]?token|refresh[_-]?token|id[_-]?token|session[_-]?token|auth[_-]?token|password|passwd|secret|client[_-]?secret|api[_-]?key|apikey|credential|credentials|private[_-]?key|x[_-]?signature|signature)$/i

/**
 * Redact common credential forms while preserving the surrounding text and
 * whitespace. This is used for returned thought bodies as well as tool data.
 */
export function redactSensitiveText(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return ''
  let out = String(value)
  out = out
    .replace(/([?&](?:x-)?(?:signature|sig|token|access_token|api[_-]?key|authorization|auth|key|secret|expires)=)[^&#\s]+/gi, '$1[REDACTED]')
    .replace(/\b(Bearer\s+)[A-Za-z0-9._~+/=-]{10,}/gi, '$1[REDACTED]')
    .replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}\b/g, '[REDACTED]')
    .replace(/\b(?:sk|rk|pk)-(?:proj-)?[A-Za-z0-9_-]{14,}\b/g, '[REDACTED]')
    .replace(/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{18,}\b/g, '[REDACTED]')
    .replace(/\bgithub_pat_[A-Za-z0-9_]{18,}\b/g, '[REDACTED]')
    // JSON / YAML / log-style `"token": "..."`, `password: ...`, `cookie=...`.
    .replace(/(["']?(?:authorization|proxy-authorization|cookie|cookies|set-cookie|token|access[_-]?token|refresh[_-]?token|id[_-]?token|session[_-]?token|auth[_-]?token|password|passwd|secret|client[_-]?secret|api[_-]?key|apikey|credential|credentials|private[_-]?key|x[_-]?signature|signature)["']?\s*[:=]\s*)(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^\s,;}]+)/gi, '$1[REDACTED]')
    .replace(/\b((?:[A-Z][A-Z0-9_]*)?(?:TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|APIKEY|ACCESS_KEY|AUTHORIZATION|CREDENTIALS?)\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s;&|]+)/gi, '$1[REDACTED]')
    .replace(/((?:--?|\/)(?:password|passwd|pwd|token|secret|api[-_]?key|authorization|auth|access[-_]?token|credentials?)(?:=|\s+))(?:"[^"]*"|'[^']*'|[^\s;&|]+)/gi, '$1[REDACTED]')
  return out
}

/** Preserve whitespace/newlines for verbatim thought/tool bodies; truncate explicitly. */
export function clipTraceText(value, max = MAX_TRACE_TEXT) {
  const source = typeof value === 'string' ? value : String(value ?? '')
  if (source.length <= max) return source
  return `${source.slice(0, max)}\n…[已截断：保留 ${max.toLocaleString('en-US')} / ${source.length.toLocaleString('en-US')} 字符]`
}

/** Collapse a short single-line credential-safe title/command summary. */
export function redactTraceText(value, max = MAX_REDACTED) {
  if (typeof value !== 'string' && typeof value !== 'number') return ''
  let out = redactSensitiveText(value)
  if (out.length > max * 8) out = `${out.slice(0, max * 8)}…`
  out = out.replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim()
  return out.length > max ? `${out.slice(0, Math.max(1, max - 1))}…` : out
}

/**
 * Structured sanitization for args/results/content. Unknown fields are kept,
 * binary/large structures are bounded with explicit markers, and values under
 * credential-looking keys are replaced without traversing their contents.
 */
export function sanitizeTraceValue(value, limits = {}) {
  const maxText = limits.maxText ?? MAX_TRACE_TEXT
  const maxNodes = limits.maxNodes ?? MAX_TRACE_NODES
  const budget = { nodes: 0 }
  const walk = (input, depth) => {
    if (++budget.nodes > maxNodes) return '[trace limit: too many fields]'
    if (typeof input === 'string') return clipTraceText(redactSensitiveText(input), maxText)
    if (input === null || typeof input === 'boolean') return input
    if (typeof input === 'number') return Number.isFinite(input) ? input : `[non-finite number: ${String(input)}]`
    if (typeof input === 'bigint') return String(input)
    if (typeof input !== 'object') return String(input)
    if (depth >= MAX_TRACE_DEPTH) return '[trace limit: max depth]'
    if (Array.isArray(input)) {
      const out = []
      const count = Math.min(input.length, MAX_TRACE_KEYS)
      for (let i = 0; i < count; i += 1) out.push(walk(input[i], depth + 1))
      if (input.length > count) out.push(`[trace limit: ${input.length - count} more items]`)
      return out
    }
    const out = {}
    const keys = Object.keys(input)
    const count = Math.min(keys.length, MAX_TRACE_KEYS)
    for (let i = 0; i < count; i += 1) {
      const key = keys[i]
      out[key] = SENSITIVE_KEY.test(key) ? '[REDACTED]' : walk(input[key], depth + 1)
    }
    if (keys.length > count) out['…'] = `[trace limit: ${keys.length - count} more keys]`
    return out
  }
  return walk(value, 0)
}

function parseMaybeJson(value) {
  if (typeof value !== 'string') return value
  const raw = value.trim()
  if (!raw || raw.length > 64_000 || !/^[{["]/.test(raw)) return undefined
  try { return JSON.parse(raw) } catch { return undefined }
}

/** Short allowlisted hint for the collapsed row; the full input lives in tool.input. */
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

/** Convert an ACP tool notification into an allowlisted full observation delta. */
export function traceToolUpdate(update) {
  if (!update || (update.sessionUpdate !== 'tool_call' && update.sessionUpdate !== 'tool_call_update')) return undefined
  if (typeof update.toolCallId !== 'string' || !update.toolCallId.trim()) return undefined
  const tool = { id: update.toolCallId.trim().slice(0, 140) }
  const title = redactTraceText(typeof update.title === 'string' ? update.title : '', 160)
  if (title) tool.title = title
  if (CLI_TOOL_KINDS.includes(update.kind)) tool.kind = update.kind
  if (CLI_TOOL_STATUSES.includes(update.status)) tool.status = update.status
  if (update.rawInput !== undefined) {
    tool.input = sanitizeTraceValue(update.rawInput)
    const summary = summarizeToolInput(update.rawInput)
    if (summary) tool.summary = summary
  }
  if (update.rawOutput !== undefined) tool.output = sanitizeTraceValue(update.rawOutput)
  if (update.content !== undefined) tool.content = sanitizeTraceValue(update.content)
  if (update.locations !== undefined) tool.locations = sanitizeTraceValue(update.locations)
  if (update.error !== undefined) tool.error = sanitizeTraceValue(update.error)
  else if (update.rawError !== undefined) tool.error = sanitizeTraceValue(update.rawError)
  const extra = {}
  let hasExtra = false
  for (const [key, value] of Object.entries(update)) {
    if (TOOL_FIELDS.includes(key) || value === undefined) continue
    extra[key] = sanitizeTraceValue(value)
    hasExtra = true
  }
  if (hasExtra) tool.extra = extra
  return tool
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
  constructor({ ctx, logger = console, loadAppender = defaultLoadAppender, localTrajectoryRoot, localPollMs = 400 } = {}) {
    this.ctx = ctx
    this.logger = logger
    this.loadAppender = loadAppender
    this.localRoot = localTrajectoryRoot === undefined ? defaultLocalTrajectoryRoot() : localTrajectoryRoot
    this.localPollMs = Number.isFinite(localPollMs) && localPollMs >= 20 ? localPollMs : 400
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

  /** Open a full trace card for a main CLI turn. Failures are observation-only. */
  async begin(sessionId, { model, prompt, hasToolPolicy = false } = {}) {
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
      let localBaseline
      try { localBaseline = this.localRoot ? snapshotLocalTrajectories(this.localRoot) : new Map() } catch { localBaseline = new Map() }
      const active = {
        traceId, session, key, startedAt: at, finished: false,
        state: foldCliTrace(undefined, payload, { seq, time: at }),
        thoughtBuffer: '', firstThoughtAt: undefined, lastThoughtAt: undefined,
        answerStartedAt: undefined, lastAnswerAt: undefined, answerChars: 0,
        localPrompt: typeof prompt === 'string' ? prompt : '', hasToolPolicy: Boolean(hasToolPolicy), localBaseline,
        localApplied: new Map(), localTimer: undefined, localSyncing: false,
      }
      this.active.set(key, active)
      this.startLocalSync(active)
      return {
        update: event => this.onActivity(event),
        finish: async (details = {}) => this.finish(active, details),
        syncLocal: () => this.syncLocalTrajectory(active),
      }
    } catch (error) {
      this.warn(error)
      return NOOP_HANDLE
    }
  }

  /** Append one folded state transition; identical or failed no-ops never break the turn. */
  record(active, payload) {
    // Explicitly mark the first persisted observation of each tool so the
    // client can mount one independent step node without guessing on replay.
    const outgoing = payload.phase === 'tool' && payload.tool?.id && !Object.hasOwn(payload, 'stepStart')
      ? { ...payload, stepStart: !(active.state.tools ?? []).some(tool => tool.id === payload.tool.id) }
      : payload
    const next = foldCliTrace(active.state, outgoing, { seq: active.state?.seq, time: payload.at })
    if (next === active.state) return false
    const seq = this.append(active.session, outgoing)
    if (typeof seq !== 'number') return false
    active.state = next
    return true
  }

  flushThought(active) {
    if (!active.thoughtBuffer) return false
    const raw = active.thoughtBuffer
    const at = active.lastThoughtAt ?? Date.now()
    const startedAt = active.firstThoughtAt ?? at
    active.thoughtBuffer = ''
    active.firstThoughtAt = undefined
    active.lastThoughtAt = undefined
    const text = clipTraceText(redactSensitiveText(raw), MAX_TRACE_TEXT)
    if (!text) return false
    return this.record(active, {
      version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'thought', at, startedAt, text,
    })
  }

  handleThought(active, update) {
    const piece = update?.content?.text
    if (typeof piece !== 'string' || piece === '') return false
    const at = Date.now()
    if (!active.thoughtBuffer) active.firstThoughtAt = at
    active.lastThoughtAt = at
    active.thoughtBuffer += piece
    // Large thought streams are split into explicit batches instead of an
    // unbounded in-memory accumulation; the final flush happens on finish.
    if (active.thoughtBuffer.length >= MAX_TRACE_TEXT * 2) return this.flushThought(active)
    return false
  }

  handleAnswer(active, piece) {
    if (typeof piece !== 'string' || piece === '') return false
    const at = Date.now()
    let changed = this.flushThought(active)
    if (active.answerStartedAt === undefined) {
      active.answerStartedAt = at
      if (this.record(active, { version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'answer', at })) changed = true
    }
    active.lastAnswerAt = at
    active.answerChars += piece.length
    return changed
  }

  handlePlan(active, update) {
    const raw = update?.entries ?? update?.plan?.entries
    if (!Array.isArray(raw)) return false
    this.flushThought(active)
    const at = Date.now()
    return this.record(active, {
      version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'plan', at,
      entries: sanitizeTraceValue(raw),
    })
  }

  handleTool(active, update, origin) {
    if (origin === 'bridge') return false
    const tool = traceToolUpdate(update)
    if (!tool) return false
    this.flushThought(active)
    const at = Date.now()
    return this.record(active, { version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'tool', at, tool })
  }

  startLocalSync(active) {
    if (!this.localRoot || !active.localPrompt || active.localTimer) return
    active.localTimer = setInterval(() => this.syncLocalTrajectory(active), this.localPollMs)
    active.localTimer.unref?.()
  }

  stopLocalSync(active) {
    if (active.localTimer) clearInterval(active.localTimer)
    active.localTimer = undefined
  }

  /**
   * Live read-only enrichment from the official CLI's local trajectory.
   * Every poll re-reads only bytes appended after the baseline, and each local
   * call may update from "call emitted" to "result available". Pairing is
   * prefix-indexed ONLY while local native call count equals ACP native tool
   * count; any mismatch waits/skips rather than attaching evidence to a
   * different call. Already-persisted ACP observations are never rewritten.
   */
  syncLocalTrajectory(active) {
    if (!active || active.finished || active.localSyncing || !this.localRoot || !active.localPrompt) return false
    try {
      active.localSyncing = true
      const nativeTools = Array.isArray(active.state.tools) ? active.state.tools : []
      if (nativeTools.length === 0) return false
      const local = readLocalTrajectoryTurn({
        root: this.localRoot, startedAt: active.startedAt, prompt: active.localPrompt,
        hasToolPolicy: active.hasToolPolicy, baseline: active.localBaseline, now: Date.now(),
      })
      // During execution local records may briefly lead ACP. Wait for equality
      // and do not guess by prefix; only a complete 1:1 native order is used.
      if (!local || local.calls.length !== nativeTools.length) return false
      let changed = false
      for (let i = 0; i < local.calls.length; i += 1) {
        const call = local.calls[i]
        const target = nativeTools[i]
        const detail = {
          name: call.name,
          callId: call.id,
          input: call.input,
          ...(call.output === undefined ? {} : { output: call.output }),
        }
        const signature = JSON.stringify(detail)
        if (active.localApplied.get(call.id) === signature) continue
        if (this.record(active, {
          version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'tool', at: Date.now(),
          tool: { id: target.id, local: sanitizeTraceValue(detail) },
        })) {
          active.localApplied.set(call.id, signature)
          changed = true
        }
      }
      return changed
    } catch {
      // Local CLI files are an unstable optional enhancement; the ACP trace
      // already recorded the native tool and must finish normally on failure.
      return false
    } finally {
      active.localSyncing = false
    }
  }

  /** Called synchronously from the per-turn observer wired through AcpManager. */
  onActivity(event) {
    try {
      if (!event) return false
      const active = this.active.get(String(event.sessionKey ?? ''))
      if (!active || active.finished) return false
      const update = event.update
      if (event.origin === 'bridge') return false
      switch (update?.sessionUpdate) {
        case 'tool_call':
        case 'tool_call_update':
          return this.handleTool(active, update, event.origin)
        case 'agent_thought_chunk':
          return this.handleThought(active, update)
        case 'agent_message_chunk':
          return this.handleAnswer(active, update?.content?.text)
        case 'plan':
          return this.handlePlan(active, update)
        default:
          return false
      }
    } catch (error) {
      this.warn(error)
      return false
    }
  }

  finish(active, details = {}) {
    try {
      if (!active || active.finished) return false
      this.stopLocalSync(active)
      this.flushThought(active)
      this.syncLocalTrajectory(active)
      const finishAt = Date.now()
      // ACP may end/cancel while a native tool is still "in_progress". Close
      // those rows explicitly so per-tool cards never spin forever.
      for (const tool of active.state.tools ?? []) {
        if (tool.status !== 'in_progress' && tool.status !== 'pending') continue
        this.record(active, {
          version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'tool', at: finishAt,
          tool: { id: tool.id, status: 'cancelled' },
        })
      }
      active.finished = true
      if (this.active.get(active.key) === active) this.active.delete(active.key)
      const at = Date.now()
      const status = ['failed', 'cancelled'].includes(details.status) ? details.status : 'completed'
      const payload = {
        version: CLI_TRACE_VERSION, traceId: active.traceId, phase: 'finish', at, status,
        durationMs: Math.max(0, at - active.startedAt),
        answerChars: active.answerChars,
        ...(active.lastAnswerAt === undefined ? {} : { answerLastAt: active.lastAnswerAt }),
      }
      return this.record(active, payload)
    } catch (error) {
      this.warn(error)
      return false
    }
  }

  dispose() {
    for (const active of this.active.values()) {
      active.finished = true
      this.stopLocalSync(active)
    }
    this.active.clear()
  }
}
