# Full CLI Trace（v0.9.0）

这张「豆包 CLI 内部活动」卡片是对官方 CLI 主调用的**只读旁路重建**。它不产生 DSH `tool/call`、没有审批按钮、不进入模型上下文，也不能把 CLI 原生执行变成由 DSH 审批的执行。

## 可还原范围

| 内容 | 来源 | 版本 2 行为 |
| --- | --- | --- |
| CLI 实际返回的思考正文 | ACP `agent_thought_chunk` | 按批保留原文、起止时间；同时仍交给 DSH 原生推理区。若 CLI 没有发，就没有可显示文本。 |
| CLI 原生工具标题、类别、状态 | ACP `tool_call` / `tool_call_update` | 每次都记录；同一次工具调用保留完整标题/状态变化史，不再只保留最终标题。 |
| 工具参数、输出、错误、内容、位置、其他上报字段 | ACP `rawInput` / `rawOutput` / `content` / `locations` / `error` 及未知附加字段 | 尽可能完整结构化保留；只对凭据脱敏并明示上限。旧版只留白名单摘要。 |
| 真实工具名、参数、返回结果 | CLI 本地 `trajectory.jsonl` | 仅唯一安全匹配时补充到对应 ACP 原生工具。 |
| 计划更新 | ACP `plan`（若 CLI 发送） | 保留条目内容与状态；不把计划当成已完成事实。 |
| 每工具耗时 | 同一工具首次/结束事件时间 | ACP 已报告耗时；本地补充不改变结束时间。 |
| 分析/生成阶段耗时 | 开始、最后可见事件、结束时间 | 没有文本的间隔标为“没有返回这段过程的思考正文”，只展示实测耗时。 |
| 隐藏思维链（服务端未下发/CLI 未上报） | 不可得 | 不伪造、不从耗时或最终回答倒推。即使 DSH 原生模型也只能显示 API 实际返回的 reasoning。 |

## 事件与投影

插件记录类型：`plugin:dsh-doubao-work/cli-activity`（可忽略、模型不可见、不会产生 DSH 工具调用）。同一 `traceId`：

- `begin`：模型标签、开始时间。
- `thought`：真实思考文本批次；保留换行和空白，单批上限 48,000 字符。
- `plan`：计划条目。
- `tool`：ACP 工具增量（标题、类别、状态、输入、输出、错误、内容、位置、未知字段），或完成时从本地轨迹补入的 `local: { name, callId, input, output }`。客户端按 `toolCallId` 折叠，每次状态差追加一条历史。
- `answer`：首块回答到达的时间，只记录时序；最终回答仍由 DSH 原生消息显示，不在卡片重复。
- `finish`：最终状态、总耗时、回答字数。

客户端用 `uiConversation.events.register` 重放记录，并用 `conversation.chat.node` 自定义节点渲染。旧版 v1 的 `begin`/`tool`/`finish` 记录继续兼容，旧轮次的时间线仍可显示初态→终态、88ms 工具耗时和整体阶段；旧版没有落盘的输入/输出/思考不能追溯补录。

时间线按真实事件排序。短于 100ms 的空隙不单独显示，因此显示的各阶段耗时之和可能略小于总耗时。运行中每秒更新计时；完成/失败后固定。

## 官方 CLI 本地 trajectory：实测结论与安全匹配

本机 CLI 版本 `1.0.573` 在 Windows 上写入：

```text
%LOCALAPPDATA%\doubao_cli\agent_mode\
  <workspace>\workspace\.sessions\<numeric-session>\agents\<agent>\system\
    assignment.md
    trajectory.jsonl
```

对 2026-12-19 10:12:55 那一轮的实际只读审计：

- 本地轨迹只有两行：`assistant.tool_calls` 的真实名称 `get_current_time`、参数 `{format:"human",timezone:"Asia/Shanghai"}`；以及 `tool.content` 中的完整时间 JSON 结果和 `tool_call_id`。
- ACP 同时只上报了显示标题「正在获取精确时间」→「已获取精确时间」、`kind:other`、状态；没有实际工具名/参数/结果。本地轨迹因此能补齐 ACP 缺失的细节。
- 对该轮及历史大轨迹抽样，记录中出现的顶层角色只有 `user` / `assistant` / `tool`，键包含 `content`、`tool_calls`、`tool_call_id`、`image_link_list` 等；**没有 `reasoning`、`reasoning_content`、`thinking` 或逐 token 思考字段**。`assistant.content` 是可见回答文本，不能冒充思考。
- `logs\native\doubao-*.log` 同一时间窗没有用户提示、回答或工具标题正文；它是运行/遥测日志，不是会话内容存档。`logs\agent_infra`、`crash-monitor` 等也不是内容轨迹。未发现其他已确认的思考存档。

集成规则刻意保守：

1. `begin` 时记录所有现有 trajectory 的字节长度；只读当轮开始后**新追加**的行，部分写入的尾行留待后续，不跨轮误归属。
2. `assignment.md` 的修改时间必须落在当轮开始附近；正文必须包含本轮主提示；本轮有 DSH 工具桥时还须包含 `【DSH 工具桥】`；带 `Generate the session title from this JSON` 的标题辅助调用永远排除。
3. 必须恰好一个主智能体 assignment 匹配。多个同提示并发/歧义时整个补充跳过。
4. 本地新追加的原生调用数必须等于 ACP 轨迹中记录的原生工具数；桥接名（`dsh_tools__*` / `mcp__dsh_tools__*` 等）先排除。数量不等、版本布局变化、读取失败时跳过，不影响 ACP 记录和模型回复。
5. 本地调用按原始顺序与已观察的 ACP 原生工具配对；只给已有工具加 `local` 明细，不因本地记录新建工具或执行任何内容。本地结果只是历史数据，作为不可信展示文本处理。
6. 路径、提示匹配和原始文件只在 Host 内存里用于当轮定位；不写入 DSH 会话，不写官方 CLI 文件，不修改官方二进制或认证。

这是尽力而为的本地内部存档增强，不是官方稳定协议；CLI 升级改变目录/schema 时应自动退回 ACP-only。

## 隐私、边界与显示上限

- 采集工具参数/结果/文件内容是为了与 DSH 工具卡同级透明度。认证请求头、Bearer/JWT/PAT、`sk-` 等令牌、Cookie、密码/密钥字段、URL 签名查询参数、命令行凭据选项等会脱敏；未知普通字段与正文保留。脱敏是模式匹配，不保证识别任意自然语言中的秘密，不要把凭据写进工具参数。
- 单字符串/思考批最长 48,000 字符；结构化值最多 1,600 节点、240 键/数组项、8 层嵌套；超出会带明确标记，不静默丢弃。列表最多 64 个工具、512 个思考批、64 个计划快照。
- 凭据脱敏后的明文仍会进入 DSH 会话事件（与 DSH 自己的工具卡/推理持久化同理），请按本机会话隐私保护。
- 观察器异常、动态会话 API 不可用或本地补充失败都静默降级，只警告一次，不阻断模型回复。

## 回归

`npm test` 覆盖：轨迹脱敏/结构截断、完整工具输入输出与未知字段、中间状态历史、耗时阶段、真实思考原文缓冲、计划、运行中尾段、v1 兼容、跨会话忽略、失败降级、ACP 思考/回答真实转发、本地 trajectory 的字节增量、标题辅助排除、策略标记、歧义/计数不等跳过、并行结果配对和凭据脱敏。
