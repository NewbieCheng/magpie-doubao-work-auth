/**
 * Shared schema and pure projection state for the CLI-internal full trace.
 * Used by the Host recorder, the DSH conversation definition, and Node tests.
 *
 * Version 2 keeps every reported state transition, available thought text,
 * tool inputs/outputs/errors, plans and timing. It remains backward compatible
 * with version 1 tool-only records already stored in DSH sessions.
 */
export const CLI_TRACE_RECORD = 'plugin:dsh-doubao-work/cli-activity'
export const CLI_TRACE_NODE_KIND = 'doubao-cli-activity'
export const CLI_TOOL_STEP_NODE_KIND = 'doubao-cli-tool-step'
export const CLI_ACTIVITY_DISPLAY_MODES = Object.freeze(['native', 'cards', 'panel', 'off'])
export const CLI_TRACE_VERSION = 2
export const CLI_TRACE_MAX_TOOLS = 64
export const CLI_TRACE_MAX_THOUGHTS = 512
export const CLI_TRACE_MAX_PLANS = 64

export const CLI_TOOL_KINDS = Object.freeze(['read', 'search', 'execute', 'edit', 'delete', 'move', 'fetch', 'other'])
export const CLI_TOOL_STATUSES = Object.freeze(['pending', 'in_progress', 'completed', 'failed', 'cancelled'])
export const CLI_TRACE_STATUSES = Object.freeze(['completed', 'failed', 'cancelled'])
export const CLI_TOOL_DETAIL_KEYS = Object.freeze(['summary', 'input', 'output', 'content', 'locations', 'extra', 'error', 'local'])

const text = (value, max) => typeof value === 'string'
  ? value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, ' ').replace(/[ \t]+/g, ' ').trim().slice(0, max)
  : ''

