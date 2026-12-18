/**
 * Shared schema and pure projection state for the CLI-internal activity card.
 * Used by the Host recorder, the DSH conversation definition, and Node tests.
 */
export const CLI_TRACE_RECORD = 'plugin:dsh-doubao-work/cli-activity'
export const CLI_TRACE_NODE_KIND = 'doubao-cli-activity'
export const CLI_TRACE_VERSION = 1
export const CLI_TRACE_MAX_TOOLS = 64

export const CLI_TOOL_KINDS = Object.freeze(['read', 'search', 'execute', 'edit', 'delete', 'move', 'fetch', 'other'])
export const CLI_TOOL_STATUSES = Object.freeze(['pending', 'in_progress', 'completed', 'failed'])
export const CLI_TRACE_STATUSES = Object.freeze(['completed', 'failed', 'cancelled'])

const text = (value, max) => typeof value === 'string'
  ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)
  : ''

function finite(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

/**
 * Fold one plugin record payload into the card state. Start and update events
 * share the same traceId; event sourcing keeps every state durable and replayable.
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
    }
  }
  if (!state || payload.phase !== 'tool' && payload.phase !== 'finish') return state
  if (payload.traceId !== state.traceId) return state
  if (payload.phase === 'finish') {
    if (state.status !== 'running') return state
    const at = finite(payload.at) ?? eventAt
    const durationMs = Math.max(0, finite(payload.durationMs) ?? at - state.startedAt)
    return {
      ...state,
      status: CLI_TRACE_STATUSES.includes(payload.status) ? payload.status : 'completed',
      endedAt: state.startedAt + durationMs,
      durationMs,
    }
  }
  if (state.status !== 'running' || !payload.tool || typeof payload.tool.id !== 'string' || !payload.tool.id) return state
  const incoming = payload.tool
  const id = text(incoming.id, 140)
  if (!id) return state
  const index = state.tools.findIndex(tool => tool.id === id)
  if (index < 0 && state.tools.length >= CLI_TRACE_MAX_TOOLS) return state
  const previous = index < 0
    ? { id, title: 'CLI 工具活动', kind: 'other', status: 'pending' }
    : state.tools[index]
  const next = { ...previous }
  const title = text(incoming.title, 120)
  if (title) next.title = title
  if (CLI_TOOL_KINDS.includes(incoming.kind)) next.kind = incoming.kind
  if (CLI_TOOL_STATUSES.includes(incoming.status)) next.status = incoming.status
  if (typeof incoming.summary === 'string') {
    const summary = text(incoming.summary, 360)
    if (summary) next.summary = summary
    else delete next.summary
  }
  if (index >= 0 && next.title === previous.title && next.kind === previous.kind
    && next.status === previous.status && next.summary === previous.summary) return state
  const tools = index < 0
    ? [...state.tools, next]
    : state.tools.map((tool, i) => i === index ? next : tool)
  return { ...state, tools }
}
