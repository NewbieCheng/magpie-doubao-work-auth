/**
 * 上游出站 fetch 钩子。
 *
 * DSH 要求所有模型提供方的 HTTP 请求携带应用归因头。普通会话请求走
 * DesktopSession 的 fetcher；图片上传等辅助请求也统一从这里出去，避免漏掉。
 */
let upstreamFetchImpl = (...args) => fetch(...args)

export function setUpstreamFetch(fetcher) {
  upstreamFetchImpl = fetcher
}

export function upstreamFetch(...args) {
  return upstreamFetchImpl(...args)
}
