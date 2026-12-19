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
export const CLI_TRACE_VERSION = 2
export const CLI_TRACE_MAX_TOOLS = 64
export const CLI_TRACE_MAX_THOUGHTS = 512
export const CLI_TRACE_MAX_PLANS = 64

export const CLI_TOOL_KINDS = Object.freeze(['read', 'search', 'execute', 'edit', 'delete', 'move', 'fetch', 'other'])
export const CLI_TOOL_STATUSES = Object.freeze(['pending', 'in_progress', 'completed', 'failed'])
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
    if (incoming.status === 'completed' || incoming.status === 'failed') {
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
