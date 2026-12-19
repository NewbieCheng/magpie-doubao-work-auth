import React, { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import cssText from './client.css'
import doubaoAvatarUrl from './assets/doubao-avatar.png'
import {
  CLI_TOOL_STEP_NODE_KIND, CLI_TRACE_NODE_KIND, CLI_TRACE_RECORD,
  buildCliTracePhases, foldCliTrace, foldCliToolStep,
  toolActionSummary, toolCleanDetails, toolDisplayName, toolIconKind, isMeaningfulTraceValue,
} from './cli-trace-state.mjs'

const NS = 'dsh-doubao-work'
const API = '/api/dsh-doubao-work'
const GITHUB_URL = 'https://github.com/NewbieCheng/magpie-doubao-work-auth'
const ACTIVE_PHASES = new Set(['starting', 'waiting', 'verifying', 'saving'])
const EFFORT_NAMES = { none: '关闭', minimal: '极低', low: '低', medium: '中', high: '高', xhigh: '超高', max: '最高', auto: '自动' }
const TAB_KEYS = ['overview', 'models', 'usage', 'tools', 'diagnostics']
const TAB_LABELS = { overview: '开始', models: '模型', usage: '用量', tools: '工具与权限', diagnostics: '诊断' }
const CLI_ACTIVITY_DISPLAY_MODES = ['native', 'cards', 'panel', 'off']
const cliActivityPreference = { mode: 'native', listeners: new Set() }
function normalizeCliActivityDisplay(value) {
  return CLI_ACTIVITY_DISPLAY_MODES.includes(value) ? value : 'native'
}
function setCliActivityDisplay(value) {
  const mode = normalizeCliActivityDisplay(value)
  if (cliActivityPreference.mode === mode) return
  cliActivityPreference.mode = mode
  for (const listener of cliActivityPreference.listeners) {
    try { listener(mode) } catch { /* a hidden chat node must not break settings */ }
  }
}
function useCliActivityDisplay() {
  const [mode, setMode] = useState(() => cliActivityPreference.mode)
  useEffect(() => {
    setMode(cliActivityPreference.mode)
    cliActivityPreference.listeners.add(setMode)
    return () => { cliActivityPreference.listeners.delete(setMode) }
  }, [])
  return mode
}

const QR_CELLS = (() => {
  const size = 25
  const cells = []
  const inFinder = (x, y) => (x < 8 && y < 8) || (x >= 17 && y < 8) || (x < 8 && y >= 17)
  let seed = 20261218
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (inFinder(x, y)) continue
      if (x === 12 || y === 12) {
        if ((x + y) % 2 === 0) cells.push([x, y])
        continue
      }
      if (rand() > 0.5) cells.push([x, y])
    }
  }
  return cells
})()

function errorText(error, fallback = '操作失败，请稍后重试。') {
  const text = String(error?.message || error || fallback).trim()
  return text.length > 420 ? `${text.slice(0, 420)}…` : text
}

async function api(path, { method = 'GET', body, signal } = {}) {
  let response
  try {
    response = await fetch(`${API}${path}`, {
      method,
      signal,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
      body: method === 'POST' ? JSON.stringify(body ?? {}) : undefined,
    })
  } catch (error) {
    throw new Error(`无法连接 DeepSeek Harness 主进程：${errorText(error, '网络错误')}`)
  }
  let data
  try {
    data = await response.json()
  } catch {
    throw new Error(`接口返回了无法识别的内容（HTTP ${response.status}）。`)
  }
  if (response.status === 404 && path.startsWith('/cli')) throw new Error('当前 DSH 主进程未加载 CLI 登录接口。请从系统托盘完全退出 DSH，再重新打开。')
  if (!response.ok) throw new Error(data?.error || `请求失败（HTTP ${response.status}）。`)
  return data
}

function fmtClock(at) {
  if (!at) return ''
  const date = new Date(at)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function fmtDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const now = new Date()
  const time = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
  if (date.toDateString() === now.toDateString()) return `今天 ${time}`
  const sameYear = date.getFullYear() === now.getFullYear()
  return `${sameYear ? '' : `${date.getFullYear()}年`}${date.getMonth() + 1}月${date.getDate()}日 ${time}`
}

