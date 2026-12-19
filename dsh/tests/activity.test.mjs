import test from 'node:test'
import assert from 'node:assert/strict'
import { Activity, cliDecision, sessionPolicy } from '../src/activity.js'
import { registerRoutes } from '../src/server.js'
import { Readable } from 'node:stream'

const request = { sessionKey: 'test-session', cwd: '/project', toolCall: { toolCallId: 'a', title: 'Write', rawInput: { file: 'test-file' } }, options: [{ kind: 'allow_once', optionId: 'yes' }, { kind: 'reject_once', optionId: 'no' }] }

test('live permissions: full-access never is sync; ask uses DSH native approval and rechecks policy', async () => {
  const activity = new Activity()
  let mode = 'danger-full-access', approval = 'never', preset = mode
  const agent = { id: request.sessionKey, session: { id: request.sessionKey } }
  const asks = []
  let answer = 'allowed-once'
  const ctx = { get: key => ({
    agents: { get: id => id === request.sessionKey ? agent : undefined },
    workingDirectory: { get: () => request.cwd },
    sandboxPolicy: { resolve: () => ({ mode }) },
    approval: { effectivePolicy: () => approval, request: async req => { asks.push(req); return answer } },
    permissionPresets: { current: () => preset },
  })[key] }
  assert.equal(cliDecision(ctx, activity, request).outcome.optionId, 'yes')
  assert.equal(sessionPolicy(ctx, 'other', request.cwd).full, false)
  assert.equal(sessionPolicy(ctx, request.sessionKey, '/other').full, false)
  assert.equal(asks.length, 0, 'full-access never does not prompt')
  preset = 'custom'
  assert.equal(cliDecision(ctx, activity, request).outcome.outcome, 'cancelled')
  approval = 'ask'
  preset = mode
  const waiting = cliDecision(ctx, activity, request)
  mode = 'workspace-write'
  assert.equal((await waiting).outcome.outcome, 'cancelled')
  assert.equal(asks.length, 1)
  assert.equal(asks[0].agent, agent, 'native approval receives the live agent')
  assert.equal(asks[0].signal, request.signal)
  mode = 'danger-full-access'; preset = mode; approval = 'ask'; answer = 'allowed-once'
  assert.equal((await cliDecision(ctx, activity, request)).outcome.optionId, 'yes')
  answer = 'rejected'
  assert.equal((await cliDecision(ctx, activity, request)).outcome.optionId, 'no')
  mode = 'workspace-write'
  answer = 'allowed-once'
  assert.equal((await cliDecision(ctx, activity, request)).outcome.optionId, 'yes', 'ask mode also routes via native UI')
  answer = 'cancelled'
  assert.equal((await cliDecision(ctx, activity, request)).outcome.outcome, 'cancelled')
  for (mode of ['read-only','workspace-write']) {
    approval = 'never'
    assert.equal(cliDecision(ctx, activity, request).outcome.outcome, 'cancelled')
  }
  assert.equal(activity.pending().length, 0, 'plugin-local approval queue is never used')
})

test('usage is separated by account, excludes identity and does not double-count cached input', () => {
  const a = new Activity()
  a.count('id1', 'm', { inputTokens: 10, cacheReadTokens: 30, outputTokens: 20 }, true)
  a.count('id2', 'm', { inputTokens: 9, outputTokens: 4 }, false)
  assert.equal(a.summary('id1')[0].input, 40)
  assert.equal(a.summary('id2')[0].output, 4)
  assert.ok(!JSON.stringify(a.summary('id1')).includes('id1'))
})

test('explicit one-shot decision, no raw arguments retained, cancellation on timeout or abort', async () => {
  const a = new Activity(20)
  for (const allow of [false, true]) {
    const result = a.request(request)
    const [{ id }] = a.pending()
    assert.equal(a.decide(id, allow), true)
    assert.equal(a.decide(id, !allow), false)
    assert.equal((await result).outcome.optionId, allow ? 'yes' : 'no')
    assert.ok(!JSON.stringify(a.events).includes('test-file'))
  }
  const abort = new AbortController()
  const pending = a.request({ ...request, signal: abort.signal })
  abort.abort()
  assert.equal((await pending).outcome.outcome, 'cancelled')
  assert.equal((await a.request(request)).outcome.outcome, 'cancelled')
  assert.deepEqual(a.pending(), [])
})

test('only owners may see CLI data, pending route excludes QR and requires a real boolean', async () => {
  const activity = new Activity()
  const manager = { ensureReady: async () => {}, settings: { toolMode: 'cli' } }
  const cli = { status: () => ({ qrDataUrl: 'qr-fixture' }) }
  const handler = registerRoutes({ ctx: { webServer: { register: ({ handler }) => handler } }, activity, manager, cli })
  async function send(path, body, kind = 'owner') {
    const req = Object.assign(Readable.from(body ? [Buffer.from(JSON.stringify(body))] : []), { headers: { 'content-type': 'application/json' }, method: body ? 'POST' : 'GET', url: `/api/dsh-doubao-work/cli${path}` })
    const res = { writeHead(status) { this.status = status }, end(data) { this.data = JSON.parse(data) } }
    await handler(req, res, { principal: { kind } })
    return res
  }
  assert.equal((await send('', null, 'guest')).status, 403)
  assert.equal((await send('')).data.cli.qrDataUrl, 'qr-fixture')
  const decision = activity.request(request)
  const { data } = await send('/pending')
  assert.ok(!JSON.stringify(data).includes('qr-fixture'))
  const id = data.pending[0].id
  assert.equal((await send('/permission', { id, allow: 'true' })).status, 409)
  assert.equal((await send('/permission', { id, allow: false })).status, 200)
  assert.equal((await decision).outcome.optionId, 'no')
})
