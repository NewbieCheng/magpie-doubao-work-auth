/**
 * 插件的数据目录。
 *
 * contexts/ 和 diagnostics/ 都挂在它下面，所以必须只有一处定义——
 * 之前 lib/context.mjs 和 lib/diag.mjs 各写了一份一模一样的 cacheRoot()，
 * 改一处忘另一处就会让两类文件散到不同目录里。
 */
import { homedir } from 'node:os'
import { join } from 'node:path'

/**
 * DSH 插件数据根目录。优先使用显式覆盖，其次 DSH_HOME，最后回落到 ~/.dsh。
 * 和上游 magpie 的目录分开，避免两个宿主互相覆盖账号。
 */
export function dataRoot() {
  if (process.env.DSH_DOUBAO_DATA_DIR) return process.env.DSH_DOUBAO_DATA_DIR
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(dshHome, 'doubao-work')
}

/** 缓存、上下文与临时会话清理记录。 */
export function cacheRoot() {
  if (process.env.DOUBAO_WORK_CACHE) return process.env.DOUBAO_WORK_CACHE
  return join(dataRoot(), 'cache')
}

/** 加密凭据保管库。 */
export function vaultRoot() {
  if (process.env.DOUBAO_WORK_VAULT) return process.env.DOUBAO_WORK_VAULT
  return join(dataRoot(), 'vault')
}

/** 非敏感插件本地设置（模型可见性等）。 */
export function settingsFile() {
  return join(dataRoot(), 'settings.json')
}
