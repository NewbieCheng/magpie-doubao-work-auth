/**
 * 本地豆包 CLI（ACP）通路。
 *
 * 上游 magpie 的 `next` 分支新增了 `acp-` 前缀模型：请求经本机
 * `doubao acp serve` 执行，工具（读写文件、执行命令）跑在用户电脑上，
 * 不再受网页版服务端沙箱限制。这里把上游 index.mjs 里的 ACP 接线搬进
 * DSH Host：模型探测、会话表、授权/文件读写回调、以及给 adapter 用的 chat 入口。
 *
 * 注意：ACP 模型只依赖本机 CLI（`doubao login`），与网页账号是两套登录。
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { AcpClient, cliAvailable, findCli } from './magpie/acp.mjs'
import { acpModelId, chatAcp } from './magpie/acp-chat.mjs'

const ACP_CATALOG_TTL = 5 * 60 * 1000
const ACP_FAIL_TTL = 30 * 1000
const ACP_SESSION_LIMIT = 200

function sliceLines(content, line, limit) {
  const start = Number(line)
  const count = Number(limit)
  if (!Number.isFinite(start) && !Number.isFinite(count)) return content
  const lines = content.split('\n')
  const from = Number.isFinite(start) && start > 1 ? start - 1 : 0
  const to = Number.isFinite(count) && count > 0 ? from + count : undefined
  return lines.slice(from, to).join('\n')
}

function looksLikeLoginRequired(text) {
  return /login_required|未登录|还没登录|请先?登录|auth_unavailable|Authentication required|doubao login/i.test(String(text || ''))
}

export class AcpManager {
  constructor({ logger = console, fallbackCwd, exe, args } = {}) {
    this.logger = logger
    this.fallbackCwd = fallbackCwd
    // exe/args 仅用于测试时用假 agent 顶替官方 doubao CLI。
    this.exeOverride = exe
    this.argsOverride = args
    this.client = null
    this.catalog = { at: 0, models: [], error: null, probed: false }
    this.probeSessionId = null
    this.probeChild = null
    this.sessionMap = new Map()
    this.sessions = {
      get: async (key) => this.sessionMap.get(key),
      put: async (key, value) => {
        this.sessionMap.set(key, value)
        if (this.sessionMap.size > ACP_SESSION_LIMIT) {
          const oldest = this.sessionMap.keys().next().value
          if (oldest !== undefined) this.sessionMap.delete(oldest)
        }
      },
    }
  }

  get executable() {
    if (this.exeOverride) return this.exeOverride
    try { return findCli() } catch { return undefined }
  }

  installed() {
    if (this.exeOverride) return true
    try { return cliAvailable() } catch { return false }
  }

  cwdForProbe() {
    return this.fallbackCwd || process.cwd()
  }

  getClient() {
    if (this.client) return this.client
    this.client = new AcpClient({
      ...(this.exeOverride ? { exe: this.exeOverride } : {}),
      ...(this.argsOverride ? { args: this.argsOverride } : {}),
      requestHandler: async (method, params) => {
        if (method === 'session/request_permission') {
          // 与上游默认一致：自动批准 CLI 的写文件 / 命令授权。
          // 本地 ACP 工具由豆包 CLI 执行，不经过 DSH 自己的工具审批。
          return { outcome: { outcome: 'selected', optionId: 'allow_once' } }
        }
        if (method === 'fs/read_text_file') {
          const path = String(params?.path ?? '')
          if (!path) throw new Error('fs/read_text_file 没带 path。')
          const content = await readFile(path, 'utf8')
          return { content: sliceLines(content, params?.line, params?.limit) }
        }
        if (method === 'fs/write_text_file') {
          const path = String(params?.path ?? '')
          if (!path) throw new Error('fs/write_text_file 没带 path。')
          await mkdir(dirname(path), { recursive: true })
          await writeFile(path, String(params?.content ?? ''), 'utf8')
          return null
        }
        return undefined
      },
    })
    return this.client
  }

  /**
   * 探测 ACP 模型清单。只有装了 CLI 并登录后才会返回模型。
   * 成功缓存 5 分钟；失败只冷却 30 秒，方便用户登录后很快看到模型。
   */
  async models({ force = false } = {}) {
    if (!this.installed()) return []
    const ttl = this.catalog.error ? ACP_FAIL_TTL : ACP_CATALOG_TTL
    if (!force && this.catalog.at && Date.now() - this.catalog.at < ttl) {
      return this.catalog.models
    }
    try {
      const client = this.getClient()
      await client.ensureStarted()
      const readModels = (session) => session?.configOptions?.find((option) => option.id === 'model')?.availableModels
        ?? session?.models?.availableModels
        ?? []
      if (this.probeSessionId && this.probeChild === client.child && this.catalog.models.length) {
        this.catalog = { ...this.catalog, at: Date.now() }
        return this.catalog.models
      }
      let models = []
      if (this.probeSessionId) {
        try {
          const loaded = await client.loadSession(this.probeSessionId, this.cwdForProbe())
          models = readModels(loaded)
          if (models.length) this.probeChild = client.child
        } catch {
          this.probeSessionId = null
        }
      }
      if (!models.length) {
        const session = await client.newSession(this.cwdForProbe())
        this.probeSessionId = session?.sessionId ?? null
        this.probeChild = client.child
        models = readModels(session)
      }
      this.catalog = { at: Date.now(), models, error: null, probed: true }
      return models
    } catch (error) {
      // 保留上一次成功读到的模型（如果有），但把这次失败信息暴露给 UI。
      this.catalog = {
        at: Date.now(),
        models: this.catalog.models,
        error: String(error?.message || error),
        probed: true,
      }
      return this.catalog.models
    }
  }

  /** 给 adapter 与设置接口使用的 ACP 当前状态（不启动 CLI）。 */
  status() {
    const installed = this.installed()
    let executable = ''
    if (installed) {
      try { executable = this.executable || '' } catch { /* 路径探测失败不影响状态 */ }
    }
    return {
      installed,
      executable,
      count: this.catalog.models.length,
      ready: installed && this.catalog.models.length > 0,
      probed: Boolean(this.catalog.probed),
      updatedAt: this.catalog.at || null,
      error: this.catalog.error || null,
      loginRequired: Boolean(installed && looksLikeLoginRequired(this.catalog.error)),
      autoApprove: true,
    }
  }

  /** 将上游 ACP 的模型条目转成 DSH 模型目录里的公共形状。 */
  publicModels() {
    return this.catalog.models.map((item) => {
      const id = acpModelId(item.modelId)
      return {
        id,
        name: `${item.name || item.modelId} · ACP`,
        transport: 'acp',
        acpModelId: String(item.modelId),
        code: 'doubao-cli',
      }
    }).filter((item) => item.id && item.id !== 'acp-')
  }

  /**
   * 走 ACP 执行一轮。chatAcp 输出 OpenAI 兼容 SSE（只有文本 / usage / finish），
   * adapter 复用同一套 SSE→DSH chunk 转换。
   */
  async chat({ model, prompt, cwd, sessionKey, signal }) {
    if (!this.installed()) {
      const error = new Error('没有找到豆包 CLI。请先安装 @bytedance/doubao-cli，并运行 doubao login。')
      error.code = 'acp_cli_missing'
      throw error
    }
    const body = JSON.stringify({
      model,
      stream: true,
      messages: [{ role: 'user', content: prompt }],
    })
    const headers = { 'content-type': 'application/json' }
    if (cwd) headers['x-magpie-work-dir'] = encodeURIComponent(cwd)
    const deps = {
      client: this.getClient(),
      sessions: this.sessions,
      // 按「DSH 会话 + 工作目录 + 模型」隔离 CLI 会的上下文，避免不同对话串线。
      keyOf: (workDir, modelId) => `${sessionKey || 'shared'}|${workDir}|${modelId}`,
    }
    return chatAcp(deps, 'https://www.doubao.com/v1/chat/completions', {
      method: 'POST',
      headers,
      body,
      signal,
    })
  }

  dispose() {
    try { this.client?.stop() } catch { /* 子进程可能已退出 */ }
    this.client = null
    this.catalog = { at: 0, models: [], error: null, probed: false }
    this.probeSessionId = null
    this.probeChild = null
  }
}

export { cliAvailable, acpModelId }
