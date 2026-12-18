/** Doubao CLI sessions stay isolated from web credentials and other DSH sessions. */
import { createHash } from 'node:crypto'
import { statSync } from 'node:fs'
import { isAbsolute, resolve } from 'node:path'
import { AcpClient, cliAvailable, denyPermission, findCli } from './magpie/acp.mjs'
import { acpModelId, chatAcp } from './magpie/acp-chat.mjs'
import { ProviderError } from './magpie/errors.mjs'

const emptyCatalog = () => ({ at: 0, models: [], error: null, probed: false })
const loginRequired = text => /login_required|未登录|还没登录|请先?登录|auth_unavailable|Authentication required|doubao login/i.test(String(text || ''))

export class AcpManager {
  constructor({ logger = console, fallbackCwd, exe, args, cli, onPermission, onActivity } = {}) {
    this.logger = logger
    this.fallbackCwd = fallbackCwd
    this.exeOverride = exe
    this.argsOverride = args
    this.cli = cli
    this.onPermission = onPermission
    this.onActivity = onActivity
    this.catalog = emptyCatalog()
    this.pool = new Map()
    this.epoch = 0
    this.disposed = false
  }

  get executable() {
    return this.exeOverride || this.cli?.status().executable || findCli()
  }

  installed() {
    return Boolean(this.exeOverride || (this.cli ? this.cli.status().installed : cliAvailable()))
  }

  async models({ force = false } = {}) {
    if (this.disposed) return []
    const epoch = this.epoch
    let probe
    try {
      let models
      if (this.cli) {
        // CLI owns login and catalog caching. Never create cloud conversations to list models.
        models = await this.cli.models({ force })
      } else if (this.exeOverride && this.argsOverride) {
        // Compatibility for offline ACP fixtures only.
        probe = new AcpClient({ exe: this.exeOverride, args: this.argsOverride })
        const session = await probe.newSession(this.fallbackCwd || process.cwd())
        models = session?.configOptions?.find(option => option.id === 'model')?.availableModels ?? session?.models?.availableModels ?? []
      } else return []
      if (epoch !== this.epoch) return []
      this.catalog = { at: Date.now(), models, error: null, probed: true }
      return models
    } catch (error) {
      if (epoch !== this.epoch) return []
      const message = String(error?.message || error)
      if (error?.code === 'login_required' || error?.code === 'acp_cli_missing' || loginRequired(message)) this.reset()
      this.catalog = { at: Date.now(), models: [], error: message, probed: true }
      return []
    } finally {
      probe?.stop()
    }
  }

  status() {
    const cli = this.cli?.status()
    const installed = this.installed()
    const count = this.catalog.models.length
    const loggedIn = cli?.loggedIn ?? (count > 0)
    // Whitelist CLI state: login QR images must not enter the model catalog.
    return {
      installed, executable: installed ? this.executable || '' : '', version: cli?.version, loggedIn,
      count, ready: installed && loggedIn && count > 0, probed: this.catalog.probed,
      updatedAt: this.catalog.at || null, error: this.catalog.error,
      loginRequired: installed && (cli ? !loggedIn : loginRequired(this.catalog.error)),
      autoApprove: false,
    }
  }

  publicModels() {
    const unique = new Map()
    const counts = new Map()
    for (const item of this.catalog.models) {
      const raw = String(item.modelId ?? '')
      if (!raw || raw.startsWith('-') || /[\0\r\n]/.test(raw) || unique.has(raw)) continue
      const base = acpModelId(raw)
      unique.set(raw, { item, base })
      counts.set(base, (counts.get(base) || 0) + 1)
    }
    return Array.from(unique, ([raw, { item, base }]) => {
      // Keep legacy aliases unless ambiguous. Double hyphens cannot occur in a slug.
      const id = counts.get(base) > 1 || base === 'acp-'
        ? `${base}--${createHash('sha256').update(raw).digest('hex').slice(0, 16)}` : base
      return {
        id, name: `${item.name || raw} · CLI`, transport: 'acp', acpModelId: raw, code: 'doubao-cli',
        levels: [...(item.levels ?? [])], defaultEffort: item.defaultEffort,
        context: item.contextWindow, contextWindow: item.contextWindow,
      }
    })
  }

