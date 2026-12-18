import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { DoubaoCli } from '../src/cli.js'

// Runs in a separate node process; no installed CLI, account, network or DSH data.
function fakeCli() {
  const fs = require('node:fs')
  const path = require('node:path')
  const [root, ...args] = process.argv.slice(1)
  const account = path.join(root, 'account')
  const user = fs.existsSync(account) && fs.readFileSync(account, 'utf8')
  console.error('private-stderr')
  switch (args.join(' ')) {
    case '--version': console.log('doubao 2.41.1'); break
    case 'auth status':
    case 'auth status --verify':
      if (!user) { console.error('未登录 login_required'); process.exitCode = 1; break }
      console.log(`登录成功，账号已通过验证\n用户 ID：${user}\n设备 ID：private-device`)
      if (args[2]) fs.writeFileSync(path.join(root, 'verified'), 'yes')
      break
    case 'logout': fs.unlinkSync(account); break
    case 'login --qr=png': {
      const dir = require('node:os').tmpdir()
      if (!path.basename(dir).startsWith('dsh-doubao-qr-')) throw Error('not isolated')
      fs.writeFileSync(path.join(root, 'temp'), dir)
      console.log(path.join(root, 'private.png'))
      fs.writeFileSync(path.join(dir, 'scan.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l2QAAAAASUVORK5CYII=', 'base64'))
      const timer = setInterval(() => { if (fs.existsSync(account)) clearInterval(timer) }, 40)
      break
    }
    case 'model list --json':
      if (!user) { console.log(JSON.stringify({ is_error: true, error: 'login_required' })); break }
      if (user === 'bad') { console.log('private-stdout'); break }
      console.log(JSON.stringify({ type: 'result', is_error: false, result: { models: [
        { id: '9', name: 'Auto', is_default: true, efforts: ['low', 'medium', 'high'], default_effort: 'medium' },
        { id: 'person-x-261017', name: 'CLI ' + user, context_window: 500000 },
      ] } }))
      break
    default: process.exitCode = 2
  }
}

async function fixture(t, loginMs = 6000) {
  const root = await mkdtemp(join(tmpdir(), 'doubao-cli-test-'))
  const changes = []
  const cli = new DoubaoCli({
    exe: process.execPath, args: ['--eval', `(${fakeCli.toString()})()`, '--', root], loginMs,
    onAuthChanged: () => changes.push(cli.status().loginState),
  })
  t.after(async () => { await cli.dispose(); await rm(root, { recursive: true, force: true }) })
  const user = name => writeFile(join(root, 'account'), name)
  const wait = async predicate => {
    for (let i = 0; i < 150; i++) {
      if (predicate(cli.status())) return cli.status()
      await delay(30)
    }
    assert.fail('CLI state transition timed out: ' + cli.status().loginState)
  }
  return { cli, root, user, changes, wait }
}

test('CLI: discover original IDs, invalidate cached models on account switch and reject malformed data privately', async t => {
  const { cli, changes, user } = await fixture(t)
  await user('first')
  const status = await cli.refresh()
  assert.equal(status.loggedIn, true)
  assert.equal(status.version, '2.41.1')
  assert.doesNotMatch(JSON.stringify(status), /first|private-/)
  assert.deepEqual(changes, [])
  const models = await cli.models()
  assert.deepEqual(models[0], { modelId: '9', name: 'Auto', levels: ['low', 'medium', 'high'], defaultEffort: 'medium' })
  assert.equal(models[1].modelId, 'person-x-261017')
  await user('second')
  assert.equal((await cli.models())[1].name, 'CLI first')
  await cli.refresh()
  assert.deepEqual(changes, ['logged_in'])
  assert.equal((await cli.models())[1].name, 'CLI second')
  await user('bad')
  await assert.rejects(cli.models({ force: true }), error => error.code === 'cli_error' && !error.message.includes('private-'))
  assert.equal((await cli.logout()).loggedIn, false)
  await assert.rejects(cli.models(), { code: 'login_required' })
})

test('CLI: private QR, verify after scan, no credential leakage or QR on success', async t => {
  const { cli, root, user, changes, wait } = await fixture(t)
  const prior = await cli.refresh()
  assert.equal(prior.loginState, 'logged_out')
  assert.equal(prior.version, '2.41.1')
  const started = await cli.startLogin()
  assert.equal(started.loginState, 'waiting')
  assert.equal((await cli.startLogin()).expiresAt, started.expiresAt)
  const qr = await wait(s => s.qrDataUrl)
  assert.match(qr.qrDataUrl, /^data:image\/png;base64,iVBOR/)
  const temp = await readFile(join(root, 'temp'), 'utf8')
  await user('private-user')
  const ok = await wait(s => s.loggedIn)
  assert.doesNotMatch(JSON.stringify(ok), /private-|base64/)
  assert.equal(existsSync(temp), false)
  assert.equal(existsSync(join(root, 'verified')), true)
  assert.deepEqual(changes, ['logged_in'])
})

for (const action of ['cancelLogin', 'dispose', 'timeout']) {
  test(`CLI: ${action} cleans pending QR and cannot mark account as logged in`, async t => {
    const { cli, root, wait } = await fixture(t, action === 'timeout' ? 1300 : 6000)
    await cli.startLogin()
    await wait(s => s.qrDataUrl)
    const dir = await readFile(join(root, 'temp'), 'utf8')
    if (action === 'timeout') await wait(s => s.loginState === 'error')
    else await cli[action]()
    assert.equal(existsSync(dir), false)
    assert.equal(cli.status().qrDataUrl, undefined)
    assert.equal(cli.status().loggedIn, false)
  })
}