function fmtSaved(at) {
  if (!at) return ''
  const date = new Date(at)
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getMonth() + 1}月${date.getDate()}日 ${fmtClock(at)}`
}

function fmtContext(n) {
  if (!Number.isFinite(Number(n))) return ''
  const value = Number(n)
  if (value >= 1_000_000) return `${value % 1_000_000 === 0 ? value / 1_000_000 : (value / 1_000_000).toFixed(1)}M`
  return `${Math.round(value / 1000)}K`
}

function sourceLabel(source) {
  if (source === 'live') return '实时目录'
  if (source === 'unavailable') return '读取失败'
  if (source === 'none') return '未登录'
  return ''
}

function Svg({ children, size = 16, className, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      className={className} {...rest}>{children}</svg>
  )
}

/** Shared official Doubao avatar asset, scaled by the caller without distortion. */
function BrandMark({ size = 34 }) {
  return (
    <img src={doubaoAvatarUrl} width={size} height={size} className="dbw-brand-mark"
      alt="" aria-hidden="true" draggable="false" decoding="async" />
  )
}

function QrIcon({ size = 18 }) {
  return <Svg size={size}><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm3-4h.01M14 21h.01M21 17h.01M21 21h.01"/></Svg>
}
function ShieldIcon({ size = 16 }) {
  return <Svg size={size}><path d="M12 3 4.5 6v5.4c0 4.4 3 8.3 7.5 9.6 4.5-1.3 7.5-5.2 7.5-9.6V6L12 3Z"/><path d="m8.8 12 2.1 2.1 4.3-4.4"/></Svg>
}
function RefreshIcon({ size = 15, className }) {
  return <Svg size={size} className={className}><path d="M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7"/></Svg>
}
function SearchIcon({ size = 15 }) {
  return <Svg size={size}><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></Svg>
}
function SearchOffIcon({ size = 18 }) {
  return <Svg size={size}><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5M8.5 8.3l4.5 4.5m0-4.5-4.5 4.5"/></Svg>
}
function CheckIcon({ size = 15 }) {
  return <Svg size={size}><path d="m4.5 12.5 4.6 4.5L19.5 6.8"/></Svg>
}
function CloseIcon({ size = 14 }) {
  return <Svg size={size}><path d="m6 6 12 12M18 6 6 18"/></Svg>
}
function ExternalIcon({ size = 14 }) {
  return <Svg size={size}><path d="M14 4h6v6M20 4 10.5 13.5"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></Svg>
}
function ArrowRightIcon({ size = 15 }) {
  return <Svg size={size}><path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5"/></Svg>
}
function VerifyIcon({ size = 15 }) {
  return <Svg size={size}><circle cx="12" cy="12" r="8.7"/><path d="m8.2 12.2 2.6 2.6 5-5.3"/></Svg>
}
function LogOutIcon({ size = 15 }) {
  return <Svg size={size}><path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10"/><path d="M14.5 8.2 18.3 12l-3.8 3.8M9 12h9"/></Svg>
}
function ModelsIcon({ size = 15 }) {
  return <Svg size={size}><rect x="3.5" y="3.5" width="6.8" height="6.8" rx="1.7"/><rect x="13.7" y="3.5" width="6.8" height="6.8" rx="1.7"/><rect x="3.5" y="13.7" width="6.8" height="6.8" rx="1.7"/><rect x="13.7" y="13.7" width="6.8" height="6.8" rx="1.7"/></Svg>
}
function SlidersIcon({ size = 15 }) {
  return <Svg size={size}><path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></Svg>
}
function PlusIcon({ size = 14 }) {
  return <Svg size={size}><path d="M12 5v14M5 12h14"/></Svg>
}
function BrowserIcon({ size = 18 }) {
  return <Svg size={size}><rect x="3" y="4" width="18" height="16" rx="2.4"/><path d="M3 9h18M6.4 6.5h.01M9.2 6.5h.01"/></Svg>
}
function InfoIcon({ size = 15 }) {
  return <Svg size={size}><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/></Svg>
}
function KeyIcon({ size = 16 }) {
  return <Svg size={size}><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3m-6 0 2.5 2.5"/></Svg>
}
function ClockIcon({ size = 14 }) {
  return <Svg size={size}><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></Svg>
}
function SparkIcon({ size = 15 }) {
  return <Svg size={size}><path d="M12 3.5c.8 4.6 2.9 6.7 7.5 7.5-4.6.8-6.7 2.9-7.5 7.5-.8-4.6-2.9-6.7-7.5-7.5 4.6-.8 6.7-2.9 7.5-7.5ZM19 16.5c.3 1.6 1 2.3 2.6 2.6-1.6.3-2.3 1-2.6 2.6-.3-1.6-1-2.3-2.6-2.6 1.6-.3 2.3-1 2.6-2.6Z"/></Svg>
}
function SunIcon({ size = 15 }) {
  return <Svg size={size}><circle cx="12" cy="12" r="3.6"/><path d="M12 2.8v2.1M12 19.1v2.1M4.9 4.9 6.4 6.4m11.2 11.2 1.5 1.5M2.8 12h2.1m14.2 0h2.1M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5"/></Svg>
}
function TerminalIcon({ size = 16 }) {
  return <Svg size={size}><rect x="3" y="4" width="18" height="16" rx="2.6"/><path d="m7 9 3 3-3 3M12.5 15H17"/></Svg>
}

function Spinner({ size = 15 }) {
  return <Svg size={size} className="dbw-spin"><path d="M12 3a9 9 0 1 0 9 9" /></Svg>
}

function StatusChip({ status, cli }) {
  const phase = status?.login?.phase
  let cliLabel = 'CLI 未登录'
  let cliState = 'idle'
  if (!status) {
    cliLabel = 'CLI 检测中…'
    cliState = 'wait'
  } else if (status.channels?.cli === false) {
    cliLabel = cli?.loggedIn ? 'CLI 已登录 · 停用' : 'CLI 已停用'
  } else if (cli?.loggedIn) {
    cliLabel = 'CLI 已登录'
    cliState = 'ok'
  } else if (cli?.loginState === 'waiting') {
    cliLabel = 'CLI 等待扫码'
    cliState = 'wait'
  } else if (cli?.loginState === 'verifying') {
    cliLabel = 'CLI 验证中…'
    cliState = 'wait'
  } else if (cli?.installed === false) {
    cliLabel = 'CLI 未安装'
  } else if (cli?.loginState === 'error') {
    cliLabel = 'CLI 验证失败'
  }
  const webEnabled = status?.channels?.web !== false && status?.account?.enabled !== false
  let webLabel = '网页未登录'
  let webState = 'idle'
  if (!status) {
    webLabel = '网页检测中…'
    webState = 'wait'
  } else if (status.loggedIn) {
    webLabel = webEnabled ? '网页已登录' : '网页已登录 · 停用'
    webState = webEnabled ? 'ok' : 'idle'
  } else if (ACTIVE_PHASES.has(phase)) {
    webLabel = phase === 'starting' ? '网页打开中…' : phase === 'waiting' ? '网页等待扫码' : '网页验证中…'
    webState = 'wait'
  } else if (status.channels?.web === false) {
    webLabel = '网页已停用'
  }
  return (
    <div className="dbw-status-group" role="group" aria-label="登录状态">
      <span className="dbw-status-chip" data-channel="cli" data-state={cliState}>
        <span className="dbw-status-dot" />
        <span>{cliLabel}</span>
      </span>
      <span className="dbw-status-chip" data-channel="web" data-state={webState}>
        <span className="dbw-status-dot" />
        <span>{webLabel}</span>
      </span>
    </div>
  )
}

function Switch({ checked, disabled, label, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled}
      className="dbw-switch" onClick={() => onChange(!checked)}>
      <span className="dbw-switch-knob" />
    </button>
  )
}

function QrArtwork() {
  return (
    <div className="dbw-qr-wrap" aria-hidden="true">
      <span className="dbw-qr-corner dbw-qr-corner--tl" />
      <span className="dbw-qr-corner dbw-qr-corner--tr" />
      <span className="dbw-qr-corner dbw-qr-corner--bl" />
      <span className="dbw-qr-corner dbw-qr-corner--br" />
      <div className="dbw-qr-box">
        <svg viewBox="0 0 25 25" className="dbw-qr-svg">
          <rect x="0" y="0" width="25" height="25" rx="1.5" fill="#ffffff" />
          {[[0, 0], [18, 0], [0, 18]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.1" fill="none" stroke="#111827" strokeWidth="1.1" />
              <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.55" fill="#111827" />
            </g>
          ))}
          {QR_CELLS.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x + 0.12} y={y + 0.12} width="0.78" height="0.78" rx="0.18" fill={x % 5 === 0 && y % 3 === 0 ? '#2f6bff' : '#111827'} opacity={x % 5 === 0 && y % 3 === 0 ? 0.85 : 0.86} />
          ))}
        </svg>
        <span className="dbw-qr-center"><BrandMark size={32} /></span>
        <span className="dbw-qr-scanline" />
      </div>
    </div>
  )
}

function LoginWaiting({ login, busy, onCancel }) {
  const verifying = login.phase === 'verifying' || login.phase === 'saving'
  const starting = login.phase === 'starting'
  const browser = login.browserName || '浏览器'
  return (
    <section className="dbw-card dbw-waiting" aria-live="polite" data-phase={login.phase}>
      <div className="dbw-waiting-visual" aria-hidden="true">
        <span className="dbw-waiting-ring dbw-waiting-ring--one" />
        <span className="dbw-waiting-ring dbw-waiting-ring--two" />
        <span className="dbw-waiting-core"><QrIcon size={24} /></span>
      </div>
      <div className="dbw-waiting-copy">
        <span className="dbw-eyebrow">{starting ? '正在准备登录窗口' : verifying ? '正在验证登录态' : '等待登录'}</span>
        <h3>{starting ? '正在打开豆包登录窗口…' : verifying ? '已拿到登录信息，正在验证…' : '请在登录窗口中完成豆包登录'}</h3>
        <p>
          {starting
            ? `正在启动一个独立的 ${browser} 窗口，请稍候。`
            : verifying
              ? '正在向豆包校验账号并加密保存凭据，马上就好。'
              : `已在 ${browser} 中打开豆包登录窗口。用豆包 App 扫描窗口里的二维码，或按页面提示用手机号登录。`}
        </p>
        {!verifying && !starting ? (
          <ul className="dbw-waiting-steps">
            <li><span>1</span>切换到刚打开的豆包登录窗口</li>
            <li><span>2</span>用豆包 App 扫一扫，或按提示登录</li>
            <li><span>3</span>登录成功后页面会自动更新，无需手动刷新</li>
          </ul>
        ) : null}
        <div className="dbw-waiting-actions">
          <button type="button" className="dbw-btn" onClick={onCancel} disabled={busy.cancel}>
            {busy.cancel ? <Spinner /> : <CloseIcon />}{busy.cancel ? '正在取消…' : '取消登录'}
          </button>
          <span className="dbw-waiting-hint">登录窗口会在登录成功后自动关闭</span>
        </div>
      </div>
    </section>
  )
}

function CliCard({ cli, busy, run, error }) {
  const [confirm, setConfirm] = useState(false)
  const waiting = cli?.loginState === 'waiting'
  const loggedIn = cli?.loggedIn
  const badge = error ? '连接异常' : !cli ? '正在检测' : !cli.installed ? '未安装' : waiting ? '等待扫码' : cli.loginState === 'verifying' ? '正在验证' : loggedIn ? '已登录' : cli.loginState === 'error' ? '验证失败' : cli.loginState === 'unknown' ? '待验证' : '未登录'
  const qr = waiting && cli.qrDataUrl?.startsWith('data:image/png;base64,') ? cli.qrDataUrl : null
  const verifying = cli?.loginState === 'verifying'
  const scanning = waiting || verifying || busy === 'login'
  return (
    <section className="dbw-card dbw-acp-card dbw-cli-layout" data-state={loggedIn ? 'ready' : 'idle'}>
      <div className="dbw-cli-main">
      <div className="dbw-cli-top">
        <div className="dbw-acp-head">
          <div className="dbw-acp-icon" aria-hidden="true"><TerminalIcon size={18} /></div>
          <div className="dbw-acp-title">
            <div className="dbw-acp-title-row">
              <h3>官方豆包 CLI{cli?.version ? ` · ${cli.version}` : ''}</h3>
              <span role="status" className={`dbw-badge dbw-badge--${loggedIn ? 'success' : 'muted'}`}>{badge}</span>
            </div>
            <p>{loggedIn ? '选择「本机 CLI」模型即可使用；与网页版独立登录。' : '用豆包 App 扫码并确认，登录后自动同步模型。'}</p>
          </div>
        </div>
        {!scanning && (loggedIn || cli?.installed === false) ? loggedIn && confirm ? (
          <div className="dbw-cli-side-actions dbw-cli-side-actions--confirm" role="group" aria-label="确认退出 CLI">
            <span>退出会停止当前 CLI 任务，不影响网页版。</span>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--danger" disabled={!!busy} onClick={() => { setConfirm(false); run('logout') }}><LogOutIcon />确认退出 CLI</button>
            <button type="button" className="dbw-btn dbw-btn--small" disabled={!!busy} onClick={() => setConfirm(false)}>取消</button>
          </div>
        ) : (
          <div className="dbw-cli-side-actions" role="group" aria-label="CLI 登录操作">
            {loggedIn ? (
              <button type="button" className="dbw-btn dbw-btn--small" disabled={!!busy} onClick={() => run('refresh')}>
                {busy === 'refresh' ? <Spinner size={14} /> : <VerifyIcon />}验证登录
              </button>
            ) : (
              <button type="button" className="dbw-btn dbw-btn--small" disabled={!!busy} onClick={() => run('refresh')}>
                {busy === 'refresh' ? <Spinner size={14} /> : <RefreshIcon />}重新检测
              </button>
            )}
            {loggedIn ? <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" disabled={!!busy} onClick={() => setConfirm(true)}><LogOutIcon />退出 CLI</button> : null}
          </div>
        ) : null}
      </div>
      {cli && !cli.installed ? <div className="dbw-acp-commands"><span>在终端安装后重新检测：</span><code>npm i -g @bytedance/doubao-cli</code></div> : null}
      {error || cli?.error ? <p className="dbw-acp-error" role="alert">{error || cli.error}</p> : null}
      {loggedIn && <p className="dbw-acp-note"><ShieldIcon size={13} />DSH 系统提示覆盖 CLI 默认提示；原生只读搜索由 CLI 执行，需审批操作仍拒绝，DSH 工具经反向 MCP 桥执行。</p>}
      </div>
      {scanning ? <aside className="dbw-cli-qr" aria-live="polite">
        <div className="dbw-qr-frame">{qr ? <img src={qr} alt="官方豆包 CLI 登录二维码" draggable={false} /> : <Spinner size={24} />}</div>
        <strong>{verifying ? '正在确认登录…' : qr ? '请用豆包 App 扫码确认' : '正在获取官方二维码…'}</strong>
        {!verifying && <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" disabled={!!busy} onClick={() => run('cancel')}>取消登录</button>}
      </aside> : error ? <button type="button" className="dbw-btn" onClick={() => run()} disabled={!!busy}>重新连接</button> : cli?.installed && !loggedIn ? <button type="button" className="dbw-btn dbw-btn--primary" disabled={!!busy} onClick={() => run('login')}><QrIcon />扫码登录 CLI</button> : null}
    </section>
  )
}

function CookieForm({ value, onChange, onSubmit, onClose, busy, error }) {
  return (
    <form className="dbw-cookie-form" onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
      <label htmlFor="dbw-cookie-input" className="dbw-cookie-label">粘贴豆包网页 Cookie</label>
      <textarea id="dbw-cookie-input" className="dbw-textarea" rows={3} spellCheck={false} autoComplete="off"
        value={value} onChange={(event) => onChange(event.target.value)}
        placeholder="sessionid=...; 其他 doubao.com Cookie" disabled={busy} />
      <p className="dbw-hint">在浏览器登录 doubao.com 后，从开发者工具 → 网络请求 → Cookie 请求头复制完整内容。Cookie 只提交到本机 DSH 主进程，不会回显或保存到浏览器存储。</p>
      {error ? <p className="dbw-inline-error" role="alert">{error}</p> : null}
      <div className="dbw-form-actions">
        <button type="submit" className="dbw-btn dbw-btn--primary" disabled={busy || !value.trim()}>
          {busy ? <Spinner /> : <KeyIcon />}{busy ? '正在验证…' : '验证并登录'}
        </button>
        <button type="button" className="dbw-btn dbw-btn--ghost" onClick={onClose} disabled={busy}>收起</button>
      </div>
    </form>
  )
}

function Onboarding({ login, busy, showCookie, setShowCookie, cookie, setCookie, cookieError, onSubmitCookie, onLogin, onCancel, onImportBrowser, onImportDesktop }) {
  return (
    <>
      {login.phase === 'failed' && login.error ? (
        <div className="dbw-alert dbw-alert--error" role="alert">
          <InfoIcon size={16} />
          <div><strong>登录没有完成</strong><p>{login.error}</p></div>
        </div>
      ) : null}
      <section className="dbw-hero">
        <div className="dbw-hero-art">
          <QrArtwork />
          <span className="dbw-qr-caption">真实二维码将在豆包登录窗口中显示</span>
        </div>
        <div className="dbw-hero-copy">
          <span className="dbw-eyebrow">DOUBAO WORK · 订阅额度</span>
          <h3>用豆包 App 扫一扫，登录豆包工作</h3>
          <p className="dbw-hero-desc">登录后即可用订阅积分在 DSH 中直接调用豆包、DeepSeek、Kimi、GLM 等模型。凭据只保存在本机主进程里，由系统加密保护。</p>
          <div className="dbw-hero-actions">
            <button type="button" className="dbw-btn dbw-btn--primary dbw-btn--lg" onClick={onLogin} disabled={busy.login}>
              {busy.login ? <Spinner /> : <QrIcon size={18} />}
              {busy.login ? '正在打开登录窗口…' : login.phase === 'failed' ? '重新扫码登录' : '扫码登录豆包'}
            </button>
            <button type="button" className="dbw-btn dbw-btn--ghost dbw-btn--lg" onClick={() => setShowCookie(!showCookie)} aria-expanded={showCookie}>
              <KeyIcon /> 粘贴 Cookie
            </button>
          </div>
          {showCookie ? (
            <CookieForm value={cookie} onChange={setCookie} onSubmit={onSubmitCookie}
              onClose={() => setShowCookie(false)} busy={busy.cookie} error={cookieError} />
          ) : null}
          <div className="dbw-hero-trust">
            <span><ShieldIcon size={14} /> 凭据仅存本机</span>
            <span><SparkIcon size={14} /> 无需 API Key</span>
            <span><ClockIcon size={14} /> 登录后实时读取额度</span>
          </div>
        </div>
      </section>

      <ol className="dbw-steps" aria-label="登录步骤">
        <li><span className="dbw-step-number">01</span><div><strong>点击「扫码登录豆包」</strong><p>打开一个独立的豆包登录窗口，不影响你现有的浏览器。</p></div></li>
        <li><span className="dbw-step-number">02</span><div><strong>用豆包 App 扫码或按提示登录</strong><p>登录窗口支持豆包 App 扫码，也支持手机号 / 验证码登录。</p></div></li>
        <li><span className="dbw-step-number">03</span><div><strong>自动保存，回到对话开始使用</strong><p>登录成功后本页会显示账号、真实积分额度和账号可用的模型。</p></div></li>
      </ol>

      <section className="dbw-card dbw-other">
        <div className="dbw-other-copy">
          <h4><BrowserIcon size={16} /> 已经有登录态？</h4>
          <p>也可以从本机已开启调试端口的 Chrome / Edge，或已登录的豆包工作客户端读取。</p>
        </div>
        <div className="dbw-other-actions">
          <button type="button" className="dbw-btn dbw-btn--small" onClick={onImportBrowser} disabled={busy.browserImport}>
            {busy.browserImport ? <Spinner size={14} /> : <BrowserIcon size={14} />}{busy.browserImport ? '读取中…' : '从本机浏览器读取'}
          </button>
          <button type="button" className="dbw-btn dbw-btn--small" onClick={onImportDesktop} disabled={busy.desktopImport}>
            {busy.desktopImport ? <Spinner size={14} /> : <BrandMark size={14} />}{busy.desktopImport ? '读取中…' : '从豆包客户端读取'}
          </button>
        </div>
      </section>
      <p className="dbw-security-line"><ShieldIcon size={13} /> 本地加密保管库 · Cookie 不会返回给界面 · 不经过任何第三方中转服务器</p>
    </>
  )
}

function UsageCard({ rows = [], refresh, busy, linked, channel = 'cli' }) {
  const total = key => rows.reduce((sum, row) => sum + row[key], 0).toLocaleString('zh-CN')
  const title = channel === 'cli' ? 'CLI 本次用量' : '网页版本次用量'
  const note = channel === 'cli'
    ? (linked ? '本次启动以来的 CLI 本地统计，含估算；同账号订阅额度见「网页版」。' : '本次启动以来的 CLI 本地统计，含估算；CLI 不提供订阅余额。')
    : '本次启动以来的网页版本地统计，含估算；仅对应当前网页账号。'
  return <section className="dbw-card dbw-usage-card">
    <div className="dbw-card-head">
      <div><h3>{title}</h3><p className="dbw-card-sub">{note}</p></div>
      <div className="dbw-card-actions"><button className="dbw-btn dbw-btn--small" type="button" onClick={refresh} disabled={busy} aria-label={`刷新${title}`}><RefreshIcon className={busy ? 'dbw-spin' : undefined} />刷新</button></div>
    </div>
    <div className="dbw-usage-metrics">{[['requests','模型请求'],['input','输入 tokens'],['output','输出 tokens']].map(([key,label]) => <div key={key}><span>{label}</span><strong>{total(key)}</strong></div>)}</div>
    {rows.length > 0 && <details className="dbw-disclosure dbw-usage">
      <summary><span className="dbw-disclosure-title">按模型查看</span><span className="dbw-disclosure-meta">{rows.length} 个模型</span><span className="dbw-disclosure-chevron"><CliChevron /></span></summary>
      <div className="dbw-disclosure-body">{rows.map(row => <div className="dbw-usage-row" key={row.model}><span>{row.model}</span><span>{row.requests} 次 · {row.estimated ? '约 ' : ''}{(row.input + row.output).toLocaleString()} tokens</span></div>)}</div>
    </details>}
  </section>
}

function UsageTab({ cli, loggedIn, linked, busy, refreshCli, refreshWeb }) {
  const cliRows = cli?.usage ?? []
  const webRows = cli?.webUsage ?? []
  const showCli = Boolean(cli?.loggedIn || cliRows.length)
  const showWeb = Boolean(loggedIn || webRows.length)
  if (!showCli && !showWeb) {
    return <section className="dbw-card dbw-empty"><InfoIcon size={18} /><div><strong>登录后查看本地用量</strong><p>CLI 与网页版各自统计本次启动以来的请求与 tokens。</p></div></section>
  }
  return (
    <div className="dbw-usage-page">
      {showCli ? <UsageCard rows={cliRows} channel="cli" linked={linked} busy={busy === 'cli'} refresh={refreshCli} /> : null}
      {showWeb ? <UsageCard rows={webRows} channel="web" linked={linked} busy={busy === 'web'} refresh={refreshWeb} /> : null}
    </div>
  )
}

function AccountCard({ account, accounts, busy, confirmLogout, setConfirmLogout, onLogin, onLogout, onManage, onAccess }) {
  const [remove, setRemove] = useState(null)
  return (
    <section className="dbw-card dbw-accounts"><div className="dbw-account-card">
      <div className="dbw-account-main">
        <div className="dbw-account-text">
          <div className="dbw-account-name-row">
            <span className="dbw-account-name">{account.name}</span>
            <span className={`dbw-badge dbw-badge--${account.enabled === false ? 'muted' : 'success'}`}>{account.enabled === false ? '当前 · 已停用' : '当前账号'}</span>
          </div>
          <div className="dbw-account-meta">UID {account.maskedUid} · 登录于 {fmtSaved(account.savedAt)}</div>
        </div>
      </div>
      <div className="dbw-account-actions">
        <Switch checked={account.enabled !== false} label={`启用 ${account.name}`} disabled={busy.account || busy.logout || busy.login} onChange={enabled => onAccess('account', enabled, account.uid)} />
        {confirmLogout ? (
          <div className="dbw-confirm" role="group" aria-label="确认退出登录">
            <span>退出后需重新扫码登录</span>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--danger" onClick={onLogout} disabled={busy.logout}>
              {busy.logout ? <Spinner size={13} /> : <LogOutIcon size={14} />}{busy.logout ? '退出中…' : '确认退出'}
            </button>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={() => setConfirmLogout(false)} disabled={busy.logout}>取消</button>
          </div>
        ) : (
          <>
            <button type="button" className="dbw-btn dbw-btn--small" onClick={onLogin} disabled={busy.login}>
              {busy.login ? <Spinner size={13} /> : <PlusIcon />}{busy.login ? '正在打开…' : '添加账号'}
            </button>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={() => setConfirmLogout(true)} disabled={busy.logout}><LogOutIcon />退出登录</button>
          </>
        )}
      </div>
    </div>
    {(accounts || []).filter(a => a.uid !== account.uid).map(a => <div className="dbw-saved" key={a.uid}>
      <div><strong>{a.name}</strong><div className="dbw-card-sub">UID {a.maskedUid}</div></div>
      <div className="dbw-account-actions">
        <Switch checked={a.enabled !== false} label={`启用 ${a.name}`} disabled={busy.account || busy.logout || busy.login} onChange={enabled => onAccess('account', enabled, a.uid)} />
        <button type="button" className="dbw-btn dbw-btn--small" disabled={busy.account || busy.login || (a.enabled === false && remove !== a.uid)} onClick={() => remove === a.uid ? setRemove(null) : onManage('switch', a.uid)}>{remove === a.uid ? '取消' : a.enabled === false ? '已停用' : <><ArrowRightIcon size={13} />切换</>}</button>
        <button type="button" className="dbw-btn dbw-btn--small dbw-btn--danger" disabled={busy.account || busy.login} onClick={() => remove === a.uid ? onManage('remove', a.uid) : setRemove(a.uid)}>{remove === a.uid ? '确认移除' : <><CloseIcon size={12} />移除</>}</button>
      </div>
    </div>)}
    </section>
  )
}

function QuotaRow({ item }) {
  if (item.kind === 'checkin') {
    const text = item.checkin?.text || item.display || '每日签到'
    return (
      <div className="dbw-quota-row dbw-quota-row--checkin">
        <div className="dbw-quota-row-head">
          <div className="dbw-quota-name"><SunIcon size={15} /><span>每日签到</span></div>
          <span className="dbw-checkin-pill">{text}</span>
        </div>
        {item.checkin?.note ? <p className="dbw-quota-note">{item.checkin.note}</p> : null}
      </div>
    )
  }
  const used = typeof item.used === 'number' && Number.isFinite(item.used)
    ? Math.max(0, Math.min(100, item.used)) : null
  const reset = item.resetsAt ? `重置 ${fmtDateTime(item.resetsAt)}` : item.runsOutAt ? `到期 ${fmtDateTime(item.runsOutAt)}` : ''
  return (
    <div className="dbw-quota-row" data-aside={item.aside ? 'true' : undefined}>
      <div className="dbw-quota-row-head">
        <div className="dbw-quota-name">
          <span>{item.name || '额度'}</span>
          {item.aside ? <span className="dbw-chip dbw-chip--muted">备用额度</span> : null}
        </div>
        <span className="dbw-quota-display">{used != null ? `剩余 ${Math.round(100 - used)}%` : item.display || ''}</span>
      </div>
      {used !== null ? (
        <div className="dbw-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(100-used)} aria-label={`${item.name || '额度'}剩余比例`}>
          <span className="dbw-progress-fill" style={{ width: `${100-used}%` }} data-high={used >= 85 ? 'true' : undefined} />
        </div>
      ) : null}
      {(item.usedNote || reset || item.note || used != null) ? (
        <div className="dbw-quota-foot">
          <span>{[used != null && item.display && `已用 ${item.display}`, item.usedNote || item.note].filter(Boolean).join(' · ')}</span>
          {reset ? <span className="dbw-quota-reset"><ClockIcon size={12} /> {reset}</span> : null}
        </div>
      ) : null}
    </div>
  )
}

function QuotaCard({ quota, loading, error, onRefresh, linked }) {
  const hasData = quota && quota.ok !== false
  return (
    <section className="dbw-card dbw-quota-card">
      <div className="dbw-card-head">
        <div>
          <h3>订阅额度{linked ? ' · 与 CLI 同账号' : ''}</h3>
          <p className="dbw-card-sub">
            {hasData
              ? [quota.plan, quota.user ? `账号 ${quota.user}` : '', quota.until ? `有效至 ${fmtDateTime(quota.until)}` : ''].filter(Boolean).join(' · ') || '实时读取自豆包工作'
              : '登录网页版后可读取订阅积分、活动赠送额度与签到状态。'}
          </p>
        </div>
        <div className="dbw-card-actions">
          {hasData && quota.fetchedAt ? <span className="dbw-updated">更新于 {fmtClock(quota.fetchedAt)}</span> : null}
          <button type="button" className="dbw-btn dbw-btn--small" onClick={onRefresh} disabled={loading}>
            <RefreshIcon size={14} className={loading ? 'dbw-spin' : undefined} />{loading ? '刷新中…' : '刷新'}
          </button>
        </div>
      </div>
      {error ? (
        <div className="dbw-alert dbw-alert--error dbw-alert--compact" role="alert">
          <InfoIcon size={15} />
          <div><p>{error}</p></div>
          <button type="button" className="dbw-link-btn" onClick={onRefresh} disabled={loading}>重试</button>
        </div>
      ) : null}
      {loading && !hasData ? (
        <div className="dbw-skeleton-list" aria-label="正在读取额度">
          <div className="dbw-skeleton-row"><span className="dbw-skeleton dbw-skeleton--line" /><span className="dbw-skeleton dbw-skeleton--short" /></div>
          <div className="dbw-skeleton-row"><span className="dbw-skeleton dbw-skeleton--line" /><span className="dbw-skeleton dbw-skeleton--short" /></div>
        </div>
      ) : hasData ? (
        <>
          {quota.windows && quota.windows.length > 0 ? (
            <div className="dbw-quota-list">
              {quota.windows.map((item, index) => <QuotaRow key={`${item.kind || 'quota'}-${item.name || index}-${index}`} item={item} />)}
            </div>
          ) : (
            <div className="dbw-empty">
              <InfoIcon size={18} />
              <div><strong>暂时没有可用额度信息</strong><p>账号可能还没有订阅或活动额度。可以稍后点击刷新，或在豆包电脑版确认账号状态。</p></div>
            </div>
          )}
          {quota.warning ? <p className="dbw-card-foot-note">{quota.warning}</p> : null}
        </>
      ) : quota && quota.ok === false ? (
        <div className="dbw-empty">
          <InfoIcon size={18} />
          <div><strong>额度暂时不可用</strong><p>{quota.error || '请稍后重试。'}</p></div>
        </div>
      ) : null}
      <p className="dbw-card-foot-note">额度来自网页账号；每日签到只读展示，领取请在豆包电脑版操作。</p>
    </section>
  )
}

function QuickStartCard({ modelsMeta, models, modelsLoading, onRefreshModels, onOpenModels, channel = 'cli' }) {
  const enabled = (models ?? []).filter((model) => !model.hidden)
  const featured = enabled.slice(0, 3)
  const isCli = channel === 'cli'
  const label = isCli ? 'CLI' : '网页版'
  return (
    <section className="dbw-card dbw-quick-card">
      <div className="dbw-card-head">
        <div>
          <h3>{label}可用模型</h3>
          <p className="dbw-card-sub">{isCli ? '在对话中选择带「本机 CLI」标记的模型即可使用。' : '在对话中选择豆包工作的网页版模型即可使用。'}</p>
        </div>
        <div className="dbw-card-actions">
          <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={onRefreshModels} disabled={modelsLoading}>
            <RefreshIcon size={14} className={modelsLoading ? 'dbw-spin' : undefined} />刷新
          </button>
          <button type="button" className="dbw-btn dbw-btn--small" onClick={onOpenModels}><ModelsIcon size={14} />查看全部 <ArrowRightIcon size={13} /></button>
        </div>
      </div>
      {modelsLoading && !models ? (
        <div className="dbw-skeleton-list"><div className="dbw-skeleton-row"><span className="dbw-skeleton dbw-skeleton--line" /><span className="dbw-skeleton dbw-skeleton--short" /></div></div>
      ) : featured.length > 0 ? (
        <div className="dbw-quick-models">
          {featured.map((model) => (
            <div className="dbw-quick-model" key={model.id}>
              <div><strong>{model.name}</strong><span>上下文 {fmtContext(model.contextWindow)}</span></div>
              {model.rate ? <span className="dbw-rate" data-hot={model.rate === '0.01x' || model.rate === '免费' ? 'true' : undefined}>{model.rate}</span> : null}
            </div>
          ))}
        </div>
      ) : (
        <div className="dbw-empty dbw-empty--compact"><InfoIcon size={16} /><div><p>{
          enabled.length === 0
            ? modelsMeta?.source === 'unavailable'
              ? '实时模型目录暂不可用，请到「模型」标签页刷新重试。'
              : `${label}暂无已启用模型，请到「模型」标签页开启。`
            : `还没有启用任何 ${label} 模型，请到「模型」标签页开启。`
        }</p></div></div>
      )}
      <div className="dbw-quick-foot">
        <span>已启用 {enabled.length} 个{isCli ? ' CLI' : '网页版'}模型</span>
        {sourceLabel(modelsMeta?.source) ? <span className="dbw-chip dbw-chip--muted">{sourceLabel(modelsMeta.source)}</span> : null}
      </div>
    </section>
  )
}

function ModelListItem({ model, busy, selected, onSelect, onToggle }) {
  const acp = model.transport === 'acp'
  return (
    <div className="dbw-model-item" data-selected={selected ? 'true' : undefined} data-hidden={model.hidden ? 'true' : undefined}>
      <button type="button" className="dbw-model-pick" aria-pressed={selected} onClick={onSelect}>
        <span className="dbw-model-name-row">
          <span className="dbw-model-name">{model.name}</span>
          {model.rate ? (acp
            ? <span className="dbw-chip dbw-chip--accent">CLI</span>
            : <span className="dbw-rate" data-hot={model.rate === '0.01x' || model.rate === '免费' ? 'true' : undefined}>{model.rate}</span>) : null}
        </span>
        <span className="dbw-model-item-meta">{fmtContext(model.contextWindow)} · {acp ? '本机 CLI' : '网页版'}{model.hidden ? ' · 已禁用' : ''}</span>
      </button>
      <Switch checked={!model.hidden} disabled={Boolean(busy)} label={`启用 ${model.name}`} onChange={checked => onToggle(model, !checked)} />
    </div>
  )
}

const LIMIT_PRESETS_K = [[128, 16], [256, 32], [500, 64], [1000, 128]]

function ModelLimitsEditor({ model, saving, onCancel, onSave }) {
  const acp = model.transport === 'acp'
  const [contextK, setContextK] = useState(String(Math.max(1, Math.round((model.contextWindow || 0) / 1000))))
  const [maxTokens, setMaxTokens] = useState(model.maxTokens ? String(model.maxTokens) : '')
  const [error, setError] = useState('')
  const applyPreset = (windowK, outputK) => {
    const output = outputK * 1000
    setContextK(String(windowK))
    setMaxTokens(output == null ? '' : String(output))
    setError('')
    void onSave({ contextWindow: windowK * 1000, maxTokens: output })
  }
  const submit = (event) => {
    event.preventDefault()
    const k = Number(contextK)
    if (!Number.isInteger(k) || k < 4 || k > 4000) {
      setError('上下文窗口需为 4 到 4000 K（即 4K–4M tokens）之间的整数。')
      return
    }
    let output = null
    if (String(maxTokens).trim() !== '') {
      const n = Number(maxTokens)
      if (!Number.isInteger(n) || n < 64 || n > 1000000) {
        setError('最大输出需为 64 到 1,000,000 tokens 之间的整数；留空表示使用上游默认。')
        return
      }
      output = n
    }
    setError('')
    void onSave({ contextWindow: k * 1000, maxTokens: output })
  }
  const reset = () => {
    setError('')
    void onSave({ contextWindow: null, maxTokens: null })
  }
  return (
    <form className="dbw-limits-editor" id={`dbw-limits-${model.id}`} onSubmit={submit}>
      <div className="dbw-limits-head">
        <strong>上下文与输出</strong>
        <span>{acp ? 'CLI 不设硬上限，值为 DSH 预算与本轮提示。' : '仅调整 DSH 预算与上游 max_tokens。'}</span>
      </div>
      <div className="dbw-limits-presets" role="group" aria-label={`${model.name} 快捷设置`}>
        <span className="dbw-limit-label">快捷预设（上下文 / 输出）</span>
        {LIMIT_PRESETS_K.map(([windowK, outputK]) => (
          <button key={windowK} type="button" className="dbw-btn dbw-btn--small" disabled={saving}
            onClick={() => applyPreset(windowK, outputK)}>
            {windowK}K / {outputK}K
          </button>
        ))}
      </div>
      <div className="dbw-limits-grid">
        <label className="dbw-limit-field">
          <span className="dbw-limit-label">上下文窗口</span>
          <div className="dbw-input-affix">
            <input type="number" inputMode="numeric" min={4} max={4000} step={1} value={contextK} disabled={saving}
              onChange={(event) => setContextK(event.target.value)} aria-label={`${model.name} 上下文窗口，单位千 tokens`} />
            <em>K tokens</em>
          </div>
          <small>默认 {fmtContext(model.defaultContextWindow)}。</small>
        </label>
        <label className="dbw-limit-field">
          <span className="dbw-limit-label">最大输出（{acp ? 'CLI 软预算' : 'max_tokens'}）</span>
          <div className="dbw-input-affix">
            <input type="number" inputMode="numeric" min={64} max={1000000} step={1} value={maxTokens} placeholder="使用上游默认" disabled={saving}
              onChange={(event) => setMaxTokens(event.target.value)} aria-label={`${model.name} 最大输出 tokens`} />
            <em>tokens</em>
          </div>
          <small>留空恢复默认。</small>
        </label>
      </div>
      {error ? <p className="dbw-inline-error" role="alert">{error}</p> : null}
      <div className="dbw-limits-actions">
        <button type="submit" className="dbw-btn dbw-btn--primary dbw-btn--small" disabled={saving}>
          {saving ? <Spinner size={13} /> : <CheckIcon size={13} />}{saving ? '保存中…' : '保存设置'}
        </button>
        <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={onCancel} disabled={saving}>取消</button>
        <button type="button" className="dbw-link-btn dbw-reset-link" onClick={reset}
          disabled={saving || (!model.contextOverridden && !model.maxTokensOverridden)}>恢复上游默认</button>
      </div>
    </form>
  )
}

function ModelsTab({ status, cli, modelsMeta, models, loading, error, busyModel, onRefresh, onToggle, onSaveLimits, onTab, onBatch }) {
  const [query, setQuery] = useState('')
  const [source, setSource] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const list = models ?? []
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return list.filter(m => (source === 'all' || (m.transport === 'acp' ? 'cli' : 'web') === source) && `${m.name || ''} ${m.id || ''} ${m.acpModelId || ''}`.toLowerCase().includes(q))
  }, [list, query, source])
  useEffect(() => {
    if (!filtered.length) { if (selectedId !== null) setSelectedId(null); return }
    if (!filtered.some(model => model.id === selectedId)) {
      setSelectedId(filtered[0].id)
      setEditingId(null)
    }
  }, [filtered, selectedId])
  const selected = filtered.find(model => model.id === selectedId) ?? null
  const bulk = async enabled => { await onBatch(filtered.map(model => model.id), enabled) }
  const enabledCount = list.filter((m) => !m.hidden).length

  if (status && cli && !loading && !error && !cli.loggedIn && !status.loggedIn && list.length === 0) {
    return (
      <div className="dbw-tab-panel">
        <section className="dbw-card dbw-models-locked">
          <div className="dbw-models-locked-art"><BrandMark size={42} /></div>
          <h3>登录后自动读取你的模型目录</h3>
          <p>推荐使用官方豆包 CLI，也可以单独登录网页版。两个通道的模型按账号分别读取。</p>
          <div className="dbw-hero-actions">
            <button type="button" className="dbw-btn dbw-btn--primary" onClick={() => onTab('overview')}>
              <QrIcon size={16} /> 前往登录
            </button>
            <span className="dbw-models-locked-hint">登录成功后模型会自动出现在这里和对话的模型选择器中。</span>
          </div>
          <p className="dbw-models-locked-note"><ShieldIcon size={13} /> 模型目录只来自当前账号的豆包工作实时返回与本机 CLI，不使用写死列表。</p>
        </section>
      </div>
    )
  }

  return (
    <div className="dbw-tab-panel">
      <section className="dbw-card dbw-models-card">
        <div className="dbw-card-head dbw-card-head--models">
          <div>
            <div className="dbw-title-with-meta">
              <h3>模型</h3>
              {sourceLabel(modelsMeta?.source) ? <span className="dbw-chip dbw-chip--muted">{sourceLabel(modelsMeta.source)}</span> : null}
            </div>
            <p className="dbw-card-sub">左侧启用模型，右侧按需调整上下文与输出预算。</p>
          </div>
          <div className="dbw-card-actions">
            <span className="dbw-models-count">已启用 <strong>{enabledCount}</strong> / {list.length}</span>
            <button type="button" className="dbw-btn dbw-btn--small" onClick={onRefresh} disabled={loading}>
              <RefreshIcon size={14} className={loading ? 'dbw-spin' : undefined} />{loading ? '刷新中…' : '刷新目录'}
            </button>
          </div>
        </div>
        <div className="dbw-models-toolbar">
          <div className="dbw-search">
            <SearchIcon size={15} />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索模型名称或 ID" aria-label="搜索模型" autoComplete="off" />
            {query ? <button type="button" className="dbw-search-clear" onClick={() => setQuery('')} aria-label="清空搜索"><CloseIcon size={12} /></button> : null}
          </div>
          <div className="dbw-source-filter" role="group" aria-label="模型来源">
            {Object.entries({all:'全部', cli:'CLI', web:'网页版'}).map(([id, label]) => <button type="button" key={id} className="dbw-source-btn" aria-pressed={source === id} onClick={() => setSource(id)}>{label}</button>)}
          </div>
          {modelsMeta?.updatedAt && !loading ? <span className="dbw-updated">更新于 {fmtClock(modelsMeta.updatedAt)}</span> : null}
        </div>
        {error ? (
          <div className="dbw-alert dbw-alert--error dbw-alert--compact" role="alert">
            <InfoIcon size={15} /><div><p>{error}</p></div>
            <button type="button" className="dbw-link-btn" onClick={onRefresh} disabled={loading}>重试</button>
          </div>
        ) : null}
        {loading && list.length === 0 ? (
          <div className="dbw-skeleton-list dbw-skeleton-list--models" aria-label="正在读取模型目录">
            {[0, 1, 2, 3].map((i) => <div className="dbw-skeleton-row" key={i}><div><span className="dbw-skeleton dbw-skeleton--line" /><span className="dbw-skeleton dbw-skeleton--sub" /></div><span className="dbw-skeleton dbw-skeleton--switch" /></div>)}
          </div>
        ) : !loading && list.length === 0 && !error ? (
          <div className="dbw-empty"><InfoIcon size={18} /><div>
            <strong>{modelsMeta?.source === 'unavailable' ? '实时模型目录暂不可用' : '账号暂未返回可用模型'}</strong>
            <p>{modelsMeta?.warning || '点击「刷新」重新读取当前账号的模型目录。'}</p>
            <button type="button" className="dbw-btn dbw-btn--small" onClick={onRefresh} disabled={loading}>重新读取模型目录</button>
          </div></div>
        ) : filtered.length > 0 ? (
          <div className="dbw-model-workspace">
            <div className="dbw-model-side">
              <div className="dbw-model-listhead">
                <span>模型列表 <small>{filtered.length}</small></span>
                <div>
                  <button type="button" disabled={!filtered.length || !!busyModel || loading} onClick={() => { void bulk(true) }}><CheckIcon size={12} />全启用</button>
                  <button type="button" disabled={!filtered.length || !!busyModel || loading} onClick={() => { void bulk(false) }}><CloseIcon size={12} />全禁用</button>
                </div>
              </div>
              <div className="dbw-model-list">
                {filtered.map(model => (
                  <ModelListItem key={model.id} model={model} busy={!!busyModel} selected={selectedId === model.id}
                    onSelect={() => { if (selectedId !== model.id) { setSelectedId(model.id); setEditingId(null) } }} onToggle={onToggle} />
                ))}
              </div>
            </div>
            <aside className="dbw-model-detail" aria-label="模型详情">
              {selected ? (() => {
                const acp = selected.transport === 'acp'
                const levels = Array.isArray(selected.levels) ? selected.levels : []
                const custom = Boolean(selected.contextOverridden || selected.maxTokensOverridden)
                const adjusting = editingId === selected.id
                return (
                  <>
                    <div className="dbw-detail-head">
                      <div className="dbw-detail-title">
                        <h4>{selected.name}</h4>
                        <div className="dbw-detail-badges">
                          <span className={`dbw-chip ${acp ? 'dbw-chip--accent' : 'dbw-chip--muted'}`}>{acp ? '本机 CLI' : '网页版'}</span>
                          <span className="dbw-chip">{selected.hidden ? '已禁用' : '已启用'}</span>
                          {!acp && selected.rate ? <span className="dbw-rate" data-hot={selected.rate === '0.01x' || selected.rate === '免费' ? 'true' : undefined}>{selected.rate}</span> : null}
                          {custom ? <span className="dbw-chip dbw-chip--accent">已自定义</span> : null}
                        </div>
                      </div>
                      <button type="button" className="dbw-btn dbw-btn--small dbw-detail-adjust" aria-expanded={adjusting} aria-controls={`dbw-limits-${selected.id}`}
                        onClick={() => setEditingId(adjusting ? null : selected.id)}>
                        <SlidersIcon size={14} />{adjusting ? '收起参数' : '调整参数'}<CliChevron open={adjusting} />
                      </button>
                    </div>
                    <div className="dbw-detail-id">{selected.id}{selected.acpModelId ? ` · CLI：${selected.acpModelId}` : ''}</div>
                    <div className="dbw-detail-stats">
                      <div><span>上下文窗口</span><strong>{fmtContext(selected.contextWindow)}</strong><small>默认 {fmtContext(selected.defaultContextWindow)}</small></div>
                      <div><span>{acp ? '输出预算' : '最大输出'}</span><strong>{selected.maxTokens ? Number(selected.maxTokens).toLocaleString('en-US') : '上游默认'}</strong><small>{selected.maxTokens ? 'tokens' : '跟随模型默认值'}</small></div>
                    </div>
                    {(levels.length > 0 || selected.defaultEffort) ? <div className="dbw-detail-effort">
                      {selected.defaultEffort ? <span>默认档位 <strong>{EFFORT_NAMES[selected.defaultEffort] || selected.defaultEffort}</strong></span> : <span>支持档位</span>}
                      {levels.length > 0 ? <span className="dbw-level-list" aria-label="支持的推理档位">{levels.map(level => <span className="dbw-chip" key={level}>{EFFORT_NAMES[level] || level}</span>)}</span> : null}
                    </div> : null}
                    {adjusting ? (
                      <ModelLimitsEditor key={selected.id} model={selected} saving={!!busyModel} onCancel={() => setEditingId(null)}
                        onSave={async patch => { const ok = await onSaveLimits(selected.id, patch); if (ok) setEditingId(null) }} />
                    ) : <p className="dbw-detail-note">{acp ? 'CLI 不提供硬上限；自定义值用于 DSH 上下文预算与本轮输出预算提示。' : '自定义值只影响 DSH 上下文预算和发送给上游的 max_tokens，不改变账号实际模型能力。'} 点击「调整参数」展开设置。</p>}
                  </>
                )
              })() : null}
            </aside>
          </div>
        ) : list.length > 0 ? (
          <div className="dbw-empty"><SearchOffIcon size={20} /><div><strong>没有匹配「{query}」的模型</strong><p>试试搜索完整模型名或更短的关键词。</p><button type="button" className="dbw-link-btn" onClick={() => setQuery('')}>清空搜索</button></div></div>
        ) : null}
        {modelsMeta?.warning && list.length > 0 ? <p className="dbw-card-foot-note">模型目录读取提示：{modelsMeta.warning}</p> : null}
        <div className="dbw-models-footer">
          <span><SparkIcon size={14} /> 目录来自当前登录的 CLI 与网页账号。</span>
          <button type="button" className="dbw-link-btn" onClick={() => onTab('overview')}>返回开始</button>
        </div>
      </section>
    </div>
  )
}

function EventList({ events = [] }) {
  return <section className="dbw-card dbw-events-card">
    <h3>近期活动</h3>
    {!events.length ? <p className="dbw-card-sub">暂无事件。使用 CLI 模型后，这里会显示近期活动。</p> : null}
    <div className="dbw-events">{[...events].sort((a, b) => new Date(b.time) - new Date(a.time)).map((item, index) => (
      <div className="dbw-event" key={`${item.time}-${index}`}>
        <time>{fmtDateTime(item.time)}</time>
        <div><strong>{item.label || item.kind}</strong>{item.detail ? <p>{item.detail}</p> : null}{item.session ? <small>会话 {item.session}</small> : null}</div>
      </div>
    ))}</div>
  </section>
}

// One lightweight permission feed shared by shell and settings. No account data or QR on this channel.
function createPermissionFeed() {
  const listeners = new Set()
  let snapshot = { pending: [], busy: false, error: '', inline: false }
  let timer, controller
  function publish(patch) {
    snapshot = { ...snapshot, ...patch, inline: [...listeners].some(listener => listener.inline) }
    listeners.forEach(listener => listener.update(snapshot))
  }
  async function poll() {
    if (controller || snapshot.busy || document.hidden) return
    const current = new AbortController()
    controller = current
    try {
      const data = await api('/cli/pending', { signal: current.signal })
      if (current !== controller) return
      if (!data.ok) throw new Error(data.error || '获取授权请求失败')
      if (snapshot.pending.length || data.pending?.length || snapshot.error) publish({ pending: data.pending || [], error: '' })
    } catch (err) {
      if (current === controller) publish({ pending: [], error: errorText(err) })
    } finally {
      if (current === controller) controller = null
    }
  }
  return {
    subscribe(update, inline) {
      const listener = { update, inline }
      listeners.add(listener)
      publish({})
      if (listeners.size === 1) {
        timer = window.setInterval(poll, 3000)
        document.addEventListener('visibilitychange', poll)
      }
      void poll()
      return () => {
        listeners.delete(listener)
        if (!listeners.size) {
          window.clearInterval(timer)
          document.removeEventListener('visibilitychange', poll)
          controller?.abort()
          controller = null
          publish({ pending: [], error: '' })
        } else publish({})
      }
    },
    async decide(id, allow) {
      if (snapshot.busy || !snapshot.pending.some(item => item.id === id)) return
      controller?.abort()
      controller = null
      publish({ busy: true, error: '' })
      try {
        const result = await api('/cli/permission', { method: 'POST', body: { id, allow } })
        if (!result.ok) throw new Error(result.error || '授权请求已失效')
        publish({ pending: result.pending || [] })
      } catch (err) {
        publish({ error: errorText(err) })
      } finally { publish({ busy: false }) }
    },
  }
}

const permissions = createPermissionFeed()

function PermissionRequests({ floating = false }) {
  const [state, setState] = useState({ pending: [] })
  useEffect(() => permissions.subscribe(setState, !floating), [floating])
  const { pending, busy, error, inline } = state
  if (floating && (inline || !pending.length)) return null
  return <div className={floating ? 'dbw-root dbw-permission-float' : undefined}>
    <section className="dbw-card dbw-permission" aria-label="豆包 CLI 权限请求">
      <h3 role="status">CLI 原生工具审批{pending.length ? ` · ${pending.length} 项等待确认` : ''}</h3>
      {!pending.length ? <p className="dbw-card-sub">当前没有需要你确认的操作。写文件、运行命令等原生工具会遵循 DSH 当前会话的权限设置；完全访问模式下自动放行，需确认模式下才会出现在这里。</p> : null}
      {error ? <p role="alert" className="dbw-inline-error">{error}</p> : null}
      {(floating ? pending.slice(0, 1) : pending).map(item => <article key={item.id}>
        <strong>{item.title}</strong>
        <p className="dbw-card-sub">会话：{item.session}<br />目录：{item.cwd}</p>
        <pre>{item.detail || '缺少操作详情，请拒绝此请求。'}</pre>
        <div className="dbw-hero-actions">
          <button type="button" className="dbw-btn dbw-btn--small dbw-btn--danger" disabled={busy} onClick={() => permissions.decide(item.id, false)}>拒绝</button>
          <button type="button" className="dbw-btn dbw-btn--small" disabled={busy || !item.detail || !item.session || !item.cwd} onClick={() => permissions.decide(item.id, true)}>仅允许这一次</button>
          <small>未确认将超时拒绝</small>
        </div>
      </article>)}
    </section>
  </div>
}

function ToolsTab({ cli, events, run, busy }) {
  const policy = cli?.nativeToolPolicy === 'block' ? 'block' : 'allow'
  const displayMode = normalizeCliActivityDisplay(cli?.cliActivityDisplay)
  const displayOptions = [
    ['native', '原生折叠（默认）', '每个工具一行，实时显示进度；完成后自动收起。'],
    ['cards', '独立工具卡', '每个工具一张小卡片，单独展开查看。'],
    ['panel', '完整时间线', '整轮聚合详情，保留阶段耗时，适合排查。'],
    ['off', '隐藏过程块', '只隐藏插件轨迹，不影响回答和工具。'],
  ]
  const policyOptions = [
    ['allow', '允许原生工具（默认）', '只读搜索可直接执行；写操作、命令等按 DSH 当前会话权限处理，完全访问时自动放行。'],
    ['block', '仅 DSH 工具桥（严格）', '出现任何 CLI 原生工具即中止本轮，所有操作统一经 DSH 工具桥。'],
  ]
  const displayHint = displayOptions.find(([value]) => value === displayMode)?.[2]
  const policyHint = policyOptions.find(([value]) => value === policy)?.[2]
  return <>
    <PermissionRequests />
    <section className="dbw-card dbw-settings-card">
      <div className="dbw-setting-row">
        <div><h3>CLI 活动显示</h3><p>主对话过程块的排版。</p></div>
        <span className="dbw-select-field">
          <select aria-label="CLI 活动显示" value={displayMode} disabled={!cli || !!busy} onChange={event => run('activity-display', { mode: event.target.value })}>
            {displayOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <CliChevron />
        </span>
      </div>
      <p className="dbw-setting-hint">{displayHint}真实思考仍由 DSH 原生区域显示。</p>
      <div className="dbw-setting-row dbw-setting-row--divided">
        <div><h3>原生工具兼容</h3><p>CLI 自己执行工具的边界。</p></div>
        <span className="dbw-select-field">
          <select aria-label="原生工具兼容" value={policy} disabled={!cli || !!busy} onChange={event => run('native-tools', { policy: event.target.value })}>
            {policyOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <CliChevron />
        </span>
      </div>
      <p className="dbw-setting-hint">{policyHint}DSH 桥接工具始终由 DSH 权限系统执行。</p>
    </section>
    <details className="dbw-info-fold">
      <summary>工具桥与兼容说明</summary>
      <div className="dbw-info-body">
        <p>DSH 工具经反向 MCP 桥由 DSH 权限系统执行；CLI 原生工具同样读取当前会话权限。DSH 设为完全访问时两者均直接执行，不再逐项询问；其他档位只读或按需确认。过程轨迹只是只读旁路。</p>
        <p>只转发当前代理获准的工具；取消、路由不符或未获准请求会被拒绝。需确认模式下，CLI 原生工具请求会在上方展示，超时未确认自动拒绝。模型切换、档位或提示变化会自动重连并保留上下文。</p>
      </div>
    </details>
    <EventList events={events} />
  </>
}

function NoticeStack({ error, notice, onDismissError, onDismissNotice }) {
  return (
    <div className="dbw-notices" aria-live="polite">
      {error ? (
        <div className="dbw-alert dbw-alert--error" role="alert">
          <InfoIcon size={16} /><div><p>{error}</p></div>
          <button type="button" className="dbw-icon-btn" onClick={onDismissError} aria-label="关闭错误提示"><CloseIcon /></button>
        </div>
      ) : null}
      {notice ? (
        <div className="dbw-alert dbw-alert--success" role="status">
          <CheckIcon size={16} /><div><p>{notice}</p></div>
          <button type="button" className="dbw-icon-btn" onClick={onDismissNotice} aria-label="关闭提示"><CloseIcon /></button>
        </div>
      ) : null}
    </div>
  )
}

function LoadingView() {
  return (
    <div className="dbw-loading" aria-label="正在加载豆包工作">
      <section className="dbw-hero dbw-hero--loading">
        <div className="dbw-skeleton dbw-skeleton--qr" />
        <div className="dbw-hero-copy">
          <span className="dbw-skeleton dbw-skeleton--eyebrow" />
          <span className="dbw-skeleton dbw-skeleton--title" />
          <span className="dbw-skeleton dbw-skeleton--text" />
          <span className="dbw-skeleton dbw-skeleton--text dbw-skeleton--text-short" />
          <div className="dbw-skeleton-buttons"><span className="dbw-skeleton dbw-skeleton--button" /><span className="dbw-skeleton dbw-skeleton--button-short" /></div>
        </div>
      </section>
    </div>
  )
}

/**
 * Overview entry switch: CLI and Web are sibling pages, never stacked.
 * Uses the sliding two-option tab pattern; inactive/disabled channels remain
 * visible so the enabled state is obvious.
 */
function OverviewChannelTabs({ value, onChange, status, cli, loggedIn, onAccess, busy }) {
  if (!status) return null
  const items = [
    { id: 'cli', label: '豆包 CLI', Icon: TerminalIcon, enabled: status.channels?.cli !== false, state: status.channels?.cli === false ? '已停用' : cli?.loggedIn ? '已登录' : '未登录', ok: Boolean(cli?.loggedIn) },
    { id: 'web', label: '网页版', Icon: BrowserIcon, enabled: status.channels?.web !== false, state: status.channels?.web === false ? '已停用' : loggedIn ? '已连接' : '未登录', ok: Boolean(loggedIn) },
  ]
  const enabledItems = items.filter(item => item.enabled)
  const selected = enabledItems.some(item => item.id === value) ? value : (enabledItems[0]?.id ?? value)
  const activeIndex = items.findIndex(item => item.id === selected)
  const move = (event, index) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    let nextIndex = index
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + items.length) % items.length
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % items.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = items.length - 1
    for (let step = 0; step < items.length && !items[nextIndex].enabled; step += 1) {
      nextIndex = event.key === 'ArrowLeft' ? (nextIndex - 1 + items.length) % items.length : (nextIndex + 1) % items.length
    }
    if (!items[nextIndex].enabled) return
    onChange(items[nextIndex].id)
    const root = event.currentTarget.parentElement
    queueMicrotask(() => root?.querySelector(`[data-entry="${items[nextIndex].id}"]`)?.focus())
  }
  return (
    <div className="dbw-entry-bar" role="tablist" aria-label="接入入口与开关" data-selected={selected} style={{ '--dbw-entry-index': String(Math.max(0, activeIndex)) }}>
      <span className="dbw-entry-indicator" aria-hidden="true" />
      {items.map((item, index) => {
        const active = selected === item.id
        return (
          <div className="dbw-entry-item" key={item.id} data-active={active ? 'true' : undefined}>
            <button type="button" role="tab" data-entry={item.id} aria-selected={active} aria-controls={`dbw-entry-${item.id}`}
              tabIndex={active ? 0 : -1} disabled={!item.enabled} className="dbw-entry-tab" data-state={item.ok ? 'ok' : 'idle'}
              onClick={() => { if (item.enabled) onChange(item.id) }} onKeyDown={event => move(event, index)}>
              <item.Icon size={15} />
              <span>{item.label}</span>
              <span className="dbw-entry-state"><span className="dbw-entry-dot" aria-hidden="true" />{item.state}</span>
            </button>
            <Switch checked={item.enabled} disabled={!!busy || !onAccess} label={`${item.enabled ? '关闭' : '启用'}${item.label}接入`}
              onChange={enabled => onAccess?.(item.id, enabled)} />
          </div>
        )
      })}
    </div>
  )
}

export function DoubaoWorkSection(props = {}) {
  const { embedded = false, view } = props
  const isSummary = view === 'summary'
  const [tab, setTab] = useState('overview')
  const [overviewChannel, setOverviewChannel] = useState('cli')
  const [status, setStatus] = useState(null)
  const [statusError, setStatusError] = useState('')
  const [quota, setQuota] = useState(null)
  const [quotaLoading, setQuotaLoading] = useState(false)
  const [quotaError, setQuotaError] = useState('')
  const [models, setModels] = useState(null)
  const [modelsMeta, setModelsMeta] = useState(null)
  const [modelsLoading, setModelsLoading] = useState(false)
  const [modelsError, setModelsError] = useState('')
  const [busy, setBusy] = useState({})
  const [busyModel, setBusyModel] = useState(null)
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')
  const [showCookie, setShowCookie] = useState(false)
  const [cookie, setCookie] = useState('')
  const [cookieError, setCookieError] = useState('')
  const [confirmLogout, setConfirmLogout] = useState(false)
  const [cli, setCli] = useState(null)
  const [cliBusy, setCliBusy] = useState('')
  const [cliError, setCliError] = useState('')
  const [events, setEvents] = useState([])
  const cliRequest = useRef(null)
  const lastCliLogin = useRef(null)
  const modelRequest = useRef(0)
  const mountedRef = useRef(true)
  const loadedUidRef = useRef(null)
  const quotaRequest = useRef(0)
  const prevPhaseRef = useRef('idle')
  const id = useId()
  const tabsRef = useRef(null)

  const setBusyFlag = useCallback((key, value) => {
    setBusy((prev) => ({ ...prev, [key]: value }))
  }, [])

  const refreshStatus = useCallback(async (quiet = false) => {
    try {
      const data = await api('/status')
      if (!mountedRef.current) return data
      setStatus(data)
      setStatusError('')
      return data
    } catch (error) {
      if (!mountedRef.current) return null
      if (!quiet) setStatusError(errorText(error, '加载豆包工作状态失败。'))
      return null
    }
  }, [])

  const loadQuota = useCallback(async () => {
    if (!mountedRef.current) return
    const seq = ++quotaRequest.current
    setQuotaLoading(true)
    setQuotaError('')
    try {
      const data = await api('/quota')
      if (!mountedRef.current || seq !== quotaRequest.current) return
      setQuota(data)
      if (data && data.ok === false) setQuotaError(data.error || '读取额度失败，请稍后重试。')
    } catch (error) {
      if (!mountedRef.current || seq !== quotaRequest.current) return
      setQuotaError(errorText(error, '读取额度失败，请稍后重试。'))
    } finally {
      if (mountedRef.current && seq === quotaRequest.current) setQuotaLoading(false)
    }
  }, [])

  const loadModels = useCallback(async (force = false) => {
    if (!mountedRef.current) return
    const seq = ++modelRequest.current
    setModelsLoading(true)
    setModelsError('')
    try {
      const data = await api(`/models${force ? '?refresh=1' : ''}`)
      if (!mountedRef.current || seq !== modelRequest.current) return
      if (data?.ok === false) {
        setModelsError(data.error || '读取模型目录失败，请稍后重试。')
        return
      }
      setModels(Array.isArray(data.models) ? [...data.models].sort((a, b) => Number(b.transport === 'acp') - Number(a.transport === 'acp')) : [])
      setModelsMeta({ source: data.source, updatedAt: data.updatedAt, warning: data.warning || '' })
      if (data.acp) setStatus((prev) => prev ? { ...prev, acp: data.acp } : prev)
    } catch (error) {
      if (!mountedRef.current || seq !== modelRequest.current) return
      setModelsError(errorText(error, '读取模型目录失败，请稍后重试。'))
    } finally {
      if (mountedRef.current && seq === modelRequest.current) setModelsLoading(false)
    }
  }, [])

  const runCli = useCallback(async (action = '', body) => {
    if (cliRequest.current && (!action || cliRequest.current.action)) return
    cliRequest.current?.controller.abort()
    const current = { action, controller: new AbortController() }
    cliRequest.current = current
    if (action) { setCliBusy(action); setActionError(''); setNotice('') }
    try {
      const data = await api(action ? `/cli/${action}` : '/cli', {
        method: action ? 'POST' : 'GET', body, signal: current.controller.signal,
      })
      if (cliRequest.current !== current || !mountedRef.current) return
      if (!data.ok || !data.cli) throw new Error(data.error || '读取 CLI 状态失败。')
      const next = data.cli
      const changed = lastCliLogin.current !== null && lastCliLogin.current !== next.loggedIn
      lastCliLogin.current = next.loggedIn
      setCli(next)
      setCliActivityDisplay(next.cliActivityDisplay)
      setCliError('')
      setEvents(data.diagnostics?.events ?? [])
      if (changed || action === 'refresh' || action === 'logout' || (action === 'login' && next.loggedIn)) {
        if (!next.loggedIn) setModels(prev => prev?.filter(m => m.transport !== 'acp') ?? null)
        void loadModels(false)
        if (next.loggedIn) setNotice('CLI 登录已确认，正在更新模型目录。')
        else if (action === 'logout') setNotice('已退出 CLI，网页账号不受影响。')
      }
    } catch (err) {
      if (current === cliRequest.current && mountedRef.current) {
        setCliError(errorText(err))
      }
    } finally {
      if (current === cliRequest.current) {
        cliRequest.current = null
        if (action && mountedRef.current) setCliBusy('')
      }
    }
  }, [loadModels])

  useEffect(() => {
    mountedRef.current = true
    if (isSummary) return
    let cancelled = false
    void runCli()
    ;(async () => {
      const data = await refreshStatus()
      if (cancelled) return
      if (!data?.loggedIn || !data.account?.uid) loadModels(false)
    })()
    return () => {
      cancelled = true
      mountedRef.current = false
      cliRequest.current?.controller.abort()
      cliRequest.current = null
    }
  }, [refreshStatus, loadModels, runCli, isSummary])

  useEffect(() => {
    if (isSummary) return
    const poll = () => { if (!document.hidden) void runCli() }
    const waiting = cli?.loginState === 'waiting' || cli?.loginState === 'verifying'
    if (tab === 'tools' || tab === 'diagnostics') poll()
    const timer = waiting || (cli?.loginState === 'unknown' && status?.channels?.cli !== false) || tab === 'tools' || tab === 'diagnostics'
      ? window.setInterval(poll, waiting ? 800 : 3500) : null
    document.addEventListener('visibilitychange', poll)
    return () => {
      if (timer !== null) window.clearInterval(timer)
      document.removeEventListener('visibilitychange', poll)
    }
  }, [runCli, isSummary, tab, cli?.loginState, status?.channels?.cli])

  const loginPhase = status?.login?.phase || 'idle'
  const loggedIn = Boolean(status?.loggedIn)
  const accountUid = status?.account?.uid || null
  const webActive = status?.channels?.web !== false && status?.account?.enabled !== false
  const cliActive = status?.channels?.cli !== false
  const linked = Boolean(webActive && cliActive && accountUid && accountUid === cli?.matchingWebUid)
  const cliEntryEnabled = status?.channels?.cli !== false
  const webEntryEnabled = status?.channels?.web !== false
  const shownOverviewChannel = overviewChannel === 'cli' && !cliEntryEnabled && webEntryEnabled ? 'web'
    : overviewChannel === 'web' && !webEntryEnabled && cliEntryEnabled ? 'cli' : overviewChannel
  useEffect(() => {
    if (!status) return
    const cliEnabled = status.channels?.cli !== false
    const webEnabled = status.channels?.web !== false
    if (overviewChannel === 'cli' && !cliEnabled && webEnabled) setOverviewChannel('web')
    else if (overviewChannel === 'web' && !webEnabled && cliEnabled) setOverviewChannel('cli')
  }, [status, overviewChannel])

  // 当登录结果或切换账号导致当前账号变化时，刷新额度和模型目录。
  useEffect(() => {
    if (!status) return
    if (loggedIn && accountUid) {
      if (loadedUidRef.current !== accountUid) {
        loadedUidRef.current = accountUid
        setQuota(null)
        void runCli()
        if (webActive) loadQuota()
        loadModels(false)
      }
    } else {
      if (loadedUidRef.current !== null) {
        loadedUidRef.current = null
        setQuota(null)
        setQuotaError('')
      }
    }
  }, [status, loggedIn, accountUid, loadQuota, loadModels, runCli, webActive])

  // 登录流程进行中时轮询状态；成功 / 失败后自动停止。
  useEffect(() => {
    if (!ACTIVE_PHASES.has(loginPhase)) return undefined
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void refreshStatus(true)
    }, 1200)
    return () => window.clearInterval(timer)
  }, [loginPhase, refreshStatus])

  // 登录阶段结束时的提示。
  useEffect(() => {
    const previous = prevPhaseRef.current
    prevPhaseRef.current = loginPhase
    if (ACTIVE_PHASES.has(previous) && loginPhase === 'success') {
      setActionError('')
      setNotice('登录成功，已连接到豆包工作。')
      setCookie('')
      setCookieError('')
      setShowCookie(false)
    }
    if (ACTIVE_PHASES.has(previous) && loginPhase === 'failed' && status?.login?.error) {
      setActionError(status.login.error)
    }
  }, [loginPhase, status?.login?.error])

  const openBrowserLogin = useCallback(async () => {
    setActionError('')
    setNotice('')
    setCookieError('')
    setConfirmLogout(false)
    setBusyFlag('login', true)
    try {
      const data = await api('/login/browser', { method: 'POST', body: {} })
      if (!mountedRef.current) return
      if (!data.ok) {
        setActionError(data.error || '打开豆包登录窗口失败。')
        return
      }
      setStatus((prev) => prev ? { ...prev, login: data.login } : prev)
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, '打开豆包登录窗口失败。'))
    } finally {
      if (mountedRef.current) setBusyFlag('login', false)
    }
  }, [setBusyFlag])

  const cancelBrowserLogin = useCallback(async () => {
    setActionError('')
    setBusyFlag('cancel', true)
    try {
      const data = await api('/login/cancel', { method: 'POST', body: {} })
      if (!mountedRef.current) return
      if (data.ok) setStatus((prev) => prev ? { ...prev, login: data.login } : prev)
      else setActionError(data.error || '取消登录失败。')
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, '取消登录失败。'))
    } finally {
      if (mountedRef.current) setBusyFlag('cancel', false)
    }
  }, [setBusyFlag])

  const submitCookie = useCallback(async () => {
    if (!cookie.trim()) {
      setCookieError('请先粘贴豆包网页的 Cookie。')
      return
    }
    setCookieError('')
    setActionError('')
    setNotice('')
    setBusyFlag('cookie', true)
    try {
      const data = await api('/login/cookie', { method: 'POST', body: { cookie } })
      if (!mountedRef.current) return
      if (!data.ok) {
        setCookieError(data.error || 'Cookie 校验失败，请检查后重试。')
        return
      }
      setCookie('')
      setShowCookie(false)
      setNotice('Cookie 登录成功，已连接到豆包工作。')
      const refreshed = await refreshStatus(true)
      if (refreshed?.loggedIn) {
        void runCli()
        loadModels(true)
      }
    } catch (error) {
      if (mountedRef.current) setCookieError(errorText(error, 'Cookie 登录失败。'))
    } finally {
      if (mountedRef.current) setBusyFlag('cookie', false)
    }
  }, [cookie, refreshStatus, loadQuota, loadModels, setBusyFlag])

  const importFrom = useCallback(async (kind) => {
    const busyKey = kind === 'browser' ? 'browserImport' : 'desktopImport'
    setActionError('')
    setNotice('')
    setBusyFlag(busyKey, true)
    try {
      const data = await api(kind === 'browser' ? '/import/browser' : '/import/desktop', { method: 'POST', body: {} })
      if (!mountedRef.current) return
      if (!data.ok) {
        setActionError(data.error || (kind === 'browser' ? '从本机浏览器读取登录态失败。' : '从豆包工作客户端读取登录态失败。'))
        return
      }
      setNotice(kind === 'browser' ? '已从本机浏览器读取账号并登录。' : '已从豆包工作客户端读取账号并登录。')
      setActionError('')
      const refreshed = await refreshStatus(true)
      if (refreshed?.loggedIn) {
        void runCli()
        loadModels(true)
      }
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, '读取登录态失败。'))
    } finally {
      if (mountedRef.current) setBusyFlag(busyKey, false)
    }
  }, [refreshStatus, loadQuota, loadModels, setBusyFlag])

  const manageAccount = async (action, uid) => {
    setBusyFlag('account', true)
    setActionError('')
    try {
      const data = await api(`/accounts/${action}`, { method: 'POST', body: { uid } })
      if (!mountedRef.current) return
      if (!data.ok) throw new Error(data.error || '账号操作失败')
      if (action === 'switch') {
        ++quotaRequest.current
        ++modelRequest.current
        setQuota(null)
        setModels(prev => prev?.filter(m => m.transport === 'acp') ?? null)
        setConfirmLogout(false)
      }
      await refreshStatus()
      void runCli()
      setNotice(action === 'switch' ? '已切换网页账号，正在同步额度和模型。' : '已移除所选网页账号。')
    } catch (error) { setActionError(errorText(error)) }
    finally { setBusyFlag('account', false) }
  }

  const logout = useCallback(async () => {
    setActionError('')
    setNotice('')
    setBusyFlag('logout', true)
    try {
      const data = await api('/logout', { method: 'POST', body: {} })
      if (!mountedRef.current) return
      if (!data.ok) {
        setActionError(data.error || '退出登录失败，请稍后重试。')
        return
      }
      setConfirmLogout(false)
      loadedUidRef.current = null
      setQuota(null)
      setQuotaError('')
      setNotice('已退出登录，本地账号凭据已移除。')
      await refreshStatus(true)
      loadModels(true)
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, '退出登录失败，请稍后重试。'))
    } finally {
      if (mountedRef.current) setBusyFlag('logout', false)
    }
  }, [refreshStatus, loadModels, setBusyFlag])

  const setAccess = async (channel, enabled, uid) => {
    if (busyModel || busy.account) return
    setBusyModel('access')
    setBusyFlag('account', true)
    setActionError('')
    try {
      const data = await api('/models/access', {method:'POST', body:{channel, enabled, uid}})
      if (!data.ok) throw new Error(data.error || '接入设置保存失败')
      ++modelRequest.current
      if (channel === 'web' || (channel === 'account' && uid === accountUid)) {
        ++quotaRequest.current
        setQuota(null)
        setQuotaError('')
        setQuotaLoading(false)
      }
      const next = await refreshStatus()
      if (!mountedRef.current) return
      if (enabled && channel !== 'cli' && next?.account?.enabled && next.channels?.web) void loadQuota()
      if (channel === 'cli') void runCli()
      setModels(prev => prev?.filter(m => m.transport === 'acp' ? next?.channels?.cli : next?.channels?.web && next?.account?.enabled) ?? null)
      await loadModels(false)
    } catch (err) { setActionError(errorText(err)) }
    finally { setBusyModel(null); setBusyFlag('account', false) }
  }

  const batchModels = async (ids, enabled) => {
    if (busyModel || !ids.length) return false
    setBusyModel('batch')
    setModelsError('')
    try {
      const data = await api('/models/batch', {method:'POST', body:{ids, enabled}})
      if (!data.ok) throw new Error(data.error || '批量更新失败')
      const selected = new Set(ids)
      setModels(prev => prev?.map(m => selected.has(m.id) ? {...m, hidden: !enabled} : m))
      return true
    } catch (err) { setModelsError(errorText(err)); return false }
    finally { setBusyModel(null) }
  }

  const toggleModel = useCallback(async (model, hidden) => {
    if (busyModel) return
    setModelsError('')
    setBusyModel(model.id)
    setModels((prev) => (prev ?? []).map((m) => m.id === model.id ? { ...m, hidden } : m))
    try {
      const data = await api('/models/visibility', { method: 'POST', body: { id: model.id, hidden } })
      if (!mountedRef.current) return
      if (!data.ok) {
        setModels((prev) => (prev ?? []).map((m) => m.id === model.id ? { ...m, hidden: !hidden } : m))
        setModelsError(data.error || '更新模型显示状态失败。')
        return
      }
      setStatus((prev) => {
        if (!prev?.models) return prev
        const nextEnabled = (models ?? []).filter((m) => (m.id === model.id ? !hidden : !m.hidden)).length
        return { ...prev, models: { ...prev.models, enabledCount: nextEnabled } }
      })
    } catch (error) {
      if (!mountedRef.current) return
      setModels((prev) => (prev ?? []).map((m) => m.id === model.id ? { ...m, hidden: !hidden } : m))
      setModelsError(errorText(error, '更新模型显示状态失败。'))
    } finally {
      if (mountedRef.current) setBusyModel(null)
    }
  }, [busyModel, models])

  const saveModelLimits = useCallback(async (id, patch) => {
    if (busyModel) return false
    setBusyModel(id)
    setModelsError('')
    setActionError('')
    try {
      const data = await api('/models/limits', {
        method: 'POST',
        body: { id, contextWindow: patch.contextWindow ?? null, maxTokens: patch.maxTokens ?? null },
      })
      if (!mountedRef.current) return false
      if (!data.ok) {
        setModelsError(data.error || '保存上下文长度失败。')
        return false
      }
      if (data.model) {
        setModels((prev) => (prev ?? []).map((model) => model.id === id ? data.model : model))
      }
      setNotice('已更新模型的最大长度设置，DSH 会立即按新设置计算上下文预算。')
      return true
    } catch (error) {
      if (mountedRef.current) setModelsError(errorText(error, '保存上下文长度失败。'))
      return false
    } finally {
      if (mountedRef.current) setBusyModel(null)
    }
  }, [busyModel])

  const selectTab = useCallback((next) => setTab(next), [])
  const onTabKeyDown = useCallback((event, index) => {
    let next = -1
    if (event.key === 'ArrowRight') next = (index + 1) % TAB_KEYS.length
    else if (event.key === 'ArrowLeft') next = (index + TAB_KEYS.length - 1) % TAB_KEYS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = TAB_KEYS.length - 1
    if (next < 0) return
    event.preventDefault()
    selectTab(TAB_KEYS[next])
    const target = tabsRef.current?.querySelector(`#${CSS.escape(`${id}-${TAB_KEYS[next]}-tab`)}`)
    target?.focus()
  }, [id, selectTab])

  const loginActive = ACTIVE_PHASES.has(loginPhase)
  if (isSummary) {
    return (
      <div className="dbw-root dbw-summary">
        <BrandMark size={20} />
        <span>扫码登录官方豆包 CLI，管理模型、工具权限与独立网页账号。</span>
      </div>
    )
  }

  return (
    <section className={`dbw-root${embedded ? ' dbw-root--embedded' : ''}`} data-embedded={embedded ? 'true' : undefined} aria-label="豆包工作设置">
      <header className={`dbw-header${embedded ? ' dbw-header--embedded' : ''}`}>
        {embedded ? null : (
          <div className="dbw-brand">
            <div className="dbw-logo"><BrandMark size={36} /></div>
            <div className="dbw-brand-text">
              <h2>豆包工作</h2>
        <p>在 DeepSeek Harness 中直接使用豆包订阅模型，可选择本机 CLI 或独立网页账号接入。</p>
            </div>
          </div>
        )}
        <StatusChip status={status} cli={cli} />
      </header>

      <div className="dbw-tabs" role="tablist" aria-label="豆包工作设置" ref={tabsRef}>
        {TAB_KEYS.map((key, index) => (
          <button key={key} type="button" role="tab" id={`${id}-${key}-tab`} aria-controls={`${id}-${key}`}
            aria-selected={tab === key} tabIndex={tab === key ? 0 : -1} className="dbw-tab"
            onClick={() => selectTab(key)} onKeyDown={(event) => onTabKeyDown(event, index)}>
            {TAB_LABELS[key]}
            {key === 'models' && models && models.length > 0 ? <span className="dbw-tab-count">{models.filter((m) => !m.hidden).length}</span> : null}
          </button>
        ))}
      </div>

      <NoticeStack error={actionError} notice={notice} onDismissError={() => setActionError('')} onDismissNotice={() => setNotice('')} />

      <div role="tabpanel" id={`${id}-overview`} aria-labelledby={`${id}-overview-tab`} hidden={tab !== 'overview'}>
        {statusError && !status ? (
          <div className="dbw-card dbw-fatal" role="alert">
            <InfoIcon size={20} />
            <div><h3>无法加载豆包工作状态</h3><p>{statusError}</p></div>
            <button type="button" className="dbw-btn dbw-btn--primary" onClick={() => { setStatusError(''); void refreshStatus() }}>重试</button>
          </div>
        ) : !status ? (
          <LoadingView />
        ) : (
          <>
            <OverviewChannelTabs value={shownOverviewChannel} onChange={setOverviewChannel} status={status} cli={cli} loggedIn={loggedIn}
              onAccess={setAccess} busy={!!(busyModel || busy.account || busy.login || busy.logout || cliBusy)} />
            {!cliEntryEnabled && !webEntryEnabled ? (
              <div className="dbw-entry-page" key="none">
                <section className="dbw-card dbw-entry-disabled"><InfoIcon size={18} /><div><strong>两个接入入口都已停用</strong><p>打开上方「接入通道」中的开关即可恢复；已有登录与模型选择会保留。</p></div></section>
              </div>
            ) : shownOverviewChannel === 'cli' ? (
              <div key="cli" id="dbw-entry-cli" className="dbw-entry-page" role="tabpanel" aria-label="豆包 CLI 入口">
                <CliCard cli={cli} error={cliError} busy={cliBusy} run={runCli} />
                {cli?.loggedIn ? <QuickStartCard channel="cli" models={models ? models.filter(m => m.transport === 'acp') : null} modelsMeta={modelsMeta} modelsLoading={modelsLoading}
                  onRefreshModels={() => loadModels(true)} onOpenModels={() => selectTab('models')} /> : null}
              </div>
            ) : (
              <div key="web" id="dbw-entry-web" className="dbw-entry-page" role="tabpanel" aria-label="网页版入口">
                {loginActive ? (
                  <LoginWaiting login={status.login} busy={busy} onCancel={cancelBrowserLogin} />
                ) : loggedIn && status.account ? (
                  <>
                    <AccountCard account={status.account} accounts={status.accounts} onAccess={setAccess} onManage={manageAccount} busy={busy} confirmLogout={confirmLogout}
                      setConfirmLogout={setConfirmLogout} onLogin={openBrowserLogin} onLogout={logout} />
                    <p className="dbw-security-line"><ShieldIcon size={13} /> 凭据仅保存在本机主进程的加密保管库中，界面不会接触 Cookie。</p>
                    {webActive ? <QuotaCard linked={linked} quota={quota} loading={quotaLoading} error={quotaError} onRefresh={loadQuota} /> : null}
                    {webActive ? <QuickStartCard channel="web" models={models ? models.filter(m => m.transport !== 'acp') : null} modelsMeta={modelsMeta} modelsLoading={modelsLoading}
                      onRefreshModels={() => loadModels(true)} onOpenModels={() => selectTab('models')} /> : null}
                  </>
                ) : (
                  <Onboarding login={status.login || { phase: 'idle' }} busy={busy} showCookie={showCookie}
                    setShowCookie={setShowCookie} cookie={cookie} setCookie={setCookie} cookieError={cookieError}
                    onSubmitCookie={submitCookie} onLogin={openBrowserLogin} onCancel={cancelBrowserLogin}
                    onImportBrowser={() => importFrom('browser')} onImportDesktop={() => importFrom('desktop')} />
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div role="tabpanel" id={`${id}-models`} aria-labelledby={`${id}-models-tab`} hidden={tab !== 'models'}>
        {!webActive && !cliActive ? <section className="dbw-card">当前没有启用的接入通道。打开上方开关即可恢复，原有模型选择已保留。</section> : tab === 'models' ? (
          <ModelsTab key={`${accountUid}:${webActive}:${cliActive}`} onBatch={batchModels} status={status} cli={cli} modelsMeta={modelsMeta} models={models} loading={modelsLoading}
            error={modelsError} busyModel={busyModel} onRefresh={() => loadModels(true)} onToggle={toggleModel}
            onSaveLimits={saveModelLimits} onTab={selectTab} />
        ) : null}
      </div>

      <div role="tabpanel" id={`${id}-usage`} aria-labelledby={`${id}-usage-tab`} hidden={tab !== 'usage'}>
        {tab === 'usage' ? <UsageTab cli={cli} loggedIn={loggedIn} linked={linked} busy={cliBusy}
          refreshCli={() => { void runCli() }} refreshWeb={() => { void runCli(); if (loggedIn && webActive) void loadQuota() }} /> : null}
      </div>

      <div role="tabpanel" id={`${id}-tools`} aria-labelledby={`${id}-tools-tab`} hidden={tab !== 'tools'}>
        {tab === 'tools' ? <ToolsTab cli={cli} events={events} run={runCli} busy={cliBusy} /> : null}
      </div>
      <div role="tabpanel" id={`${id}-diagnostics`} aria-labelledby={`${id}-diagnostics-tab`} hidden={tab !== 'diagnostics'}>
        {tab === 'diagnostics' ? <>
          <section className="dbw-card dbw-settings-card dbw-diag-card">
            <div className="dbw-card-head">
            <div><h3>运行状态</h3><p className="dbw-card-sub">豆包工作 v0.1.11 · 官方 CLI 与网页版独立连接。</p></div>
              <div className="dbw-card-actions">
                <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={() => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer')}>GitHub <ExternalIcon size={13} /></button>
              </div>
            </div>
            <div className="dbw-diag-grid">
              <div><span>官方 CLI</span><strong>{cli?.version || (cli?.installed ? '已安装' : '未检测')}</strong><small>{cli?.loggedIn ? '已登录' : '未确认登录'}</small></div>
              <div><span>网页版</span><strong>{loggedIn ? '已连接' : '未连接'}</strong><small>{linked ? '与 CLI 同一账号' : '独立账号'}</small></div>
              <div><span>CLI 模型</span><strong>{(models ?? []).filter(m => m.transport === 'acp' && !m.hidden).length}</strong><small>已启用</small></div>
              <div><span>网页模型</span><strong>{(models ?? []).filter(m => m.transport !== 'acp' && !m.hidden).length}</strong><small>已启用</small></div>
            </div>
            {cli?.executable ? <p className="dbw-diag-path"><span>CLI 路径</span><code>{cli.executable}</code></p> : null}
            {cli?.error || modelsError || modelsMeta?.warning ? <p className="dbw-acp-error">{cli?.error || modelsError || modelsMeta.warning}</p> : null}
            <p className="dbw-diag-foot"><ShieldIcon size={13} />CLI 凭据由官方管理，网页凭据由本机加密保存；两个通道独立退出。</p>
          </section>
          <EventList events={events} />
        </> : null}
      </div>
    </section>
  )
}

function SettingsNavIcon({ size = 16 }) {
  return <BrandMark size={size} />
}

const CLI_TOOL_KIND_LABELS = {
  read: '读取', search: '搜索', execute: '执行', edit: '编辑', delete: '删除', move: '移动', fetch: '网络', other: '工具',
}
const CLI_TOOL_STATUS_LABELS = { pending: '等待中', in_progress: '进行中', completed: '已完成', failed: '失败', cancelled: '已中断' }
const CLI_TRACE_STATUS_LABELS = { running: '进行中', completed: '已完成', failed: '失败', cancelled: '已取消' }

function formatTraceDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return ''
  if (ms < 1000) return `${Math.round(ms)} 毫秒`
  if (ms < 60_000) return `${(ms / 1000).toFixed(ms < 10_000 ? 1 : 0)} 秒`
  const minutes = Math.floor(ms / 60_000)
  const seconds = Math.floor((ms % 60_000) / 1000)
  return `${minutes} 分 ${seconds} 秒`
}

function formatTraceValue(value) {
  if (typeof value === 'string') return value
  try { return JSON.stringify(value, null, 2) ?? String(value) } catch { return String(value) }
}

function CliTraceDataBlock({ label, value }) {
  if (value === undefined) return null
  return (
    <div className="dbw-cli-trace-data">
      <div className="dbw-cli-trace-data-label">{label}</div>
      <pre className="dbw-cli-trace-pre">{formatTraceValue(value)}</pre>
    </div>
  )
}

function CliTraceTool({ tool, now, running }) {
  const clean = toolCleanDetails(tool)
  const [open, setOpen] = useState(() => tool.status === 'failed')
  useEffect(() => { if (tool.status === 'failed') setOpen(true) }, [tool.status])
  const state = tool.status === 'completed' ? 'completed'
    : tool.status === 'failed' ? 'failed'
      : tool.status === 'cancelled' ? 'cancelled'
        : tool.status === 'pending' ? 'pending' : 'in_progress'
  const active = state === 'in_progress' || state === 'pending'
  const started = Number(tool.startedAt)
  const ended = Number.isFinite(Number(tool.endedAt)) ? Number(tool.endedAt) : Number(tool.updatedAt)
  const durationMs = Number.isFinite(Number(tool.durationMs)) ? Number(tool.durationMs)
    : Number.isFinite(started) ? Math.max(0, (running && active ? now : (Number.isFinite(ended) ? ended : started)) - started) : NaN
  const history = clean.transitions
  const hasDetails = clean.input !== undefined || clean.result !== undefined || clean.error !== undefined
    || clean.locations !== undefined || clean.extra !== undefined || clean.localMeta !== undefined || history.length > 1
  return (
    <div className="dbw-cli-trace-tool" data-status={state}>
      <div className="dbw-cli-trace-tool-summary">
        <span className="dbw-cli-trace-tool-mark" aria-hidden="true">{state === 'completed' ? '✓' : state === 'failed' ? '!' : state === 'cancelled' ? '–' : state === 'pending' ? '·' : <span className="dbw-cli-trace-spinner" />}</span>
        <div className="dbw-cli-trace-tool-main">
          <div className="dbw-cli-trace-tool-line">
            <span className="dbw-cli-trace-tool-name">{tool.title || 'CLI 工具活动'}</span>
            <span className="dbw-cli-trace-tool-state">
              {CLI_TOOL_STATUS_LABELS[tool.status] || '进行中'}{clean.localMeta || tool.local?.name ? '' : ` · ${CLI_TOOL_KIND_LABELS[tool.kind] || '工具'}`}
              {Number.isFinite(durationMs) ? ` · ${formatTraceDuration(durationMs)}` : ''}
            </span>
          </div>
          {tool.summary ? <code className="dbw-cli-trace-summary">{tool.summary}</code> : null}
          {tool.local?.name ? <code className="dbw-cli-trace-local-name">{tool.local.name}</code> : null}
        </div>
        {hasDetails ? <button type="button" className="dbw-cli-trace-detail-toggle" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? '隐藏明细' : '查看明细'}</button> : null}
      </div>
      {open && hasDetails ? <div className="dbw-cli-trace-detail">
        <CliTraceDataBlock label="错误" value={clean.error} />
        <CliTraceDataBlock label="调用参数" value={clean.input} />
        <CliTraceDataBlock label="结果" value={clean.result} />
        {active && clean.result === undefined && clean.error === undefined ? <div className="dbw-cli-trace-hint">正在执行，尚未返回结果…</div> : null}
        {!active && clean.result === undefined && clean.error === undefined ? <div className="dbw-cli-trace-hint">CLI 未上报这项操作的结果正文。</div> : null}
        <CliTraceDataBlock label="文件位置" value={clean.locations} />
        <CliTraceDataBlock label="CLI 本地轨迹 · 附加元数据" value={clean.localMeta} />
        <CliTraceDataBlock label="其他上报字段" value={clean.extra} />
        {history.length > 1 ? <div className="dbw-cli-trace-history">
          <div className="dbw-cli-trace-data-label">状态变化（{history.length} 次）</div>
          {history.map((item, index) => {
            const offset = Number.isFinite(started) && Number.isFinite(Number(item.at)) ? Math.max(0, Number(item.at) - started) : undefined
            return <div key={`${item.at}-${index}`} className="dbw-cli-trace-history-row">
              <span className="dbw-cli-trace-history-time">{offset === undefined ? '—' : `+${formatTraceDuration(offset)}`}</span>
              <span className="dbw-cli-trace-history-title">{item.title || 'CLI 工具活动'}</span>
              <span className="dbw-cli-trace-history-state">{CLI_TOOL_STATUS_LABELS[item.status] || item.status || '状态未知'}</span>
            </div>
          })}
        </div> : null}
      </div> : null}
    </div>
  )
}

function CliTracePlan({ entries }) {
  if (!Array.isArray(entries) || entries.length === 0) return null
  return (
    <ul className="dbw-cli-trace-plan">
      {entries.map((entry, index) => {
        const content = typeof entry === 'string' ? entry : (entry?.content ?? entry?.title ?? formatTraceValue(entry))
        const status = typeof entry === 'object' && entry ? (entry.status ?? '') : ''
        return <li key={index}><span className="dbw-cli-trace-plan-status">{String(status)}</span><span>{String(content)}</span></li>
      })}
    </ul>
  )
}

/** Plugin-owned chat node: observation only, never an executable DSH tool card. */
function CliTracePanelNode({ node }) {
  const data = node?.data ?? {}
  const [open, setOpen] = useState(true)
  const running = data.status === 'running'
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    setNow(Date.now())
    if (!running) return undefined
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [running])
  const started = Number.isFinite(data.startedAt) ? data.startedAt : 0
  const elapsed = running
    ? Math.max(0, now - started)
    : (Number.isFinite(data.durationMs) ? data.durationMs : Math.max(0, (Number(data.endedAt) || started) - started))
  const status = ['running', 'completed', 'failed', 'cancelled'].includes(data.status) ? data.status : 'completed'
  const duration = formatTraceDuration(elapsed)
  const phases = useMemo(() => buildCliTracePhases(data, { now }), [data, now])
  return (
    <div className="dbw-cli-trace" data-status={status}>
      <button type="button" className="dbw-cli-trace-head" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span className="dbw-cli-trace-dot" aria-hidden="true" />
        <strong className="dbw-cli-trace-title">豆包 CLI 内部活动</strong>
        <span className="dbw-cli-trace-chip">仅观察 · 不经 DSH 审批</span>
        {data.model ? <span className="dbw-cli-trace-model">{data.model}</span> : null}
        <span className="dbw-cli-trace-meta">
          {CLI_TRACE_STATUS_LABELS[status] || '已完成'}{duration ? ` · ${duration}` : ''}
        </span>
        <span className="dbw-cli-trace-chevron" aria-hidden="true">{open ? '收起' : '展开'}</span>
      </button>
      {open ? <div className="dbw-cli-trace-body">
        <div className="dbw-cli-trace-phases">
          {phases.map((phase, index) => {
            if (phase.type === 'gap') return (
              <div key={index} className="dbw-cli-trace-phase dbw-cli-trace-gap">
                <span className="dbw-cli-trace-phase-mark" aria-hidden="true">…</span>
                <div className="dbw-cli-trace-phase-main">
                  <div className="dbw-cli-trace-tool-line"><strong>{phase.label}</strong><span className="dbw-cli-trace-tool-state">{formatTraceDuration(phase.durationMs)}</span></div>
                  <div className="dbw-cli-trace-hint">CLI 没有返回这段过程的思考正文，仅记录到耗时。</div>
                </div>
              </div>
            )
            if (phase.type === 'thought') return (
              <div key={index} className="dbw-cli-trace-phase dbw-cli-trace-thought">
                <span className="dbw-cli-trace-phase-mark" aria-hidden="true">✎</span>
                <div className="dbw-cli-trace-phase-main">
                  <div className="dbw-cli-trace-tool-line"><strong>CLI 返回的思考正文</strong><span className="dbw-cli-trace-tool-state">{formatTraceDuration(phase.durationMs)}</span></div>
                  <pre className="dbw-cli-trace-pre dbw-cli-trace-thought-text">{phase.text}</pre>
                </div>
              </div>
            )
            if (phase.type === 'plan') return (
              <div key={index} className="dbw-cli-trace-phase dbw-cli-trace-plan-phase">
                <span className="dbw-cli-trace-phase-mark" aria-hidden="true">☰</span>
                <div className="dbw-cli-trace-phase-main">
                  <div className="dbw-cli-trace-tool-line"><strong>CLI 计划更新</strong></div>
                  <CliTracePlan entries={phase.entries} />
                </div>
              </div>
            )
            if (phase.type === 'tool') return <div key={index} className="dbw-cli-trace-phase"><CliTraceTool tool={phase.tool} now={now} running={running} /></div>
            return (
              <div key={index} className="dbw-cli-trace-phase dbw-cli-trace-answer" data-running={phase.running ? 'true' : undefined}>
                <span className="dbw-cli-trace-phase-mark" aria-hidden="true">{phase.running ? <span className="dbw-cli-trace-spinner" /> : '✓'}</span>
                <div className="dbw-cli-trace-phase-main">
                  <div className="dbw-cli-trace-tool-line">
                    <strong>{phase.label}</strong>
                    <span className="dbw-cli-trace-tool-state">{phase.running && phase.durationMs < 1000 ? '正在开始…' : formatTraceDuration(phase.durationMs)}{phase.chars > 0 ? ` · ${phase.chars} 字` : ''}</span>
                  </div>
                  <div className="dbw-cli-trace-hint">
                    {phase.running
                      ? (data.answer?.startedAt !== undefined ? '模型正在流式生成最终回答，正文显示在下方 DSH 消息中。' : '等待 CLI 上报思考、工具或回答；未上报的内容不会伪造。')
                      : '最终回答正文由 DSH 原生消息显示，这里只记录阶段耗时。'}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <p className="dbw-cli-trace-foot">完整记录 CLI 通过 ACP 实际上报的思考正文、工具参数/结果/错误、每次状态变化与各阶段耗时。未上报的思考显示为“没有返回正文”，不会伪造；真实返回的思考也同时显示在 DSH 推理区。这是旁路观察，不是 DSH 工具调用或审批结果。</p>
      </div> : null}
    </div>
  )
}

const CLI_NATIVE_KIND_LABELS = {
  terminal: '执行命令', tools: '查找工具', search: '搜索内容', read: '读取文件',
  edit: '编辑文件', web: '网络请求', tool: '调用工具',
}

function CliToolGlyph({ kind }) {
  const shapes = {
    terminal: <><path d="M3 4.5l3 3-3 3" /><path d="M8 11h5" /></>,
    tools: <><path d="M10.3 3.2a3 3 0 0 0-3.5 4.2L3 11.2 4.8 13l3.8-3.8a3 3 0 0 0 4.2-3.5l-2 2-1.9-.4-.4-1.9z" /><path d="M3 4l1.8 1.8" /></>,
    search: <><circle cx="6.8" cy="6.8" r="3.6" /><path d="M9.5 9.5L13 13" /></>,
    read: <><path d="M4 2.5h5l3 3v8H4z" /><path d="M9 2.5v3h3" /></>,
    edit: <><path d="M3 13l.7-3 7-7 2.3 2.3-7 7z" /><path d="M9.5 4l2.3 2.3" /></>,
    web: <><circle cx="8" cy="8" r="5" /><path d="M3 8h10M8 3c1.7 1.5 1.7 8.5 0 10M8 3c-1.7 1.5-1.7 8.5 0 10" /></>,
    tool: <><circle cx="8" cy="8" r="2.2" /><path d="M8 2.5v2M8 11.5v2M2.5 8h2M11.5 8h2" /></>,
  }
  return (
    <svg className="dbw-cli-glyph" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[kind] || shapes.tool}
    </svg>
  )
}

function CliChevron({ open }) {
  return <svg className="dbw-cli-chevron-svg" data-open={open ? 'true' : undefined} viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
}

function CliRowStatusMark({ state }) {
  if (state === 'in_progress' || state === 'pending') return <span className="dbw-cli-trace-spinner" aria-hidden="true" />
  return <span className="dbw-cli-row-mark" aria-hidden="true">{state === 'completed' ? '✓' : state === 'failed' ? '!' : '–'}</span>
}

/** Compact, bounded preview; full value only renders after an explicit click. */
function CliPreviewValue({ label, value, tone }) {
  const text = formatTraceValue(value)
  const lines = text.split(/\r?\n/)
  const shortened = lines.length > 7 || text.length > 640
  const preview = shortened ? `${lines.slice(0, 7).join('\n').slice(0, 640)}${lines.length > 7 || text.length > 640 ? '…' : ''}` : text
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="dbw-cli-value" data-tone={tone}>
      <div className="dbw-cli-value-head">
        <span className="dbw-cli-value-label">{label}</span>
        {shortened ? <button type="button" className="dbw-cli-value-toggle" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? '收起预览' : `展开全部 · ${text.length.toLocaleString('en-US')} 字符`}</button> : null}
      </div>
      <pre className="dbw-cli-value-text">{expanded ? text : preview}</pre>
    </div>
  )
}

/**
 * The single native-DSH-like row used by both the default grouped view and
 * independent step cards. Default shows one line only; click opens this row.
 */
function CliToolRow({ tool, now }) {
  const state = tool.status === 'completed' || tool.status === 'failed' || tool.status === 'cancelled'
    ? tool.status : (tool.status === 'pending' ? 'pending' : 'in_progress')
  const active = state === 'in_progress' || state === 'pending'
  const clean = toolCleanDetails(tool)
  const [open, setOpen] = useState(() => state === 'failed')
  useEffect(() => { if (state === 'failed') setOpen(true) }, [state])
  const started = Number(tool.startedAt)
  const ended = Number.isFinite(Number(tool.endedAt)) ? Number(tool.endedAt) : Number(tool.updatedAt)
  const durationMs = Number.isFinite(Number(tool.durationMs)) ? Number(tool.durationMs)
    : Number.isFinite(started) ? Math.max(0, (active ? now : (Number.isFinite(ended) ? ended : started)) - started) : NaN
  const icon = toolIconKind(tool)
  const name = toolDisplayName(tool)
  const summary = toolActionSummary(tool)
  const kindLabel = CLI_NATIVE_KIND_LABELS[icon] || CLI_NATIVE_KIND_LABELS.tool
  const hasDuration = Number.isFinite(durationMs) && durationMs >= 1
  const statusText = state === 'failed' ? '失败'
    : state === 'cancelled' ? '已中断'
      : state === 'pending' ? '等待中'
        : state === 'in_progress' ? `运行中${hasDuration ? ` · ${formatTraceDuration(durationMs)}` : ''}`
          : (hasDuration ? formatTraceDuration(durationMs) : '已完成')
  const hint = active ? '正在执行，尚未返回结果…'
    : state === 'cancelled' ? '本轮已结束，未收到该工具的完成通知。'
      : state === 'failed' && clean.error === undefined && clean.result === undefined ? 'CLI 将这项工具标记为失败，但没有上报错误正文。'
        : 'CLI 未上报这项操作的结果正文。'
  return (
    <div className="dbw-cli-row-wrap" data-status={state} data-icon={icon}>
      <button type="button" className="dbw-cli-row" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span className="dbw-cli-row-icon" aria-hidden="true"><CliToolGlyph kind={icon} /></span>
        <span className="dbw-cli-row-kind">{kindLabel}</span>
        {name && name !== kindLabel ? <><span className="dbw-cli-row-dot" aria-hidden="true">·</span><span className="dbw-cli-row-name">{name}</span></> : null}
        {summary ? <><span className="dbw-cli-row-dot" aria-hidden="true">·</span><span className="dbw-cli-row-summary">{summary}</span></> : null}
        <span className="dbw-cli-row-trailing">
          <span className="dbw-cli-row-status"><CliRowStatusMark state={state} />{statusText}</span>
          <span className="dbw-cli-row-chevron"><CliChevron open={open} /></span>
        </span>
      </button>
      {open ? <div className="dbw-cli-row-detail">
        {clean.error !== undefined ? <CliPreviewValue label="错误" value={clean.error} tone="error" /> : null}
        {clean.input !== undefined ? <CliPreviewValue label="参数" value={clean.input} /> : null}
        {clean.result !== undefined ? <CliPreviewValue label="结果" value={clean.result} tone={state === 'failed' ? 'error' : undefined} /> : null}
        {clean.result === undefined && clean.error === undefined ? <div className="dbw-cli-row-hint">{hint}</div> : null}
        {clean.localMeta !== undefined ? <CliPreviewValue label="附加元数据" value={clean.localMeta} /> : null}
      </div> : null}
    </div>
  )
}

/** Default overview: flat, native-DSH-like accordion; running expanded, completed collapsed. */
function CliNativeTrace({ node }) {
  const data = node?.data ?? {}
  const tools = Array.isArray(data.tools) ? data.tools : []
  const status = ['running', 'completed', 'failed', 'cancelled'].includes(data.status) ? data.status : 'completed'
  const running = status === 'running'
  const [open, setOpen] = useState(() => running)
  const wasRunning = useRef(running)
  useEffect(() => {
    if (running) setOpen(true)
    else if (wasRunning.current) setOpen(false)
    wasRunning.current = running
  }, [running])
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    setNow(Date.now())
    if (!running) return undefined
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [running])
  const started = Number.isFinite(data.startedAt) ? data.startedAt : 0
  const elapsed = running ? Math.max(0, now - started)
    : (Number.isFinite(data.durationMs) ? data.durationMs : Math.max(0, (Number(data.endedAt) || started) - started))
  const duration = elapsed >= 1 ? formatTraceDuration(elapsed) : ''
  const title = running ? '豆包 CLI 正在处理'
    : status === 'failed' ? '豆包 CLI 处理失败'
      : status === 'cancelled' ? '豆包 CLI 已中断' : '豆包 CLI 已完成处理'
  const meta = [duration, tools.length > 0 ? `${tools.length} 项操作` : ''].filter(Boolean).join(' · ')
  return (
    <div className="dbw-cli-native" data-status={status}>
      <button type="button" className="dbw-cli-native-head" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span className="dbw-cli-native-chevron"><CliChevron open={open} /></span>
        <span className="dbw-cli-native-title">{title}</span>
        <span className="dbw-cli-native-badge">仅观察 · CLI</span>
        <span className="dbw-cli-native-meta">{meta}</span>
      </button>
      {open ? <div className="dbw-cli-native-body">
        {tools.length > 0 ? <ol className="dbw-cli-native-list">
          {tools.map(tool => <li key={tool.id}><CliToolRow tool={tool} now={now} /></li>)}
        </ol> : <div className="dbw-cli-native-empty">
          {running ? <><span className="dbw-cli-trace-spinner" aria-hidden="true" /><span>CLI 正在分析请求，等待上报内部操作…</span></> : <span>本轮 CLI 没有上报原生工具操作。</span>}
        </div>}
        <div className="dbw-cli-native-foot">CLI 内部过程由 ACP 与官方 CLI 本地轨迹旁路观察 · 不是 DSH 工具调用或审批，真实返回的思考由 DSH 原生推理区显示。</div>
      </div> : null}
    </div>
  )
}

/** Per-tool independent card for the optional "cards" display mode. */
function CliTraceStepNode({ node }) {
  const mode = useCliActivityDisplay()
  const data = node?.data ?? {}
  const tool = Array.isArray(data.tools) ? data.tools[0] : undefined
  const active = tool?.status === 'in_progress' || tool?.status === 'pending'
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    setNow(Date.now())
    if (!active || mode !== 'cards') return undefined
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [active, mode])
  if (mode !== 'cards' || !tool) return null
  const status = tool.status === 'completed' || tool.status === 'failed' || tool.status === 'cancelled' ? tool.status : 'in_progress'
  return (
    <div className="dbw-cli-step-card" data-status={status}>
      <CliToolRow tool={tool} now={now} />
    </div>
  )
}

function DoubaoCliActivityNode({ node }) {
  const mode = useCliActivityDisplay()
  if (mode === 'native') return <CliNativeTrace node={node} />
  if (mode === 'panel') return <CliTracePanelNode node={node} />
  return null
}

function cliActivityDefinition() {
  return {
    kind: CLI_TRACE_NODE_KIND,
    target: 'chat',
    match: event => {
      if (event?.type !== CLI_TRACE_RECORD || !event.data?.traceId) return null
      return { id: String(event.data.traceId), role: event.data.phase === 'begin' ? 'start' : 'update' }
    },
    start: (_context, match) => {
      const event = match?.event ?? {}
      return foldCliTrace(undefined, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 })
    },
    update: (context, match) => {
      const event = match?.event ?? {}
      const next = foldCliTrace(context.state, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 })
      return next === context.state ? context.state : next
    },
    buildViewNode: context => {
      const state = context.state
      if (!state || !state.traceId) return null
      return {
        key: context.key,
        kind: CLI_TRACE_NODE_KIND,
        id: context.id,
        target: 'chat',
        anchorSeq: state.seq,
        location: context.start?.location ?? { kind: 'unresolved' },
        visibility: 'visible',
        data: state,
      }
    },
  }
}