  async permission(entry, params) {
    const turn = entry.turn
    if (!turn?.sessionKey || !turn.acpId || params?.sessionId !== turn.acpId || turn.signal.aborted) return denyPermission()
    const { toolCall, options } = params
    try { turn.onToolActivity?.(toolCall) } catch { return denyPermission() }
    if (turn.proposeOnly || !this.onPermission) return denyPermission()
    if (!toolCall?.toolCallId || !Array.isArray(options)) return denyPermission()
    const allowed = new Set(options.filter(o => ['allow_once', 'reject_once'].includes(o?.kind) && typeof o.optionId === 'string').map(o => o.optionId))
    try {
      const result = await this.onPermission({ sessionKey: turn.sessionKey, toolCall, options, cwd: turn.cwd, signal: turn.signal })
      if (entry.turn === turn && !turn.signal.aborted && result?.outcome?.outcome === 'selected' && allowed.has(result.outcome.optionId)) return result
    } catch { /* No affirmative, current user decision: deny. */ }
    return denyPermission()
  }

  async chat({ model, rawModelId, effort, prompt, cwd, sessionKey, signal, proposeOnly = false, onToolActivity }) {
    signal?.throwIfAborted()
    if (this.disposed || !this.installed()) throw new ProviderError('找不到可用的豆包 CLI。', 503, 'acp_cli_missing')
    if (this.cli && !this.cli.status().loggedIn) throw new ProviderError('请先登录豆包 CLI。', 401, 'login_required')
    const selected = this.publicModels().find(item => item.id === model)
    if (!selected || (rawModelId != null && selected.acpModelId !== String(rawModelId))) {
      throw new ProviderError('豆包 CLI 模型不存在或已变化，请刷新模型目录。', 404, 'unknown_model')
    }
    const raw = selected.acpModelId
    const level = effort || selected.defaultEffort
    if (level && (!selected.levels.includes(level) || !/^[a-z]+$/.test(level))) throw new ProviderError('不支持的 CLI 推理档位。', 400, 'invalid_reasoning_effort')
    if (!sessionKey || !cwd || !isAbsolute(cwd) || !statSync(cwd, { throwIfNoEntry: false })?.isDirectory()) throw new ProviderError('CLI 会话或工作目录不可用。', 400, 'invalid_request')
    cwd = resolve(cwd)
    const key = JSON.stringify([sessionKey, cwd, raw, level, Boolean(proposeOnly)])
    let entry = this.pool.get(key)
    if (entry?.turn) throw new ProviderError('同一 CLI 会话正在执行，请等待或先停止上一轮。', 409, 'acp_busy')
    if (!entry) {
      entry = {}
      const args = [...(this.argsOverride ?? ['acp', 'serve']), '--model', raw]
      if (level) args.push('--effort', level)
      entry.client = new AcpClient({
        exe: this.executable, args, cwd,
        requestHandler: (method, params) => method === 'session/request_permission' ? this.permission(entry, params) : undefined,
      })
    }
    this.pool.delete(key)
    this.pool.set(key, entry)
    // Keep recent session IDs, but avoid retaining an idle process per past conversation.
    const idle = [...this.pool].filter(([, other]) => other !== entry && !other.turn)
    let live = idle.filter(([, other]) => other.client.child).length
    for (const [id, other] of idle) {
      if (live < 4 && this.pool.size <= 200) break
      if (other.client.child) { other.client.stop(); live-- }
      if (this.pool.size > 200) this.pool.delete(id)
    }
    const controller = new AbortController()
    const turn = { sessionKey, cwd, signal: controller.signal, controller, proposeOnly, onToolActivity }
    entry.turn = turn
    const cancel = () => controller.abort()
    signal?.addEventListener('abort', cancel, { once: true })
    const finish = () => {
      if (entry.turn !== turn) return
      signal?.removeEventListener('abort', cancel)
      // DSH sends the complete history on each proposal step. Reuse the process, not its transcript.
      if (proposeOnly) entry.sessionId = null
      entry.turn = null
      controller.abort()
    }
    try {
      const response = await chatAcp({
        client: entry.client, cwd, entry, rawModelId: raw, effort: level,
        onSession: id => { turn.acpId = id },
        onToolCall: update => {
          if (turn.signal.aborted) return
          onToolActivity?.(update)
          Promise.resolve(this.onActivity?.({ sessionKey, update })).catch(() => {})
        },
        onFinish: finish,
      }, 'https://www.doubao.com/v1/chat/completions', {
        method: 'POST', body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }] }), signal: turn.signal,
      })
      if (!response.ok) finish()
      return response
    } catch (error) {
      finish()
      throw error
    }
  }

  reset() {
    this.epoch++
    for (const entry of this.pool.values()) {
      entry.turn?.controller.abort()
      entry.client.stop()
    }
    this.pool.clear()
    this.catalog = emptyCatalog()
  }

  dispose() {
    this.disposed = true
    this.reset()
  }
}

export { cliAvailable, acpModelId }
