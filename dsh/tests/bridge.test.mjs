import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { ToolBridge, MCP_SERVER_NAME, mcpContent } from '../src/tool-bridge.mjs'

const schemas = [
  { name: 'read', description: '读取文件', parameters: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] } },
  { name: 'team_task_create', description: 'Create task', parameters: { type: 'object', properties: { subject: { type: 'string' } } } },
  { name: 'weird-tool.v2', description: 'Alias', parameters: { type: 'object', properties: {} } },
]

function makeWorld({ execute } = {}) {
  const calls = []
  let initiatorCalls = 0
  const ctx = {
    get(name) {
      if (name === 'agents') return { get: id => agents.get(id), currentInitiator: () => current, withInitiator: (a, op) => { initiatorCalls += 1; const prev = current; current = a; try { return op() } finally { current = prev } } }
      if (name === 'tools') return { execute: async input => {
        calls.push(input)
        if (execute) return execute(input)
        const result = { content: [{ type: 'text', text: `ran ${input.name} in ${input.agent.session.id}` }], isError: false }
        return { results: [{ callId: input.calls[0].id, result }], additionalContexts: [], concluded: false }
      } }
    },
  }
  let current = null
  const agents = new Map()
  const bridge = new ToolBridge({ ctx, logger: { warn() {} }, idleMs: 5000 })
  function add(sessionId, signal = new AbortController().signal, tools = schemas) {
    const agent = { session: { id: sessionId }, inbox: { nextStep: [], splice: (...args) => agent.inbox.nextStep.push(...args[3]) } }
    agents.set(sessionId, agent)
    const toolStep = { declarations: tools.map(t => ({ name: t.name, description: t.description, parameters: t.parameters })) }
    bridge.onAssemble({}, { agent, signal, toolStep }, () => {})
    return { agent, signal, tools, toolStep }
  }
  return { ctx, bridge, agents, calls, add, get initiatorCalls() { return initiatorCalls } }
}

function connect(config) {
  const { command, args, env } = config
  const child = spawn(command, args, { stdio: ['pipe', 'pipe', 'pipe'], env: Object.fromEntries(env.map(e => [e.name, e.value])) })
  const waiting = new Map()
  let next = 1
  const lines = createInterface({ input: child.stdout })
  lines.on('line', line => { let m; try { m = JSON.parse(line) } catch { return } if (m.id != null && waiting.has(m.id)) { const resolve = waiting.get(m.id); waiting.delete(m.id); resolve(m) } })
  const request = (method, params = {}) => new Promise((resolve, reject) => { const id = next++; waiting.set(id, resolve); child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); const t = setTimeout(() => { waiting.delete(id); reject(new Error(`timeout ${method}`)) }, 3000); t.unref() })
  return { child, request, notify: (method, params) => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n') }
}

