import React, { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import cssText from './client.css'

const NS = 'dsh-doubao-work'
const API = '/api/dsh-doubao-work'
const GITHUB_URL = 'https://github.com/miaocell/magpie-doubao-work-auth'
const ACTIVE_PHASES = new Set(['starting', 'waiting', 'verifying', 'saving'])
const EFFORT_NAMES = { low: '低', medium: '中', high: '高', xhigh: '超高', max: '最高', auto: '自动' }
const TAB_KEYS = ['overview', 'models', 'about']
const TAB_LABELS = { overview: '概览', models: '模型', about: '关于' }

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

async function api(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`${API}${path}`, {
      method,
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

function BrandMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="豆包工作" className="dbw-brand-mark">
      <rect width="64" height="64" rx="15" fill="#2f6bff" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.5" />
      <path d="M18 18.5h26c3.9 0 7 3.1 7 7v14c0 3.9-3.1 7-7 7H30l-11 8V46.1c-2.9-.8-5-3.5-5-6.6V25.5c0-3.9 1.9-7 4-7Z" fill="#fff" fillOpacity="0.96" />
      <circle cx="25" cy="31" r="2.7" fill="#2f6bff" />
      <circle cx="38" cy="31" r="2.7" fill="#2f6bff" />
      <path d="M27 38.5c2.2 2.3 10 2.3 12.2 0" fill="none" stroke="#2f6bff" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M48.5 10.2c.7 3.5 2 4.8 5.5 5.5-3.5.7-4.8 2-5.5 5.5-.7-3.5-2-4.8-5.5-5.5 3.5-.7 4.8-2 5.5-5.5Z" fill="#dce8ff" />
    </svg>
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

function StatusChip({ status }) {
  const phase = status?.login?.phase
  let label = '未登录'
  let state = 'idle'
  if (!status) label = '连接中…'
  else if (ACTIVE_PHASES.has(phase)) {
    state = 'wait'
    label = phase === 'starting' ? '正在打开登录窗口…' : phase === 'waiting' ? '等待扫码登录…' : '正在验证登录…'
  } else if (status.loggedIn) {
    state = 'ok'
    label = '已连接'
  } else if ((status.acp?.count ?? 0) > 0) {
    state = 'ok'
    label = '本机 CLI 可用'
  }
  return (
    <span className="dbw-status-chip" data-state={state}>
      <span className="dbw-status-dot" />
      <span>{label}</span>
    </span>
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

function AcpStatusCard({ acp, loading, onRefresh }) {
  const installed = Boolean(acp?.installed)
  const count = acp?.count ?? 0
  const ready = installed && count > 0
  const loginRequired = Boolean(acp?.loginRequired)
  let badgeText = '未安装'
  let badgeTone = 'muted'
  let title = '本机 ACP · 豆包 CLI'
  let description = ''
  if (!installed) {
    badgeTone = 'muted'
    description = '尚未检测到官方豆包 CLI。安装并登录后，模型目录会多出十几个带 · ACP 后缀的本机模型，可以读写你项目里的文件。'
  } else if (ready) {
    badgeText = `已启用 ${count} 个本地模型`
    badgeTone = 'success'
    description = `本机豆包 CLI 已就绪：选择带 · ACP 后缀（ID 以 acp- 开头）的模型时，由 CLI 在本机执行读写文件、运行命令等工具；网页模型仍然在云端沙箱里，两者自动分流。`
  } else if (acp?.error) {
    badgeText = loginRequired ? '等待 CLI 登录' : '暂不可用'
    badgeTone = loginRequired ? 'warn' : 'danger'
    description = loginRequired
      ? '豆包 CLI 已安装，但还没有登录。在终端运行 doubao login 扫码登录，然后点「刷新模型目录」；ACP 模型使用 CLI 自己的账号额度，与网页登录互相独立。'
      : '豆包 CLI 已安装，但探测模型清单失败。确认 CLI 已登录后点击「刷新模型目录」重试。'
  } else {
    badgeText = '已安装 · 待检测'
    badgeTone = 'muted'
    description = '已检测到豆包 CLI。点击「刷新模型目录」探测它的登录状态与可用模型。'
  }
  return (
    <section className="dbw-card dbw-acp-card" data-state={ready ? 'ready' : installed ? 'installed' : 'missing'}>
      <div className="dbw-acp-head">
        <div className="dbw-acp-icon" aria-hidden="true"><TerminalIcon size={18} /></div>
        <div className="dbw-acp-title">
          <div className="dbw-acp-title-row">
            <h3>{title}</h3>
            <span className={`dbw-badge dbw-badge--${badgeTone}`}>{badgeText}</span>
          </div>
          <p>{description}</p>
        </div>
        <button type="button" className="dbw-btn dbw-btn--small" onClick={onRefresh} disabled={loading}>
          <RefreshIcon size={14} className={loading ? 'dbw-spin' : undefined} />{loading ? '刷新中…' : '刷新模型目录'}
        </button>
      </div>
      {acp?.error && installed && !ready && !loginRequired ? <p className="dbw-acp-error">CLI 探测信息：{acp.error}</p> : null}
      {installed && !ready ? (
        <div className="dbw-acp-commands">
          <code>doubao login</code>
          <span>在终端运行后扫码登录；完成后回到这里点「刷新模型目录」。</span>
        </div>
      ) : null}
      {!installed && !ready ? (
        <div className="dbw-acp-commands">
          <code>npm i -g @bytedance/doubao-cli</code>
          <code>doubao login</code>
        </div>
      ) : null}
      <p className="dbw-acp-note"><ShieldIcon size={13} /> ACP 模型只支持文本输入，不支持图片与外层工具调用。CLI 的写文件 / 命令授权当前沿用上游默认自动批准，不经过 DSH 审批，请只在可信项目中使用。{installed && acp?.executable ? ` CLI 路径：${acp.executable}` : ''}</p>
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

function AccountCard({ account, busy, confirmLogout, setConfirmLogout, onLogin, onLogout }) {
  const initial = String(account.name || '豆').trim().slice(0, 1).toUpperCase()
  return (
    <section className="dbw-card dbw-account-card">
      <div className="dbw-account-main">
        <div className="dbw-avatar" aria-hidden="true">{initial}</div>
        <div className="dbw-account-text">
          <div className="dbw-account-name-row">
            <span className="dbw-account-name">{account.name}</span>
            <span className="dbw-badge dbw-badge--success"><span className="dbw-badge-dot" /> 已连接</span>
          </div>
          <div className="dbw-account-meta">UID {account.maskedUid} · 登录于 {fmtSaved(account.savedAt)}</div>
        </div>
      </div>
      <div className="dbw-account-actions">
        {confirmLogout ? (
          <div className="dbw-confirm" role="group" aria-label="确认退出登录">
            <span>退出后需重新扫码登录</span>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--danger" onClick={onLogout} disabled={busy.logout}>
              {busy.logout ? <Spinner size={13} /> : null}{busy.logout ? '退出中…' : '确认退出'}
            </button>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={() => setConfirmLogout(false)} disabled={busy.logout}>取消</button>
          </div>
        ) : (
          <>
            <button type="button" className="dbw-btn dbw-btn--small" onClick={onLogin} disabled={busy.login}>
              {busy.login ? <Spinner size={13} /> : <QrIcon size={14} />}{busy.login ? '正在打开…' : '切换账号'}
            </button>
            <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={() => setConfirmLogout(true)} disabled={busy.logout}>退出登录</button>
          </>
        )}
      </div>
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
        <span className="dbw-quota-display">{item.display || ''}</span>
      </div>
      {used !== null ? (
        <div className="dbw-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(used)} aria-label={`${item.name || '额度'}已用比例`}>
          <span className="dbw-progress-fill" style={{ width: `${used}%` }} data-high={used >= 85 ? 'true' : undefined} />
        </div>
      ) : null}
      {(item.usedNote || reset || item.note) ? (
        <div className="dbw-quota-foot">
          <span>{item.usedNote || item.note || ''}</span>
          {reset ? <span className="dbw-quota-reset"><ClockIcon size={12} /> {reset}</span> : null}
        </div>
      ) : null}
    </div>
  )
}

function QuotaCard({ quota, loading, error, onRefresh }) {
  const hasData = quota && quota.ok !== false
  return (
    <section className="dbw-card dbw-quota-card">
      <div className="dbw-card-head">
        <div>
          <h3>额度</h3>
          <p className="dbw-card-sub">
            {hasData
              ? [quota.plan, quota.user ? `账号 ${quota.user}` : '', quota.until ? `有效至 ${fmtDateTime(quota.until)}` : ''].filter(Boolean).join(' · ') || '实时读取自豆包工作'
              : '登录后可读取豆包工作订阅积分、活动赠送额度与签到状态。'}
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
      <p className="dbw-card-foot-note">每日签到状态只读展示；领取签到额度请在豆包电脑版中操作。</p>
    </section>
  )
}

function QuickStartCard({ modelsMeta, models, modelsLoading, onRefreshModels, onOpenModels }) {
  const enabled = (models ?? []).filter((model) => !model.hidden)
  const featured = enabled.slice(0, 3)
  return (
    <section className="dbw-card dbw-quick-card">
      <div className="dbw-card-head">
        <div>
          <h3>可用模型</h3>
          <p className="dbw-card-sub">在对话的模型选择器中选择「豆包工作」分组下的模型即可使用。</p>
        </div>
        <div className="dbw-card-actions">
          <button type="button" className="dbw-btn dbw-btn--small dbw-btn--ghost" onClick={onRefreshModels} disabled={modelsLoading}>
            <RefreshIcon size={14} className={modelsLoading ? 'dbw-spin' : undefined} />刷新
          </button>
          <button type="button" className="dbw-btn dbw-btn--small" onClick={onOpenModels}>查看全部 <ArrowRightIcon size={13} /></button>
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
          (models ?? []).length === 0
            ? modelsMeta?.source === 'unavailable'
              ? '实时模型目录暂不可用，请到「模型」标签页刷新重试。'
              : '账号暂未返回可用模型，请到「模型」标签页刷新。'
            : '还没有启用任何模型，请到「模型」标签页开启至少一个模型。'
        }</p></div></div>
      )}
      <div className="dbw-quick-foot">
        <span>已启用 {(models ?? []).filter((m) => !m.hidden).length} 个模型</span>
        {sourceLabel(modelsMeta?.source) ? <span className="dbw-chip dbw-chip--muted">{sourceLabel(modelsMeta.source)}</span> : null}
      </div>
    </section>
  )
}

function ModelRow({ model, busy, adjusting, onToggle, onAdjust }) {
  const levels = Array.isArray(model.levels) ? model.levels : []
  const custom = Boolean(model.contextOverridden || model.maxTokensOverridden)
  const acp = model.transport === 'acp'
  return (
    <div className="dbw-model-row" data-hidden={model.hidden ? 'true' : undefined}>
      <div className="dbw-model-info">
        <div className="dbw-model-name-row">
          <span className="dbw-model-name">{model.name}</span>
          {model.rate ? (acp
            ? <span className="dbw-chip dbw-chip--accent">本机 CLI</span>
            : <span className="dbw-rate" data-hot={model.rate === '0.01x' || model.rate === '免费' ? 'true' : undefined}>{model.rate}</span>) : null}
          {model.defaultEffort ? <span className="dbw-model-default">默认 {EFFORT_NAMES[model.defaultEffort] || model.defaultEffort}</span> : null}
        </div>
        <div className="dbw-model-id">{model.id}</div>
        <div className="dbw-model-meta">
          <span className="dbw-meta-item">上下文 {fmtContext(model.contextWindow)}</span>
          {model.maxTokens ? <span className="dbw-meta-item">最大输出 {Number(model.maxTokens).toLocaleString('en-US')} tokens</span> : null}
          {acp ? <span className="dbw-chip dbw-chip--accent">可读写本地文件</span> : null}
          {!acp && custom ? <span className="dbw-chip dbw-chip--accent">已自定义长度</span> : null}
          {!acp ? (
            <button type="button" className="dbw-limit-btn" onClick={onAdjust} aria-expanded={adjusting}
              aria-controls={`dbw-limits-${model.id}`}>{adjusting ? '收起' : '调整长度'}</button>
          ) : null}
          {levels.length > 0 ? (
            <span className="dbw-level-list" aria-label="支持的推理档位">
              {levels.map((level) => <span className="dbw-chip" key={level}>{EFFORT_NAMES[level] || level}</span>)}
            </span>
          ) : null}
        </div>
      </div>
      <div className="dbw-model-toggle">
        <span className="dbw-toggle-label">{model.hidden ? '已隐藏' : '显示'}</span>
        <Switch checked={!model.hidden} disabled={Boolean(busy)} label={`${model.name}：${model.hidden ? '在模型选择器中显示' : '在模型选择器中隐藏'}`}
          onChange={(checked) => onToggle(model, !checked)} />
      </div>
    </div>
  )
}

function ModelLimitsEditor({ model, saving, onCancel, onSave }) {
  const [contextK, setContextK] = useState(String(Math.max(1, Math.round((model.contextWindow || 0) / 1000))))
  const [maxTokens, setMaxTokens] = useState(model.maxTokens ? String(model.maxTokens) : '')
  const [error, setError] = useState('')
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
        <strong>自定义 {model.name} 的最大长度</strong>
        <span>只影响 DSH 的上下文预算与发送给上游的 max_tokens，不会改变豆包账号本身的实际能力；超过上游限制时请求仍可能被拒绝。</span>
      </div>
      <div className="dbw-limits-grid">
        <label className="dbw-limit-field">
          <span className="dbw-limit-label">上下文窗口</span>
          <div className="dbw-input-affix">
            <input type="number" inputMode="numeric" min={4} max={4000} step={1} value={contextK} disabled={saving}
              onChange={(event) => setContextK(event.target.value)} aria-label={`${model.name} 上下文窗口，单位千 tokens`} />
            <em>K tokens</em>
          </div>
          <small>上游返回默认 {fmtContext(model.defaultContextWindow)}；DSH 按此计算上下文占用与自动压缩。</small>
        </label>
        <label className="dbw-limit-field">
          <span className="dbw-limit-label">最大输出（max_tokens）</span>
          <div className="dbw-input-affix">
            <input type="number" inputMode="numeric" min={64} max={1000000} step={1} value={maxTokens} placeholder="使用上游默认" disabled={saving}
              onChange={(event) => setMaxTokens(event.target.value)} aria-label={`${model.name} 最大输出 tokens`} />
            <em>tokens</em>
          </div>
          <small>留空使用上游默认；可填如 8192、32768、65536。设置后会作为 DSH 的默认输出上限。</small>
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

function ModelsTab({ status, modelsMeta, models, loading, error, busyModel, onRefresh, onToggle, onSaveLimits, onLogin, onTab }) {
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState(null)
  const list = models ?? []
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter((m) => `${m.name || ''} ${m.id || ''}`.toLowerCase().includes(q))
  }, [list, query])
  const enabledCount = list.filter((m) => !m.hidden).length

  if (!status?.loggedIn && list.length === 0) {
    return (
      <div className="dbw-tab-panel">
        <section className="dbw-card dbw-models-locked">
          <div className="dbw-models-locked-art"><BrandMark size={42} /></div>
          <h3>登录后自动读取你的模型目录</h3>
          <p>这里不再展示写死的备用模型。登录豆包工作后，会自动从当前账号读取真正可用的网页模型、倍率、上下文长度与推理档位；登录豆包 CLI 后，还会出现可读写本地文件的 · ACP 模型。</p>
          <div className="dbw-hero-actions">
            <button type="button" className="dbw-btn dbw-btn--primary" onClick={onLogin} disabled={Boolean(busyModel)}>
              <QrIcon size={16} /> 扫码登录豆包
            </button>
            <span className="dbw-models-locked-hint">登录成功后模型会自动出现在这里和对话的模型选择器中。</span>
          </div>
          <p className="dbw-models-locked-note"><ShieldIcon size={13} /> 模型目录只来自当前账号的豆包工作实时返回与本机 CLI，不使用写死列表。</p>
        </section>
        <AcpStatusCard acp={status?.acp} loading={loading} onRefresh={onRefresh} />
      </div>
    )
  }

  return (
    <div className="dbw-tab-panel">
      {!status?.loggedIn && list.length > 0 ? (
        <div className="dbw-banner dbw-banner--info">
          <InfoIcon size={16} />
          <div><span>网页账号尚未登录，当前只显示本机豆包 CLI 的 ACP 模型。登录网页账号后还会显示云端网页模型。</span>
            <button type="button" className="dbw-link-btn" onClick={onLogin}>网页登录</button>
          </div>
        </div>
      ) : null}
      <section className="dbw-card dbw-models-card">
        <div className="dbw-card-head dbw-card-head--models">
          <div>
            <div className="dbw-title-with-meta">
              <h3>模型目录</h3>
              {sourceLabel(modelsMeta?.source) ? <span className="dbw-chip dbw-chip--muted">{sourceLabel(modelsMeta.source)}</span> : null}
            </div>
            <p className="dbw-card-sub">网页模型实时来自当前账号；带 · ACP 后缀（ID 以 acp- 开头）的模型走本机豆包 CLI，可读写项目文件并执行命令，与网页模型自动分流。目录每 5 分钟自动刷新，也可手动刷新；网页模型的「调整长度」可自定义上下文窗口与最大输出；关闭开关只会把它从 DSH 模型选择器中隐藏。</p>
          </div>
          <div className="dbw-card-actions">
            <button type="button" className="dbw-btn dbw-btn--small" onClick={onRefresh} disabled={loading}>
              <RefreshIcon size={14} className={loading ? 'dbw-spin' : undefined} />{loading ? '刷新中…' : '刷新'}
            </button>
          </div>
        </div>
        <div className="dbw-models-toolbar">
          <div className="dbw-search">
            <SearchIcon size={15} />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索模型名称或 ID" aria-label="搜索模型" autoComplete="off" />
            {query ? <button type="button" className="dbw-search-clear" onClick={() => setQuery('')} aria-label="清空搜索"><CloseIcon size={12} /></button> : null}
          </div>
          <div className="dbw-models-summary">
            <span>已启用 <strong>{enabledCount}</strong> / 共 {list.length} 个</span>
            {modelsMeta?.updatedAt && !loading ? <span className="dbw-updated">更新于 {fmtClock(modelsMeta.updatedAt)}</span> : null}
          </div>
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
          <div className="dbw-model-list">
            {filtered.map((model) => (
              <Fragment key={model.id}>
                <ModelRow model={model} busy={busyModel === model.id} adjusting={model.transport !== 'acp' && editingId === model.id}
                  onToggle={onToggle} onAdjust={() => setEditingId((prev) => prev === model.id ? null : model.id)} />
                {model.transport !== 'acp' && editingId === model.id ? (
                  <ModelLimitsEditor key={model.id} model={model} saving={busyModel === model.id}
                    onCancel={() => setEditingId(null)}
                    onSave={async (patch) => {
                      const ok = await onSaveLimits(model.id, patch)
                      if (ok) setEditingId(null)
                    }} />
                ) : null}
              </Fragment>
            ))}
          </div>
        ) : list.length > 0 ? (
          <div className="dbw-empty"><SearchOffIcon size={20} /><div><strong>没有匹配「{query}」的模型</strong><p>试试搜索完整模型名或更短的关键词。</p><button type="button" className="dbw-link-btn" onClick={() => setQuery('')}>清空搜索</button></div></div>
        ) : null}
        {modelsMeta?.warning && list.length > 0 ? <p className="dbw-card-foot-note">模型目录读取提示：{modelsMeta.warning}</p> : null}
        <div className="dbw-models-footer">
          <span><SparkIcon size={14} /> 每 5 分钟自动刷新模型目录；点击「刷新」立即重新读取网页目录并探测本机 CLI。</span>
          <button type="button" className="dbw-link-btn" onClick={() => onTab('overview')}>返回概览</button>
        </div>
      </section>
      <AcpStatusCard acp={status?.acp} loading={loading} onRefresh={onRefresh} />
    </div>
  )
}

function AboutTab() {
  const features = [
    ['订阅额度直接调用', '在 DSH 中直接使用豆包工作的积分额度，不需要 API Key，也不需要额外部署中间网关。'],
    ['实时模型目录，支持自定义长度', '登录后自动读取账号真实模型菜单与倍率，每 5 分钟自动刷新；不展示写死的备用模型。每个模型都可调节上下文窗口和最大输出长度。'],
    ['本机 ACP · 可读写本地文件', '安装并登录官方豆包 CLI 后，模型目录会多出十几个 · ACP（acp- 前缀）模型。它们走本机 CLI，能读写你项目里的文件、运行命令；网页模型与 ACP 模型按 ID 自动分流，各自使用登录账号的额度。'],
    ['图片输入与工具调用', '用户消息里附带图片时自动上传给豆包工作；支持工具调用和思考过程展示。'],
    ['实时额度与签到状态', '展示订阅额度、活动赠送额度、到期 / 重置时间以及每日签到状态（只读）。'],
  ]
  const privacy = [
    '登录 Cookie 只在 DSH 主进程里流转，Renderer 只能看到脱敏后的账号信息。',
    '凭据使用系统加密保存：Windows 使用 DPAPI，其他平台使用本地密钥 + AES-256-GCM。',
    '数据目录为 ~/.dsh/doubao-work；不会写入 localStorage，也不会经过任何第三方中转服务器。',
    '退出登录会删除当前账号的本地凭据；你也可以在豆包官网修改密码或退出其他设备。',
  ]
  return (
    <div className="dbw-tab-panel">
      <section className="dbw-card dbw-about-card">
        <div className="dbw-about-intro">
          <BrandMark size={40} />
          <div><h3>豆包工作 · Doubao Work</h3><p>用订阅额度驱动 Agent。插件基于开源项目 magpie-doubao-work-auth 的协议实现，改成 DSH 原生 Provider 与设置界面。</p></div>
        </div>
        <div className="dbw-about-grid">
          <div>
            <h4 className="dbw-about-heading">能做什么</h4>
            <ul className="dbw-feature-list">
              {features.map(([title, text]) => <li key={title}><span className="dbw-feature-check"><CheckIcon size={12} /></span><div><strong>{title}</strong><p>{text}</p></div></li>)}
            </ul>
          </div>
          <div>
            <h4 className="dbw-about-heading"><ShieldIcon size={15} /> 数据与隐私</h4>
            <ul className="dbw-privacy-list">
              {privacy.map((text) => <li key={text}>{text}</li>)}
            </ul>
          </div>
        </div>
        <div className="dbw-about-tips">
          <h4 className="dbw-about-heading"><InfoIcon size={15} /> 使用提示</h4>
          <ul>
            <li>每日签到领取仍需在豆包电脑版客户端操作；本插件只读取和展示签到状态。</li>
            <li>当前版本管理一个活动账号。在面板中切换账号会替换当前保存的账号。</li>
            <li>如遇豆包上游要求人工验证，请按提示稍后重试；插件不会自动高频重试以免延长冷却。</li>
            <li>工具结果里的图片暂不会作为原生图片输入传给豆包工作；用户消息中附带的图片正常支持。</li>
            <li>· ACP 模型走本机豆包 CLI：只支持文本输入，不支持图片与外层工具调用；文件读写/命令由 CLI 自己决定和执行，不经过 DSH 工具审批，当前沿用上游默认自动批准，请只在可信项目中使用。</li>
            <li>网页登录与豆包 CLI 登录是两套独立凭据，各用各的账号额度；网页模式运行在豆包云端沙箱，碰不到本地文件。</li>
          </ul>
        </div>
        <div className="dbw-about-project">
          <div><strong>开源项目</strong><span>magpie-doubao-work-auth · MIT License</span></div>
          <button type="button" className="dbw-btn dbw-btn--small" onClick={() => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer')}>
            GitHub <ExternalIcon size={13} />
          </button>
        </div>
      </section>
      <p className="dbw-version-line">豆包工作插件 v0.3.1 · Provider 路由 <code>doubao-work</code> · 支持网页反代与本机豆包 CLI（ACP）</p>
    </div>
  )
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

export function DoubaoWorkSection(props = {}) {
  const { embedded = false, view } = props
  const isSummary = view === 'summary'
  const [tab, setTab] = useState('overview')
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
  const mountedRef = useRef(true)
  const loadedUidRef = useRef(null)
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
    setQuotaLoading(true)
    setQuotaError('')
    try {
      const data = await api('/quota')
      if (!mountedRef.current) return
      setQuota(data)
      if (data && data.ok === false) setQuotaError(data.error || '读取额度失败，请稍后重试。')
    } catch (error) {
      if (!mountedRef.current) return
      setQuotaError(errorText(error, '读取额度失败，请稍后重试。'))
    } finally {
      if (mountedRef.current) setQuotaLoading(false)
    }
  }, [])

  const loadModels = useCallback(async (force = false) => {
    if (!mountedRef.current) return
    setModelsLoading(true)
    setModelsError('')
    try {
      const data = await api(`/models${force ? '?refresh=1' : ''}`)
      if (!mountedRef.current) return
      if (data?.ok === false) {
        setModelsError(data.error || '读取模型目录失败，请稍后重试。')
        return
      }
      setModels(Array.isArray(data.models) ? data.models : [])
      setModelsMeta({ source: data.source, updatedAt: data.updatedAt, warning: data.warning || '' })
      if (data.acp) setStatus((prev) => prev ? { ...prev, acp: data.acp } : prev)
    } catch (error) {
      if (!mountedRef.current) return
      setModelsError(errorText(error, '读取模型目录失败，请稍后重试。'))
    } finally {
      if (mountedRef.current) setModelsLoading(false)
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    let cancelled = false
    ;(async () => {
      const data = await refreshStatus()
      if (cancelled) return
      loadModels(false)
      if (data?.loggedIn) loadQuota()
    })()
    return () => {
      cancelled = true
      mountedRef.current = false
    }
  }, [refreshStatus, loadModels, loadQuota])

  const loginPhase = status?.login?.phase || 'idle'
  const loggedIn = Boolean(status?.loggedIn)
  const accountUid = status?.account?.uid || null

  // 当登录结果或切换账号导致当前账号变化时，刷新额度和模型目录。
  useEffect(() => {
    if (!status) return
    if (loggedIn && accountUid) {
      if (loadedUidRef.current !== accountUid) {
        loadedUidRef.current = accountUid
        loadQuota()
        loadModels(false)
      }
    } else {
      if (loadedUidRef.current !== null) {
        loadedUidRef.current = null
        setQuota(null)
        setQuotaError('')
      }
    }
  }, [status, loggedIn, accountUid, loadQuota, loadModels])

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
        loadedUidRef.current = refreshed.account?.uid || null
        loadQuota()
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
        loadedUidRef.current = refreshed.account?.uid || null
        loadQuota()
        loadModels(true)
      }
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, '读取登录态失败。'))
    } finally {
      if (mountedRef.current) setBusyFlag(busyKey, false)
    }
  }, [refreshStatus, loadQuota, loadModels, setBusyFlag])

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
        <span>{loggedIn ? '账号已连接。在这里管理豆包工作登录、订阅额度与模型目录。' : '在这里扫码登录豆包工作，管理订阅额度与模型目录。'}</span>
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
              <p>用豆包工作订阅额度，在 DSH 中直接调用豆包、DeepSeek、Kimi、GLM 等模型。</p>
            </div>
          </div>
        )}
        <StatusChip status={status} />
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
        ) : loginActive ? (
          <LoginWaiting login={status.login} busy={busy} onCancel={cancelBrowserLogin} />
        ) : loggedIn && status.account ? (
          <>
            <AccountCard account={status.account} busy={busy} confirmLogout={confirmLogout}
              setConfirmLogout={setConfirmLogout} onLogin={openBrowserLogin} onLogout={logout} />
            <QuotaCard quota={quota} loading={quotaLoading} error={quotaError} onRefresh={loadQuota} />
            <QuickStartCard models={models} modelsMeta={modelsMeta} modelsLoading={modelsLoading}
              onRefreshModels={() => loadModels(true)} onOpenModels={() => selectTab('models')} />
            <AcpStatusCard acp={status.acp} loading={modelsLoading} onRefresh={() => loadModels(true)} />
            <p className="dbw-security-line"><ShieldIcon size={13} /> 凭据仅保存在本机主进程的加密保管库中，界面不会接触 Cookie。</p>
          </>
        ) : (
          <>
            <Onboarding login={status.login || { phase: 'idle' }} busy={busy} showCookie={showCookie}
              setShowCookie={setShowCookie} cookie={cookie} setCookie={setCookie} cookieError={cookieError}
              onSubmitCookie={submitCookie} onLogin={openBrowserLogin} onCancel={cancelBrowserLogin}
              onImportBrowser={() => importFrom('browser')} onImportDesktop={() => importFrom('desktop')} />
            <AcpStatusCard acp={status.acp} loading={modelsLoading} onRefresh={() => loadModels(true)} />
          </>
        )}
      </div>

      <div role="tabpanel" id={`${id}-models`} aria-labelledby={`${id}-models-tab`} hidden={tab !== 'models'}>
        {tab === 'models' ? (
          <ModelsTab status={status} modelsMeta={modelsMeta} models={models} loading={modelsLoading}
            error={modelsError} busyModel={busyModel} onRefresh={() => loadModels(true)} onToggle={toggleModel}
            onSaveLimits={saveModelLimits} onLogin={() => { selectTab('overview'); openBrowserLogin() }} onTab={selectTab} />
        ) : null}
      </div>

      <div role="tabpanel" id={`${id}-about`} aria-labelledby={`${id}-about-tab`} hidden={tab !== 'about'}>
        {tab === 'about' ? <AboutTab /> : null}
      </div>
    </section>
  )
}

function SettingsNavIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5.5 5h13A3.5 3.5 0 0 1 22 8.5v7a3.5 3.5 0 0 1-3.5 3.5h-6L6 23v-4H5.5A3.5 3.5 0 0 1 2 15.5v-7A3.5 3.5 0 0 1 5.5 5Z" transform="scale(.9) translate(1 0)" />
      <circle cx="8.5" cy="11.3" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="12.8" cy="11.3" r="1.15" fill="currentColor" stroke="none" />
      <path d="M9.3 14.3c1 1 3.3 1 4.3 0" strokeWidth="1.5" />
    </svg>
  )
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
}
