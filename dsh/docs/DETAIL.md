In the **Overview** section below, click **扫码登录豆包** (sign in with QR code) and scan the QR code in the Doubao login window with the Doubao app, or follow the phone sign-in prompts. The window closes automatically after login and this page then shows the account, live point quota and model catalog. This page shares its controls with **Settings → Doubao Work**. To use **· CLI** local models, also install and sign in to the official Doubao CLI (below).

![Doubao Work settings: overview, account, quota and sign-in](images/overview.png)

### Three tabs

- **Overview** — sign in or switch accounts, view the account and masked UID, subscription and promotional quota progress with reset times, read-only daily check-in status, and quick links to commonly used models.
- **Models** — browse and search the account's live model catalog (Doubao, DeepSeek, Kimi, GLM and more), rates and supported reasoning levels. The catalog comes from Doubao Work's live response after sign-in, refreshes automatically every 5 minutes, and never mixes in a hardcoded fallback list; nothing is listed before sign-in. Switches disable models in the **Doubao Work** group in DSH's model picker. Use **Adjust length** on any model to customize its context window and maximum output (web `max_tokens`; CLI soft budget); DSH immediately applies the new budget and can reset to upstream defaults.
- **About** — capabilities, credential storage and known limitations.

### Sign-in methods

1. Recommended: **sign in with QR code** — opens a standalone Doubao login window that supports the Doubao app QR flow and phone/verification-code sign-in.
2. **Paste Cookie** — paste the Cookie request header from a logged-in Doubao web session.
3. **Import from this computer's browser** — read a logged-in Chrome / Edge profile with remote debugging enabled on ports 9222–9225.
4. **Import from the Doubao desktop app** — read the local Doubao Work client session.

### Local CLI models (Doubao CLI)

The plugin incorporates the upstream `next` branch's second transport: models suffixed **· CLI** (IDs starting with `acp-`) run through the official local Doubao CLI (`@bytedance/doubao-cli`). They **can read and write files in your project and run commands locally**, unlike web models that run in Doubao's cloud sandbox.

```sh
npm i -g @bytedance/doubao-cli
doubao login
```

Scan the official CLI QR code in settings or verify a terminal login. Select a text-only `· CLI` model and effort. The full DSH system prompt is sent through the official ACP `systemPrompt` override. Tools admitted for the current DSH agent step are exposed through a reverse MCP bridge and executed by DSH with the initiating agent, tool set, step and abort signal. Team, subagent and messaging tools use this same path when admitted. Hybrid compatibility (default) permits CLI-native read-only search/read tools while denying native requests that require approval. Strict mode aborts the turn on the first native tool notification. A read-only "Doubao CLI internal activity" card in the main chat reconstructs a full timeline using plugin session records and a plugin-owned chat node: analysis/planning phases, actual returned thought text, plan updates, each native tool's arguments/results/errors, every title/status transition, per-tool durations and the answer-generation phase. When no thought text was returned, the card says so and shows only measured time; it never fabricates reasoning. On Windows it may enrich matching tools from the official CLI's own local trajectory with actual tool names, arguments and results only when the main-agent assignment is uniquely matched and native call counts are equal; that local schema has no reasoning field, and ambiguous/version-changed matches are skipped. The card is not a DSH tool call, approval or model-visible message. Generated image links written as `[Image](image URL)` are normalized to inline Markdown images and open the native DSH preview. This is not a kernel sandbox; native activity notifications can arrive after local reads already ran, and unexposed hidden reasoning is not fabricated. Choose a web model for image input.

### Using it in a conversation

After signing in, return to the conversation and pick a model under the **Doubao Work** group in the model selector. Requests consume Doubao Work subscription quota directly — no API key and no gateway required.

- Supports chat, reasoning, tool calls and images in user messages.
- Custom lengths change DSH's context budget and the parameters sent upstream, not the real limits of the Doubao account. Requests may still be rejected if they exceed upstream limits.
- Login cookies never leave the DSH host process; they are stored encrypted under `~/.dsh/doubao-work/vault` and are not written to browser storage.
- Claim check-in rewards in the desktop app. Multiple web accounts are retained; CLI uses one shared sign-in.
- Images inside tool results are not currently forwarded as native image input. If Doubao asks for human verification or cools down, follow the on-screen message and retry later.
- Native sessions are isolated per DSH agent session, directory and purpose. Switching model or effort reuses the native conversation; auxiliary calls use separate processes. The idle timeout defaults to 3 minutes and can be tuned with `DOUBAO_ACP_IDLE_MS`. Team/subagent forwarding is covered by isolated contract tests; full live-model team validation remains a known gap.

Protocol implementation derived from the open-source [magpie-doubao-work-auth](https://github.com/miaocell/magpie-doubao-work-auth) project (MIT License), adapted into a native DSH provider and settings surface.
