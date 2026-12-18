/** Minimal stdio MCP proxy launched by the official Doubao CLI. No credentials or tool policy live here. */
import { createInterface } from 'node:readline'

const url = process.env.DSH_DOUBAO_BRIDGE_URL
const token = process.env.DSH_DOUBAO_BRIDGE_TOKEN
const route = process.env.DSH_DOUBAO_BRIDGE_ROUTE
if (!url || !token || !route) process.exit(2)
const query = `route=${encodeURIComponent(route)}`
const headers = { authorization: `Bearer ${token}`, 'content-type': 'application/json' }
const inFlight = new Map()
let nextId = 1
function send(message) { process.stdout.write(`${JSON.stringify(message)}\n`) }
function reply(id, result) { send({ jsonrpc: '2.0', id, result }) }
function fail(id, code, message) { send({ jsonrpc: '2.0', id, error: { code, message } }) }

async function handle(message) {
  const { id, method, params } = message
  if (id === undefined || id === null) {
    if (method === 'notifications/cancelled') inFlight.get(params?.requestId)?.abort()
    return
  }
  if (method === 'initialize') {
    return reply(id, {
      protocolVersion: typeof params?.protocolVersion === 'string' ? params.protocolVersion : '2025-06-18',
      capabilities: { tools: {} },
      serverInfo: { name: 'dsh_tools', version: '1.0.0' },
    })
  }
  if (method === 'ping') return reply(id, {})
  if (method === 'tools/list') {
    try {
      const res = await fetch(`${url}/tools?${query}`, { headers: { authorization: headers.authorization } })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) return fail(id, -32000, String(data.error || `DSH bridge HTTP ${res.status}`))
      return reply(id, { tools: Array.isArray(data.tools) ? data.tools : [] })
    } catch (error) { return fail(id, -32000, `DSH bridge unavailable: ${String(error?.message || error)}`) }
  }
  if (method === 'tools/call') {
    const controller = new AbortController()
    inFlight.set(id, controller)
    try {
      const res = await fetch(`${url}/call?${query}`, { method: 'POST', headers, body: JSON.stringify({ name: params?.name, arguments: params?.arguments ?? {} }), signal: controller.signal })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (controller.signal.aborted) return
        return reply(id, { content: [{ type: 'text', text: String(data.error || `DSH bridge HTTP ${res.status}`) }], isError: true })
      }
      return reply(id, { content: Array.isArray(data.content) ? data.content : [], isError: Boolean(data.isError) })
    } catch (error) {
      if (controller.signal.aborted) return
      return reply(id, { content: [{ type: 'text', text: `DSH bridge request failed: ${String(error?.message || error)}` }], isError: true })
    } finally { inFlight.delete(id) }
  }
  return fail(id, -32601, `Method not found: ${method}`)
}

const rl = createInterface({ input: process.stdin, terminal: false })
rl.on('line', line => {
  if (!line.trim()) return
  let message
  try { message = JSON.parse(line) } catch { return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) }
  if (Array.isArray(message)) { for (const one of message) void handle(one); return }
  if (message && typeof message === 'object') void handle(message)
})
rl.on('close', () => { for (const controller of inFlight.values()) controller.abort() })
void nextId
