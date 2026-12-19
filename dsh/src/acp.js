/** Native Doubao CLI agent sessions with a step-bound reverse MCP bridge back into DSH. */
import { createHash, randomUUID } from 'node:crypto'
import { statSync } from 'node:fs'
import { isAbsolute, resolve } from 'node:path'
import { AcpClient, allowPermission, cliAvailable, denyPermission, findCli } from './magpie/acp.mjs'
import { acpModelId, chatAcp } from './magpie/acp-chat.mjs'
import { ProviderError } from './magpie/errors.mjs'
import { MCP_SERVER_NAME } from './tool-bridge.mjs'

const emptyCatalog = () => ({ at: 0, models: [], error: null, probed: false })
const loginRequired = text => /login_required|未登录|还没登录|请先?登录|auth_unavailable|Authentication required|doubao login/i.test(String(text || ''))
const optionValue = (info, id) => info?.configOptions?.find(option => option.id === id)?.currentValue
const BRIDGE_PREFIX = `${MCP_SERVER_NAME} / `
const TOOL_POLICY = [
  '【DSH 工具桥】',
  `涉及 DSH 工具（包括团队协作、子代理、消息、Skill、代码图）时，优先调用 MCP 服务器 ${MCP_SERVER_NAME} 暴露的工具；这些调用由 DSH 审批并执行。`,
  '可以使用 CLI 自带的只读搜索/读取作为辅助，但不要把它们说成 DSH 工具或 DSH 审批结果；需要审批的 CLI 原生写/执行请求会被拒绝。',
  '若设置为“仅 DSH 工具桥”严格模式，调用任何 CLI 原生工具都会立即中止本轮。不要把未通过工具返回的操作说成已经成功。',
  '',
].join('\n')

