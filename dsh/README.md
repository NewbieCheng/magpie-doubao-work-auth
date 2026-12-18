# 豆包工作 · DeepSeek Harness 插件

用豆包工作（Doubao Work）的订阅额度在 DeepSeek Harness 中直接调用豆包、DeepSeek、Kimi、GLM 等模型，无需 API Key，也不需要安装中间网关。

插件基于 [`miaocell/magpie-doubao-work-auth`](https://github.com/miaocell/magpie-doubao-work-auth) 的协议实现（已合入 `next` 分支的 ACP 本地 CLI 通路），改成 DSH 原生 Provider 与设置界面。

![豆包工作设置界面](docs/images/overview.png)

## 安装

在 DSH 中打开 **插件 → 添加插件**，填入本目录的完整路径（或打包后的 `.tgz`），安装并启用。

启用后：

1. 打开 **设置 → 豆包工作**（插件详情页内也会出现同一面板）。
2. 点击 **扫码登录豆包**：会打开一个独立的豆包登录窗口，用豆包 App 扫码或按页面提示登录即可；登录成功后窗口自动关闭，页面自动显示账号、额度与模型。
3. 回到对话，在模型选择器选择 **豆包工作** 分组下的模型即可使用。

也可以用 **粘贴 Cookie**、**从本机浏览器读取** 或 **从豆包工作客户端读取** 导入已有登录态。

### 本机 ACP 模型（官方豆包 CLI）

除了网页额度模型，本插件还可以通过字节官方的 [`@bytedance/doubao-cli`](https://www.npmjs.com/package/@bytedance/doubao-cli) 提供十几个带 `· ACP` 后缀（模型 ID 以 `acp-` 开头）的本机模型。它们走本机 CLI，**可以读写你项目里的文件、运行命令**，不再受网页版云端沙箱限制。

```sh
npm i -g @bytedance/doubao-cli
doubao login            # 出二维码，用豆包 App 扫码
doubao auth status      # 可选：确认已登录
```

装好并登录后，打开 **设置 → 豆包工作** 点击「刷新模型目录」，`· ACP` 模型会自动出现在模型目录和对话的模型选择器中。也可以在终端用 `doubao model list` 查看 CLI 自己返回的模型。

- **两套登录互相独立**：网页模型用插件的豆包工作账号（Cookie），ACP 模型用豆包 CLI 登录的账号，消耗各自账号的额度，可以不是同一个账号。
- **模型 ID 自动分流**：`acp-` 前缀的请求走本机 CLI，其余走网页反代；网页模型继续支持图片、推理档位、外层工具调用，ACP 模型由 CLI 在本机执行工具，只输出文本（不支持图片和外层 function calling）。
- **自动批准本地工具**：与上游默认一致，CLI 的写文件 / 命令授权会被自动批准，不经过 DSH 自己的工具审批，请只在可信项目中使用。
- **工作目录**：插件把当前 DSH 会话的项目目录作为 ACP `cwd`，并按「DSH 会话 + 工作目录 + 模型」隔离 CLI 会话，不同对话不会串上下文。
- **超时**：空闲默认 3 分钟（比上游早期 90 秒更抗长任务误杀）；可用 `DOUBAO_ACP_IDLE_MS=300000` 调整。单次任务硬上限 10 分钟。
- 没装或没登录 CLI 时，`· ACP` 模型不会出现，网页模型完全不受影响；设置面板会显示 CLI 的安装 / 登录状态。

## 功能

- 订阅额度：每次打开设置页或点击刷新时实时读取订阅额度、活动赠送额度与签到状态。
- 实时模型目录：登录成功后自动从豆包工作读取当前账号真实返回的模型菜单（接口 + 网页 SSR），不混入写死的基线目录；Host 每 5 分钟自动刷新，也可在「模型」标签页手动刷新。未登录时不展示任何写死的模型；读取失败会明确提示并保留上次成功读取的实时缓存。可在「模型」标签页隐藏不想看到的模型。
- 自定义最大长度：在「模型」标签页点击每个模型的「调整长度」，可设置上下文窗口（4K–4000K tokens）与最大输出（`max_tokens`，64–1,000,000）；保存后写入插件设置并通知 DSH 立即按新预算计算上下文与自动压缩，可一键恢复上游默认。设置只影响 DSH 的预算和请求参数，不改变豆包账号本身的实际上限。
- 图片输入：用户消息里附带 png / jpeg / webp / gif 图片时自动上传给豆包工作（单张 20MB 以内）。
- 工具调用与推理：支持工具调用、思考过程（`reasoning_content`）与推理档位选择。
- 本机 ACP（豆包 CLI）通路：`acp-` 模型走 `doubao acp serve`，在本地读写文件 / 执行命令；与网页模型共存、按 ID 自动分流，状态和登录提示集成在设置面板。
- 安全边界：登录 Cookie 只在 DSH 主进程中流转，由 Windows DPAPI（其他平台为本地密钥 + AES-GCM）加密保存在 `~/.dsh/doubao-work/vault`；Renderer 只能看到脱敏的账号信息。

![模型目录：网页模型与 · ACP 本机模型共存](docs/images/models.png)

## 已知限制

- 每日签到状态只读展示；领取签到额度仍需在豆包电脑版中操作。
- 工具结果里的图片不会作为原生图片输入传给豆包工作；用户消息附带的图片正常支持。
- 当前版本管理一个活动账号；在面板里重新登录会替换当前账号。
- 豆包上游可能触发人工验证或风控冷却；遇到 403 / 429 时请按界面提示稍后再试，插件不会自动高频重试。
- 模型目录只展示当前账号实时返回的内容；不同账号（订阅 / 飞书 / 免费）看到的模型可能不同。若账号缺少某个实时接口返回的模型，插件不会用写死的备用列表补齐。
- `· ACP` 模型只支持 Windows x64 / Linux x64 / Apple Silicon Mac，且只支持纯文本消息；图片与外层工具调用不适用。ACP 的会话与工具由本机豆包 CLI 管理，其行为、登录与额度不在本插件的网页账号控制范围内。

## 开发与构建

```sh
npm install --ignore-scripts --no-audit --no-fund
npm run build
npm test
```

Host 入口为 `dist/index.js`，Client 入口为 `dist/client.js`。源码在 `src/`；`src/magpie/` 是上游协议的本地副本，已适配 DSH 数据目录。

## 许可

本插件代码采用 MIT License；内置的 magpie 协议实现来自 `miaocell/magpie-doubao-work-auth`（MIT），详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 与 `src/magpie/NOTICE.md`。
