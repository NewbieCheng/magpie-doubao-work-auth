/**
 * Host HTTP bridge for the Doubao Work settings UI.
 *
 * Every route is an authenticated owner-only exact/prefix route on DSH's own
 * web server. No cookie, token, or raw credential is ever returned to the client.
 */
import { createHash } from 'node:crypto'
const PREFIX = '/api/dsh-doubao-work'
const MAX_BODY_BYTES = 128 * 1024

function sendJson(res, status, payload) {
  if (res.writableEnded) return
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    pragma: 'no-cache',
    'x-content-type-options': 'nosniff',
  })
  res.end(JSON.stringify(payload))
}

function httpError(status, message) {
  return Object.assign(new Error(message), { httpStatus: status })
}

async function readJsonBody(req) {
  const type = String(req.headers['content-type'] || '').split(';', 1)[0].trim().toLowerCase()
  if (type !== 'application/json') throw httpError(415, '请求必须使用 application/json。')
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw httpError(413, '请求体过大。')
    chunks.push(chunk)
  }
  if (!size) return {}
  let parsed
  try {
    parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw httpError(400, '请求体不是合法的 JSON。')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw httpError(400, '请求体必须是 JSON 对象。')
  }
  return parsed
}

function publicMessage(error) {
  const message = String(error?.message || '请求失败。').trim()
  return message.length > 600 ? `${message.slice(0, 600)}…` : message
}

/**
 * @param {{ ctx: object, manager: object, route: string, logger?: object }} options
 * @returns {() => void} route disposer
 */
