# 豆包工作插件 Host ↔ Client 契约（v1）

所有接口都在 `/api/dsh-doubao-work` 下，只允许已认证 owner 访问；客户端使用 `fetch` + 同源 Cookie。
响应统一 `application/json; charset=utf-8`，`Cache-Control: no-store`。
POST 请求必须带 `Content-Type: application/json`，请求体是 JSON 对象。业务失败统一返回 HTTP 200 + `{ "ok": false, "error": "用户可读的中文错误" }`；参数/方法错误才返回 4xx。

## GET `/status`

```json
{
  "ok": true,
  "version": "0.1.11",
  "loggedIn": true,
  "account": {
    "uid": "1234567890",
    "name": "用户昵称",
    "profile": "browser-login",
    "savedAt": 1766000000000,
    "maskedUid": "12******90"
  },
  "login": {
    "phase": "idle",
    "startedAt": null,
    "error": null,
    "browserName": null
  },
  "models": {
    "count": 12,
    "enabledCount": 11,
    "source": "live",
    "updatedAt": 1766000000000
  },
  "acp": {
    "installed": true,
    "executable": "C:/Users/me/AppData/Local/doubao_cli/app/current/doubao.exe",
    "count": 13,
    "ready": true,
    "probed": true,
    "updatedAt": 1766000000000,
    "error": null,
    "loginRequired": false,
    "autoApprove": false,
    "cliActivityDisplay": "native"
  }
}
```

- `account` 未登录时为 `null`。
- `login.phase` ∈ `idle | starting | waiting | verifying | saving | success | failed | cancelled`。
  当 phase 为 `starting | waiting | verifying | saving` 时前端应轮询状态（约每 1s 一次）。
  `browserName` 可能为 `"Microsoft Edge"` 或 `"Google Chrome"`。
- `models.source` ∈ `live | unavailable | none`。`live` 表示最近一次成功读取到豆包账号返回的实时目录；未登录为 `none`（0 个模型，不展示写死的备用列表）；读取失败为 `unavailable`（0 个模型并带 warning，或保留上次成功的 live 缓存并带 warning）。
- `acp` 提供安装状态、模型数和登录状态。`autoApprove: false` 表示插件不无条件批准；工具由 DSH 执行器审批。`cli.nativeToolPolicy`（默认 `"allow"`）控制混合兼容：允许只读原生活动，需审批的原生写/执行请求仍拒绝；`"block"` 为仅桥接严格模式。`POST /cli/native-tools` 接受 `{policy:"allow"|"block"}` 并持久化。
- CLI 原生工具活动另以只读插件记录 `plugin:dsh-doubao-work/cli-activity`（v2）追加到当前实时 DSH 会话，同一 `traceId`：`phase: begin|thought|plan|tool|answer|finish`。`thought` 保留 CLI 实际通过 ACP `agent_thought_chunk` 返回的思考正文（按批缓冲，凭据脱敏）；`tool` 保留完整参数 `input`、输出 `output`、内容 `content`、位置、错误、其他上报字段、每次标题/类别/状态变化与逐工具耗时；`plan` 保留计划；`answer` 只记首个正文块时序；`finish` 记状态、总耗时与回答字数。字符串/结构有明示上限（单字符串/批 48,000 字符，结构 1,600 节点/240 键/8 层），不会静默截断；凭据字段及常见令牌模式脱敏，文件/命令/输出正文最多保留上述上限。它们不是 `tool/call`、不进入模型可见上下文；客户端自定义节点 `doubao-cli-activity` 投影为分阶段只读时间线。桥接 MCP 调用已由 DSH 工具卡表示，不重复写入。
- Host 还会只读检查官方 CLI 本地主智能体 `trajectory.jsonl` 的当轮新追加记录，用当轮提示及 DSH 工具桥标记唯一关联（排除标题辅助调用），仅在本地原生调用数与 ACP 原生工具数相等时，将真实工具名、参数和结果经同样脱敏/截断后补入对应工具的 `local` 字段。本地轨迹 schema 没有 `reasoning`/`thinking` 字段；不把最终回答或工具输出当作思考，不读入其他会话/旧 turns，不修改 CLI 文件。歧义、数量不等或读取失败时跳过。该增强是尽力而为，不属于稳定公开 API。
- CLI 文本流中的 `[Image](https://…png|jpg|webp|gif|avif…)` 规范为 Markdown 图片 `![Image](…)` 后交给 DSH；只转换 URL 路径为图片扩展（可带 `~` 变换后缀）的显式图片链接，不改写推理、工具调用、普通超链接或已存在的 `![]`。图片由浏览器从远程 HTTPS 地址加载。
- `GET /cli` 返回 `cli` 与 `diagnostics`，扫码期间可带临时二维码；`GET /cli/pending` 仅提供审批请求。`POST /cli/login|cancel|refresh|logout` 控制官方登录；`POST /cli/permission` 接受 `{id,allow:boolean}`，每个请求只消费一次。旧 `POST /cli/mode` 返回 410，不再切换提示词工具模式。
- `accounts` 列出网页账号；`POST /accounts/switch` 和 `POST /accounts/remove` 接受 `{uid}`。
- `acp`/`cli` 状态对象含 `cliActivityDisplay ∈ native | cards | panel | off`，默认 `native`（原生 DSH 风格逐工具折叠过程）。`POST /cli/activity-display` 接受 `{mode}`，校验后持久化到插件设置并返回最新 `snapshot`；客户端收到响应立即更新所有已挂载活动节点。`native` 只显示原生风格过程块；`cards` 隐藏整轮聚合块、每个工具独立节点（kind `doubao-cli-tool-step`）单独显示；`panel` 显示完整聚合详情；`off` 隐藏全部插件活动节点。该偏好不改变工具权限、模型行为或历史记录。

