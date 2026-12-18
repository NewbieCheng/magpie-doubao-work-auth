/**
 * Step-bound reverse MCP bridge.
 *
 * The official CLI launches our stdio MCP child. The child only talks to this
 * loopback server with a random bearer token and a per-ACP-session route.
 * Tool execution always goes back through DSH's own tools executor with the
 * initiating agent, admitted tool set, ToolStep and abort signal.
 */
import { createServer } from 'node:http'
import { randomBytes, randomUUID, createHash, timingSafeEqual } from 'node:crypto'
import { fileURLToPath } from 'node:url'

export const MCP_SERVER_NAME = 'dsh_tools'
const MAX_BODY = 8 * 1024 * 1024
const scriptPath = () => fileURLToPath(new URL('./mcp-bridge-child.mjs', import.meta.url))
const safeName = name => String(name).replace(/[^a-zA-Z0-9_-]/g, '_').replace(/^_+$/, 'tool') || 'tool'

function sendJson(res, status, value) {
  if (res.writableEnded) return
  const text = JSON.stringify(value)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(text)
}

/** Convert DSH tool-result content to MCP content parts without losing images. */
export function mcpContent(result) {
  const out = []
  if (Array.isArray(result?.content)) {
    for (const part of result.content) {
      if (!part || typeof part !== 'object') continue
      if (part.type === 'text' && typeof part.text === 'string') out.push({ type: 'text', text: part.text })
      else if (part.type === 'image' && typeof part.data === 'string') {
        out.push({ type: 'image', data: part.data, mimeType: typeof part.mimeType === 'string' ? part.mimeType : typeof part.mediaType === 'string' ? part.mediaType : 'image/png' })
      } else out.push({ type: 'text', text: JSON.stringify(part) })
    }
  }
  if (!out.length) {
    const text = typeof result?.text === 'string' ? result.text : typeof result?.output === 'string' ? result.output : result == null ? '' : JSON.stringify(result, null, 2)
    if (text) out.push({ type: 'text', text })
  }
  return out
}

function buildMcpTools(schemas) {
  const used = new Set()
  const byAlias = new Map()
  const tools = []
  for (const tool of schemas ?? []) {
    if (!tool || typeof tool.name !== 'string' || !tool.name) continue
    let alias = safeName(tool.name)
    const base = alias
    let n = 2
    while (used.has(alias)) alias = `${base}_${n++}`
    used.add(alias)
    byAlias.set(alias, tool.name)
    const inputSchema = tool.parameters && typeof tool.parameters === 'object' && !Array.isArray(tool.parameters)
      ? { ...tool.parameters, type: 'object' } : { type: 'object', properties: {} }
    tools.push({ name: alias, description: String(tool.description || `DSH tool: ${tool.name}`), inputSchema })
  }
  return { tools, byAlias }
}

export class ToolBridge {
  constructor({ ctx, logger = console, script = scriptPath(), idleMs = 120_000 } = {}) {
    this.ctx = ctx
    this.logger = logger
    this.script = script
    this.token = randomBytes(32).toString('hex')
    this.server = null
    this.port = null
    this.starting = null
    this.disposed = false
    this.captures = new WeakMap()
    this.active = new Map()
  }

  /** Listen to DSH's per-step system prompt assembly and remember its tool boundary. */
  onAssemble(assembly, context, next) {
    try { this.capture(context) } catch { /* incomplete context is never usable for a lease */ }
    return next()
  }

  capture(context) {
    if (this.disposed || !context?.agent || !context.signal) return
    const agent = context.agent
    const toolStep = context.toolStep && Array.isArray(context.toolStep.declarations) ? context.toolStep : undefined
    let toolSet = context.toolSet
    if (!toolSet && toolStep) {
      toolSet = {
        view: scope => new Map(scope !== undefined && scope !== agent ? [] : toolStep.declarations.map(entry => [entry.name, entry])),
      }
    }
    if (!toolStep && !toolSet) return
    this.captures.set(agent, { agent, signal: context.signal, toolStep, toolSet })
  }