/**
 * A second projection over the same durable plugin records: every CLI native
 * tool is its own chat node anchored at the ACP event that first reported it.
 * New records carry an explicit stepStart flag; old v1/v2 records fall back to
 * a replay-local seen set so already stored sessions keep working.
 */
function cliToolStepDefinition() {
  const replayedStarts = new Set()
  return {
    kind: CLI_TOOL_STEP_NODE_KIND,
    target: 'chat',
    match: event => {
      const data = event?.data
      if (event?.type !== CLI_TRACE_RECORD || data?.phase !== 'tool' || !data.tool?.id || !data.traceId) return null
      const id = `${data.traceId}:tool:${data.tool.id}`
      let role
      if (data.stepStart === true) role = 'start'
      else if (data.stepStart === false) role = 'update'
      else if (replayedStarts.has(id)) role = 'update'
      else { replayedStarts.add(id); role = 'start' }
      return { id, role }
    },
    start: (_context, match) => {
      const event = match?.event ?? {}
      return foldCliToolStep(undefined, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 })
    },
    update: (context, match) => {
      const event = match?.event ?? {}
      const next = foldCliToolStep(context.state, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 })
      return next === context.state ? context.state : next
    },
    buildViewNode: context => {
      const state = context.state
      if (!state?.traceId || !state.tools?.length) return null
      return {
        key: context.key,
        kind: CLI_TOOL_STEP_NODE_KIND,
        id: context.id,
        target: 'chat',
        anchorSeq: state.seq,
        location: context.start?.location ?? { kind: 'unresolved' },
        visibility: 'visible',
        data: state,
      }
    },
  }
}