export function registerRoutes({ ctx, manager, cli, activity, route, logger = console }) {
  const connection = ctx.connection ?? ctx.get?.('connection')
  const snapshot = (qr = false) => {
    const state = {
      ...cli.status(),
      execution: 'reverse-mcp',
      nativeToolPolicy: manager.settings?.nativeToolPolicy === 'block' ? 'block' : 'allow',
      cliActivityDisplay: ['native', 'cards', 'panel', 'off'].includes(manager.settings?.cliActivityDisplay) ? manager.settings.cliActivityDisplay : 'native',
    }
    if (state.loggedIn && manager.account?.uid && cli.identity === createHash('sha256').update(String(manager.account.uid)).digest('hex')) {
      state.matchingWebUid = manager.account.uid
    }
    state.usage = state.loggedIn ? activity.summary(cli.identity || 'cli') : []
    state.webUsage = manager.account ? activity.summary(`web:${manager.account.uid}`) : []
    if (!qr) delete state.qrDataUrl
    return { ok: true, cli: state, diagnostics: { events: activity.events, pending: activity.pending() } }
  }
  const handler = async (req, res, peer) => {
    try {
      let admittedPeer = peer
      if (!admittedPeer) {
        const admission = connection?.admit?.(req)
        if (!admission || 'rejection' in admission) {
          sendJson(res, admission?.rejection ?? 401, { ok: false, error: '未认证请求。' })
          return
        }
        admittedPeer = admission.peer
      }
      if (admittedPeer?.principal?.kind !== 'owner' || admittedPeer.signal?.aborted) {
        sendJson(res, 403, { ok: false, error: '只允许当前 DSH 账户访问。' })
        return
      }

      const url = new URL(req.url || '/', 'http://dsh.internal')
      let sub = url.pathname.startsWith(PREFIX) ? url.pathname.slice(PREFIX.length) : url.pathname
      if (!sub.startsWith('/')) sub = `/${sub}`
      if (sub.length > 1 && sub.endsWith('/')) sub = sub.slice(0, -1)
      const method = String(req.method || 'GET').toUpperCase()

      if (method === 'GET') {
        if (sub === '/cli/pending') return sendJson(res, 200, { ok: true, pending: activity.pending() })
        if (sub === '/cli') {
          await manager.ensureReady()
          return sendJson(res, 200, snapshot(true))
        }
        if (sub === '/status') {
          sendJson(res, 200, await manager.getStatus())
          return
        }
        if (sub === '/quota') {
          sendJson(res, 200, await manager.readQuota())
          return
        }
        if (sub === '/models') {
          sendJson(res, 200, await manager.getPublicModels({ force: url.searchParams.get('refresh') === '1' }))
          return
        }
        sendJson(res, 404, { ok: false, error: '未知接口。' })
        return
      }

      if (method !== 'POST') {
        res.setHeader('allow', 'GET, POST')
        sendJson(res, 405, { ok: false, error: '不支持的请求方法。' })
        return
      }

      const body = await readJsonBody(req)
      switch (sub) {
        case '/models/access': {
          const result = await manager.setAccess(body.channel, body.enabled, body.uid)
          if (result.ok && body.channel === 'cli') {
            if (body.enabled) await cli.refresh()
            else { activity.reset(); await cli.cancelLogin() }
          }
          return sendJson(res, result.ok ? 200 : 400, result)
        }
        case '/models/batch': {
          if (!Array.isArray(body.ids) || !body.ids.every(id => typeof id === 'string') || typeof body.enabled !== 'boolean') throw httpError(400, '模型选择无效。')
          return sendJson(res, 200, await manager.setModelVisibility(body.ids, !body.enabled))
        }
        case '/accounts/switch':
        case '/accounts/remove': {
          const result = sub === '/accounts/switch' ? await manager.switchAccount(body.uid) : await manager.removeSavedAccount(body.uid)
          return sendJson(res, result?.ok === false ? 400 : 200, result ?? { ok: true })
        }
        case '/cli/login':
          await cli.startLogin()
          return sendJson(res, 200, snapshot(true))
        case '/cli/cancel':
          await cli.cancelLogin()
          return sendJson(res, 200, snapshot())
        case '/cli/logout':
          await cli.logout()
          return sendJson(res, 200, snapshot())
        case '/cli/refresh':
          await cli.refresh({ verify: true })
          await manager.getModels({ force: true })
          return sendJson(res, 200, snapshot())
        case '/cli/mode':
          throw httpError(410, '工具由反向 MCP 工具桥统一执行，不再使用旧工具模式。')
        case '/cli/native-tools': {
          if (body.policy !== 'allow' && body.policy !== 'block') throw httpError(400, '无效的原生工具兼容策略。')
          await manager._mutate(async () => {
            const previous = manager.settings.nativeToolPolicy
            manager.settings.nativeToolPolicy = body.policy
            try { await manager.saveSettings() } catch (error) { manager.settings.nativeToolPolicy = previous; throw error }
          })
          return sendJson(res, 200, snapshot())
        }
        case '/cli/activity-display': {
          if (!['native', 'cards', 'panel', 'off'].includes(body.mode)) throw httpError(400, '无效的 CLI 活动显示方式。')
          await manager._mutate(async () => {
            const previous = manager.settings.cliActivityDisplay
            manager.settings.cliActivityDisplay = body.mode
            try { await manager.saveSettings() } catch (error) { manager.settings.cliActivityDisplay = previous; throw error }
          })
          return sendJson(res, 200, snapshot())
        }
        case '/cli/permission':
          if (!activity.decide(body.id, body.allow)) throw httpError(409, '该审批不存在或已结束。')
          return sendJson(res, 200, { ok: true, pending: activity.pending() })
        case '/login/browser':
          sendJson(res, 200, await manager.startBrowserLogin())
          return
        case '/login/cancel':
          sendJson(res, 200, await manager.cancelLogin())
          return
        case '/login/cookie': {
          if (typeof body.cookie !== 'string') {
            sendJson(res, 400, { ok: false, error: '缺少 cookie 字符串。' })
            return
          }
          sendJson(res, 200, await manager.loginWithCookie(body.cookie))
          return
        }
        case '/import/browser':
          sendJson(res, 200, await manager.importFromBrowser())
          return
        case '/import/desktop': {
          if (body.userDataDir !== undefined && typeof body.userDataDir !== 'string') {
            sendJson(res, 400, { ok: false, error: 'userDataDir 必须是字符串。' })
            return
          }
          if (body.profile !== undefined && typeof body.profile !== 'string') {
            sendJson(res, 400, { ok: false, error: 'profile 必须是字符串。' })
            return
          }
          sendJson(res, 200, await manager.importFromDesktop({
            userDataDir: body.userDataDir || '',
            profile: body.profile || 'auto',
          }))
          return
        }
        case '/logout':
          sendJson(res, 200, await manager.logout())
          return
        case '/models/visibility': {
          if (typeof body.id !== 'string' || typeof body.hidden !== 'boolean') {
            sendJson(res, 400, { ok: false, error: '需要字符串 id 与布尔值 hidden。' })
            return
          }
          sendJson(res, 200, await manager.setModelVisibility(body.id, body.hidden))
          return
        }
        case '/models/limits': {
          if (typeof body.id !== 'string' || !body.id) {
            sendJson(res, 400, { ok: false, error: '缺少模型 id。' })
            return
          }
          const patch = {}
          for (const field of ['contextWindow', 'maxTokens']) {
            if (!Object.prototype.hasOwnProperty.call(body, field)) continue
            const value = body[field]
            if (value !== null && value !== undefined && (typeof value !== 'number' || !Number.isFinite(value))) {
              sendJson(res, 400, { ok: false, error: `${field} 必须是数字或 null。` })
              return
            }
            patch[field] = value
          }
          if (Object.keys(patch).length === 0) {
            sendJson(res, 400, { ok: false, error: '需要 contextWindow 或 maxTokens。' })
            return
          }
          sendJson(res, 200, await manager.setModelLimits(body.id, patch))
          return
        }
        default:
          sendJson(res, 404, { ok: false, error: '未知接口。' })
      }
    } catch (error) {
      const status = Number(error?.httpStatus) || 500
      if (status >= 500) {
        logger.warn?.(`[${route}] request failed: ${publicMessage(error)}`)
      }
      sendJson(res, status, { ok: false, error: status >= 500 ? `操作失败：${publicMessage(error)}` : publicMessage(error) })
    }
  }

  return ctx.webServer.register({
    kind: 'prefix',
    path: PREFIX,
    handler,
  })
}
