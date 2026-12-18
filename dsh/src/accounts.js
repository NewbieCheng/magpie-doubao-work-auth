/**
 * 豆包工作账号、登录、额度与模型目录的 Host 侧管理。
 *
 * 凭据只在主进程里流转：来自浏览器/客户端/Cookie 的登录态经过豆包接口校验后，
 * 由 magpie 的 DPAPI 保管库加密落盘；返回给 Renderer 的永远只是脱敏元信息。
 */
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { DesktopSession, userDataDirCandidates } from './magpie/session.mjs'
import { saveAccount, removeAccount, listAccounts } from './magpie/vault.mjs'
import { cookiesFromHeader, clientInfoFromCookies } from './magpie/cookie-import.mjs'
import { cookiesFromDebugPort, launchDebugBrowser } from './magpie/cdp.mjs'
import { importDesktop } from './magpie/desktop.mjs'
import { readCheckin, CAMPAIGN_SCENE } from './magpie/checkin.mjs'
import { normalizeQuota } from './magpie/quota.mjs'
import { magpieModels } from './magpie/models.mjs'
import { ProviderError } from './magpie/errors.mjs'
import { settingsFile } from './magpie/paths.mjs'

const META_FILE = () => settingsFile().replace(/settings\.json$/, 'account.json')
const LOGIN_TIMEOUT_MS = 10 * 60_000
const LOGIN_POLL_MS = 1_200
const MODEL_FRESH_MS = 60_000
const CHECKIN_FRESH_MS = 10 * 60_000
const CONTEXT_WINDOW_MIN = 4_000
const CONTEXT_WINDOW_MAX = 4_000_000
const MAX_TOKENS_MIN = 64
const MAX_TOKENS_MAX = 1_000_000

const ACTIVE_LOGIN_PHASES = new Set(['starting', 'waiting', 'verifying', 'saving'])
const sleep = (ms, signal) => new Promise((resolve, reject) => {
  if (signal?.aborted) return reject(signal.reason)
  const timer = setTimeout(() => {
    signal?.removeEventListener('abort', onAbort)
    resolve()
  }, ms)
  const onAbort = () => {
    clearTimeout(timer)
    reject(signal.reason)
  }
  signal?.addEventListener('abort', onAbort, { once: true })
})

function publicError(error, fallback = '操作失败，请稍后重试。') {
  const message = typeof error === 'string' ? error : error?.message
  const text = String(message || fallback).trim()
  return text.length > 600 ? `${text.slice(0, 600)}…` : text
}

function normalizeModelOverride(raw) {
  if (!raw || typeof raw !== 'object') return null
  const next = {}
  if (raw.contextWindow !== undefined && raw.contextWindow !== null) {
    const value = Number(raw.contextWindow)
    if (!Number.isInteger(value) || value < CONTEXT_WINDOW_MIN || value > CONTEXT_WINDOW_MAX) return null
    next.contextWindow = value
  }
  if (raw.maxTokens !== undefined && raw.maxTokens !== null) {
    const value = Number(raw.maxTokens)
    if (!Number.isInteger(value) || value < MAX_TOKENS_MIN || value > MAX_TOKENS_MAX) return null
    next.maxTokens = value
  }
  return Object.keys(next).length > 0 ? next : null
}

