import test from 'node:test'
import assert from 'node:assert/strict'
import { registerRoutes } from '../src/server.js'

test('activity display preference API validates, persists and returns native/cards/panel/off', async () => {
  let handler
  let saves = 0
  const manager = {
    settings: { cliActivityDisplay: 'native' },
    async ensureReady() {},
    async saveSettings() { saves += 1 },
    async _mutate(callback) { return callback() },
  }
  const cli = { status: () => ({ installed: true, loggedIn: false, ready: false }) }
  const activity = { events: [], pending: () => [], summary: () => [] }
  registerRoutes({
    ctx: {
      connection: { admit: () => ({ peer: { principal: { kind: 'owner' } } }) },
      webServer: { register: definition => { handler = definition.handler; return () => {} } },
    },
    manager, cli, activity, route: '/api/dsh-doubao-work', logger: { warn() {} },
  })
  const call = async (method, path, body) => {
    const req = {
      method, url: `/api/dsh-doubao-work${path}`, headers: { 'content-type': 'application/json' },
      async *[Symbol.asyncIterator]() { if (body !== undefined) yield Buffer.from(JSON.stringify(body)) },
    }
    let status
    let text = ''
    const res = {
      writableEnded: false,
      writeHead(code) { status = code },
      end(chunk) { text = String(chunk ?? ''); this.writableEnded = true },
    }
    await handler(req, res)
    return { status, json: JSON.parse(text) }
  }
  let response = await call('GET', '/cli')
  assert.equal(response.status, 200)
  assert.equal(response.json.cli.cliActivityDisplay, 'native')
  for (const mode of ['cards', 'panel', 'off', 'native']) {
    response = await call('POST', '/cli/activity-display', { mode })
    assert.equal(response.status, 200)
    assert.equal(response.json.ok, true)
    assert.equal(response.json.cli.cliActivityDisplay, mode)
    assert.equal(manager.settings.cliActivityDisplay, mode)
  }
  assert.equal(saves, 4)
  response = await call('POST', '/cli/activity-display', { mode: 'bogus' })
  assert.equal(response.status, 400)
  assert.equal(response.json.ok, false)
  assert.equal(manager.settings.cliActivityDisplay, 'native')
  assert.equal(saves, 4)
})
