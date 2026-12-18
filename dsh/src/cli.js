import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdtemp, open, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { findCli } from './magpie/acp.mjs'

const LOGIN_MS = 180_000
const CATALOG_MS = 300_000
const PNG = Buffer.from('89504e470d0a1a0a', 'hex')
const signedOut = /login_required|authentication required|not logged in|未登录|请先登录|登录已失效|登录已过期/i
const cliError = (message, code = 'cli_error') => Object.assign(new Error(message), { code })
const loginRequired = () => cliError('请先扫码登录豆包 CLI。', 'login_required')

function parseModels(stdout) {
  let data
  try { data = JSON.parse(stdout.trim()) } catch { throw cliError('豆包 CLI 模型目录不是有效 JSON。') }
  if (data?.is_error || !Array.isArray(data?.result?.models)) {
    if (signedOut.test(stdout)) throw loginRequired()
    throw cliError('豆包 CLI 未返回有效的模型目录。')
  }
  const models = new Map()
  for (const item of data.result.models) {
    if (typeof item?.id !== 'string' && !Number.isSafeInteger(item?.id)) continue
    const modelId = String(item.id).trim()
    if (!modelId || models.has(modelId)) continue
    const levels = [...new Set((Array.isArray(item.efforts) ? item.efforts : [])
      .filter(level => typeof level === 'string' && /^[a-z]+$/.test(level)))]
    const contextWindow = Number(item.context_window)
    models.set(modelId, {
      modelId, name: typeof item.name === 'string' && item.name.trim() || modelId, levels,
      ...(levels.includes(item.default_effort) ? { defaultEffort: item.default_effort } : {}),
      ...(Number.isSafeInteger(contextWindow) && contextWindow > 0 ? { contextWindow } : {}),
    })
  }
  if (data.result.models.length && !models.size) throw cliError('豆包 CLI 模型 ID 格式异常。')
  return [...models.values()]
}

// Only accept regular files generated inside this login's private temp directory.
// Do not follow paths printed by the process, or forward stdout/stderr to the UI.
async function readQr(dir, depth = 0) {
  const entries = await readdir(dir, { withFileTypes: true })
  const entry = entries.find(e => e.isFile() && /\.png$/i.test(e.name))
  if (!entry) {
    if (depth < 2) for (const nested of entries.filter(e => e.isDirectory() && !e.isSymbolicLink()).slice(0, 8)) {
      const qr = await readQr(join(dir, nested.name), depth + 1)
      if (qr) return qr
    }
    return
  }
  const file = await open(join(dir, entry.name), 'r')
  try {
    const info = await file.stat()
    if (!info.isFile() || info.nlink !== 1 || info.size < 45 || info.size > 1024 * 1024) return
    const bytes = Buffer.alloc(info.size)
    if ((await file.read(bytes)).bytesRead !== bytes.length || !bytes.subarray(0, 8).equals(PNG)) return
    if (bytes.toString('ascii', 12, 16) !== 'IHDR' || bytes.subarray(-8, -4).toString('ascii') !== 'IEND') return
    if (bytes.readUInt32BE(16) > 2048 || bytes.readUInt32BE(20) > 2048) return
    return `data:image/png;base64,${bytes.toString('base64')}`
  } finally { await file.close() }
}

export class DoubaoCli {
  constructor({ exe, onAuthChanged, args = [], loginMs = LOGIN_MS } = {}) {
    this.exe = exe
    this.args = args // Test fixture arguments, never supplied by a renderer.
    this.onAuthChanged = onAuthChanged
    this.loginMs = loginMs
    this.state = 'unknown'
    this.jobs = new Set()
    this.generation = 0
    this.refreshId = 0
  }

  get executable() { return this.exe || findCli() }

  status() {
    const executable = this.executable
    return {
      executable, installed: Boolean(executable && existsSync(executable)), version: this.version,
      loggedIn: this.state === 'logged_in', loginState: this.state,
      ...(this.error ? { error: this.error } : {}),
      ...(this.login ? { expiresAt: this.login.expiresAt, qrDataUrl: this.login.qr } : {}),
    }
  }

  _run(args, { env, timeout = 20_000, signal } = {}) {
    return new Promise((resolve, reject) => {
      const exe = this.executable
      if (!exe) return reject(cliError('未安装豆包 CLI。', 'acp_cli_missing'))
      if (this.disposed || signal?.aborted) return reject(cliError('操作已取消。'))
      const child = execFile(exe, [...this.args, ...args], {
        env, windowsHide: true, timeout, signal, maxBuffer: 2 * 1024 * 1024, encoding: 'utf8',
      }, (error, stdout, stderr) => {
        this.jobs.delete(child)
        if (!error) return resolve(stdout)
        if (error.code === 'ENOENT') return reject(cliError('找不到豆包 CLI。', 'acp_cli_missing'))
        if (signedOut.test(stdout) || signedOut.test(stderr)) return reject(loginRequired())
        reject(cliError(error.killed ? '豆包 CLI 操作超时，请重试。' : '豆包 CLI 操作失败，请检查网络或更新 CLI。'))
      })
      this.jobs.add(child)
      child.stdin?.end()
    })
  }