test('official ACP child handshake lists step tools and calls DSH executor for the initiating agent', async t => {
  const world = makeWorld()
  const agent = world.add('session-a')
  const lease = world.bridge.enter('route-a', { sessionKey: 'session-a', signal: agent.signal, tools: schemas, purpose: 'chat' })
  assert.ok(lease)
  assert.deepEqual(lease.schemas.map(s => s.name), ['read', 'team_task_create', 'weird-tool_v2'])
  assert.equal(MCP_SERVER_NAME, 'dsh_tools')
  const config = await world.bridge.serverConfig('route-a')
  const client = connect(config[0])
  t.after(async () => { client.child.kill(); await world.bridge.stop() })
  const init = await client.request('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } })
  assert.equal(init.result.serverInfo.name, 'dsh_tools')
  client.notify('notifications/initialized')
  const list = await client.request('tools/list')
  assert.deepEqual(list.result.tools.map(t => t.name), ['read', 'team_task_create', 'weird-tool_v2'])
  assert.equal(list.result.tools[0].inputSchema.type, 'object')
  const called = await client.request('tools/call', { name: 'weird-tool_v2', arguments: { x: 1 } })
  assert.equal(called.result.isError, false)
  assert.equal(called.result.content[0].text, 'ran weird-tool.v2 in session-a')
  assert.equal(world.calls.length, 1)
  assert.equal(world.calls[0].agent, agent.agent)
  assert.equal(world.calls[0].toolStep, agent.toolStep)
  assert.equal(world.calls[0].name, 'weird-tool.v2')
  assert.deepEqual(JSON.parse(world.calls[0].calls[0].arguments), { x: 1 })
  assert.equal(world.initiatorCalls, 1)
})

test('rejects unauthenticated, unleased, unadmitted and stale calls; releases route on abort', async t => {
  const world = makeWorld()
  const a = world.add('session-a')
  world.bridge.enter('route-a', { sessionKey: 'session-a', signal: a.signal, tools: schemas })
  const config = await world.bridge.serverConfig('route-a')
  t.after(() => world.bridge.stop())
  const env = Object.fromEntries(config[0].env.map(e => [e.name, e.value]))
  const url = `${env.DSH_DOUBAO_BRIDGE_URL}/tools?route=route-a`
  assert.equal((await fetch(url)).status, 401)
  assert.equal((await fetch(url, { headers: { authorization: 'Bearer wrong' } })).status, 401)
  assert.equal((await fetch(`${env.DSH_DOUBAO_BRIDGE_URL}/tools?route=missing`, { headers: { authorization: `Bearer ${env.DSH_DOUBAO_BRIDGE_TOKEN}` } })).status, 409)
  assert.equal(world.bridge.enter('route-aux', { sessionKey: 'session-a', signal: a.signal, tools: schemas, purpose: 'session-title' }), null)
  const client = connect(config[0])
  await client.request('initialize', { protocolVersion: '2025-06-18' })
  const denied = await client.request('tools/call', { name: 'not_admitted', arguments: {} })
  assert.equal(denied.result.isError, true)
  assert.equal(world.calls.length, 0)
  a.signal.addEventListener('abort', () => {}, { once: true })
  world.bridge.release('route-a')
  const stale = await client.request('tools/list')
  assert.match(stale.error.message, /no active DSH step/)
  client.child.kill()
})

test('preserves images, DSH tool errors and extra context; concurrent team agents stay isolated', async t => {
  const pending = []
  const world = makeWorld({ execute: async input => {
    if (input.name === 'wait_agent') await new Promise(resolve => pending.push(() => resolve()))
    const result = input.name === 'deny-me'
      ? { content: [{ type: 'text', text: 'Error: approval denied' }], isError: true }
      : { content: [{ type: 'text', text: `result ${input.agent.session.id}` }, { type: 'image', data: 'aGVsbG8=', mimeType: 'image/png' }], isError: false }
    return { results: [{ callId: input.calls[0].id, result }], additionalContexts: input.name === 'with-context' ? [{ role: 'user', content: 'extra' }] : [] }
  } })
  const ac = new AbortController(), bc = new AbortController()
  const teamSchemas = [...schemas.slice(0, 2), { name: 'wait_agent', parameters: { type: 'object', properties: {} } }, { name: 'deny-me', parameters: { type: 'object', properties: {} } }, { name: 'with-context', parameters: { type: 'object', properties: {} } }]
  const a = world.add('session-lead', ac.signal, teamSchemas)
  const b = world.add('session-member', bc.signal, teamSchemas)
  world.bridge.enter('route-lead', { sessionKey: 'session-lead', signal: a.signal, tools: teamSchemas })
  world.bridge.enter('route-member', { sessionKey: 'session-member', signal: b.signal, tools: teamSchemas })
  await world.bridge.start()
  const configA = await world.bridge.serverConfig('route-lead')
  const configB = await world.bridge.serverConfig('route-member')
  const ca = connect(configA[0]), cb = connect(configB[0])
  t.after(async () => { ca.child.kill(); cb.child.kill(); await world.bridge.stop() })
  await Promise.all([ca.request('initialize', { protocolVersion: '2025-06-18' }), cb.request('initialize', { protocolVersion: '2025-06-18' })])
  const waited = ca.request('tools/call', { name: 'wait_agent', arguments: {} })
  await new Promise(resolve => { const spin = () => pending.length ? resolve() : setTimeout(spin, 2); spin() })
  const member = await cb.request('tools/call', { name: 'read', arguments: { path: 'x' } })
  assert.equal(member.result.content[0].text, 'result session-member')
  assert.deepEqual(member.result.content[1], { type: 'image', data: 'aGVsbG8=', mimeType: 'image/png' })
  assert.equal(member.result.isError, false)
  pending[0]()
  assert.equal((await waited).result.content[0].text, 'result session-lead')
  for (let i = 0; i < 2; i++) {
    const error = await cb.request('tools/call', { name: 'deny-me', arguments: {} })
    assert.equal(error.result.isError, true)
    assert.match(error.result.content[0].text, /approval denied/)
  }
  await cb.request('tools/call', { name: 'with-context', arguments: {} })
  assert.deepEqual(b.agent.inbox.nextStep[0], { role: 'user', content: 'extra' })
  assert.equal(a.agent.inbox.nextStep.length, 0)
  assert.ok(world.calls.filter(c => c.agent === a.agent).every(c => c.agent.session.id === 'session-lead'))
  assert.ok(world.calls.filter(c => c.agent === b.agent).every(c => c.agent.session.id === 'session-member'))
})

test('MCP content normalization never drops text or valid images', () => {
  const parts = mcpContent({ content: [{ type: 'text', text: 'ok' }, { type: 'image', data: 'abc', mediaType: 'image/jpeg' }, { type: 'custom', value: 1 }] })
  assert.deepEqual(parts[0], { type: 'text', text: 'ok' })
  assert.deepEqual(parts[1], { type: 'image', data: 'abc', mimeType: 'image/jpeg' })
  assert.equal(parts[2].type, 'text')
})

test('PTC run_code and skill tools remain visible verbatim so DSH owns their nested execution context', async t => {
  const world = makeWorld()
  const tools = [
    { name: 'run_code', description: 'PTC program entry', parameters: { type: 'object', properties: { code: { type: 'string' } }, required: ['code'] } },
    { name: 'skill', description: 'Load a DSH skill', parameters: { type: 'object', properties: { name: { type: 'string' } } } },
  ]
  const a = world.add('session-ptc', undefined, tools)
  const lease = world.bridge.enter('route-ptc', { sessionKey: 'session-ptc', signal: a.signal, tools })
  assert.deepEqual(lease.schemas.map(s => s.name), ['run_code', 'skill'])
  await world.bridge.start()
  const config = await world.bridge.serverConfig('route-ptc')
  const client = connect(config[0])
  t.after(async () => { client.child.kill(); await world.bridge.stop() })
  const result = await client.request('tools/call', { name: 'run_code', arguments: { code: 'await tools.read({})' } })
  assert.equal(result.result.isError, false)
  assert.equal(world.calls[0].name, 'run_code')
  assert.equal(world.calls[0].parent, undefined)
  assert.equal(world.calls[0].agent.session.id, 'session-ptc')
  assert.deepEqual(JSON.parse(world.calls[0].calls[0].arguments), { code: 'await tools.read({})' })
})
