import { randomUUID } from 'node:crypto'
import { resolve } from 'node:path'

export function sessionPolicy(ctx, id, cwd) {
  const denied = { mode: 'unknown', preset: 'unknown', approval: 'never', full: false }
  try {
    const session = ctx.get('agents')?.get(id)?.session
    const dirs = ctx.get('workingDirectory')
    if (!session || session.id !== id || !cwd || dirs.host?.(session) || resolve(dirs.get(session)) !== resolve(cwd)) return denied
    const mode = ctx.get('sandboxPolicy')?.resolve({ session })?.mode
    const approval = ctx.get('approval')?.effectivePolicy(session)
    const preset = ctx.get('permissionPresets')?.current(session)
    if (!mode || !approval || !preset) return denied
    return { mode, approval, preset, full: mode === 'danger-full-access' && approval === 'never' && preset === 'danger-full-access' }
  } catch { return denied }
}

export function cliDecision(ctx, activity, request) {
  const read = () => sessionPolicy(ctx, request.sessionKey, request.cwd)
  const policy = read()
  const cancelled = { outcome: { outcome: 'cancelled' } }
  if (request.signal?.aborted) return cancelled
  if (policy.full) {
    const option = request.options.find(o => o.kind === 'allow_once')
    if (!option?.optionId) return cancelled
    activity.record('permission', 'DSH 完全访问 · 本次操作放行', request.sessionKey)
    return { outcome: { outcome: 'selected', optionId: option.optionId } }
  }
  // Ask policies relay through DSH's native approval service so its own modal
  // presents the choice; the plugin page never shows a second approval inbox.
  // Read-only/workspace policies never silently grant an unconfined CLI tool.
  if (policy.approval === 'ask') {
    const agents = ctx.get('agents')
    const approval = ctx.get('approval')
    const agent = agents?.get?.(request.sessionKey)
    if (!agent || agents.get(agent.id) !== agent || typeof approval?.request !== 'function') return cancelled
    const option = request.options.find(o => o.kind === 'allow_once')
    const reject = request.options.find(o => o.kind === 'reject_once')
    if (!option?.optionId) return cancelled
    const title = String(request.toolCall?.title || request.toolCall?.kind || '原生工具').slice(0, 120)
    let pending
    try {
      pending = approval.request({
        agent,
        toolName: `豆包 CLI · ${title}`,
        ...(request.toolCall?.toolCallId ? { callId: String(request.toolCall.toolCallId) } : {}),
        reason: '豆包 CLI 请求使用原生工具执行操作。该请求遵循当前 DSH 会话权限，仅允许时放行本次调用。',
        signal: request.signal,
      })
    } catch { return cancelled }
    return Promise.resolve(pending).then(outcome => {
      const current = read()
      if (request.signal?.aborted || current.mode !== policy.mode || current.approval !== 'ask') return cancelled
      if (outcome === 'allowed-once') {
        activity.record('permission', 'DSH 原生审批 · 本次操作放行', request.sessionKey)
        return { outcome: { outcome: 'selected', optionId: option.optionId } }
      }
      if (outcome === 'rejected' && reject?.optionId) {
        activity.record('permission', 'DSH 原生审批 · 已拒绝', request.sessionKey)
        return { outcome: { outcome: 'selected', optionId: reject.optionId } }
      }
      return cancelled
    }, () => cancelled)
  }
  return cancelled
}

// Raw command details are only retained for the lifetime of a pending owner decision.
export class Activity {
  constructor(timeoutMs = 90_000) {
    this.timeoutMs = timeoutMs
    this.requests = new Map()
    this.events = []
    this.usage = new Map()
  }

  count(account, model, usage, estimated) {
    const day = new Date().toLocaleDateString('sv-SE')
    const key = `${day}:${account}:${model}`
    const row = this.usage.get(key) ?? { day, model, account, requests: 0, input: 0, output: 0, estimated: false }
    row.requests++
    row.input += (usage.inputTokens || 0) + (usage.cacheReadTokens || 0) + (usage.cacheWriteTokens || 0)
    row.output += usage.outputTokens || 0
    row.estimated ||= estimated
    this.usage.set(key, row)
  }

  summary(account) {
    const day = new Date().toLocaleDateString('sv-SE')
    return [...this.usage.values()].filter(row => row.day === day && row.account === account)
      .map(({ account, ...row }) => row)
  }

  record(kind, label, session, detail) {
    this.events.unshift({ time: Date.now(), kind, label, session, detail })
    if (this.events.length > 60) this.events.pop()
  }

  tool({ sessionKey, update }) {
    const kind = ['read','search','execute','edit','delete','move','fetch'].includes(update?.kind) ? update.kind : 'tool'
    const state = ['pending','in_progress','completed','failed'].includes(update?.status) ? update.status : 'update'
    this.record('tool', `CLI · ${kind}`, sessionKey, state)
  }

  pending() { return [...this.requests.values()].map(r => r.view) }

  request({ sessionKey, cwd, toolCall, options, signal }) {
    const cancel = { outcome: { outcome: 'cancelled' } }
    const once = options?.find(o => o.kind === 'allow_once')?.optionId
    const reject = options?.find(o => o.kind === 'reject_once')?.optionId
    if (!once || !sessionKey || !cwd || signal?.aborted || !toolCall?.toolCallId) return cancel
    const detail = JSON.stringify({ input: toolCall.rawInput, locations: toolCall.locations, content: toolCall.content }, null, 2)
    if (detail.length > 32768 || detail === '{}') return cancel
    const id = randomUUID()
    const view = { id, session: sessionKey, cwd, title: String(toolCall.title || toolCall.kind || 'CLI 操作'), detail }
    return new Promise(resolve => {
      const finish = allow => {
        if (!this.requests.delete(id)) return
        clearTimeout(timer)
        signal?.removeEventListener('abort', abort)
        const optionId = allow === true ? once : allow === false ? reject : null
        this.record('permission', allow ? '允许一次' : '拒绝或取消', sessionKey)
        resolve(optionId ? { outcome: { outcome: 'selected', optionId } } : cancel)
      }
      const abort = () => finish(null)
      const timer = setTimeout(abort, this.timeoutMs)
      this.requests.set(id, { view, finish })
      signal?.addEventListener('abort', abort, { once: true })
      this.record('permission', '等待确认', sessionKey)
    })
  }

  decide(id, allow) {
    const req = this.requests.get(id)
    if (!req || typeof allow !== 'boolean') return false
    req.finish(allow)
    return true
  }

  reset() {
    for (const req of this.requests.values()) req.finish(null)
    this.events.length = 0
  }
}