export class AcpManager {
  constructor({ logger = console, fallbackCwd, exe, args, cli, bridge, nativeToolPolicy = 'allow', onPermission, onActivity } = {}) {
    this.logger = logger
    this.fallbackCwd = fallbackCwd
    this.exeOverride = exe
    this.argsOverride = args
    this.cli = cli
    this.bridge = bridge
    this.nativeToolPolicy = nativeToolPolicy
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
        // DSH-side default: advertise at least 1M for CLI models too. The CLI's
        // reported value (usually 256K) remains a lower bound; users may override.
        context: Math.max(Number(item.contextWindow) || 0, 1_000_000),
        contextWindow: Math.max(Number(item.contextWindow) || 0, 1_000_000),
      }
    })
  }

  argsFor(raw, level) {
    const args = [...(this.argsOverride ?? ['acp', 'serve']), '--model', raw]
    if (level) args.push('--effort', level)
    return args
  }

  isBridgeToolCall(toolCall) {
    if (toolCall?.kind !== 'other' || typeof toolCall.title !== 'string') return false
    return toolCall.title.startsWith(BRIDGE_PREFIX) || toolCall.title.startsWith(`mcp__${MCP_SERVER_NAME}__`) || toolCall.title.startsWith(`${MCP_SERVER_NAME}__`)
  }

  /**
   * Bridged MCP calls are allowed at the CLI layer; DSH's tools.execute owns
   * approval. Native CLI tools follow the live DSH session policy: full access
   * allows immediately, ask mode relays to the approval panel, other modes cancel.
   */
  async permission(entry, params) {
    const turn = entry.turn
    if (!turn?.sessionKey || !turn.acpId || params?.sessionId !== turn.acpId || turn.signal.aborted) return denyPermission()
    const { toolCall, options } = params
    try { turn.onToolActivity?.(toolCall) } catch { return denyPermission() }
    if (!toolCall?.toolCallId || !Array.isArray(options)) return denyPermission()
    const once = options.find(o => o?.kind === 'allow_once' && typeof o.optionId === 'string')
    if (this.isBridgeToolCall(toolCall) && once) return allowPermission(once.optionId)
    // Non-bridge CLI tools are decided live by DSH. Full access + never-approve
    // allows them immediately; ask modes relay to the approval panel; read-only
    // presets without approval return cancelled. Never trust a stale grant.
    if (typeof this.onPermission === 'function') {
      return this.onPermission({
        sessionKey: turn.sessionKey, cwd: turn.cwd, toolCall, options, signal: turn.signal,
      })
    }
    return denyPermission()
  }

  async chat({ model, rawModelId, effort, prompt, cwd, sessionKey, signal, tools = [], system, purpose, onToolActivity, onTraceActivity }) {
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
    const kind = purpose ?? 'chat'
    const key = JSON.stringify([sessionKey, cwd, kind])
    let entry = this.pool.get(key)
    if (entry?.turn) throw new ProviderError('同一 DSH 会话正在执行模型调用，请等待或先停止上一轮。', 409, 'acp_busy')
    if (!entry) entry = { route: randomUUID(), selectedRaw: undefined, selectedLevel: undefined, systemPromptHash: undefined }
    const mainChat = kind === 'chat'
    let lease = null
    if (this.bridge && mainChat) {
      lease = this.bridge.enter(entry.route, { sessionKey, signal, tools, purpose })
      if (!lease && Array.isArray(tools) && tools.length > 0) {
        throw new ProviderError('当前 DSH 代理步骤尚未开放给豆包工具桥，已阻止使用未授权工具。', 409, 'bridge_unavailable')
      }
    }
    const bridgeSignature = lease ? createHash('sha256').update(JSON.stringify(lease.schemas ?? [])).digest('hex') : null
    const systemText = typeof system === 'string' ? system.trim() : ''
    const effectiveSystem = lease
      ? `${systemText ? `${systemText}\n\n` : ''}${TOOL_POLICY}`
      : systemText
    const systemPromptHash = effectiveSystem ? createHash('sha256').update(effectiveSystem).digest('hex') : null
    const systemPrompt = effectiveSystem
      ? { mode: 'override', content: [{ type: 'text', text: effectiveSystem }] }
      : undefined
    const clientArgs = this.argsFor(raw, level)
    if (!entry.client) {
      const mcpServers = lease ? await this.bridge.serverConfig(entry.route) : []
      entry.mcpServers = mcpServers
      entry.client = new AcpClient({
        exe: this.executable, args: clientArgs, cwd,
        requestHandler: (method, params) => method === 'session/request_permission' ? this.permission(entry, params) : undefined,
      })
    } else {
      const changedSystem = entry.systemPromptHash !== systemPromptHash
      const changedBridge = entry.hasBridge !== Boolean(lease)
        || (lease && (entry.bridgeSignature !== bridgeSignature || !entry.hasBridge))
      if (changedBridge || changedSystem) {
        // MCP servers, their tool catalog and the system prompt are fixed when an ACP
        // session connects. On a live change, reconnect; session/load preserves the
        // native conversation while applying the new context.
        entry.client.stop()
        entry.selectedRaw = undefined
        entry.selectedLevel = undefined
      }
      if (lease) entry.mcpServers = await this.bridge.serverConfig(entry.route)
      else entry.mcpServers = []
      entry.client.args = clientArgs
      if (!entry.client.child) {
        entry.selectedRaw = undefined
        entry.selectedLevel = undefined
      }
    }
    entry.hasBridge = Boolean(lease)
    entry.bridgeSignature = bridgeSignature
    entry.systemPromptHash = systemPromptHash
    this.pool.delete(key)
    this.pool.set(key, entry)
    // Retain recent conversations, but bound idle official CLI processes.
    const idle = [...this.pool].filter(([, other]) => other !== entry && !other.turn)
    let live = idle.filter(([, other]) => other.client.child).length
    for (const [id, other] of idle) {
      if (live < 4 && this.pool.size <= 200) break
      if (other.client.child) { other.client.stop(); live-- }
      if (this.pool.size > 200) {
        if (other.client && !other.client.child) { this.bridge?.release(other.route); this.pool.delete(id) }
      }
    }
    const controller = new AbortController()
    const turn = { sessionKey, cwd, signal: controller.signal, controller, onToolActivity, lease, route: entry.route }
    entry.turn = turn
    const cancel = () => controller.abort()
    signal?.addEventListener('abort', cancel, { once: true })
    const keepalive = setInterval(() => { if (turn.lease && turn.lease.inFlight > 0) entry.client?.touch?.() }, 30_000)
    keepalive.unref?.()
    turn.keepalive = keepalive
    const finish = () => {
      if (entry.turn !== turn) return
      signal?.removeEventListener('abort', cancel)
      clearInterval(keepalive)
      if (turn.lease) this.bridge?.release(turn.route)
      entry.turn = null
      controller.abort()
    }
    try {
      let text = prompt
      if (lease) text = TOOL_POLICY + text
      const configureSession = async (sessionId, info) => {
        if (info) {
          if (optionValue(info, 'model') == null) {
            // CLI implementations without reported model options are already bound by launch args.
            entry.selectedRaw = raw
            entry.selectedLevel = level
            return
          }
          entry.selectedRaw = String(optionValue(info, 'model'))
          entry.selectedLevel = optionValue(info, 'effort') ?? undefined
        }
        if (entry.selectedRaw == null) { entry.selectedRaw = raw; entry.selectedLevel = level }
        if (entry.selectedRaw !== raw) {
          const changed = await entry.client.setConfigOption(sessionId, 'model', raw)
          if (optionValue(changed, 'model') !== raw) throw new ProviderError('CLI 未确认模型切换。', 400, 'acp_model_mismatch')
          entry.selectedRaw = raw
          entry.selectedLevel = optionValue(changed, 'effort') ?? undefined
        }
        if (level && entry.selectedLevel !== level) {
          const changed = await entry.client.setConfigOption(sessionId, 'effort', level)
          if (optionValue(changed, 'effort') !== level) throw new ProviderError('CLI 未确认推理档位切换。', 400, 'invalid_reasoning_effort')
          entry.selectedLevel = level
        }
      }
      const toolOrigins = new Map()
      const response = await chatAcp({
        client: entry.client, cwd, entry, rawModelId: raw, effort: level, mcpServers: entry.mcpServers ?? [], systemPrompt, configureSession,
        onSession: id => { turn.acpId = id },
        onTraceUpdate: update => {
          const event = update?.sessionUpdate
          // Tool notifications carry origin classification and are forwarded
          // from onToolCall below; everything else (real thoughts, answer
          // chunks, plans) goes straight to the per-turn trace observer.
          if (event === 'tool_call' || event === 'tool_call_update') return
          try { onTraceActivity?.({ sessionKey, update }) } catch { /* observation */ }
        },
        onToolCall: update => {
          if (turn.signal.aborted) return
          try { onToolActivity?.(update) } catch { /* observer */ }
          const event = update?.sessionUpdate
          if (event !== 'tool_call' && event !== 'tool_call_update') {
            try { this.onActivity?.({ sessionKey, update }) } catch { /* optional observer */ }
            return
          }
          const toolId = typeof update.toolCallId === 'string' ? update.toolCallId : null
          let origin = toolId ? toolOrigins.get(toolId) : undefined
          if (toolId && (event === 'tool_call' || (origin === undefined && (update.title !== undefined || update.kind !== undefined)))) {
            origin = this.isBridgeToolCall(update) ? 'bridge' : 'native'
            toolOrigins.set(toolId, origin)
          }
          // `origin === "bridge"` means the call is already represented by a real
          // DSH tool card; native/unknown activity belongs only to the CLI trace.
          try { this.onActivity?.({ sessionKey, update, ...(origin ? { origin } : {}) }) } catch { /* optional observer */ }
          try { onTraceActivity?.({ sessionKey, update, ...(origin ? { origin } : {}) }) } catch { /* observation must not affect the turn */ }
          if (origin === 'native' || (event === 'tool_call' && !this.isBridgeToolCall(update))) {
            const label = typeof update.title === 'string' && update.title.trim()
              ? update.title.trim().slice(0, 80)
              : String(update.kind || 'unknown')
            const policy = typeof this.nativeToolPolicy === 'function' ? this.nativeToolPolicy() : this.nativeToolPolicy
            // Hybrid compatibility (default): let the CLI's own read/search tools
            // finish and remain visible as CLI activity. Native operations that
            // require approval follow DSH live permission policy in permission();
            // only the strict bridge-only policy aborts on the first notification.
            if (policy === 'block') {
              return new ProviderError(`豆包 CLI 尝试调用原生工具「${label}」，已中止本轮；请仅通过 DSH 工具桥执行操作。`, 409, 'cli_native_tool_blocked')
            }
          }
        },
        onFinish: finish,
      }, 'https://www.doubao.com/v1/chat/completions', {
        method: 'POST', body: JSON.stringify({ model, messages: [{ role: 'user', content: text }] }), signal: turn.signal,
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
      if (entry.turn?.lease) this.bridge?.release(entry.turn.route)
      clearInterval(entry.turn?.keepalive)
      entry.client.stop()
      if (entry.client && !entry.turn?.lease) this.bridge?.release(entry.route)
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
