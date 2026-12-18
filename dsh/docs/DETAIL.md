In the **Overview** section below, click **扫码登录豆包** (sign in with QR code) and scan the QR code in the Doubao login window with the Doubao app, or follow the phone sign-in prompts. The window closes automatically after login and this page then shows the account, live point quota and model catalog. This page shares its controls with **Settings → Doubao Work**. To use **· ACP** local models, also install and sign in to the official Doubao CLI (below).

![Doubao Work settings: overview, account, quota and sign-in](images/overview.png)

### Three tabs

- **Overview** — sign in or switch accounts, view the account and masked UID, subscription and promotional quota progress with reset times, read-only daily check-in status, and quick links to commonly used models.
- **Models** — browse and search the account's live model catalog (Doubao, DeepSeek, Kimi, GLM and more), rates and supported reasoning levels. The catalog comes from Doubao Work's live response after sign-in, refreshes automatically every 5 minutes, and never mixes in a hardcoded fallback list; nothing is listed before sign-in. Switches hide models from the **Doubao Work** group in DSH's model picker. Use **Adjust length** on any model to customize its context window and maximum output (`max_tokens`); DSH immediately applies the new budget and can reset to upstream defaults.
- **About** — capabilities, credential storage and known limitations.

### Sign-in methods

1. Recommended: **sign in with QR code** — opens a standalone Doubao login window that supports the Doubao app QR flow and phone/verification-code sign-in.
2. **Paste Cookie** — paste the Cookie request header from a logged-in Doubao web session.
3. **Import from this computer's browser** — read a logged-in Chrome / Edge profile with remote debugging enabled on ports 9222–9225.
4. **Import from the Doubao desktop app** — read the local Doubao Work client session.

### Local ACP models (Doubao CLI)

The plugin incorporates the upstream `next` branch's second transport: models suffixed **· ACP** (IDs starting with `acp-`) run through the official local Doubao CLI (`@bytedance/doubao-cli`). They **can read and write files in your project and run commands locally**, unlike web models that run in Doubao's cloud sandbox.

```sh
npm i -g @bytedance/doubao-cli
doubao login
```

After signing in, click **刷新模型目录** on the local ACP card in Overview or Models; the dozen or so `· ACP` models then appear in the catalog and in DSH's model picker. CLI sign-in is independent of web sign-in and uses the quota of whichever account the CLI is logged into. Following the upstream default, ACP file writes and commands are auto-approved; ACP models accept text only and have no outer tool calling or image input. Use them only in trusted projects.

### Using it in a conversation

After signing in, return to the conversation and pick a model under the **Doubao Work** group in the model selector. Requests consume Doubao Work subscription quota directly — no API key and no gateway required.

- Supports chat, reasoning, tool calls and images in user messages.
- Custom lengths change DSH's context budget and the parameters sent upstream, not the real limits of the Doubao account. Requests may still be rejected if they exceed upstream limits.
- Login cookies never leave the DSH host process; they are stored encrypted under `~/.dsh/doubao-work/vault` and are not written to browser storage.
- Daily check-in rewards still need to be claimed in the Doubao desktop app. One active account is managed; signing in again replaces it.
- Images inside tool results are not currently forwarded as native image input. If Doubao asks for human verification or cools down, follow the on-screen message and retry later.
- For `· ACP` models the local Doubao CLI executes tools itself. The current DSH conversation's project directory is passed as ACP `cwd`, and CLI sessions are isolated per DSH session. The idle timeout defaults to 3 minutes and can be tuned with `DOUBAO_ACP_IDLE_MS`.

Protocol implementation derived from the open-source [magpie-doubao-work-auth](https://github.com/miaocell/magpie-doubao-work-auth) project (MIT License), adapted into a native DSH provider and settings surface.