  get toolsService() { return this.ctx?.get?.('tools') ?? this.ctx?.tools }
  get agentsService() { return this.ctx?.get?.('agents') ?? this.ctx?.agents }

  agentFor(sessionKey) {
    try { return this.agentsService?.get?.(sessionKey) } catch { return undefined }
  }

  /** Run an operation under the initiating DSH agent when the host exposes that scope. */
  withInitiator(agent, operation) {
    const agents = this.agentsService
    if (typeof agents?.withInitiator !== 'function' || typeof agents.currentInitiator !== 'function') return operation()
    let current
    try { current = agents.currentInitiator() } catch { return operation() }
    if (current != null && current !== agent) return operation()
    return agents.withInitiator(agent, operation)
  }

  async start() {
    if (this.disposed) throw new Error('工具桥已关闭。')
    if (this.server) return this
    if (this.starting) return this.starting
    this.starting = new Promise((resolve, reject) => {
      const server = createServer((req, res) => { this.#handle(req, res).catch(() => sendJson(res, 500, { error: 'bridge internal error' })) })
      server.once('error', reject)
      server.listen(0, '127.0.0.1', () => {
        this.server = server
        this.port = server.address().port
        server.unref?.()
        resolve(this)
      })
    }).finally(() => { this.starting = null })
    return this.starting
  }

  async stop() {
    this.disposed = true
    for (const route of [...this.active.keys()]) this.release(route)
    const server = this.server
    this.server = null
    this.port = null
    if (server) await new Promise(resolve => { try { server.close(() => resolve()) } catch { resolve() } })
  }

  /** Attach a stdio MCP child configuration for one ACP session route. */
  async serverConfig(route) {
    await this.start()
    const env = {
      ...process.env,
      ...(process.versions.electron ? { ELECTRON_RUN_AS_NODE: '1' } : {}),
      DSH_DOUBAO_BRIDGE_URL: `http://127.0.0.1:${this.port}`,
      DSH_DOUBAO_BRIDGE_TOKEN: this.token,
      DSH_DOUBAO_BRIDGE_ROUTE: route,
    }
    return [{
      name: MCP_SERVER_NAME,
      command: process.execPath,
      args: [this.script],
      env: Object.entries(env).filter(([, value]) => typeof value === 'string').map(([name, value]) => ({ name, value })),
    }]
  }

  /** Bind the current DSH model step to an ACP session route. Returns null when not in a chat step. */
  enter(route, { sessionKey, signal, tools = [], purpose } = {}) {
    if (this.disposed || !route || !sessionKey || !signal || signal.aborted) return null
    if (purpose !== undefined && purpose !== 'chat') return null
    const agent = this.agentFor(sessionKey)
    const capture = agent ? this.captures.get(agent) : undefined
    if (!agent || !capture || capture.signal !== signal || capture.signal.aborted) return null
    if (String(agent.session?.id) !== String(sessionKey)) return null
    let admitted
    try { admitted = capture.toolSet?.view?.(agent) } catch { return null }
    if (!(admitted instanceof Map)) return null
    const scoped = (tools ?? []).filter(tool => tool && typeof tool.name === 'string' && admitted.has(tool.name))
    const { tools: schemas, byAlias } = buildMcpTools(scoped)
    if (!schemas.length) return null
    const previous = this.active.get(route)
    if (previous) this.release(route)
    const lease = { route, agent, signal, toolSet: capture.toolSet, toolStep: capture.toolStep, schemas, byAlias, admitted, nonce: randomUUID(), closed: false, inFlight: 0 }
    const abort = () => { if (this.active.get(route) === lease) this.release(route) }
    lease.abort = abort
    signal.addEventListener('abort', abort, { once: true })
    this.active.set(route, lease)
    return lease
  }

  touch(lease) {
    void lease
  }

  release(route) {
    const lease = this.active.get(route)
    if (!lease) return
    this.active.delete(route)
    if (lease.closed) return
    lease.closed = true
    lease.signal.removeEventListener('abort', lease.abort)
  }

  #allowed(req) {
    const header = String(req.headers?.authorization || '')
    const wanted = `Bearer ${this.token}`
    const a = Buffer.from(header), b = Buffer.from(wanted)
    return a.length === b.length && timingSafeEqual(a, b)
  }

  async #body(req) {
    let size = 0
    const chunks = []
    for await (const chunk of req) {
      size += chunk.length
      if (size > MAX_BODY) throw Object.assign(new Error('payload too large'), { status: 413 })
      chunks.push(chunk)
    }
    if (!chunks.length) return {}
    try { const value = JSON.parse(Buffer.concat(chunks).toString('utf8')); return value && typeof value === 'object' ? value : {} }
    catch { throw Object.assign(new Error('invalid json'), { status: 400 }) }
  }