export const inject = ['slots']

export function apply(ctx) {
  ctx.effect(() => {
    if (typeof document === 'undefined') return undefined
    const style = document.createElement('style')
    style.dataset.plugin = NS
    style.textContent = cssText
    document.head.appendChild(style)
    return () => { style.remove() }
  }, `${NS}: styles`)

  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: `${NS}.cli-permissions`, order: 22,
  }, () => <PermissionRequests floating />))

  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'doubao-work',
    order: 16,
    label: () => '豆包工作',
  }, DoubaoWorkSection))

  ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
    name: 'settings.section.icon',
    id: 'doubao-work',
  }, SettingsNavIcon))

  ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
    name: 'plugins.bundle.config',
    key: 'dsh-doubao-work',
    inject: () => ({ embedded: true }),
  }, DoubaoWorkSection))

  // Public conversation extension points (same mechanism as dsh-agy-link):
  // a plugin record projects to our own non-executable, read-only timeline card.
  const uiConversationOf = scope => {
    try { return scope?.uiConversation ?? scope?.get?.('uiConversation') ?? undefined } catch { return undefined }
  }
  ctx.inject(['uiConversation'], (scope) => {
    try {
      scope.effect(() => {
        const uiConversation = uiConversationOf(scope)
        if (typeof uiConversation?.events?.register !== 'function') return undefined
        const disposers = []
        for (const [name, definition] of [['overview', cliActivityDefinition()], ['tool steps', cliToolStepDefinition()]]) {
          try { disposers.push(uiConversation.events.register(definition)) } catch (error) {
            console.warn(`[dsh-doubao-work] CLI activity ${name} definition unavailable:`, error)
          }
        }
        return () => { for (const dispose of disposers.reverse()) { try { dispose?.() } catch { /* teardown */ } } }
      }, `${NS}: CLI activity definition`)
    } catch (error) {
      console.warn('[dsh-doubao-work] CLI activity definition registration failed:', error)
    }
  })
  try {
    const registerNode = () => ctx.slots.register({
      name: 'conversation.chat.node',
      key: CLI_TRACE_NODE_KIND,
    }, DoubaoCliActivityNode)
    const injected = ctx.slots.inject('conversation.chat.node', registerNode)
    if (typeof injected === 'function') ctx.effect(() => injected, `${NS}: CLI activity chat node`)
    const registerStepNode = () => ctx.slots.register({
      name: 'conversation.chat.node',
      key: CLI_TOOL_STEP_NODE_KIND,
    }, CliTraceStepNode)
    const injectedSteps = ctx.slots.inject('conversation.chat.node', registerStepNode)
    if (typeof injectedSteps === 'function') ctx.effect(() => injectedSteps, `${NS}: CLI tool step chat node`)
  } catch (error) {
    console.warn('[dsh-doubao-work] conversation chat slot unavailable:', error)
  }
}
