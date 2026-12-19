<div align="center">

<img src="https://raw.githubusercontent.com/NewbieCheng/magpie-doubao-work-auth/dsh-doubao-work/assets/icon.png" width="120" alt="豆包工作 · DeepSeek Harness 插件" />

# 豆包工作 · DeepSeek Harness 插件

在 DSH 中直接使用官方豆包 CLI 与豆包网页账号，无需 API Key，也不需要中间网关。

[![Release](https://img.shields.io/badge/release-dsh--v0.1.12-2f6bff?style=flat-square)](https://github.com/NewbieCheng/magpie-doubao-work-auth/releases/tag/dsh-v0.1.12)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-plugin-17935a?style=flat-square)](https://github.com/NewbieCheng/magpie-doubao-work-auth/tree/dsh-doubao-work/dsh)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

</div>

## 功能

- **双通道独立登录**：官方豆包 CLI 走 ACP 本机执行；豆包网页账号走可切换的多账号。两个通道分别登录、分别退出，页头同时显示各自状态。
- **模型管理**：左侧列表启用或批量启用模型，右侧查看详情并按需展开上下文窗口与输出预算设置；支持官方推荐的 1M 上下文模型。
- **原生风格活动轨迹**：CLI 执行过程每个真实工具一行，实时显示工具名、动作、状态和耗时。可选原生折叠、独立工具卡、完整时间线或隐藏。真实思考仍由 DSH 原生推理区显示。
- **用量与诊断**：顶部「用量」页签独立统计 CLI 与网页版本地用量；工具与权限采用精简下拉设置。

## 安装

从 [Releases](https://github.com/NewbieCheng/magpie-doubao-work-auth/releases) 下载 `dsh-doubao-work-0.1.12.tgz`，然后执行：

```sh
dsh plugin --profile desktop add "<归档的完整路径>"
```

安装后**完全退出并重新打开 DSH**，打开 **设置 → 豆包工作**。

- 网页版模型：用豆包 App 扫码登录，或粘贴 Cookie／从本机浏览器读取。
- 本机 CLI 模型：安装官方 CLI 并登录（当前验证版本 `doubao 2.41.1`）：

```sh
npm i -g @bytedance/doubao-cli
doubao login
```

回到对话的模型选择器，选择「豆包工作」分组下的模型即可使用；带「本机 CLI」标记的模型由 CLI 在本机执行，其余模型使用网页账号。

## 风控与自动验证

网页版请求触发豆包人工验证时，插件默认会：

1. 用当前账号 Cookie 打开临时浏览器窗口并停在豆包聊天页；
2. 自动发送一句普通消息「你好」以通过验证；
3. 后续请求探测到服务端放行后自动恢复，不必等满冷却时间。

同账号 60 秒内不重复开窗。若弹出滑块或点选验证码，仍需你在窗口中手动完成；那一屏截图会保存到插件数据目录的 `verify/` 便于排查。

关闭自动开窗：

```sh
DOUBAO_VERIFY_WINDOW=off
```

也可手动打开 https://www.doubao.com/chat/ ，用同一网页账号发送任意普通消息完成验证后，回到 DSH 重试一次。不要连续点击重试。

## CLI 活动与兼容性

在 **设置 → 豆包工作 → 工具与权限** 中选择活动显示方式：

| 模式 | 行为 |
| --- | --- |
| 原生折叠（默认） | 每个工具一行，完成后自动收起并保留耗时摘要 |
| 独立工具卡 | 每个工具在自己的位置显示一张可展开卡片 |
| 完整时间线 | 整轮聚合视图，便于复盘和排查 |
| 隐藏过程块 | 不显示插件活动节点，不影响回答、工具与真实思考 |

- 本机 CLI 会话优先复用同一 ACP 会话，长任务默认空闲上限 3 分钟，可用 `DOUBAO_ACP_IDLE_MS` 调整。
- 活动轨迹是只读旁路，不会创建 DSH 工具调用或绕过审批；凭据脱敏并有字段上限。
- 不修改 DSH 内核、官方 CLI 或浏览器 Cookie。

## 文档

- [使用与功能说明](dsh/README.md)
- [API 契约](dsh/docs/API-CONTRACT.md)
- [CLI 活动轨迹说明](dsh/docs/CLI-FULL-TRACE.md)

## 上游与许可

本仓库的 DSH 插件基于 [miaocell/magpie-doubao-work-auth](https://github.com/miaocell/magpie-doubao-work-auth) 的协议实现改造，并同步了上游 `0.5.8` 与 `0.6.0-rc.2` 的修复。详细来源见 [NOTICE.md](NOTICE.md)、[CREDITS.md](CREDITS.md) 与 [LICENSE](LICENSE)。