## POST `/login/browser`

请求 `{}`。打开一个独立的豆包登录浏览器窗口（真实豆包登录页，可扫码/手机号/验证码登录），Host 在后台等待登录 Cookie；成功后自动校验、加密保存，并关闭登录窗口。

```json
{ "ok": true, "login": { "phase": "waiting", "startedAt": 1766000000000, "error": null, "browserName": "Microsoft Edge" } }
```

若已经在等待，会幂等返回当前登录状态；若已经登录，再调用表示「切换账号 / 重新登录」，新账号登录成功后成为当前账号。

## POST `/login/cancel`

请求 `{}`。取消正在进行的登录并关闭登录窗口：

```json
{ "ok": true, "login": { "phase": "cancelled", "startedAt": 1766000000000, "error": null, "browserName": "Microsoft Edge" } }
```

## POST `/login/cookie`

请求 `{ "cookie": "sessionid=...; ..." }`（也支持只传 Cookie 头里的 `name=value; ...` 片段）。
Host 校验凭据后保存账号。成功：

```json
{ "ok": true, "account": { "uid": "...", "name": "...", "profile": "cookie-import", "savedAt": 1766000000000, "maskedUid": "12******90" } }
```

失败：`{ "ok": false, "error": "读到的 Cookie 校验失败：..." }`。

## POST `/import/browser`

请求 `{}`。从本机已经开启调试端口的 Chrome/Edge 读取豆包 Cookie 并校验保存。返回同 `/login/cookie`。
若没有可用端口或未登录，`{ "ok": false, "error": "..." }`。

## POST `/import/desktop`

请求 `{ "userDataDir": "", "profile": "auto" }`（均可选）。从本机豆包工作客户端读取登录态。返回同 `/login/cookie`。

## POST `/logout`

请求 `{}`。移除当前网页账号，若仍有已保存账号则切到下一个。返回 `{ok:true,account,accounts}`。

## GET `/quota`

实时读取豆包工作积分额度（Host 每次调用上游）。成功：

```json
{
  "ok": true,
  "fetchedAt": 1766000000000,
  "account": { "uid": "...", "name": "...", "maskedUid": "..." },
  "plan": "豆包工作 · 订阅版",
  "user": "用户昵称",
  "until": "2027-01-01T00:00:00.000Z",
  "windows": [
    {
      "name": "订阅额度",
      "used": 0,
      "amount": 0,
      "limit": 500,
      "unit": "积分",
      "display": "0 / 500 积分",
      "usedNote": "不足 1%",
      "resetsAt": "2026-12-19T00:00:00.000Z",
      "runsOutAt": null,
      "runsOut": 123,
      "aside": false,
      "kind": "quota"
    },
    {
      "name": "每日签到",
      "display": "今日未签 · 可领 200 额度",
      "kind": "checkin",
      "checkin": { "state": "claimable", "text": "今日未签", "points": 200 }
    }
  ]
}
```

说明：
- `windows[].used` 为 `0..100` 的百分比；`amount`/`limit` 为积分数量；都可能缺省。
- `resetsAt` 为订阅窗口重置时间；`runsOutAt` 为活动赠送额度到期时间；都是 ISO 字符串，可能缺省或为 `null`。
- `checkin` 类的窗口用于展示每日签到状态（Host 只读，每日签到领取需要去豆包电脑版）。
- 未登录或凭据过期：`{ "ok": false, "error": "请先登录豆包工作账号。", "code": "sign_in_required", "signIn": "expired" }`。

## GET `/models`

返回当前账号实时可用模型。该目录只来自当前账号的豆包工作返回（接口 + 网页 SSR），不再混入写死的基线目录；登录成功后自动读取，Host 每 5 分钟自动刷新，并会通过 `llm/models-updated` 通知 DSH。

若安装了豆包 CLI 且已登录，返回的目录还会追加 ACP 本机模型（`transport: "acp"`，ID 以 `acp-` 开头）；这部分只依赖 CLI 登录，不要求网页账号登录。响应同时带当前 `acp` 状态对象。