  _update(state, error, identity) {
    const initial = this.state === 'unknown'
    const changed = this.identity !== identity || (this.state === 'logged_in') !== (state === 'logged_in')
    this.state = state
    this.identity = identity
    this.error = error
    if (changed || state !== 'logged_in') {
      this.generation++
      this.cache = undefined
      if (changed && !initial) this.onAuthChanged?.()
    }
  }

  async refresh({ verify = false } = {}) {
    if (this.login || this.disposed || this.loggingOut) return this.status()
    if (this.refreshing && (!verify || this.refreshing.verify)) return this.refreshing.result
    const id = ++this.refreshId
    const result = this._refresh(id, verify)
    this.refreshing = { verify, result }
    try { return await result } finally {
      if (this.refreshing?.result === result) this.refreshing = undefined
    }
  }

  async _refresh(id, verify) {
    try {
      const [version, auth] = await Promise.allSettled([
        this._run(['--version']), this._run(['auth', 'status', ...(verify ? ['--verify'] : [])]),
      ])
      if (id !== this.refreshId) return this.status()
      this.version = version.value?.match(/\b\d+\.\d+\.\d+\b/)?.[0]
      if (auth.status === 'rejected') throw auth.reason
      const text = auth.value
      if (signedOut.test(text)) throw loginRequired()
      if (!/登录成功|已登录|^logged[ _-]in\b|^authenticated\b/im.test(text)) throw cliError('无法确认豆包 CLI 登录状态。')
      const user = text.match(/(?:用户\s*ID|user[_ ]?id)\s*[:：]\s*(\S+)/i)?.[1]
      this._update('logged_in', undefined, user && createHash('sha256').update(user).digest('hex'))
    } catch (error) {
      if (id === this.refreshId) this._update(error.code === 'login_required' ? 'logged_out' : 'error', error.message)
    }
    return this.status()
  }

  async startLogin() {
    if (this.login || this.loggingOut || this.disposed || this.state === 'logged_in') return this.status()
    ++this.refreshId
    this.refreshing = undefined
    this._update('waiting')
    const login = this.login = { abort: new AbortController(), expiresAt: Date.now() + this.loginMs }
    login.done = this._login(login)
    return this.status()
  }

  async _login(login) {
    let dir, timer, failure
    try {
      dir = await mkdtemp(join(tmpdir(), 'dsh-doubao-qr-'))
      if (this.login !== login) return
      const scan = async () => {
        if (this.login !== login) return
        try { login.qr = await readQr(dir) } catch { /* file is still being created */ }
        if (this.login === login && !login.qr) timer = setTimeout(scan, 250)
      }
      timer = setTimeout(scan, 100)
      await this._run(['login', '--qr=png'], {
        env: { ...process.env, TEMP: dir, TMP: dir, TMPDIR: dir }, timeout: this.loginMs, signal: login.abort.signal,
      })
    } catch (error) {
      failure = error.code === 'acp_cli_missing' ? error.message : '扫码登录失败或二维码已过期，请重新扫码。'
    } finally {
      clearTimeout(timer)
      login.qr = undefined
      if (dir) await rm(dir, { recursive: true, force: true, maxRetries: 4 }).catch(() => {})
    }
    if (this.login !== login) return
    this.login = undefined
    if (failure) this._update('error', failure)
    else {
      this._update('verifying')
      await this.refresh({ verify: true })
    }
  }

  async cancelLogin() {
    const login = this.login
    if (login) {
      this.login = undefined
      login.abort.abort()
      this._update('logged_out')
      await login.done
    }
    return this.status()
  }

  async logout() {
    if (this.loggingOut || this.disposed) return this.status()
    this.loggingOut = true
    ++this.refreshId
    this.refreshing = undefined
    ++this.generation
    try {
      await this.cancelLogin()
      await this._run(['logout'])
      if (!this.disposed) this._update('logged_out')
    } catch (error) {
      if (!this.disposed) this._update('error', error.message)
    } finally { this.loggingOut = false }
    return this.status()
  }

  async models({ force = false } = {}) {
    if (this.login || this.loggingOut || this.disposed) throw loginRequired()
    if (!force && this.cache && Date.now() - this.cache.at < CATALOG_MS) return this.cache.models
    if (this.state === 'unknown') {
      const auth = await this.refresh()
      if (!auth.installed) throw cliError('未安装豆包 CLI。', 'acp_cli_missing')
      if (!auth.loggedIn) throw auth.loginState === 'error' ? cliError(auth.error) : loginRequired()
    }
    const generation = this.generation
    try {
      const models = parseModels(await this._run(['model', 'list', '--json']))
      if (this.generation !== generation) throw cliError('登录状态已变化，请刷新模型目录。')
      this.cache = { at: Date.now(), models }
      return models
    } catch (error) {
      if (this.generation === generation) {
        this.cache = undefined
        if (error.code === 'login_required') this._update('logged_out', error.message)
      }
      throw error
    }
  }

  dispose() {
    this.disposed = true
    ++this.refreshId
    ++this.generation
    this.onAuthChanged = undefined
    this.cache = undefined
    const cleanup = this.cancelLogin()
    for (const child of this.jobs) child.kill()
    return cleanup
  }
}