function sanitizeModelOverrides(raw) {
  const out = {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out
  for (const [id, value] of Object.entries(raw)) {
    if (typeof id !== 'string' || !id) continue
    const clean = normalizeModelOverride(value)
    if (clean) out[id] = clean
  }
  return out
}

function modelSignature(models) {
  return (models ?? []).map((m) => [
    m.id, m.name, m.rate, m.contextWindow, m.maxTokens,
    (m.levels ?? []).join(','), m.defaultEffort ?? '', m.transport ?? 'web',
  ].join(':')).join('|')
}

function maskUid(uid) {
  const text = String(uid || '')
  if (!text) return ''
  if (text.length <= 4) return `${text.slice(0, 1)}***`
  return `${text.slice(0, 2)}${'*'.repeat(Math.min(6, Math.max(3, text.length - 4)))}${text.slice(-2)}`
}

function toPublicAccount(meta) {
  if (!meta?.uid) return null
  return {
    uid: String(meta.uid),
    name: String(meta.name || '豆包工作账号'),
    profile: String(meta.profile || ''),
    savedAt: Number(meta.savedAt) || 0,
    maskedUid: maskUid(meta.uid),
  }
}

async function atomicWriteJson(file, value) {
  await mkdir(dirname(file), { recursive: true })
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`
  await writeFile(temp, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
  await rename(temp, file)
}

async function readJson(file, fallback) {
  try {
    const raw = await readFile(file, 'utf8')
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

/** 把 magpie 的额度窗口整理成客户端契约里的形状。 */
export function normalizeQuotaForUi(raw) {
  const windows = []
  for (const w of raw?.windows ?? []) {
    if (!w || typeof w !== 'object') continue
    if (String(w.name || '').startsWith('每日签到')) {
      const text = String(w.name).replace(/^每日签到[（(]?/, '').replace(/[）)]$/, '')
      windows.push({
        name: '每日签到',
        display: text || '每日签到',
        kind: 'checkin',
        checkin: {
          text: text || '每日签到',
          note: w.usedNote ?? '',
          ...(w.streak !== undefined ? { streak: w.streak } : {}),
          ...(w.credit !== undefined ? { credit: w.credit } : {}),
        },
      })
      continue
    }
    const limit = Number(w.limit)
    const amount = Number(w.amount)
    let used = typeof w.used === 'number' ? w.used : undefined
    if (used === undefined && Number.isFinite(limit) && limit > 0 && Number.isFinite(amount)) {
      used = Math.max(0, Math.min(100, Math.round((amount / limit) * 100)))
    }
    windows.push({
      ...w,
      kind: 'quota',
      ...(used === undefined ? {} : { used }),
      display: w.display || w.name || '额度',
      ...(w.resetsAt ? { resetsAt: w.resetsAt } : {}),
      ...(w.runsOutAt ? { runsOutAt: w.runsOutAt } : {}),
    })
  }
  return windows
}

/**
 * cookiesFromDebugPort 返回的是 `{ cookies, port, browser }`（上游协议），
 * 不是裸数组。早期集成里直接把它当数组判断 `.length`，导致明明已经抓到
 * 登录 Cookie，轮询却永远认为「还没登录」。这里统一取出数组。
 */
export function cookiesFromCdpResult(result) {
  if (Array.isArray(result)) return result
  return Array.isArray(result?.cookies) ? result.cookies : []
}

export class AccountManager {
  constructor({ fetcher, onModelsChanged, onAuthChanged, logger, acp } = {}) {
    this.fetcher = fetcher ?? ((...args) => fetch(...args))
    this.onModelsChanged = onModelsChanged ?? (() => {})
    this.onAuthChanged = onAuthChanged ?? (() => {})
    this.logger = logger ?? console
    this.acp = acp ?? null

    this.account = undefined
    this.settings = undefined
    this.session = null
    this.sessionUid = null
    this.modelsCache = null
    this.modelsRefresh = null
    this.checkinCache = null
    this.checkinAt = 0
    this.loginState = { phase: 'idle', startedAt: null, error: null, browserName: null }
    this.activeLogin = null
    this.disposed = false
    this._loginSeq = 0
    this.initPromise = null
  }

  ensureReady() {
    this.initPromise ??= this.init()
    return this.initPromise
  }

  async init() {
    const settings = await readJson(settingsFile(), {})
    const hidden = Array.isArray(settings?.hiddenModels)
      ? [...new Set(settings.hiddenModels.filter((id) => typeof id === 'string' && id))]
      : []
    this.settings = {
      hiddenModels: hidden,
      modelOverrides: sanitizeModelOverrides(settings?.modelOverrides),
    }
    this._liveSignature = null
    const meta = await readJson(META_FILE(), null)
    if (meta?.uid) {
      this.account = toPublicAccount(meta)
    } else {
      // 兼容 account.json 缺失但保管库里已有账号的情况（例如手动迁移）。
      try {
        const accounts = await listAccounts()
        const latest = accounts.sort((a, b) => (b.savedAt ?? 0) - (a.savedAt ?? 0))[0]
        if (latest) {
          this.account = toPublicAccount(latest)
          await atomicWriteJson(META_FILE(), this.account)
        } else {
          this.account = null
        }
      } catch {
        this.account = null
      }
    }
  }

  dispose() {
    this.disposed = true
    this.cancelLogin().catch(() => {})
    this.session = null
    this.sessionUid = null
    try { this.acp?.dispose?.() } catch { /* CLI 进程可能已退出 */ }
  }

  // ---------------------------------------------------------------- account

  getPublicAccount() {
    return this.account ? { ...this.account } : null
  }

  hasAccount() {
    return Boolean(this.account?.uid)
  }

  getLoginState() {
    return { ...this.loginState }
  }

  isLoginActive() {
    return ACTIVE_LOGIN_PHASES.has(this.loginState.phase)
  }

  async saveSettings() {
    await this.ensureReady()
    await atomicWriteJson(settingsFile(), this.settings)
  }

  async clearSession() {
    this.session = null
    this.sessionUid = null
    this.checkinCache = null
    this.checkinAt = 0
    this.modelsCache = null
    this.modelsRefresh = null
  }

  async setAccount(meta) {
    this.account = meta ? toPublicAccount(meta) : null
    if (this.account) await atomicWriteJson(META_FILE(), this.account)
    else {
      try { await unlink(META_FILE()) } catch { /* 没有就算了 */ }
    }
    await this.clearSession()
    this.onAuthChanged(Boolean(this.account))
  }

  async logout() {
    await this.ensureReady()
    await this.cancelLogin().catch(() => {})
    const previous = this.account?.uid
    if (previous) {
      try { await removeAccount(previous) } catch { /* 文件不存在时忽略 */ }
    }
    await this.setAccount(null)
    this.loginState = { phase: 'idle', startedAt: null, error: null, browserName: null }
    this.onModelsChanged()
    return { ok: true }
  }

  // ---------------------------------------------------------------- session

  async getSession(signal) {
    await this.ensureReady()
    if (!this.account?.uid) {
      throw new ProviderError('请先登录豆包工作账号。', 401, 'sign_in_required', { signIn: 'expired' })
    }
    if (!this.session || this.sessionUid !== this.account.uid) {
      this.session = new DesktopSession(
        { uid: this.account.uid, profile: 'vault', allowDesktopFallback: false },
        { fetcher: this.fetcher },
      )
      this.sessionUid = this.account.uid
    }
    try {
      await this.session.ready(signal)
    } catch (error) {
      if (error?.signIn) {
        this.session = null
        this.sessionUid = null
      }
      throw error
    }
    return this.session
  }

  // ---------------------------------------------------------------- login

  setLoginState(next) {
    this.loginState = {
      phase: next.phase ?? 'idle',
      startedAt: next.startedAt ?? null,
      error: next.error ?? null,
      browserName: next.browserName ?? null,
    }
  }

  /**
   * 校验一份刚拿到的 Cookie，成功后替换为当前账号。
   * @param cookies 豆包域 Cookie 数组
   * @param meta.source 来源，例如 browser-login / cookie-import / desktop
   */
  async completeLogin(cookies, meta = {}) {
    await this.ensureReady()
    const profile = meta.profile || meta.source || 'login'
    const clientInfo = meta.clientInfo ?? clientInfoFromCookies(cookies)
    const importer = async () => ({
      profile,
      cookies,
      clientInfo,
      clientVersion: meta.clientVersion || '',
    })
    const session = new DesktopSession(
      { profile, cookies, clientInfo, bot: '', userDataDir: meta.userDataDir },
      { fetcher: this.fetcher, importer },
    )
    await session.ready()
    const previousUid = this.account?.uid
    const saved = await saveAccount({
      uid: session.uid,
      name: session.name || '豆包工作账号',
      profile,
      userDataDir: meta.userDataDir || '',
      clientInfo: session.clientInfo,
      clientVersion: meta.clientVersion || session.clientVersion || '',
      bot: session.bot || '',
      cookies,
    })
    if (previousUid && previousUid !== String(session.uid)) {
      try { await removeAccount(previousUid) } catch { /* 旧账号文件可能已不存在 */ }
    }
    await this.setAccount({
      uid: saved.uid,
      name: session.name || '豆包工作账号',
      profile,
      savedAt: Date.now(),
    })
    this.onModelsChanged()
    // 登录成功后立即在后台拉取账号真实模型目录，无需用户手动刷新。
    queueMicrotask(() => {
      if (!this.disposed) this.getModels({ force: true }).catch(() => {})
    })
    return this.getPublicAccount()
  }

  async loginWithCookie(cookieText) {
    await this.ensureReady()
    const text = String(cookieText ?? '').trim()
    if (!text) return { ok: false, error: '请粘贴豆包网页的 Cookie。' }
    if (text.length > 128 * 1024) return { ok: false, error: 'Cookie 内容过长，请确认只粘贴了 doubao.com 的 Cookie。' }
    try {
      const cookies = cookiesFromHeader(text)
      const account = await this.completeLogin(cookies, {
        profile: 'cookie-import',
        clientInfo: clientInfoFromCookies(cookies),
      })
      this.setLoginState({ phase: 'idle' })
      return { ok: true, account }
    } catch (error) {
      return { ok: false, error: `登录校验失败：${publicError(error)}` }
    }
  }

  async importFromBrowser() {
    await this.ensureReady()
    try {
      const cookies = cookiesFromCdpResult(await cookiesFromDebugPort('doubao.com'))
      const account = await this.completeLogin(cookies, {
        profile: 'browser-import',
        clientInfo: clientInfoFromCookies(cookies),
      })
      this.setLoginState({ phase: 'idle' })
      return { ok: true, account }
    } catch (error) {
      return { ok: false, error: publicError(error, '读取本机浏览器登录态失败。') }
    }
  }

  async importFromDesktop({ userDataDir = '', profile = 'auto' } = {}) {
    await this.ensureReady()
    try {
      const wantedProfile = String(profile || 'auto').trim() || 'auto'
      const explicit = String(userDataDir || '').trim()
      let imported
      if (explicit) {
        imported = await importDesktop(explicit, wantedProfile)
      } else {
        const failures = []
        for (const dir of userDataDirCandidates()) {
          try {
            imported = await importDesktop(dir, wantedProfile)
            break
          } catch (error) {
            failures.push(publicError(error))
          }
        }
        if (!imported) {
          const detail = failures.at(-1) || '没有找到豆包工作客户端的数据目录。'
          throw new Error(`没有读到豆包工作客户端的登录态。${detail}`)
        }
      }
      const account = await this.completeLogin(imported.cookies, {
        profile: imported.profile || 'desktop',
        userDataDir: explicit,
        clientInfo: imported.clientInfo,
        clientVersion: imported.clientVersion,
      })
      this.setLoginState({ phase: 'idle' })
      return { ok: true, account }
    } catch (error) {
      return { ok: false, error: publicError(error, '读取豆包工作客户端登录态失败。') }
    }
  }

  async startBrowserLogin() {
    await this.ensureReady()
    if (this.activeLogin) {
      return { ok: true, login: this.getLoginState() }
    }
    const seq = ++this._loginSeq
    const attempt = {
      seq,
      cancelled: false,
      browser: null,
      startedAt: Date.now(),
      controller: new AbortController(),
    }
    this.activeLogin = attempt
    this.setLoginState({ phase: 'starting', startedAt: attempt.startedAt })
    attempt.promise = this._runBrowserLogin(attempt).catch((error) => {
      if (this.activeLogin === attempt) {
        this.activeLogin = null
        if (!attempt.cancelled && !this.disposed) {
          this.setLoginState({
            phase: 'failed',
            startedAt: attempt.startedAt,
            browserName: attempt.browserName ?? null,
            error: publicError(error, '浏览器登录失败，请重试。'),
          })
        }
      }
    })
    return { ok: true, login: this.getLoginState() }
  }

  async _runBrowserLogin(attempt) {
    const { seq, controller } = attempt
    let browser
    try {
      browser = await launchDebugBrowser({
        url: 'https://www.doubao.com/chat/',
      })
      attempt.browser = browser
      attempt.browserName = browser.name
      if (this.activeLogin !== attempt || attempt.cancelled || this.disposed || seq !== this._loginSeq) {
        await browser.close().catch(() => {})
        return
      }
      this.setLoginState({
        phase: 'waiting',
        startedAt: attempt.startedAt,
        browserName: browser.name,
      })
      const deadline = attempt.startedAt + LOGIN_TIMEOUT_MS
      let disconnected = 0
      let cookies
      while (Date.now() < deadline) {
        if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return
        try {
          cookies = cookiesFromCdpResult(await cookiesFromDebugPort('doubao.com', browser.port))
        } catch (error) {
          const message = String(error?.message || error)
          // 页面还没有登录时 cookie 还未出现；但调试端口消失说明用户关掉了登录窗口。
          if (/没找到开着调试端口的浏览器|ECONNREFUSED|fetch failed|connect/i.test(message)) {
            disconnected += 1
            if (disconnected >= 4) {
              throw new Error('登录窗口已关闭。请重新点击「扫码登录豆包」，或改用粘贴 Cookie。')
            }
          } else {
            disconnected = 0
          }
        }
        if (cookies?.length) break
        try {
          await sleep(LOGIN_POLL_MS, controller.signal)
        } catch {
          return
        }
      }
      if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return
      if (!cookies?.length) {
        throw new Error('等待扫码超时（10 分钟）。请重新点击「扫码登录豆包」再试一次。')
      }
      // 已经拿到登录 Cookie，先关闭登录窗口再校验与保存。
      await browser.close().catch(() => {})
      attempt.browser = null
      if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return
      this.setLoginState({
        phase: 'verifying',
        startedAt: attempt.startedAt,
        browserName: browser.name,
      })
      const account = await this.completeLogin(cookies, {
        profile: 'browser-login',
        clientInfo: clientInfoFromCookies(cookies),
      })
      if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return
      this.setLoginState({
        phase: 'success',
        startedAt: attempt.startedAt,
        browserName: browser.name,
      })
      this._lastLoginAccount = account
    } finally {
      if (attempt.browser) {
        await attempt.browser.close().catch(() => {})
        attempt.browser = null
      }
      if (this.activeLogin === attempt) this.activeLogin = null
    }
  }

  async cancelLogin() {
    const attempt = this.activeLogin
    if (!attempt) {
      if (this.isLoginActive()) this.setLoginState({ phase: 'cancelled', startedAt: this.loginState.startedAt })
      return { ok: true, login: this.getLoginState() }
    }
    attempt.cancelled = true
    attempt.controller.abort()
    this.activeLogin = null
    this._loginSeq += 1
    if (attempt.browser) {
      await attempt.browser.close().catch(() => {})
      attempt.browser = null
    }
    this.setLoginState({
      phase: 'cancelled',
      startedAt: attempt.startedAt,
      browserName: attempt.browserName ?? null,
    })
    return { ok: true, login: this.getLoginState() }
  }

  // ---------------------------------------------------------------- quota

  async readQuota() {
    await this.ensureReady()
    if (!this.account?.uid) {
      return { ok: false, error: '请先登录豆包工作账号。', code: 'sign_in_required', signIn: 'expired' }
    }
    try {
      const session = await this.getSession()
      const settle = async (path, body) => {
        for (let attempt = 0; attempt < 2; attempt += 1) {
          try {
            return await session.json(path, body)
          } catch (error) {
            if (error?.signIn) throw error
            if (attempt === 1) return undefined
            await sleep(400)
          }
        }
        return undefined
      }
      const summary = await settle('/alice/commerce/sale/subscription/quota/summary/', { product_line: 'membership' })
      if (!summary) {
        return { ok: false, error: '额度汇总暂时取不到，请稍后再试。' }
      }
      const overview = await settle('/alice/commerce/sale/subscription/overview/', { product_line: 'membership' })
      const cards = await settle('/alice/commerce/marketing/card/list/', {
        status_in: [1, 2, 3, 4],
        with_limit_status: true,
      })
      let checkin = this.checkinCache
      if (!checkin || Date.now() - this.checkinAt > CHECKIN_FRESH_MS) {
        try {
          checkin = readCheckin(await session.json('/alice/ug/campaign/v3/detail/', { campaign_group_code: CAMPAIGN_SCENE }))
          this.checkinCache = checkin
          this.checkinAt = Date.now()
        } catch { /* 签到状态不影响额度 */ }
      }
      const raw = normalizeQuota(overview ?? {}, summary, session.name, checkin, cards)
      return {
        ok: true,
        fetchedAt: Date.now(),
        account: this.getPublicAccount(),
        plan: raw.plan,
        user: raw.user,
        ...(raw.until ? { until: raw.until } : {}),
        windows: normalizeQuotaForUi(raw),
        ...(raw.error ? { warning: raw.error } : {}),
      }
    } catch (error) {
      const signIn = error?.signIn ? { signIn: error.signIn } : {}
      return {
        ok: false,
        error: publicError(error, '读取额度失败，请稍后重试。'),
        ...(error?.code ? { code: String(error.code) } : {}),
        ...signIn,
      }
    }
  }

  // ---------------------------------------------------------------- models

  hiddenSet() {
    return new Set(this.settings?.hiddenModels ?? [])
  }

  _publicModel(id, model, hiddenSet) {
    const mapped = magpieModels(new Map([[id, model]]))[id]
    const transport = model.transport === 'acp' ? 'acp' : 'web'
    let rate = null
    if (model.free === true || model.rate === 0) rate = '免费'
    else if (Number.isFinite(model.rate)) rate = `${model.rate}x`
    else if (model.rateText) rate = String(model.rateText)
    const levels = Object.keys(model.levels || {})
    const defaultContextWindow = Number(mapped?.limit?.context || model.context || 256_000)
    const override = this.settings?.modelOverrides?.[id] || {}
    const contextWindow = override.contextWindow ?? defaultContextWindow
    const maxTokens = override.maxTokens
    return {
      id,
      name: model.name || id,
      rate,
      transport,
      modalities: transport === 'acp' ? ['text'] : ['text', 'image'],
      localFiles: transport === 'acp',
      ...(transport === 'acp' ? { code: 'doubao-cli', acpModelId: model.acpModelId || null } : { code: 'doubao-work' }),
      contextWindow,
      defaultContextWindow,
      maxTokens: maxTokens ?? null,
      contextOverridden: Boolean(override.contextWindow),
      maxTokensOverridden: Boolean(override.maxTokens),
      levels,
      defaultEffort: model.defaultEffort || null,
      hidden: hiddenSet.has(id),
    }
  }

  _maybeNotifyModels() {
    const signature = modelSignature(this.modelsCache?.models)
    if (signature === this._liveSignature) return
    this._liveSignature = signature
    queueMicrotask(() => {
      try { this.onModelsChanged() } catch { /* 订阅方异常不影响模型目录 */ }
    })
  }

  async getModels({ force = false, signal } = {}) {
    await this.ensureReady()
    const now = Date.now()
    if (!force && this.modelsCache && now - this.modelsCache.updatedAt < MODEL_FRESH_MS) {
      return this.modelsCache
    }
    if (this.modelsRefresh) return this.modelsRefresh
    this.modelsRefresh = (async () => {
      try {
        let webCatalog = new Map()
        let webWarning = ''
        if (this.hasAccount()) {
          try {
            const session = await this.getSession(signal)
            const catalog = await session.models(signal, force)
            const live = session.catalogSource === 'live' || session.catalogSource === 'ssr'
            if (live) webCatalog = new Map(catalog)
            else webWarning = '豆包这次没有返回模型目录。请稍后点击「刷新」重试。'
          } catch (error) {
            webWarning = `实时模型目录读取失败：${publicError(error)}`
          }
          // 网页目录刷新失败时保留上次成功读取的网页目录（不保留写死的基线）。
          if (webCatalog.size === 0) {
            const previousWeb = new Map(
              [...(this.modelsCache?.catalog ?? new Map())].filter(([, model]) => model?.transport !== 'acp'),
            )
            if (previousWeb.size > 0) {
              webCatalog = previousWeb
              webWarning = webWarning
                ? `实时模型目录刷新失败，先显示上次成功读取的目录：${webWarning.replace(/^实时模型目录读取失败：/, '')}`
                : '豆包这次没有返回模型目录，先显示上次成功读取的缓存。请稍后点击「刷新」重试。'
            }
          }
        }

        // 本地豆包 CLI 的 ACP 模型：只依赖本机 CLI 的登录状态，与网页账号互相独立。
        const acpCatalog = new Map()
        let acpWarning = ''
        if (this.acp) {
          try {
            const rawList = await this.acp.models({ force })
            const list = typeof this.acp.publicModels === 'function'
              ? this.acp.publicModels()
              : (rawList ?? [])
            for (const item of list ?? []) {
              if (!item?.id || item.id === 'acp-') continue
              acpCatalog.set(item.id, {
                name: item.name || item.id,
                context: 256_000,
                levels: {},
                defaultEffort: null,
                rateText: '本机 CLI',
                transport: 'acp',
                acpModelId: item.acpModelId || null,
                code: 'doubao-cli',
              })
            }
          } catch (error) {
            acpWarning = publicError(error)
          }
        }

        const catalog = new Map([...webCatalog, ...acpCatalog])
        const hidden = this.hiddenSet()
        const models = [...catalog].map(([id, model]) => this._publicModel(id, model, hidden))
        const warnings = []
        if (webWarning) warnings.push(webWarning)
        if (acpWarning) warnings.push(`本地 ACP 模型读取失败：${acpWarning}`)
        if (models.length === 0) {
          const acpStatus = this.acp?.status?.()
          if (acpStatus?.installed && acpStatus.error) {
            warnings.push(`本地 ACP 模型不可用：${acpStatus.error}`)
          } else if (acpStatus?.installed && acpStatus.loginRequired) {
            warnings.push('本地豆包 CLI 尚未登录，请在终端运行 doubao login。')
          }
          if (acpStatus && !acpStatus.installed && !this.hasAccount()) {
            warnings.push('尚未检测到豆包 CLI；安装并登录后可启用本机 ACP 模型。')
          }
        }
        const source = models.length > 0
          ? 'live'
          : (this.hasAccount() || this.acp?.installed?.() ? 'unavailable' : 'none')
        this.modelsCache = {
          ok: true,
          source,
          updatedAt: Date.now(),
          models,
          catalog,
          ...(warnings.length ? { warning: warnings.join(' ') } : {}),
        }
        // 首次启动、未登录且没有任何模型时不发无意义的事件；模型从有到无（例如登录失效）要通知。
        if (models.length > 0 || this._liveSignature) this._maybeNotifyModels()
        return this.modelsCache
      } catch (error) {
        const message = publicError(error)
        // 极端情况下（代码/数据异常）保留上次成功的实时目录，否则返回空并说明原因。
        const previous = this.modelsCache
        if (previous?.catalog?.size && previous.models?.length) {
          this.modelsCache = {
            ...previous,
            warning: `实时模型目录刷新失败，先显示上次成功读取的目录：${message}`,
          }
          return this.modelsCache
        }
        this.modelsCache = {
          ok: true,
          source: 'unavailable',
          updatedAt: Date.now(),
          models: [],
          catalog: new Map(),
          warning: `实时模型目录读取失败：${message}`,
        }
        this._maybeNotifyModels()
        return this.modelsCache
      } finally {
        this.modelsRefresh = null
      }
    })()
    return this.modelsRefresh
  }

  /** /models 的对外返回：去掉内部 catalog Map。 */
  async getPublicModels({ force = false, signal } = {}) {
    const result = await this.getModels({ force, signal })
    return {
      ok: true,
      source: result.source,
      updatedAt: result.updatedAt,
      ...(result.warning ? { warning: result.warning } : {}),
      ...(this.acp?.status ? { acp: this.acp.status() } : {}),
      models: result.models.map((model) => ({ ...model })),
    }
  }

  /** 模型选择器实际可见的模型（排除 hidden）。 */
  async listVisibleModels(signal) {
    const result = await this.getModels({ signal })
    return result.models.filter((model) => !model.hidden)
  }

  /** 精确查找一个模型（即使被隐藏也允许直接调用）。 */
  async findModel(id, signal) {
    const result = await this.getModels({ signal })
    const hit = result.models.find((model) => model.id === id)
      ?? result.models.find((model) => model.id === String(id).replace(/^doubao-/, ''))
    return hit ?? null
  }

  async setModelVisibility(id, hidden) {
    await this.ensureReady()
    const target = String(id || '')
    if (!target) return { ok: false, error: '缺少模型 ID。' }
    const result = await this.getModels({})
    if (!result.models.some((model) => model.id === target)) {
      return { ok: false, error: '找不到这个模型，请先刷新模型列表。' }
    }
    const hiddenSet = this.hiddenSet()
    if (hidden) hiddenSet.add(target)
    else hiddenSet.delete(target)
    this.settings.hiddenModels = [...hiddenSet]
    await this.saveSettings()
    if (this.modelsCache) {
      this.modelsCache.models = this.modelsCache.models.map((model) => (
        model.id === target ? { ...model, hidden: Boolean(hidden) } : model
      ))
    }
    this.onModelsChanged()
    return { ok: true }
  }

  /**
   * 调节单个模型的上下文窗口 / 最大输出（tokens）。null / undefined 表示恢复上游默认。
   * 覆盖值只影响 DSH 的上下文预算和请求的 max_tokens，不会修改豆包账号本身的上限。
   */
  async setModelLimits(id, patch = {}) {
    await this.ensureReady()
    const target = String(id || '')
    if (!target) return { ok: false, error: '缺少模型 ID。' }
    const result = await this.getModels({})
    const current = result.models.find((model) => model.id === target)
    if (!current) return { ok: false, error: '找不到这个模型，请先刷新实时模型目录。' }
    const next = { ...(this.settings.modelOverrides[target] || {}) }
    const fields = [
      ['contextWindow', CONTEXT_WINDOW_MIN, CONTEXT_WINDOW_MAX, '上下文窗口'],
      ['maxTokens', MAX_TOKENS_MIN, MAX_TOKENS_MAX, '最大输出'],
    ]
    for (const [field, min, max, label] of fields) {
      if (!Object.prototype.hasOwnProperty.call(patch, field)) continue
      const value = patch[field]
      if (value === null || value === undefined || value === '') {
        delete next[field]
        continue
      }
      const number = Number(value)
      if (!Number.isInteger(number) || number < min || number > max) {
        return { ok: false, error: `${label}需为 ${min.toLocaleString('en-US')} 到 ${max.toLocaleString('en-US')} 之间的整数。` }
      }
      next[field] = number
    }
    const overrides = { ...this.settings.modelOverrides }
    if (Object.keys(next).length > 0) overrides[target] = next
    else delete overrides[target]
    this.settings.modelOverrides = overrides
    await this.saveSettings()
    const entry = result.catalog?.get(target)
    let updated = current
    if (entry) {
      updated = this._publicModel(target, entry, this.hiddenSet())
      if (this.modelsCache) {
        this.modelsCache.models = this.modelsCache.models.map((model) => model.id === target ? updated : model)
      }
    }
    this.onModelsChanged()
    return { ok: true, model: updated }
  }

  getModelSummary() {
    const models = this.modelsCache?.models
    if (models) {
      return {
        count: models.length,
        enabledCount: models.filter((model) => !model.hidden).length,
        source: this.modelsCache.source,
        updatedAt: this.modelsCache.updatedAt,
      }
    }
    return {
      count: 0,
      enabledCount: 0,
      source: 'none',
      updatedAt: null,
    }
  }

  // ---------------------------------------------------------------- status

  async getStatus() {
    await this.ensureReady()
    const acp = this.acp?.status?.() ?? {
      installed: false, executable: '', count: 0, ready: false, probed: false,
      updatedAt: null, error: null, loginRequired: false, autoApprove: true,
    }
    return {
      ok: true,
      version: '0.3.1',
      loggedIn: this.hasAccount(),
      account: this.getPublicAccount(),
      login: this.getLoginState(),
      models: this.getModelSummary(),
      acp,
    }
  }
}