function finite(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function sameTool(a, b) {
  if (a === b) return true
  try { return JSON.stringify(a) === JSON.stringify(b) } catch { return false }
}

/**
 * Fold one plugin record payload into the card state. Begin/tool/thought/plan/
 * answer/finish events share one traceId; event sourcing keeps every state
 * durable and replayable, including each intermediate tool title/status.
 */
export function foldCliTrace(state, payload, meta = {}) {
  if (!payload || typeof payload !== 'object') return state
  const seq = finite(meta.seq) ?? finite(state?.seq) ?? 0
  const eventAt = finite(meta.time) ?? finite(payload.at) ?? 0
  if (payload.phase === 'begin') {
    if (state) return state
    return {
      seq,
      traceId: text(payload.traceId, 100),
      model: text(payload.model, 90),
      startedAt: finite(payload.at) ?? eventAt,
      status: 'running',
      tools: [],
      thoughts: [],
      plans: [],
      answer: { chars: 0 },
    }
  }
  if (!state || payload.traceId !== state.traceId) return state
  if (payload.phase === 'finish') {
    if (state.status !== 'running') return state
    const at = finite(payload.at) ?? eventAt
    const durationMs = Math.max(0, finite(payload.durationMs) ?? at - state.startedAt)
    return {
      ...state,
      status: CLI_TRACE_STATUSES.includes(payload.status) ? payload.status : 'completed',
      endedAt: state.startedAt + durationMs,
      durationMs,
      answer: {
        ...(state.answer ?? { chars: 0 }),
        ...(finite(payload.answerLastAt) === undefined ? {} : { lastAt: payload.answerLastAt }),
        chars: Number.isSafeInteger(payload.answerChars) && payload.answerChars >= 0
          ? payload.answerChars : (state.answer?.chars ?? 0),
      },
    }
  }
  if (state.status !== 'running') return state
  if (payload.phase === 'thought') {
    if (typeof payload.text !== 'string' || payload.text === '') return state
    if ((state.thoughts?.length ?? 0) >= CLI_TRACE_MAX_THOUGHTS) return state
    const at = finite(payload.at) ?? eventAt
    const startedAt = finite(payload.startedAt) ?? at
    return {
      ...state,
      thoughts: [...(state.thoughts ?? []),
        { startedAt: Math.min(startedAt, at), at, text: payload.text }],
    }
  }
  if (payload.phase === 'plan') {
    if (!Array.isArray(payload.entries) || (state.plans?.length ?? 0) >= CLI_TRACE_MAX_PLANS) return state
    const at = finite(payload.at) ?? eventAt
    return { ...state, plans: [...(state.plans ?? []), { at, entries: payload.entries }] }
  }
  if (payload.phase === 'answer') {
    if (finite(state.answer?.startedAt) !== undefined) return state
    const at = finite(payload.at) ?? eventAt
    return { ...state, answer: { ...(state.answer ?? { chars: 0 }), startedAt: at } }
  }
  if (payload.phase !== 'tool' || !payload.tool || typeof payload.tool.id !== 'string' || !payload.tool.id) return state
  const incoming = payload.tool
  const id = text(incoming.id, 140)
  if (!id) return state
  const index = state.tools.findIndex(tool => tool.id === id)
  if (index < 0 && state.tools.length >= CLI_TRACE_MAX_TOOLS) return state
  const at = Math.max(0, finite(payload.at) ?? eventAt)
  const previous = index < 0
    ? {
        id, title: 'CLI 工具活动', kind: 'other', status: 'pending',
        startedAt: at, updatedAt: at, history: [],
      }
    : state.tools[index]
  const next = { ...previous }
  let changed = false
  const title = text(incoming.title, 160)
  if (title && title !== next.title) { next.title = title; changed = true }
  if (CLI_TOOL_KINDS.includes(incoming.kind) && incoming.kind !== next.kind) { next.kind = incoming.kind; changed = true }
  if (CLI_TOOL_STATUSES.includes(incoming.status) && incoming.status !== previous.status) {
    next.status = incoming.status
    changed = true
    if (incoming.status === 'completed' || incoming.status === 'failed' || incoming.status === 'cancelled') {
      const started = next.startedAt ?? at
      next.endedAt = Math.max(started, at)
      next.durationMs = Math.max(0, next.endedAt - started)
    }
  }
  for (const key of CLI_TOOL_DETAIL_KEYS) {
    if (!Object.hasOwn(incoming, key)) continue
    if (incoming[key] === undefined) continue
    if (key === 'summary' && (typeof incoming[key] !== 'string' || incoming[key] === '')) {
      if (Object.hasOwn(next, 'summary')) { delete next.summary; changed = true }
      continue
    }
    if (!sameTool(next[key], incoming[key])) {
      next[key] = incoming[key]
      changed = true
    }
  }
  if (!changed) return state
  next.updatedAt = Math.max(previous.updatedAt ?? 0, at)
  const last = previous.history?.at(-1)
  const stateChanged = !last || last.title !== next.title || last.kind !== next.kind || last.status !== next.status
  if (stateChanged) {
    next.history = [...(previous.history ?? []), { at, title: next.title, kind: next.kind, status: next.status }]
  }
  const tools = index < 0
    ? [...state.tools, next]
    : state.tools.map((tool, i) => i === index ? next : tool)
  return { ...state, tools }
}

/**
 * Per-tool projection for independent native-style cards. Each ACP tool is
 * its own node; later updates (including live local-trajectory enrichment)
 * only change that tool. begin/finish events never create extra step nodes.
 */
export function foldCliToolStep(state, payload, meta = {}) {
  if (!payload || payload.phase !== 'tool' || !payload.tool?.id) return state
  if (!state) {
    const at = finite(meta.time) ?? finite(payload.at) ?? 0
    const base = {
      seq: finite(meta.seq) ?? 0, traceId: payload.traceId, model: '', startedAt: at,
      status: 'running', tools: [], thoughts: [], plans: [], answer: { chars: 0 },
    }
    return foldCliTrace(base, payload, meta)
  }
  return foldCliTrace(state, payload, meta)
}

function meaningful(value) {
  if (value === undefined || value === null) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.some(meaningful)
  if (typeof value === 'object') return Object.values(value).some(meaningful)
  return true
}

export function isMeaningfulTraceValue(value) {
  return meaningful(value)
}

function firstText(value) {
  if (typeof value === 'string') return value.trim()
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = firstText(item)
      if (found) return found
    }
    return ''
  }
  if (value && typeof value === 'object') {
    for (const key of ['text', 'content', 'message']) {
      if (Object.hasOwn(value, key)) {
        const found = firstText(value[key])
        if (found) return found
      }
    }
  }
  return ''
}

