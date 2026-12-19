/**
 * Doubao Work (豆包工作) provider for DeepSeek Harness.
 *
 * 以订阅积分驱动豆包工作中的模型，不依赖 magpie 宿主，也不在 Renderer 侧
 * 保存任何 Cookie / Token。Host 只注册一个模型路由、一个设置面板后端和一个
 * 托管的登录浏览器流程。
 */
import { LlmAdapter, LlmError, attributionHeaders } from '@deepseek-ai/dsh-llm'
import { chat } from './magpie/chat.mjs'
import { setUpstreamFetch } from './magpie/http.mjs'
import { AccountManager } from './accounts.js'
import { AcpManager } from './acp.js'
import { DoubaoCli } from './cli.js'
import { Activity, sessionPolicy, cliDecision } from './activity.js'
import { CliTrace } from './cli-trace.js'
import { ToolBridge } from './tool-bridge.mjs'
import { createDoubaoAdapterClass, ROUTE } from './adapter.js'
import { registerRoutes } from './server.js'

export const name = 'llm-doubao-work'
export const inject = ['llm']

/**
 * DSH 归因约定要求所有 provider 请求带 User-Agent 归因。豆包上游同时依赖
 * Chromium 的 User-Agent 形状，因此保留原有 UA 前缀，把 DSH 归因追加在其后。
 */
function createAttributionFetcher() {
  const attribution = attributionHeaders()
  return (input, init = {}) => {
    const headers = new Headers(init?.headers ?? undefined)
    for (const [key, value] of Object.entries(attribution)) {
      if (key.toLowerCase() === 'user-agent' && headers.get('user-agent')) {
        headers.set('user-agent', `${headers.get('user-agent')} ${value}`)
      } else {
        headers.set(key, value)
      }
    }
    return fetch(input, { ...init, headers })
  }
}

export function apply(ctx) {
  const logger = ctx.logger ?? console
  const fetcher = createAttributionFetcher()
  // magpie 的图片上传/远程图片读取走全局 fetch 钩子；会话请求走 DesktopSession 的 fetcher。
  setUpstreamFetch(fetcher)

  let manager
  const notifyModels = () => {
    try {
      ctx.emit('llm/models-updated', ROUTE)
    } catch (error) {
      logger.warn?.(`[${ROUTE}] models-updated listener failed: ${String(error?.message || error)}`)
    }
  }

  const activity = new Activity()
  const trace = new CliTrace({ ctx, logger })
  const bridge = new ToolBridge({ ctx, logger })
  ctx.on('system-prompt/assemble', (assembly, context, next) => bridge.onAssemble(assembly, context, next))
  const cli = new DoubaoCli({ onAuthChanged: () => {
    if (!manager || manager.disposed) return
    activity.reset()
    manager.invalidateCli()
    manager.getModels({ force: true }).catch(() => {})
  } })
  const acp = new AcpManager({
    logger, cli, bridge,
    nativeToolPolicy: () => manager?.settings?.nativeToolPolicy === 'block' ? 'block' : 'allow',
    onPermission: request => cliDecision(ctx, activity, request),
    onActivity: event => activity.tool(event),
  })
  manager = new AccountManager({
    fetcher,
    logger,
    acp,
    onModelsChanged: notifyModels,
    onAuthChanged: () => {
      notifyModels()
    },
  })

  // 启动时即可读取本地账号元信息；单个操作内部会等待 ensureReady()。
  let catalogTimer = null
  const refreshCli = () => manager.channelEnabled('cli') ? cli.refresh() : Promise.resolve()
  manager.ensureReady().then(refreshCli).then(() => {
    if (manager.disposed) return
    // 已有网页账号或已装豆包 CLI 时，启动即尝试更新一次真实模型目录（含 ACP 模型）。
    if (manager.hasAccount() || manager.acp?.installed()) manager.getModels({ force: true }).catch(() => {})
    // 每 5 分钟自动刷新一次模型目录；目录有变化时会通过 llm/models-updated 通知 DSH。
    catalogTimer = setInterval(() => {
      if (manager.disposed || (!manager.hasAccount() && !manager.acp?.installed())) return
      refreshCli().then(() => manager.disposed ? undefined : manager.getModels({ force: true })).catch((error) => {
        logger.warn?.(`[${ROUTE}] periodic model catalog refresh failed: ${String(error?.message || error)}`)
      })
    }, 5 * 60_000)
    catalogTimer.unref?.()
  }).catch((error) => {
    logger.warn?.(`[${ROUTE}] account manager initialization failed: ${String(error?.message || error)}`)
  })

  ctx.effect(() => () => {
    if (catalogTimer) {
      clearInterval(catalogTimer)
      catalogTimer = null
    }
    cli.dispose()
    activity.reset()
    trace.dispose()
    manager.dispose()
    void bridge.stop()
  }, `${ROUTE}: account manager`)

  // 给 ACP 本地 CLI 传会话真正的工作目录（而不是 DSH Host 进程的 cwd）。
  const resolveWorkDir = (sessionId) => {
    try {
      const agents = ctx.get('agents')
      const workingDirectory = ctx.get('workingDirectory')
      if (!sessionId) return undefined
      const agent = agents?.get?.(sessionId)
      const session = agent?.session
      if (!session || session.id !== sessionId || workingDirectory?.host?.(session)) return undefined
      return workingDirectory?.get?.(session)
    } catch {
      return undefined
    }
  }

  const Adapter = createDoubaoAdapterClass({
    LlmAdapter,
    LlmError,
    chat,
    manager,
    activity,
    policyFor: (id, cwd) => sessionPolicy(ctx, id, cwd),
    getAttachments: () => ctx.get('attachments'),
    resolveWorkDir,
    getTrace: (sessionId, meta) => trace.begin(sessionId, meta),
  })
  const adapter = new Adapter()
  const registration = ctx.llm.registerAdapter([ROUTE], adapter)
  ctx.effect(() => () => { registration() }, `${ROUTE}: provider registration`)

  // 设置界面与登录流程的 HTTP 路由。没有 Web 载体时（如纯 headless profile）跳过，
  // 模型路由仍可工作，账号凭据通过配置文件里的默认账号或本地数据目录提供。
  ctx.inject(['webServer', 'connection'], (child) => {
    child.effect(
      () => registerRoutes({ ctx: child, manager, cli, activity, route: ROUTE, logger }),
      `${ROUTE}: settings API`,
    )
  })
}

export { ROUTE }
