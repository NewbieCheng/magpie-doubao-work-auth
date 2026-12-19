/**
 * Best-effort read-only enrichment from the official Doubao CLI's own local
 * agent trajectory (agent_mode/<workspace>/workspace/.sessions/<id>/agents/
 * <agent>/system/trajectory.jsonl).
 *
 * Observed schema (CLI 1.0.573): role=user|assistant|tool. Assistant records
 * can carry `content` and `tool_calls`; tool records carry `content` keyed by
 * `tool_call_id`. No reasoning/thought field is present in this schema, so
 * this file is used ONLY to add the actual native tool name, arguments and
 * result to the matching ACP tool card. Missing/ambiguous matches are ignored;
 * we never guess which turn a trajectory belongs to.
 */
import fs from 'node:fs'
import path from 'node:path'
import { redactSensitiveText, redactTraceText, sanitizeTraceValue } from './cli-trace.js'

const BRIDGE_POLICY_MARKER = '【DSH 工具桥】'
const TITLE_AUX_MARKER = 'Generate the session title from this JSON'
const MATCH_CLOCK_SKEW_MS = 5_000
const MAX_ASSIGNMENT_BYTES = 4 * 1024 * 1024
const MAX_TRAJECTORY_DELTA_BYTES = 16 * 1024 * 1024

/** Official CLI supports Windows; other platforms return undefined unless injected. */
export function defaultLocalTrajectoryRoot(env = process.env, platform = process.platform) {
  if (platform !== 'win32' || !env?.LOCALAPPDATA) return undefined
  return path.join(env.LOCALAPPDATA, 'doubao_cli', 'agent_mode')
}

function safeDirectories(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)
  } catch {
    return []
  }
}

function trajectoryFiles(root) {
  const files = []
  if (!root) return files
  for (const workspaceId of safeDirectories(root)) {
    const sessions = path.join(root, workspaceId, 'workspace', '.sessions')
    for (const sessionId of safeDirectories(sessions)) {
      const agents = path.join(sessions, sessionId, 'agents')
      for (const agentId of safeDirectories(agents)) {
        const system = path.join(agents, agentId, 'system')
        const trajectory = path.join(system, 'trajectory.jsonl')
        const assignment = path.join(system, 'assignment.md')
        if (fs.existsSync(trajectory) && fs.existsSync(assignment)) files.push({ trajectory, assignment, sessionId, agentId })
      }
    }
  }
  return files
}

/**
 * Record every trajectory's byte length before prompting. A turn can only
 * import lines appended after this snapshot, even if the CLI reuses its local
 * session across multiple DSH turns.
 */
export function snapshotLocalTrajectories(root) {
  const sizes = new Map()
  for (const item of trajectoryFiles(root)) {
    try { sizes.set(item.trajectory, fs.statSync(item.trajectory).size) } catch { /* disappeared */ }
  }
  return sizes
}

function parseArguments(raw) {
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (trimmed && (trimmed.startsWith('{') || trimmed.startsWith('['))) {
      try { return sanitizeTraceValue(JSON.parse(trimmed)) } catch { /* plain string arg */ }
    }
  }
  return sanitizeTraceValue(raw)
}

function parseToolResult(record) {
  const { role: _role, tool_call_id: _id, content, ...rest } = record
  let normalized = content
  if (typeof content === 'string') {
    const trimmed = content.trim()
    if (trimmed.length <= MAX_TRAJECTORY_DELTA_BYTES && (trimmed.startsWith('{') || trimmed.startsWith('['))) {
      try { normalized = JSON.parse(trimmed) } catch { normalized = content }
    }
  }
  const output = { content: sanitizeTraceValue(normalized) }
  if (Object.keys(rest).length > 0) output.meta = sanitizeTraceValue(rest)
  return output
}

function isBridgeLocalCall(name) {
  const value = String(name || '').toLowerCase().replace(/^mcp__/, '')
  return value.startsWith('dsh_tools__') || value.startsWith('dsh_tools_') || value.startsWith('dsh_tools.') || value.startsWith('dsh_tools/')
}

/** Parse appended JSONL records into ordered native calls paired with results. */
export function parseLocalTrajectoryDelta(text) {
  const calls = []
  const byId = new Map()
  for (const line of String(text).split(/\r?\n/)) {
    if (!line.trim()) continue
    let record
    try { record = JSON.parse(line) } catch { continue }
    if (record?.role === 'assistant' && Array.isArray(record.tool_calls)) {
      for (const item of record.tool_calls) {
        const id = typeof item?.id === 'string' ? item.id.slice(0, 160) : ''
        const name = redactTraceText(typeof item?.function?.name === 'string' ? item.function.name : '', 120)
        if (!id || !name) continue
        const call = { id, name, input: parseArguments(item.function.arguments) }
        calls.push(call)
        byId.set(id, call)
      }
    } else if (record?.role === 'tool' && typeof record.tool_call_id === 'string') {
      const call = byId.get(record.tool_call_id)
      if (call) call.output = parseToolResult(record)
    }
  }
  return calls.filter(call => !isBridgeLocalCall(call.name))
}

/**
 * Locate exactly one main-agent assignment for this turn and read only the
 * trajectory bytes appended since the pre-prompt snapshot. Returns undefined
 * when the CLI version/layout differs or the match is ambiguous.
 */
export function readLocalTrajectoryTurn({
  root, startedAt, prompt, hasToolPolicy = false, baseline = new Map(), now = Date.now(),
} = {}) {
  if (!root || typeof prompt !== 'string' || !prompt.trim()) return undefined
  const needle = prompt.replace(/\r\n/g, '\n').trim()
  if (!needle) return undefined
  const candidates = []
  for (const item of trajectoryFiles(root)) {
    try {
      const stat = fs.statSync(item.assignment)
      if (stat.size > MAX_ASSIGNMENT_BYTES || stat.mtimeMs < startedAt - MATCH_CLOCK_SKEW_MS || stat.mtimeMs > now + MATCH_CLOCK_SKEW_MS) continue
      const assignment = fs.readFileSync(item.assignment, 'utf8').replace(/\r\n/g, '\n')
      if (assignment.includes(TITLE_AUX_MARKER)) continue
      if (hasToolPolicy && !assignment.includes(BRIDGE_POLICY_MARKER)) continue
      if (!assignment.includes(needle)) continue
      candidates.push(item)
    } catch { /* partial/inaccessible candidate */ }
  }
  if (candidates.length !== 1) return undefined
  const matched = candidates[0]
  try {
    const stat = fs.statSync(matched.trajectory)
    const previousSize = baseline.get(matched.trajectory) ?? 0
    // A reset/recreated file restarts from zero; an unchanged file contributes nothing.
    const start = previousSize <= stat.size ? previousSize : 0
    if (stat.size > start + MAX_TRAJECTORY_DELTA_BYTES) return undefined
    const buffer = fs.readFileSync(matched.trajectory)
    let delta = buffer.subarray(start).toString('utf8')
    // Do not consume a partially flushed final line. The next turn's baseline
    // starts after it has been written, so no cross-turn misattribution occurs.
    if (delta && !delta.endsWith('\n')) delta = delta.slice(0, Math.max(0, delta.lastIndexOf('\n') + 1))
    const calls = parseLocalTrajectoryDelta(delta)
    if (calls.length === 0) return undefined
    return { sessionId: matched.sessionId, calls, bytesRead: Buffer.byteLength(delta) }
  } catch {
    return undefined
  }
}

export { BRIDGE_POLICY_MARKER, redactSensitiveText }