function singleLine(value, max = 180) {
  if (value === undefined || value === null) return ''
  const text = typeof value === 'string' ? value : (() => { try { return JSON.stringify(value) } catch { return String(value) } })()
  const line = text.split(/\r?\n/).map(item => item.trim()).find(Boolean) || ''
  const compact = line.replace(/\s+/g, ' ')
  return compact.length > max ? `${compact.slice(0, max - 1)}…` : compact
}

/** Actual local tool name when available; ACP's human title is only a fallback. */
export function toolDisplayName(tool) {
  return singleLine(tool?.local?.name, 80) || singleLine(tool?.title, 120) || 'CLI 工具'
}

/** Native-style action summary derived only from actual tool arguments or title. */
export function toolActionSummary(tool) {
  const name = String(tool?.local?.name || '').toLowerCase()
  const input = tool?.local?.input ?? tool?.input
  const fields = (() => {
    if (/tool_search|search.*tool|工具/.test(name)) return ['query', 'keywords', 'description', 'pattern']
    if (/powershell|pwsh|terminal|shell|bash|exec|command/.test(name)) return ['command', 'cmd', 'script', 'commandLine', 'description']
    if (/grep|glob|search|find/.test(name)) return ['pattern', 'query', 'glob', 'path', 'directory', 'file_path', 'description']
    if (/read|view|open/.test(name)) return ['file_path', 'filePath', 'path', 'filename', 'offset', 'description']
    if (/edit|write|patch|replace/.test(name)) return ['file_path', 'filePath', 'path', 'description']
    return ['description', 'command', 'cmd', 'query', 'pattern', 'file_path', 'filePath', 'path', 'url', 'agent']
  })()
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    for (const field of fields) {
      if (!Object.hasOwn(input, field) || !meaningful(input[field])) continue
      return singleLine(input[field])
    }
  } else if (typeof input === 'string' && input.trim()) {
    return singleLine(input)
  }
  if (meaningful(tool?.summary)) return singleLine(tool.summary)
  return ''
}

/** Icon family follows the real tool name; ACP kind can be imprecise (e.g. PowerShell as read). */
export function toolIconKind(tool) {
  const name = String(tool?.local?.name || '').toLowerCase()
  if (name) {
    if (/tool_search|search.*tool|工具/.test(name)) return 'tools'
    if (/powershell|pwsh|terminal|shell|bash|exec|command/.test(name)) return 'terminal'
    if (/grep|glob|search|find/.test(name)) return 'search'
    if (/read|view|open/.test(name)) return 'read'
    if (/edit|write|patch|replace/.test(name)) return 'edit'
    if (/web|fetch|http|browser/.test(name)) return 'web'
    return 'tool'
  }
  return { read: 'read', search: 'search', execute: 'terminal', edit: 'edit', delete: 'edit', move: 'edit', fetch: 'web' }[tool?.kind] || 'tool'
}

/**
 * Clean, deduplicated view of a tool's evidence. Empty arrays/objects/strings
 * are omitted; rawOutput and ACP content wrappers collapse to one result.
 */
export function toolCleanDetails(tool) {
  const input = meaningful(tool?.local?.input) ? tool.local.input : (meaningful(tool?.input) ? tool.input : undefined)
  const localResult = meaningful(tool?.local?.output?.content) ? tool.local.output.content : undefined
  const acpResult = meaningful(tool?.output) ? tool.output : undefined
  const contentResult = firstText(tool?.content)
  const result = localResult !== undefined ? localResult : (acpResult !== undefined ? acpResult : (contentResult || undefined))
  const error = meaningful(tool?.error) ? tool.error : undefined
  const locations = meaningful(tool?.locations) ? tool.locations : undefined
  const extra = meaningful(tool?.extra) ? tool.extra : undefined
  const localMeta = meaningful(tool?.local?.output?.meta) ? tool.local.output.meta : undefined
  const history = Array.isArray(tool?.history) ? tool.history : []
  const transitions = history.filter((item, index) => index === 0 || item.status !== history[index - 1].status || item.title !== history[index - 1].title || item.kind !== history[index - 1].kind)
  return { input, result, error, locations, extra, localMeta, transitions }
}