未登录：`{ "ok": true, "source": "none", "updatedAt": 1766000000000, "models": [] }`。

已登录且读取成功：

```json
{
  "ok": true,
  "source": "live",
  "updatedAt": 1766000000000,
  "models": [
    {
      "id": "doubao-seed-2-1-pro",
      "name": "豆包 2.1 Pro",
      "rate": "0.01x",
      "contextWindow": 262144,
      "defaultContextWindow": 262144,
      "maxTokens": null,
      "contextOverridden": false,
      "maxTokensOverridden": false,
      "transport": "web",
      "modalities": ["text", "image"],
      "localFiles": false,
      "code": "doubao-work",
      "levels": ["low", "medium", "high", "auto"],
      "defaultEffort": "auto",
      "hidden": false
    }
  ]
}
```

- `rate` 可为 `"0.01x"`、`"1x"`、`null`。
- `contextWindow` 是生效的上下文窗口（默认来自上游，或被用户自定义覆盖）；`defaultContextWindow` 是上游返回的默认值。
- `maxTokens` 是用户自定义的最大输出（tokens），`null` 表示使用上游默认；`contextOverridden` / `maxTokensOverridden` 表示对应字段是否被自定义。
- `transport` 为 `web`（网页额度）或 `acp`（本机豆包 CLI）。CLI 输入仅限文本，`levels` 取自官方目录，支持调整长度。
- ACP 模型示例：`{ "id": "acp-kimi-k3-1-pro", "name": "Kimi K3.1 Pro · CLI", "rate": "本机 CLI", "transport": "acp", "modalities": ["text"], "localFiles": true, "contextWindow": 256000, ... }`。
- `hidden` 为 `true` 的模型不出现于选择器，也拒绝按 ID 调用。
- 实时读取失败时返回 `{ "ok": true, "source": "unavailable", "warning": "实时模型目录读取失败：...", "updatedAt": ..., "models": [] }`；如果此前成功读过实时目录，则保留上次成功的目录并在 `warning` 中说明刷新失败。不再回退到写死的基线模型。

## POST `/models/access` 与 `/models/batch`

- 接入开关：`{ "channel": "cli", "enabled": false }`，通道可为 `cli`、`web` 或 `account`，最后一种需附网页账号 `uid`。不会退出账号。`/status` 返回 `channels` 和各账号的 `enabled`。
- 批量操作：`{ "ids": ["模型 id"], "enabled": false }`，整批校验后一次写入；按账号保留选择。

## POST `/models/visibility`

请求 `{ "id": "模型 id", "hidden": true }`。更新模型是否在模型选择器中隐藏，并让 Host 通知 DSH 刷新模型目录。
成功：`{ "ok": true }`；失败：`{ "ok": false, "error": "..." }`。

## POST `/models/limits`

请求 `{ "id": "模型 id", "contextWindow": 512000, "maxTokens": 65536 }`。两个字段都可省略；`null` 表示恢复上游默认。

- `contextWindow`：整数，4000–4000000（tokens）；影响 DSH 的上下文预算、占用显示与自动压缩。
- `maxTokens`：整数，64–1000000（tokens）；会作为 `resolveModel` 的 `defaultMaxTokens`。网页传 `max_tokens`，CLI 只提供提示词软预算。
- 只影响发给模型的参数与 DSH 的预算，不改变豆包账号本身的实际能力；超过上游限制时请求仍可能被上游拒绝。
- 设置按模型 ID 持久化到 `~/.dsh/doubao-work/settings.json` 的 `modelOverrides`，并在保存后通知 DSH 刷新模型元数据。

成功：`{ "ok": true, "model": { ...更新后的模型对象 } }`；找不到模型或数值越界：`{ "ok": false, "error": "..." }`。

## UI 行为约定

1. 对话框/设置面板打开时加载 `/status`；已登录则同时加载 `/quota` 与 `/models`。
2. 未登录或登录阶段处于进行中时，以约 1s 间隔轮询 `/status`；登录成功（`loggedIn: true` 且不再是进行中）后刷新额度与模型。
3. 「扫码登录豆包」调用 POST `/login/browser`；随后展示等待扫码/在豆包窗口完成登录的引导和「取消登录」按钮。
4. 所有写操作、错误与加载状态都要有可见反馈；按钮在请求中禁用，避免重复提交。
5. Cookie 输入只用于提交，不回显、不写 localStorage。
6. 退出登录前需要二次确认（在 UI 内联确认即可，不用浏览器 `confirm`）。
7. 「模型」标签页未登录时不展示任何写死的模型，只显示扫码登录入口；登录后展示账号实时返回的目录，每行可打开「调整长度」编辑器自定义上下文窗口与最大输出，可一键恢复上游默认。
8. 本机 CLI 的状态卡片同时出现在概览与模型标签页，提供安装 / 登录命令提示与「刷新模型目录」按钮。网页未登录但已有 ACP 模型时，「模型」标签页正常列出 ACP 模型并提示网页账号未登录。