  async #handle(req, res) {
    if (!this.#allowed(req)) return sendJson(res, 401, { error: 'unauthorized' })
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    const route = String(url.searchParams.get('route') || '')
    if (req.method === 'GET' && url.pathname === '/tools') {
      const lease = this.active.get(route)
      if (!lease || lease.closed || lease.signal.aborted) return sendJson(res, 409, { error: 'no active DSH step for this route' })
      this.touch(lease)
      return sendJson(res, 200, { tools: lease.schemas })
    }
    if (req.method === 'POST' && url.pathname === '/call') {
      const lease = this.active.get(route)
      if (!lease || lease.closed || lease.signal.aborted) return sendJson(res, 409, { error: 'no active DSH step for this route' })
      const body = await this.#body(req)
      const alias = typeof body.name === 'string' ? body.name : ''
      const original = lease.byAlias.get(alias)
      if (!original || !lease.admitted.has(original)) return sendJson(res, 403, { error: 'tool is not admitted for this DSH step' })
      const args = body.arguments && typeof body.arguments === 'object' && !Array.isArray(body.arguments) ? body.arguments : {}
      const tools = this.toolsService
      if (!tools || typeof tools.execute !== 'function') return sendJson(res, 503, { error: 'DSH tools service unavailable' })
      const controller = new AbortController()
      const onClose = () => { if (!res.writableEnded) controller.abort() }
      req.once('aborted', onClose); res.once('close', onClose)
      const signal = AbortSignal.any([lease.signal, controller.signal])
      const callId = `mcp__dsh_${randomUUID()}`
      const input = {
        calls: [{ type: 'tool-call', id: callId, name: original, arguments: JSON.stringify(args) }],
        signal,
        agent: lease.agent,
        toolStep: lease.toolStep,
        toolSet: lease.toolSet,
        callId, name: original, arguments: args,
      }
      try {
        this.touch(lease)
        lease.inFlight += 1
        const batch = await this.withInitiator(lease.agent, () => tools.execute(input))
        const result = batch?.results?.find(entry => entry?.callId === callId)?.result
        if (!result) return sendJson(res, 502, { error: 'DSH returned no settled tool result' })
        // Some tools enqueue extra context for the next model step. Preserve it on the live agent.
        const extra = batch?.additionalContexts
        if (Array.isArray(extra) && extra.length && lease.agent?.inbox?.splice && Array.isArray(lease.agent.inbox.nextStep)) {
          try { lease.agent.inbox.splice('next-step', lease.agent.inbox.nextStep.length, 0, extra) } catch { /* optional host facility */ }
        }
        return sendJson(res, 200, { content: mcpContent(result), isError: Boolean(result.isError) })
      } catch (error) {
        if (lease.signal.aborted || controller.signal.aborted) return sendJson(res, 499, { error: 'tool call cancelled' })
        return sendJson(res, 422, { error: String(error?.message || error).slice(0, 2000), content: [{ type: 'text', text: `Error: ${String(error?.message || error)}` }], isError: true })
      } finally { lease.inFlight = Math.max(0, lease.inFlight - 1); req.removeListener('aborted', onClose); res.removeListener('close', onClose) }
    }
    return sendJson(res, 404, { error: 'not found' })
  }
}

export const _internal = { buildMcpTools, safeName }