/**
 * Build a chronological, human-readable timeline from the folded trace.
 * Only measured phases are synthesized: gaps where the CLI returned no text
 * are explicitly marked `gap`, never filled with invented reasoning.
 */
export function buildCliTracePhases(state, { now = Date.now(), minimumGapMs = 100 } = {}) {
  if (!state || !Number.isFinite(state.startedAt)) return []
  const start = state.startedAt
  const running = state.status === 'running'
  const entries = []
  for (const thought of state.thoughts ?? []) {
    const at = finite(thought.startedAt) ?? finite(thought.at) ?? start
    const end = Math.max(at, finite(thought.at) ?? at)
    entries.push({ type: 'thought', at: start + (at - start), end: start + (end - start), text: thought.text ?? '' })
  }
  for (const plan of state.plans ?? []) {
    const at = finite(plan.at) ?? start
    entries.push({ type: 'plan', at, end: at, entries: Array.isArray(plan.entries) ? plan.entries : [] })
  }
  for (const tool of state.tools ?? []) {
    const at = finite(tool.startedAt) ?? finite(tool.updatedAt) ?? start
    const lastKnown = finite(tool.endedAt) ?? finite(tool.updatedAt) ?? at
    const end = running && (tool.status === 'in_progress' || tool.status === 'pending') ? Math.max(lastKnown, now) : lastKnown
    entries.push({ type: 'tool', at, end: Math.max(at, end), tool })
  }
  const priority = { thought: 0, plan: 1, tool: 2 }
  entries.sort((a, b) => a.at - b.at || priority[a.type] - priority[b.type])
  const phases = []
  let cursor = start
  const pushGap = end => {
    if (end - cursor < minimumGapMs) return
    phases.push({
      type: 'gap',
      label: phases.length === 0 && cursor === start ? '分析与规划' : '继续分析/规划',
      startedAt: cursor, endedAt: end, durationMs: end - cursor,
      missingText: true,
    })
  }
  for (const entry of entries) {
    pushGap(entry.at)
    if (entry.type === 'thought') {
      phases.push({
        type: 'thought', startedAt: entry.at, endedAt: entry.end,
        durationMs: entry.end - entry.at, text: entry.text,
      })
    } else if (entry.type === 'plan') {
      phases.push({ type: 'plan', startedAt: entry.at, endedAt: entry.at, entries: entry.entries })
    } else {
      phases.push({
        type: 'tool', startedAt: entry.at, endedAt: entry.end,
        durationMs: entry.end - entry.at, tool: entry.tool,
        live: running && (entry.tool.status === 'in_progress' || entry.tool.status === 'pending'),
      })
    }
    cursor = Math.max(cursor, entry.end)
  }
  if (running) {
    const at = Math.max(cursor, finite(now) ?? cursor)
    phases.push({
      type: 'answer', running: true,
      label: finite(state.answer?.startedAt) !== undefined ? '生成回答中' : 'CLI 正在分析/处理中',
      startedAt: cursor, endedAt: at, durationMs: Math.max(0, at - cursor),
      chars: state.answer?.chars ?? 0,
    })
  } else {
    const end = finite(state.endedAt) ?? (finite(state.durationMs) ? state.startedAt + state.durationMs : cursor)
    phases.push({
      type: 'answer', running: false, label: '生成最终回答',
      startedAt: cursor, endedAt: Math.max(cursor, end), durationMs: Math.max(0, end - cursor),
      chars: state.answer?.chars ?? 0,
    })
  }
  return phases
}
