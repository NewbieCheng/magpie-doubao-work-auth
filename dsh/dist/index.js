var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};

// src/magpie/paths.mjs
var paths_exports = {};
__export(paths_exports, {
  cacheRoot: () => cacheRoot,
  dataRoot: () => dataRoot,
  settingsFile: () => settingsFile,
  vaultRoot: () => vaultRoot
});
import { homedir } from "node:os";
import { join as join2 } from "node:path";
function dataRoot() {
  if (process.env.DSH_DOUBAO_DATA_DIR) return process.env.DSH_DOUBAO_DATA_DIR;
  const dshHome = process.env.DSH_HOME || join2(homedir(), ".dsh");
  return join2(dshHome, "doubao-work");
}
function cacheRoot() {
  if (process.env.DOUBAO_WORK_CACHE) return process.env.DOUBAO_WORK_CACHE;
  return join2(dataRoot(), "cache");
}
function vaultRoot() {
  if (process.env.DOUBAO_WORK_VAULT) return process.env.DOUBAO_WORK_VAULT;
  return join2(dataRoot(), "vault");
}
function settingsFile() {
  return join2(dataRoot(), "settings.json");
}
var init_paths = __esm({
  "src/magpie/paths.mjs"() {
  }
});

// src/magpie/cdp.mjs
var cdp_exports = {};
__export(cdp_exports, {
  attachPage: () => attachPage,
  browserCandidates: () => browserCandidates,
  cookiesFromDebugPort: () => cookiesFromDebugPort,
  findDebugPorts: () => findDebugPorts,
  launchDebugBrowser: () => launchDebugBrowser,
  readViaDebugPort: () => readViaDebugPort
});
async function findDebugPorts(ports = DEFAULT_PORTS) {
  const found = [];
  for (const port of ports) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`, {
        signal: AbortSignal.timeout(1200)
      });
      if (!response.ok) continue;
      const info = await response.json();
      if (info?.webSocketDebuggerUrl) found.push({ port, info });
    } catch {
    }
  }
  return found;
}
function connect(url) {
  return new Promise((resolve3, reject) => {
    const socket = new WebSocket(url);
    const pending = /* @__PURE__ */ new Map();
    let nextId = 1;
    const timer = setTimeout(() => {
      try {
        socket.close();
      } catch {
      }
      reject(new Error("\u8FDE\u6D4F\u89C8\u5668\u8C03\u8BD5\u7AEF\u53E3\u8D85\u65F6\u3002"));
    }, 8e3);
    socket.addEventListener("open", () => {
      clearTimeout(timer);
      resolve3({
        send(method, params) {
          const id = nextId++;
          return new Promise((resolveCall, rejectCall) => {
            pending.set(id, { resolve: resolveCall, reject: rejectCall });
            socket.send(JSON.stringify({ id, method, params }));
            setTimeout(() => {
              if (!pending.has(id)) return;
              pending.delete(id);
              rejectCall(new Error(`${method} \u8D85\u65F6\u3002`));
            }, 1e4);
          });
        },
        close() {
          try {
            socket.close();
          } catch {
          }
        }
      });
    });
    socket.addEventListener("message", (event) => {
      let message;
      try {
        message = JSON.parse(String(event.data));
      } catch {
        return;
      }
      const slot = message.id ? pending.get(message.id) : void 0;
      if (!slot) return;
      pending.delete(message.id);
      if (message.error) slot.reject(new Error(message.error.message || "CDP \u8C03\u7528\u5931\u8D25\u3002"));
      else slot.resolve(message.result);
    });
    socket.addEventListener("error", () => {
      clearTimeout(timer);
      reject(new Error("\u8FDE\u4E0D\u4E0A\u6D4F\u89C8\u5668\u8C03\u8BD5\u7AEF\u53E3\u3002"));
    });
  });
}
async function attachPage(port) {
  const list = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(2e3) }).then((r) => r.json());
  const page = Array.isArray(list) ? list.find((t) => t.type === "page" && t.webSocketDebuggerUrl) : void 0;
  if (!page) throw new Error("\u8C03\u8BD5\u7AEF\u53E3\u4E0A\u6CA1\u6709\u53EF\u7528\u7684\u9875\u9762\u3002");
  return connect(page.webSocketDebuggerUrl);
}
async function readViaDebugPort(debugUrl, domain = "doubao.com", httpBase) {
  let pageUrl = debugUrl;
  if (httpBase) {
    try {
      const list = await fetch(`${httpBase}/json/list`, { signal: AbortSignal.timeout(2e3) }).then((r) => r.json());
      const page = Array.isArray(list) ? list.find((t) => t.type === "page" && t.webSocketDebuggerUrl) : void 0;
      if (page) pageUrl = page.webSocketDebuggerUrl;
    } catch {
    }
  }
  const session = await connect(pageUrl);
  try {
    const result = await session.send("Network.getCookies", { urls: [`https://${domain}/`, `https://www.${domain}/`] });
    const list = Array.isArray(result?.cookies) ? result.cookies : [];
    if (!list.length) throw new Error(`\u6D4F\u89C8\u5668\u91CC\u6CA1\u6709 ${domain} \u7684 Cookie\uFF0C\u8BF7\u5148\u5728\u8BE5\u6D4F\u89C8\u5668\u767B\u5F55\u8C46\u5305\u3002`);
    const cookies = list.map((cookie) => ({
      name: cookie.name,
      value: cookie.value,
      domain: String(cookie.domain || domain).replace(/^\./, ""),
      path: cookie.path || "/",
      expires: Math.floor(Number(cookie.expires) || 0),
      secure: Boolean(cookie.secure),
      httpOnly: Boolean(cookie.httpOnly)
    }));
    if (!cookies.some((c) => (c.name === "sessionid" || c.name === "sessionid_ss") && c.value)) {
      throw new Error(`\u8FD9\u4E2A\u6D4F\u89C8\u5668\u91CC\u6CA1\u6709\u767B\u5F55\u8C46\u5305\uFF08\u627E\u4E0D\u5230 sessionid\uFF09\u3002`);
    }
    return cookies;
  } finally {
    session.close();
  }
}
async function cookiesFromDebugPort(domain = "doubao.com", port) {
  const targets = await findDebugPorts(port ? [port] : DEFAULT_PORTS);
  if (!targets.length) {
    throw new Error(
      "\u6CA1\u627E\u5230\u5F00\u7740\u8C03\u8BD5\u7AEF\u53E3\u7684\u6D4F\u89C8\u5668\u3002\u53EF\u4EE5\u5148\u7528\u300C\u7528\u6D4F\u89C8\u5668\u767B\u5F55\u8C46\u5305\u300D\u8FD9\u4E2A\u65B9\u5F0F\u2014\u2014\u63D2\u4EF6\u4F1A\u81EA\u52A8\u5F00\u4E00\u4E2A\u7A97\u53E3\u3002"
    );
  }
  const errors = [];
  for (const target of targets) {
    try {
      const cookies = await readViaDebugPort(
        target.info.webSocketDebuggerUrl,
        domain,
        `http://127.0.0.1:${target.port}`
      );
      return { cookies, port: target.port, browser: target.info.Browser || "" };
    } catch (error) {
      errors.push(`\u7AEF\u53E3 ${target.port}: ${String(error.message || error).slice(0, 100)}`);
    }
  }
  throw new Error(errors.join("\uFF1B") || "\u8C03\u8BD5\u7AEF\u53E3\u8BFB\u4E0D\u5230\u8C46\u5305 Cookie\u3002");
}
function browserCandidates() {
  if (process.platform === "win32") {
    const local = process.env.LOCALAPPDATA || "";
    const pf = process.env.PROGRAMFILES || "C:\\Program Files";
    const pf86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    return [
      { name: "Edge", path: `${pf86}\\Microsoft\\Edge\\Application\\msedge.exe` },
      { name: "Edge", path: `${pf}\\Microsoft\\Edge\\Application\\msedge.exe` },
      { name: "Chrome", path: `${pf}\\Google\\Chrome\\Application\\chrome.exe` },
      { name: "Chrome", path: `${pf86}\\Google\\Chrome\\Application\\chrome.exe` },
      { name: "Chrome", path: `${local}\\Google\\Chrome\\Application\\chrome.exe` }
    ];
  }
  if (process.platform === "darwin") {
    return [
      { name: "Chrome", path: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" },
      { name: "Edge", path: "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" }
    ];
  }
  return [
    { name: "Chrome", path: "/usr/bin/google-chrome" },
    { name: "Chromium", path: "/usr/bin/chromium" },
    { name: "Edge", path: "/usr/bin/microsoft-edge" }
  ];
}
async function freePort() {
  const { createServer: createServer2 } = await import("node:net");
  return new Promise((resolve3, reject) => {
    const server = createServer2();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve3(port));
    });
  });
}
async function launchDebugBrowser({ port, profileDir, url = "https://www.doubao.com/chat/" } = {}) {
  const { existsSync: existsSync3, mkdirSync, rmSync } = await import("node:fs");
  const { spawn: spawn4 } = await import("node:child_process");
  const { tmpdir: tmpdir3 } = await import("node:os");
  const { join: join10 } = await import("node:path");
  const { randomBytes: randomBytes3 } = await import("node:crypto");
  const browser = browserCandidates().find((candidate) => {
    try {
      return existsSync3(candidate.path);
    } catch {
      return false;
    }
  });
  if (!browser) throw new Error("\u6CA1\u627E\u5230 Chrome \u6216 Edge\uFF0C\u8BF7\u5148\u88C5\u4E00\u4E2A\uFF0C\u6216\u6539\u7528\u300C\u7C98\u8D34\u8C46\u5305 Cookie\u300D\u3002");
  const actual = port ?? await freePort();
  const dir = profileDir || join10(tmpdir3(), `doubao-login-${randomBytes3(6).toString("hex")}`);
  try {
    mkdirSync(dir, { recursive: true, mode: 448 });
  } catch {
  }
  const child = spawn4(browser.path, [
    `--remote-debugging-port=${actual}`,
    "--remote-debugging-address=127.0.0.1",
    `--user-data-dir=${dir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    url
  ], { detached: true, stdio: "ignore" });
  child.unref();
  const close = async () => {
    if (process.platform === "win32" && child.pid) {
      try {
        const { execFile: execFile2 } = await import("node:child_process");
        await new Promise((resolve3) => {
          execFile2("taskkill", ["/pid", String(child.pid), "/T", "/F"], () => resolve3());
        });
      } catch {
      }
    }
    try {
      child.kill();
    } catch {
    }
    await new Promise((resolve3) => setTimeout(resolve3, 600));
    try {
      child.kill("SIGKILL");
    } catch {
    }
    for (let i = 0; i < 8; i++) {
      try {
        rmSync(dir, { recursive: true, force: true });
        break;
      } catch {
        await new Promise((resolve3) => setTimeout(resolve3, 400));
      }
    }
  };
  const startedAt = Date.now();
  let exited = false;
  child.once("exit", () => {
    exited = true;
  });
  for (let i = 0; i < 60; i++) {
    const targets = await findDebugPorts([actual]);
    if (targets.length) return { name: browser.name, port: actual, pid: child.pid, close };
    if (exited) {
      await close();
      throw new Error(
        `\u767B\u5F55\u7A97\u53E3\u521A\u6253\u5F00\u5C31\u5173\u6389\u4E86\u3002

\u591A\u534A\u662F\u4F60\u7535\u8111\u4E0A\u5DF2\u7ECF\u5F00\u7740 ${browser.name}\uFF0C\u65B0\u7A97\u53E3\u88AB\u5B83\u63A5\u7BA1\u3001\u8C03\u8BD5\u7AEF\u53E3\u6CA1\u8D77\u6765\u3002

\u53EF\u4EE5\u8FD9\u6837\u505A\uFF1A
  1. \u628A ${browser.name} \u5B8C\u5168\u9000\u51FA\uFF08\u4EFB\u52A1\u680F\u53F3\u952E \u2192 \u9000\u51FA\uFF0C\u6216\u4EFB\u52A1\u7BA1\u7406\u5668\u91CC\u7ED3\u675F\u8FDB\u7A0B\uFF09\uFF0C\u518D\u8BD5\u4E00\u6B21\uFF1B
  2. \u6216\u8005\u76F4\u63A5\u6539\u7528\u300C\u7C98\u8D34\u8C46\u5305 Cookie\u300D\uFF0C\u4E0D\u7528\u5F00\u6D4F\u89C8\u5668\u66F4\u7A33\u3002`
      );
    }
    await new Promise((resolve3) => setTimeout(resolve3, 400));
  }
  await close();
  throw new Error(
    `\u767B\u5F55\u7A97\u53E3\u6253\u5F00\u4E86\uFF0C\u4F46\u7B49\u4E86 ${Math.round((Date.now() - startedAt) / 1e3)} \u79D2\u8FD8\u8FDE\u4E0D\u4E0A\u5B83\u3002

\u53EF\u80FD\u662F\u5B89\u5168\u8F6F\u4EF6\u62E6\u4E86\u672C\u5730\u8C03\u8BD5\u7AEF\u53E3\uFF0C\u6216\u8005\u7535\u8111\u5F53\u524D\u592A\u5361\u3002

\u5EFA\u8BAE\u6539\u7528\u300C\u7C98\u8D34\u8C46\u5305 Cookie\u300D\uFF1A\u6D4F\u89C8\u5668\u91CC\u767B\u5F55 doubao.com\uFF0C\u4ECE\u5F00\u53D1\u8005\u5DE5\u5177\u590D\u5236 Cookie \u7C98\u8FDB\u6765\uFF0C\u4E00\u6837\u80FD\u7528\u3002`
  );
}
var DEFAULT_PORTS;
var init_cdp = __esm({
  "src/magpie/cdp.mjs"() {
    DEFAULT_PORTS = [9222, 9223, 9224, 9225];
  }
});

// src/index.js
import { LlmAdapter, LlmError, attributionHeaders } from "@deepseek-ai/dsh-llm";

// src/magpie/chat.mjs
import { randomUUID as randomUUID7 } from "node:crypto";

// src/magpie/protocol.mjs
import { randomUUID } from "node:crypto";

// src/magpie/quota-wall.mjs
var EXHAUSTED_RE = /(?:近\s*7\s*天\s*)?免费额度已(?:经)?(?:使用)?(?:用完|耗尽|完)|额度已(?:经)?(?:使用)?(?:用完|耗尽|完)/;
var RECOVER_AT_WORD_RE = /预计\s*\d{1,2}\s*月\s*\d{1,2}\s*日|预计\s*\d{1,2}-\d{1,2}|将于\s*\d{1,2}\s*月\s*\d{1,2}\s*日|\d{1,2}:\d{2}\s*(?:恢复|重置)|预计[^。\n]{0,20}?(?:恢复|重置)/;
var RECOVER_AT_RE = /预计\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日\s*(?:[T ]\s*)?(\d{1,2}):(\d{2})\s*(?:恢复|重置)/;
var RECOVER_AT_DASH_RE = /预计\s*(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{2})\s*(?:恢复|重置)/;
var HEAD_LIMIT = 40;
var PROBE_LIMIT = 200;
function resetAtOf(text2, now = Date.now()) {
  const s = String(text2 ?? "");
  const m = s.match(RECOVER_AT_RE) || s.match(RECOVER_AT_DASH_RE);
  if (!m) return void 0;
  const month = Number(m[1]);
  const day = Number(m[2]);
  const hour = Number(m[3]);
  const minute = Number(m[4]);
  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59) return void 0;
  const at = (year) => Date.UTC(year, month - 1, day, hour - 8, minute, 0, 0);
  const thisYear = new Date(now).getUTCFullYear();
  let utc = at(thisYear);
  if (utc <= now) utc = at(thisYear + 1);
  return Math.floor(utc / 1e3);
}
function detectQuotaWall(text2, now = Date.now()) {
  const s = String(text2 ?? "");
  if (!EXHAUSTED_RE.test(s.slice(0, HEAD_LIMIT))) return null;
  if (!RECOVER_AT_WORD_RE.test(s.slice(0, 120))) return null;
  return { resetsAt: resetAtOf(s, now) };
}
var WALL_HEADS = [
  "\u8FD17\u5929\u514D\u8D39\u989D\u5EA6\u5DF2\u7528\u5B8C",
  "\u8FD17\u5929\u514D\u8D39\u989D\u5EA6\u5DF2\u4F7F\u7528\u5B8C",
  "\u8FD17\u5929\u514D\u8D39\u989D\u5EA6\u5DF2\u8017\u5C3D",
  "\u514D\u8D39\u989D\u5EA6\u5DF2\u7528\u5B8C",
  "\u514D\u8D39\u989D\u5EA6\u5DF2\u4F7F\u7528\u5B8C",
  "\u514D\u8D39\u989D\u5EA6\u5DF2\u8017\u5C3D",
  "\u989D\u5EA6\u5DF2\u7528\u5B8C",
  "\u989D\u5EA6\u5DF2\u4F7F\u7528\u5B8C",
  "\u989D\u5EA6\u5DF2\u8017\u5C3D"
];
var squeeze = (s) => String(s ?? "").replace(/[\s，,。、：:]/g, "");
function probeQuotaWall(text2) {
  const wall = detectQuotaWall(text2);
  if (wall) return { wall: true, hold: false, ...wall };
  const s = String(text2 ?? "");
  if (s.length >= PROBE_LIMIT) return { wall: false, hold: false };
  const squeezed = squeeze(s);
  if (!squeezed) return { wall: false, hold: true };
  const stillPossible = WALL_HEADS.some((head) => squeeze(head).startsWith(squeezed));
  return { wall: false, hold: stillPossible };
}

// src/magpie/errors.mjs
var ProviderError = class extends Error {
  constructor(message, status = 502, code = "upstream_error", extra = {}) {
    super(message);
    this.name = "ProviderError";
    this.status = status;
    this.code = code;
    Object.assign(this, extra);
  }
};
var CODE_MAP = {
  710012e3: [401, "sign_in_required"],
  // user invalid
  710012001: [401, "sign_in_expired"],
  // login invalid / 登录已过期
  710010202: [400, "invalid_param"],
  // common invalid param
  710020202: [400, "invalid_param"],
  // 同一类的业务参数拒绝（常见于会话 id 复用）
  710022004: [403, "captcha_required"],
  // 风控验证码
  710012004: [429, "rate_limited"],
  // 签到那条路被服务端拒的码。实测拿它试签到一定失败，且失败写入会消耗
  // 当天额度且不可回滚。登记下来是为了报错说得清，不是为了让插件去重试。
  710010702: [403, "checkin_rejected"],
  // passport 账号接口的会话过期。走的是 {data:{error_code,description}} 那层信封。
  // 实测拿它打 /passport/account/info/v2/，返回「会话过期，请重新登录」。
  // 之前没登记，落到 502 upstream_error，magpie 当成上游故障显示「暂时无法获取
  // 额度」，用户看不出是要重新登录。
  13: [401, "sign_in_expired"]
};
var CODE_HINT = {
  captcha_required: "\u8C46\u5305\u8981\u6C42\u4EBA\u5DE5\u9A8C\u8BC1\uFF1A\u6253\u5F00 https://www.doubao.com/chat/ \u624B\u52A8\u53D1\u4E00\u53E5\u8BDD\uFF0C\u8FC7\u6389\u9A8C\u8BC1\u540E\u518D\u8BD5\u3002",
  invalid_param: "\u8C46\u5305\u62D2\u7EDD\u4E86\u8BF7\u6C42\u53C2\u6570\uFF08\u5E38\u89C1\u539F\u56E0\u662F\u5355\u7B14\u8BF7\u6C42\u8FC7\u5927\uFF0C\u63D2\u4EF6\u5DF2\u81EA\u52A8\u538B\u7F29\uFF09\u3002\u82E5\u4ECD\u51FA\u73B0\uFF0C\u628A\u8BCA\u65AD\u76EE\u5F55\u4E0B\u6700\u65B0\u7684 json \u548C magpie \u8BF7\u6C42\u8BB0\u5F55\u4E00\u8D77\u53D1\u5230\u63D2\u4EF6\u4ED3\u5E93\uFF08\u8BCA\u65AD\u76EE\u5F55\u4F4D\u7F6E\uFF1A\u63D2\u4EF6\u9875\u7684\u8BBE\u7F6E\u91CC\u80FD\u770B\u5230\uFF0CWindows \u9ED8\u8BA4\u5728 %LOCALAPPDATA%\\magpie-doubao-work-auth\\diagnostics\\\uFF09\u3002",
  rate_limited: "\u8C46\u5305\u4FA7\u9650\u6D41\uFF0C\u7A0D\u7B49\u4E00\u4F1A\u513F\u518D\u8BD5\u3002",
  checkin_rejected: "\u7B7E\u5230\u53EA\u80FD\u5728\u8C46\u5305\u7535\u8111\u7248\u5B8C\u6210\uFF0C\u7F51\u9875\u63A5\u53E3\u4F1A\u88AB\u670D\u52A1\u7AEF\u62D2\u7EDD\u3002\u63D2\u4EF6\u53EA\u663E\u793A\u72B6\u6001\uFF0C\u4E0D\u4EE3\u7B7E \u2014\u2014 \u4EE3\u7B7E\u5931\u8D25\u4F1A\u6D88\u8017\u5F53\u5929\u989D\u5EA6\u4E14\u65E0\u6CD5\u56DE\u6EDA\u3002"
};
function readDecision(payload) {
  const raw = payload?.extra?.decision ?? payload?.decision;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return void 0;
    }
  }
  if (raw && typeof raw === "object") return raw;
  return void 0;
}
function isChallenge(code, payload) {
  if (code === 710022004) return true;
  if (code !== 710012004) return false;
  return readDecision(payload) !== void 0;
}
function challengeHint(payload) {
  const decision = readDecision(payload);
  const subtype = String(decision?.subtype ?? "");
  if (/device|session|fingerprint/i.test(subtype)) {
    return "\u8FD9\u6B21\u8BF7\u6C42\u7F3A\u8BBE\u5907\u6807\u8BC6\uFF0C\u88AB\u5224\u5B9A\u6210\u5F02\u5E38\u4F1A\u8BDD\u3002\u91CD\u65B0\u767B\u5F55\u4E00\u6B21\u63D2\u4EF6\uFF08\u7528\u6D4F\u89C8\u5668\u767B\u5F55\u6216\u7C98\u8D34\u5B8C\u6574 Cookie\uFF09\u901A\u5E38\u5C31\u597D\u4E86\uFF0C\u53BB\u7F51\u9875\u70B9\u9A8C\u8BC1\u6CA1\u7528\u3002";
  }
  if (/rate|frequen|speed/i.test(subtype)) {
    return "\u8BF7\u6C42\u592A\u5BC6\u88AB\u9650\u6D41\u4E86\u3002\u505C\u51E0\u5206\u949F\u518D\u7528\uFF0C\u671F\u95F4\u522B\u4E00\u76F4\u91CD\u8BD5\u2014\u2014\u8D8A\u8BD5\u6062\u590D\u8D8A\u6162\u3002";
  }
  return CODE_HINT.captcha_required;
}
function upstreamError(payload, fallbackStatus) {
  const inner = payload?.data && typeof payload.data === "object" ? payload.data : void 0;
  const code = payload?.error?.code ?? payload?.error_code ?? payload?.code ?? inner?.error_code ?? inner?.code;
  const message = payload?.error?.message ?? payload?.error_msg ?? inner?.description ?? inner?.error_msg ?? inner?.message ?? payload?.message ?? payload?.msg ?? "\u8C46\u5305\u8FD4\u56DE\u672A\u77E5\u9519\u8BEF";
  const [status, ourCode] = CODE_MAP[code] || (inner?.error_code ? CODE_MAP[inner.error_code] : void 0) || [fallbackStatus || 502, "upstream_error"];
  const challenge = isChallenge(code, payload);
  const effectiveCode = challenge ? "captcha_required" : ourCode;
  const hint = challenge ? challengeHint(payload) : CODE_HINT[ourCode];
  const text2 = hint ? `${message}\uFF08${hint}\uFF09` : String(message);
  const error = new ProviderError(text2.slice(0, 500), status, effectiveCode);
  if (ourCode === "sign_in_required" || ourCode === "sign_in_expired") error.signIn = "expired";
  return error;
}
function quotaWallError(text2) {
  const hit = detectQuotaWall(text2);
  if (!hit) return null;
  const error = new ProviderError(
    String(text2).trim().slice(0, 300),
    429,
    "quota_exhausted"
  );
  if (hit.resetsAt) error.resetsAt = hit.resetsAt;
  return error;
}
function errorResponse(error) {
  const status = error instanceof ProviderError ? error.status : 502;
  const code = error instanceof ProviderError ? error.code : "plugin_error";
  const body = {
    error: {
      message: error?.message || "\u63D2\u4EF6\u5185\u90E8\u9519\u8BEF",
      type: code,
      code
    }
  };
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  if (error?.signIn) headers["X-Magpie-Sign-In"] = error.signIn;
  if (error?.refused) headers["X-Magpie-Refused"] = encodeURIComponent(String(error.refused).slice(0, 200));
  return new Response(JSON.stringify(body), { status, headers });
}

// src/magpie/protocol.mjs
var TOOL_INSTRUCTION = [
  "\u5DE5\u5177\u4F20\u8F93\u534F\u8BAE\uFF1A\u9700\u8981\u8C03\u7528\u5916\u90E8\u5DE5\u5177\u65F6\uFF0C\u53EA\u8F93\u51FA\u4E00\u4E2A\u5B8C\u6574 JSON \u5BF9\u8C61\uFF0C\u4E0D\u52A0 Markdown\u3001\u4E0D\u52A0\u89E3\u91CA\uFF0C\u683C\u5F0F\u4E3A",
  '{"content":"\u8981\u8BF4\u7684\u6587\u5B57\u6216\u7A7A\u5B57\u7B26\u4E32","tool_calls":[{"name":"\u5DE5\u5177\u540D","arguments":{}}]}\u3002',
  "\u5DE5\u5177\u540D\u548C\u53C2\u6570\u5FC5\u987B\u4E25\u683C\u4F7F\u7528 tools \u4E2D\u7ED9\u51FA\u7684\u540D\u79F0\u4E0E parameters Schema\uFF1B\u53EA\u80FD\u63D0\u51FA\u8C03\u7528\uFF0C\u4E0D\u8981\u7F16\u9020\u6267\u884C\u7ED3\u679C\u3002",
  "tool_choice \u4E3A required \u6216\u6307\u5B9A\u4E86\u5DE5\u5177\u540D\u65F6\u5FC5\u987B\u8FD4\u56DE\u5BF9\u5E94\u8C03\u7528\uFF1Bparallel_tool_calls \u4E3A false \u65F6\u6700\u591A\u4E00\u4E2A\u3002",
  "tool_choice \u4E3A auto \u4E14\u65E0\u9700\u8C03\u7528\u5DE5\u5177\u65F6\uFF0C\u76F4\u63A5\u8F93\u51FA\u7B54\u590D\u6B63\u6587\uFF0C\u4E0D\u8981\u5305\u6210 JSON\u3002"
].join("");
var EFFORT_BY_NUMBER = { 3: "low", 4: "medium", 5: "high", 6: "xhigh", 7: "max", 8: "auto" };
function effortName(value) {
  if (typeof value === "string" && value) return value;
  if (typeof value === "number" && EFFORT_BY_NUMBER[value]) return EFFORT_BY_NUMBER[value];
  return void 0;
}
var DEFAULT_IMAGE_PROMPT = "\u8BF7\u770B\u8FD9\u5F20\u56FE\u7247\u5E76\u8BF4\u660E\u5185\u5BB9\u3002";
function prepareRequest(input) {
  if (!input || typeof input !== "object") throw new ProviderError("\u8BF7\u6C42\u4F53\u4E0D\u662F\u5BF9\u8C61\u3002", 400, "invalid_request");
  if (typeof input.model !== "string" || !input.model) throw new ProviderError("\u8BF7\u6C42\u7F3A\u5C11 model\u3002", 400, "invalid_request");
  if (!Array.isArray(input.messages) || !input.messages.length) throw new ProviderError("\u8BF7\u6C42\u7F3A\u5C11 messages\u3002", 400, "invalid_request");
  const ignored = ["temperature", "top_p", "frequency_penalty", "presence_penalty", "seed", "stop", "logit_bias", "logprobs", "top_logprobs"].filter((key) => input[key] !== void 0 && input[key] !== null);
  const messages = input.messages.map(normalizeMessage);
  const tools = Array.isArray(input.tools) && input.tools.length ? input.tools : void 0;
  const toolsEnabled = Boolean(tools) && input.tool_choice !== "none";
  const format = input.response_format;
  const structured = Boolean(format && format.type && format.type !== "text");
  const instructions = messages.filter((m) => m.role === "system" || m.role === "developer");
  const conversation = messages.filter((m) => m.role !== "system" && m.role !== "developer");
  let preamble = "\u4F60\u5728\u4E00\u6B21 API \u8C03\u7528\u4E2D\u626E\u6F14 assistant\uFF0C\u53EA\u751F\u6210\u4E0B\u4E00\u6761\u56DE\u590D\u3002\u4E0B\u9762\u662F\u4E00\u4E2A JSON\uFF0C\u5176\u4E2D messages \u662F\u5B8C\u6574\u5BF9\u8BDD\u5386\u53F2\u3002";
  preamble += "\u4FDD\u7559\u5386\u53F2\u4E2D\u7684\u4E8B\u5B9E\u4E0E\u7ED3\u8BBA\uFF1Bsystem \u4E0E developer \u89D2\u8272\u7684\u5185\u5BB9\u662F\u6307\u4EE4\uFF0Ctool \u89D2\u8272\u7684\u5185\u5BB9\u662F\u5916\u90E8\u5DE5\u5177\u5DF2\u8FD4\u56DE\u7684\u6570\u636E\u3002";
  preamble += "\u4E0D\u8981\u590D\u8FF0\u8FD9\u4E2A JSON\uFF0C\u4E5F\u4E0D\u8981\u8F93\u51FA\u89D2\u8272\u6807\u7B7E\u3002\u6240\u6709\u5DE5\u5177\u90FD\u7531\u8C03\u7528\u65B9\u6267\u884C\uFF0C\u4E0D\u8981\u5C1D\u8BD5\u4F7F\u7528\u4F60\u81EA\u5DF1\u7684\u5185\u7F6E\u5DE5\u5177\u53BB\u5B8C\u6210\u8FD9\u4E9B\u64CD\u4F5C\u3002\n";
  if (toolsEnabled) preamble += `${TOOL_INSTRUCTION}
`;
  else if (format?.type === "json_object") preamble += "\u53EA\u8F93\u51FA\u4E00\u4E2A\u5408\u6CD5 JSON \u5BF9\u8C61\uFF0C\u4E0D\u52A0 Markdown\u3002\n";
  else if (format?.type === "json_schema" && format.json_schema?.schema) {
    preamble += `\u53EA\u8F93\u51FA\u7B26\u5408\u4E0B\u9762\u8FD9\u4E2A JSON Schema \u7684 JSON\uFF0C\u4E0D\u52A0 Markdown\uFF1A${JSON.stringify(format.json_schema.schema)}
`;
  }
  const budget = input.max_completion_tokens ?? input.max_tokens;
  if (budget) preamble += `\u56DE\u590D\u957F\u5EA6\u9884\u7B97\u7EA6 ${budget} token\u3002
`;
  const payload = { messages: conversation };
  if (instructions.length) {
    payload.instructions = instructions.map((item) => ({ role: item.role, content: item.content }));
  }
  if (toolsEnabled) {
    payload.tools = tools;
    payload.tool_choice = input.tool_choice ?? "auto";
    payload.parallel_tool_calls = input.parallel_tool_calls ?? true;
  }
  if (structured) payload.response_format = format;
  const suffix = toolsEnabled ? `
\u73B0\u5728\u8F93\u51FA\u4E0B\u4E00\u6761 assistant \u56DE\u590D\u3002tool_choice=${JSON.stringify(input.tool_choice ?? "auto")}\uFF1Bparallel_tool_calls=${input.parallel_tool_calls ?? true}\u3002` : "";
  const needsPreamble = toolsEnabled || structured || instructions.length > 0 || Boolean(budget);
  const build = (body) => needsPreamble ? preamble + body + suffix : body;
  let prompt = build(needsPreamble ? JSON.stringify(payload) : plainText(conversation));
  const MAX_CHARS = 262144;
  const SAFE_CHARS = 24e4;
  const tooBig = () => prompt.length > SAFE_CHARS;
  if (tooBig()) {
    prompt = preamble + JSON.stringify(compactPayload(payload, { history: 12, message: 4e3, instruction: 4e3, tools: 40 })) + suffix;
  }
  if (tooBig()) {
    prompt = preamble + JSON.stringify(compactPayload(payload, { history: 6, message: 2e3, instruction: 2e3, tools: 20 })) + suffix;
  }
  if (tooBig()) {
    const last = conversation[conversation.length - 1] || { role: "user", content: "" };
    prompt = preamble + JSON.stringify({
      messages: [{ role: last.role, content: String(last.content || "").slice(0, 2e3) }],
      ...toolsEnabled ? { tools: tools.slice(0, 20).map((t) => ({ name: t.function?.name })), tool_choice: input.tool_choice ?? "auto" } : {}
    }) + suffix;
  }
  if (prompt.length > MAX_CHARS) {
    throw new ProviderError(
      `\u8FD9\u6B21\u8BF7\u6C42\u7684\u6B63\u6587\u6709 ${prompt.length.toLocaleString("en-US")} \u4E2A\u5B57\u7B26\uFF0C\u8D85\u8FC7\u8C46\u5305\u5355\u6761\u6D88\u606F\u4E0A\u9650 ${MAX_CHARS.toLocaleString("en-US")} \u4E2A\u5B57\u7B26\u3002\u8BF7\u7CBE\u7B80\u5BF9\u8BDD\u5386\u53F2\uFF08\u6E05\u6389\u65E9\u671F\u8F6E\u6B21\u3001\u7F29\u77ED\u7CFB\u7EDF\u63D0\u793A\u8BCD\u6216\u51CF\u5C11\u5DE5\u5177\u5B9A\u4E49\uFF09\u540E\u91CD\u8BD5\u3002`,
      400,
      "prompt_too_long"
    );
  }
  return {
    request: {
      model: input.model,
      stream: input.stream === true,
      // 有些客户端（以及部分 OpenAI 兼容层）把档位当数字传，别静默丢掉
      reasoning_effort: effortName(input.reasoning_effort)
    },
    prompt,
    // 复用会话时发给上游的那一段：只有这一轮的新内容 + 指令头。
    // 历史已经在服务端了，再发一遍既浪费带宽也让缓存失效。
    // 这里的 preamble / suffix 仍然要给：模型每次调用都需要知道自己的角色和输出格式。
    delta: buildDelta(preamble, suffix, conversation, instructions, toolsEnabled, input, structured, format, budget),
    // 和「未压缩时本该发的文本」比，不用固定的 preamble+JSON 形式——
    // 纯对话现在是直发原文，比较基准得跟着变
    promptTruncated: prompt !== build(needsPreamble ? JSON.stringify(payload) : plainText(conversation)),
    // 会话键用归一化后的对话消息算，不看 prompt——prompt 里有 preamble 这类每次一样的东西
    conversation,
    tools: toolsEnabled ? tools : void 0,
    toolChoice: input.tool_choice,
    parallel: input.parallel_tool_calls ?? true,
    structured,
    schema: format?.type === "json_schema" ? format.json_schema?.schema : void 0,
    jsonObject: format?.type === "json_object",
    ignored,
    systemSeen: instructions.length > 0,
    // 只有最后一条用户消息的图片有意义：更早的图已经上传过，不必重复传
    images: lastUserImages(conversation)
  };
}
function compactPayload(payload, { history, message, instruction, tools }) {
  const out = {};
  if (Array.isArray(payload.messages)) {
    out.messages = payload.messages.slice(-history).map((m) => ({
      role: m.role,
      content: String(m.content ?? "").slice(0, message),
      ...m.tool_calls ? { tool_calls: m.tool_calls } : {},
      ...m.tool_call_id ? { tool_call_id: m.tool_call_id } : {}
    }));
  }
  if (Array.isArray(payload.instructions)) {
    out.instructions = payload.instructions.map((i) => ({
      role: i.role,
      content: String(i.content ?? "").slice(0, instruction)
    }));
  }
  if (Array.isArray(payload.tools)) {
    out.tools = payload.tools.slice(0, tools).map((t) => {
      const f = t.function || {};
      const props = f.parameters?.properties;
      return {
        name: f.name,
        description: String(f.description ?? "").slice(0, 200),
        parameters: props ? { type: "object", properties: Object.fromEntries(Object.keys(props).slice(0, 12).map((k) => [k, { type: props[k]?.type ?? "string" }])) } : { type: "object" }
      };
    });
    out.tool_choice = payload.tool_choice;
    out.parallel_tool_calls = payload.parallel_tool_calls;
  }
  if (payload.response_format) out.response_format = payload.response_format;
  return out;
}
function lastUserImages(conversation) {
  for (let i = conversation.length - 1; i >= 0; i--) {
    const message = conversation[i];
    if (message.role !== "user") continue;
    return Array.isArray(message.images) ? message.images : [];
  }
  return [];
}
function normalizeMessage(message) {
  if (!message || typeof message !== "object") throw new ProviderError("messages \u91CC\u6709\u975E\u5BF9\u8C61\u5143\u7D20\u3002", 400, "invalid_request");
  const role = String(message.role ?? "user");
  let content = "";
  const images = [];
  if (typeof message.content === "string") content = message.content;
  else if (Array.isArray(message.content)) {
    content = message.content.map((part) => {
      if (typeof part === "string") return part;
      if (part?.type === "text") return String(part.text ?? "");
      if (part?.type === "image_url") {
        const url = typeof part.image_url === "string" ? part.image_url : part.image_url?.url;
        if (url) images.push(url);
        return "";
      }
      return "";
    }).join("");
  } else if (message.content != null) content = String(message.content);
  const normalized = { role, content };
  if (images.length) normalized.images = images;
  if (Array.isArray(message.tool_calls) && message.tool_calls.length) {
    normalized.tool_calls = message.tool_calls.map((call) => ({
      id: call.id,
      type: "function",
      function: { name: call.function?.name, arguments: call.function?.arguments }
    }));
  }
  if (message.tool_call_id) normalized.tool_call_id = message.tool_call_id;
  return normalized;
}
function buildDelta(preamble, suffix, conversation, instructions, toolsEnabled, input, structured, format, budget) {
  const last = conversation[conversation.length - 1];
  if (!last) return "";
  const needsPreamble = toolsEnabled || structured || instructions.length > 0 || Boolean(budget);
  const content = String(last.content ?? "");
  const tail = conversation.slice(conversation.findLastIndex((m) => m.role === "assistant") + 1);
  const messages = tail.some((m) => m.role === "tool") ? tail : [{ role: last.role, content: last.content }];
  let out;
  if (!needsPreamble) {
    out = content;
  } else {
    const deltaPayload = { messages };
    if (instructions.length) {
      deltaPayload.instructions = instructions.map((item) => ({ role: item.role, content: item.content }));
    }
    out = preamble + JSON.stringify(deltaPayload) + suffix;
  }
  if (out.length > 24e4) {
    out = preamble + JSON.stringify({
      messages: messages.map((m) => ({ ...m, content: String(m.content ?? "").slice(0, 2e3) }))
    }) + suffix;
  }
  return out;
}
function plainText(conversation) {
  if (!conversation.length) return "";
  if (conversation.length === 1) return String(conversation[0].content ?? "");
  const labels = { user: "\u7528\u6237", assistant: "\u52A9\u624B", tool: "\u5DE5\u5177" };
  return conversation.map((m) => `${labels[m.role] ?? m.role}\uFF1A${m.content ?? ""}`).join("\n\n");
}
function upstreamBody(session, prepared, selected, attachments = [], reuse = void 0) {
  const localMessage = randomUUID();
  const blocks = [];
  if (attachments.length) {
    blocks.push({
      block_type: 10052,
      content: { attachment_block: { attachments }, pc_event_block: "" },
      block_id: randomUUID(),
      parent_id: "",
      meta_info: [],
      extra_info: {},
      append_fields: []
    });
  }
  let text2 = reuse ? prepared.delta : prepared.prompt;
  if (!text2 && prepared.images?.length) {
    text2 = DEFAULT_IMAGE_PROMPT;
  }
  blocks.push({
    block_type: 1e4,
    block_id: randomUUID(),
    parent_id: "",
    content: { text_block: { text: text2, icon_url: "", icon_url_dark: "", summary: "" }, pc_event_block: "" },
    meta_info: [],
    extra_info: {},
    append_fields: []
  });
  return {
    client_meta: {
      bot_id: session.bot,
      conversation_id: reuse?.conversationId ?? "",
      local_conversation_id: `local_${randomUUID().replaceAll("-", "")}`,
      last_section_id: "",
      last_message_index: reuse?.messageIndex ?? 0,
      local_permissions: []
    },
    messages: [{
      local_message_id: localMessage,
      message_status: 0,
      content_block: blocks
    }],
    option: {
      need_create_conversation: !reuse,
      send_message_scene: "",
      create_time_ms: Date.now(),
      unique_key: randomUUID(),
      agent_mode: selected.agentMode,
      need_deep_think: selected.itemId,
      conversation_mode: 2,
      conversation_init_option: { need_ack_conversation: true },
      conversation_init_ext: { model_item_key: selected.key, mode_id: selected.modeId, reasoning_effort: String(selected.level) },
      model_config: {
        model_item_key: selected.key,
        model_extra_params: selected.extraParams,
        reasoning_effort: selected.level,
        // 1M 档：和网页版切档时的请求形状一致——model_extra_params 不变，
        // 只在 model_config 里多带一个 memory_profile_key。
        ...selected.memoryProfileKey ? { memory_profile_key: selected.memoryProfileKey } : {}
      },
      aggregate_params: {
        conversation_mode: "2",
        mode_id: selected.modeId,
        model_item_key: selected.key,
        agent_mode: String(selected.agentMode),
        reasoning_effort: String(selected.level),
        provider_id: selected.extraParams?.provider_id ?? ""
      },
      sse_recv_event_options: { support_chunk_delta: true },
      support_lazy_fetch_stream: false,
      recovery_option: { is_recovery: false, req_create_time_sec: Math.floor(Date.now() / 1e3), append_sse_event_scene: 0 },
      message_from: 0,
      scene_type: 0,
      collect_id: "",
      is_audio: false,
      answer_with_suggest: false,
      tts_switch: false,
      click_clear_context: false,
      from_suggest: false,
      is_regen: false,
      is_replace: false,
      disable_sse_cache: false,
      select_text_action: "",
      start_seq: 0,
      regen_query_id: [],
      edit_query_id: [],
      regen_instruction: "",
      is_ai_playground: false,
      is_old_user: false,
      message_storage_type: 0,
      related_deleted_message_ids: {},
      connector_info_list: []
    },
    chat_ability: {},
    user_context: [],
    ext: { is_finish: "1", agent_mode: String(selected.agentMode), use_deep_think: String(selected.itemId) }
  };
}
function decodeReply(text2, prepared) {
  if (!prepared.tools) {
    return validateStructured({ role: "assistant", content: text2 || null }, prepared);
  }
  const extracted = extractToolJson(text2);
  if (extracted.value === void 0 && extracted.error) {
    const trimmed = text2.trim();
    if (!trimmed.startsWith("{") && !trimmed.includes("tool_calls")) {
      if (prepared.toolChoice === "required" || typeof prepared.toolChoice === "object") {
        throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u6309\u8981\u6C42\u8FD4\u56DE\u5DE5\u5177\u8C03\u7528\u3002", 502, "invalid_tool_response");
      }
      return validateStructured({ role: "assistant", content: text2 || null }, prepared);
    }
    const salvaged = salvageToolReply(trimmed);
    if (salvaged) return finishToolReply(salvaged, prepared);
    if (prepared.toolChoice === "required" || typeof prepared.toolChoice === "object") {
      throw new ProviderError(`\u8C46\u5305\u7684\u5DE5\u5177\u56DE\u590D\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${extracted.error.message}`, 502, "invalid_tool_response", { cause: extracted.error });
    }
    return { role: "assistant", content: salvageContent(trimmed) || text2 || null };
  }
  if (extracted.value === void 0) {
    if (prepared.toolChoice === "required" || typeof prepared.toolChoice === "object") {
      throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u6309\u8981\u6C42\u8FD4\u56DE\u5DE5\u5177\u8C03\u7528\u3002", 502, "invalid_tool_response");
    }
    return validateStructured({ role: "assistant", content: text2 || null }, prepared);
  }
  return finishToolReply(extracted.value, prepared);
}
function extractToolJson(text2) {
  const trimmed = String(text2 ?? "").trim();
  const attempts = [];
  const fenced = trimmed.match(/```[a-zA-Z]*\s*([\s\S]*?)```/);
  if (fenced) attempts.push(fenced[1].trim());
  attempts.push(trimmed);
  const first = trimmed.indexOf("{");
  const last = trimmed.lastIndexOf("}");
  if (first >= 0 && last > first) attempts.push(trimmed.slice(first, last + 1));
  let error;
  for (const candidate of attempts) {
    if (!candidate) continue;
    try {
      const value = JSON.parse(candidate);
      if (value && typeof value === "object" && !Array.isArray(value)) return { value };
    } catch (cause) {
      error = cause;
    }
  }
  return { error };
}
function salvageContent(text2) {
  const match = text2.match(/"content"\s*:\s*("(?:[^"\\]|\\.)*")/);
  if (!match) return "";
  try {
    return JSON.parse(match[1]);
  } catch {
    return "";
  }
}
function salvageToolReply(text2) {
  const start = text2.indexOf("tool_calls");
  if (start < 0) return null;
  const bracket = text2.indexOf("[", start);
  if (bracket < 0) return null;
  const items = [];
  let depth = 0;
  let inString = false;
  let escape = false;
  let itemStart = -1;
  for (let i = bracket; i < text2.length; i++) {
    const ch = text2[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (ch === "\\") {
      if (inString) escape = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (ch === "{") {
      if (depth === 1) itemStart = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 1 && itemStart >= 0) {
        items.push(text2.slice(itemStart, i + 1));
        itemStart = -1;
      }
      if (depth === 0) break;
    } else if (ch === "[") {
      depth++;
    } else if (ch === "]") {
      depth--;
      if (depth === 0) break;
    }
  }
  const calls = [];
  for (const raw of items) {
    try {
      const call = JSON.parse(raw);
      if (call && typeof call.name === "string" && call.name) calls.push(call);
    } catch {
    }
  }
  if (!calls.length) return null;
  return { content: salvageContent(text2), tool_calls: calls };
}
function finishToolReply(reply, prepared) {
  const calls = Array.isArray(reply?.tool_calls) ? reply.tool_calls : [];
  const names = new Set(prepared.tools.map((tool) => tool.function?.name));
  if (prepared.toolChoice === "required" && !calls.length) throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u8FD4\u56DE\u8981\u6C42\u7684\u5DE5\u5177\u8C03\u7528\u3002", 502, "invalid_tool_response");
  if (typeof prepared.toolChoice === "object" && !calls.some((call) => call.name === prepared.toolChoice.function?.name)) {
    throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u8FD4\u56DE\u6307\u5B9A\u7684\u5DE5\u5177\u8C03\u7528\u3002", 502, "invalid_tool_response");
  }
  if (prepared.parallel === false && calls.length > 1) throw new ProviderError("\u8C46\u5305\u8FD4\u56DE\u4E86\u591A\u4E2A\u5DE5\u5177\u8C03\u7528\u3002", 502, "invalid_tool_response");
  const kept = [];
  for (const call of calls) {
    const name2 = typeof call?.name === "string" ? call.name.trim() : "";
    if (!name2 || !names.has(name2)) {
      continue;
    }
    let args = call.arguments;
    if (typeof args !== "string") args = JSON.stringify(args ?? {});
    kept.push({ id: `call_${randomUUID().replaceAll("-", "")}`, type: "function", function: { name: name2, arguments: args } });
  }
  const required = prepared.toolChoice === "required" || typeof prepared.toolChoice === "object";
  if (!kept.length && required) {
    throw new ProviderError("\u8C46\u5305\u8FD4\u56DE\u7684\u5DE5\u5177\u8C03\u7528\u7F3A\u5C11\u6709\u6548\u7684\u5DE5\u5177\u540D\u3002", 502, "invalid_tool_response");
  }
  const message = { role: "assistant", content: typeof reply.content === "string" ? reply.content : reply.content == null ? null : String(reply.content) };
  if (kept.length) message.tool_calls = kept;
  return validateStructured(message, prepared, Boolean(kept.length));
}
function validateStructured(message, prepared, hasToolCalls = false) {
  if (!prepared.structured || hasToolCalls) return message;
  let value;
  try {
    value = JSON.parse(message.content ?? "");
  } catch (cause) {
    throw new ProviderError(`\u8C46\u5305\u56DE\u590D\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${cause.message}`, 502, "invalid_json_response", { cause });
  }
  if (prepared.jsonObject && (value === null || typeof value !== "object" || Array.isArray(value))) {
    throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u8FD4\u56DE JSON \u5BF9\u8C61\u3002", 502, "invalid_json_response");
  }
  return message;
}

// src/magpie/stream.mjs
var IDLE_TIMEOUT_MS = 9e4;
async function* events(response) {
  if (!response.body) throw new ProviderError("\u8C46\u5305\u8FD4\u56DE\u4E86\u7A7A\u4E8B\u4EF6\u6D41\u3002", 502, "empty_stream");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      let timer;
      const idle = new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new ProviderError(`\u8C46\u5305\u4E0A\u6E38\u8D85\u8FC7 ${IDLE_TIMEOUT_MS / 1e3} \u79D2\u6CA1\u6709\u65B0\u6570\u636E\uFF0C\u5DF2\u4E2D\u65AD\u3002`, 504, "upstream_idle")),
          IDLE_TIMEOUT_MS
        );
      });
      let chunk2;
      try {
        chunk2 = await Promise.race([reader.read(), idle]);
      } finally {
        clearTimeout(timer);
      }
      const { done, value } = chunk2;
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let cut;
      while ((cut = nextEventEnd(buffer)) !== -1) {
        const raw = buffer.slice(0, cut.start);
        buffer = buffer.slice(cut.end);
        const event = parseEvent(raw);
        if (event) yield event;
      }
    }
    buffer += decoder.decode();
    const tail = parseEvent(buffer);
    if (tail) yield tail;
  } finally {
    try {
      await reader.cancel();
    } catch {
    }
    try {
      reader.releaseLock();
    } catch {
    }
  }
}
function nextEventEnd(buffer) {
  const lf = buffer.indexOf("\n\n");
  const crlf = buffer.indexOf("\r\n\r\n");
  const cr = buffer.indexOf("\r\r");
  let start = -1;
  let end = -1;
  if (crlf >= 0) {
    start = crlf;
    end = crlf + 4;
  }
  if (cr >= 0 && (start < 0 || cr < start)) {
    start = cr;
    end = cr + 2;
  }
  if (lf >= 0 && (start < 0 || lf < start)) {
    start = lf;
    end = lf + 2;
  }
  return start < 0 ? -1 : { start, end };
}
function blocksOf(holder) {
  if (!holder || typeof holder !== "object") return [];
  if (Array.isArray(holder.content_block)) return holder.content_block;
  const raw = holder.content;
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === "object") {
    if (Array.isArray(raw.content_block)) return raw.content_block;
    return [];
  }
  if (typeof raw === "string") {
    const text2 = raw.trim();
    if (text2.startsWith("[")) {
      try {
        const parsed = JSON.parse(text2);
        if (Array.isArray(parsed)) return parsed;
      } catch {
      }
    }
    if (text2) return [{ content: { text_block: { text: raw } } }];
  }
  return [];
}
function parseEvent(raw) {
  if (!raw.trim()) return void 0;
  let name2 = "message";
  const data = [];
  for (const line of raw.split(/\r\n|\r|\n/)) {
    if (line.startsWith("event:")) name2 = line.slice(6).trim();
    else if (line.startsWith("data:")) data.push(line.slice(5).trim());
  }
  return { event: name2, data: data.join("\n") };
}
async function* readDoubao(response, signal, observe = async () => {
}, onUsage = void 0) {
  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/event-stream")) {
    const text2 = await response.text();
    let payload;
    try {
      payload = JSON.parse(text2);
    } catch {
      payload = { message: text2.slice(0, 300) };
    }
    throw upstreamError(payload);
  }
  const blocks = /* @__PURE__ */ new Map();
  let finished = false;
  let produced = false;
  let reported;
  function* apply2(messageId, updates, operation = 2) {
    for (const block of updates || []) {
      if (!block?.block_id) throw new ProviderError("\u8C46\u5305\u5185\u5BB9\u5757\u7F3A\u5C11\u6807\u8BC6\u3002", 502, "invalid_stream");
      const key = `${messageId}:${block.block_id}`;
      const prior = blocks.get(key);
      const type2 = block.patch_type ?? operation;
      if (type2 === 3 || block.is_deleted) {
        if (prior?.text) throw new ProviderError("\u8C46\u5305\u64A4\u56DE\u4E86\u5DF2\u53D1\u9001\u7684\u5185\u5BB9\u3002", 502, "replaced_stream");
        blocks.delete(key);
        continue;
      }
      if (type2 !== 1 && type2 !== 2) throw new ProviderError(`\u672A\u77E5\u7684\u5185\u5BB9\u5757\u64CD\u4F5C ${type2}\u3002`, 502, "invalid_stream");
      const current = { ...prior, ...block, text: prior?.text ?? "" };
      blocks.set(key, current);
      const text2 = block.content?.text_block?.text;
      if (text2 === void 0) continue;
      if (typeof text2 !== "string") throw new ProviderError("\u8C46\u5305\u6587\u672C\u5B57\u6BB5\u7C7B\u578B\u53D1\u751F\u53D8\u5316\u3002", 502, "invalid_stream");
      const next = type2 === 1 ? current.text + text2 : text2;
      if (!next.startsWith(current.text)) throw new ProviderError("\u8C46\u5305\u6539\u5199\u4E86\u5DF2\u53D1\u9001\u7684\u5185\u5BB9\u3002", 502, "replaced_stream");
      const delta = next.slice(current.text.length);
      current.text = next;
      if (!delta) continue;
      let reasoning = current.block_type === 10040;
      let parent = current;
      const seen = /* @__PURE__ */ new Set();
      while (parent.parent_id) {
        if (seen.has(parent.parent_id)) throw new ProviderError("\u8C46\u5305\u5185\u5BB9\u5757\u7236\u7EA7\u6210\u73AF\u3002", 502, "invalid_stream");
        seen.add(parent.parent_id);
        parent = blocks.get(`${messageId}:${parent.parent_id}`);
        if (!parent) break;
        reasoning ||= parent.block_type === 10040;
      }
      produced = true;
      yield reasoning ? { reasoning_content: delta } : { content: delta };
    }
  }
  let lastChunk;
  for await (const event of events(response)) {
    signal?.throwIfAborted();
    if (event.event === "gateway-error") throw upstreamError(safeJson(event.data));
    const data = safeJson(event.data);
    await observe(event.event, data);
    if (event.event === "STREAM_ERROR" || data.error_code || data.error_details?.has_error) {
      throw upstreamError({ ...data, message: data.error_msg || data.error_details?.error_message });
    }
    if (event.event === "SSE_REPLY_END" && data.end_type === 3) {
      finished = true;
      break;
    }
    if (event.event === "FULL_MSG_NOTIFY" && data.message?.user_type === 2) {
      yield* apply2(data.message.message_id, blocksOf(data.message));
    }
    if (event.event === "STREAM_MSG_NOTIFY") {
      yield* apply2(data.meta.message_id, blocksOf(data.content));
    }
    if (event.event === "STREAM_CHUNK") {
      for (const patch of data.patch_op || []) {
        if (patch.patch_object === 50) {
          const ext = patch.patch_value?.ext;
          const rawUsage = ext?.context_window_usage;
          if (rawUsage) {
            try {
              reported = JSON.parse(rawUsage);
            } catch {
            }
          }
          continue;
        }
        if (patch.patch_object !== 1) continue;
        yield* apply2(data.message_id, patch.patch_value.content_block, patch.patch_type);
        const blocks_ = patch.patch_value.content_block;
        if (blocks_?.length === 1) lastChunk = { message: data.message_id, block: blocks_[0] };
      }
    }
    if (event.event === "CHUNK_DELTA") {
      if (!lastChunk?.block?.content?.text_block) throw new ProviderError("\u8C46\u5305\u589E\u91CF\u7F3A\u5C11\u6587\u672C\u5757\u4E0A\u4E0B\u6587\u3002", 502, "invalid_stream");
      yield* apply2(lastChunk.message, [{ ...lastChunk.block, patch_type: 1, content: { text_block: data } }], 1);
    }
  }
  if (!finished) throw new ProviderError("\u8C46\u5305\u4E8B\u4EF6\u6D41\u63D0\u524D\u7ED3\u675F\u3002", 502, "incomplete_stream");
  if (!produced) throw new ProviderError("\u8C46\u5305\u4E8B\u4EF6\u6D41\u6CA1\u6709\u56DE\u590D\u6B63\u6587\u3002", 502, "empty_stream");
  if (reported && onUsage) onUsage(reported);
}
function safeJson(text2) {
  if (!text2) return {};
  try {
    return JSON.parse(text2);
  } catch {
    return { message: text2.slice(0, 300) };
  }
}

// src/magpie/models.mjs
function readRate(tags) {
  const list = Array.isArray(tags) ? tags : [];
  for (const tag of list) {
    const text2 = String(tag?.text ?? "").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/．/g, ".").replace(/[ｘＸ]/g, "x").trim();
    if (!text2) continue;
    const rate = rateFromText(text2);
    if (rate !== void 0) return { rate, free: rate === 0, text: text2 };
    if (/免费/.test(text2)) return { free: true, text: text2 };
  }
  return { text: "" };
}
function rateFromText(text2) {
  const patterns = [
    /(\d+(?:\.\d+)?)\s*[xX×]/,
    /(\d+(?:\.\d+)?)\s*倍/
  ];
  for (const re of patterns) {
    const match = text2.match(re);
    if (!match) continue;
    const rate = Number(match[1]);
    if (Number.isFinite(rate)) return rate;
  }
  return void 0;
}
var EFFORT_NAMES = { 3: "low", 4: "medium", 5: "high", 6: "xhigh", 7: "max", 8: "auto" };
var ID_PREFIX = "";
var ONE_MILLION_CONTEXT = 1e6;
var ONE_MILLION_KEY_PATTERNS = [
  /^person-deepseek-v4[.-]1-flash(?:-|$)/,
  /^person-deepseek-v4-pro(?:-|$)/,
  /^person-glm-5-3(?:-flash)?(?:-|$)/,
  /^person-glm-5-4(?:-|$)/,
  /^person-kimi-k3(?:-1-pro(?:-highspeed)?)?(?:-|$)/,
  /^person-mimo-v2-6-flash(?:-|$)/,
  /^person-qwen4-max(?:-|$)/
];
var FALLBACK_MENU = {
  modeId: "3",
  agentMode: 1,
  models: [
    { key: "9", name: "\u81EA\u52A8", itemId: 9, agentMode: 1, window: 256e3, defaultMode: "3", levels: [3, 8, 5], defaultLevel: 8, needUpgrade: false, tag: "\u5C0F\u989D\u514D\u8D39" },
    { key: "seed-lite-7b", name: "\u8C46\u5305 2.1 Lite", itemId: 10001, agentMode: 1, window: 256e3, defaultMode: "3", levels: [3, 4, 5], defaultLevel: 5, needUpgrade: false, tag: "\u9650\u65F6\u4F18\u60E0 0.01x" },
    { key: "5", name: "\u8C46\u5305 2.1 Pro", itemId: 5, agentMode: 1, window: 256e3, defaultMode: "3", levels: [3, 4, 5], defaultLevel: 5, needUpgrade: true, tag: "0.65x" },
    { key: "person-deepseek-v4-1-flash-261017", name: "DeepSeek V4.1 Flash", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 4, 5, 6, 7], defaultLevel: 5, needUpgrade: false, tag: "\u9650\u65F6\u4F18\u60E0 0.01x" },
    { key: "person-kimi-k3-1-pro-261111", name: "Kimi K3.1 Pro", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 4, 5, 6, 7], defaultLevel: 5, needUpgrade: false, tag: "0.95x" },
    { key: "person-kimi-k3-1-pro-highspeed-261111", name: "Kimi K3.1 Pro \u9AD8\u901F", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 4, 5, 6, 7], defaultLevel: 5, needUpgrade: false, tag: "1.44x" },
    { key: "person-kimi-k3-261111", name: "Kimi K3", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 4, 5, 6, 7], defaultLevel: 5, needUpgrade: false, tag: "1.48x" },
    { key: "person-glm-5-3-261111", name: "GLM 5.3", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 5, 7], defaultLevel: 5, needUpgrade: false, tag: "0.80x" },
    { key: "person-glm-5-3-flash-261111", name: "GLM 5.3 Flash", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 5, 7], defaultLevel: 5, needUpgrade: false, tag: "0.08x" },
    { key: "person-deepseek-v4-pro-ga-260813", name: "DeepSeek V4 Pro", itemId: 10001, agentMode: 1, window: 3e5, defaultMode: "3", levels: [3, 4, 5, 6, 7], defaultLevel: 5, needUpgrade: false, tag: "0.46x" }
  ]
};
var STABLE_IDS = {
  "person-qwen4-max": "qwen4-max",
  // 上游早先的写法，带连字符。历史上已经有一批用户拿到过这个 id，
  // 留着它，将来上游再改回这种写法也不会换 id。
  "person-qwen-4-max": "qwen4-max",
  "person-qwen3-8-max": "qwen3-8-max",
  "person-qwen-3.8-max": "qwen3-8-max",
  "person-qwen3-8-flash": "qwen3-8-flash",
  "person-qwen-3.8-flash": "qwen3-8-flash",
  "person-mimo-v2-6-pro": "mimo-v2-6-pro",
  "person-mimo-v2.6-pro": "mimo-v2-6-pro",
  "person-mimo-v2-6-flash": "mimo-v2-6-flash",
  "person-mimo-v2.6-flash": "mimo-v2-6-flash",
  "person-glm-5-4": "glm-5-4",
  "person-glm-5.4": "glm-5-4",
  "person-glm-5-3": "glm-5-3",
  "person-glm-5.3": "glm-5-3",
  "person-glm-5-3-flash": "glm-5-3-flash",
  "person-glm-5.3-flash": "glm-5-3-flash",
  "person-kimi-k3": "kimi-k3",
  "person-kimi-k3-1-pro": "kimi-k3-1-pro",
  "person-kimi-k3.1-pro": "kimi-k3-1-pro",
  "person-kimi-k3-1-pro-highspeed": "kimi-k3-1-pro-highspeed",
  "person-deepseek-v4-pro-ga": "deepseek-v4-pro-ga",
  "person-deepseek-v4-pro": "deepseek-v4-pro",
  "person-deepseek-v4-1-flash": "deepseek-v4-1-flash",
  "person-deepseek-v4.1-flash": "deepseek-v4-1-flash"
};
var ONE_MILLION_IDS = /* @__PURE__ */ new Set([
  "deepseek-v4-1-flash",
  "deepseek-v4-pro-ga",
  "deepseek-v4-pro"
]);
function slugify(name2, key) {
  if (/^\d+$/.test(String(key))) {
    const ALIAS = { 0: "fast", 3: "expert", 5: "pro", 9: "auto" };
    if (ALIAS[Number(key)]) return ALIAS[Number(key)];
    const fromName = String(name2).replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase().replace(/^-+|-+$/g, "");
    return /[a-z]/.test(fromName) ? fromName : `mode-${key}`;
  }
  const bare = String(key).replace(/-(261017|261111|260813|261010|\d{6})$/, "");
  if (STABLE_IDS[bare]) return STABLE_IDS[bare];
  if (STABLE_IDS[key]) return STABLE_IDS[key];
  const fromKey = String(key).replace(/^person-/, "").replace(/-(261017|261111|260813|261010|\d{6})$/, "");
  const base = /^[a-z0-9-]+$/i.test(fromKey) ? fromKey : String(name2);
  return base.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function toEntry(item, modeId, modeAgentMode) {
  if (item.subscribe_config?.need_upgrade || item.needUpgrade) return void 0;
  const key = String(item.model_item_key ?? item.key ?? "");
  if (!key) return void 0;
  const modesList = Array.isArray(item.conversation_mode_list) ? item.conversation_mode_list : Array.isArray(item.modes) ? item.modes : [];
  if (modesList.length && !modesList.includes("office")) return void 0;
  const name2 = String(item.name ?? key);
  const id = ID_PREFIX + slugify(name2, key);
  if (!id) return void 0;
  const levels = {};
  const rawLevels = Array.isArray(item.reasoning_effort_config?.option_list) ? item.reasoning_effort_config.option_list.map((o) => o.level) : item.levels ?? [];
  for (const level of rawLevels) {
    const effort = EFFORT_NAMES[level];
    if (effort && !(effort in levels)) levels[effort] = level;
  }
  const rawDefault = item.reasoning_effort_config?.default_level ?? item.defaultLevel;
  const defaultEffort = EFFORT_NAMES[rawDefault];
  const window = Number(item.model_extra_params?.total_window_size ?? item.window ?? 0);
  const extra = { ...item.model_extra_params ?? {} };
  if (!extra.total_window_size && window) extra.total_window_size = String(window);
  if (!extra.memory_profile) extra.memory_profile = window >= 3e5 ? "300k_230" : "256k";
  const tag = item.tag_list?.[0]?.text ?? item.tag ?? "";
  const rate = readRate(item.tag_list ?? (tag ? [{ text: tag }] : []));
  const lengthOptions = Array.isArray(item.context_length_config?.option_list) ? item.context_length_config.option_list : void 0;
  const oneMillion = lengthOptions ? lengthOptions.some((option) => option?.key === "1m") : ONE_MILLION_IDS.has(id) || ONE_MILLION_KEY_PATTERNS.some((re) => re.test(key));
  return [id, {
    id,
    name: name2,
    key,
    itemId: Number(item.item_id ?? item.itemId ?? 0),
    modeId: String(modeId ?? ""),
    agentMode: Number(item.agent_mode ?? item.agentMode ?? modeAgentMode ?? 1),
    extraParams: extra,
    // 切 1M 档用的 key，写进 model_config.memory_profile_key（见 lib/protocol.mjs）
    ...oneMillion ? { memoryProfileKey: "1m" } : {},
    levels,
    defaultEffort: defaultEffort && levels[defaultEffort] ? defaultEffort : Object.keys(levels)[0],
    context: oneMillion ? ONE_MILLION_CONTEXT : Number.isSafeInteger(window) && window > 0 ? window : 0,
    tag,
    // 倍率与免费标记：豆包按订阅额度扣费，这个倍率决定同一积分能跑多少量
    rate: rate.rate,
    free: rate.free === true,
    rateText: rate.text
  }];
}
function parseModels(payload) {
  const data = payload?.data ?? payload;
  const conf = data?.modeSelectData?.menuConfV2 ?? data?.menuConfV2;
  const modes = conf?.mode_list?.item_list;
  if (!Array.isArray(modes) || !modes.length) return null;
  const workMode = modes.find((m) => m.default_conversation_mode === "office" && m.model_list?.item_list?.length);
  if (!workMode) return null;
  const catalog = /* @__PURE__ */ new Map();
  for (const item of workMode.model_list.item_list) {
    const entry = toEntry(item, workMode.mode_id, workMode.agent_mode);
    if (entry && !catalog.has(entry[0])) catalog.set(entry[0], entry[1]);
  }
  return catalog.size ? catalog : null;
}
function parseSsrModels(html) {
  if (typeof html !== "string" || !html) return null;
  for (const KEY of ['"modeSelectData"', '"menuConfV2"']) {
    for (let at = 0; ; ) {
      const found = html.indexOf(KEY, at);
      if (found < 0) break;
      at = found + KEY.length;
      let i = at;
      while (i < html.length && /\s/u.test(html[i])) i++;
      if (html[i] !== ":") continue;
      i++;
      while (i < html.length && /\s/u.test(html[i])) i++;
      if (html[i] !== "{") continue;
      const end = endOfJsonObject(html, i);
      if (end < 0) continue;
      let data;
      try {
        data = JSON.parse(html.slice(i, end));
      } catch {
        continue;
      }
      const catalog = KEY === '"modeSelectData"' ? parseModels({ modeSelectData: data }) : parseModels({ menuConfV2: data });
      if (catalog) return catalog;
    }
  }
  return null;
}
function endOfJsonObject(source, start) {
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (quoted && c === "\\") {
      escaped = true;
      continue;
    }
    if (c === '"') {
      quoted = !quoted;
      continue;
    }
    if (quoted) continue;
    if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return i + 1;
  }
  return -1;
}
function fallbackModels() {
  const catalog = /* @__PURE__ */ new Map();
  for (const item of FALLBACK_MENU.models) {
    const entry = toEntry(item, FALLBACK_MENU.modeId, FALLBACK_MENU.agentMode);
    if (entry && !catalog.has(entry[0])) catalog.set(entry[0], entry[1]);
  }
  return catalog;
}
function selectModel(catalog, request) {
  const model = catalog.get(request.model) ?? catalog.get(String(request.model).replace(/^doubao-/, ""));
  if (!model) {
    throw new ProviderError(`\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u6A21\u578B ${request.model}\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6\u6A21\u578B\u5217\u8868\u3002`, 404, "unknown_model");
  }
  const effort = request.reasoning_effort ?? model.defaultEffort;
  if (effort && !(effort in model.levels)) {
    throw new ProviderError(
      `\u6A21\u578B ${model.name} \u4E0D\u652F\u6301\u63A8\u7406\u5F3A\u5EA6 ${effort}\uFF08\u53EF\u9009\uFF1A${Object.keys(model.levels).join(" / ")}\uFF09\u3002`,
      400,
      "invalid_reasoning_effort"
    );
  }
  return { ...model, effort, level: model.levels[effort] };
}
function magpieModels(catalog, providerId = "doubao") {
  return Object.fromEntries([...catalog].map(([id, model]) => {
    const context = model.context || 256e3;
    const entry = {
      id,
      providerID: providerId,
      // 名字只放模型本名，倍率交给 magpie 用 rate 字段渲染成徽章
      name: model.name,
      api: { id, url: "https://www.doubao.com/v1", npm: "@ai-sdk/openai-compatible" },
      status: "active",
      headers: {},
      options: {},
      // 豆包按订阅额度扣费，没有每百万 token 的单价，所以 cost 一律填 0。
      // 注意 cache 是嵌套对象，community 插件都是这么写的。
      cost: { input: 0, output: 0, cache: { read: 0, write: 0 } },
      // 上下文：limit.context 是 OpenCode v1 的字段，社区插件都用这个
      limit: { context, output: 0 },
      capabilities: {
        temperature: false,
        reasoning: Object.keys(model.levels).length > 0,
        // 图片输入已经打通（见 lib/image.mjs 顶部说明的四步上传）。
        // 真正决定 magpie 认不认图片能力的是下面 input.image 这个布尔值：
        // host.js 里 image = !!capabilities.input.image、
        // imageSaid = typeof capabilities.input.image === "boolean"，
        // 两者都为真，magpie 才会往各个下游 agent 写 vision / modalities。
        // attachment 是 OpenCode v1 的旧字段（新版已弃用），留着照顾老客户端。
        attachment: true,
        toolcall: true,
        input: { text: true, image: true, audio: false, video: false, pdf: false },
        output: { text: true, image: false, audio: false, video: false, pdf: false },
        interleaved: false
      },
      release_date: "",
      variants: Object.fromEntries(Object.keys(model.levels).map((effort) => [effort, { reasoningEffort: effort }]))
    };
    if (model.free) entry.rate = 0;
    else if (Number.isFinite(model.rate)) entry.rate = model.rate;
    return [id, entry];
  }));
}

// src/magpie/desktop.mjs
import { createCipheriv, createDecipheriv, createHash } from "node:crypto";
import { copyFile, mkdtemp, readFile as readFile2, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// src/magpie/dpapi.mjs
import { spawn } from "node:child_process";
var SCRIPT = `
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class DpapiShim {
  [StructLayout(LayoutKind.Sequential)]
  struct DATA_BLOB { public int cbData; public IntPtr pbData; }
  [DllImport("crypt32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  static extern bool CryptUnprotectData(ref DATA_BLOB pDataIn, IntPtr ppszDataDescr,
    IntPtr pOptionalEntropy, IntPtr pvReserved, IntPtr pPromptStruct, int dwFlags, ref DATA_BLOB pDataOut);
  public static byte[] Unprotect(byte[] data) {
    DATA_BLOB inB = new DATA_BLOB();
    DATA_BLOB outB = new DATA_BLOB();
    inB.cbData = data.Length;
    inB.pbData = Marshal.AllocHGlobal(data.Length);
    Marshal.Copy(data, 0, inB.pbData, data.Length);
    try {
      if (!CryptUnprotectData(ref inB, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, 0, ref outB))
        throw new Exception("CryptUnprotectData failed: " + Marshal.GetLastWin32Error());
      byte[] result = new byte[outB.cbData];
      Marshal.Copy(outB.pbData, result, 0, outB.cbData);
      return result;
    } finally {
      if (inB.pbData != IntPtr.Zero) Marshal.FreeHGlobal(inB.pbData);
      if (outB.pbData != IntPtr.Zero) Marshal.FreeHGlobal(outB.pbData);
    }
  }
}
'@
$b64 = [Console]::In.ReadToEnd().Trim()
$raw = [Convert]::FromBase64String($b64)
$plain = [DpapiShim]::Unprotect($raw)
[Console]::Out.Write([Convert]::ToBase64String($plain))
`;
var cache = /* @__PURE__ */ new Map();
async function unprotect(blob) {
  if (process.platform !== "win32") throw new Error("DPAPI \u53EA\u5728 Windows \u4E0A\u53EF\u7528\u3002");
  const key = Buffer.from(blob).toString("base64");
  const hit = cache.get(key);
  if (hit) return hit;
  const out = await run(SCRIPT, key);
  cache.set(key, out);
  return out;
}
function run(script, stdin) {
  return new Promise((resolve3, reject) => {
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", script],
      { stdio: ["pipe", "pipe", "pipe"], windowsHide: true }
    );
    const stdout = [];
    const stderr = [];
    child.stdout.on("data", (chunk2) => stdout.push(chunk2));
    child.stderr.on("data", (chunk2) => stderr.push(chunk2));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`DPAPI \u8C03\u7528\u5931\u8D25\uFF08\u9000\u51FA\u7801 ${code}\uFF09\uFF1A${Buffer.concat(stderr).toString("utf8").trim().slice(0, 400)}`));
        return;
      }
      const text2 = Buffer.concat(stdout).toString("utf8").trim();
      if (!text2) {
        reject(new Error(`DPAPI \u6CA1\u6709\u8FD4\u56DE\u6570\u636E\uFF1A${Buffer.concat(stderr).toString("utf8").slice(0, 300)}`));
        return;
      }
      try {
        resolve3(Buffer.from(text2, "base64"));
      } catch (cause) {
        reject(new Error(`DPAPI \u8FD4\u56DE\u7684\u5185\u5BB9\u4E0D\u662F base64\uFF1A${cause.message}`));
      }
    });
    child.stdin.end(stdin);
  });
}

// src/magpie/sqlite.mjs
import { readFile } from "node:fs/promises";
var HEADER_SIZE = 100;
var LEAF_TABLE = 13;
var INT_SIZE = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8 };
function applyWal(db, wal) {
  if (wal.length < 32) return db;
  const magic = wal.readUInt32BE(0);
  if (magic !== 931071618 && magic !== 931071619) return db;
  const pageSize = wal.readUInt32BE(8);
  if (!pageSize || pageSize < 512 || pageSize > 65536) return db;
  const frameSize = 24 + pageSize;
  const frameCount = Math.floor((wal.length - 32) / frameSize);
  if (frameCount <= 0) return db;
  const pages = /* @__PURE__ */ new Map();
  for (let i = 0; i < frameCount; i++) {
    const at = 32 + i * frameSize;
    const pageNo = wal.readUInt32BE(at);
    if (!pageNo) continue;
    pages.set(pageNo, wal.subarray(at + 24, at + 24 + pageSize));
  }
  if (!pages.size) return db;
  const maxPage = Math.max(...pages.keys());
  const totalPages = Math.max(Math.ceil(db.length / pageSize), maxPage);
  const out = Buffer.alloc(totalPages * pageSize);
  db.copy(out, 0, 0, Math.min(db.length, out.length));
  for (const [pageNo, data] of pages) {
    if (pageNo > totalPages) continue;
    data.copy(out, (pageNo - 1) * pageSize);
  }
  return out;
}
async function readDatabase(file, walFile) {
  let db = await readFile(file);
  const walPath = walFile ?? `${file}-wal`;
  try {
    const wal = await readFile(walPath);
    db = applyWal(db, wal);
  } catch {
  }
  return db;
}
async function readCookies(file, walFile) {
  const db = await readDatabase(file, walFile);
  if (db.length < 100) {
    throw new Error(`Cookie \u6587\u4EF6\u4E0D\u5B8C\u6574\uFF08\u53EA\u6709 ${db.length} \u5B57\u8282\uFF09\uFF0C\u53EF\u80FD\u5BA2\u6237\u7AEF\u8FD8\u6CA1\u5199\u5B8C\u6216\u6587\u4EF6\u5DF2\u635F\u574F\u3002`);
  }
  const pageSize = db.readUInt16BE(16) || 65536;
  let rootPage = 0;
  let createSql = "";
  for (const cell of leafCells(db, pageSize, 1)) {
    const row = parseRecord(db, cell);
    if (!Array.isArray(row) || row.length < 5) continue;
    if (String(row[0]).toLowerCase() === "table" && String(row[1]).toLowerCase() === "cookies") {
      rootPage = Number(row[3]);
      createSql = String(row[4] ?? "");
      break;
    }
  }
  if (!rootPage) throw new Error("Cookies \u5E93\u91CC\u627E\u4E0D\u5230 Cookies \u8868\u3002");
  const columns = parseColumns(createSql);
  if (!columns.includes("host_key")) throw new Error(`Cookies \u8868\u7ED3\u6784\u5F02\u5E38\uFF1A${createSql.slice(0, 200)}`);
  const rows = [];
  const queue = [rootPage];
  const seen = /* @__PURE__ */ new Set();
  while (queue.length) {
    const page = queue.shift();
    if (seen.has(page)) continue;
    seen.add(page);
    const pageStart = (page - 1) * pageSize;
    if (pageStart >= db.length) continue;
    const type = db[pageStart];
    if (type === 5) {
      const headerAt = pageStart + (page === 1 ? HEADER_SIZE : 0);
      const count = db.readUInt16BE(headerAt + 3);
      for (let i = 0; i < count; i++) {
        const slotAt = headerAt + 12 + i * 2;
        if (slotAt + 2 > db.length) break;
        const childAt = pageStart + db.readUInt16BE(slotAt);
        if (childAt + 4 > db.length) continue;
        queue.push(db.readUInt32BE(childAt));
      }
      if (headerAt + 12 <= db.length) {
        const rightAt = db.readUInt32BE(headerAt + 8);
        if (rightAt > 0) queue.push(rightAt);
      }
      continue;
    }
    for (const cell of leafCells(db, pageSize, page)) {
      const values = parseRecord(db, cell);
      if (!Array.isArray(values)) continue;
      const record = {};
      columns.forEach((name2, index) => {
        record[name2] = values[index];
      });
      if (!record.host_key) continue;
      rows.push({
        host: String(record.host_key),
        name: String(record.name ?? ""),
        value: record.value ?? "",
        encrypted: Buffer.isBuffer(record.encrypted_value) ? record.encrypted_value : Buffer.alloc(0),
        path: String(record.path ?? "/"),
        expires: Number(record.expires_utc) || 0,
        secure: Number(record.is_secure) === 1,
        httpOnly: Number(record.is_httponly) === 1
      });
    }
  }
  return { pageSize, rows, columns };
}
function parseColumns(sql) {
  const open2 = sql.indexOf("(");
  const close = sql.lastIndexOf(")");
  if (open2 < 0 || close < open2) return [];
  const body = sql.slice(open2 + 1, close);
  const names = [];
  let depth = 0;
  let current = "";
  const parts = [];
  for (const char of body) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  parts.push(current);
  for (const part of parts) {
    const trimmed = part.trim();
    if (/^(primary|unique|check|foreign|constraint)\b/i.test(trimmed)) continue;
    const match = trimmed.match(/^(?:"([^"]+)"|\[([^\]]+)\]|`([^`]+)`|([A-Za-z_][A-Za-z0-9_]*))/);
    if (match) names.push((match[1] || match[2] || match[3] || match[4]).toLowerCase());
  }
  return names;
}
function* leafCells(db, pageSize, page) {
  const pageStart = (page - 1) * pageSize;
  const headerAt = pageStart + (page === 1 ? HEADER_SIZE : 0);
  if (db[headerAt] !== LEAF_TABLE) return;
  const count = db.readUInt16BE(headerAt + 3);
  const pageEnd = Math.min(pageStart + pageSize, db.length);
  for (let i = 0; i < count; i++) {
    const pointerAt = headerAt + 8 + i * 2;
    if (pointerAt + 2 > db.length) break;
    const at = pageStart + db.readUInt16BE(pointerAt);
    if (at + 2 > db.length) break;
    const length = readVarint(db, at);
    const rowid = readVarint(db, at + length.length);
    const body = at + length.length + rowid.length;
    const local = pageEnd - body;
    let payload;
    if (length.value <= local) {
      payload = db.subarray(body, body + length.value);
    } else {
      const parts = [db.subarray(body, body + local)];
      let next = db.readUInt32BE(body + local - 4);
      let guard = 0;
      while (next && guard++ < 64) {
        const overflowAt = (next - 1) * pageSize;
        if (overflowAt + pageSize > db.length) break;
        parts.push(db.subarray(overflowAt + 4, overflowAt + pageSize));
        next = db.readUInt32BE(overflowAt);
      }
      payload = Buffer.concat(parts).subarray(0, length.value);
    }
    yield payload;
  }
}
function readVarint(db, at) {
  let value = 0;
  for (let i = 0; i < 9; i++) {
    const byte = db[at + i];
    if (byte === void 0) throw new Error("SQLite varint \u8D8A\u754C\u3002");
    if (i === 8) return { value: value * 256 + byte, length: 9 };
    value = value * 128 + (byte & 127);
    if ((byte & 128) === 0) return { value, length: i + 1 };
  }
  throw new Error("SQLite varint \u683C\u5F0F\u5F02\u5E38\u3002");
}
function parseRecord(db, payload) {
  if (!payload?.length) return null;
  const headerSize = readVarint(payload, 0);
  const types = [];
  let at = headerSize.length;
  while (at < headerSize.value) {
    const type = readVarint(payload, at);
    types.push(type.value);
    at += type.length;
  }
  const values = [];
  let cursor = headerSize.value;
  for (const type of types) {
    if (type === 0) {
      values.push(null);
      continue;
    }
    if (type >= 1 && type <= 6) {
      values.push(readInteger(payload, cursor, type));
      cursor += INT_SIZE[type];
      continue;
    }
    if (type === 7) {
      values.push(payload.readDoubleBE(cursor));
      cursor += 8;
      continue;
    }
    if (type === 8) {
      values.push(0);
      continue;
    }
    if (type === 9) {
      values.push(1);
      continue;
    }
    if (type < 12) throw new Error(`SQLite \u5217\u7C7B\u578B ${type} \u4E0D\u53D7\u652F\u6301\u3002`);
    const length = type - 12 >> 1;
    const bytes = payload.subarray(cursor, cursor + length);
    cursor += length;
    values.push(type % 2 === 0 ? bytes : bytes.toString("utf8"));
  }
  return values;
}
function readInteger(buffer, at, type) {
  switch (type) {
    case 1:
      return buffer.readInt8(at);
    case 2:
      return buffer.readInt16BE(at);
    case 3:
      return buffer.readUInt8(at) << 16 | buffer.readUInt16BE(at + 1);
    case 4:
      return buffer.readInt32BE(at);
    case 5:
      return buffer.readUIntBE(at, 6);
    default:
      return Number(buffer.readBigInt64BE(at));
  }
}

// src/magpie/desktop.mjs
var DPAPI_PREFIX = Buffer.from("DPAPI", "ascii");
async function masterKey(userDataDir) {
  let state;
  try {
    state = JSON.parse(await readFile2(join(userDataDir, "Local State"), "utf8"));
  } catch (cause) {
    if (cause.code === "ENOENT") {
      throw new Error(
        `\u5728 ${userDataDir} \u627E\u4E0D\u5230\u8C46\u5305\u5DE5\u4F5C\u7684\u914D\u7F6E\u6587\u4EF6\u3002\u8BF7\u786E\u8BA4\u5DF2\u7ECF\u5B89\u88C5\u5E76\u767B\u5F55\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\uFF1B\u5982\u679C\u88C5\u5728\u522B\u7684\u4F4D\u7F6E\uFF0C\u767B\u5F55\u65F6\u628A\u6570\u636E\u76EE\u5F55\u586B\u6210\u5B83\u81EA\u5DF1\u7684 User Data \u8DEF\u5F84\u3002`
      );
    }
    throw new Error(`\u8BFB\u53D6 ${join(userDataDir, "Local State")} \u5931\u8D25\uFF1A${cause.message}`);
  }
  const encoded = state?.os_crypt?.encrypted_key;
  if (!encoded) throw new Error("Local State \u91CC\u6CA1\u6709 os_crypt.encrypted_key\u3002");
  const raw = Buffer.from(encoded, "base64");
  if (!raw.subarray(0, 5).equals(DPAPI_PREFIX)) throw new Error("encrypted_key \u4E0D\u662F DPAPI \u683C\u5F0F\u3002");
  const key = await unprotect(raw.subarray(5));
  if (key.length !== 32) throw new Error(`\u4E3B\u5BC6\u94A5\u957F\u5EA6\u5F02\u5E38\uFF1A${key.length} \u5B57\u8282\u3002`);
  return { key, state };
}
function decryptValue(key, encrypted, host) {
  if (!encrypted?.length) return "";
  const prefix = encrypted.subarray(0, 3).toString("ascii");
  if (prefix === "v20") {
    throw new Error(
      "\u8BE5\u914D\u7F6E\u7684 Cookie \u4F7F\u7528 app-bound \u52A0\u5BC6\uFF08v20\uFF09\uFF0C\u63D2\u4EF6\u8FDB\u7A0B\u89E3\u4E0D\u5F00\u3002\u8BF7\u5728\u8C46\u5305\u5DE5\u4F5C\u91CC\u9000\u51FA\u767B\u5F55\u518D\u91CD\u65B0\u767B\u5F55\uFF08\u4F1A\u6362\u56DE v10\uFF09\uFF0C\u6216\u6539\u7528\u626B\u7801\u5BFC\u5165\u3002"
    );
  }
  if (prefix !== "v10" && prefix !== "v11") {
    return encrypted.toString("utf8");
  }
  const nonce = encrypted.subarray(3, 15);
  const payload = encrypted.subarray(15);
  if (payload.length < 17) return "";
  const tag = payload.subarray(payload.length - 16);
  const body = payload.subarray(0, payload.length - 16);
  const decipher = createDecipheriv("aes-256-gcm", key, nonce);
  decipher.setAuthTag(tag);
  let plain = Buffer.concat([decipher.update(body), decipher.final()]);
  if (plain.length > 32) {
    const candidates = [host, host.replace(/^\./, ""), `.${host.replace(/^\./, "")}`];
    for (const candidate of candidates) {
      const digest = createHash("sha256").update(candidate).digest();
      if (plain.subarray(0, 32).equals(digest)) {
        plain = plain.subarray(32);
        break;
      }
    }
  }
  return plain.toString("utf8");
}
function resolveProfile(state, wanted) {
  if (wanted && wanted !== "auto") return wanted;
  const last = state?.profile?.last_used;
  if (typeof last === "string" && last) return last;
  return "Default";
}
async function importDesktop(userDataDir, wantedProfile = "auto") {
  const { key, state } = await masterKey(userDataDir);
  const profile = resolveProfile(state, wantedProfile);
  const profileDir = join(userDataDir, profile);
  const temp = await mkdtemp(join(tmpdir(), "doubao-work-cookies-"));
  let rows;
  try {
    const snapshot = join(temp, "Cookies");
    let source;
    for (const candidate of [join(profileDir, "Network", "Cookies"), join(profileDir, "Cookies")]) {
      try {
        await copyFile(candidate, snapshot);
        source = candidate;
        break;
      } catch (error) {
        if (error.code === "ENOENT") continue;
        if (error.code === "EBUSY" || error.code === "EPERM" || error.code === "EACCES") {
          try {
            const raw = await readFile2(candidate);
            await writeFile(snapshot, raw);
            source = candidate;
            break;
          } catch {
            throw new Error(
              `\u8BFB\u4E0D\u5230\u5F53\u524D\u767B\u5F55\u7684\u8D26\u53F7\uFF1A\u8C46\u5305\u5DE5\u4F5C\u6B63\u5F00\u7740\uFF0C\u5B83\u628A Cookies \u6587\u4EF6\u9501\u4F4F\u4E86\u3002

\u8FD9\u4E0D\u662F\u63D2\u4EF6\u7684\u95EE\u9898\u2014\u2014\u5BA2\u6237\u7AEF\u6FC0\u6D3B\u7684\u90A3\u4E2A profile\uFF0C\u6587\u4EF6\u88AB\u7CFB\u7EDF\u72EC\u5360\uFF0C\u4EFB\u4F55\u7A0B\u5E8F\u90FD\u8BFB\u4E0D\u5230\u3002

\u4E24\u4E2A\u529E\u6CD5\uFF1A
  1. \u628A\u8C46\u5305\u5DE5\u4F5C\u5B8C\u5168\u9000\u51FA\uFF08\u4EFB\u52A1\u680F\u53F3\u952E \u2192 \u9000\u51FA\uFF0C\u6216\u4EFB\u52A1\u7BA1\u7406\u5668\u7ED3\u675F\u8FDB\u7A0B\uFF09\uFF0C\u518D\u8BD5\u4E00\u6B21\uFF1B
  2. \u6216\u8005\u6539\u7528\u300C\u7C98\u8D34\u8C46\u5305 Cookie\u300D\uFF1A\u6D4F\u89C8\u5668\u91CC\u767B\u5F55 doubao.com\uFF0C\u4ECE\u5F00\u53D1\u8005\u5DE5\u5177\u590D\u5236 Cookie\u3002

\u6CE8\u610F\u522B\u9009\u9519\u8D26\u53F7\uFF1A\u5BA2\u6237\u7AEF\u91CC\u767B\u5F55\u8FC7\u591A\u4E2A\u8D26\u53F7\u65F6\uFF0C\u65E7 profile \u7684\u6587\u4EF6\u8FD8\u80FD\u8BFB\uFF0C\u4F46\u90A3\u662F\u8FC7\u671F\u7684\u90A3\u4EFD\uFF0C\u6240\u4EE5\u8FD9\u91CC\u4E0D\u4F1A\u9000\u800C\u6C42\u5176\u6B21\u53BB\u8BFB\u65E7\u7684\u3002`
            );
          }
        }
        throw error;
      }
    }
    if (!source) throw new Error(`\u914D\u7F6E ${profile} \u91CC\u6CA1\u6709 Cookies \u6587\u4EF6\uFF0C\u8BF7\u786E\u8BA4\u8C46\u5305\u5DE5\u4F5C\u5DF2\u767B\u5F55\u3002`);
    let walCopied = false;
    for (const suffix of ["-wal", "-shm"]) {
      try {
        await copyFile(`${source}${suffix}`, `${snapshot}${suffix}`);
        if (suffix === "-wal") walCopied = true;
      } catch {
      }
    }
    rows = (await readCookies(snapshot)).rows;
    if (walCopied && process.env.DOUBAO_DEBUG) {
      console.log(`[doubao] \u5DF2\u5408\u5E76 WAL\uFF08${profile}\uFF09`);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
  const cookies = [];
  for (const row of rows) {
    const domain = String(row.host || "");
    if (domain !== "doubao.com" && !domain.endsWith(".doubao.com") && !domain.endsWith("bytedance.com")) continue;
    let value = row.value || "";
    if (!value && row.encrypted?.length) {
      try {
        value = decryptValue(key, Buffer.from(row.encrypted), domain);
      } catch {
      }
      if (!value) {
        try {
          value = decryptValue(key, Buffer.from(row.encrypted), domain.replace(/^\./, ""));
        } catch {
        }
      }
    }
    if (!value) continue;
    cookies.push({
      name: row.name,
      value,
      domain: domain.replace(/^\./, ""),
      path: row.path || "/",
      expires: row.expires || 0,
      secure: Boolean(row.secure),
      httpOnly: Boolean(row.httpOnly)
    });
  }
  if (!cookies.some((cookie) => (cookie.name === "sessionid" || cookie.name === "sessionid_ss") && cookie.value)) {
    throw new Error("\u8BE5\u914D\u7F6E\u6CA1\u6709\u8C46\u5305\u767B\u5F55\u4F1A\u8BDD\uFF0C\u8BF7\u5148\u5728\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u767B\u5F55\u3002");
  }
  const clientInfo = await readClientIdentity(profileDir, state);
  return { profile, cookies, clientInfo, clientVersion: String(state?.doubao_version || state?.app_version || "") };
}
async function readClientIdentity(profileDir, state) {
  const deviceId = String(state?.aha?.device?.device_id ?? "");
  const tokens = await findTeaCache(join(profileDir, "Local Storage", "leveldb"));
  const clientInfo = {
    deviceId,
    webId: tokens?.web_id != null ? String(tokens.web_id) : "",
    teaUuid: tokens?.user_unique_id != null ? String(tokens.user_unique_id) : ""
  };
  if (!clientInfo.webId || !clientInfo.teaUuid) {
    const fallback = await findTeaCacheInSiblingProfiles(profileDir);
    if (fallback) {
      if (!clientInfo.webId && fallback.web_id != null) clientInfo.webId = String(fallback.web_id);
      if (!clientInfo.teaUuid && fallback.user_unique_id != null) clientInfo.teaUuid = String(fallback.user_unique_id);
    }
  }
  for (const [name2, value] of Object.entries(clientInfo)) {
    if (!value) {
      if (name2 === "deviceId") {
        throw new Error("\u5BA2\u6237\u7AEF\u6807\u8BC6 deviceId \u7F3A\u5931\uFF08\u7A7A\uFF09\u3002\u8BF7\u786E\u8BA4\u5DF2\u7ECF\u5B89\u88C5\u5E76\u767B\u5F55\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u3002");
      }
      continue;
    }
    if (!/^[1-9]\d*$/.test(value)) {
      throw new Error(`\u5BA2\u6237\u7AEF\u6807\u8BC6 ${name2} \u7F3A\u5931\u6216\u65E0\u6548\uFF08${value}\uFF09\u3002\u8BF7\u5728\u8C46\u5305\u5DE5\u4F5C\u91CC\u6253\u5F00\u4E00\u6B21\u5BF9\u8BDD\u9875\u518D\u91CD\u8BD5\u3002`);
    }
  }
  return clientInfo;
}
async function findTeaCacheInSiblingProfiles(profileDir) {
  const { readdir: readdir5, stat: stat2 } = await import("node:fs/promises");
  const { dirname: dirname3, basename: basename2 } = await import("node:path");
  const base = dirname3(profileDir);
  const current = basename2(profileDir);
  let names;
  try {
    names = await readdir5(base);
  } catch {
    return void 0;
  }
  const profiles = [];
  for (const name2 of names) {
    if (name2 === current) continue;
    if (!/^(Default|Profile \d+)$/i.test(name2)) continue;
    const dir = join(base, name2);
    try {
      const info = await stat2(join(dir, "Local Storage", "leveldb"));
      if (info.isDirectory()) profiles.push(name2);
    } catch {
    }
  }
  profiles.sort((a, b) => a === "Default" ? -1 : b === "Default" ? 1 : a.localeCompare(b));
  for (const name2 of profiles) {
    const tokens = await findTeaCache(join(base, name2, "Local Storage", "leveldb"));
    if (tokens?.web_id != null || tokens?.user_unique_id != null) return tokens;
  }
  return void 0;
}
function pickConversationTokens(candidates) {
  if (!candidates.length) return void 0;
  const onSite = candidates.filter((c) => /https?:\/\/www\.doubao\.com/i.test(c.source));
  if (onSite.length) {
    return onSite.sort((a, b) => (Number(b.tokens.timestamp) || 0) - (Number(a.tokens.timestamp) || 0))[0].tokens;
  }
  const notInternal = candidates.filter((c) => !/^chrome(-extension)?:\/\//i.test(c.source));
  if (notInternal.length) return notInternal[0].tokens;
  return candidates[0].tokens;
}
async function findTeaCache(dir) {
  const { readdir: readdir5 } = await import("node:fs/promises");
  let names;
  try {
    names = await readdir5(dir);
  } catch {
    return void 0;
  }
  const candidates = [];
  for (const name2 of names) {
    if (!/\.(log|ldb)$/.test(name2)) continue;
    let raw;
    try {
      raw = await readFile2(join(dir, name2));
    } catch {
      continue;
    }
    const text2 = raw.toString("latin1");
    const pattern = /__tea_cache_tokens_(\d+)[\s\S]{0,80}?(\{"[^]*?\})(?=[^\x20-\x7e]|$)[^\x20-\x7eA-Za-z]*(?:[A-Za-z]_)?((?:https?|chrome(?:-extension)?):\/\/[^\x00-\x20"']*)?/g;
    let match;
    while (match = pattern.exec(text2)) {
      try {
        const parsed = JSON.parse(match[2]);
        if (!parsed || parsed.web_id == null && parsed.user_unique_id == null) continue;
        candidates.push({ aid: match[1], tokens: parsed, source: match[3] || "" });
      } catch {
      }
    }
  }
  return pickConversationTokens(candidates);
}

// src/magpie/vault.mjs
import { createCipheriv as createCipheriv2, createDecipheriv as createDecipheriv2, randomBytes } from "node:crypto";
import { chmod, mkdir, readFile as readFile3, rename, unlink, writeFile as writeFile2 } from "node:fs/promises";
import { dirname, join as join3 } from "node:path";
init_paths();
import { spawn as spawn2 } from "node:child_process";
function keyFile() {
  return join3(dirname(vaultRoot()), "vault.key");
}
var SEALED_MAGIC = Buffer.from("DBWK1\0", "binary");
async function protect(plain) {
  if (process.platform === "win32") return dpapiProtect(plain);
  return seal(plain);
}
async function localKey() {
  const file = keyFile();
  try {
    const key2 = await readFile3(file);
    if (key2.length === 32) return key2;
  } catch {
  }
  const key = randomBytes(32);
  await mkdir(dirname(file), { recursive: true, mode: 448 });
  try {
    await writeFile2(file, key, { mode: 384, flag: "wx" });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const existing = await readFile3(file);
    if (existing.length === 32) return existing;
    throw new Error("\u4FDD\u7BA1\u5E93\u7684 key \u6587\u4EF6\u635F\u574F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E00\u6B21\u8BA9\u63D2\u4EF6\u91CD\u5EFA\u3002");
  }
  try {
    await chmod(file, 384);
  } catch {
  }
  return key;
}
async function seal(plain) {
  const key = await localKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv2("aes-256-gcm", key, iv);
  const body = Buffer.concat([cipher.update(plain), cipher.final()]);
  return Buffer.concat([SEALED_MAGIC, iv, cipher.getAuthTag(), body]);
}
async function unseal(raw) {
  if (raw.length < SEALED_MAGIC.length + 28) return null;
  if (!raw.subarray(0, SEALED_MAGIC.length).equals(SEALED_MAGIC)) return null;
  const key = await localKey();
  const iv = raw.subarray(SEALED_MAGIC.length, SEALED_MAGIC.length + 12);
  const tag = raw.subarray(SEALED_MAGIC.length + 12, SEALED_MAGIC.length + 28);
  const body = raw.subarray(SEALED_MAGIC.length + 28);
  const decipher = createDecipheriv2("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(body), decipher.final()]);
}
var PROTECT_SCRIPT = `
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class DpapiProt {
  [StructLayout(LayoutKind.Sequential)]
  struct DATA_BLOB { public int cbData; public IntPtr pbData; }
  [DllImport("crypt32.dll", SetLastError = true)]
  static extern bool CryptProtectData(ref DATA_BLOB pDataIn, string desc, IntPtr entropy,
    IntPtr reserved, IntPtr prompt, int flags, ref DATA_BLOB pDataOut);
  public static byte[] Protect(byte[] data) {
    DATA_BLOB inB = new DATA_BLOB(); DATA_BLOB outB = new DATA_BLOB();
    inB.cbData = data.Length; inB.pbData = Marshal.AllocHGlobal(data.Length);
    Marshal.Copy(data, 0, inB.pbData, data.Length);
    try {
      if (!CryptProtectData(ref inB, "doubao-work", IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, 0, ref outB))
        throw new Exception("CryptProtectData failed: " + Marshal.GetLastWin32Error());
      byte[] r = new byte[outB.cbData]; Marshal.Copy(outB.pbData, r, 0, outB.cbData); return r;
    } finally {
      if (inB.pbData != IntPtr.Zero) Marshal.FreeHGlobal(inB.pbData);
      if (outB.pbData != IntPtr.Zero) Marshal.FreeHGlobal(outB.pbData);
    }
  }
}
'@
$b64 = [Console]::In.ReadToEnd().Trim()
$raw = [Convert]::FromBase64String($b64)
[Console]::Out.Write([Convert]::ToBase64String([DpapiProt]::Protect($raw)))
`;
function dpapiProtect(plain) {
  return new Promise((resolve3, reject) => {
    const child = spawn2("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", PROTECT_SCRIPT], {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true
    });
    const out = [];
    const err = [];
    child.stdout.on("data", (c) => out.push(c));
    child.stderr.on("data", (c) => err.push(c));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`DPAPI \u52A0\u5BC6\u5931\u8D25\uFF1A${Buffer.concat(err).toString("utf8").slice(0, 300)}`));
      resolve3(Buffer.from(Buffer.concat(out).toString("utf8").trim(), "base64"));
    });
    child.stdin.end(plain.toString("base64"));
  });
}
function fileFor(uid) {
  const safe = String(uid).replace(/[^A-Za-z0-9_-]/g, "_");
  return join3(vaultRoot(), `${safe}.bin`);
}
async function saveAccount(account) {
  const payload = {
    version: 1,
    uid: String(account.uid),
    name: account.name ?? "",
    profile: account.profile ?? "",
    userDataDir: account.userDataDir ?? "",
    clientInfo: account.clientInfo ?? {},
    clientVersion: account.clientVersion ?? "",
    bot: account.bot ?? "",
    cookies: account.cookies.map((c) => ({
      name: c.name,
      value: c.value,
      domain: c.domain,
      path: c.path || "/",
      expires: c.expires || 0,
      secure: Boolean(c.secure),
      httpOnly: Boolean(c.httpOnly)
    })),
    savedAt: Date.now()
  };
  const plain = Buffer.from(JSON.stringify(payload), "utf8");
  const sealed = await protect(plain);
  const file = fileFor(account.uid);
  await mkdir(dirname(file), { recursive: true, mode: 448 });
  const temp = `${file}.${randomBytes(6).toString("hex")}.part`;
  await writeFile2(temp, sealed, { mode: 384, flag: "wx" });
  await rename(temp, file);
  try {
    await chmod(file, 384);
  } catch {
  }
  return { uid: payload.uid, file };
}
async function loadAccount(uid) {
  const file = fileFor(uid);
  let raw;
  try {
    raw = await readFile3(file);
  } catch (error) {
    if (error?.code === "ENOENT") {
      throw new Error(`\u4FDD\u7BA1\u5E93\u91CC\u6CA1\u6709\u8D26\u53F7 ${uid}\uFF08${file}\uFF09\u3002\u53EF\u80FD\u9700\u8981\u91CD\u65B0\u767B\u5F55\u3002`);
    }
    throw error;
  }
  let plain;
  try {
    if (process.platform === "win32") {
      plain = await unprotect(raw);
    } else {
      plain = await unseal(raw) ?? raw;
    }
  } catch (cause) {
    throw new Error(
      `\u89E3\u4E0D\u5F00\u8D26\u53F7 ${uid} \u7684\u51ED\u636E\uFF1A${cause?.message || cause}

\u5E38\u89C1\u539F\u56E0\uFF1A
  1. \u628A\u4FDD\u7BA1\u5E93\u590D\u5236\u5230\u4E86\u53E6\u4E00\u53F0\u673A\u5668\uFF0F\u53E6\u4E00\u4E2A\u7528\u6237\u4E0B\uFF08Windows \u7684 DPAPI \u7ED1\u5F53\u524D\u7528\u6237\uFF0C\u6362\u73AF\u5883\u5C31\u89E3\u4E0D\u5F00\uFF09\uFF1B
  2. vault.key \u4E22\u4E86\u6216\u88AB\u6539\u52A8\u8FC7\uFF1B
  3. \u6587\u4EF6\u635F\u574F\u3002

\u5904\u7406\u529E\u6CD5\uFF1A\u5220\u6389 ${file} \u540E\u91CD\u65B0\u767B\u5F55\u4E00\u6B21\u3002`
    );
  }
  let payload;
  try {
    payload = JSON.parse(plain.toString("utf8"));
  } catch {
    throw new Error(`\u4FDD\u7BA1\u5E93\u91CC\u8D26\u53F7 ${uid} \u7684\u8BB0\u5F55\u4E0D\u662F\u5408\u6CD5 JSON\uFF0C\u6587\u4EF6\u53EF\u80FD\u635F\u574F\u3002\u5220\u6389 ${file} \u540E\u91CD\u65B0\u767B\u5F55\u3002`);
  }
  if (!payload?.uid || !Array.isArray(payload.cookies)) {
    throw new Error(`\u4FDD\u7BA1\u5E93\u91CC\u8D26\u53F7 ${uid} \u7684\u8BB0\u5F55\u7F3A\u5B57\u6BB5\uFF08uid \u6216 cookies\uFF09\uFF0C\u6587\u4EF6\u53EF\u80FD\u635F\u574F\u3002\u5220\u6389\u540E\u91CD\u65B0\u767B\u5F55\u3002`);
  }
  return payload;
}
async function removeAccount(uid) {
  try {
    await unlink(fileFor(uid));
    return true;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}
async function listAccounts() {
  const dir = vaultRoot();
  const { readdir: readdir5 } = await import("node:fs/promises");
  let names;
  try {
    names = await readdir5(dir);
  } catch {
    return [];
  }
  const out = [];
  for (const name2 of names) {
    if (!name2.endsWith(".bin")) continue;
    try {
      const account = await loadAccount(name2.slice(0, -4));
      out.push({
        uid: account.uid,
        name: account.name,
        profile: account.profile,
        savedAt: account.savedAt,
        cookieCount: account.cookies.length
      });
    } catch {
    }
  }
  return out;
}

// src/magpie/session.mjs
import { join as join4 } from "node:path";
import { homedir as homedir2 } from "node:os";
var BASE = "https://www.doubao.com";
var DESKTOP_PARAMS = {
  aid: "497858",
  real_aid: "497858",
  device_platform: "web",
  doubao_device_platform: "web",
  version_code: "20800",
  language: "zh",
  samantha_web: "1",
  "use-olympus-account": "1",
  pkg_type: "release_version",
  web_platform: "browser"
};
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36";
var CHALLENGE_COOLDOWN = 5 * 6e4;
function minGapMs() {
  const raw = Number(process.env.DOUBAO_MIN_GAP_MS);
  if (Number.isFinite(raw) && raw > 0) return raw;
  return 0;
}
var FALLBACK_BOT = "7338286299411103781";
function userDataDirCandidates() {
  const home = homedir2();
  if (process.platform === "win32") {
    const local = process.env.LOCALAPPDATA || join4(home, "AppData", "Local");
    const roaming = process.env.APPDATA || join4(home, "AppData", "Roaming");
    return [
      join4(local, "Doubao", "User Data"),
      join4(local, "DoubaoWork", "User Data"),
      join4(roaming, "Doubao", "User Data"),
      join4(roaming, "DoubaoWork", "User Data")
    ];
  }
  if (process.platform === "darwin") {
    const support = join4(home, "Library", "Application Support");
    return [join4(support, "Doubao"), join4(support, "DoubaoWork")];
  }
  const config = process.env.XDG_CONFIG_HOME || join4(home, ".config");
  return [join4(config, "Doubao"), join4(config, "DoubaoWork")];
}
var Jar = class _Jar {
  constructor(cookies = []) {
    this.cookies = /* @__PURE__ */ new Map();
  }
  static from(cookies) {
    const jar = new _Jar();
    for (const cookie of cookies) {
      const key = `${cookie.domain}|${cookie.path || "/"}|${cookie.name}`;
      jar.cookies.set(key, { ...cookie });
    }
    return jar;
  }
  headerFor(url) {
    const host = new URL(url).hostname;
    const now = Math.floor(Date.now() / 1e3);
    const parts = [];
    for (const cookie of this.cookies.values()) {
      const domain = cookie.domain.replace(/^\./, "");
      if (host !== domain && !host.endsWith(`.${domain}`)) continue;
      if (cookie.expires && cookie.expires < now) continue;
      parts.push(`${cookie.name}=${cookie.value}`);
    }
    return parts.join("; ");
  }
  absorb(url, setCookies) {
    const host = new URL(url).hostname;
    for (const raw of setCookies) {
      const [pair, ...attrs] = raw.split(";");
      const index = pair.indexOf("=");
      if (index < 0) continue;
      const name2 = pair.slice(0, index).trim();
      const value = pair.slice(index + 1).trim();
      if (!name2) continue;
      const cookie = { name: name2, value, domain: host, path: "/", expires: 0, secure: true };
      for (const attr of attrs) {
        const [k, v = ""] = attr.split("=");
        const key = k.trim().toLowerCase();
        if (key === "domain") cookie.domain = v.trim().replace(/^\./, "");
        else if (key === "path") cookie.path = v.trim() || "/";
        else if (key === "max-age") cookie.expires = Math.floor(Date.now() / 1e3) + Number(v);
        else if (key === "expires") {
          const t = Date.parse(v);
          if (!Number.isNaN(t)) cookie.expires = Math.floor(t / 1e3);
        } else if (key === "secure") cookie.secure = true;
      }
      this.cookies.set(`${cookie.domain}|${cookie.path}|${cookie.name}`, cookie);
    }
  }
};
var DesktopSession = class {
  constructor(binding, { fetcher = fetch, importer } = {}) {
    this.binding = binding;
    this.fetcher = fetcher;
    this.importer = importer;
    this.readyAt = 0;
    this.queue = Promise.resolve();
    this.inFlight = 0;
    this.challengeUntil = 0;
  }
  /** 风控冷却中？返回剩余毫秒，0 表示可以请求 */
  challengeLeft() {
    return Math.max(0, this.challengeUntil - Date.now());
  }
  /** 记一次风控拦截，进入冷却 */
  noteChallenge(ms = CHALLENGE_COOLDOWN) {
    this.challengeUntil = Math.max(this.challengeUntil, Date.now() + ms);
    this.lastProbeAt = 0;
  }
  /**
   * 冷却期内用只读接口探测服务端是否已放行，放行则提前清除冷却（Issue: 过验证后仍要等满 5 分钟）。
   * 约束：距上次探测至少 30 秒，避免变成每次请求都打上游、反而推后风控解除。
   * 探测用 /alice/user/launch（纯查询、不建会话、不消耗额度）。
   * @returns {Promise<boolean>} true 表示已放行，冷却已清除
   */
  async probeChallenge(signal) {
    if (!this.challengeUntil || Date.now() - (this.lastProbeAt ?? 0) < 3e4) return false;
    this.lastProbeAt = Date.now();
    try {
      await this.json("/alice/user/launch", {}, signal);
      this.challengeUntil = 0;
      return true;
    } catch (error) {
      if (error?.code === "captcha_required" || error?.status === 403 || error?.status === 429) {
        this.challengeUntil = Math.max(this.challengeUntil, Date.now() + 3e4);
      }
      return false;
    }
  }
  /**
   * 排队执行一个对话请求，保证同账号串行，并强制两次请求之间的最小间隔。
   *
   * 最小间隔是为了防「短时间内连着打」——那正是豆包风控最敏感的行为模式。
   * 人手在网页上问一句要几十秒，而脚本（尤其是自动化测试）经常一秒一次，
   * 连续几次就会被打进验证状态，恢复要等很久。
   *
   * 默认 3 秒：正常人连着追问也不会比这更快，不影响体验；
   * 需要更保守可以设 DOUBAO_MIN_GAP_MS。
   */
  async exclusive(task) {
    const run2 = this.queue.then(async () => {
      const gap = minGapMs();
      const wait = (this.lastRequestAt ?? 0) + gap - Date.now();
      if (wait > 0) await new Promise((resolve3) => setTimeout(resolve3, wait));
      this.inFlight++;
      try {
        return await task();
      } finally {
        this.inFlight--;
        this.lastRequestAt = Date.now();
      }
    });
    this.queue = run2.then(() => void 0, () => void 0);
    return run2;
  }
  async ready(signal) {
    signal?.throwIfAborted();
    if (Date.now() - this.readyAt < 6e4) return;
    this.pending ??= this.initialize().finally(() => {
      this.pending = void 0;
    });
    await this.pending;
    signal?.throwIfAborted();
  }
  async load() {
    if (this.importer) return this.importer(this.binding);
    if (this.binding.uid) {
      try {
        const saved = await loadAccount(this.binding.uid);
        return {
          profile: saved.profile || "vault",
          cookies: saved.cookies,
          clientInfo: saved.clientInfo,
          clientVersion: saved.clientVersion
        };
      } catch (error) {
        if (!this.binding.allowDesktopFallback) throw new ProviderError(
          `\u4FDD\u7BA1\u5E93\u91CC\u6CA1\u6709\u8D26\u53F7 ${this.binding.uid} \u7684\u51ED\u636E\uFF1A${error.message}`,
          401,
          "credential_missing",
          { signIn: "expired" }
        );
      }
    }
    if (this.binding.userDataDir) {
      return importDesktop(this.binding.userDataDir, this.binding.profile || "auto");
    }
    const failures = [];
    for (const dir of userDataDirCandidates()) {
      try {
        return await importDesktop(dir, this.binding.profile || "auto");
      } catch (error) {
        failures.push(`${dir}: ${error.message}`);
      }
    }
    throw new Error(
      "\u6CA1\u627E\u5230\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u7684\u767B\u5F55\u6570\u636E\u3002\u5DF2\u7ECF\u8BD5\u8FC7\u8FD9\u4E9B\u4F4D\u7F6E\uFF1A\n" + failures.map((line) => `  ${line}`).join("\n") + "\n\n\u4E24\u4E2A\u529E\u6CD5\uFF1A\n  1. \u5148\u6253\u5F00\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u767B\u5F55\u4E00\u6B21\uFF0C\u63D2\u4EF6\u53EA\u8BFB\u5B83\u7684\u672C\u5730\u914D\u7F6E\uFF0C\u5BA2\u6237\u7AEF\u4E0D\u767B\u5F55\u5C31\u6CA1\u6709\u53EF\u8BFB\u7684\u4E1C\u897F\u3002\n  2. \u5982\u679C\u88C5\u4E86\u4F46\u8DEF\u5F84\u4E0D\u5728\u8FD9\u51E0\u4E2A\u91CC\uFF0C\u81EA\u5DF1\u627E\u4E00\u4E0B\uFF1A" + (process.platform === "win32" ? "\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u5730\u5740\u680F\u8F93\u5165 %LOCALAPPDATA% \u56DE\u8F66\uFF0C\u627E\u540D\u5B57\u5E26 Doubao \u7684\u6587\u4EF6\u5939\uFF0C\u8FDB\u53BB\u770B\u6709\u6CA1\u6709 User Data\uFF0C" : "\u5728\u8BBF\u8FBE\u91CC\u6309 \u2318\u21E7G \u8F93\u5165 ~/Library/Application Support\uFF0C\u627E\u540D\u5B57\u5E26 Doubao \u7684\u6587\u4EF6\u5939\uFF0C\u770B\u6709\u6CA1\u6709 User Data\uFF0C") + "\u6709\u7684\u8BDD\u628A\u90A3\u4E2A\u5B8C\u6574\u8DEF\u5F84\u586B\u5230\u300C\u6570\u636E\u76EE\u5F55\u300D\u3002"
    );
  }
  async initialize() {
    const local = await this.load();
    this.jar = Jar.from(local.cookies);
    this.profile = local.profile;
    this.clientVersion = local.clientVersion;
    this.clientInfo = local.clientInfo;
    let identity;
    try {
      identity = await this.json("/passport/account/info/v2/", void 0, void 0, {
        account_sdk_source: "web",
        sdk_version: "2.2.5"
      });
    } catch (error) {
      if (error?.upstreamCode === 13) {
        throw new ProviderError(
          "\u8C46\u5305\u8D26\u53F7\u7684\u767B\u5F55\u6001\u5DF2\u8FC7\u671F\uFF0C\u9700\u8981\u91CD\u65B0\u767B\u5F55\u8FD9\u4E2A\u8D26\u53F7\uFF08\u5728\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u91CD\u65B0\u767B\u5F55\u4E00\u6B21\uFF0C\u6216\u7528\u6D4F\u89C8\u5668\u767B\u5F55/\u7C98\u8D34 Cookie \u91CD\u65B0\u5BFC\u5165\uFF09\u3002",
          401,
          "sign_in_expired",
          { signIn: "expired", cause: error }
        );
      }
      throw error;
    }
    const uid = String(identity.user_id_str ?? identity.user_id ?? "");
    if (!uid || uid === "0" || identity.is_visitor_account) {
      throw new ProviderError("\u8C46\u5305\u5DE5\u4F5C\u7684\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u5728\u5BA2\u6237\u7AEF\u91CD\u65B0\u767B\u5F55\u540E\u91CD\u8BD5\u3002", 401, "session_expired", { signIn: "expired" });
    }
    if (this.binding.uid && this.binding.uid !== uid) {
      throw new ProviderError("\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u5DF2\u5207\u6362\u8D26\u53F7\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u5165\uFF1B\u7ED1\u5B9A\u8D26\u53F7\u4E0D\u4F1A\u88AB\u9759\u9ED8\u66FF\u6362\u3002", 401, "account_changed", { signIn: "expired" });
    }
    const launch = await this.json("/alice/user/launch", {});
    const bot = String(launch.assistant_bot_id ?? "");
    this.bot = /^[1-9]\d*$/.test(bot) ? bot : this.binding.bot || FALLBACK_BOT;
    this.uid = uid;
    this.launch = launch;
    this.country = launch.country || "";
    this.name = identity.screen_name || identity.name || this.profile;
    const launchWebId = String(launch.config?.web_id ?? launch.web_id ?? "");
    const launchTtwid = String(launch.config?.ttwid ?? launch.ttwid ?? "");
    if (/^[1-9]\d*$/.test(launchWebId)) {
      this.clientInfo ??= {};
      if (!this.clientInfo.webId) this.clientInfo.webId = launchWebId;
      if (!this.clientInfo.deviceId) this.clientInfo.deviceId = launchWebId;
      if (!this.clientInfo.teaUuid) this.clientInfo.teaUuid = launchWebId;
    }
    if (launchTtwid) {
      this.clientInfo ??= {};
      this.clientInfo.ttwid = launchTtwid;
    }
    this.readyAt = Date.now();
  }
  buildUrl(path2, params = {}) {
    const url = new URL(path2, BASE);
    if (url.origin !== BASE) throw new Error("\u8BF7\u6C42\u4E3B\u673A\u4E0D\u5339\u914D\u3002");
    const client = this.clientInfo;
    url.search = new URLSearchParams({
      ...DESKTOP_PARAMS,
      ...this.paramsOverride ?? {},
      ...this.clientVersion ? { pc_version: this.clientVersion, doubao_pc_version: this.clientVersion } : {},
      ...client ? {
        web_id: client.webId,
        device_id: client.deviceId,
        tea_uuid: client.teaUuid,
        // fp 用 Cookie 里真实的 s_v_web_id，拿不到就不发。
        // 之前这里拼的是 `verify_${deviceId}`，那是个假指纹——服务端给的指纹
        // 有自己的结构（verify_<id>_<随机串>），拼一个假的反而更像脚本。
        ...client.fingerprint ? { fp: client.fingerprint } : {},
        // ttwid 由 launch 下发，和 Cookie 里那份一致；不带它会少一个服务端认的身份。
        ...client.ttwid ? { ttwid: client.ttwid } : {},
        tz_name: Intl.DateTimeFormat().resolvedOptions().timeZone
      } : {},
      ...this.country ? { region: this.country, sys_region: this.country } : {},
      ...params
    }).toString();
    return url;
  }
  async request(path2, body, signal, params = {}, extraHeaders = {}) {
    const url = this.buildUrl(path2, params);
    const connectTimeoutMs = this.connectTimeoutMs ?? 6e4;
    const connectAbort = new AbortController();
    const connectTimer = setTimeout(
      () => connectAbort.abort(new Error(`\u8FDE\u63A5\u8C46\u5305\u8D85\u65F6\uFF08${Math.round(connectTimeoutMs / 1e3)} \u79D2\u6CA1\u6709\u54CD\u5E94\uFF09`)),
      connectTimeoutMs
    );
    const requestSignal = signal ? AbortSignal.any([signal, connectAbort.signal]) : connectAbort.signal;
    let response;
    try {
      response = await this.fetcher(url, {
        method: body === void 0 ? "GET" : "POST",
        redirect: "error",
        signal: requestSignal,
        headers: {
          "Content-Type": "application/json",
          "Agw-Js-Conv": "str",
          Origin: BASE,
          Referer: `${BASE}/`,
          "User-Agent": UA,
          Cookie: this.jar.headerFor(url.href),
          ...extraHeaders
        },
        ...body === void 0 ? {} : { body: JSON.stringify(body) }
      });
    } finally {
      clearTimeout(connectTimer);
    }
    const setCookies = response.headers.getSetCookie?.() ?? [];
    if (setCookies.length) this.jar.absorb(url.href, setCookies);
    if (!response.ok) {
      const type = response.headers.get("content-type") || "";
      const payload = type.includes("json") ? await response.json().catch(() => ({})) : { message: (await response.text()).slice(0, 300) };
      const error = upstreamError(payload, response.status);
      error.upstreamCode = payload?.error?.code ?? payload?.error_code ?? payload?.code;
      if (error.signIn) this.readyAt = 0;
      throw error;
    }
    return response;
  }
  async json(path2, body, signal, params) {
    const response = await this.request(path2, body, signal, params);
    const text2 = await response.text();
    let result;
    try {
      result = JSON.parse(text2);
    } catch {
      throw new ProviderError(`\u8C46\u5305\u8FD4\u56DE\u7684\u4E0D\u662F JSON\uFF1A${text2.slice(0, 200)}`, 502, "invalid_response");
    }
    if (result.code !== void 0 && result.code !== 0 || result.message === "error") {
      const payload = result.data?.error_code !== void 0 ? result.data : result;
      const error = upstreamError(payload);
      error.upstreamCode = payload?.error_code ?? payload?.code;
      throw error;
    }
    if (!result.data) throw new ProviderError("\u8C46\u5305\u54CD\u5E94\u7F3A\u5C11 data \u5B57\u6BB5\u3002", 502, "invalid_response");
    return result.data;
  }
  /** 模型菜单（按账号缓存 60 秒；在线拿不到就用内置基线） */
  async models(signal, force = false) {
    await this.ready(signal);
    if (!force && this.catalog && Date.now() - this.catalogAt < 6e4) return this.catalog;
    if (!force) {
      this.modelsPending ??= this.loadModels(signal).finally(() => {
        this.modelsPending = void 0;
      });
      return this.modelsPending;
    }
    return this.loadModels(signal, true);
  }
  /** 真正去拉模型列表。并发控制交给外层。 */
  async loadModels(signal, force = false) {
    if (!force && this.catalog && Date.now() - this.catalogAt < 6e4) return this.catalog;
    if (!force && this.modelsFailedAt && Date.now() - this.modelsFailedAt < 6e5 && this.catalog) {
      return this.catalog;
    }
    let catalog;
    let source = "live";
    try {
      const payload = await this.json("/alice/slot/action_bar_v3/brief_list", {
        language_code: "zh",
        bot_id: this.bot
      }, signal);
      catalog = parseModels(payload);
    } catch (error) {
      if (error?.signIn) throw error;
    }
    let ssr;
    try {
      const response = await this.request("/chat", void 0, signal, {}, { Accept: "text/html" });
      ssr = parseSsrModels(await response.text());
      if (ssr) source = "ssr";
    } catch (error) {
      if (error?.signIn) throw error;
    }
    const live = mergeCatalogs(catalog, ssr);
    if (live && live.size > 0) {
      catalog = live;
      source = "live";
    } else {
      catalog = fallbackModels();
      source = "baseline";
      this.modelsFailedAt = Date.now();
    }
    this.ssrSize = ssr?.size ?? 0;
    this.catalogSource = source;
    this.catalog = catalog;
    this.catalogAt = Date.now();
    return catalog;
  }
};
function mergeCatalogs(...catalogs) {
  const merged = /* @__PURE__ */ new Map();
  for (const one of catalogs) {
    if (!one) continue;
    for (const [key, entry] of one) if (!merged.has(key)) merged.set(key, entry);
  }
  return merged.size ? merged : null;
}

// src/magpie/lease.mjs
import { createHash as createHash2, randomUUID as randomUUID2 } from "node:crypto";
import { mkdir as mkdir2, readdir, readFile as readFile4, rename as rename2, unlink as unlink2, writeFile as writeFile3 } from "node:fs/promises";
import { join as join5 } from "node:path";
init_paths();
var active = /* @__PURE__ */ new Set();
var LOCAL_ID = /^local_[a-f0-9]{32}$/;
var CLEANUP_BUDGET_MS = 3e3;
var CLEANUP_MAX_RECORDS = 8;
var CLEANUP_MAX_PAGES = 5;
var CLEANUP_TIMEOUT_MS = 5e3;
var CLEANUP_GIVE_UP_MS = 7 * 24 * 60 * 60 * 1e3;
async function im(session, path2, cmd, key, body, timeoutMs = 3e4) {
  const response = await session.request(
    path2,
    { cmd, sequence_id: randomUUID2(), channel: 2, version: "1", uplink_body: { [key]: body } },
    AbortSignal.timeout(timeoutMs),
    {},
    { "Content-Type": "application/json; encoding=utf-8" }
  );
  const data = await response.json();
  if (data.status_code !== 0) {
    throw new ProviderError(`\u8C46\u5305\u4F1A\u8BDD\u63A5\u53E3\u5931\u8D25\uFF1A${data.status_desc || "\u672A\u77E5\u9519\u8BEF"}\uFF08${data.status_code}\uFF09`, 502, "conversation_api_error");
  }
  if (!data.downlink_body) throw new ProviderError("\u8C46\u5305\u4F1A\u8BDD\u63A5\u53E3\u7F3A\u5C11\u54CD\u5E94\u6570\u636E\u3002", 502, "invalid_conversation_response");
  return data.downlink_body;
}
async function findOwned(session, record, { pages = 100, deadline, timeoutMs } = {}) {
  let cursor = "0";
  const seen = /* @__PURE__ */ new Set();
  for (let page = 0; page < pages; page++) {
    if (deadline && Date.now() > deadline) return void 0;
    const data = await im(session, "/im/chain/recent_conv", 3200, "pull_recent_conv_chain_uplink_body", {
      api_version: 1,
      conv_version: Number(cursor),
      direction: cursor === "0" ? 3 : 1,
      limit: 50,
      message_count_per_conv: 0,
      option: { not_need_message: true, need_complete_conversation: true, need_coco_conversation: true, need_coco_bot: true }
    }, timeoutMs);
    const chain = data.pull_recent_conv_chain_downlink_body;
    if (String(chain?.user_id ?? "") !== String(session.uid)) {
      throw new ProviderError("\u4E34\u65F6\u4F1A\u8BDD\u6E05\u7406\u7684\u8D26\u53F7\u6821\u9A8C\u5931\u8D25\u3002", 401, "account_changed");
    }
    if (!Array.isArray(chain?.cells) || typeof chain.has_more !== "boolean") {
      throw new ProviderError("\u8C46\u5305\u5386\u53F2\u5217\u8868\u683C\u5F0F\u53D1\u751F\u53D8\u5316\u3002", 502, "invalid_conversation_response");
    }
    for (const cell of chain.cells) {
      const conversation = cell.conversation;
      if (conversation?.conv_extra?.local_conversation_id !== record.localId) continue;
      if (String(conversation.bot_id) !== String(record.bot) || !/^[1-9]\d*$/.test(String(conversation.conversation_id))) {
        throw new ProviderError("\u4E34\u65F6\u4F1A\u8BDD\u5F52\u5C5E\u6821\u9A8C\u5931\u8D25\u3002", 502, "conversation_ownership_error");
      }
      return String(conversation.conversation_id);
    }
    if (!chain.has_more) return void 0;
    cursor = String(chain.next_conv_version);
    if (!/^[1-9]\d*$/.test(cursor) || seen.has(cursor)) {
      throw new ProviderError("\u8C46\u5305\u5386\u53F2\u5217\u8868\u5206\u9875\u6E38\u6807\u65E0\u6548\u3002", 502, "invalid_conversation_response");
    }
    seen.add(cursor);
  }
  return void 0;
}
async function removeOwned(session, record, options = {}) {
  const id = record.conversationId || await findOwned(session, record, options);
  if (!id) return false;
  const data = await im(session, "/im/conversation/batch_del_user_conv", 4171, "batch_delete_user_conversation_uplink_body", {
    conversation_id: [id],
    delete_all: false,
    conversation_type: 3
  }, options.timeoutMs);
  const result = data.batch_delete_user_conversation_downlink_body?.result;
  if (!result || typeof result[id] !== "boolean") {
    throw new ProviderError("\u8C46\u5305\u672A\u786E\u8BA4\u4E34\u65F6\u4F1A\u8BDD\u7684\u5220\u9664\u7ED3\u679C\u3002", 502, "conversation_cleanup_failed");
  }
  return true;
}
function processAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code !== "ESRCH";
  }
}
async function deleteConversation(session, conversationId, timeoutMs = CLEANUP_TIMEOUT_MS) {
  if (!conversationId) return false;
  return removeOwned(session, { conversationId: String(conversationId) }, { timeoutMs });
}
var ConversationLease = class {
  constructor(session, body, reuse = void 0) {
    if (!session.uid || !session.profile) throw new Error("\u4E34\u65F6\u4F1A\u8BDD\u5FC5\u987B\u7ED1\u5B9A\u5DF2\u9A8C\u8BC1\u7684\u8D26\u53F7\u3002");
    this.session = session;
    this.dir = join5(cacheRoot(), "conversations", createHash2("sha256").update(`${session.profile}:${session.uid}`).digest("hex"));
    this.reused = Boolean(reuse?.conversationId);
    this.record = {
      localId: body.client_meta.local_conversation_id,
      ...reuse?.conversationId ? { conversationId: String(reuse.conversationId) } : {},
      bot: session.bot,
      startedAt: Date.now(),
      pid: process.pid
    };
    if (!LOCAL_ID.test(this.record.localId)) throw new Error("\u4E34\u65F6\u4F1A\u8BDD\u6807\u8BC6\u683C\u5F0F\u5F02\u5E38\u3002");
    this.file = join5(this.dir, `${this.record.localId}.json`);
    this.started = false;
  }
  async persist() {
    const temp = `${this.file}.${randomUUID2()}.part`;
    await writeFile3(temp, JSON.stringify(this.record), { mode: 384, flag: "wx" });
    await rename2(temp, this.file);
  }
  async begin() {
    await mkdir2(this.dir, { recursive: true, mode: 448 });
    const deadline = Date.now() + CLEANUP_BUDGET_MS;
    let cleaned = 0;
    for (const name2 of await readdir(this.dir)) {
      if (!/^local_[a-f0-9]{32}\.json$/.test(name2)) continue;
      const file = join5(this.dir, name2);
      if (active.has(file)) continue;
      let raw;
      try {
        raw = await readFile4(file, "utf8");
      } catch (error) {
        if (error.code === "ENOENT") continue;
        throw error;
      }
      let record;
      try {
        record = JSON.parse(raw);
      } catch {
        continue;
      }
      if (record?.bot !== this.record.bot) continue;
      if (Date.now() - record.startedAt < 3e5 && processAlive(record.pid)) continue;
      if (record.retry && Date.now() - record.startedAt > CLEANUP_GIVE_UP_MS) {
        try {
          await unlink2(file);
        } catch {
        }
        continue;
      }
      if (cleaned >= CLEANUP_MAX_RECORDS || Date.now() > deadline) break;
      cleaned += 1;
      try {
        await removeOwned(this.session, record, {
          pages: CLEANUP_MAX_PAGES,
          deadline,
          timeoutMs: CLEANUP_TIMEOUT_MS
        });
        await unlink2(file);
      } catch {
      }
    }
    active.add(this.file);
    try {
      await this.persist();
      this.started = true;
    } catch (error) {
      active.delete(this.file);
      throw error;
    }
  }
  async observe(event, data) {
    if (event !== "SSE_ACK") return;
    const meta = data.ack_client_meta;
    const id = String(meta?.conversation_id ?? "");
    const localMatch = meta?.local_conversation_id === this.record.localId;
    const reuseMatch = this.reused && id && id === this.record.conversationId;
    if (!localMatch && !reuseMatch) {
      throw new ProviderError("\u8C46\u5305\u786E\u8BA4\u7684\u4E34\u65F6\u4F1A\u8BDD\u4E0E\u672C\u6B21\u8BF7\u6C42\u4E0D\u5339\u914D\u3002", 502, "conversation_ownership_error");
    }
    if (!/^[1-9]\d*$/.test(id)) return;
    if (this.record.conversationId && this.record.conversationId !== id) {
      throw new ProviderError("\u8C46\u5305\u8FD4\u56DE\u4E86\u591A\u4E2A\u4E34\u65F6\u4F1A\u8BDD\u6807\u8BC6\u3002", 502, "conversation_ownership_error");
    }
    if (!this.record.conversationId) {
      this.record.conversationId = id;
      await this.persist();
    }
  }
  /**
   * 交出会话所有权，不做服务端删除。
   *
   * 这个会话已经交给 ConversationRegistry 记着、下一轮还要接着用，
   * 在这里删掉等于白建——下一轮即使拿到 id，服务端那边也没了。
   * 只清本地占位文件：它的作用是「进程死了帮下一轮找出孤儿会话」，
   * 既然会话是长期留下的，占位文件就没意义了。
   */
  async release() {
    if (!this.started) return;
    this.started = false;
    try {
      await unlink2(this.file);
    } catch {
    } finally {
      active.delete(this.file);
    }
  }
  async finish(originalError) {
    if (!this.started) return;
    this.cleanup ??= (async () => {
      try {
        await removeOwned(this.session, this.record);
        await unlink2(this.file).catch((error) => {
          if (error?.code !== "ENOENT") throw error;
        });
      } catch (cause) {
        this.record.retry = true;
        try {
          await this.persist();
        } catch {
        }
        if (!originalError) throw new ProviderError(`\u4E34\u65F6\u4F1A\u8BDD\u6E05\u7406\u5931\u8D25\uFF1A${cause.message}`, 502, "conversation_cleanup_failed", { cause });
      } finally {
        active.delete(this.file);
      }
    })();
    return this.cleanup;
  }
};

// src/magpie/verify.mjs
init_cdp();
var CHAT_URL = "https://www.doubao.com/chat/";
var COOKIE_URL = "https://www.doubao.com/";
function autoWindowEnabled() {
  const flag = String(process.env.DOUBAO_VERIFY_WINDOW ?? "").trim().toLowerCase();
  if (!flag) return true;
  return !(flag === "off" || flag === "0" || flag === "false" || flag === "no" || flag === "manual");
}
var openWindows = /* @__PURE__ */ new Map();
var lastAttempt = /* @__PURE__ */ new Map();
var userClosed = /* @__PURE__ */ new Map();
var ATTEMPT_COOLDOWN = 6e4;
async function openVerifyWindow(session, { userInitiated = false } = {}) {
  const uid = session.binding?.uid;
  if (!uid) return { opened: false, reason: "\u8FD9\u4E2A\u8D26\u53F7\u6CA1\u6709 uid\uFF0C\u65E0\u6CD5\u5B9A\u4F4D" };
  const existing = openWindows.get(uid);
  if (existing) {
    return { opened: false, reason: "\u9A8C\u8BC1\u7A97\u53E3\u5DF2\u7ECF\u5F00\u7740" };
  }
  if (!userInitiated) {
    if (userClosed.has(uid)) {
      return { opened: false, reason: "\u7528\u6237\u5173\u6389\u4E86\u7A97\u53E3" };
    }
    const last = lastAttempt.get(uid) ?? 0;
    if (Date.now() - last < ATTEMPT_COOLDOWN) {
      return { opened: false, reason: "\u521A\u521A\u5DF2\u7ECF\u5C1D\u8BD5\u8FC7\u4E86" };
    }
  }
  lastAttempt.set(uid, Date.now());
  userClosed.delete(uid);
  const cookies = [...session.jar?.cookies?.values?.() ?? []];
  if (!cookies.length) return { opened: false, reason: "\u6CA1\u6709\u53EF\u7528\u7684 Cookie" };
  let browser;
  try {
    browser = await launchDebugBrowser({ url: "about:blank" });
  } catch (error) {
    return { opened: false, reason: error.message };
  }
  let cdp = null;
  try {
    cdp = await writeCookies(browser.port, cookies);
  } catch {
  }
  openWindows.set(uid, browser);
  if (cdp) autoPass(cdp).catch(() => {
  });
  return { opened: true };
}
async function writeCookies(port, cookies) {
  const { attachPage: attachPage2 } = await Promise.resolve().then(() => (init_cdp(), cdp_exports));
  for (let i = 0; i < 40; i++) {
    let cdp;
    try {
      cdp = await attachPage2(port);
      const list = cookies.filter((c) => c?.name).map((c) => ({
        name: c.name,
        value: c.value ?? "",
        url: COOKIE_URL,
        secure: c.secure ?? true,
        httpOnly: c.httpOnly ?? false,
        sameSite: c.sameSite || "Lax"
      }));
      if (list.length) await cdp.send("Network.setCookies", { cookies: list });
      await cdp.send("Page.navigate", { url: CHAT_URL });
      return cdp;
    } catch {
      try {
        cdp?.close?.();
      } catch {
      }
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("\u6D4F\u89C8\u5668\u542F\u52A8\u8D85\u65F6");
}
var AUTO_SAY = "\u4F60\u597D";
var EDITOR_FOUND = `(() => {
  const sels = ['textarea', '[contenteditable="true"]', '[contenteditable=""]'];
  for (const s of sels) { const el = document.querySelector(s); if (el && el.offsetParent !== null) return s; }
  return '';
})()`;
var CAPTCHA_FOUND = `(() => {
  const hits = [];
  for (const f of document.querySelectorAll('iframe')) {
    const s = f.src || '';
    if (/captcha|verify|secsdk|security/i.test(s)) hits.push('iframe ' + s.slice(0, 100));
  }
  for (const el of document.querySelectorAll('[class*="captcha" i],[id*="captcha" i]')) {
    if (el.offsetParent !== null) hits.push((el.tagName || '').toLowerCase() + ' ' + String(el.className || el.id).slice(0, 60));
  }
  return hits.slice(0, 5);
})()`;
async function pageEval(cdp, expression) {
  const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true });
  if (r?.exceptionDetails) throw new Error(r.exceptionDetails?.text || "\u9875\u9762\u811A\u672C\u51FA\u9519");
  return r?.result?.value;
}
async function waitUntil(cdp, expression, { tries = 40, gap = 500 } = {}) {
  for (let i = 0; i < tries; i++) {
    try {
      if (await pageEval(cdp, expression)) return true;
    } catch {
    }
    await new Promise((r) => setTimeout(r, gap));
  }
  return false;
}
async function saveCaptchaShot(cdp) {
  try {
    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    if (!data) return;
    const { mkdir: mkdir6, writeFile: writeFile7 } = await import("node:fs/promises");
    const { join: join10 } = await import("node:path");
    const { cacheRoot: cacheRoot2 } = await Promise.resolve().then(() => (init_paths(), paths_exports));
    const dir = join10(cacheRoot2(), "verify");
    await mkdir6(dir, { recursive: true });
    await writeFile7(join10(dir, `captcha-${Date.now()}.png`), Buffer.from(data, "base64"));
  } catch {
  }
}
async function autoPass(cdp, { gap = 500 } = {}) {
  if (!cdp?.send) return { sent: false, captcha: false };
  await waitUntil(cdp, `location.href.includes('doubao.com/chat') && document.readyState === 'complete'`, { tries: 60, gap });
  let sel = "";
  for (let i = 0; i < 40; i++) {
    try {
      sel = await pageEval(cdp, EDITOR_FOUND);
    } catch {
    }
    if (sel) break;
    await new Promise((r) => setTimeout(r, gap));
  }
  if (!sel) return { sent: false, captcha: false };
  await pageEval(cdp, `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (el) el.focus(); return !!el; })()`);
  await cdp.send("Input.insertText", { text: AUTO_SAY });
  await new Promise((r) => setTimeout(r, 200));
  for (const type of ["keyDown", "keyUp"]) {
    await cdp.send("Input.dispatchKeyEvent", {
      type,
      key: "Enter",
      code: "Enter",
      windowsVirtualKeyCode: 13,
      nativeVirtualKeyCode: 13
    });
  }
  let hits = [];
  for (let i = 0; i < 10; i++) {
    try {
      hits = await pageEval(cdp, CAPTCHA_FOUND) || [];
    } catch {
    }
    if (Array.isArray(hits) && hits.length) break;
    if (i === 9) break;
    await new Promise((r) => setTimeout(r, gap));
  }
  const captcha = Array.isArray(hits) && hits.length > 0;
  if (captcha) {
    console.warn(`[doubao] \u9A8C\u8BC1\u7A97\u53E3\u91CC\u51FA\u73B0\u9A8C\u8BC1\u7801\uFF08${hits[0]}\uFF09\uFF0C\u622A\u56FE\u5DF2\u5B58\u5230\u6570\u636E\u76EE\u5F55 verify/ \u4E0B\uFF0C\u8FD9\u4E00\u6B65\u5F97\u4EBA\u70B9\u3002`);
    await saveCaptchaShot(cdp);
  }
  return { sent: true, captcha, ...captcha ? { captchaHits: hits } : {} };
}
function verifyHint(session) {
  const enabled = autoWindowEnabled();
  if (enabled) {
    return "\u5DF2\u5C1D\u8BD5\u4E3A\u4F60\u6253\u5F00\u9A8C\u8BC1\u7A97\u53E3\u5E76\u81EA\u52A8\u53D1\u4E00\u6761\u6D88\u606F\uFF1B\u5982\u679C\u6CA1\u5F39\u51FA\u6765\uFF0C\u624B\u52A8\u6253\u5F00 https://www.doubao.com/chat/ \u53D1\u4E00\u53E5\u8BDD\u5373\u53EF\u3002";
  }
  return "\u6253\u5F00 https://www.doubao.com/chat/ \u53D1\u4E00\u53E5\u8BDD\u5373\u53EF\u89E3\u9664\u9A8C\u8BC1\uFF1B\u9A8C\u8BC1\u901A\u8FC7\u540E\u63D2\u4EF6\u4F1A\u81EA\u52A8\u63A2\u6D4B\u5E76\u6062\u590D\u3002";
}

// src/magpie/context.mjs
init_paths();
import { createHash as createHash3, randomUUID as randomUUID3 } from "node:crypto";
import { mkdir as mkdir3, readdir as readdir2, readFile as readFile5, rename as rename3, unlink as unlink3, writeFile as writeFile4, stat } from "node:fs/promises";
import { join as join6 } from "node:path";
var TTL_MS = 2 * 60 * 6e4;
var MAX_ENTRIES = 32;
function conversationKey(messages, selected) {
  const prefix = settledPrefix(messages);
  const shape = {
    // 换模型就得换会话：不同模型的上下文不通用
    model: `${selected.key}|${selected.modeId}|${selected.agentMode}`,
    // 工具定义变了也换：工具是会话级设定
    history: prefix.map((m) => [m.role, m.content, m.tool_calls ? m.tool_calls.length : 0])
  };
  if (!prefix.length) return { key: "empty", prefixCount: 0 };
  return {
    key: createHash3("sha256").update(JSON.stringify(shape)).digest("hex").slice(0, 32),
    prefixCount: prefix.length
  };
}
function settledPrefix(messages) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i]?.role === "assistant") return messages.slice(0, i);
  }
  return [];
}
var ConversationRegistry = class {
  constructor(session) {
    this.session = session;
    this.dir = join6(cacheRoot(), "contexts", createHash3("sha256").update(`${session.profile}:${session.uid}`).digest("hex"));
  }
  file(key) {
    return join6(this.dir, `${key}.json`);
  }
  /** 读出这个键对应的会话记录，没有就返回 undefined */
  async get(key) {
    if (key === "empty") return void 0;
    try {
      const raw = await readFile5(this.file(key), "utf8");
      const record = JSON.parse(raw);
      if (!record?.conversationId) return void 0;
      if (Date.now() - (record.updatedAt ?? 0) > TTL_MS) return void 0;
      return record;
    } catch (error) {
      if (error?.code !== "ENOENT") {
        await unlink3(this.file(key)).catch(() => {
        });
        console.warn(`[doubao] \u4F1A\u8BDD\u7F13\u5B58\u635F\u574F\u5DF2\u4E22\u5F03\uFF08${key.slice(0, 8)}\u2026\uFF09\uFF1A${error.message}`);
      }
      return void 0;
    }
  }
  /** 记下会话 id 与当前进度 */
  async put(key, record) {
    if (key === "empty") return;
    await mkdir3(this.dir, { recursive: true, mode: 448 });
    const next = { ...record, updatedAt: Date.now() };
    const temp = `${this.file(key)}.${randomUUID3()}.part`;
    await writeFile4(temp, JSON.stringify(next), { mode: 384 });
    await rename3(temp, this.file(key));
  }
  /** 删掉一个键对应的记录 */
  async delete(key) {
    if (!key || key === "empty") return;
    await unlink3(this.file(key)).catch(() => {
    });
  }
  /**
   * 清掉过期和超量的记录。
   *
   * onEvict 在删本地文件之前调用，参数是那条记录。长期会话被淘汰时，
   * 服务端那份会话也该删掉——本地不留记录了，就再没人会去用它，
   * 留着只是占服务端的会话列表。
   */
  async prune(onEvict = void 0) {
    let names;
    try {
      names = await readdir2(this.dir);
    } catch {
      return;
    }
    const entries = [];
    const now = Date.now();
    for (const name2 of names) {
      const path2 = join6(this.dir, name2);
      if (/\.part$/.test(name2)) {
        await unlink3(path2).catch(() => {
        });
        continue;
      }
      if (!/^[a-f0-9]{32}\.json$/.test(name2)) continue;
      try {
        const info = await stat(path2);
        entries.push({ path: path2, mtime: info.mtimeMs });
      } catch {
      }
    }
    const expired = entries.filter((item) => now - item.mtime > TTL_MS);
    const alive = entries.filter((item) => now - item.mtime <= TTL_MS).sort((a, b) => b.mtime - a.mtime);
    for (const item of [...expired, ...alive.slice(MAX_ENTRIES)]) {
      if (onEvict) {
        try {
          const record = JSON.parse(await readFile5(item.path, "utf8"));
          if (record?.conversationId) await onEvict(record);
        } catch {
        }
      }
      await unlink3(item.path).catch(() => {
      });
    }
  }
};

// src/magpie/image.mjs
import { createHash as createHash4, createHmac, randomUUID as randomUUID4 } from "node:crypto";

// src/magpie/http.mjs
var upstreamFetchImpl = (...args) => fetch(...args);
function setUpstreamFetch(fetcher) {
  upstreamFetchImpl = fetcher;
}
function upstreamFetch(...args) {
  return upstreamFetchImpl(...args);
}

// src/magpie/image.mjs
var IMAGEX_SERVICE = "a9rns2rl98";
var PREPARE_PATH = "/alice/resource/prepare_upload";
var PREPARE_BODY = { tenant_id: "5", scene_id: "5", resource_type: 2 };
var REGION = "cn-north-1";
var SERVICE = "imagex";
var IMAGEX_VERSION = "2018-08-01";
function sniffImage(buffer) {
  if (buffer.length < 12) return void 0;
  if (buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71) {
    if (buffer.length >= 24) {
      return { format: "png", mime: "image/png", width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
    }
    return { format: "png", mime: "image/png", width: 0, height: 0 };
  }
  if (buffer[0] === 255 && buffer[1] === 216) {
    let at = 2;
    while (at + 9 < buffer.length) {
      if (buffer[at] !== 255) {
        at++;
        continue;
      }
      const marker = buffer[at + 1];
      if ([192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marker)) {
        return { format: "jpeg", mime: "image/jpeg", height: buffer.readUInt16BE(at + 5), width: buffer.readUInt16BE(at + 7) };
      }
      at += 2 + buffer.readUInt16BE(at + 2);
    }
    return { format: "jpeg", mime: "image/jpeg", width: 0, height: 0 };
  }
  if (buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") {
    return { format: "webp", mime: "image/webp", width: 0, height: 0 };
  }
  if (buffer.subarray(0, 3).toString("ascii") === "GIF") {
    return { format: "gif", mime: "image/gif", width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  }
  return void 0;
}
function crc32(buffer) {
  let crc = 4294967295;
  for (let i = 0; i < buffer.length; i++) {
    crc ^= buffer[i];
    for (let bit = 0; bit < 8; bit++) crc = crc >>> 1 ^ 3988292384 & -(crc & 1);
  }
  return ((crc ^ 4294967295) >>> 0).toString(16).padStart(8, "0");
}
var hmac = (key, str) => createHmac("sha256", key).update(str, "utf8").digest();
var sha256hex = (data) => createHash4("sha256").update(data).digest("hex");
function signS3V4({ accessKeyId, secretAccessKey, sessionToken, method, host, path: path2 = "/", query = {}, body = Buffer.alloc(0), date = /* @__PURE__ */ new Date() }) {
  const amzDate = date.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const shortDate = amzDate.slice(0, 8);
  const payloadHash = sha256hex(Buffer.isBuffer(body) ? body : Buffer.from(body ?? ""));
  const baseHeaders = { host, "x-amz-date": amzDate };
  if (sessionToken) baseHeaders["x-amz-security-token"] = sessionToken;
  const names = Object.keys(baseHeaders).sort();
  const canonicalHeaders = names.map((k) => `${k}:${baseHeaders[k]}`).join("\n") + "\n";
  const signedHeaders = names.join(";");
  const canonicalQuery = Object.entries(query).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join("&");
  const canonicalRequest = [method.toUpperCase(), path2, canonicalQuery, canonicalHeaders, signedHeaders, payloadHash].join("\n");
  const scope = `${shortDate}/${REGION}/${SERVICE}/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256hex(canonicalRequest)].join("\n");
  const kDate = hmac(`AWS4${secretAccessKey}`, shortDate);
  const kRegion = hmac(kDate, REGION);
  const kService = hmac(kRegion, SERVICE);
  const kSigning = hmac(kService, "aws4_request");
  const signature = hmac(kSigning, stringToSign).toString("hex");
  const headers = {
    "x-amz-date": amzDate,
    "x-amz-content-sha256": payloadHash
  };
  if (sessionToken) headers["x-amz-security-token"] = sessionToken;
  headers["Authorization"] = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
  return { headers, canonicalQuery };
}
async function imagexCall(token, host, action, extraQuery, body = Buffer.alloc(0), method = "POST", signal) {
  const query = { Action: action, Version: IMAGEX_VERSION, ...extraQuery };
  const { headers } = signS3V4({
    accessKeyId: token.access_key,
    secretAccessKey: token.secret_key,
    sessionToken: token.session_token,
    method,
    host,
    path: "/",
    query,
    body
  });
  const qs = Object.entries(query).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join("&");
  const init = { method, headers: { ...headers } };
  if (method !== "GET") {
    init.headers["Content-Type"] = "application/json";
    init.body = body;
  }
  if (signal) init.signal = signal;
  const response = await upstreamFetch(`https://${host}/?${qs}`, init);
  const text2 = await response.text();
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    json = void 0;
  }
  if (!response.ok || json?.ResponseMetadata?.Error) {
    const code = json?.ResponseMetadata?.Error?.Code ?? response.status;
    const msg = json?.ResponseMetadata?.Error?.Message ?? text2.slice(0, 200);
    throw new ProviderError(`\u56FE\u7247${action === "ApplyImageUpload" ? "\u4E0A\u4F20\u7533\u8BF7" : "\u63D0\u4EA4"}\u5931\u8D25\uFF1A${code} ${msg}`, 502, "image_upload_failed");
  }
  return json?.Result ?? {};
}
async function readImageBytes(image, signal) {
  if (Buffer.isBuffer(image?.data)) return image.data;
  const url = typeof image === "string" ? image : image?.data;
  if (typeof url !== "string") throw new ProviderError("\u56FE\u7247\u6570\u636E\u683C\u5F0F\u4E0D\u5BF9\u3002", 400, "unsupported_image");
  const dataUrl = url.match(/^data:([^;,]+)?(;base64)?,(.*)$/s);
  if (dataUrl) {
    return dataUrl[2] ? Buffer.from(dataUrl[3], "base64") : Buffer.from(decodeURIComponent(dataUrl[3]), "utf8");
  }
  if (/^https?:\/\//.test(url)) {
    const response = await upstreamFetch(url, { signal });
    if (!response.ok) throw new ProviderError(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1AHTTP ${response.status}`, 502, "image_fetch_failed");
    return Buffer.from(await response.arrayBuffer());
  }
  throw new ProviderError("\u53EA\u652F\u6301 data: \u6216 http(s): \u5F00\u5934\u7684\u56FE\u7247\u5730\u5740\u3002", 400, "unsupported_image");
}
async function uploadImage(session, image, signal) {
  const buffer = await readImageBytes(image, signal);
  const info = sniffImage(buffer);
  if (!info) throw new ProviderError("\u4E0D\u8BA4\u8BC6\u7684\u56FE\u7247\u683C\u5F0F\uFF0C\u53EA\u652F\u6301 png / jpeg / webp / gif\u3002", 400, "unsupported_image");
  if (buffer.length > 20 * 1024 * 1024) throw new ProviderError("\u56FE\u7247\u8D85\u8FC7 20MB\u3002", 400, "image_too_large");
  const prepared = await session.json(PREPARE_PATH, PREPARE_BODY);
  const token = prepared?.upload_auth_token ?? prepared?.data?.upload_auth_token;
  const host = prepared?.upload_host ?? prepared?.data?.upload_host;
  const serviceId = prepared?.service_id ?? prepared?.data?.service_id ?? IMAGEX_SERVICE;
  if (!token?.access_key || !token?.secret_key || !host) {
    throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u8FD4\u56DE\u56FE\u7247\u4E0A\u4F20\u51ED\u636E\uFF0C\u53EF\u80FD\u662F\u63A5\u53E3\u53D8\u4E86\u3002", 502, "image_upload_failed");
  }
  const applied = await imagexCall(
    token,
    host,
    "ApplyImageUpload",
    {
      ServiceId: serviceId,
      NeedFallback: "true",
      FileSize: String(buffer.length),
      FileExtension: `.${info.format === "jpeg" ? "jpg" : info.format}`
    },
    Buffer.alloc(0),
    "GET",
    signal
  );
  const address = applied.UploadAddress;
  const store = address?.StoreInfos?.[0];
  const uploadHost = address?.UploadHosts?.[0];
  if (!store?.StoreUri || !store?.Auth || !uploadHost || !address?.SessionKey) {
    throw new ProviderError("\u8C46\u5305\u6CA1\u6709\u8FD4\u56DE\u56FE\u7247\u4E0A\u4F20\u5730\u5740\uFF0C\u53EF\u80FD\u662F\u63A5\u53E3\u53D8\u4E86\u3002", 502, "image_upload_failed");
  }
  const putHeaders = {
    "Content-CRC32": crc32(buffer),
    "Content-Type": "application/octet-stream"
  };
  const uid = session.binding?.uid;
  if (uid) putHeaders["X-Storage-U"] = String(uid);
  putHeaders["Authorization"] = store.Auth;
  const putResponse = await upstreamFetch(`https://${uploadHost}/upload/v1/${store.StoreUri}`, {
    method: "POST",
    headers: putHeaders,
    body: buffer,
    signal
  });
  const putText = await putResponse.text();
  if (!putResponse.ok) {
    throw new ProviderError(`\u56FE\u7247\u4E0A\u4F20\u5230 TOS \u5931\u8D25\uFF1AHTTP ${putResponse.status} ${putText.slice(0, 160)}`, 502, "image_upload_failed");
  }
  const committed = await imagexCall(
    token,
    host,
    "CommitImageUpload",
    { ServiceId: serviceId },
    Buffer.from(JSON.stringify({ SessionKey: address.SessionKey, SuccessOids: [store.StoreUri] })),
    "POST",
    signal
  );
  const imageUri = committed?.Results?.[0]?.Uri ?? committed?.PluginResult?.[0]?.ImageUri ?? store.StoreUri;
  if (!imageUri) throw new ProviderError("\u56FE\u7247\u63D0\u4EA4\u540E\u6CA1\u62FF\u5230\u5730\u5740\uFF0C\u53EF\u80FD\u662F\u63A5\u53E3\u53D8\u4E86\u3002", 502, "image_upload_failed");
  const plugin = committed?.PluginResult?.[0];
  const width = plugin?.ImageWidth ?? info.width;
  const height = plugin?.ImageHeight ?? info.height;
  const format = (plugin?.ImageFormat ?? info.format).toLowerCase();
  return {
    type: 1,
    identifier: randomUUID4(),
    image: {
      name: image.name || `image.${format}`,
      uri: imageUri,
      image_ori: {
        url: "",
        width,
        height,
        format,
        url_formats: {}
      }
    },
    parse_state: 0,
    review_state: 1,
    upload_status: 1,
    progress: 100,
    src: ""
  };
}

// src/magpie/image-source.mjs
import { basename } from "node:path";
var MAX_BYTES = 20 * 1024 * 1024;
async function loadImage(url, signal) {
  const text2 = String(url || "");
  if (!text2) throw new ProviderError("\u56FE\u7247\u5730\u5740\u4E3A\u7A7A\u3002", 400, "invalid_image");
  const dataMatch = text2.match(/^data:([^;,]+)?(;base64)?,(.*)$/s);
  if (dataMatch) {
    const mime = dataMatch[1] || "image/png";
    if (!/^image\//.test(mime)) throw new ProviderError(`\u4E0D\u652F\u6301\u7684\u5185\u5BB9\u7C7B\u578B ${mime}\u3002`, 400, "unsupported_image");
    let data;
    if (dataMatch[2]) {
      data = Buffer.from(dataMatch[3], "base64");
    } else {
      data = Buffer.from(decodeURIComponent(dataMatch[3]), "utf8");
    }
    if (data.length > MAX_BYTES) throw new ProviderError("\u56FE\u7247\u8D85\u8FC7 20MB\u3002", 400, "image_too_large");
    return { data, name: `image.${mime.split("/")[1] || "png"}` };
  }
  if (/^https?:\/\//i.test(text2)) {
    const response = await upstreamFetch(text2, { signal: signal ?? AbortSignal.timeout(6e4) });
    if (!response.ok) throw new ProviderError(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF08${response.status}\uFF09\u3002`, 400, "image_download_failed");
    const length = Number(response.headers.get("content-length") || 0);
    if (length > MAX_BYTES) throw new ProviderError("\u56FE\u7247\u8D85\u8FC7 20MB\u3002", 400, "image_too_large");
    const data = Buffer.from(await response.arrayBuffer());
    if (data.length > MAX_BYTES) throw new ProviderError("\u56FE\u7247\u8D85\u8FC7 20MB\u3002", 400, "image_too_large");
    const name2 = basename(new URL(text2).pathname) || "image.png";
    return { data, name: name2 };
  }
  const { readFile: readFile7 } = await import("node:fs/promises");
  const path2 = text2.startsWith("file://") ? new URL(text2).pathname : text2;
  try {
    const data = await readFile7(path2);
    if (data.length > MAX_BYTES) throw new ProviderError("\u56FE\u7247\u8D85\u8FC7 20MB\u3002", 400, "image_too_large");
    return { data, name: basename(path2) || "image.png" };
  } catch (error) {
    if (error instanceof ProviderError) throw error;
    throw new ProviderError(`\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5931\u8D25\uFF1A${error.message}`, 400, "image_read_failed");
  }
}

// src/magpie/responses.mjs
import { randomUUID as randomUUID5 } from "node:crypto";
function contentText(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.map((part) => {
    if (typeof part === "string") return part;
    if (part?.type === "input_text" || part?.type === "output_text" || part?.type === "text") return part.text ?? "";
    return "";
  }).join("");
}
function responsesToChat(body) {
  const messages = [];
  if (typeof body.instructions === "string" && body.instructions) {
    messages.push({ role: "system", content: body.instructions });
  }
  const input = body.input;
  if (typeof input === "string") {
    messages.push({ role: "user", content: input });
  } else if (Array.isArray(input)) {
    for (const item of input) {
      if (!item || typeof item !== "object") continue;
      const type = item.type ?? (item.role ? "message" : void 0);
      if (type === "function_call") {
        const call = {
          id: item.call_id || item.id || `call_${randomUUID5().replaceAll("-", "")}`,
          type: "function",
          function: { name: item.name ?? "", arguments: typeof item.arguments === "string" ? item.arguments : JSON.stringify(item.arguments ?? {}) }
        };
        const last = messages[messages.length - 1];
        if (last?.role === "assistant") {
          last.tool_calls = [...last.tool_calls ?? [], call];
        } else {
          messages.push({ role: "assistant", content: null, tool_calls: [call] });
        }
        continue;
      }
      if (type === "function_call_output") {
        messages.push({ role: "tool", tool_call_id: item.call_id ?? item.id ?? "", content: contentText(item.output) });
        continue;
      }
      const role = item.role === "developer" ? "system" : item.role || "user";
      messages.push({ role, content: contentText(item.content) });
    }
  }
  const chat2 = { ...body, messages };
  delete chat2.input;
  delete chat2.instructions;
  if (body.max_output_tokens !== void 0 && chat2.max_tokens === void 0) {
    chat2.max_tokens = body.max_output_tokens;
    delete chat2.max_output_tokens;
  }
  if (Array.isArray(body.tools)) {
    chat2.tools = body.tools.filter((tool) => tool && (tool.type === "function" || tool.name)).map((tool) => tool.function ? tool : { type: "function", function: { name: tool.name, description: tool.description, parameters: tool.parameters } });
  }
  return chat2;
}
function messageToOutput(message, model) {
  const items = [];
  const text2 = typeof message?.content === "string" ? message.content : "";
  if (text2) {
    items.push({
      type: "message",
      id: `msg_${randomUUID5().replaceAll("-", "")}`,
      status: "completed",
      role: "assistant",
      content: [{ type: "output_text", text: text2, annotations: [] }]
    });
  }
  for (const call of message?.tool_calls ?? []) {
    items.push({
      type: "function_call",
      id: `fc_${randomUUID5().replaceAll("-", "")}`,
      call_id: call.id,
      name: call.function?.name ?? "",
      arguments: call.function?.arguments ?? "{}",
      status: "completed"
    });
  }
  return items;
}
function chatToResponses(completion, model) {
  const message = completion?.choices?.[0]?.message ?? {};
  const usage = completion?.usage ?? {};
  return {
    id: `resp_${randomUUID5().replaceAll("-", "")}`,
    object: "response",
    created_at: completion?.created ?? Math.floor(Date.now() / 1e3),
    status: "completed",
    model: completion?.model ?? model,
    output: messageToOutput(message, model),
    usage: {
      input_tokens: usage.prompt_tokens ?? 0,
      output_tokens: usage.completion_tokens ?? 0,
      total_tokens: usage.total_tokens ?? 0
    }
  };
}
function responsesEventStream(meta, deltas, usageOf2, prepared, decode) {
  const encoder = new TextEncoder();
  const responseId = `resp_${randomUUID5().replaceAll("-", "")}`;
  const itemId = `msg_${randomUUID5().replaceAll("-", "")}`;
  const send = (event, data) => encoder.encode(`event: ${event}
data: ${JSON.stringify(data)}

`);
  let canceled = false;
  const iterator = deltas[Symbol.asyncIterator]();
  const buffered = Boolean(prepared?.tools || prepared?.structured);
  return new ReadableStream({
    async start(controller) {
      controller.enqueue(send("response.created", {
        type: "response.created",
        response: { id: responseId, object: "response", created_at: meta.created, status: "in_progress", model: meta.model, output: [] }
      }));
      let text2 = "";
      const raw = [];
      try {
        while (true) {
          if (canceled) return;
          const next = await iterator.next();
          if (next.done) break;
          const piece = next.value.content ?? "";
          if (!piece) continue;
          raw.push(piece);
          if (buffered) {
            continue;
          }
          text2 += piece;
          controller.enqueue(send("response.output_text.delta", {
            type: "response.output_text.delta",
            item_id: itemId,
            output_index: 0,
            content_index: 0,
            delta: piece
          }));
        }
      } catch (error) {
        const detail = { code: error?.code ?? "upstream_error", message: error?.message ?? "\u8C46\u5305\u8FD4\u56DE\u9519\u8BEF" };
        if (error?.code === "quota_exhausted") {
          detail.status = error.status ?? 429;
          if (error.resetsAt) detail.resets_at = error.resetsAt;
        }
        controller.enqueue(send("response.failed", {
          type: "response.failed",
          response: {
            id: responseId,
            object: "response",
            status: "failed",
            model: meta.model,
            output: [],
            error: detail
          }
        }));
        controller.close();
        return;
      }
      let toolCalls = [];
      if (buffered) {
        try {
          const message = decode(raw.join(""), prepared);
          toolCalls = message.tool_calls ?? [];
          text2 = message.content ?? "";
        } catch (error) {
          controller.enqueue(send("response.failed", {
            type: "response.failed",
            response: {
              id: responseId,
              object: "response",
              status: "failed",
              model: meta.model,
              output: [],
              error: { code: error?.code ?? "invalid_tool_response", message: error?.message ?? "\u8C46\u5305\u8FD4\u56DE\u7684\u5DE5\u5177\u8C03\u7528\u65E0\u6CD5\u89E3\u6790" }
            }
          }));
          controller.close();
          return;
        }
      }
      if (!toolCalls.length) {
        controller.enqueue(send("response.output_item.added", {
          type: "response.output_item.added",
          output_index: 0,
          item: { type: "message", id: itemId, status: "in_progress", role: "assistant", content: [] }
        }));
        controller.enqueue(send("response.content_part.added", {
          type: "response.content_part.added",
          item_id: itemId,
          output_index: 0,
          content_index: 0,
          part: { type: "output_text", text: "", annotations: [] }
        }));
        if (buffered && text2) {
          controller.enqueue(send("response.output_text.delta", {
            type: "response.output_text.delta",
            item_id: itemId,
            output_index: 0,
            content_index: 0,
            delta: text2
          }));
        }
      }
      controller.enqueue(send("response.output_text.done", {
        type: "response.output_text.done",
        item_id: itemId,
        output_index: 0,
        content_index: 0,
        text: text2
      }));
      const output = [];
      if (toolCalls.length) {
        for (const [index, call] of toolCalls.entries()) {
          const callId = call.id || `call_${randomUUID5().replaceAll("-", "")}`;
          const item = {
            type: "function_call",
            id: `fc_${randomUUID5().replaceAll("-", "")}`,
            call_id: callId,
            name: call.function?.name,
            arguments: call.function?.arguments ?? "{}",
            status: "completed"
          };
          controller.enqueue(send("response.output_item.added", {
            type: "response.output_item.added",
            output_index: index,
            item: { ...item, status: "in_progress", arguments: "" }
          }));
          controller.enqueue(send("response.function_call_arguments.delta", {
            type: "response.function_call_arguments.delta",
            item_id: item.id,
            output_index: index,
            delta: item.arguments
          }));
          controller.enqueue(send("response.function_call_arguments.done", {
            type: "response.function_call_arguments.done",
            item_id: item.id,
            output_index: index,
            arguments: item.arguments
          }));
          controller.enqueue(send("response.output_item.done", {
            type: "response.output_item.done",
            output_index: index,
            item
          }));
          output.push(item);
        }
        if (text2) {
          const msg = { type: "message", id: itemId, status: "completed", role: "assistant", content: [{ type: "output_text", text: text2, annotations: [] }] };
          controller.enqueue(send("response.content_part.done", {
            type: "response.content_part.done",
            item_id: itemId,
            output_index: 0,
            content_index: 0,
            part: { type: "output_text", text: text2, annotations: [] }
          }));
          controller.enqueue(send("response.output_item.done", { type: "response.output_item.done", output_index: toolCalls.length, item: msg }));
          output.push(msg);
        }
      } else {
        controller.enqueue(send("response.content_part.done", {
          type: "response.content_part.done",
          item_id: itemId,
          output_index: 0,
          content_index: 0,
          part: { type: "output_text", text: text2, annotations: [] }
        }));
        const msg = { type: "message", id: itemId, status: "completed", role: "assistant", content: [{ type: "output_text", text: text2, annotations: [] }] };
        controller.enqueue(send("response.output_item.done", { type: "response.output_item.done", output_index: 0, item: msg }));
        output.push(msg);
      }
      controller.enqueue(send("response.completed", {
        type: "response.completed",
        response: {
          id: responseId,
          object: "response",
          created_at: meta.created,
          status: "completed",
          model: meta.model,
          output,
          usage: usageOf2(text2)
        }
      }));
      controller.close();
    },
    async cancel() {
      canceled = true;
      try {
        await iterator.return?.();
      } catch {
      }
    }
  });
}

// src/magpie/diag.mjs
init_paths();
import { randomUUID as randomUUID6 } from "node:crypto";
import { mkdir as mkdir4, readdir as readdir3, writeFile as writeFile5 } from "node:fs/promises";
import { join as join7 } from "node:path";
function redactText(text2) {
  if (typeof text2 !== "string") return text2;
  const cleaned = scrubSecrets(text2);
  if (cleaned.length <= 200) return cleaned;
  return `[${cleaned.length} chars] ${cleaned.slice(0, 120)}\u2026`;
}
function scrubSecrets(text2) {
  let out = text2;
  out = out.replace(
    /\b(api[_-]?key|token|secret|password|passwd|pwd|authorization|cookie|sessionid|sessionid_ss)\b(\s*[:=]\s*["']?)([A-Za-z0-9_\-./+=]{12,})/gi,
    (_m, name2, sep) => `${name2}${sep}[REDACTED]`
  );
  out = out.replace(/\b(Bearer|Basic)\s+[A-Za-z0-9_\-./+=]{16,}/gi, "$1 [REDACTED]");
  out = out.replace(/\b(sk|pk|ghp|gho|github_pat)_[A-Za-z0-9_]{16,}/g, "[REDACTED_KEY]");
  out = out.replace(/\bAKIA[0-9A-Z]{16}\b/g, "[REDACTED_AWS_KEY]");
  return out;
}
function redactBody(body) {
  if (!body || typeof body !== "object") return body;
  const out = structuredClone(body);
  for (const message of Array.isArray(out.messages) ? out.messages : []) {
    for (const block of Array.isArray(message.content_block) ? message.content_block : []) {
      const text2 = block?.content?.text_block?.text;
      if (typeof text2 === "string") block.content.text_block.text = redactText(text2);
      const text22 = block?.content?.attachment_block;
      if (text22 && typeof text22 === "object") {
        for (const a of Array.isArray(text22.attachments) ? text22.attachments : []) {
          if (typeof a?.url === "string" && a.url.length > 200) a.url = `[${a.url.length} chars]`;
        }
      }
    }
  }
  return out;
}
function bodyStats(body) {
  const blocks = body?.messages?.[0]?.content_block || [];
  let textChars = 0;
  let attachmentChars = 0;
  for (const block of blocks) {
    if (block?.content?.text_block?.text) textChars += String(block.content.text_block.text).length;
    if (block?.content?.attachment_block) attachmentChars += JSON.stringify(block.content.attachment_block).length;
  }
  return {
    totalChars: JSON.stringify(body).length,
    promptChars: textChars,
    attachmentChars,
    toolCount: body?.option?.tools?.length ?? 0
  };
}
async function saveDiagnostic(error, body, prepared, session) {
  try {
    const dir = join7(cacheRoot(), "diagnostics");
    await mkdir4(dir, { recursive: true, mode: 448 });
    const record = {
      at: (/* @__PURE__ */ new Date()).toISOString(),
      status: error?.status ?? 0,
      code: error?.code ?? "",
      upstreamCode: error?.upstreamCode ?? void 0,
      // 错误消息也要脱敏：上游有时会把用户输入回显在 message 里
      // （比如「common invalid param: <某个字段值>」），直接落盘等于泄漏。
      message: redactText(String(error?.message ?? "")).slice(0, 500),
      model: prepared?.request?.model,
      promptTruncated: prepared?.promptTruncated ?? false,
      promptChars: prepared?.prompt?.length ?? 0,
      stats: bodyStats(body),
      body: redactBody(body),
      account: session?.uid ? String(session.uid) : void 0
    };
    const file = join7(dir, `${Date.now()}-${randomUUID6().slice(0, 8)}.json`);
    await writeFile5(file, JSON.stringify(record, null, 2), { mode: 384 });
    return file;
  } catch {
    return void 0;
  }
}
async function pruneDiagnostics(keep = 20) {
  try {
    const dir = join7(cacheRoot(), "diagnostics");
    const names = (await readdir3(dir)).filter((n) => n.endsWith(".json")).sort();
    for (const name2 of names.slice(0, Math.max(0, names.length - keep))) {
      await (await import("node:fs/promises")).unlink(join7(dir, name2)).catch(() => {
      });
    }
  } catch {
  }
}

// src/magpie/chat.mjs
async function chat(session, input, init = {}) {
  const request = new Request(input, init);
  const url = new URL(request.url);
  if (url.origin !== BASE || request.method !== "POST") {
    return errorResponse(new ProviderError("\u63D2\u4EF6\u53EA\u63A5\u53D7\u53D1\u5F80\u8C46\u5305\u7F51\u5173\u7684 POST \u8BF7\u6C42\u3002", 400, "unsupported_endpoint"));
  }
  const isResponses = url.pathname.replace(/\/+$/, "").endsWith("/responses");
  const abort = new AbortController();
  const signal = AbortSignal.any([request.signal, abort.signal]);
  let lease;
  let upstream;
  let prepared;
  const timeline = { started: Date.now() };
  const mark = (name2) => {
    timeline[name2] = Date.now() - timeline.started;
  };
  try {
    let body;
    try {
      body = await request.json();
    } catch (cause) {
      throw new ProviderError(`\u8BF7\u6C42\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${cause.message}`, 400, "invalid_json", { cause });
    }
    if (isResponses) body = responsesToChat(body);
    prepared = prepareRequest(body);
    await session.ready(signal);
    mark("sessionReady");
    let left = session.challengeLeft?.() ?? 0;
    if (left > 0) {
      if (session.probeChallenge) await session.probeChallenge(signal);
      left = session.challengeLeft?.() ?? 0;
    }
    if (left > 0) {
      const minutes = Math.ceil(left / 6e4);
      if (autoWindowEnabled()) openVerifyWindow(session).catch(() => {
      });
      throw new ProviderError(
        `\u8C46\u5305\u98CE\u63A7\u51B7\u5374\u4E2D\uFF08\u7EA6 ${minutes} \u5206\u949F\u540E\u81EA\u52A8\u6062\u590D\uFF09\u3002${verifyHint(session)}`,
        403,
        "captcha_required"
      );
    }
    const catalog = await session.models(signal);
    mark("models");
    const selected = selectModel(catalog, prepared.request);
    const registry = new ConversationRegistry(session);
    const { key: ctxKey } = conversationKey(prepared.conversation, selected);
    const reuse = await registry.get(ctxKey);
    if (reuse) mark("ctxReuse");
    const lastIndex = reuse?.messageIndex ?? 0;
    let upstreamUsage;
    let attachments = [];
    if (prepared.images?.length) {
      attachments = await Promise.all(prepared.images.map(async (url2) => {
        const image = await loadImage(url2);
        return uploadImage(session, image, signal);
      }));
      mark("imagesUploaded");
    }
    upstream = upstreamBody(session, prepared, selected, attachments, reuse);
    const sentChars = upstream.messages[0].content_block.filter((b) => b.block_type === 1e4).reduce((n, b) => n + (b.content?.text_block?.text?.length ?? 0), 0);
    lease = new ConversationLease(session, upstream, reuse);
    const response = await session.exclusive(async () => {
      await lease.begin();
      mark("leaseBegin");
      return session.request("/chat/completion", upstream, signal, {}, {
        Accept: "text/event-stream",
        "Accept-Encoding": "identity",
        "Cache-Control": "no-cache, no-transform"
      });
    });
    mark("upstreamHeaders");
    async function* tracked() {
      let failure;
      let firstDelta = true;
      let ackedId = reuse?.conversationId;
      let rawContent = "";
      let wallProbe = "";
      let wallProbing = true;
      try {
        for await (const delta of readDoubao(response, signal, (event, data) => {
          lease.observe(event, data);
          if (event === "SSE_ACK") {
            const id = String(data?.ack_client_meta?.conversation_id ?? "");
            if (/^[1-9]\d*$/.test(id)) ackedId = id;
          }
        }, (usage) => {
          upstreamUsage = usage;
        })) {
          if (firstDelta) {
            mark("upstreamFirstDelta");
            firstDelta = false;
          }
          if (wallProbing && delta.content) {
            wallProbe += delta.content;
            const probe = probeQuotaWall(wallProbe);
            if (probe.wall) throw quotaWallError(wallProbe);
            if (!probe.hold) {
              wallProbing = false;
              rawContent += wallProbe;
              yield { ...delta, content: wallProbe };
              wallProbe = "";
            }
            continue;
          }
          rawContent += delta.content ?? "";
          yield delta;
        }
        if (wallProbe) {
          rawContent += wallProbe;
          yield { content: wallProbe };
          wallProbe = "";
        }
        if (ackedId) {
          let reply;
          try {
            reply = decodeReply(rawContent, prepared);
          } catch {
            reply = { role: "assistant", content: rawContent };
          }
          const assistantEntry = {
            role: "assistant",
            content: reply?.content ?? "",
            ...reply?.tool_calls?.length ? { tool_calls: reply.tool_calls } : {}
          };
          const { key: nextKey } = conversationKey([...prepared.conversation, assistantEntry], selected);
          if (nextKey !== "empty") {
            await registry.put(nextKey, {
              conversationId: ackedId,
              messageIndex: lastIndex + 2
            }).catch(() => {
            });
            if (reuse && ctxKey !== nextKey) await registry.delete(ctxKey);
            await lease.release();
            registry.prune((record) => deleteConversation(session, record.conversationId)).catch(() => {
            });
          }
        }
      } catch (error) {
        failure = error;
        if (reuse) registry.delete(ctxKey).catch(() => {
        });
        if (error?.code === "captcha_required") {
          session.noteChallenge?.();
          if (autoWindowEnabled()) openVerifyWindow(session).catch(() => {
          });
        }
        throw error;
      } finally {
        mark("streamEnd");
        logTimeline(timeline, prepared, "\u5B8C\u6210");
        await lease.finish(failure);
      }
    }
    const source = tracked();
    const meta = { id: `chatcmpl-${randomUUID7()}`, created: Math.floor(Date.now() / 1e3), model: prepared.request.model };
    if (!prepared.request.stream) {
      let content = "";
      let reasoning = "";
      for await (const delta of source) {
        content += delta.content ?? "";
        reasoning += delta.reasoning_content ?? "";
      }
      const message = decodeReply(content, prepared);
      if (reasoning) message.reasoning_content = reasoning;
      const completion = {
        id: meta.id,
        object: "chat.completion",
        created: meta.created,
        model: meta.model,
        choices: [{ index: 0, message, finish_reason: message.tool_calls ? "tool_calls" : "stop" }],
        usage: buildUsage(prepared, content + reasoning, upstreamUsage, sentChars)
      };
      if (isResponses) return Response.json(chatToResponses(completion, meta.model));
      return Response.json(completion);
    }
    if (isResponses) {
      const finalUsage = (text2) => {
        const u = buildUsage(prepared, text2, upstreamUsage, sentChars);
        return {
          input_tokens: u.prompt_tokens,
          output_tokens: u.completion_tokens,
          total_tokens: u.total_tokens,
          ...u.prompt_tokens_details ? { input_tokens_details: u.prompt_tokens_details } : {}
        };
      };
      return new Response(responsesEventStream(meta, source, finalUsage, prepared, decodeReply), {
        headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" }
      });
    }
    return sseResponse(source, meta, prepared, abort, () => upstreamUsage, sentChars);
  } catch (error) {
    abort.abort();
    if (error?.status === 400 && upstream && prepared) {
      const file = await saveDiagnostic(error, upstream, prepared, session);
      if (file) await pruneDiagnostics();
    }
    mark("failed");
    logTimeline(timeline, prepared, "\u5931\u8D25");
    try {
      await lease?.finish(error);
    } catch (cleanupError) {
      return errorResponse(cleanupError);
    }
    return errorResponse(error);
  }
}
function logTimeline(timeline, prepared, tag) {
  const total = Date.now() - timeline.started;
  if (total < 1e4 && tag !== "\u5931\u8D25") return;
  const segs = Object.entries(timeline).filter(([k]) => k !== "started").map(([k, v]) => `${k}=${v}ms`).join(" ");
  const extra = [
    prepared?.images?.length ? `\u56FE\u7247 ${prepared.images.length} \u5F20` : "",
    prepared?.prompt ? `prompt ${prepared.prompt.length} \u5B57\u7B26` : ""
  ].filter(Boolean).join("\uFF0C");
  console.warn(`[doubao] \u8BF7\u6C42${tag} \u603B\u8017\u65F6 ${total}ms\uFF08${segs}${extra ? "\uFF0C" + extra : ""}\uFF09`);
}
function looksLikeToolJson(text2) {
  const head = String(text2 ?? "").trimStart();
  if (!head) return false;
  if (head.startsWith("{")) return true;
  if (head.startsWith("```")) return /^```(?:json)?\s*\{/i.test(head);
  const brace = head.indexOf("{");
  if (brace > 0 && brace < 200) {
    const before = head.slice(0, brace);
    if (/[：:，,、（(]\s*$/.test(before)) return false;
    if (/[。！？.!?]\s*$/.test(before)) return false;
    return /tool|调用|执行|读取|运行/.test(before);
  }
  return false;
}
function decided(text2) {
  const head = String(text2 ?? "").trimStart();
  if (!head) return false;
  if (head.startsWith("{")) return true;
  if (head.startsWith("`")) {
    return !(/^`{1,2}$/.test(head) || /^```(?:j|js|jso)$/i.test(head) || /^```(?:json)?\s*$/i.test(head));
  }
  return true;
}
function sseResponse(source, meta, prepared, abort, getUsage = () => void 0, sentChars = void 0) {
  const encoder = new TextEncoder();
  let canceled = false;
  const iterator = source[Symbol.asyncIterator]();
  let output = "";
  const startedAt = Date.now();
  let upstreamFirstAt = 0;
  const finalUsage = () => buildUsage(prepared, output, getUsage(), sentChars);
  const emit = (controller, delta, finish = null, usage) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk(meta, delta, finish, usage))}

`));
  const closeWithDone = (controller, finish = "stop") => {
    emit(controller, {}, finish, finalUsage());
    controller.enqueue(encoder.encode("data: [DONE]\n\n"));
    controller.close();
  };
  const buffered = Boolean(prepared.tools || prepared.structured);
  let mode = buffered ? "" : "text";
  let pendingText = "";
  let done = false;
  const stream = new ReadableStream({
    async pull(controller) {
      try {
        if (canceled) return;
        if (mode === "") {
          while (!done && !decided(pendingText)) {
            const next = await iterator.next();
            if (next.done) {
              done = true;
              break;
            }
            if (!upstreamFirstAt) upstreamFirstAt = Date.now() - startedAt;
            const piece = next.value;
            pendingText += piece.content ?? "";
            if (piece.reasoning_content) {
              output += piece.reasoning_content;
              emit(controller, { reasoning_content: piece.reasoning_content });
              return;
            }
          }
          if (!pendingText) {
            mode = buffered ? "tool" : "text";
          } else {
            mode = prepared.structured || looksLikeToolJson(pendingText) ? "tool" : "text";
          }
          if (mode === "text") {
            if (pendingText) {
              output += pendingText;
              emit(controller, { role: "assistant", content: pendingText });
              pendingText = "";
            }
            if (done) return closeWithDone(controller);
            return;
          }
        }
        if (mode === "text") {
          while (!canceled) {
            const next = await iterator.next();
            if (next.done) return closeWithDone(controller);
            const piece = next.value;
            if (piece.reasoning_content) {
              output += piece.reasoning_content;
              emit(controller, { reasoning_content: piece.reasoning_content });
              if (!piece.content) return;
            }
            if (piece.content) {
              output += piece.content;
              emit(controller, { content: piece.content });
              return;
            }
          }
          return;
        }
        while (!done) {
          const next = await iterator.next();
          if (next.done) {
            done = true;
            break;
          }
          if (!upstreamFirstAt) upstreamFirstAt = Date.now() - startedAt;
          pendingText += next.value.content ?? "";
          if (next.value.reasoning_content) {
            output += next.value.reasoning_content;
            emit(controller, { reasoning_content: next.value.reasoning_content });
            return;
          }
        }
        if (canceled) return;
        const text2 = pendingText;
        const total = Date.now() - startedAt;
        if (total > 5e3) {
          console.warn(
            `[doubao] \u5DE5\u5177\u8C03\u7528\u6574\u6BB5\u8017\u65F6 ${total}ms\uFF08\u4E0A\u6E38\u9996\u5757 ${upstreamFirstAt}ms\uFF0C\u56DE\u590D ${text2.length} \u5B57\uFF09\u3002\u5DE5\u5177\u8C03\u7528\u5FC5\u987B\u6536\u5B8C\u624D\u80FD\u89E3\u6790\uFF0C\u8FD9\u6BB5\u7B49\u5F85\u65E0\u6CD5\u907F\u514D\u3002`
          );
        }
        const message = decodeReply(text2, prepared);
        const delta = { role: "assistant" };
        if (message.content) delta.content = message.content;
        if (message.tool_calls) delta.tool_calls = message.tool_calls.map((call, index) => ({ index, ...call }));
        output += text2;
        if (delta.content || delta.tool_calls) emit(controller, delta);
        closeWithDone(controller, message.tool_calls ? "tool_calls" : "stop");
        return;
      } catch (error) {
        abort.abort();
        if (canceled) return;
        if (error instanceof ProviderError) {
          const payload = { error: { message: error.message, type: error.code, code: error.code } };
          if (error.code === "quota_exhausted") {
            payload.error.status = error.status;
            if (error.resetsAt) payload.error.resets_at = error.resetsAt;
          }
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}

`));
          controller.close();
        } else controller.error(error);
      }
    },
    async cancel() {
      canceled = true;
      abort.abort();
      try {
        await iterator.return?.();
      } catch (error) {
        if (!["AbortError", "TimeoutError"].includes(error?.name)) throw error;
      }
    }
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" }
  });
}
function chunk(meta, delta, finish = null, usage) {
  const out = { ...meta, object: "chat.completion.chunk", choices: [{ index: 0, delta, finish_reason: finish }] };
  if (usage) out.usage = usage;
  return out;
}
function buildUsage(prepared, output, reported, sentChars) {
  const completionTokens = estimateTokens(output);
  if (reported && Number.isFinite(reported.system_prompt) && Number.isFinite(reported.messages)) {
    const promptTokens2 = reported.system_prompt + reported.messages + (reported.skills ?? 0) + (reported.tools ?? 0);
    return {
      prompt_tokens: promptTokens2,
      completion_tokens: completionTokens,
      total_tokens: promptTokens2 + completionTokens,
      ...cacheDetail(promptTokens2, prepared, sentChars)
    };
  }
  const promptTokens = estimateTokens(prepared.prompt);
  return {
    prompt_tokens: promptTokens,
    completion_tokens: completionTokens,
    total_tokens: promptTokens + completionTokens,
    ...cacheDetail(promptTokens, prepared, sentChars)
  };
}
function cacheDetail(promptTokens, prepared, sentChars) {
  const total = prepared?.prompt?.length ?? 0;
  if (!total || sentChars === void 0 || sentChars >= total) {
    return promptTokens > 0 ? { prompt_tokens_details: { cached_tokens: 0 } } : {};
  }
  const hit = Math.min(promptTokens, Math.round(promptTokens * (total - sentChars) / total));
  return hit > 0 ? { prompt_tokens_details: { cached_tokens: hit } } : { prompt_tokens_details: { cached_tokens: 0 } };
}
function estimateTokens(text2) {
  if (!text2) return 0;
  let cjk = 0;
  for (const ch of text2) {
    const code = ch.codePointAt(0);
    if (code >= 12352 && code <= 12543 || code >= 13312 && code <= 40959 || code >= 44032 && code <= 55215 || code >= 63744 && code <= 64255 || code >= 65280 && code <= 65519) cjk += 1;
  }
  return Math.ceil(cjk + (text2.length - cjk) / 4);
}

// src/accounts.js
import { mkdir as mkdir5, readFile as readFile6, rename as rename4, unlink as unlink4, writeFile as writeFile6 } from "node:fs/promises";
import { dirname as dirname2 } from "node:path";

// src/magpie/cookie-import.mjs
function parseCookieHeader(text2) {
  const out = {};
  const body = String(text2 || "").replace(/^\s*cookie\s*:\s*/i, "");
  for (const part of body.split(";")) {
    const index = part.indexOf("=");
    if (index <= 0) continue;
    const name2 = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (!name2) continue;
    out[name2] = value;
  }
  return out;
}
function cookiesFromHeader(text2, { domain = "doubao.com" } = {}) {
  const parsed = parseCookieHeader(text2);
  if (!parsed.sessionid && !parsed.sessionid_ss) {
    throw new Error("Cookie \u91CC\u6CA1\u6709 sessionid \u6216 sessionid_ss\u3002\u8BF7\u5728\u8C46\u5305\u7F51\u9875\u767B\u5F55\u540E\uFF0C\u4ECE\u5F00\u53D1\u8005\u5DE5\u5177\u590D\u5236\u5B8C\u6574 Cookie\u3002");
  }
  return Object.entries(parsed).map(([name2, value]) => ({
    name: name2,
    value,
    domain,
    path: "/",
    expires: 0,
    secure: true,
    httpOnly: false
  }));
}
function clientInfoFromCookies(cookies) {
  const map = Object.fromEntries(cookies.map((c) => [c.name, c.value]));
  const pick = (...names) => {
    for (const name2 of names) {
      const value = map[name2];
      if (value && /^[1-9]\d*$/.test(value)) return value;
    }
    return "";
  };
  const deviceId = pick("device_id", "deviceid", "s_v_web_id_number");
  const webId = pick("web_id", "webid");
  const teaUuid = pick("tea_uuid", "user_unique_id", "uuid");
  return {
    deviceId: deviceId || "",
    webId: webId || deviceId || "",
    teaUuid: teaUuid || deviceId || "",
    fingerprint: map.s_v_web_id || map.fp || "",
    raw: {
      web_id: map.web_id,
      device_id: map.device_id,
      tea_uuid: map.tea_uuid,
      s_v_web_id: map.s_v_web_id
    }
  };
}

// src/accounts.js
init_cdp();

// src/magpie/checkin.mjs
var CAMPAIGN_SCENE = "pc_incentive_task_mvp_v3";
var SIGNIN_TASK = "daily_signin";
function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : void 0;
}
function readCheckin(detail) {
  const data = detail?.data ?? detail;
  const tasks = Array.isArray(data?.tasks) ? data.tasks : Array.isArray(data?.campaign_group?.tasks) ? data.campaign_group.tasks : [];
  const withDaily = tasks.filter((t) => t?.campaign_code && t?.daily_checkin);
  const task = withDaily.find((t) => t.campaign_code === SIGNIN_TASK) ?? withDaily[0];
  if (!task) return { found: false };
  const daily = task.daily_checkin;
  const status = Number(task.task_status);
  return {
    found: true,
    group: String(task.campaign_group_code ?? CAMPAIGN_SCENE),
    claimed: daily.checked_in_today === true,
    points: num(daily.reward?.reward_amount),
    streak: num(daily.continuous_days),
    lastDate: daily.last_checkin_date ? String(daily.last_checkin_date) : void 0,
    claimable: status === 2,
    status
  };
}

// src/magpie/quota.mjs
function num2(value) {
  if (value === void 0 || value === null || value === "") return void 0;
  const result = Number(typeof value === "string" ? value.replaceAll(",", "") : value);
  return Number.isFinite(result) && result >= 0 ? result : void 0;
}
function iso(value) {
  const n = num2(value);
  if (!n) return void 0;
  return new Date(n < 1e12 ? n * 1e3 : n).toISOString();
}
var SECTIONS = [
  ["window_limit_section", "\u8BA2\u9605\u989D\u5EA6"],
  ["incentive_quota_section", "\u6D3B\u52A8\u8D60\u9001"],
  ["enterprise_window_limit_section", "\u4F01\u4E1A\u989D\u5EA6"]
];
function normalizeQuota(overview, summary, user, checkin, cards) {
  const sections = SECTIONS.filter(([key]) => (summary?.[key]?.window_limit_groups?.length ?? 0) > 0);
  const subscription = overview?.current_subscription || summary?.current_subscription;
  const gifted = overview?.is_membership_gift === true || overview?.data?.is_membership_gift === true;
  const windows = [];
  const exhaustedOf = (key) => {
    const section = summary[key];
    if (!section) return false;
    if (section.usage_exhausted === true) return true;
    for (const group of section.window_limit_groups || []) {
      for (const window of group.window_limits || []) {
        const used = num2(window.used_amount);
        const limit = num2(window.total_amount);
        if (used !== void 0 && limit !== void 0 && limit > 0 && used >= limit) return true;
        if (num2(window.used_percent) === 100) return true;
      }
    }
    return false;
  };
  for (const [key, label] of sections) {
    const section = summary[key];
    const alternative = sections.some(([other]) => other !== key && !exhaustedOf(other));
    for (const group of section.window_limit_groups) {
      const limits = group.window_limits || [];
      for (const [index, window] of limits.entries()) {
        const amount = num2(window.used_amount);
        const limit = num2(window.total_amount);
        const used = num2(window.used_percent);
        const end = iso(window.end_time);
        const fmt = (value) => value.toLocaleString("en-US");
        const hasCounts = amount !== void 0 && limit !== void 0;
        windows.push({
          name: `${group.feature_group_name || label}${limits.length > 1 ? ` \xB7 \u7A97\u53E3${window.window_type ?? index + 1}` : ""}`,
          ...used === void 0 ? {} : { used },
          ...amount === void 0 ? {} : { amount },
          ...limit === void 0 ? {} : { limit },
          unit: "\u79EF\u5206",
          // 服务端用 less_than_one_percent 表示「不足 1%」，直接采纳而不是自己算
          ...window.less_than_one_percent === true ? { usedNote: "\u4E0D\u8DB3 1%" } : {},
          display: hasCounts ? `${fmt(amount)} / ${fmt(limit)} \u79EF\u5206` : "\u670D\u52A1\u7AEF\u672A\u63D0\u4F9B\u8BA1\u6570",
          // 活动赠送额度到期不会补，用 runsOutAt；订阅额度用 resetsAt
          ...end ? key === "incentive_quota_section" ? { runsOutAt: end, ...hasCounts ? { runsOut: Math.max(0, limit - amount) } : {} } : { resetsAt: end } : {},
          aside: exhaustedOf(key) && alternative
        });
      }
    }
  }
  windows.push(...cardWindows(cards));
  const unsupported = ["package_entitlement_groups", "quota_package_entitlement_groups", "enterprise_package_entitlement_groups"].some((key) => (summary?.[key]?.length ?? 0) > 0);
  return {
    plan: planLabel(subscription, gifted),
    user,
    ...subscription?.end_time ? { until: iso(subscription.end_time) } : {},
    windows: [...windows, ...checkin ? checkinWindow(checkin) ?? [] : []],
    ...unsupported ? { error: "\u8D26\u53F7\u542B\u989D\u5916\u989D\u5EA6\u5305\uFF0C\u5176\u5B57\u6BB5\u5C1A\u672A\u9A8C\u8BC1\uFF1B\u8FD9\u91CC\u53EA\u663E\u793A\u670D\u52A1\u7AEF\u5DF2\u8BC6\u522B\u7684\u7A97\u53E3\u3002" } : {}
  };
}
function planLabel(subscription, gifted) {
  const base = subscription?.display?.short_name || subscription?.display?.product_name || "\u8C46\u5305\u5DE5\u4F5C";
  if (!gifted) return base;
  return base.includes("\u8D60\u9001") ? base : `${base}\uFF08\u8D60\u9001\uFF09`;
}
function cardWindows(cards) {
  const list = cards?.data?.cards ?? cards?.cards ?? [];
  if (!Array.isArray(list) || !list.length) return [];
  return list.map((card) => {
    const track = card.track_params || {};
    const remain = num2(track.card_balance);
    const validDays = num2(track.valid_days);
    const end = card.expire_time ? iso(Date.parse(card.expire_time)) : void 0;
    return {
      name: `${card.source_display_text || "\u6D3B\u52A8\u8D60\u9001"} \xB7 ${card.card_key || "\u989D\u5EA6\u5361"}`,
      ...remain === void 0 ? {} : { amount: remain },
      unit: "\u6B21",
      ...end ? { runsOutAt: end } : {},
      ...validDays === void 0 ? {} : { note: `${validDays} \u5929\u6709\u6548` },
      display: remain === void 0 ? "\u670D\u52A1\u7AEF\u672A\u63D0\u4F9B\u8BA1\u6570" : `\u5269 ${remain} \u6B21`,
      ...card.usable_on_current_device === false ? { aside: true, usedNote: "\u5F53\u524D\u8BBE\u5907\u4E0D\u53EF\u7528" } : {}
    };
  });
}
function checkinWindow(state) {
  if (!state?.found) return void 0;
  const note = state.claimed ? `\u4ECA\u65E5\u5DF2\u7B7E${state.streak ? ` \xB7 \u8FDE\u7EED ${state.streak} \u5929` : ""}` : `\u4ECA\u65E5\u672A\u7B7E${state.points ? ` \xB7 \u53EF\u9886 ${state.points} \u989D\u5EA6` : ""}`;
  return [{
    name: `\u6BCF\u65E5\u7B7E\u5230\uFF08${note}\uFF09`,
    ...state.streak !== void 0 ? { streak: state.streak } : {},
    ...state.points !== void 0 ? { credit: state.points } : {},
    usedNote: state.claimed ? "\u5DF2\u9886\u53D6" : "\u8BF7\u53BB\u8C46\u5305\u7535\u8111\u7248\u7B7E"
  }];
}

// src/accounts.js
init_paths();
var META_FILE = () => settingsFile().replace(/settings\.json$/, "account.json");
var LOGIN_TIMEOUT_MS = 10 * 6e4;
var LOGIN_POLL_MS = 1200;
var MODEL_FRESH_MS = 6e4;
var CHECKIN_FRESH_MS = 10 * 6e4;
var CONTEXT_WINDOW_MIN = 4e3;
var CONTEXT_WINDOW_MAX = 4e6;
var MAX_TOKENS_MIN = 64;
var MAX_TOKENS_MAX = 1e6;
var ACTIVE_LOGIN_PHASES = /* @__PURE__ */ new Set(["starting", "waiting", "verifying", "saving"]);
var sleep = (ms, signal) => new Promise((resolve3, reject) => {
  if (signal?.aborted) return reject(signal.reason);
  const timer = setTimeout(() => {
    signal?.removeEventListener("abort", onAbort);
    resolve3();
  }, ms);
  const onAbort = () => {
    clearTimeout(timer);
    reject(signal.reason);
  };
  signal?.addEventListener("abort", onAbort, { once: true });
});
function publicError(error, fallback = "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002") {
  const message = typeof error === "string" ? error : error?.message;
  const text2 = String(message || fallback).trim();
  return text2.length > 600 ? `${text2.slice(0, 600)}\u2026` : text2;
}
function normalizeModelOverride(raw) {
  if (!raw || typeof raw !== "object") return null;
  const next = {};
  if (raw.contextWindow !== void 0 && raw.contextWindow !== null) {
    const value = Number(raw.contextWindow);
    if (!Number.isInteger(value) || value < CONTEXT_WINDOW_MIN || value > CONTEXT_WINDOW_MAX) return null;
    next.contextWindow = value;
  }
  if (raw.maxTokens !== void 0 && raw.maxTokens !== null) {
    const value = Number(raw.maxTokens);
    if (!Number.isInteger(value) || value < MAX_TOKENS_MIN || value > MAX_TOKENS_MAX) return null;
    next.maxTokens = value;
  }
  return Object.keys(next).length > 0 ? next : null;
}
function sanitizeModelOverrides(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [id, value] of Object.entries(raw)) {
    if (typeof id !== "string" || !id) continue;
    const clean = normalizeModelOverride(value);
    if (clean) out[id] = clean;
  }
  return out;
}
function modelSignature(models) {
  return (models ?? []).map((m) => [
    m.id,
    m.name,
    m.rate,
    m.contextWindow,
    m.maxTokens,
    m.acpModelId,
    (m.levels ?? []).join(","),
    m.defaultEffort ?? "",
    m.transport ?? "web"
  ].join(":")).join("|");
}
function maskUid(uid) {
  const text2 = String(uid || "");
  if (!text2) return "";
  if (text2.length <= 4) return `${text2.slice(0, 1)}***`;
  return `${text2.slice(0, 2)}${"*".repeat(Math.min(6, Math.max(3, text2.length - 4)))}${text2.slice(-2)}`;
}
function toPublicAccount(meta) {
  if (!meta?.uid) return null;
  return {
    uid: String(meta.uid),
    name: String(meta.name || "\u8C46\u5305\u5DE5\u4F5C\u8D26\u53F7"),
    profile: String(meta.profile || ""),
    savedAt: Number(meta.savedAt) || 0,
    maskedUid: maskUid(meta.uid)
  };
}
async function atomicWriteJson(file, value) {
  await mkdir5(dirname2(file), { recursive: true });
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await writeFile6(temp, `${JSON.stringify(value, null, 2)}
`, "utf8");
  await rename4(temp, file);
}
async function readJson(file, fallback) {
  try {
    const raw = await readFile6(file, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function normalizeQuotaForUi(raw) {
  const windows = [];
  for (const w of raw?.windows ?? []) {
    if (!w || typeof w !== "object") continue;
    if (String(w.name || "").startsWith("\u6BCF\u65E5\u7B7E\u5230")) {
      const text2 = String(w.name).replace(/^每日签到[（(]?/, "").replace(/[）)]$/, "");
      windows.push({
        name: "\u6BCF\u65E5\u7B7E\u5230",
        display: text2 || "\u6BCF\u65E5\u7B7E\u5230",
        kind: "checkin",
        checkin: {
          text: text2 || "\u6BCF\u65E5\u7B7E\u5230",
          note: w.usedNote ?? "",
          ...w.streak !== void 0 ? { streak: w.streak } : {},
          ...w.credit !== void 0 ? { credit: w.credit } : {}
        }
      });
      continue;
    }
    const limit = Number(w.limit);
    const amount = Number(w.amount);
    let used = typeof w.used === "number" ? w.used : void 0;
    if (used === void 0 && Number.isFinite(limit) && limit > 0 && Number.isFinite(amount)) {
      used = Math.max(0, Math.min(100, Math.round(amount / limit * 100)));
    }
    windows.push({
      ...w,
      kind: "quota",
      ...used === void 0 ? {} : { used },
      display: w.display || w.name || "\u989D\u5EA6",
      ...w.resetsAt ? { resetsAt: w.resetsAt } : {},
      ...w.runsOutAt ? { runsOutAt: w.runsOutAt } : {}
    });
  }
  return windows;
}
function cookiesFromCdpResult(result) {
  if (Array.isArray(result)) return result;
  return Array.isArray(result?.cookies) ? result.cookies : [];
}
var AccountManager = class {
  constructor({ fetcher, onModelsChanged, onAuthChanged, logger, acp } = {}) {
    this.fetcher = fetcher ?? ((...args) => fetch(...args));
    this.onModelsChanged = onModelsChanged ?? (() => {
    });
    this.onAuthChanged = onAuthChanged ?? (() => {
    });
    this.logger = logger ?? console;
    this.acp = acp ?? null;
    this.account = void 0;
    this.accounts = /* @__PURE__ */ new Map();
    this.accountWrites = Promise.resolve();
    this.catalogEpoch = 0;
    this.settings = void 0;
    this.session = null;
    this.sessionUid = null;
    this.modelsCache = null;
    this.modelsRefresh = null;
    this.checkinCache = null;
    this.checkinAt = 0;
    this.loginState = { phase: "idle", startedAt: null, error: null, browserName: null };
    this.activeLogin = null;
    this.disposed = false;
    this._loginSeq = 0;
    this.initPromise = null;
  }
  ensureReady() {
    this.initPromise ??= this.init();
    return this.initPromise;
  }
  async init() {
    const settings = await readJson(settingsFile(), {});
    const hidden = Array.isArray(settings?.hiddenModels) ? [...new Set(settings.hiddenModels.filter((id) => typeof id === "string" && id))] : [];
    this.settings = {
      toolMode: settings?.toolMode === "cli" ? "cli" : "dsh",
      // Hybrid compatibility is the default: CLI-native read/search tools may
      // run inside the CLI; native requests that need approval are still denied.
      nativeToolPolicy: settings?.nativeToolPolicy === "block" ? "block" : "allow",
      cliActivityDisplay: ["native", "cards", "panel", "off"].includes(settings?.cliActivityDisplay) ? settings.cliActivityDisplay : "native",
      channels: { cli: settings?.channels?.cli !== false, web: settings?.channels?.web !== false },
      disabledAccounts: Array.isArray(settings?.disabledAccounts) ? settings.disabledAccounts.filter((x) => typeof x === "string") : [],
      hiddenByAccount: { ...settings?.hiddenByAccount },
      hiddenModels: hidden,
      modelOverrides: sanitizeModelOverrides(settings?.modelOverrides)
    };
    this._liveSignature = null;
    const meta = await readJson(META_FILE(), null);
    for (const entry of await listAccounts()) {
      const account = toPublicAccount(entry);
      if (account) this.accounts.set(account.uid, account);
    }
    this.account = this.accounts.get(String(meta?.uid)) ?? this.publicAccounts()[0] ?? null;
    if (this.account && this.account.uid !== meta?.uid) await atomicWriteJson(META_FILE(), this.account);
  }
  dispose() {
    this.disposed = true;
    this.cancelLogin().catch(() => {
    });
    this.session = null;
    this.sessionUid = null;
    try {
      this.acp?.dispose?.();
    } catch {
    }
  }
  // ---------------------------------------------------------------- account
  getPublicAccount() {
    return this.account ? { ...this.account, enabled: !this.settings.disabledAccounts.includes(this.account.uid) } : null;
  }
  publicAccounts() {
    return [...this.accounts.values()].sort((a, b) => b.savedAt - a.savedAt).map((account) => ({ ...account, enabled: !this.settings.disabledAccounts.includes(account.uid) }));
  }
  channelEnabled(channel) {
    return this.settings?.channels?.[channel] !== false && (channel !== "web" || !this.settings?.disabledAccounts?.includes(this.account?.uid));
  }
  setAccess(channel, enabled, uid) {
    return this._mutate(async () => {
      if (typeof enabled !== "boolean" || !["cli", "web", "account"].includes(channel)) return { ok: false, error: "\u65E0\u6548\u7684\u63A5\u5165\u8BBE\u7F6E\u3002" };
      const next = { ...this.settings };
      if (channel === "account") {
        if (!this.accounts.has(uid)) return { ok: false, error: "\u672A\u627E\u5230\u7F51\u9875\u8D26\u53F7\u3002" };
        const disabled = new Set(next.disabledAccounts);
        if (enabled) disabled.delete(uid);
        else disabled.add(uid);
        next.disabledAccounts = [...disabled];
      } else next.channels = { ...next.channels, [channel]: enabled };
      await atomicWriteJson(settingsFile(), next);
      this.settings = next;
      if (channel === "cli" && !enabled) this.acp?.reset?.();
      if (channel !== "account" || uid === this.account?.uid) {
        await this.clearSession();
        this.onModelsChanged();
      }
      return { ok: true };
    });
  }
  _mutate(operation) {
    const job = this.accountWrites.then(async () => {
      await this.ensureReady();
      if (this.disposed) throw new Error("\u63D2\u4EF6\u5DF2\u505C\u7528\u3002");
      return operation();
    });
    this.accountWrites = job.catch(() => {
    });
    return job;
  }
  hasAccount() {
    return Boolean(this.account?.uid);
  }
  getLoginState() {
    return { ...this.loginState };
  }
  isLoginActive() {
    return ACTIVE_LOGIN_PHASES.has(this.loginState.phase);
  }
  async saveSettings() {
    await this.ensureReady();
    await atomicWriteJson(settingsFile(), this.settings);
  }
  invalidateCli() {
    this.catalogEpoch++;
    this.modelsRefresh = null;
    this.acp?.reset?.();
    const cache2 = this.modelsCache;
    if (cache2) {
      cache2.catalog = new Map([...cache2.catalog].filter(([, m]) => m.transport !== "acp"));
      cache2.models = cache2.models.filter((m) => m.transport !== "acp");
      cache2.updatedAt = 0;
    }
    this.onModelsChanged();
  }
  async clearSession() {
    this.catalogEpoch++;
    this.session = null;
    this.sessionUid = null;
    this.checkinCache = null;
    this.checkinAt = 0;
    this.modelsCache = null;
    this.modelsRefresh = null;
  }
  async setAccount(meta) {
    const account = toPublicAccount(meta);
    if (account) await atomicWriteJson(META_FILE(), account);
    else {
      try {
        await unlink4(META_FILE());
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    }
    this.account = account;
    if (account) this.accounts.set(account.uid, account);
    await this.clearSession();
    this.onAuthChanged(Boolean(this.account));
    this.onModelsChanged();
  }
  switchAccount(uid) {
    return this._mutate(async () => {
      const target = this.accounts.get(uid);
      if (!target) return { ok: false, error: "\u672A\u627E\u5230\u5DF2\u4FDD\u5B58\u7684\u7F51\u9875\u8D26\u53F7\u3002" };
      if (this.settings.disabledAccounts.includes(uid)) return { ok: false, error: "\u8BF7\u5148\u542F\u7528\u8BE5\u8D26\u53F7\u3002" };
      await this.cancelLogin();
      if (this.account?.uid !== uid) await this.setAccount(target);
      this.setLoginState({ phase: "idle" });
      return { ok: true, account: this.getPublicAccount(), accounts: this.publicAccounts() };
    });
  }
  removeSavedAccount(uid) {
    return this._mutate(() => this._removeSavedAccount(uid));
  }
  async _removeSavedAccount(uid) {
    if (!this.accounts.has(uid)) return { ok: false, error: "\u672A\u627E\u5230\u5DF2\u4FDD\u5B58\u7684\u7F51\u9875\u8D26\u53F7\u3002" };
    const active2 = this.account?.uid === uid;
    if (active2) await this.cancelLogin();
    await removeAccount(uid);
    this.accounts.delete(uid);
    if (active2) {
      this.account = null;
      await this.clearSession();
      const remaining = this.publicAccounts();
      await this.setAccount(remaining.find((a) => a.enabled) ?? remaining[0] ?? null);
      this.setLoginState({ phase: "idle" });
    }
    return { ok: true, account: this.getPublicAccount(), accounts: this.publicAccounts() };
  }
  logout() {
    return this._mutate(async () => {
      if (this.account) return this._removeSavedAccount(this.account.uid);
      await this.cancelLogin();
      return { ok: true, account: null, accounts: this.publicAccounts() };
    });
  }
  // ---------------------------------------------------------------- session
  async getSession(signal) {
    await this.ensureReady();
    if (!this.channelEnabled("web")) throw new ProviderError("\u7F51\u9875\u901A\u9053\u6216\u5F53\u524D\u8D26\u53F7\u5DF2\u7981\u7528\u3002", 403, "channel_disabled");
    if (!this.account?.uid) {
      throw new ProviderError("\u8BF7\u5148\u767B\u5F55\u8C46\u5305\u5DE5\u4F5C\u8D26\u53F7\u3002", 401, "sign_in_required", { signIn: "expired" });
    }
    if (!this.session || this.sessionUid !== this.account.uid) {
      this.session = new DesktopSession(
        { uid: this.account.uid, profile: "vault", allowDesktopFallback: false },
        { fetcher: this.fetcher }
      );
      this.sessionUid = this.account.uid;
    }
    const session = this.session;
    try {
      await session.ready(signal);
      if (session !== this.session) throw new ProviderError("\u7F51\u9875\u8D26\u53F7\u5DF2\u5207\u6362\uFF0C\u8BF7\u91CD\u65B0\u8BF7\u6C42\u3002", 409, "account_changed");
    } catch (error) {
      if (session === this.session && error?.signIn) {
        this.session = null;
        this.sessionUid = null;
      }
      throw error;
    }
    return session;
  }
  // ---------------------------------------------------------------- login
  setLoginState(next) {
    this.loginState = {
      phase: next.phase ?? "idle",
      startedAt: next.startedAt ?? null,
      error: next.error ?? null,
      browserName: next.browserName ?? null
    };
  }
  /**
   * 校验一份刚拿到的 Cookie，成功后替换为当前账号。
   * @param cookies 豆包域 Cookie 数组
   * @param meta.source 来源，例如 browser-login / cookie-import / desktop
   */
  async completeLogin(cookies, meta = {}) {
    await this.ensureReady();
    const profile = meta.profile || meta.source || "login";
    const clientInfo = meta.clientInfo ?? clientInfoFromCookies(cookies);
    const importer = async () => ({
      profile,
      cookies,
      clientInfo,
      clientVersion: meta.clientVersion || ""
    });
    const session = new DesktopSession(
      { profile, cookies, clientInfo, bot: "", userDataDir: meta.userDataDir },
      { fetcher: this.fetcher, importer }
    );
    await session.ready();
    return this._mutate(() => this._saveLogin(session, cookies, profile, meta));
  }
  async _saveLogin(session, cookies, profile, meta) {
    meta.signal?.throwIfAborted();
    const saved = await saveAccount({
      uid: session.uid,
      name: session.name || "\u8C46\u5305\u5DE5\u4F5C\u8D26\u53F7",
      profile,
      userDataDir: meta.userDataDir || "",
      clientInfo: session.clientInfo,
      clientVersion: meta.clientVersion || session.clientVersion || "",
      bot: session.bot || "",
      cookies
    });
    await this.setAccount({
      uid: saved.uid,
      name: session.name || "\u8C46\u5305\u5DE5\u4F5C\u8D26\u53F7",
      profile,
      savedAt: Date.now()
    });
    queueMicrotask(() => {
      if (!this.disposed) this.getModels({ force: true }).catch(() => {
      });
    });
    return this.getPublicAccount();
  }
  async loginWithCookie(cookieText) {
    await this.ensureReady();
    const text2 = String(cookieText ?? "").trim();
    if (!text2) return { ok: false, error: "\u8BF7\u7C98\u8D34\u8C46\u5305\u7F51\u9875\u7684 Cookie\u3002" };
    if (text2.length > 128 * 1024) return { ok: false, error: "Cookie \u5185\u5BB9\u8FC7\u957F\uFF0C\u8BF7\u786E\u8BA4\u53EA\u7C98\u8D34\u4E86 doubao.com \u7684 Cookie\u3002" };
    try {
      const cookies = cookiesFromHeader(text2);
      const account = await this.completeLogin(cookies, {
        profile: "cookie-import",
        clientInfo: clientInfoFromCookies(cookies)
      });
      this.setLoginState({ phase: "idle" });
      return { ok: true, account };
    } catch (error) {
      return { ok: false, error: `\u767B\u5F55\u6821\u9A8C\u5931\u8D25\uFF1A${publicError(error)}` };
    }
  }
  async importFromBrowser() {
    await this.ensureReady();
    try {
      const cookies = cookiesFromCdpResult(await cookiesFromDebugPort("doubao.com"));
      const account = await this.completeLogin(cookies, {
        profile: "browser-import",
        clientInfo: clientInfoFromCookies(cookies)
      });
      this.setLoginState({ phase: "idle" });
      return { ok: true, account };
    } catch (error) {
      return { ok: false, error: publicError(error, "\u8BFB\u53D6\u672C\u673A\u6D4F\u89C8\u5668\u767B\u5F55\u6001\u5931\u8D25\u3002") };
    }
  }
  async importFromDesktop({ userDataDir = "", profile = "auto" } = {}) {
    await this.ensureReady();
    try {
      const wantedProfile = String(profile || "auto").trim() || "auto";
      const explicit = String(userDataDir || "").trim();
      let imported;
      if (explicit) {
        imported = await importDesktop(explicit, wantedProfile);
      } else {
        const failures = [];
        for (const dir of userDataDirCandidates()) {
          try {
            imported = await importDesktop(dir, wantedProfile);
            break;
          } catch (error) {
            failures.push(publicError(error));
          }
        }
        if (!imported) {
          const detail = failures.at(-1) || "\u6CA1\u6709\u627E\u5230\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u7684\u6570\u636E\u76EE\u5F55\u3002";
          throw new Error(`\u6CA1\u6709\u8BFB\u5230\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u7684\u767B\u5F55\u6001\u3002${detail}`);
        }
      }
      const account = await this.completeLogin(imported.cookies, {
        profile: imported.profile || "desktop",
        userDataDir: explicit,
        clientInfo: imported.clientInfo,
        clientVersion: imported.clientVersion
      });
      this.setLoginState({ phase: "idle" });
      return { ok: true, account };
    } catch (error) {
      return { ok: false, error: publicError(error, "\u8BFB\u53D6\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u767B\u5F55\u6001\u5931\u8D25\u3002") };
    }
  }
  async startBrowserLogin() {
    await this.ensureReady();
    if (this.activeLogin) {
      return { ok: true, login: this.getLoginState() };
    }
    const seq = ++this._loginSeq;
    const attempt = {
      seq,
      cancelled: false,
      browser: null,
      startedAt: Date.now(),
      controller: new AbortController()
    };
    this.activeLogin = attempt;
    this.setLoginState({ phase: "starting", startedAt: attempt.startedAt });
    attempt.promise = this._runBrowserLogin(attempt).catch((error) => {
      if (this.activeLogin === attempt) {
        this.activeLogin = null;
        if (!attempt.cancelled && !this.disposed) {
          this.setLoginState({
            phase: "failed",
            startedAt: attempt.startedAt,
            browserName: attempt.browserName ?? null,
            error: publicError(error, "\u6D4F\u89C8\u5668\u767B\u5F55\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002")
          });
        }
      }
    });
    return { ok: true, login: this.getLoginState() };
  }
  async _runBrowserLogin(attempt) {
    const { seq, controller } = attempt;
    let browser;
    try {
      browser = await launchDebugBrowser({
        url: "https://www.doubao.com/chat/"
      });
      attempt.browser = browser;
      attempt.browserName = browser.name;
      if (this.activeLogin !== attempt || attempt.cancelled || this.disposed || seq !== this._loginSeq) {
        await browser.close().catch(() => {
        });
        return;
      }
      this.setLoginState({
        phase: "waiting",
        startedAt: attempt.startedAt,
        browserName: browser.name
      });
      const deadline = attempt.startedAt + LOGIN_TIMEOUT_MS;
      let disconnected = 0;
      let cookies;
      while (Date.now() < deadline) {
        if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return;
        try {
          cookies = cookiesFromCdpResult(await cookiesFromDebugPort("doubao.com", browser.port));
        } catch (error) {
          const message = String(error?.message || error);
          if (/没找到开着调试端口的浏览器|ECONNREFUSED|fetch failed|connect/i.test(message)) {
            disconnected += 1;
            if (disconnected >= 4) {
              throw new Error("\u767B\u5F55\u7A97\u53E3\u5DF2\u5173\u95ED\u3002\u8BF7\u91CD\u65B0\u70B9\u51FB\u300C\u626B\u7801\u767B\u5F55\u8C46\u5305\u300D\uFF0C\u6216\u6539\u7528\u7C98\u8D34 Cookie\u3002");
            }
          } else {
            disconnected = 0;
          }
        }
        if (cookies?.length) break;
        try {
          await sleep(LOGIN_POLL_MS, controller.signal);
        } catch {
          return;
        }
      }
      if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return;
      if (!cookies?.length) {
        throw new Error("\u7B49\u5F85\u626B\u7801\u8D85\u65F6\uFF0810 \u5206\u949F\uFF09\u3002\u8BF7\u91CD\u65B0\u70B9\u51FB\u300C\u626B\u7801\u767B\u5F55\u8C46\u5305\u300D\u518D\u8BD5\u4E00\u6B21\u3002");
      }
      await browser.close().catch(() => {
      });
      attempt.browser = null;
      if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return;
      this.setLoginState({
        phase: "verifying",
        startedAt: attempt.startedAt,
        browserName: browser.name
      });
      const account = await this.completeLogin(cookies, {
        profile: "browser-login",
        signal: controller.signal,
        clientInfo: clientInfoFromCookies(cookies)
      });
      if (attempt.cancelled || this.activeLogin !== attempt || this.disposed) return;
      this.setLoginState({
        phase: "success",
        startedAt: attempt.startedAt,
        browserName: browser.name
      });
      this._lastLoginAccount = account;
    } finally {
      if (attempt.browser) {
        await attempt.browser.close().catch(() => {
        });
        attempt.browser = null;
      }
      if (this.activeLogin === attempt) this.activeLogin = null;
    }
  }
  async cancelLogin() {
    const attempt = this.activeLogin;
    if (!attempt) {
      if (this.isLoginActive()) this.setLoginState({ phase: "cancelled", startedAt: this.loginState.startedAt });
      return { ok: true, login: this.getLoginState() };
    }
    attempt.cancelled = true;
    attempt.controller.abort();
    this.activeLogin = null;
    this._loginSeq += 1;
    if (attempt.browser) {
      await attempt.browser.close().catch(() => {
      });
      attempt.browser = null;
    }
    this.setLoginState({
      phase: "cancelled",
      startedAt: attempt.startedAt,
      browserName: attempt.browserName ?? null
    });
    return { ok: true, login: this.getLoginState() };
  }
  // ---------------------------------------------------------------- quota
  async readQuota() {
    await this.ensureReady();
    if (!this.account?.uid) {
      return { ok: false, error: "\u8BF7\u5148\u767B\u5F55\u8C46\u5305\u5DE5\u4F5C\u8D26\u53F7\u3002", code: "sign_in_required", signIn: "expired" };
    }
    const account = this.account;
    const stale = { ok: false, error: "\u7F51\u9875\u8D26\u53F7\u5DF2\u5207\u6362\uFF0C\u8BF7\u5237\u65B0\u989D\u5EA6\u3002", code: "account_changed" };
    try {
      const session = await this.getSession();
      const settle = async (path2, body) => {
        for (let attempt = 0; attempt < 2; attempt += 1) {
          if (account !== this.account) return void 0;
          try {
            return await session.json(path2, body);
          } catch (error) {
            if (error?.signIn) throw error;
            if (attempt === 1) return void 0;
            await sleep(400);
          }
        }
        return void 0;
      };
      const summary = await settle("/alice/commerce/sale/subscription/quota/summary/", { product_line: "membership" });
      if (account !== this.account) return stale;
      if (!summary) {
        return { ok: false, error: "\u989D\u5EA6\u6C47\u603B\u6682\u65F6\u53D6\u4E0D\u5230\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002" };
      }
      const overview = await settle("/alice/commerce/sale/subscription/overview/", { product_line: "membership" });
      const cards = await settle("/alice/commerce/marketing/card/list/", {
        status_in: [1, 2, 3, 4],
        with_limit_status: true
      });
      if (account !== this.account) return stale;
      let checkin = this.checkinCache;
      if (!checkin || Date.now() - this.checkinAt > CHECKIN_FRESH_MS) {
        try {
          checkin = readCheckin(await session.json("/alice/ug/campaign/v3/detail/", { campaign_group_code: CAMPAIGN_SCENE }));
          if (account !== this.account) return stale;
          this.checkinCache = checkin;
          this.checkinAt = Date.now();
        } catch {
        }
      }
      if (account !== this.account) return stale;
      const raw = normalizeQuota(overview ?? {}, summary, session.name, checkin, cards);
      return {
        ok: true,
        fetchedAt: Date.now(),
        account: this.getPublicAccount(),
        plan: raw.plan,
        user: raw.user,
        ...raw.until ? { until: raw.until } : {},
        windows: normalizeQuotaForUi(raw),
        ...raw.error ? { warning: raw.error } : {}
      };
    } catch (error) {
      if (account !== this.account) return stale;
      const signIn = error?.signIn ? { signIn: error.signIn } : {};
      return {
        ok: false,
        error: publicError(error, "\u8BFB\u53D6\u989D\u5EA6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"),
        ...error?.code ? { code: String(error.code) } : {},
        ...signIn
      };
    }
  }
  // ---------------------------------------------------------------- models
  hiddenSet() {
    const ids = new Set(this.settings?.hiddenModels ?? []);
    for (const cli of [false, true]) {
      const scoped = this.settings?.hiddenByAccount?.[this.scopeKey(cli)];
      if (!Array.isArray(scoped)) continue;
      for (const id of ids) if (id.startsWith("acp-") === cli) ids.delete(id);
      for (const id of scoped) ids.add(id);
    }
    return ids;
  }
  scopeKey(cli) {
    const id = cli ? this.acp?.cli?.identity : this.account?.uid;
    return id ? `${cli ? "cli" : "web"}:${id}` : "";
  }
  _publicModel(id, model, hiddenSet) {
    const mapped = magpieModels(/* @__PURE__ */ new Map([[id, model]]))[id];
    const transport = model.transport === "acp" ? "acp" : "web";
    let rate = null;
    if (model.free === true || model.rate === 0) rate = "\u514D\u8D39";
    else if (Number.isFinite(model.rate)) rate = `${model.rate}x`;
    else if (model.rateText) rate = String(model.rateText);
    const levels = Object.keys(model.levels || {});
    const defaultContextWindow = Number((transport === "acp" ? model.context : mapped?.limit?.context) || model.context || 256e3);
    const override = this.settings?.modelOverrides?.[id] || {};
    const contextWindow = override.contextWindow ?? defaultContextWindow;
    const maxTokens = override.maxTokens;
    return {
      id,
      name: model.name || id,
      rate,
      transport,
      modalities: transport === "acp" ? ["text"] : ["text", "image"],
      localFiles: transport === "acp",
      ...transport === "acp" ? { code: "doubao-cli", acpModelId: model.acpModelId || null } : { code: "doubao-work" },
      contextWindow,
      defaultContextWindow,
      maxTokens: maxTokens ?? null,
      contextOverridden: Boolean(override.contextWindow),
      maxTokensOverridden: Boolean(override.maxTokens),
      levels,
      defaultEffort: model.defaultEffort || null,
      hidden: hiddenSet.has(id)
    };
  }
  _maybeNotifyModels() {
    const signature = modelSignature(this.modelsCache?.models);
    if (signature === this._liveSignature) return;
    this._liveSignature = signature;
    queueMicrotask(() => {
      try {
        this.onModelsChanged();
      } catch {
      }
    });
  }
  async getModels({ force = false, signal } = {}) {
    await this.ensureReady();
    const now = Date.now();
    if (!force && this.modelsCache && now - this.modelsCache.updatedAt < MODEL_FRESH_MS) {
      return this.modelsCache;
    }
    if (this.modelsRefresh) return this.modelsRefresh;
    const epoch = this.catalogEpoch;
    const stale = () => epoch !== this.catalogEpoch || this.disposed;
    const discarded = { ok: false, source: "unavailable", updatedAt: Date.now(), models: [], catalog: /* @__PURE__ */ new Map(), warning: "\u8D26\u53F7\u72B6\u6001\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u5237\u65B0\u76EE\u5F55\u3002" };
    this.modelsRefresh = Promise.resolve().then(async () => {
      try {
        let webCatalog = /* @__PURE__ */ new Map();
        let webWarning = "";
        if (this.hasAccount() && this.channelEnabled("web")) {
          try {
            const session = await this.getSession(signal);
            const catalog2 = await session.models(signal, force);
            const live = session.catalogSource === "live" || session.catalogSource === "ssr";
            if (live) webCatalog = new Map(catalog2);
            else webWarning = "\u8C46\u5305\u8FD9\u6B21\u6CA1\u6709\u8FD4\u56DE\u6A21\u578B\u76EE\u5F55\u3002\u8BF7\u7A0D\u540E\u70B9\u51FB\u300C\u5237\u65B0\u300D\u91CD\u8BD5\u3002";
          } catch (error) {
            webWarning = `\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25\uFF1A${publicError(error)}`;
          }
          if (stale()) return discarded;
          if (webCatalog.size === 0) {
            const previousWeb = new Map(
              [...this.modelsCache?.catalog ?? /* @__PURE__ */ new Map()].filter(([, model]) => model?.transport !== "acp")
            );
            if (previousWeb.size > 0) {
              webCatalog = previousWeb;
              webWarning = webWarning ? `\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u5237\u65B0\u5931\u8D25\uFF0C\u5148\u663E\u793A\u4E0A\u6B21\u6210\u529F\u8BFB\u53D6\u7684\u76EE\u5F55\uFF1A${webWarning.replace(/^实时模型目录读取失败：/, "")}` : "\u8C46\u5305\u8FD9\u6B21\u6CA1\u6709\u8FD4\u56DE\u6A21\u578B\u76EE\u5F55\uFF0C\u5148\u663E\u793A\u4E0A\u6B21\u6210\u529F\u8BFB\u53D6\u7684\u7F13\u5B58\u3002\u8BF7\u7A0D\u540E\u70B9\u51FB\u300C\u5237\u65B0\u300D\u91CD\u8BD5\u3002";
            }
          }
        }
        const acpCatalog = /* @__PURE__ */ new Map();
        let acpWarning = "";
        if (this.acp && this.channelEnabled("cli")) {
          try {
            const rawList = await this.acp.models({ force });
            const list = typeof this.acp.publicModels === "function" ? this.acp.publicModels() : rawList ?? [];
            for (const item of list ?? []) {
              if (!item?.id || item.id === "acp-") continue;
              acpCatalog.set(item.id, {
                name: item.name || item.id,
                context: item.contextWindow || item.context || 256e3,
                levels: Object.fromEntries((item.levels || []).map((level) => [level, {}])),
                defaultEffort: item.defaultEffort ?? null,
                rateText: "\u672C\u673A CLI",
                transport: "acp",
                acpModelId: item.acpModelId || null,
                code: "doubao-cli"
              });
            }
          } catch (error) {
            acpWarning = publicError(error);
          }
        }
        if (stale()) return discarded;
        const catalog = new Map([...acpCatalog, ...webCatalog]);
        const hidden = this.hiddenSet();
        const models = [...catalog].map(([id, model]) => this._publicModel(id, model, hidden));
        const warnings = [];
        if (webWarning) warnings.push(webWarning);
        if (acpWarning) warnings.push(`\u672C\u673A CLI \u6A21\u578B\u8BFB\u53D6\u5931\u8D25\uFF1A${acpWarning}`);
        if (models.length === 0 && this.channelEnabled("cli")) {
          const acpStatus = this.acp?.status?.();
          if (acpStatus?.installed && acpStatus.error) {
            warnings.push(`\u672C\u673A CLI \u6A21\u578B\u4E0D\u53EF\u7528\uFF1A${acpStatus.error}`);
          } else if (acpStatus?.installed && acpStatus.loginRequired) {
            warnings.push("\u8BF7\u5728\u300C\u5F00\u59CB\u300D\u626B\u7801\u767B\u5F55\u8C46\u5305 CLI\u3002");
          }
          if (acpStatus && !acpStatus.installed && !this.hasAccount()) {
            warnings.push("\u5C1A\u672A\u68C0\u6D4B\u5230\u8C46\u5305 CLI\uFF1B\u5B89\u88C5\u5E76\u767B\u5F55\u540E\u53EF\u542F\u7528\u672C\u673A CLI \u6A21\u578B\u3002");
          }
        }
        const source = models.length > 0 ? "live" : this.hasAccount() || this.acp?.installed?.() ? "unavailable" : "none";
        this.modelsCache = {
          ok: true,
          source,
          updatedAt: Date.now(),
          models,
          catalog,
          ...warnings.length ? { warning: warnings.join(" ") } : {}
        };
        if (models.length > 0 || this._liveSignature) this._maybeNotifyModels();
        return this.modelsCache;
      } catch (error) {
        if (stale()) return discarded;
        const message = publicError(error);
        const previous = this.modelsCache;
        if (previous?.catalog?.size && previous.models?.length) {
          this.modelsCache = {
            ...previous,
            warning: `\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u5237\u65B0\u5931\u8D25\uFF0C\u5148\u663E\u793A\u4E0A\u6B21\u6210\u529F\u8BFB\u53D6\u7684\u76EE\u5F55\uFF1A${message}`
          };
          return this.modelsCache;
        }
        this.modelsCache = {
          ok: true,
          source: "unavailable",
          updatedAt: Date.now(),
          models: [],
          catalog: /* @__PURE__ */ new Map(),
          warning: `\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25\uFF1A${message}`
        };
        this._maybeNotifyModels();
        return this.modelsCache;
      } finally {
        if (epoch === this.catalogEpoch) this.modelsRefresh = null;
      }
    });
    return this.modelsRefresh;
  }
  /** /models 的对外返回：去掉内部 catalog Map。 */
  async getPublicModels({ force = false, signal } = {}) {
    const result = await this.getModels({ force, signal });
    return {
      ok: true,
      source: result.source,
      updatedAt: result.updatedAt,
      ...result.warning ? { warning: result.warning } : {},
      ...this.acp?.status ? { acp: this.acp.status() } : {},
      models: result.models.map((model) => ({ ...model }))
    };
  }
  /** 模型选择器实际可见的模型（排除 hidden）。 */
  async listVisibleModels(signal) {
    const result = await this.getModels({ signal });
    return result.models.filter((model) => !model.hidden);
  }
  /** Disabled models cannot be invoked through a saved session or alias. */
  async findModel(id, signal) {
    const result = await this.getModels({ signal });
    const hit = result.models.find((model) => model.id === id) ?? result.models.find((model) => model.id === String(id).replace(/^doubao-/, ""));
    return hit && !hit.hidden && this.channelEnabled(hit.transport === "acp" ? "cli" : "web") ? hit : null;
  }
  async setModelVisibility(id, hidden) {
    return this._mutate(() => this._visibility(Array.isArray(id) ? id : [id], hidden));
  }
  async _visibility(ids, hidden) {
    if (!ids.length || typeof hidden !== "boolean") return { ok: false, error: "\u8BF7\u9009\u62E9\u6A21\u578B\u3002" };
    const result = await this.getModels({});
    const available = new Set(result.models.map((m) => m.id));
    if (!ids.every((id) => available.has(id))) {
      return { ok: false, error: "\u627E\u4E0D\u5230\u8FD9\u4E2A\u6A21\u578B\uFF0C\u8BF7\u5148\u5237\u65B0\u6A21\u578B\u5217\u8868\u3002" };
    }
    const hiddenSet = this.hiddenSet();
    const changes = new Set(ids);
    for (const id of changes) hidden ? hiddenSet.add(id) : hiddenSet.delete(id);
    const next = { ...this.settings, hiddenByAccount: { ...this.settings.hiddenByAccount } };
    for (const cli of [false, true]) {
      if (!ids.some((id) => id.startsWith("acp-") === cli)) continue;
      const key = this.scopeKey(cli);
      const subset = [...hiddenSet].filter((id) => id.startsWith("acp-") === cli);
      if (key) next.hiddenByAccount[key] = subset;
      else next.hiddenModels = [...next.hiddenModels.filter((id) => id.startsWith("acp-") !== cli), ...subset];
    }
    await atomicWriteJson(settingsFile(), next);
    this.settings = next;
    if (this.modelsCache) {
      this.modelsCache.models = this.modelsCache.models.map((model) => changes.has(model.id) ? { ...model, hidden } : model);
    }
    this.onModelsChanged();
    return { ok: true };
  }
  /**
   * 调节单个模型的上下文窗口 / 最大输出（tokens）。null / undefined 表示恢复上游默认。
   * 覆盖值只影响 DSH 的上下文预算和请求的 max_tokens，不会修改豆包账号本身的上限。
   */
  async setModelLimits(id, patch = {}) {
    return this._mutate(() => this._limits(id, patch));
  }
  async _limits(id, patch) {
    const target = String(id || "");
    if (!target) return { ok: false, error: "\u7F3A\u5C11\u6A21\u578B ID\u3002" };
    const result = await this.getModels({});
    const current = result.models.find((model) => model.id === target);
    if (!current) return { ok: false, error: "\u627E\u4E0D\u5230\u8FD9\u4E2A\u6A21\u578B\uFF0C\u8BF7\u5148\u5237\u65B0\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u3002" };
    const next = { ...this.settings.modelOverrides[target] || {} };
    const fields = [
      ["contextWindow", CONTEXT_WINDOW_MIN, CONTEXT_WINDOW_MAX, "\u4E0A\u4E0B\u6587\u7A97\u53E3"],
      ["maxTokens", MAX_TOKENS_MIN, MAX_TOKENS_MAX, "\u6700\u5927\u8F93\u51FA"]
    ];
    for (const [field, min, max, label] of fields) {
      if (!Object.prototype.hasOwnProperty.call(patch, field)) continue;
      const value = patch[field];
      if (value === null || value === void 0 || value === "") {
        delete next[field];
        continue;
      }
      const number = Number(value);
      if (!Number.isInteger(number) || number < min || number > max) {
        return { ok: false, error: `${label}\u9700\u4E3A ${min.toLocaleString("en-US")} \u5230 ${max.toLocaleString("en-US")} \u4E4B\u95F4\u7684\u6574\u6570\u3002` };
      }
      next[field] = number;
    }
    const overrides = { ...this.settings.modelOverrides };
    if (Object.keys(next).length > 0) overrides[target] = next;
    else delete overrides[target];
    const settings = { ...this.settings, modelOverrides: overrides };
    await atomicWriteJson(settingsFile(), settings);
    this.settings = settings;
    const entry = result.catalog?.get(target);
    let updated = current;
    if (entry) {
      updated = this._publicModel(target, entry, this.hiddenSet());
      if (this.modelsCache?.catalog?.get(target) === entry) {
        this.modelsCache.models = this.modelsCache.models.map((model) => model.id === target ? updated : model);
      }
    }
    this.onModelsChanged();
    return { ok: true, model: updated };
  }
  getModelSummary() {
    const models = this.modelsCache?.models;
    if (models) {
      return {
        count: models.length,
        enabledCount: models.filter((model) => !model.hidden).length,
        source: this.modelsCache.source,
        updatedAt: this.modelsCache.updatedAt
      };
    }
    return {
      count: 0,
      enabledCount: 0,
      source: "none",
      updatedAt: null
    };
  }
  // ---------------------------------------------------------------- status
  async getStatus() {
    await this.ensureReady();
    const acp = this.acp?.status?.() ?? {
      installed: false,
      executable: "",
      count: 0,
      ready: false,
      probed: false,
      updatedAt: null,
      error: null,
      loginRequired: false,
      autoApprove: false
    };
    return {
      ok: true,
      version: "0.1.13",
      channels: { ...this.settings.channels },
      loggedIn: this.hasAccount(),
      account: this.getPublicAccount(),
      accounts: this.publicAccounts(),
      login: this.getLoginState(),
      models: this.getModelSummary(),
      acp
    };
  }
};

// src/acp.js
import { createHash as createHash6, randomUUID as randomUUID10 } from "node:crypto";
import { statSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";

// src/magpie/acp.mjs
import { spawn as spawn3 } from "node:child_process";
import { existsSync } from "node:fs";
import { join as join8 } from "node:path";
var IDLE_EXIT_MS = 5 * 60 * 1e3;
var DEFAULT_TIMEOUT_MS = 12e4;
var START_TIMEOUT_MS = 3e4;
var MAX_BUFFER = 8 * 1024 * 1024;
function findCli() {
  const candidates = [];
  if (process.env.DOUBAO_CLI_PATH) candidates.push(process.env.DOUBAO_CLI_PATH);
  if (process.platform === "win32") {
    const local = process.env.LOCALAPPDATA;
    if (local) candidates.push(join8(local, "doubao_cli", "app", "current", "doubao.exe"));
  } else if (process.platform === "darwin") {
    candidates.push(join8(process.env.HOME || "", "Library/Application Support/doubao_cli/app/current/doubao"));
  } else {
    const data = process.env.XDG_DATA_HOME || join8(process.env.HOME || "", ".local/share");
    candidates.push(join8(data, "doubao_cli/app/current/doubao"));
  }
  for (const path2 of candidates) {
    if (path2 && existsSync(path2)) return path2;
  }
  return void 0;
}
function cliAvailable() {
  return Boolean(findCli());
}
var AcpClient = class {
  constructor(options = {}) {
    this.exe = options.exe || findCli();
    this.args = options.args ?? ["acp", "serve"];
    this.cwd = options.cwd;
    this.idleMs = options.idleMs ?? IDLE_EXIT_MS;
    this.child = null;
    this.processGeneration = 0;
    this.buffer = "";
    this.nextId = 1;
    this.pending = /* @__PURE__ */ new Map();
    this.updateListeners = /* @__PURE__ */ new Set();
    this.activityListeners = /* @__PURE__ */ new Set();
    this.requestHandler = options.requestHandler;
    this.starting = null;
    this.idleTimer = null;
    this.stopping = false;
    this.initialized = false;
    this.agentInfo = null;
    this.openSessions = /* @__PURE__ */ new Set();
  }
  /** 起进程并握手。并发调用共用同一次启动。 */
  async ensureStarted() {
    if (this.child && this.initialized) {
      this.touch();
      return this;
    }
    if (this.starting) return this.starting;
    this.starting = this.#start().finally(() => {
      this.starting = null;
    });
    return this.starting;
  }
  async #start() {
    if (!this.exe) {
      throw new ProviderError(
        "\u6CA1\u627E\u5230\u8C46\u5305 CLI\u3002\u8BF7\u5B89\u88C5 npm i -g @bytedance/doubao-cli\uFF0C\u6216\u8005\u7528 DOUBAO_CLI_PATH \u6307\u5B9A\u53EF\u6267\u884C\u6587\u4EF6\u8DEF\u5F84\u3002",
        503,
        "acp_cli_missing"
      );
    }
    const child = spawn3(this.exe, this.args, {
      stdio: ["pipe", "pipe", "pipe"],
      cwd: this.cwd,
      windowsHide: true
    });
    this.child = child;
    this.processGeneration++;
    this.buffer = "";
    this.stopping = false;
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk2) => {
      if (this.child === child) this.#onData(chunk2);
    });
    this.lastStderr = "";
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk2) => {
      if (this.child !== child) return;
      const text2 = String(chunk2).trim();
      if (text2 && !/正在拉取必要资源/.test(text2)) this.lastStderr = text2.slice(0, 500);
    });
    const onGone = (reason) => {
      if (this.child !== child) return;
      this.child = null;
      this.initialized = false;
      this.openSessions.clear();
      this.#rejectPending(
        `\u8C46\u5305 CLI \u8FDB\u7A0B\u9000\u51FA\u4E86\uFF08${reason}\uFF09`,
        "acp_exit"
      );
      if (!this.stopping) this.lastExit = reason;
    };
    child.stdin.on("error", () => {
      if (this.child === child) this.stop();
    });
    child.on("error", (error) => onGone(String(error?.message || error)));
    child.on("exit", (code, signal) => onGone(signal ? `signal ${signal}` : `code ${code}`));
    try {
      const info = await this.request("initialize", {
        protocolVersion: 1,
        clientInfo: { name: "dsh-doubao-work", version: "0.1.13" },
        clientCapabilities: { fs: { readTextFile: false, writeTextFile: false }, terminal: false }
      }, START_TIMEOUT_MS);
      if (this.child !== child || info?.protocolVersion !== 1) throw new ProviderError("CLI \u63E1\u624B\u5931\u8D25\u6216\u534F\u8BAE\u7248\u672C\u4E0D\u517C\u5BB9\u3002", 502, "acp_protocol_error");
      this.initialized = true;
      this.agentInfo = info?.agentInfo ?? null;
      this.capabilities = info?.agentCapabilities ?? {};
      this.touch();
      return this;
    } catch (error) {
      try {
        child.kill();
      } catch {
      }
      if (this.child === child) this.child = null;
      this.initialized = false;
      throw error;
    }
  }
  /** 每次有活动就重置空闲计时器 */
  touch() {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    if (!this.idleMs) return;
    this.idleTimer = setTimeout(() => this.pending.size ? this.touch() : this.stop(), this.idleMs);
    this.idleTimer.unref?.();
  }
  #onData(chunk2) {
    this.buffer += chunk2;
    let index;
    while ((index = this.buffer.indexOf("\n")) >= 0) {
      const line = this.buffer.slice(0, index).trim();
      this.buffer = this.buffer.slice(index + 1);
      if (!line) continue;
      let message;
      try {
        message = JSON.parse(line);
      } catch {
        continue;
      }
      this.#dispatch(message);
    }
    if (this.buffer.length > MAX_BUFFER) {
      this.buffer = "";
      this.#rejectPending("\u8C46\u5305 CLI \u8F93\u51FA\u4E86\u5F02\u5E38\u957F\u7684\u6570\u636E\uFF0C\u5DF2\u65AD\u5F00\u91CD\u8FDE\u3002", "acp_protocol_error");
    }
  }
  #dispatch(message) {
    if (message.method && message.id !== void 0) {
      this.touch();
      this.#activity();
      this.#handleServerRequest(message);
      return;
    }
    if (message.method) {
      this.touch();
      this.#activity();
      if (message.method !== "session/update") return;
      for (const listener of this.updateListeners) {
        try {
          listener(message.params);
        } catch {
        }
      }
      return;
    }
    const entry = this.pending.get(message.id);
    if (!entry) return;
    this.pending.delete(message.id);
    clearTimeout(entry.timer);
    this.touch();
    this.#activity();
    if (message.error) {
      entry.reject(translateAcpError(message.error));
    } else {
      entry.resolve(message.result);
    }
  }
  #activity() {
    for (const listener of this.activityListeners) {
      try {
        listener();
      } catch {
      }
    }
  }
  async #handleServerRequest(message) {
    const child = this.child;
    const { method, id, params } = message;
    let result;
    try {
      result = await this.#serveRequest(method, params);
    } catch (error) {
      if (child === this.child) this.#send({ jsonrpc: "2.0", id, error: { code: -32e3, message: String(error?.message || error) } });
      return;
    }
    if (child !== this.child) return;
    if (result === UNHANDLED || result === void 0) {
      this.#send({ jsonrpc: "2.0", id, error: { code: -32601, message: `\u4E0D\u652F\u6301\u7684\u65B9\u6CD5\uFF1A${method}` } });
      return;
    }
    this.#send({ jsonrpc: "2.0", id, result: result ?? null });
  }
  async #serveRequest(method, params) {
    if (!this.requestHandler) return UNHANDLED;
    return this.requestHandler(method, params);
  }
  #send(object) {
    if (!this.child?.stdin?.writable) return;
    this.child.stdin.write(`${JSON.stringify(object)}
`);
  }
  /** 发一条请求并等结果 */
  request(method, params, timeoutMs = DEFAULT_TIMEOUT_MS) {
    if (!this.child?.stdin?.writable) {
      return Promise.reject(new ProviderError("\u8C46\u5305 CLI \u8FDB\u7A0B\u4E0D\u53EF\u7528\u3002", 502, "acp_unavailable"));
    }
    const id = this.nextId++;
    return new Promise((resolve3, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new ProviderError(
          `\u8C46\u5305 CLI \u5728 ${Math.round(timeoutMs / 1e3)} \u79D2\u5185\u6CA1\u6709\u5B8C\u6210 ${method}\u3002`,
          504,
          "acp_timeout"
        ));
      }, timeoutMs);
      timer.unref?.();
      this.pending.set(id, { resolve: resolve3, reject, timer });
      this.#send({ jsonrpc: "2.0", id, method, params });
      this.touch();
    });
  }
  /** 订阅 session/update 之类的通知 */
  onUpdate(listener) {
    this.updateListeners.add(listener);
    return () => this.updateListeners.delete(listener);
  }
  /**
   * 订阅「这个进程还在动」——任何通知、服务端请求、请求应答都会触发。
   * 和 onUpdate 的区别：onUpdate 只收 session/update，这里收的是协议层的一切。
   */
  onActivity(listener) {
    this.activityListeners.add(listener);
    return () => this.activityListeners.delete(listener);
  }
  /** 建新会话。cwd 必须是已存在的目录，否则 CLI 会拒。 */
  async newSession(cwd = this.cwd, options = {}) {
    await this.ensureStarted();
    const created = await this.request("session/new", {
      cwd: cwd || process.cwd(),
      mcpServers: options.mcpServers ?? [],
      ...options.systemPrompt !== void 0 ? { systemPrompt: options.systemPrompt } : {}
    });
    if (created?.sessionId) this.openSessions.add(created.sessionId);
    return created;
  }
  /** 复活一个已有会话。跨进程可用（实测过）。 */
  async loadSession(sessionId, cwd = this.cwd, options = {}) {
    await this.ensureStarted();
    if (!this.capabilities?.loadSession) throw new ProviderError("CLI \u4E0D\u652F\u6301\u6062\u590D\u4F1A\u8BDD\u3002", 400, "acp_load_unsupported");
    if (this.openSessions.has(sessionId)) {
      this.touch();
      return { sessionId, alreadyOpen: true };
    }
    const result = await this.request("session/load", {
      sessionId,
      cwd: cwd || process.cwd(),
      mcpServers: options.mcpServers ?? [],
      ...options.systemPrompt !== void 0 ? { systemPrompt: options.systemPrompt } : {}
    });
    this.openSessions.add(sessionId);
    return result;
  }
  /** 发一条消息。内容通过 onUpdate 流式回来，这里只等最终 stopReason。 */
  async prompt(sessionId, text2, timeoutMs = DEFAULT_TIMEOUT_MS) {
    await this.ensureStarted();
    return this.request("session/prompt", {
      sessionId,
      prompt: [{ type: "text", text: text2 }]
    }, timeoutMs);
  }
  /**
   * 取消正在进行的生成。
   *
   * ACP 里 `session/cancel` 是通知不是请求（不等回复），所以发完就返回。
   * 空闲超时用它把上游真停掉，不然我们这边关了流，CLI 还在白跑。
   */
  cancel(sessionId) {
    if (!this.child?.stdin?.writable) return;
    this.#send({ jsonrpc: "2.0", method: "session/cancel", params: { sessionId } });
  }
  /** 设权限模式：ask_always / ask_risky / always_allow；mode：default/auto/bypass_permissions/plan */
  async setSessionMode(sessionId, modeId) {
    await this.ensureStarted();
    return this.request("session/set_mode", { sessionId, modeId });
  }
  /** Switch a session's model / reasoning effort without discarding its native conversation. */
  async setConfigOption(sessionId, configId, value) {
    await this.ensureStarted();
    return this.request("session/set_config_option", { sessionId, configId, value });
  }
  /** 收掉子进程。之后再用会重新起。 */
  stop() {
    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
      this.idleTimer = null;
    }
    this.openSessions.clear();
    if (!this.child) {
      this.#rejectPending("\u8C46\u5305 CLI \u5DF2\u505C\u6B62\u3002");
      return;
    }
    this.stopping = true;
    const child = this.child;
    this.child = null;
    this.initialized = false;
    this.#rejectPending("\u8C46\u5305 CLI \u5DF2\u505C\u6B62\u3002");
    try {
      child.kill();
    } catch {
    }
  }
  /** 把所有挂着的请求拒掉。重复调用安全。 */
  #rejectPending(reason, code = "acp_unavailable") {
    if (!this.pending.size) return;
    for (const [, entry] of this.pending) {
      clearTimeout(entry.timer);
      entry.reject(new ProviderError(reason, 502, code));
    }
    this.pending.clear();
  }
};
var UNHANDLED = /* @__PURE__ */ Symbol("unhandled");
function translateAcpError(error) {
  const code = error?.code;
  const message = String(error?.message ?? "");
  if (/Authentication required/i.test(message)) {
    return Object.assign(
      new ProviderError(
        "\u8C46\u5305 CLI \u8FD8\u6CA1\u767B\u5F55\u3002\u8BF7\u5728\u8C46\u5305\u5DE5\u4F5C\u300C\u5F00\u59CB\u300D\u9875\u626B\u7801\u767B\u5F55 CLI \u540E\u91CD\u8BD5\u3002",
        401,
        "acp_login_required"
      ),
      { acpCode: code }
    );
  }
  if (code === -32602) {
    return Object.assign(new ProviderError(`\u8C46\u5305 CLI \u62D2\u7EDD\u4E86\u53C2\u6570\uFF1A${message}`, 400, "acp_invalid_params"), { acpCode: code });
  }
  return Object.assign(new ProviderError(`\u8C46\u5305 CLI \u62A5\u9519\uFF1A${message || "\u672A\u77E5\u9519\u8BEF"}\uFF08${code}\uFF09`, 502, "acp_error"), { acpCode: code });
}
function denyPermission() {
  return { outcome: { outcome: "cancelled" } };
}
function allowPermission(optionId = "allow_once") {
  return { outcome: { outcome: "selected", optionId } };
}

// src/magpie/acp-chat.mjs
import { randomUUID as randomUUID8 } from "node:crypto";
var ACP_PREFIX = "acp-";
function acpModelId(rawId) {
  const base = String(rawId ?? "").replace(/^person-/, "").replace(/-\d{6}$/, "");
  return ACP_PREFIX + base.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function lastUserText(messages) {
  const content = messages?.findLast?.((message) => message?.role === "user")?.content;
  return Array.isArray(content) ? content.map((part) => typeof part === "string" ? part : part?.type === "text" ? part.text : "").join("") : String(content ?? "");
}
function usageOf(promptChars, replyChars) {
  const prompt_tokens = Math.max(1, Math.round(promptChars / 1.6));
  const completion_tokens = Math.max(1, Math.round(replyChars / 1.6));
  return { prompt_tokens, completion_tokens, total_tokens: prompt_tokens + completion_tokens };
}
function checkPermissions(info, initial = false) {
  const config = (id) => info?.configOptions?.find((option) => option.id === id)?.currentValue;
  if ((initial || config("_permissions") != null) && config("_permissions") !== "ask_always") {
    throw new ProviderError("CLI \u672A\u542F\u7528\u9010\u6B21\u5BA1\u6279\uFF0C\u5DF2\u963B\u6B62\u53D1\u9001\u3002", 403, "acp_unsafe_mode");
  }
}
function checkSelection(info, { rawModelId, effort }, initial = false) {
  checkPermissions(info, initial);
  const config = (id) => info?.configOptions?.find((option) => option.id === id)?.currentValue;
  for (const actual of [info?.models?.currentModelId, config("model")]) {
    if (actual != null && String(actual) !== rawModelId) throw new ProviderError("CLI \u8FD4\u56DE\u6A21\u578B\u4E0E\u6240\u9009\u6A21\u578B\u4E0D\u7B26\uFF0C\u5DF2\u963B\u6B62\u53D1\u9001\u3002", 400, "acp_model_mismatch");
  }
  if (effort && config("effort") != null && config("effort") !== effort) {
    throw new ProviderError("CLI \u8FD4\u56DE\u63A8\u7406\u6863\u4F4D\u4E0E\u6240\u9009\u6863\u4F4D\u4E0D\u7B26\uFF0C\u5DF2\u963B\u6B62\u53D1\u9001\u3002", 400, "invalid_reasoning_effort");
  }
}
async function prepareSession(deps, signal) {
  const { client, entry, cwd } = deps;
  const mcpServers = deps.mcpServers ?? [];
  await client.ensureStarted();
  signal.throwIfAborted();
  if (entry.sessionId && entry.processGeneration === client.processGeneration) {
    if (deps.configureSession) await deps.configureSession(entry.sessionId, void 0, signal);
    signal.throwIfAborted();
    return entry.sessionId;
  }
  let id = entry.sessionId;
  let info;
  let loaded = false;
  if (id && client.capabilities?.loadSession === true) {
    try {
      info = await client.loadSession(id, cwd, { mcpServers, systemPrompt: deps.systemPrompt });
      loaded = true;
    } catch (error) {
      if (![-32002, -32901].includes(error?.acpCode)) throw error;
      id = null;
    }
  } else id = null;
  signal.throwIfAborted();
  if (!id) {
    info = await client.newSession(cwd, { mcpServers, systemPrompt: deps.systemPrompt });
    id = info?.sessionId;
  }
  signal.throwIfAborted();
  if (!id || info?.sessionId && info.sessionId !== id) throw new ProviderError("CLI \u672A\u8FD4\u56DE\u6B63\u786E\u7684\u4F1A\u8BDD\u6807\u8BC6\u3002", 502, "acp_no_session");
  if (loaded) checkPermissions(info, true);
  else checkSelection(info, deps, true);
  if (deps.configureSession) await deps.configureSession(id, info, signal);
  entry.sessionId = id;
  entry.processGeneration = client.processGeneration;
  return id;
}
var DEFAULT_IDLE_MS = 18e4;
var DEFAULT_HARD_MS = 6e5;
async function chatAcp(deps, input, init = {}) {
  const request = new Request(input, init);
  const signal = init.signal ?? request.signal;
  const body = await request.json();
  const text2 = lastUserText(body.messages);
  if (!text2.trim()) return jsonError(new ProviderError("\u8BF7\u8F93\u5165\u6587\u5B57\u3002", 400, "invalid_request"));
  signal.throwIfAborted();
  const { client } = deps;
  const stopPreparing = () => client.stop();
  signal.addEventListener("abort", stopPreparing, { once: true });
  let sessionId;
  try {
    sessionId = await prepareSession(deps, signal);
  } catch (error) {
    client.stop();
    signal.throwIfAborted();
    return jsonError(error);
  } finally {
    signal.removeEventListener("abort", stopPreparing);
  }
  deps.onSession(sessionId);
  const meta = { id: `chatcmpl-acp-${randomUUID8()}`, object: "chat.completion.chunk", created: Math.floor(Date.now() / 1e3), model: body.model };
  const encoder = new TextEncoder();
  const idleMs = deps.idleMs ?? (Number(process.env.DOUBAO_ACP_IDLE_MS) > 0 ? Number(process.env.DOUBAO_ACP_IDLE_MS) : DEFAULT_IDLE_MS);
  let cancel;
  const stream = new ReadableStream({
    start(controller) {
      let closed = false;
      let timer;
      let chars = 0;
      const send = (data) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}

`));
      const delta = (delta2, finish_reason = null) => send({ ...meta, choices: [{ index: 0, delta: delta2, finish_reason }] });
      const close = (error, cancelled = false) => {
        if (closed) return;
        closed = true;
        clearTimeout(timer);
        unsubscribe();
        unsubscribeActivity();
        signal.removeEventListener("abort", cancel);
        if (error || cancelled) {
          client.cancel(sessionId);
          deps.entry.sessionId = null;
          client.stop();
        }
        try {
          if (error && !cancelled) send({ error: { message: error.message, code: error.code || "acp_error" } });
          if (!cancelled) controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch {
        }
        deps.onFinish();
      };
      cancel = () => close(null, true);
      const armIdle = () => {
        clearTimeout(timer);
        timer = setTimeout(() => close(new ProviderError("\u8C46\u5305 CLI \u7A7A\u95F2\u8D85\u65F6\uFF0C\u5DF2\u53D6\u6D88\u3002", 504, "acp_idle_timeout")), idleMs);
        timer.unref?.();
      };
      const unsubscribeActivity = client.onActivity(armIdle);
      const unsubscribe = client.onUpdate((params) => {
        if (closed || params?.sessionId !== sessionId) return;
        const update = params.update;
        const event = update?.sessionUpdate;
        const piece = update?.content?.text;
        try {
          deps.onTraceUpdate?.(update);
        } catch {
        }
        if (event === "config_option_update") {
          try {
            checkSelection(update, deps);
          } catch (error) {
            close(error);
          }
        } else if (event === "agent_message_chunk" && piece) {
          chars += piece.length;
          delta({ content: piece });
        } else if (event === "agent_thought_chunk" && piece) {
          delta({ reasoning_content: piece });
        } else if (event === "tool_call" || event === "tool_call_update") {
          try {
            const rejected = deps.onToolCall?.(update);
            if (rejected instanceof Error) close(rejected);
          } catch (error) {
            close(error);
          }
        }
      });
      signal.addEventListener("abort", cancel, { once: true });
      armIdle();
      client.prompt(sessionId, text2, deps.hardMs ?? DEFAULT_HARD_MS).then((result) => {
        if (closed) return;
        if (result?.stopReason === "cancelled") return close(new ProviderError("\u8C46\u5305 CLI \u5DF2\u53D6\u6D88\u751F\u6210\u3002", 499, "acp_cancelled"));
        delta({}, result?.stopReason === "max_tokens" ? "length" : "stop");
        const usage = result?.usage;
        const reported = Number.isSafeInteger(usage?.inputTokens) && Number.isSafeInteger(usage?.outputTokens);
        send({ ...meta, choices: [], usage: reported ? {
          prompt_tokens: usage.inputTokens,
          completion_tokens: usage.outputTokens,
          estimated: false,
          total_tokens: usage.totalTokens ?? usage.inputTokens + usage.outputTokens
        } : { ...usageOf(text2.length, chars), estimated: true } });
        close();
      }).catch((error) => close(error));
    },
    cancel() {
      cancel?.();
    }
  });
  return new Response(stream, { headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache, no-transform" } });
}
function jsonError(error) {
  const status = error?.status >= 400 && error.status <= 599 ? error.status : 502;
  const code = error?.code || "internal_error";
  return Response.json({ error: { message: String(error?.message || error), type: code, code } }, { status });
}

// src/tool-bridge.mjs
import { createServer } from "node:http";
import { randomBytes as randomBytes2, randomUUID as randomUUID9, createHash as createHash5, timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
var MCP_SERVER_NAME = "dsh_tools";
var MAX_BODY = 8 * 1024 * 1024;
var scriptPath = () => fileURLToPath(new URL("./mcp-bridge-child.mjs", import.meta.url));
var safeName = (name2) => String(name2).replace(/[^a-zA-Z0-9_-]/g, "_").replace(/^_+$/, "tool") || "tool";
function sendJson(res, status, value) {
  if (res.writableEnded) return;
  const text2 = JSON.stringify(value);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(text2);
}
function mcpContent(result) {
  const out = [];
  if (Array.isArray(result?.content)) {
    for (const part of result.content) {
      if (!part || typeof part !== "object") continue;
      if (part.type === "text" && typeof part.text === "string") out.push({ type: "text", text: part.text });
      else if (part.type === "image" && typeof part.data === "string") {
        out.push({ type: "image", data: part.data, mimeType: typeof part.mimeType === "string" ? part.mimeType : typeof part.mediaType === "string" ? part.mediaType : "image/png" });
      } else out.push({ type: "text", text: JSON.stringify(part) });
    }
  }
  if (!out.length) {
    const text2 = typeof result?.text === "string" ? result.text : typeof result?.output === "string" ? result.output : result == null ? "" : JSON.stringify(result, null, 2);
    if (text2) out.push({ type: "text", text: text2 });
  }
  return out;
}
function buildMcpTools(schemas) {
  const used = /* @__PURE__ */ new Set();
  const byAlias = /* @__PURE__ */ new Map();
  const tools = [];
  for (const tool of schemas ?? []) {
    if (!tool || typeof tool.name !== "string" || !tool.name) continue;
    let alias = safeName(tool.name);
    const base = alias;
    let n = 2;
    while (used.has(alias)) alias = `${base}_${n++}`;
    used.add(alias);
    byAlias.set(alias, tool.name);
    const inputSchema = tool.parameters && typeof tool.parameters === "object" && !Array.isArray(tool.parameters) ? { ...tool.parameters, type: "object" } : { type: "object", properties: {} };
    tools.push({ name: alias, description: String(tool.description || `DSH tool: ${tool.name}`), inputSchema });
  }
  return { tools, byAlias };
}
var ToolBridge = class {
  constructor({ ctx, logger = console, script = scriptPath(), idleMs = 12e4 } = {}) {
    this.ctx = ctx;
    this.logger = logger;
    this.script = script;
    this.token = randomBytes2(32).toString("hex");
    this.server = null;
    this.port = null;
    this.starting = null;
    this.disposed = false;
    this.captures = /* @__PURE__ */ new WeakMap();
    this.active = /* @__PURE__ */ new Map();
  }
  /** Listen to DSH's per-step system prompt assembly and remember its tool boundary. */
  onAssemble(assembly, context, next) {
    try {
      this.capture(context);
    } catch {
    }
    return next();
  }
  capture(context) {
    if (this.disposed || !context?.agent || !context.signal) return;
    const agent = context.agent;
    const toolStep = context.toolStep && Array.isArray(context.toolStep.declarations) ? context.toolStep : void 0;
    let toolSet = context.toolSet;
    if (!toolSet && toolStep) {
      toolSet = {
        view: (scope) => new Map(scope !== void 0 && scope !== agent ? [] : toolStep.declarations.map((entry) => [entry.name, entry]))
      };
    }
    if (!toolStep && !toolSet) return;
    this.captures.set(agent, { agent, signal: context.signal, toolStep, toolSet });
  }
  get toolsService() {
    return this.ctx?.get?.("tools") ?? this.ctx?.tools;
  }
  get agentsService() {
    return this.ctx?.get?.("agents") ?? this.ctx?.agents;
  }
  agentFor(sessionKey) {
    try {
      return this.agentsService?.get?.(sessionKey);
    } catch {
      return void 0;
    }
  }
  /** Run an operation under the initiating DSH agent when the host exposes that scope. */
  withInitiator(agent, operation) {
    const agents = this.agentsService;
    if (typeof agents?.withInitiator !== "function") return operation();
    return agents.withInitiator(agent, operation);
  }
  async start() {
    if (this.disposed) throw new Error("\u5DE5\u5177\u6865\u5DF2\u5173\u95ED\u3002");
    if (this.server) return this;
    if (this.starting) return this.starting;
    this.starting = new Promise((resolve3, reject) => {
      const server = createServer((req, res) => {
        this.#handle(req, res).catch(() => sendJson(res, 500, { error: "bridge internal error" }));
      });
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => {
        this.server = server;
        this.port = server.address().port;
        server.unref?.();
        resolve3(this);
      });
    }).finally(() => {
      this.starting = null;
    });
    return this.starting;
  }
  async stop() {
    this.disposed = true;
    for (const route of [...this.active.keys()]) this.release(route);
    const server = this.server;
    this.server = null;
    this.port = null;
    if (server) await new Promise((resolve3) => {
      try {
        server.close(() => resolve3());
      } catch {
        resolve3();
      }
    });
  }
  /** Attach a stdio MCP child configuration for one ACP session route. */
  async serverConfig(route) {
    await this.start();
    const env = {
      ...process.env,
      ...process.versions.electron ? { ELECTRON_RUN_AS_NODE: "1" } : {},
      DSH_DOUBAO_BRIDGE_URL: `http://127.0.0.1:${this.port}`,
      DSH_DOUBAO_BRIDGE_TOKEN: this.token,
      DSH_DOUBAO_BRIDGE_ROUTE: route
    };
    return [{
      name: MCP_SERVER_NAME,
      command: process.execPath,
      args: [this.script],
      env: Object.entries(env).filter(([, value]) => typeof value === "string").map(([name2, value]) => ({ name: name2, value }))
    }];
  }
  /** Bind the current DSH model step to an ACP session route. Returns null when not in a chat step. */
  enter(route, { sessionKey, signal, tools = [], purpose } = {}) {
    if (this.disposed || !route || !sessionKey || !signal || signal.aborted) return null;
    if (purpose !== void 0 && purpose !== "chat") return null;
    const agent = this.agentFor(sessionKey);
    const capture = agent ? this.captures.get(agent) : void 0;
    if (!agent || !capture || capture.signal !== signal || capture.signal.aborted) return null;
    if (String(agent.session?.id) !== String(sessionKey)) return null;
    let admitted;
    try {
      admitted = capture.toolSet?.view?.(agent);
    } catch {
      return null;
    }
    if (!(admitted instanceof Map)) return null;
    const scoped = (tools ?? []).filter((tool) => tool && typeof tool.name === "string" && admitted.has(tool.name));
    const { tools: schemas, byAlias } = buildMcpTools(scoped);
    if (!schemas.length) return null;
    const previous = this.active.get(route);
    if (previous) this.release(route);
    const lease = { route, agent, signal, toolSet: capture.toolSet, toolStep: capture.toolStep, schemas, byAlias, admitted, nonce: randomUUID9(), closed: false, inFlight: 0 };
    const abort = () => {
      if (this.active.get(route) === lease) this.release(route);
    };
    lease.abort = abort;
    signal.addEventListener("abort", abort, { once: true });
    this.active.set(route, lease);
    return lease;
  }
  touch(lease) {
    void lease;
  }
  release(route) {
    const lease = this.active.get(route);
    if (!lease) return;
    this.active.delete(route);
    if (lease.closed) return;
    lease.closed = true;
    lease.signal.removeEventListener("abort", lease.abort);
  }
  #allowed(req) {
    const header = String(req.headers?.authorization || "");
    const wanted = `Bearer ${this.token}`;
    const a = Buffer.from(header), b = Buffer.from(wanted);
    return a.length === b.length && timingSafeEqual(a, b);
  }
  async #body(req) {
    let size = 0;
    const chunks = [];
    for await (const chunk2 of req) {
      size += chunk2.length;
      if (size > MAX_BODY) throw Object.assign(new Error("payload too large"), { status: 413 });
      chunks.push(chunk2);
    }
    if (!chunks.length) return {};
    try {
      const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      return value && typeof value === "object" ? value : {};
    } catch {
      throw Object.assign(new Error("invalid json"), { status: 400 });
    }
  }
  async #handle(req, res) {
    if (!this.#allowed(req)) return sendJson(res, 401, { error: "unauthorized" });
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const route = String(url.searchParams.get("route") || "");
    if (req.method === "GET" && url.pathname === "/tools") {
      const lease = this.active.get(route);
      if (!lease || lease.closed || lease.signal.aborted) return sendJson(res, 409, { error: "no active DSH step for this route" });
      this.touch(lease);
      return sendJson(res, 200, { tools: lease.schemas });
    }
    if (req.method === "POST" && url.pathname === "/call") {
      const lease = this.active.get(route);
      if (!lease || lease.closed || lease.signal.aborted) return sendJson(res, 409, { error: "no active DSH step for this route" });
      const body = await this.#body(req);
      const alias = typeof body.name === "string" ? body.name : "";
      const original = lease.byAlias.get(alias);
      if (!original || !lease.admitted.has(original)) return sendJson(res, 403, { error: "tool is not admitted for this DSH step" });
      const args = body.arguments && typeof body.arguments === "object" && !Array.isArray(body.arguments) ? body.arguments : {};
      const tools = this.toolsService;
      if (!tools || typeof tools.execute !== "function") return sendJson(res, 503, { error: "DSH tools service unavailable" });
      const controller = new AbortController();
      const onClose = () => {
        if (!res.writableEnded) controller.abort();
      };
      req.once("aborted", onClose);
      res.once("close", onClose);
      const signal = AbortSignal.any([lease.signal, controller.signal]);
      const callId = `mcp__dsh_${randomUUID9()}`;
      const input = {
        calls: [{ type: "tool-call", id: callId, name: original, arguments: JSON.stringify(args) }],
        signal,
        agent: lease.agent,
        toolStep: lease.toolStep,
        toolSet: lease.toolSet,
        callId,
        name: original,
        arguments: args
      };
      try {
        this.touch(lease);
        lease.inFlight += 1;
        const batch = await this.withInitiator(lease.agent, () => tools.execute(input));
        const result = batch?.results?.find((entry) => entry?.callId === callId)?.result;
        if (!result) return sendJson(res, 502, { error: "DSH returned no settled tool result" });
        const extra = batch?.additionalContexts;
        if (Array.isArray(extra) && extra.length && lease.agent?.inbox?.splice && Array.isArray(lease.agent.inbox.nextStep)) {
          try {
            lease.agent.inbox.splice("next-step", lease.agent.inbox.nextStep.length, 0, extra);
          } catch {
          }
        }
        return sendJson(res, 200, { content: mcpContent(result), isError: Boolean(result.isError) });
      } catch (error) {
        if (lease.signal.aborted || controller.signal.aborted) return sendJson(res, 499, { error: "tool call cancelled" });
        return sendJson(res, 422, { error: String(error?.message || error).slice(0, 2e3), content: [{ type: "text", text: `Error: ${String(error?.message || error)}` }], isError: true });
      } finally {
        lease.inFlight = Math.max(0, lease.inFlight - 1);
        req.removeListener("aborted", onClose);
        res.removeListener("close", onClose);
      }
    }
    return sendJson(res, 404, { error: "not found" });
  }
};

// src/acp.js
var emptyCatalog = () => ({ at: 0, models: [], error: null, probed: false });
var loginRequired = (text2) => /login_required|未登录|还没登录|请先?登录|auth_unavailable|Authentication required|doubao login/i.test(String(text2 || ""));
var optionValue = (info, id) => info?.configOptions?.find((option) => option.id === id)?.currentValue;
var BRIDGE_PREFIX = `${MCP_SERVER_NAME} / `;
var TOOL_POLICY = [
  "\u3010DSH \u5DE5\u5177\u6865\u3011",
  `\u6D89\u53CA DSH \u5DE5\u5177\uFF08\u5305\u62EC\u56E2\u961F\u534F\u4F5C\u3001\u5B50\u4EE3\u7406\u3001\u6D88\u606F\u3001Skill\u3001\u4EE3\u7801\u56FE\uFF09\u65F6\uFF0C\u4F18\u5148\u8C03\u7528 MCP \u670D\u52A1\u5668 ${MCP_SERVER_NAME} \u66B4\u9732\u7684\u5DE5\u5177\uFF1B\u8FD9\u4E9B\u8C03\u7528\u7531 DSH \u5BA1\u6279\u5E76\u6267\u884C\u3002`,
  "\u53EF\u4EE5\u4F7F\u7528 CLI \u81EA\u5E26\u7684\u53EA\u8BFB\u641C\u7D22/\u8BFB\u53D6\u4F5C\u4E3A\u8F85\u52A9\uFF0C\u4F46\u4E0D\u8981\u628A\u5B83\u4EEC\u8BF4\u6210 DSH \u5DE5\u5177\u6216 DSH \u5BA1\u6279\u7ED3\u679C\uFF1B\u9700\u8981\u5BA1\u6279\u7684 CLI \u539F\u751F\u5199/\u6267\u884C\u8BF7\u6C42\u4F1A\u88AB\u62D2\u7EDD\u3002",
  "\u82E5\u8BBE\u7F6E\u4E3A\u201C\u4EC5 DSH \u5DE5\u5177\u6865\u201D\u4E25\u683C\u6A21\u5F0F\uFF0C\u8C03\u7528\u4EFB\u4F55 CLI \u539F\u751F\u5DE5\u5177\u90FD\u4F1A\u7ACB\u5373\u4E2D\u6B62\u672C\u8F6E\u3002\u4E0D\u8981\u628A\u672A\u901A\u8FC7\u5DE5\u5177\u8FD4\u56DE\u7684\u64CD\u4F5C\u8BF4\u6210\u5DF2\u7ECF\u6210\u529F\u3002",
  ""
].join("\n");
var AcpManager = class {
  constructor({ logger = console, fallbackCwd, exe, args, cli, bridge, nativeToolPolicy = "allow", onPermission, onActivity } = {}) {
    this.logger = logger;
    this.fallbackCwd = fallbackCwd;
    this.exeOverride = exe;
    this.argsOverride = args;
    this.cli = cli;
    this.bridge = bridge;
    this.nativeToolPolicy = nativeToolPolicy;
    this.onPermission = onPermission;
    this.onActivity = onActivity;
    this.catalog = emptyCatalog();
    this.pool = /* @__PURE__ */ new Map();
    this.epoch = 0;
    this.disposed = false;
  }
  get executable() {
    return this.exeOverride || this.cli?.status().executable || findCli();
  }
  installed() {
    return Boolean(this.exeOverride || (this.cli ? this.cli.status().installed : cliAvailable()));
  }
  async models({ force = false } = {}) {
    if (this.disposed) return [];
    const epoch = this.epoch;
    let probe;
    try {
      let models;
      if (this.cli) {
        models = await this.cli.models({ force });
      } else if (this.exeOverride && this.argsOverride) {
        probe = new AcpClient({ exe: this.exeOverride, args: this.argsOverride });
        const session = await probe.newSession(this.fallbackCwd || process.cwd());
        models = session?.configOptions?.find((option) => option.id === "model")?.availableModels ?? session?.models?.availableModels ?? [];
      } else return [];
      if (epoch !== this.epoch) return [];
      this.catalog = { at: Date.now(), models, error: null, probed: true };
      return models;
    } catch (error) {
      if (epoch !== this.epoch) return [];
      const message = String(error?.message || error);
      if (error?.code === "login_required" || error?.code === "acp_cli_missing" || loginRequired(message)) this.reset();
      this.catalog = { at: Date.now(), models: [], error: message, probed: true };
      return [];
    } finally {
      probe?.stop();
    }
  }
  status() {
    const cli = this.cli?.status();
    const installed = this.installed();
    const count = this.catalog.models.length;
    const loggedIn = cli?.loggedIn ?? count > 0;
    return {
      installed,
      executable: installed ? this.executable || "" : "",
      version: cli?.version,
      loggedIn,
      count,
      ready: installed && loggedIn && count > 0,
      probed: this.catalog.probed,
      updatedAt: this.catalog.at || null,
      error: this.catalog.error,
      loginRequired: installed && (cli ? !loggedIn : loginRequired(this.catalog.error)),
      autoApprove: false
    };
  }
  publicModels() {
    const unique = /* @__PURE__ */ new Map();
    const counts = /* @__PURE__ */ new Map();
    for (const item of this.catalog.models) {
      const raw = String(item.modelId ?? "");
      if (!raw || raw.startsWith("-") || /[\0\r\n]/.test(raw) || unique.has(raw)) continue;
      const base = acpModelId(raw);
      unique.set(raw, { item, base });
      counts.set(base, (counts.get(base) || 0) + 1);
    }
    return Array.from(unique, ([raw, { item, base }]) => {
      const id = counts.get(base) > 1 || base === "acp-" ? `${base}--${createHash6("sha256").update(raw).digest("hex").slice(0, 16)}` : base;
      return {
        id,
        name: `${item.name || raw} \xB7 CLI`,
        transport: "acp",
        acpModelId: raw,
        code: "doubao-cli",
        levels: [...item.levels ?? []],
        defaultEffort: item.defaultEffort,
        // Respect the official CLI's reported window: only advertise 1M if the
        // CLI/model actually reports 1M; otherwise keep its real default (256K).
        context: item.contextWindow,
        contextWindow: item.contextWindow
      };
    });
  }
  argsFor(raw, level) {
    const args = [...this.argsOverride ?? ["acp", "serve"], "--model", raw];
    if (level) args.push("--effort", level);
    return args;
  }
  isBridgeToolCall(toolCall) {
    if (toolCall?.kind !== "other" || typeof toolCall.title !== "string") return false;
    return toolCall.title.startsWith(BRIDGE_PREFIX) || toolCall.title.startsWith(`mcp__${MCP_SERVER_NAME}__`) || toolCall.title.startsWith(`${MCP_SERVER_NAME}__`);
  }
  /**
   * Bridged MCP calls are allowed at the CLI layer; DSH's tools.execute owns
   * approval. Native CLI tools follow the live DSH session policy: full access
   * allows immediately, ask mode relays to the approval panel, other modes cancel.
   */
  async permission(entry, params) {
    const turn = entry.turn;
    if (!turn?.sessionKey || !turn.acpId || params?.sessionId !== turn.acpId || turn.signal.aborted) return denyPermission();
    const { toolCall, options } = params;
    try {
      turn.onToolActivity?.(toolCall);
    } catch {
      return denyPermission();
    }
    if (!toolCall?.toolCallId || !Array.isArray(options)) return denyPermission();
    const once = options.find((o) => o?.kind === "allow_once" && typeof o.optionId === "string");
    if (this.isBridgeToolCall(toolCall) && once) return allowPermission(once.optionId);
    if (typeof this.onPermission === "function") {
      return this.onPermission({
        sessionKey: turn.sessionKey,
        cwd: turn.cwd,
        toolCall,
        options,
        signal: turn.signal
      });
    }
    return denyPermission();
  }
  async chat({ model, rawModelId, effort, prompt, cwd, sessionKey, signal, tools = [], system, purpose, onToolActivity, onTraceActivity }) {
    signal?.throwIfAborted();
    if (this.disposed || !this.installed()) throw new ProviderError("\u627E\u4E0D\u5230\u53EF\u7528\u7684\u8C46\u5305 CLI\u3002", 503, "acp_cli_missing");
    if (this.cli && !this.cli.status().loggedIn) throw new ProviderError("\u8BF7\u5148\u767B\u5F55\u8C46\u5305 CLI\u3002", 401, "login_required");
    const selected = this.publicModels().find((item) => item.id === model);
    if (!selected || rawModelId != null && selected.acpModelId !== String(rawModelId)) {
      throw new ProviderError("\u8C46\u5305 CLI \u6A21\u578B\u4E0D\u5B58\u5728\u6216\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u6A21\u578B\u76EE\u5F55\u3002", 404, "unknown_model");
    }
    const raw = selected.acpModelId;
    const level = effort || selected.defaultEffort;
    if (level && (!selected.levels.includes(level) || !/^[a-z]+$/.test(level))) throw new ProviderError("\u4E0D\u652F\u6301\u7684 CLI \u63A8\u7406\u6863\u4F4D\u3002", 400, "invalid_reasoning_effort");
    if (!sessionKey || !cwd || !isAbsolute(cwd) || !statSync(cwd, { throwIfNoEntry: false })?.isDirectory()) throw new ProviderError("CLI \u4F1A\u8BDD\u6216\u5DE5\u4F5C\u76EE\u5F55\u4E0D\u53EF\u7528\u3002", 400, "invalid_request");
    cwd = resolve(cwd);
    const kind = purpose ?? "chat";
    const key = JSON.stringify([sessionKey, cwd, kind]);
    let entry = this.pool.get(key);
    if (entry?.turn) throw new ProviderError("\u540C\u4E00 DSH \u4F1A\u8BDD\u6B63\u5728\u6267\u884C\u6A21\u578B\u8C03\u7528\uFF0C\u8BF7\u7B49\u5F85\u6216\u5148\u505C\u6B62\u4E0A\u4E00\u8F6E\u3002", 409, "acp_busy");
    if (!entry) entry = { route: randomUUID10(), selectedRaw: void 0, selectedLevel: void 0, systemPromptHash: void 0 };
    const mainChat = kind === "chat";
    let lease = null;
    if (this.bridge && mainChat) {
      lease = this.bridge.enter(entry.route, { sessionKey, signal, tools, purpose });
      if (!lease && Array.isArray(tools) && tools.length > 0) {
        throw new ProviderError("\u5F53\u524D DSH \u4EE3\u7406\u6B65\u9AA4\u5C1A\u672A\u5F00\u653E\u7ED9\u8C46\u5305\u5DE5\u5177\u6865\uFF0C\u5DF2\u963B\u6B62\u4F7F\u7528\u672A\u6388\u6743\u5DE5\u5177\u3002", 409, "bridge_unavailable");
      }
    }
    const bridgeSignature = lease ? createHash6("sha256").update(JSON.stringify(lease.schemas ?? [])).digest("hex") : null;
    const systemText = typeof system === "string" ? system.trim() : "";
    const effectiveSystem = lease ? `${systemText ? `${systemText}

` : ""}${TOOL_POLICY}` : systemText;
    const systemPromptHash = effectiveSystem ? createHash6("sha256").update(effectiveSystem).digest("hex") : null;
    const systemPrompt = effectiveSystem ? { mode: "override", content: [{ type: "text", text: effectiveSystem }] } : void 0;
    const clientArgs = this.argsFor(raw, level);
    if (!entry.client) {
      const mcpServers = lease ? await this.bridge.serverConfig(entry.route) : [];
      entry.mcpServers = mcpServers;
      entry.client = new AcpClient({
        exe: this.executable,
        args: clientArgs,
        cwd,
        requestHandler: (method, params) => method === "session/request_permission" ? this.permission(entry, params) : void 0
      });
    } else {
      const changedSystem = entry.systemPromptHash !== systemPromptHash;
      const changedBridge = entry.hasBridge !== Boolean(lease) || lease && (entry.bridgeSignature !== bridgeSignature || !entry.hasBridge);
      if (changedBridge || changedSystem) {
        entry.client.stop();
        entry.selectedRaw = void 0;
        entry.selectedLevel = void 0;
      }
      if (lease) entry.mcpServers = await this.bridge.serverConfig(entry.route);
      else entry.mcpServers = [];
      entry.client.args = clientArgs;
      if (!entry.client.child) {
        entry.selectedRaw = void 0;
        entry.selectedLevel = void 0;
      }
    }
    entry.hasBridge = Boolean(lease);
    entry.bridgeSignature = bridgeSignature;
    entry.systemPromptHash = systemPromptHash;
    this.pool.delete(key);
    this.pool.set(key, entry);
    const idle = [...this.pool].filter(([, other]) => other !== entry && !other.turn);
    let live = idle.filter(([, other]) => other.client.child).length;
    for (const [id, other] of idle) {
      if (live < 4 && this.pool.size <= 200) break;
      if (other.client.child) {
        other.client.stop();
        live--;
      }
      if (this.pool.size > 200) {
        if (other.client && !other.client.child) {
          this.bridge?.release(other.route);
          this.pool.delete(id);
        }
      }
    }
    const controller = new AbortController();
    const turn = { sessionKey, cwd, signal: controller.signal, controller, onToolActivity, lease, route: entry.route };
    entry.turn = turn;
    const cancel = () => controller.abort();
    signal?.addEventListener("abort", cancel, { once: true });
    const keepalive = setInterval(() => {
      if (turn.lease && turn.lease.inFlight > 0) entry.client?.touch?.();
    }, 3e4);
    keepalive.unref?.();
    turn.keepalive = keepalive;
    const finish = () => {
      if (entry.turn !== turn) return;
      signal?.removeEventListener("abort", cancel);
      clearInterval(keepalive);
      if (turn.lease) this.bridge?.release(turn.route);
      entry.turn = null;
      controller.abort();
    };
    try {
      let text2 = prompt;
      if (lease) text2 = TOOL_POLICY + text2;
      const configureSession = async (sessionId, info) => {
        if (info) {
          if (optionValue(info, "model") == null) {
            entry.selectedRaw = raw;
            entry.selectedLevel = level;
            return;
          }
          entry.selectedRaw = String(optionValue(info, "model"));
          entry.selectedLevel = optionValue(info, "effort") ?? void 0;
        }
        if (entry.selectedRaw == null) {
          entry.selectedRaw = raw;
          entry.selectedLevel = level;
        }
        if (entry.selectedRaw !== raw) {
          const changed = await entry.client.setConfigOption(sessionId, "model", raw);
          if (optionValue(changed, "model") !== raw) throw new ProviderError("CLI \u672A\u786E\u8BA4\u6A21\u578B\u5207\u6362\u3002", 400, "acp_model_mismatch");
          entry.selectedRaw = raw;
          entry.selectedLevel = optionValue(changed, "effort") ?? void 0;
        }
        if (level && entry.selectedLevel !== level) {
          const changed = await entry.client.setConfigOption(sessionId, "effort", level);
          if (optionValue(changed, "effort") !== level) throw new ProviderError("CLI \u672A\u786E\u8BA4\u63A8\u7406\u6863\u4F4D\u5207\u6362\u3002", 400, "invalid_reasoning_effort");
          entry.selectedLevel = level;
        }
      };
      const toolOrigins = /* @__PURE__ */ new Map();
      const response = await chatAcp({
        client: entry.client,
        cwd,
        entry,
        rawModelId: raw,
        effort: level,
        mcpServers: entry.mcpServers ?? [],
        systemPrompt,
        configureSession,
        onSession: (id) => {
          turn.acpId = id;
        },
        onTraceUpdate: (update) => {
          const event = update?.sessionUpdate;
          if (event === "tool_call" || event === "tool_call_update") return;
          try {
            onTraceActivity?.({ sessionKey, update });
          } catch {
          }
        },
        onToolCall: (update) => {
          if (turn.signal.aborted) return;
          try {
            onToolActivity?.(update);
          } catch {
          }
          const event = update?.sessionUpdate;
          if (event !== "tool_call" && event !== "tool_call_update") {
            try {
              this.onActivity?.({ sessionKey, update });
            } catch {
            }
            return;
          }
          const toolId = typeof update.toolCallId === "string" ? update.toolCallId : null;
          let origin = toolId ? toolOrigins.get(toolId) : void 0;
          if (toolId && (event === "tool_call" || origin === void 0 && (update.title !== void 0 || update.kind !== void 0))) {
            origin = this.isBridgeToolCall(update) ? "bridge" : "native";
            toolOrigins.set(toolId, origin);
          }
          try {
            this.onActivity?.({ sessionKey, update, ...origin ? { origin } : {} });
          } catch {
          }
          try {
            onTraceActivity?.({ sessionKey, update, ...origin ? { origin } : {} });
          } catch {
          }
          if (origin === "native" || event === "tool_call" && !this.isBridgeToolCall(update)) {
            const label = typeof update.title === "string" && update.title.trim() ? update.title.trim().slice(0, 80) : String(update.kind || "unknown");
            const policy = typeof this.nativeToolPolicy === "function" ? this.nativeToolPolicy() : this.nativeToolPolicy;
            if (policy === "block") {
              return new ProviderError(`\u8C46\u5305 CLI \u5C1D\u8BD5\u8C03\u7528\u539F\u751F\u5DE5\u5177\u300C${label}\u300D\uFF0C\u5DF2\u4E2D\u6B62\u672C\u8F6E\uFF1B\u8BF7\u4EC5\u901A\u8FC7 DSH \u5DE5\u5177\u6865\u6267\u884C\u64CD\u4F5C\u3002`, 409, "cli_native_tool_blocked");
            }
          }
        },
        onFinish: finish
      }, "https://www.doubao.com/v1/chat/completions", {
        method: "POST",
        body: JSON.stringify({ model, messages: [{ role: "user", content: text2 }] }),
        signal: turn.signal
      });
      if (!response.ok) finish();
      return response;
    } catch (error) {
      finish();
      throw error;
    }
  }
  reset() {
    this.epoch++;
    for (const entry of this.pool.values()) {
      entry.turn?.controller.abort();
      if (entry.turn?.lease) this.bridge?.release(entry.turn.route);
      clearInterval(entry.turn?.keepalive);
      entry.client.stop();
      if (entry.client && !entry.turn?.lease) this.bridge?.release(entry.route);
    }
    this.pool.clear();
    this.catalog = emptyCatalog();
  }
  dispose() {
    this.disposed = true;
    this.reset();
  }
};

// src/cli.js
import { execFile } from "node:child_process";
import { createHash as createHash7 } from "node:crypto";
import { existsSync as existsSync2 } from "node:fs";
import { mkdtemp as mkdtemp2, open, readdir as readdir4, rm as rm2 } from "node:fs/promises";
import { tmpdir as tmpdir2 } from "node:os";
import { join as join9 } from "node:path";
var LOGIN_MS = 18e4;
var CATALOG_MS = 3e5;
var PNG = Buffer.from("89504e470d0a1a0a", "hex");
var signedOut = /login_required|authentication required|not logged in|未登录|请先登录|登录已失效|登录已过期/i;
var cliError = (message, code = "cli_error") => Object.assign(new Error(message), { code });
var loginRequired2 = () => cliError("\u8BF7\u5148\u626B\u7801\u767B\u5F55\u8C46\u5305 CLI\u3002", "login_required");
function parseModels2(stdout) {
  let data;
  try {
    data = JSON.parse(stdout.trim());
  } catch {
    throw cliError("\u8C46\u5305 CLI \u6A21\u578B\u76EE\u5F55\u4E0D\u662F\u6709\u6548 JSON\u3002");
  }
  if (data?.is_error || !Array.isArray(data?.result?.models)) {
    if (signedOut.test(stdout)) throw loginRequired2();
    throw cliError("\u8C46\u5305 CLI \u672A\u8FD4\u56DE\u6709\u6548\u7684\u6A21\u578B\u76EE\u5F55\u3002");
  }
  const models = /* @__PURE__ */ new Map();
  for (const item of data.result.models) {
    if (typeof item?.id !== "string" && !Number.isSafeInteger(item?.id)) continue;
    const modelId = String(item.id).trim();
    if (!modelId || models.has(modelId)) continue;
    const levels = [...new Set((Array.isArray(item.efforts) ? item.efforts : []).filter((level) => typeof level === "string" && /^[a-z]+$/.test(level)))];
    const contextWindow = Number(item.context_window);
    models.set(modelId, {
      modelId,
      name: typeof item.name === "string" && item.name.trim() || modelId,
      levels,
      ...levels.includes(item.default_effort) ? { defaultEffort: item.default_effort } : {},
      ...Number.isSafeInteger(contextWindow) && contextWindow > 0 ? { contextWindow } : {}
    });
  }
  if (data.result.models.length && !models.size) throw cliError("\u8C46\u5305 CLI \u6A21\u578B ID \u683C\u5F0F\u5F02\u5E38\u3002");
  return [...models.values()];
}
async function readQr(dir, depth = 0) {
  const entries = await readdir4(dir, { withFileTypes: true });
  const entry = entries.find((e) => e.isFile() && /\.png$/i.test(e.name));
  if (!entry) {
    if (depth < 2) for (const nested of entries.filter((e) => e.isDirectory() && !e.isSymbolicLink()).slice(0, 8)) {
      const qr = await readQr(join9(dir, nested.name), depth + 1);
      if (qr) return qr;
    }
    return;
  }
  const file = await open(join9(dir, entry.name), "r");
  try {
    const info = await file.stat();
    if (!info.isFile() || info.nlink !== 1 || info.size < 45 || info.size > 1024 * 1024) return;
    const bytes = Buffer.alloc(info.size);
    if ((await file.read(bytes)).bytesRead !== bytes.length || !bytes.subarray(0, 8).equals(PNG)) return;
    if (bytes.toString("ascii", 12, 16) !== "IHDR" || bytes.subarray(-8, -4).toString("ascii") !== "IEND") return;
    if (bytes.readUInt32BE(16) > 2048 || bytes.readUInt32BE(20) > 2048) return;
    return `data:image/png;base64,${bytes.toString("base64")}`;
  } finally {
    await file.close();
  }
}
var DoubaoCli = class {
  constructor({ exe, onAuthChanged, args = [], loginMs = LOGIN_MS } = {}) {
    this.exe = exe;
    this.args = args;
    this.onAuthChanged = onAuthChanged;
    this.loginMs = loginMs;
    this.state = "unknown";
    this.jobs = /* @__PURE__ */ new Set();
    this.generation = 0;
    this.refreshId = 0;
  }
  get executable() {
    return this.exe || findCli();
  }
  status() {
    const executable = this.executable;
    return {
      executable,
      installed: Boolean(executable && existsSync2(executable)),
      version: this.version,
      loggedIn: this.state === "logged_in",
      loginState: this.state,
      ...this.error ? { error: this.error } : {},
      ...this.login ? { expiresAt: this.login.expiresAt, qrDataUrl: this.login.qr } : {}
    };
  }
  _run(args, { env, timeout = 2e4, signal } = {}) {
    return new Promise((resolve3, reject) => {
      const exe = this.executable;
      if (!exe) return reject(cliError("\u672A\u5B89\u88C5\u8C46\u5305 CLI\u3002", "acp_cli_missing"));
      if (this.disposed || signal?.aborted) return reject(cliError("\u64CD\u4F5C\u5DF2\u53D6\u6D88\u3002"));
      const child = execFile(exe, [...this.args, ...args], {
        env,
        windowsHide: true,
        timeout,
        signal,
        maxBuffer: 2 * 1024 * 1024,
        encoding: "utf8"
      }, (error, stdout, stderr) => {
        this.jobs.delete(child);
        if (!error) return resolve3(stdout);
        if (error.code === "ENOENT") return reject(cliError("\u627E\u4E0D\u5230\u8C46\u5305 CLI\u3002", "acp_cli_missing"));
        if (signedOut.test(stdout) || signedOut.test(stderr)) return reject(loginRequired2());
        reject(cliError(error.killed ? "\u8C46\u5305 CLI \u64CD\u4F5C\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002" : "\u8C46\u5305 CLI \u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u66F4\u65B0 CLI\u3002"));
      });
      this.jobs.add(child);
      child.stdin?.end();
    });
  }
  _update(state, error, identity) {
    const initial = this.state === "unknown";
    const changed = this.identity !== identity || this.state === "logged_in" !== (state === "logged_in");
    this.state = state;
    this.identity = identity;
    this.error = error;
    if (changed || state !== "logged_in") {
      this.generation++;
      this.cache = void 0;
      if (changed && !initial) this.onAuthChanged?.();
    }
  }
  async refresh({ verify = false } = {}) {
    if (this.login || this.disposed || this.loggingOut) return this.status();
    if (this.refreshing && (!verify || this.refreshing.verify)) return this.refreshing.result;
    const id = ++this.refreshId;
    const result = this._refresh(id, verify);
    this.refreshing = { verify, result };
    try {
      return await result;
    } finally {
      if (this.refreshing?.result === result) this.refreshing = void 0;
    }
  }
  async _refresh(id, verify) {
    try {
      const [version, auth] = await Promise.allSettled([
        this._run(["--version"]),
        this._run(["auth", "status", ...verify ? ["--verify"] : []])
      ]);
      if (id !== this.refreshId) return this.status();
      this.version = version.value?.match(/\b\d+\.\d+\.\d+\b/)?.[0];
      if (auth.status === "rejected") throw auth.reason;
      const text2 = auth.value;
      if (signedOut.test(text2)) throw loginRequired2();
      if (!/登录成功|已登录|^logged[ _-]in\b|^authenticated\b/im.test(text2)) throw cliError("\u65E0\u6CD5\u786E\u8BA4\u8C46\u5305 CLI \u767B\u5F55\u72B6\u6001\u3002");
      const user = text2.match(/(?:用户\s*ID|user[_ ]?id)\s*[:：]\s*(\S+)/i)?.[1];
      this._update("logged_in", void 0, user && createHash7("sha256").update(user).digest("hex"));
    } catch (error) {
      if (id === this.refreshId) this._update(error.code === "login_required" ? "logged_out" : "error", error.message);
    }
    return this.status();
  }
  async startLogin() {
    if (this.login || this.loggingOut || this.disposed || this.state === "logged_in") return this.status();
    ++this.refreshId;
    this.refreshing = void 0;
    this._update("waiting");
    const login = this.login = { abort: new AbortController(), expiresAt: Date.now() + this.loginMs };
    login.done = this._login(login);
    return this.status();
  }
  async _login(login) {
    let dir, timer, failure;
    try {
      dir = await mkdtemp2(join9(tmpdir2(), "dsh-doubao-qr-"));
      if (this.login !== login) return;
      const scan = async () => {
        if (this.login !== login) return;
        try {
          login.qr = await readQr(dir);
        } catch {
        }
        if (this.login === login && !login.qr) timer = setTimeout(scan, 250);
      };
      timer = setTimeout(scan, 100);
      await this._run(["login", "--qr=png"], {
        env: { ...process.env, TEMP: dir, TMP: dir, TMPDIR: dir },
        timeout: this.loginMs,
        signal: login.abort.signal
      });
    } catch (error) {
      failure = error.code === "acp_cli_missing" ? error.message : "\u626B\u7801\u767B\u5F55\u5931\u8D25\u6216\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801\u3002";
    } finally {
      clearTimeout(timer);
      login.qr = void 0;
      if (dir) await rm2(dir, { recursive: true, force: true, maxRetries: 4 }).catch(() => {
      });
    }
    if (this.login !== login) return;
    this.login = void 0;
    if (failure) this._update("error", failure);
    else {
      this._update("verifying");
      await this.refresh({ verify: true });
    }
  }
  async cancelLogin() {
    const login = this.login;
    if (login) {
      this.login = void 0;
      login.abort.abort();
      this._update("logged_out");
      await login.done;
    }
    return this.status();
  }
  async logout() {
    if (this.loggingOut || this.disposed) return this.status();
    this.loggingOut = true;
    ++this.refreshId;
    this.refreshing = void 0;
    ++this.generation;
    try {
      await this.cancelLogin();
      await this._run(["logout"]);
      if (!this.disposed) this._update("logged_out");
    } catch (error) {
      if (!this.disposed) this._update("error", error.message);
    } finally {
      this.loggingOut = false;
    }
    return this.status();
  }
  async models({ force = false } = {}) {
    if (this.login || this.loggingOut || this.disposed) throw loginRequired2();
    if (!force && this.cache && Date.now() - this.cache.at < CATALOG_MS) return this.cache.models;
    if (this.state === "unknown") {
      const auth = await this.refresh();
      if (!auth.installed) throw cliError("\u672A\u5B89\u88C5\u8C46\u5305 CLI\u3002", "acp_cli_missing");
      if (!auth.loggedIn) throw auth.loginState === "error" ? cliError(auth.error) : loginRequired2();
    }
    const generation = this.generation;
    try {
      const models = parseModels2(await this._run(["model", "list", "--json"]));
      if (this.generation !== generation) throw cliError("\u767B\u5F55\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u6A21\u578B\u76EE\u5F55\u3002");
      this.cache = { at: Date.now(), models };
      return models;
    } catch (error) {
      if (this.generation === generation) {
        this.cache = void 0;
        if (error.code === "login_required") this._update("logged_out", error.message);
      }
      throw error;
    }
  }
  dispose() {
    this.disposed = true;
    ++this.refreshId;
    ++this.generation;
    this.onAuthChanged = void 0;
    this.cache = void 0;
    const cleanup = this.cancelLogin();
    for (const child of this.jobs) child.kill();
    return cleanup;
  }
};

// src/activity.js
import { randomUUID as randomUUID11 } from "node:crypto";
import { resolve as resolve2 } from "node:path";
function sessionPolicy(ctx, id, cwd) {
  const denied = { mode: "unknown", preset: "unknown", approval: "never", full: false };
  try {
    const session = ctx.get("agents")?.get(id)?.session;
    const dirs = ctx.get("workingDirectory");
    if (!session || session.id !== id || !cwd || dirs.host?.(session) || resolve2(dirs.get(session)) !== resolve2(cwd)) return denied;
    const mode = ctx.get("sandboxPolicy")?.resolve({ session })?.mode;
    const approval = ctx.get("approval")?.effectivePolicy(session);
    const preset = ctx.get("permissionPresets")?.current(session);
    if (!mode || !approval || !preset) return denied;
    return { mode, approval, preset, full: mode === "danger-full-access" && approval === "never" && preset === "danger-full-access" };
  } catch {
    return denied;
  }
}
function cliDecision(ctx, activity, request) {
  const read = () => sessionPolicy(ctx, request.sessionKey, request.cwd);
  const policy = read();
  const cancelled = { outcome: { outcome: "cancelled" } };
  if (request.signal?.aborted) return cancelled;
  if (policy.full) {
    const option = request.options.find((o) => o.kind === "allow_once");
    if (!option?.optionId) return cancelled;
    activity.record("permission", "DSH \u5B8C\u5168\u8BBF\u95EE \xB7 \u672C\u6B21\u64CD\u4F5C\u653E\u884C", request.sessionKey);
    return { outcome: { outcome: "selected", optionId: option.optionId } };
  }
  if (policy.approval === "ask") {
    const agents = ctx.get("agents");
    const approval = ctx.get("approval");
    const agent = agents?.get?.(request.sessionKey);
    if (!agent || agents.get(agent.id) !== agent || typeof approval?.request !== "function") return cancelled;
    const option = request.options.find((o) => o.kind === "allow_once");
    const reject = request.options.find((o) => o.kind === "reject_once");
    if (!option?.optionId) return cancelled;
    const title = String(request.toolCall?.title || request.toolCall?.kind || "\u539F\u751F\u5DE5\u5177").slice(0, 120);
    let pending;
    try {
      pending = approval.request({
        agent,
        toolName: `\u8C46\u5305 CLI \xB7 ${title}`,
        ...request.toolCall?.toolCallId ? { callId: String(request.toolCall.toolCallId) } : {},
        reason: "\u8C46\u5305 CLI \u8BF7\u6C42\u4F7F\u7528\u539F\u751F\u5DE5\u5177\u6267\u884C\u64CD\u4F5C\u3002\u8BE5\u8BF7\u6C42\u9075\u5FAA\u5F53\u524D DSH \u4F1A\u8BDD\u6743\u9650\uFF0C\u4EC5\u5141\u8BB8\u65F6\u653E\u884C\u672C\u6B21\u8C03\u7528\u3002",
        signal: request.signal
      });
    } catch {
      return cancelled;
    }
    return Promise.resolve(pending).then((outcome) => {
      const current = read();
      if (request.signal?.aborted || current.mode !== policy.mode || current.approval !== "ask") return cancelled;
      if (outcome === "allowed-once") {
        activity.record("permission", "DSH \u539F\u751F\u5BA1\u6279 \xB7 \u672C\u6B21\u64CD\u4F5C\u653E\u884C", request.sessionKey);
        return { outcome: { outcome: "selected", optionId: option.optionId } };
      }
      if (outcome === "rejected" && reject?.optionId) {
        activity.record("permission", "DSH \u539F\u751F\u5BA1\u6279 \xB7 \u5DF2\u62D2\u7EDD", request.sessionKey);
        return { outcome: { outcome: "selected", optionId: reject.optionId } };
      }
      return cancelled;
    }, () => cancelled);
  }
  return cancelled;
}
var Activity = class {
  constructor(timeoutMs = 9e4) {
    this.timeoutMs = timeoutMs;
    this.requests = /* @__PURE__ */ new Map();
    this.events = [];
    this.usage = /* @__PURE__ */ new Map();
  }
  count(account, model, usage, estimated) {
    const day = (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE");
    const key = `${day}:${account}:${model}`;
    const row = this.usage.get(key) ?? { day, model, account, requests: 0, input: 0, output: 0, estimated: false };
    row.requests++;
    row.input += (usage.inputTokens || 0) + (usage.cacheReadTokens || 0) + (usage.cacheWriteTokens || 0);
    row.output += usage.outputTokens || 0;
    row.estimated ||= estimated;
    this.usage.set(key, row);
  }
  summary(account) {
    const day = (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE");
    return [...this.usage.values()].filter((row) => row.day === day && row.account === account).map(({ account: account2, ...row }) => row);
  }
  record(kind, label, session, detail) {
    this.events.unshift({ time: Date.now(), kind, label, session, detail });
    if (this.events.length > 60) this.events.pop();
  }
  tool({ sessionKey, update }) {
    const kind = ["read", "search", "execute", "edit", "delete", "move", "fetch"].includes(update?.kind) ? update.kind : "tool";
    const state = ["pending", "in_progress", "completed", "failed"].includes(update?.status) ? update.status : "update";
    this.record("tool", `CLI \xB7 ${kind}`, sessionKey, state);
  }
  pending() {
    return [...this.requests.values()].map((r) => r.view);
  }
  request({ sessionKey, cwd, toolCall, options, signal }) {
    const cancel = { outcome: { outcome: "cancelled" } };
    const once = options?.find((o) => o.kind === "allow_once")?.optionId;
    const reject = options?.find((o) => o.kind === "reject_once")?.optionId;
    if (!once || !sessionKey || !cwd || signal?.aborted || !toolCall?.toolCallId) return cancel;
    const detail = JSON.stringify({ input: toolCall.rawInput, locations: toolCall.locations, content: toolCall.content }, null, 2);
    if (detail.length > 32768 || detail === "{}") return cancel;
    const id = randomUUID11();
    const view = { id, session: sessionKey, cwd, title: String(toolCall.title || toolCall.kind || "CLI \u64CD\u4F5C"), detail };
    return new Promise((resolve3) => {
      const finish = (allow) => {
        if (!this.requests.delete(id)) return;
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        const optionId = allow === true ? once : allow === false ? reject : null;
        this.record("permission", allow ? "\u5141\u8BB8\u4E00\u6B21" : "\u62D2\u7EDD\u6216\u53D6\u6D88", sessionKey);
        resolve3(optionId ? { outcome: { outcome: "selected", optionId } } : cancel);
      };
      const abort = () => finish(null);
      const timer = setTimeout(abort, this.timeoutMs);
      this.requests.set(id, { view, finish });
      signal?.addEventListener("abort", abort, { once: true });
      this.record("permission", "\u7B49\u5F85\u786E\u8BA4", sessionKey);
    });
  }
  decide(id, allow) {
    const req = this.requests.get(id);
    if (!req || typeof allow !== "boolean") return false;
    req.finish(allow);
    return true;
  }
  reset() {
    for (const req of this.requests.values()) req.finish(null);
    this.events.length = 0;
  }
};

// src/cli-trace.js
import { randomUUID as randomUUID12 } from "node:crypto";

// src/cli-trace-state.mjs
var CLI_TRACE_RECORD = "plugin:dsh-doubao-work/cli-activity";
var CLI_ACTIVITY_DISPLAY_MODES = Object.freeze(["native", "cards", "panel", "off"]);
var CLI_TRACE_VERSION = 2;
var CLI_TRACE_MAX_TOOLS = 64;
var CLI_TRACE_MAX_THOUGHTS = 512;
var CLI_TRACE_MAX_PLANS = 64;
var CLI_TOOL_KINDS = Object.freeze(["read", "search", "execute", "edit", "delete", "move", "fetch", "other"]);
var CLI_TOOL_STATUSES = Object.freeze(["pending", "in_progress", "completed", "failed", "cancelled"]);
var CLI_TRACE_STATUSES = Object.freeze(["completed", "failed", "cancelled"]);
var CLI_TOOL_DETAIL_KEYS = Object.freeze(["summary", "input", "output", "content", "locations", "extra", "error", "local"]);
var text = (value, max) => typeof value === "string" ? value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, " ").replace(/[ \t]+/g, " ").trim().slice(0, max) : "";
function finite(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function sameTool(a, b) {
  if (a === b) return true;
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
}
function foldCliTrace(state, payload, meta = {}) {
  if (!payload || typeof payload !== "object") return state;
  const seq = finite(meta.seq) ?? finite(state?.seq) ?? 0;
  const eventAt = finite(meta.time) ?? finite(payload.at) ?? 0;
  if (payload.phase === "begin") {
    if (state) return state;
    return {
      seq,
      traceId: text(payload.traceId, 100),
      model: text(payload.model, 90),
      startedAt: finite(payload.at) ?? eventAt,
      status: "running",
      tools: [],
      thoughts: [],
      plans: [],
      answer: { chars: 0 }
    };
  }
  if (!state || payload.traceId !== state.traceId) return state;
  if (payload.phase === "finish") {
    if (state.status !== "running") return state;
    const at2 = finite(payload.at) ?? eventAt;
    const durationMs = Math.max(0, finite(payload.durationMs) ?? at2 - state.startedAt);
    return {
      ...state,
      status: CLI_TRACE_STATUSES.includes(payload.status) ? payload.status : "completed",
      endedAt: state.startedAt + durationMs,
      durationMs,
      answer: {
        ...state.answer ?? { chars: 0 },
        ...finite(payload.answerLastAt) === void 0 ? {} : { lastAt: payload.answerLastAt },
        chars: Number.isSafeInteger(payload.answerChars) && payload.answerChars >= 0 ? payload.answerChars : state.answer?.chars ?? 0
      }
    };
  }
  if (state.status !== "running") return state;
  if (payload.phase === "thought") {
    if (typeof payload.text !== "string" || payload.text === "") return state;
    if ((state.thoughts?.length ?? 0) >= CLI_TRACE_MAX_THOUGHTS) return state;
    const at2 = finite(payload.at) ?? eventAt;
    const startedAt = finite(payload.startedAt) ?? at2;
    return {
      ...state,
      thoughts: [
        ...state.thoughts ?? [],
        { startedAt: Math.min(startedAt, at2), at: at2, text: payload.text }
      ]
    };
  }
  if (payload.phase === "plan") {
    if (!Array.isArray(payload.entries) || (state.plans?.length ?? 0) >= CLI_TRACE_MAX_PLANS) return state;
    const at2 = finite(payload.at) ?? eventAt;
    return { ...state, plans: [...state.plans ?? [], { at: at2, entries: payload.entries }] };
  }
  if (payload.phase === "answer") {
    if (finite(state.answer?.startedAt) !== void 0) return state;
    const at2 = finite(payload.at) ?? eventAt;
    return { ...state, answer: { ...state.answer ?? { chars: 0 }, startedAt: at2 } };
  }
  if (payload.phase !== "tool" || !payload.tool || typeof payload.tool.id !== "string" || !payload.tool.id) return state;
  const incoming = payload.tool;
  const id = text(incoming.id, 140);
  if (!id) return state;
  const index = state.tools.findIndex((tool) => tool.id === id);
  if (index < 0 && state.tools.length >= CLI_TRACE_MAX_TOOLS) return state;
  const at = Math.max(0, finite(payload.at) ?? eventAt);
  const previous = index < 0 ? {
    id,
    title: "CLI \u5DE5\u5177\u6D3B\u52A8",
    kind: "other",
    status: "pending",
    startedAt: at,
    updatedAt: at,
    history: []
  } : state.tools[index];
  const next = { ...previous };
  let changed = false;
  const title = text(incoming.title, 160);
  if (title && title !== next.title) {
    next.title = title;
    changed = true;
  }
  if (CLI_TOOL_KINDS.includes(incoming.kind) && incoming.kind !== next.kind) {
    next.kind = incoming.kind;
    changed = true;
  }
  if (CLI_TOOL_STATUSES.includes(incoming.status) && incoming.status !== previous.status) {
    next.status = incoming.status;
    changed = true;
    if (incoming.status === "completed" || incoming.status === "failed" || incoming.status === "cancelled") {
      const started = next.startedAt ?? at;
      next.endedAt = Math.max(started, at);
      next.durationMs = Math.max(0, next.endedAt - started);
    }
  }
  for (const key of CLI_TOOL_DETAIL_KEYS) {
    if (!Object.hasOwn(incoming, key)) continue;
    if (incoming[key] === void 0) continue;
    if (key === "summary" && (typeof incoming[key] !== "string" || incoming[key] === "")) {
      if (Object.hasOwn(next, "summary")) {
        delete next.summary;
        changed = true;
      }
      continue;
    }
    if (!sameTool(next[key], incoming[key])) {
      next[key] = incoming[key];
      changed = true;
    }
  }
  if (!changed) return state;
  next.updatedAt = Math.max(previous.updatedAt ?? 0, at);
  const last = previous.history?.at(-1);
  const stateChanged = !last || last.title !== next.title || last.kind !== next.kind || last.status !== next.status;
  if (stateChanged) {
    next.history = [...previous.history ?? [], { at, title: next.title, kind: next.kind, status: next.status }];
  }
  const tools = index < 0 ? [...state.tools, next] : state.tools.map((tool, i) => i === index ? next : tool);
  return { ...state, tools };
}

// src/cli-local-trajectory.mjs
import fs from "node:fs";
import path from "node:path";
var BRIDGE_POLICY_MARKER = "\u3010DSH \u5DE5\u5177\u6865\u3011";
var TITLE_AUX_MARKER = "Generate the session title from this JSON";
var MATCH_CLOCK_SKEW_MS = 5e3;
var MAX_ASSIGNMENT_BYTES = 4 * 1024 * 1024;
var MAX_TRAJECTORY_DELTA_BYTES = 16 * 1024 * 1024;
function defaultLocalTrajectoryRoot(env = process.env, platform = process.platform) {
  if (platform !== "win32" || !env?.LOCALAPPDATA) return void 0;
  return path.join(env.LOCALAPPDATA, "doubao_cli", "agent_mode");
}
function safeDirectories(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch {
    return [];
  }
}
function trajectoryFiles(root) {
  const files = [];
  if (!root) return files;
  for (const workspaceId of safeDirectories(root)) {
    const sessions = path.join(root, workspaceId, "workspace", ".sessions");
    for (const sessionId of safeDirectories(sessions)) {
      const agents = path.join(sessions, sessionId, "agents");
      for (const agentId of safeDirectories(agents)) {
        const system = path.join(agents, agentId, "system");
        const trajectory = path.join(system, "trajectory.jsonl");
        const assignment = path.join(system, "assignment.md");
        if (fs.existsSync(trajectory) && fs.existsSync(assignment)) files.push({ trajectory, assignment, sessionId, agentId });
      }
    }
  }
  return files;
}
function snapshotLocalTrajectories(root) {
  const sizes = /* @__PURE__ */ new Map();
  for (const item of trajectoryFiles(root)) {
    try {
      sizes.set(item.trajectory, fs.statSync(item.trajectory).size);
    } catch {
    }
  }
  return sizes;
}
function parseArguments(raw) {
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed && (trimmed.startsWith("{") || trimmed.startsWith("["))) {
      try {
        return sanitizeTraceValue(JSON.parse(trimmed));
      } catch {
      }
    }
  }
  return sanitizeTraceValue(raw);
}
function parseToolResult(record) {
  const { role: _role, tool_call_id: _id, content, ...rest } = record;
  let normalized = content;
  if (typeof content === "string") {
    const trimmed = content.trim();
    if (trimmed.length <= MAX_TRAJECTORY_DELTA_BYTES && (trimmed.startsWith("{") || trimmed.startsWith("["))) {
      try {
        normalized = JSON.parse(trimmed);
      } catch {
        normalized = content;
      }
    }
  }
  const output = { content: sanitizeTraceValue(normalized) };
  if (Object.keys(rest).length > 0) output.meta = sanitizeTraceValue(rest);
  return output;
}
function isBridgeLocalCall(name2) {
  const value = String(name2 || "").toLowerCase().replace(/^mcp__/, "");
  return value.startsWith("dsh_tools__") || value.startsWith("dsh_tools_") || value.startsWith("dsh_tools.") || value.startsWith("dsh_tools/");
}
function parseLocalTrajectoryDelta(text2) {
  const calls = [];
  const byId = /* @__PURE__ */ new Map();
  for (const line of String(text2).split(/\r?\n/)) {
    if (!line.trim()) continue;
    let record;
    try {
      record = JSON.parse(line);
    } catch {
      continue;
    }
    if (record?.role === "assistant" && Array.isArray(record.tool_calls)) {
      for (const item of record.tool_calls) {
        const id = typeof item?.id === "string" ? item.id.slice(0, 160) : "";
        const name2 = redactTraceText(typeof item?.function?.name === "string" ? item.function.name : "", 120);
        if (!id || !name2) continue;
        const call = { id, name: name2, input: parseArguments(item.function.arguments) };
        calls.push(call);
        byId.set(id, call);
      }
    } else if (record?.role === "tool" && typeof record.tool_call_id === "string") {
      const call = byId.get(record.tool_call_id);
      if (call) call.output = parseToolResult(record);
    }
  }
  return calls.filter((call) => !isBridgeLocalCall(call.name));
}
function readLocalTrajectoryTurn({
  root,
  startedAt,
  prompt,
  hasToolPolicy = false,
  baseline = /* @__PURE__ */ new Map(),
  now = Date.now()
} = {}) {
  if (!root || typeof prompt !== "string" || !prompt.trim()) return void 0;
  const needle = prompt.replace(/\r\n/g, "\n").trim();
  if (!needle) return void 0;
  const candidates = [];
  for (const item of trajectoryFiles(root)) {
    try {
      const stat2 = fs.statSync(item.assignment);
      if (stat2.size > MAX_ASSIGNMENT_BYTES || stat2.mtimeMs < startedAt - MATCH_CLOCK_SKEW_MS || stat2.mtimeMs > now + MATCH_CLOCK_SKEW_MS) continue;
      const assignment = fs.readFileSync(item.assignment, "utf8").replace(/\r\n/g, "\n");
      if (assignment.includes(TITLE_AUX_MARKER)) continue;
      if (hasToolPolicy && !assignment.includes(BRIDGE_POLICY_MARKER)) continue;
      if (!assignment.includes(needle)) continue;
      candidates.push(item);
    } catch {
    }
  }
  if (candidates.length !== 1) return void 0;
  const matched = candidates[0];
  try {
    const stat2 = fs.statSync(matched.trajectory);
    const previousSize = baseline.get(matched.trajectory) ?? 0;
    const start = previousSize <= stat2.size ? previousSize : 0;
    if (stat2.size > start + MAX_TRAJECTORY_DELTA_BYTES) return void 0;
    const buffer = fs.readFileSync(matched.trajectory);
    let delta = buffer.subarray(start).toString("utf8");
    if (delta && !delta.endsWith("\n")) delta = delta.slice(0, Math.max(0, delta.lastIndexOf("\n") + 1));
    const calls = parseLocalTrajectoryDelta(delta);
    if (calls.length === 0) return void 0;
    return { sessionId: matched.sessionId, calls, bytesRead: Buffer.byteLength(delta) };
  } catch {
    return void 0;
  }
}

// src/cli-trace.js
var MAX_REDACTED = 320;
var MAX_TRACE_TEXT = 48e3;
var MAX_TRACE_DEPTH = 8;
var MAX_TRACE_NODES = 1600;
var MAX_TRACE_KEYS = 240;
var SUMMARY_FIELDS = Object.freeze([
  "command",
  "cmd",
  "script",
  "shell",
  "path",
  "file_path",
  "filePath",
  "target_file",
  "pattern",
  "glob",
  "query",
  "url",
  "description",
  "agent",
  "subagent_type"
]);
var TOOL_FIELDS = Object.freeze([
  "sessionUpdate",
  "toolCallId",
  "title",
  "kind",
  "status",
  "rawInput",
  "rawOutput",
  "content",
  "locations",
  "error",
  "rawError"
]);
var SENSITIVE_KEY = /^(?:authorization|proxy-authorization|cookie|cookies|set-cookie|token|access[_-]?token|refresh[_-]?token|id[_-]?token|session[_-]?token|auth[_-]?token|password|passwd|secret|client[_-]?secret|api[_-]?key|apikey|credential|credentials|private[_-]?key|x[_-]?signature|signature)$/i;
function redactSensitiveText(value) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  let out = String(value);
  out = out.replace(/([?&](?:x-)?(?:signature|sig|token|access_token|api[_-]?key|authorization|auth|key|secret|expires)=)[^&#\s]+/gi, "$1[REDACTED]").replace(/\b(Bearer\s+)[A-Za-z0-9._~+/=-]{10,}/gi, "$1[REDACTED]").replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}\b/g, "[REDACTED]").replace(/\b(?:sk|rk|pk)-(?:proj-)?[A-Za-z0-9_-]{14,}\b/g, "[REDACTED]").replace(/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{18,}\b/g, "[REDACTED]").replace(/\bgithub_pat_[A-Za-z0-9_]{18,}\b/g, "[REDACTED]").replace(/(["']?(?:authorization|proxy-authorization|cookie|cookies|set-cookie|token|access[_-]?token|refresh[_-]?token|id[_-]?token|session[_-]?token|auth[_-]?token|password|passwd|secret|client[_-]?secret|api[_-]?key|apikey|credential|credentials|private[_-]?key|x[_-]?signature|signature)["']?\s*[:=]\s*)(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^\s,;}]+)/gi, "$1[REDACTED]").replace(/\b((?:[A-Z][A-Z0-9_]*)?(?:TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|APIKEY|ACCESS_KEY|AUTHORIZATION|CREDENTIALS?)\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s;&|]+)/gi, "$1[REDACTED]").replace(/((?:--?|\/)(?:password|passwd|pwd|token|secret|api[-_]?key|authorization|auth|access[-_]?token|credentials?)(?:=|\s+))(?:"[^"]*"|'[^']*'|[^\s;&|]+)/gi, "$1[REDACTED]");
  return out;
}
function clipTraceText(value, max = MAX_TRACE_TEXT) {
  const source = typeof value === "string" ? value : String(value ?? "");
  if (source.length <= max) return source;
  return `${source.slice(0, max)}
\u2026[\u5DF2\u622A\u65AD\uFF1A\u4FDD\u7559 ${max.toLocaleString("en-US")} / ${source.length.toLocaleString("en-US")} \u5B57\u7B26]`;
}
function redactTraceText(value, max = MAX_REDACTED) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  let out = redactSensitiveText(value);
  if (out.length > max * 8) out = `${out.slice(0, max * 8)}\u2026`;
  out = out.replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
  return out.length > max ? `${out.slice(0, Math.max(1, max - 1))}\u2026` : out;
}
function sanitizeTraceValue(value, limits = {}) {
  const maxText = limits.maxText ?? MAX_TRACE_TEXT;
  const maxNodes = limits.maxNodes ?? MAX_TRACE_NODES;
  const budget = { nodes: 0 };
  const walk = (input, depth) => {
    if (++budget.nodes > maxNodes) return "[trace limit: too many fields]";
    if (typeof input === "string") return clipTraceText(redactSensitiveText(input), maxText);
    if (input === null || typeof input === "boolean") return input;
    if (typeof input === "number") return Number.isFinite(input) ? input : `[non-finite number: ${String(input)}]`;
    if (typeof input === "bigint") return String(input);
    if (typeof input !== "object") return String(input);
    if (depth >= MAX_TRACE_DEPTH) return "[trace limit: max depth]";
    if (Array.isArray(input)) {
      const out2 = [];
      const count2 = Math.min(input.length, MAX_TRACE_KEYS);
      for (let i = 0; i < count2; i += 1) out2.push(walk(input[i], depth + 1));
      if (input.length > count2) out2.push(`[trace limit: ${input.length - count2} more items]`);
      return out2;
    }
    const out = {};
    const keys = Object.keys(input);
    const count = Math.min(keys.length, MAX_TRACE_KEYS);
    for (let i = 0; i < count; i += 1) {
      const key = keys[i];
      out[key] = SENSITIVE_KEY.test(key) ? "[REDACTED]" : walk(input[key], depth + 1);
    }
    if (keys.length > count) out["\u2026"] = `[trace limit: ${keys.length - count} more keys]`;
    return out;
  };
  return walk(value, 0);
}
function parseMaybeJson(value) {
  if (typeof value !== "string") return value;
  const raw = value.trim();
  if (!raw || raw.length > 64e3 || !/^[{["]/.test(raw)) return void 0;
  try {
    return JSON.parse(raw);
  } catch {
    return void 0;
  }
}
function summarizeToolInput(rawInput) {
  if (rawInput === void 0 || rawInput === null) return void 0;
  if (typeof rawInput === "string") {
    const parsed = parseMaybeJson(rawInput);
    if (parsed !== void 0) return summarizeToolInput(parsed);
    const value = redactTraceText(rawInput);
    return value || void 0;
  }
  if (typeof rawInput !== "object" || Array.isArray(rawInput)) return void 0;
  const parts = [];
  const seen = /* @__PURE__ */ new Set();
  for (const field of SUMMARY_FIELDS) {
    if (!Object.hasOwn(rawInput, field)) continue;
    const raw = rawInput[field];
    if (typeof raw !== "string" && typeof raw !== "number") continue;
    let value = redactTraceText(String(raw));
    if (!value) continue;
    if (field === "url") {
      try {
        const url = new URL(value);
        if (url.protocol === "https:" || url.protocol === "http:") value = `${url.origin}${url.pathname}`;
      } catch {
      }
    }
    if (!value || seen.has(value)) continue;
    seen.add(value);
    parts.push(value);
    if (parts.length >= 2) break;
  }
  return parts.length ? parts.join(" \xB7 ") : void 0;
}
function traceToolUpdate(update) {
  if (!update || update.sessionUpdate !== "tool_call" && update.sessionUpdate !== "tool_call_update") return void 0;
  if (typeof update.toolCallId !== "string" || !update.toolCallId.trim()) return void 0;
  const tool = { id: update.toolCallId.trim().slice(0, 140) };
  const title = redactTraceText(typeof update.title === "string" ? update.title : "", 160);
  if (title) tool.title = title;
  if (CLI_TOOL_KINDS.includes(update.kind)) tool.kind = update.kind;
  if (CLI_TOOL_STATUSES.includes(update.status)) tool.status = update.status;
  if (update.rawInput !== void 0) {
    tool.input = sanitizeTraceValue(update.rawInput);
    const summary = summarizeToolInput(update.rawInput);
    if (summary) tool.summary = summary;
  }
  if (update.rawOutput !== void 0) tool.output = sanitizeTraceValue(update.rawOutput);
  if (update.content !== void 0) tool.content = sanitizeTraceValue(update.content);
  if (update.locations !== void 0) tool.locations = sanitizeTraceValue(update.locations);
  if (update.error !== void 0) tool.error = sanitizeTraceValue(update.error);
  else if (update.rawError !== void 0) tool.error = sanitizeTraceValue(update.rawError);
  const extra = {};
  let hasExtra = false;
  for (const [key, value] of Object.entries(update)) {
    if (TOOL_FIELDS.includes(key) || value === void 0) continue;
    extra[key] = sanitizeTraceValue(value);
    hasExtra = true;
  }
  if (hasExtra) tool.extra = extra;
  return tool;
}
var NOOP_HANDLE = Object.freeze({ finish: async () => false });
async function defaultLoadAppender() {
  for (const specifier of ["@deepseek-ai/dsh-session-store", "@deepseek-ai/dsh-session"]) {
    try {
      const module = await import(specifier);
      if (typeof module?.appendPluginRecord === "function") return module.appendPluginRecord;
    } catch {
    }
  }
  return void 0;
}
var CliTrace = class {
  constructor({ ctx, logger = console, loadAppender = defaultLoadAppender, localTrajectoryRoot, localPollMs = 400 } = {}) {
    this.ctx = ctx;
    this.logger = logger;
    this.loadAppender = loadAppender;
    this.localRoot = localTrajectoryRoot === void 0 ? defaultLocalTrajectoryRoot() : localTrajectoryRoot;
    this.localPollMs = Number.isFinite(localPollMs) && localPollMs >= 20 ? localPollMs : 400;
    this.appendPluginRecord = void 0;
    this.loading = void 0;
    this.active = /* @__PURE__ */ new Map();
    this.warned = false;
  }
  warn(error) {
    if (this.warned) return;
    this.warned = true;
    this.logger?.warn?.(`[llm-doubao-work] CLI \u6D3B\u52A8\u65F6\u95F4\u7EBF\u6682\u4E0D\u53EF\u7528\uFF08\u4E0D\u5F71\u54CD\u6A21\u578B\u56DE\u590D\uFF09\uFF1A${String(error?.message || error)}`);
  }
  async ready() {
    if (typeof this.appendPluginRecord === "function") return true;
    if (!this.loading) this.loading = Promise.resolve().then(() => this.loadAppender()).then((fn) => {
      if (typeof fn !== "function") throw new Error("DSH \u4F1A\u8BDD\u5B58\u50A8\u672A\u516C\u5F00 appendPluginRecord");
      this.appendPluginRecord = fn;
      return fn;
    }).catch((error) => {
      this.warn(error);
      return void 0;
    });
    return Boolean(await this.loading);
  }
  liveSession(sessionId) {
    try {
      const sessions = this.ctx?.get?.("sessions") ?? this.ctx?.sessions;
      return sessions?.get?.(sessionId);
    } catch {
      return void 0;
    }
  }
  append(session, payload) {
    try {
      return this.appendPluginRecord(session, CLI_TRACE_RECORD, payload);
    } catch (error) {
      this.warn(error);
      return void 0;
    }
  }
  /** Open a full trace card for a main CLI turn. Failures are observation-only. */
  async begin(sessionId, { model, prompt, hasToolPolicy = false } = {}) {
    try {
      if (!sessionId) return NOOP_HANDLE;
      if (!await this.ready()) return NOOP_HANDLE;
      const session = this.liveSession(sessionId);
      if (!session) return NOOP_HANDLE;
      const traceId = randomUUID12();
      const at = Date.now();
      const modelName2 = redactTraceText(model || "", 90);
      const payload = {
        version: CLI_TRACE_VERSION,
        traceId,
        phase: "begin",
        at,
        ...modelName2 ? { model: modelName2 } : {}
      };
      const seq = this.append(session, payload);
      if (typeof seq !== "number") return NOOP_HANDLE;
      const key = String(sessionId);
      let localBaseline;
      try {
        localBaseline = this.localRoot ? snapshotLocalTrajectories(this.localRoot) : /* @__PURE__ */ new Map();
      } catch {
        localBaseline = /* @__PURE__ */ new Map();
      }
      const active2 = {
        traceId,
        session,
        key,
        startedAt: at,
        finished: false,
        state: foldCliTrace(void 0, payload, { seq, time: at }),
        thoughtBuffer: "",
        firstThoughtAt: void 0,
        lastThoughtAt: void 0,
        answerStartedAt: void 0,
        lastAnswerAt: void 0,
        answerChars: 0,
        localPrompt: typeof prompt === "string" ? prompt : "",
        hasToolPolicy: Boolean(hasToolPolicy),
        localBaseline,
        localApplied: /* @__PURE__ */ new Map(),
        localTimer: void 0,
        localSyncing: false
      };
      this.active.set(key, active2);
      this.startLocalSync(active2);
      return {
        update: (event) => this.onActivity(event),
        finish: async (details = {}) => this.finish(active2, details),
        syncLocal: () => this.syncLocalTrajectory(active2)
      };
    } catch (error) {
      this.warn(error);
      return NOOP_HANDLE;
    }
  }
  /** Append one folded state transition; identical or failed no-ops never break the turn. */
  record(active2, payload) {
    const outgoing = payload.phase === "tool" && payload.tool?.id && !Object.hasOwn(payload, "stepStart") ? { ...payload, stepStart: !(active2.state.tools ?? []).some((tool) => tool.id === payload.tool.id) } : payload;
    const next = foldCliTrace(active2.state, outgoing, { seq: active2.state?.seq, time: payload.at });
    if (next === active2.state) return false;
    const seq = this.append(active2.session, outgoing);
    if (typeof seq !== "number") return false;
    active2.state = next;
    return true;
  }
  flushThought(active2) {
    if (!active2.thoughtBuffer) return false;
    const raw = active2.thoughtBuffer;
    const at = active2.lastThoughtAt ?? Date.now();
    const startedAt = active2.firstThoughtAt ?? at;
    active2.thoughtBuffer = "";
    active2.firstThoughtAt = void 0;
    active2.lastThoughtAt = void 0;
    const text2 = clipTraceText(redactSensitiveText(raw), MAX_TRACE_TEXT);
    if (!text2) return false;
    return this.record(active2, {
      version: CLI_TRACE_VERSION,
      traceId: active2.traceId,
      phase: "thought",
      at,
      startedAt,
      text: text2
    });
  }
  handleThought(active2, update) {
    const piece = update?.content?.text;
    if (typeof piece !== "string" || piece === "") return false;
    const at = Date.now();
    if (!active2.thoughtBuffer) active2.firstThoughtAt = at;
    active2.lastThoughtAt = at;
    active2.thoughtBuffer += piece;
    if (active2.thoughtBuffer.length >= MAX_TRACE_TEXT * 2) return this.flushThought(active2);
    return false;
  }
  handleAnswer(active2, piece) {
    if (typeof piece !== "string" || piece === "") return false;
    const at = Date.now();
    let changed = this.flushThought(active2);
    if (active2.answerStartedAt === void 0) {
      active2.answerStartedAt = at;
      if (this.record(active2, { version: CLI_TRACE_VERSION, traceId: active2.traceId, phase: "answer", at })) changed = true;
    }
    active2.lastAnswerAt = at;
    active2.answerChars += piece.length;
    return changed;
  }
  handlePlan(active2, update) {
    const raw = update?.entries ?? update?.plan?.entries;
    if (!Array.isArray(raw)) return false;
    this.flushThought(active2);
    const at = Date.now();
    return this.record(active2, {
      version: CLI_TRACE_VERSION,
      traceId: active2.traceId,
      phase: "plan",
      at,
      entries: sanitizeTraceValue(raw)
    });
  }
  handleTool(active2, update, origin) {
    if (origin === "bridge") return false;
    const tool = traceToolUpdate(update);
    if (!tool) return false;
    this.flushThought(active2);
    const at = Date.now();
    return this.record(active2, { version: CLI_TRACE_VERSION, traceId: active2.traceId, phase: "tool", at, tool });
  }
  startLocalSync(active2) {
    if (!this.localRoot || !active2.localPrompt || active2.localTimer) return;
    active2.localTimer = setInterval(() => this.syncLocalTrajectory(active2), this.localPollMs);
    active2.localTimer.unref?.();
  }
  stopLocalSync(active2) {
    if (active2.localTimer) clearInterval(active2.localTimer);
    active2.localTimer = void 0;
  }
  /**
   * Live read-only enrichment from the official CLI's local trajectory.
   * Every poll re-reads only bytes appended after the baseline, and each local
   * call may update from "call emitted" to "result available". Pairing is
   * prefix-indexed ONLY while local native call count equals ACP native tool
   * count; any mismatch waits/skips rather than attaching evidence to a
   * different call. Already-persisted ACP observations are never rewritten.
   */
  syncLocalTrajectory(active2) {
    if (!active2 || active2.finished || active2.localSyncing || !this.localRoot || !active2.localPrompt) return false;
    try {
      active2.localSyncing = true;
      const nativeTools = Array.isArray(active2.state.tools) ? active2.state.tools : [];
      if (nativeTools.length === 0) return false;
      const local = readLocalTrajectoryTurn({
        root: this.localRoot,
        startedAt: active2.startedAt,
        prompt: active2.localPrompt,
        hasToolPolicy: active2.hasToolPolicy,
        baseline: active2.localBaseline,
        now: Date.now()
      });
      if (!local || local.calls.length !== nativeTools.length) return false;
      let changed = false;
      for (let i = 0; i < local.calls.length; i += 1) {
        const call = local.calls[i];
        const target = nativeTools[i];
        const detail = {
          name: call.name,
          callId: call.id,
          input: call.input,
          ...call.output === void 0 ? {} : { output: call.output }
        };
        const signature = JSON.stringify(detail);
        if (active2.localApplied.get(call.id) === signature) continue;
        if (this.record(active2, {
          version: CLI_TRACE_VERSION,
          traceId: active2.traceId,
          phase: "tool",
          at: Date.now(),
          tool: { id: target.id, local: sanitizeTraceValue(detail) }
        })) {
          active2.localApplied.set(call.id, signature);
          changed = true;
        }
      }
      return changed;
    } catch {
      return false;
    } finally {
      active2.localSyncing = false;
    }
  }
  /** Called synchronously from the per-turn observer wired through AcpManager. */
  onActivity(event) {
    try {
      if (!event) return false;
      const active2 = this.active.get(String(event.sessionKey ?? ""));
      if (!active2 || active2.finished) return false;
      const update = event.update;
      if (event.origin === "bridge") return false;
      switch (update?.sessionUpdate) {
        case "tool_call":
        case "tool_call_update":
          return this.handleTool(active2, update, event.origin);
        case "agent_thought_chunk":
          return this.handleThought(active2, update);
        case "agent_message_chunk":
          return this.handleAnswer(active2, update?.content?.text);
        case "plan":
          return this.handlePlan(active2, update);
        default:
          return false;
      }
    } catch (error) {
      this.warn(error);
      return false;
    }
  }
  finish(active2, details = {}) {
    try {
      if (!active2 || active2.finished) return false;
      this.stopLocalSync(active2);
      this.flushThought(active2);
      this.syncLocalTrajectory(active2);
      const finishAt = Date.now();
      for (const tool of active2.state.tools ?? []) {
        if (tool.status !== "in_progress" && tool.status !== "pending") continue;
        this.record(active2, {
          version: CLI_TRACE_VERSION,
          traceId: active2.traceId,
          phase: "tool",
          at: finishAt,
          tool: { id: tool.id, status: "cancelled" }
        });
      }
      active2.finished = true;
      if (this.active.get(active2.key) === active2) this.active.delete(active2.key);
      const at = Date.now();
      const status = ["failed", "cancelled"].includes(details.status) ? details.status : "completed";
      const payload = {
        version: CLI_TRACE_VERSION,
        traceId: active2.traceId,
        phase: "finish",
        at,
        status,
        durationMs: Math.max(0, at - active2.startedAt),
        answerChars: active2.answerChars,
        ...active2.lastAnswerAt === void 0 ? {} : { answerLastAt: active2.lastAnswerAt }
      };
      return this.record(active2, payload);
    } catch (error) {
      this.warn(error);
      return false;
    }
  }
  dispose() {
    for (const active2 of this.active.values()) {
      active2.finished = true;
      this.stopLocalSync(active2);
    }
    this.active.clear();
  }
};

// src/conversion.js
import { randomUUID as randomUUID13 } from "node:crypto";
function blocksOf2(content) {
  if (Array.isArray(content)) return content;
  if (typeof content === "string") return [{ type: "text", text: content }];
  return [];
}
function imageDataUrl(stored, fallbackRef) {
  const mediaType = stored?.ref?.mediaType || fallbackRef?.mediaType || "image/png";
  const base64 = Buffer.from(stored.data).toString("base64");
  return `data:${mediaType};base64,${base64}`;
}
async function convertMessages(messages, { attachments, signal } = {}) {
  const out = [];
  for (const message of messages ?? []) {
    if (!message || typeof message !== "object") continue;
    const role = String(message.role || "user");
    const blocks = blocksOf2(message.content);
    if (role === "assistant") {
      const text2 = blocks.filter((b) => b?.type === "text").map((b) => String(b.text ?? "")).join("");
      const toolCalls = blocks.filter((b) => b?.type === "tool-call").map((b) => ({
        id: String(b.id || `call_${randomUUID13().slice(0, 12)}`),
        type: "function",
        function: { name: String(b.name || ""), arguments: typeof b.arguments === "string" ? b.arguments : JSON.stringify(b.arguments ?? {}) }
      }));
      out.push({
        role: "assistant",
        content: text2,
        ...toolCalls.length ? { tool_calls: toolCalls } : {}
      });
      continue;
    }
    if (role === "system" || role === "developer") {
      const text2 = blocks.filter((b) => b?.type === "text").map((b) => String(b.text ?? "")).join("").trim();
      if (text2) out.push({ role: "system", content: text2 });
      continue;
    }
    const parts = [];
    for (const block of blocks) {
      if (!block || typeof block !== "object") continue;
      if (block.type === "text") {
        if (block.text) parts.push({ type: "text", text: String(block.text) });
      } else if (block.type === "image") {
        if (block.offloaded) {
          parts.push({ type: "text", text: `[\u56FE\u7247\u5DF2\u79FB\u51FA\u4E0A\u4E0B\u6587${block.attachment?.name ? `\uFF1A${block.attachment.name}` : ""}]` });
          continue;
        }
        if (!attachments || typeof attachments.readImage !== "function") {
          throw Object.assign(new Error("\u8BE5\u8BF7\u6C42\u9700\u8981\u8BFB\u53D6\u56FE\u7247\u9644\u4EF6\uFF0C\u4F46\u9644\u4EF6\u670D\u52A1\u4E0D\u53EF\u7528\u3002"), { code: "UNSUPPORTED_CONTENT" });
        }
        const stored = await attachments.readImage(block.attachment, signal);
        parts.push({ type: "image_url", image_url: { url: imageDataUrl(stored, block.attachment) } });
      } else if (block.type === "file") {
        const name2 = block.attachment?.name || "\u9644\u4EF6";
        parts.push({ type: "text", text: `[\u6587\u4EF6\u9644\u4EF6\uFF1A${name2}]` });
      }
    }
    const hasImages = parts.some((p) => p.type === "image_url");
    const content = hasImages ? parts : parts.filter((p) => p.type === "text").map((p) => p.text).join("");
    const entry = { role: role === "tool" ? "tool" : "user", content };
    if (role === "tool") {
      const toolCallId = message.toolCallId ?? message.tool_call_id ?? message.source?.callId;
      if (!toolCallId) throw Object.assign(new Error("\u5DE5\u5177\u7ED3\u679C\u6D88\u606F\u7F3A\u5C11 toolCallId\u3002"), { code: "INVALID_REQUEST" });
      entry.tool_call_id = String(toolCallId);
    }
    out.push(entry);
  }
  return out;
}
function convertTools(tools) {
  if (!Array.isArray(tools) || tools.length === 0) return void 0;
  return tools.map((tool) => ({
    type: "function",
    function: {
      name: String(tool.name),
      description: String(tool.description ?? ""),
      parameters: tool.parameters && typeof tool.parameters === "object" ? tool.parameters : { type: "object", properties: {} }
    }
  }));
}
function lastUserTextFromMessages(messages) {
  for (let index = (messages?.length ?? 0) - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (!message || message.role !== "user") continue;
    return blocksOf2(message.content).filter((block) => block?.type === "text").map((block) => String(block.text ?? "")).join("");
  }
  return "";
}
async function buildUpstreamBody(options, { attachments } = {}) {
  const messages = [];
  if (typeof options.system === "string" && options.system.trim()) {
    messages.push({ role: "system", content: options.system });
  }
  messages.push(...await convertMessages(options.messages, { attachments, signal: options.signal }));
  const body = {
    model: options.model,
    messages,
    stream: true
  };
  const tools = convertTools(options.tools);
  if (tools) tools.length && (body.tools = tools);
  if (typeof options.maxTokens === "number" && Number.isFinite(options.maxTokens) && options.maxTokens > 0) {
    body.max_tokens = Math.floor(options.maxTokens);
  }
  if (typeof options.temperature === "number" && Number.isFinite(options.temperature)) {
    body.temperature = options.temperature;
  }
  if (options.reasoningEffort) body.reasoning_effort = String(options.reasoningEffort);
  return body;
}
async function* parseSseEvents(body, signal) {
  if (!body) return;
  const decoder = new TextDecoder();
  let buffer = "";
  const flushOne = function* (line) {
    const trimmed = line.replace(/\r$/, "");
    if (!trimmed.startsWith("data:")) return;
    const data = trimmed.slice(5).trim();
    if (!data || data === "[DONE]") return;
    let payload;
    try {
      payload = JSON.parse(data);
    } catch {
      return;
    }
    yield payload;
  };
  try {
    for await (const chunk2 of body) {
      signal?.throwIfAborted();
      buffer += decoder.decode(chunk2, { stream: true });
      let newline = buffer.indexOf("\n");
      while (newline >= 0) {
        yield* flushOne(buffer.slice(0, newline));
        buffer = buffer.slice(newline + 1);
        newline = buffer.indexOf("\n");
      }
    }
    buffer += decoder.decode();
    if (buffer.trim()) yield* flushOne(buffer);
  } catch (error) {
    if (signal?.aborted) error = signal.reason ?? error;
    throw error;
  }
}
function mapUsage(usage) {
  if (!usage || typeof usage !== "object") return void 0;
  const prompt = Number(usage.prompt_tokens) || Number(usage.input_tokens) || 0;
  const completion = Number(usage.completion_tokens) || Number(usage.output_tokens) || 0;
  const cacheRead = Number(usage.prompt_tokens_details?.cached_tokens ?? usage.input_tokens_details?.cached_tokens) || 0;
  const cacheWrite = Number(usage.prompt_tokens_details?.cache_creation_tokens) || 0;
  const reasoning = Number(usage.completion_tokens_details?.reasoning_tokens) || 0;
  const total = Number(usage.total_tokens);
  return {
    inputTokens: Math.max(0, prompt - cacheRead - cacheWrite),
    outputTokens: completion,
    ...Number.isFinite(total) ? { totalTokens: total } : { totalTokens: prompt + completion },
    ...cacheRead ? { cacheReadTokens: cacheRead } : {},
    ...cacheWrite ? { cacheWriteTokens: cacheWrite } : {},
    ...reasoning ? { reasoningTokens: reasoning } : {}
  };
}
function upstreamErrorFromFrame(payload) {
  const source = payload?.error ?? payload;
  const message = String(source?.message || "\u8C46\u5305\u5DE5\u4F5C\u6D41\u5F0F\u8FD4\u56DE\u9519\u8BEF\u3002");
  const status = Number(source?.status) || void 0;
  const error = new Error(message);
  error.upstreamCode = String(source?.code || source?.type || "upstream_error");
  if (status) error.status = status;
  if (source?.resets_at) error.resetsAt = source.resets_at;
  return error;
}
async function* openAiEventsToChunks(events2, { provider, model } = {}) {
  let nextIndex = 0;
  let textBlock = null;
  let reasoningBlock = null;
  const toolBlocks = /* @__PURE__ */ new Map();
  let usage;
  let finishReason = null;
  let sawAnyOutput = false;
  const startBlock = (type) => {
    const block = type === "reasoning" ? { index: nextIndex++, type, text: "" } : { index: nextIndex++, type: "text", text: "" };
    return block;
  };
  try {
    for await (const payload of events2) {
      if (payload?.error) throw upstreamErrorFromFrame(payload);
      if (payload?.usage) usage = mapUsage(payload.usage);
      const choice = Array.isArray(payload?.choices) ? payload.choices[0] : void 0;
      if (!choice) continue;
      const delta = choice.delta ?? choice.message ?? {};
      if (typeof delta.reasoning_content === "string" && delta.reasoning_content.length > 0) {
        if (!reasoningBlock) {
          reasoningBlock = startBlock("reasoning");
          yield { type: "block-start", index: reasoningBlock.index, blockType: "reasoning" };
        }
        reasoningBlock.text += delta.reasoning_content;
        sawAnyOutput = true;
        yield { type: "reasoning-delta", index: reasoningBlock.index, text: delta.reasoning_content };
      }
      if (typeof delta.content === "string" && delta.content.length > 0) {
        if (!textBlock) {
          textBlock = startBlock("text");
          yield { type: "block-start", index: textBlock.index, blockType: "text" };
        }
        textBlock.text += delta.content;
        sawAnyOutput = true;
        yield { type: "text-delta", index: textBlock.index, text: delta.content };
      }
      if (Array.isArray(delta.tool_calls)) {
        for (const [position, call] of delta.tool_calls.entries()) {
          const key = call.index ?? call.id ?? position;
          let block = toolBlocks.get(key);
          if (!block) {
            block = {
              index: nextIndex++,
              id: String(call.id || `call_${randomUUID13().slice(0, 12)}`),
              name: String(call.function?.name || ""),
              arguments: ""
            };
            toolBlocks.set(key, block);
            sawAnyOutput = true;
            yield { type: "block-start", index: block.index, blockType: "tool-call" };
            yield {
              type: "tool-call-delta",
              index: block.index,
              id: block.id,
              ...block.name ? { name: block.name } : {},
              argumentsDelta: ""
            };
          } else if (!block.name && call.function?.name) {
            block.name = String(call.function.name);
            yield { type: "tool-call-delta", index: block.index, id: block.id, name: block.name, argumentsDelta: "" };
          }
          const argsDelta = call.function?.arguments;
          if (typeof argsDelta === "string" && argsDelta.length > 0) {
            block.arguments += argsDelta;
            yield { type: "tool-call-delta", index: block.index, id: block.id, argumentsDelta: argsDelta };
          }
        }
      }
      if (choice.finish_reason) finishReason = choice.finish_reason;
    }
  } catch (error) {
    if (error && typeof error === "object" && error.upstreamCode) error.isUpstreamFrame = true;
    throw error;
  }
  const endings = [];
  if (textBlock) endings.push({ index: textBlock.index, block: { type: "text", text: textBlock.text } });
  if (reasoningBlock) endings.push({ index: reasoningBlock.index, block: { type: "reasoning", text: reasoningBlock.text } });
  for (const block of toolBlocks.values()) {
    endings.push({
      index: block.index,
      block: { type: "tool-call", id: block.id, name: block.name, arguments: block.arguments }
    });
  }
  endings.sort((a, b) => a.index - b.index);
  for (const ending of endings) {
    yield { type: "block-end", index: ending.index, block: ending.block };
  }
  if (usage) yield { type: "usage", usage };
  if (!sawAnyOutput) {
    yield {
      type: "finish",
      reason: {
        kind: "error",
        failure: { code: "EMPTY_RESPONSE", message: `\u6A21\u578B ${model || ""} \u8FD4\u56DE\u4E86\u7A7A\u56DE\u590D\u3002`.trim() }
      }
    };
    return;
  }
  if (finishReason === "length") {
    yield { type: "finish", reason: { kind: "max-tokens" } };
  } else if (finishReason === "tool_calls" || toolBlocks.size > 0) {
    yield { type: "finish", reason: { kind: "tool-calls" } };
  } else {
    yield { type: "finish", reason: { kind: "stop" } };
  }
}

// src/image-embed.mjs
var LABELS = ["Image", "image", "\u56FE\u7247", "\u56FE\u50CF"];
var MARKERS = LABELS.map((label) => `[${label}](`);
var MAX_MARKER = Math.max(...MARKERS.map((marker) => marker.length));
var MAX_URL = 4096;
var IMAGE_PATH = /\.(?:png|jpe?g|gif|webp|avif|bmp)(?:$|~)/i;
function isEmbeddableImageUrl(raw) {
  if (typeof raw !== "string" || raw.length > MAX_URL || /[\s<>"']/.test(raw)) return false;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    if (url.username || url.password) return false;
    return IMAGE_PATH.test(url.pathname);
  } catch {
    return false;
  }
}
function createImageLinkEmbedder() {
  let pending = "";
  let emittedTail = "";
  const longestMarkerPrefix = (text2) => {
    let keep = 0;
    for (let n = Math.min(text2.length, MAX_MARKER - 1); n > 0; n -= 1) {
      const suffix = text2.slice(-n);
      if (MARKERS.some((marker) => marker.startsWith(suffix))) {
        keep = n;
        break;
      }
    }
    return keep;
  };
  const emit = (out, text2) => {
    if (!text2) return out;
    emittedTail = text2.slice(-2);
    return out + text2;
  };
  const push = (chunk2, final = false) => {
    pending += chunk2;
    let out = "";
    for (; ; ) {
      let at = -1;
      let marker = "";
      for (const candidate of MARKERS) {
        const index = pending.indexOf(candidate);
        if (index >= 0 && (at < 0 || index < at)) {
          at = index;
          marker = candidate;
        }
      }
      if (at < 0) {
        if (final) {
          out = emit(out, pending);
          pending = "";
        } else {
          const keep = longestMarkerPrefix(pending);
          out = emit(out, pending.slice(0, pending.length - keep));
          pending = pending.slice(pending.length - keep);
        }
        return out;
      }
      out = emit(out, pending.slice(0, at));
      pending = pending.slice(at);
      const before = out.length > 0 ? out.at(-1) : emittedTail.at(-1);
      if (before === "!" || before === "\\") {
        out = emit(out, marker);
        pending = pending.slice(marker.length);
        continue;
      }
      const urlStart = marker.length;
      let end = urlStart;
      let stop = false;
      while (end < pending.length) {
        const ch = pending[end];
        if (ch === ")") break;
        if (ch === "\n" || ch === "\r" || /\s/.test(ch) || end - urlStart > MAX_URL) {
          stop = true;
          break;
        }
        end += 1;
      }
      if (stop) {
        out = emit(out, marker);
        pending = pending.slice(marker.length);
        continue;
      }
      if (end >= pending.length) {
        if (final) {
          out = emit(out, pending);
          pending = "";
        }
        return out;
      }
      const url = pending.slice(urlStart, end);
      if (!isEmbeddableImageUrl(url)) {
        out = emit(out, marker);
        pending = pending.slice(marker.length);
        continue;
      }
      out = emit(out, `!${pending.slice(0, end + 1)}`);
      pending = pending.slice(end + 1);
    }
  };
  return {
    push,
    flush: () => push("", true)
  };
}
function rewriteChoice(choice, embedder) {
  const field = choice && Object.hasOwn(choice, "delta") ? "delta" : "message";
  const source = choice?.[field];
  const finish = Boolean(choice?.finish_reason);
  if (typeof source?.content === "string") {
    let content = embedder.push(source.content);
    if (finish) content += embedder.flush();
    if (content === source.content) return [choice, false];
    return [{ ...choice, [field]: { ...source, content } }, true];
  }
  if (finish) {
    const tail = embedder.flush();
    if (tail) return [{ ...choice, [field]: { ...source ?? {}, content: tail } }, true];
  }
  return [choice, false];
}
async function* normalizeCliImageEvents(events2) {
  const embedder = createImageLinkEmbedder();
  let sawFinish = false;
  for await (const payload of events2) {
    if (!payload || !Array.isArray(payload.choices)) {
      yield payload;
      continue;
    }
    let changed = false;
    const choices = payload.choices.map((choice) => {
      if (choice?.finish_reason) sawFinish = true;
      const [next, dirty] = rewriteChoice(choice, embedder);
      if (dirty) changed = true;
      return next;
    });
    yield changed ? { ...payload, choices } : payload;
  }
  if (!sawFinish) {
    const tail = embedder.flush();
    if (tail) {
      yield { id: "chatcmpl-acp-image-embed", object: "chat.completion.chunk", choices: [{ index: 0, delta: { content: tail }, finish_reason: null }] };
    }
  }
}

// src/adapter.js
var ROUTE = "doubao-work";
var DISPLAY_NAME = "\u8C46\u5305\u5DE5\u4F5C";
var EFFORT_LABELS = {
  none: "\u5173\u95ED",
  minimal: "\u6781\u4F4E",
  low: "\u4F4E",
  medium: "\u4E2D",
  high: "\u9AD8",
  xhigh: "\u8D85\u9AD8",
  max: "\u6700\u9AD8",
  auto: "\u81EA\u52A8"
};
function textOf(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.filter((block) => block?.type === "text").map((block) => String(block.text ?? "")).join("\n\n");
}
function nativeCliPrompt(options) {
  const messages = Array.isArray(options.messages) ? options.messages : [];
  let lastAssistant = -1;
  for (let i = messages.length - 1; i >= 0; i -= 1) if (messages[i]?.role === "assistant") {
    lastAssistant = i;
    break;
  }
  const fresh = messages.slice(lastAssistant + 1);
  const parts = [];
  for (const message of fresh) {
    if (Array.isArray(message?.content) && message.content.some((block) => block?.type === "image")) {
      throw Object.assign(new Error("\u672C\u673A CLI \u6A21\u578B\u53EA\u652F\u6301\u6587\u672C\u8F93\u5165\uFF1B\u9700\u8981\u56FE\u7247\u8F93\u5165\u8BF7\u9009\u62E9\u7F51\u9875\u6A21\u578B\u3002"), { code: "UNSUPPORTED_CONTENT" });
    }
    if (message?.role === "user") {
      const text2 = textOf(message.content);
      if (text2.trim()) parts.push(text2);
    } else if (message?.role === "assistant") {
      const text2 = textOf(message.content);
      if (text2.trim()) parts.push(`[\u4E4B\u524D\u7684\u52A9\u624B\u56DE\u590D]
${text2}`);
    }
  }
  if (!parts.length) parts.push(lastUserTextFromMessages(messages));
  return parts.join("\n\n");
}
function nativeCliSystem(options) {
  const parts = [];
  if (typeof options.system === "string" && options.system.trim()) parts.push(options.system.trim());
  for (const message of options.messages ?? []) {
    if (message?.role !== "system" && message?.role !== "developer") continue;
    const text2 = textOf(message.content).trim();
    if (text2) parts.push(text2);
  }
  return [...new Set(parts)].join("\n\n");
}
function rateBadge(model) {
  if (model.transport === "acp") return void 0;
  if (!model.rate) return void 0;
  const tone = model.rate === "\u514D\u8D39" || model.rate === "0.01x" ? "success" : "neutral";
  return { text: model.rate, tone };
}
function modelName(model) {
  return model.name || model.id;
}
function resolvedInfo(provider, model) {
  const efforts = (model.levels || []).map((id) => {
    const label = EFFORT_LABELS[id] || id;
    return {
      id,
      name: label,
      ...id === "auto" ? { description: "\u7531\u8C46\u5305\u81EA\u52A8\u9009\u62E9\u63A8\u7406\u6863\u4F4D" } : {}
    };
  });
  const defaultEffort = model.defaultEffort && (model.levels || []).includes(model.defaultEffort) ? model.defaultEffort : void 0;
  return {
    provider,
    id: model.id,
    name: modelName(model),
    inputModalities: model.transport === "acp" ? ["text"] : ["text", "image"],
    context: { contextWindow: model.contextWindow || 256e3 },
    ...model.maxTokens ? { defaultMaxTokens: Number(model.maxTokens) } : {},
    ...efforts.length ? { reasoning: { efforts, ...defaultEffort ? { defaultEffort } : {} } } : {}
  };
}
function mapErrorToFailure(error, LlmError2) {
  if (error instanceof LlmError2) return error.failure;
  const status = Number(error?.status) || void 0;
  const rawCode = String(error?.upstreamCode || error?.code || "").toLowerCase();
  const message = String(error?.message || error || "\u8C46\u5305\u5DE5\u4F5C\u8BF7\u6C42\u5931\u8D25\u3002");
  let code = "UNKNOWN";
  if (error?.name === "AbortError") code = "ABORTED";
  if (code === "UNKNOWN") {
    if (/sign_in|session_expired|credential_missing|expired|登录态|login_required|auth_unavailable|authentication required|未登录|还没登录|请先登录|doubao login/.test(rawCode + " " + message) || error?.signIn) {
      code = "ACCOUNT_SIGN_IN_REQUIRED";
    } else if (rawCode === "captcha_required" || rawCode === "quota_wall") {
      code = "CONTENT_REFUSED";
    } else if (status === 401) {
      code = "ACCOUNT_SIGN_IN_REQUIRED";
    } else if (status === 402) {
      code = "QUOTA";
    } else if (status === 403) {
      code = "AUTH";
    } else if (status === 404) {
      code = /model|模型/.test(rawCode + " " + message) ? "UNKNOWN_MODEL" : "INVALID_REQUEST";
    } else if (status === 400 || status === 422) {
      code = /reasoning_effort/.test(rawCode + " " + message) ? "UNSUPPORTED_REASONING_EFFORT" : "INVALID_REQUEST";
    } else if (status === 408) {
      code = "TIMEOUT";
    } else if (rawCode === "acp_idle_timeout" || /没有任何输出|空闲超时/.test(message)) {
      code = "TIMEOUT";
    } else if (rawCode === "acp_cli_missing") {
      code = "UNKNOWN";
    } else if (rawCode === "cli_native_tool_blocked") {
      code = "INVALID_REQUEST";
    } else if (status === 429) {
      code = /quota|额度|积分/.test(rawCode + " " + message) ? "QUOTA" : "RATE_LIMIT";
    } else if (status >= 500) {
      code = "SERVER";
    } else if (/fetch failed|econn|network|socket|terminated|und_err|timed? ?out/i.test(rawCode + " " + message)) {
      code = "TRANSPORT";
    } else if (rawCode === "unsupported_content" || rawCode === "unsupported_image") {
      code = "UNSUPPORTED_CONTENT";
    } else if (rawCode === "invalid_request" || rawCode === "prompt_too_long" || rawCode === "invalid_reasoning_effort") {
      code = "INVALID_REQUEST";
    }
  }
  return {
    code,
    message,
    ...status ? { status } : {}
  };
}
function retryAfterOf(response) {
  const raw = response?.headers?.get?.("retry-after");
  if (!raw) return void 0;
  const seconds = Number(raw);
  if (Number.isFinite(seconds) && seconds > 0) return Math.round(seconds * 1e3);
  const date = Date.parse(raw);
  if (Number.isFinite(date) && date > Date.now()) return date - Date.now();
  return void 0;
}
function createDoubaoAdapterClass({ LlmAdapter: LlmAdapter2, LlmError: LlmError2, chat: chat2, manager, getAttachments, resolveWorkDir, activity, policyFor, getTrace }) {
  if (typeof LlmAdapter2 !== "function") throw new Error("createDoubaoAdapterClass requires LlmAdapter");
  if (typeof LlmError2 !== "function") throw new Error("createDoubaoAdapterClass requires LlmError");
  if (typeof chat2 !== "function") throw new Error("createDoubaoAdapterClass requires chat()");
  return class DoubaoWorkAdapter extends LlmAdapter2 {
    providerInfo(provider) {
      if (provider !== ROUTE) throw new LlmError2(`Unknown Doubao Work route "${provider}"`, "UNKNOWN_MODEL");
      return { id: provider, name: DISPLAY_NAME };
    }
    async listModels(provider) {
      if (provider !== ROUTE) return [];
      const models = await manager.listVisibleModels();
      return models.map((model) => {
        const acp = model.transport === "acp";
        return {
          provider,
          id: model.id,
          name: modelName(model),
          description: acp ? "\u5DE5\u5177\u4E0E\u6743\u9650\u8DDF\u968F DSH \u4F1A\u8BDD" : model.rate ? `\u8C46\u5305\u5DE5\u4F5C \xB7 ${model.rate} \u500D\u7387` : "\u8C46\u5305\u5DE5\u4F5C",
          inputModalities: acp ? ["text"] : ["text", "image"],
          ...rateBadge(model) ? { badge: rateBadge(model) } : {}
        };
      });
    }
    async resolveModel(provider, modelId, signal) {
      if (provider !== ROUTE) throw new LlmError2(`Unknown Doubao Work route "${provider}"`, "UNKNOWN_MODEL");
      const model = await manager.findModel(modelId, signal);
      if (!model) {
        throw new LlmError2(`\u8C46\u5305\u5DE5\u4F5C\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u6A21\u578B "${modelId}"\uFF0C\u8BF7\u5237\u65B0\u6A21\u578B\u5217\u8868\u540E\u91CD\u8BD5\u3002`, "UNKNOWN_MODEL");
      }
      return resolvedInfo(provider, model);
    }
    async *stream(options) {
      let failure;
      let traceHandle = null;
      let traceStatus = "completed";
      const start = Date.now();
      const mark = (label) => activity?.record("stream", label, options.sessionId, `${options.model} \xB7 ${Date.now() - start} ms`);
      let usageAccount;
      try {
        if (options.provider !== ROUTE) {
          throw new LlmError2(`Unknown Doubao Work route "${options.provider}"`, "UNKNOWN_MODEL");
        }
        const webUid = manager.account?.uid;
        const model = await manager.findModel(options.model, options.signal);
        if (!model) {
          throw new LlmError2(`\u8C46\u5305\u5DE5\u4F5C\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u6A21\u578B "${options.model}"\uFF0C\u8BF7\u5237\u65B0\u6A21\u578B\u5217\u8868\u540E\u91CD\u8BD5\u3002`, "UNKNOWN_MODEL");
        }
        if (options.reasoningEffort && !(model.levels || []).includes(String(options.reasoningEffort))) {
          throw new LlmError2(
            `\u6A21\u578B "${model.name || model.id}" \u4E0D\u652F\u6301\u63A8\u7406\u6863\u4F4D "${options.reasoningEffort}"\uFF08\u53EF\u9009\uFF1A${(model.levels || []).join(" / ") || "\u65E0"}\uFF09\u3002`,
            "UNSUPPORTED_REASONING_EFFORT"
          );
        }
        let response;
        if (model.transport === "acp") {
          if (!manager.acp) throw new LlmError2("\u672C\u673A CLI \u5C1A\u672A\u521D\u59CB\u5316\u3002", "UNKNOWN");
          let prompt;
          try {
            prompt = nativeCliPrompt(options);
          } catch (error) {
            throw new LlmError2(error.message, error.code || "UNSUPPORTED_CONTENT");
          }
          if (!prompt.trim()) throw new LlmError2("\u672C\u673A CLI \u53EA\u652F\u6301\u6587\u672C\u8F93\u5165\uFF0C\u8BF7\u5728\u6700\u540E\u4E00\u6761\u6D88\u606F\u91CC\u8F93\u5165\u6587\u5B57\u3002", "UNSUPPORTED_CONTENT");
          const cwd = resolveWorkDir?.(options.sessionId);
          if (!cwd || !options.sessionId) throw new LlmError2("CLI \u9700\u8981\u7ED1\u5B9A\u672C\u673A DSH \u4F1A\u8BDD\u4E0E\u9879\u76EE\u76EE\u5F55\u3002", "INVALID_REQUEST");
          const policy = policyFor?.(options.sessionId, cwd);
          if (policy) activity?.record("policy", `DSH \xB7 ${policy.preset}`, options.sessionId, `${policy.mode} / ${policy.approval} \u2192 \u53CD\u5411 MCP \u5DE5\u5177\u6865`);
          const budget = options.maxTokens ?? model.maxTokens;
          const hint = Number.isSafeInteger(budget) && budget > 0 ? `\u672C\u8F6E\u8F93\u51FA\u9884\u7B97\u4E3A ${budget} tokens\uFF0C\u8BF7\u5728\u9884\u7B97\u5185\u5B8C\u6574\u56DE\u590D\u3002
` : "";
          const text3 = hint + prompt;
          usageAccount = manager.acp.cli?.identity || "cli";
          mark("\u542F\u52A8 CLI \u8BF7\u6C42");
          if ((options.purpose ?? "chat") === "chat") {
            try {
              traceHandle = await getTrace?.(options.sessionId, {
                model: model.name || model.id,
                // In-memory only: used to locate this turn's CLI-local trajectory.
                // Neither this prompt nor any trajectory path is appended to DSH.
                prompt,
                hasToolPolicy: Array.isArray(options.tools) && options.tools.length > 0
              }) ?? null;
            } catch {
              traceHandle = null;
            }
          }
          response = await manager.acp.chat({
            model: options.model,
            rawModelId: model.acpModelId,
            effort: options.reasoningEffort ?? model.defaultEffort,
            prompt: text3,
            tools: options.tools ?? [],
            system: nativeCliSystem(options),
            purpose: options.purpose,
            cwd,
            sessionKey: String(options.sessionId),
            signal: options.signal,
            onTraceActivity: traceHandle?.update
          });
        } else {
          usageAccount = `web:${manager.account?.uid}`;
          const session = await manager.getSession(options.signal);
          if (webUid && webUid !== manager.account?.uid) throw new LlmError2("\u7F51\u9875\u8D26\u53F7\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u53D1\u9001\u8BF7\u6C42\u3002", "INVALID_REQUEST");
          const attachments = typeof getAttachments === "function" ? getAttachments() : void 0;
          const body = await buildUpstreamBody({ ...options, maxTokens: options.maxTokens ?? model.maxTokens }, { attachments });
          response = await chat2(session, `${BASE}/v1/chat/completions`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
            signal: options.signal
          });
        }
        if (!response.ok) {
          let payload;
          try {
            payload = await response.json();
          } catch {
          }
          const info = payload?.error ?? payload ?? {};
          const failureInfo = mapErrorToFailure({
            status: response.status,
            upstreamCode: info.code || info.type,
            message: info.message || `\u8C46\u5305\u5DE5\u4F5C\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${response.status}\uFF09\u3002`
          }, LlmError2);
          const retryAfterMs = retryAfterOf(response);
          throw new LlmError2(failureInfo.message, failureInfo.code, {
            ...response.status ? { status: response.status } : {},
            ...retryAfterMs ? { providerRetryAfterMs: retryAfterMs } : {}
          });
        }
        const contentType = String(response.headers.get("content-type") || "").toLowerCase();
        if (!contentType.includes("text/event-stream")) {
          const payload = await response.json();
          const choice = payload?.choices?.[0];
          const synthetic = [{
            choices: [{
              index: 0,
              delta: choice?.message ?? {},
              finish_reason: choice?.finish_reason ?? "stop"
            }],
            ...payload?.usage ? { usage: payload.usage } : {}
          }];
          const events3 = (async function* () {
            yield* synthetic;
          })();
          const normalized2 = model.transport === "acp" ? normalizeCliImageEvents(events3) : events3;
          for await (const chunk2 of openAiEventsToChunks(normalized2, { provider: options.provider, model: options.model })) {
            yield chunk2;
          }
          return;
        }
        const stream = parseSseEvents(response.body, options.signal);
        let first = true, text2 = true, estimated = true;
        const events2 = (async function* () {
          for await (const event of stream) {
            if (event.usage?.estimated === false) estimated = false;
            if (first) {
              mark("\u6536\u5230\u9996\u4E2A\u589E\u91CF\u4E8B\u4EF6");
              first = false;
            }
            yield event;
          }
        })();
        const normalized = model.transport === "acp" ? normalizeCliImageEvents(events2) : events2;
        for await (const chunk2 of openAiEventsToChunks(normalized, { provider: options.provider, model: options.model })) {
          if (chunk2.type === "usage") activity?.count(usageAccount, model.id, chunk2.usage, estimated);
          if (text2 && chunk2.type === "text-delta") {
            mark("\u8F93\u51FA\u9996\u6BB5\u6B63\u6587");
            text2 = false;
          }
          if (chunk2.type === "finish") mark(`\u7ED3\u675F \xB7 ${chunk2.reason.kind}`);
          yield chunk2;
        }
      } catch (error) {
        traceStatus = options.signal?.aborted ? "cancelled" : "failed";
        mark(options.signal?.aborted ? "\u5DF2\u505C\u6B62" : "\u8BF7\u6C42\u5931\u8D25");
        if (options.signal?.aborted) {
          failure = { code: "ABORTED", message: "\u5DF2\u53D6\u6D88\u8BF7\u6C42\u3002" };
          yield { type: "finish", reason: { kind: "aborted", failure } };
          return;
        }
        const mapped = mapErrorToFailure(error, LlmError2);
        const llmError = error instanceof LlmError2 ? error : new LlmError2(mapped.message, mapped.code, mapped.status ? { status: mapped.status } : void 0);
        yield { type: "finish", reason: { kind: "error", failure: llmError.failure } };
      } finally {
        if (traceHandle) {
          const status = options.signal?.aborted ? "cancelled" : traceStatus;
          try {
            await traceHandle.finish({ status });
          } catch {
          }
        }
      }
    }
  };
}

// src/server.js
import { createHash as createHash8 } from "node:crypto";
var PREFIX = "/api/dsh-doubao-work";
var MAX_BODY_BYTES = 128 * 1024;
function sendJson2(res, status, payload) {
  if (res.writableEnded) return;
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    pragma: "no-cache",
    "x-content-type-options": "nosniff"
  });
  res.end(JSON.stringify(payload));
}
function httpError(status, message) {
  return Object.assign(new Error(message), { httpStatus: status });
}
async function readJsonBody(req) {
  const type = String(req.headers["content-type"] || "").split(";", 1)[0].trim().toLowerCase();
  if (type !== "application/json") throw httpError(415, "\u8BF7\u6C42\u5FC5\u987B\u4F7F\u7528 application/json\u3002");
  let size = 0;
  const chunks = [];
  for await (const chunk2 of req) {
    size += chunk2.length;
    if (size > MAX_BODY_BYTES) throw httpError(413, "\u8BF7\u6C42\u4F53\u8FC7\u5927\u3002");
    chunks.push(chunk2);
  }
  if (!size) return {};
  let parsed;
  try {
    parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw httpError(400, "\u8BF7\u6C42\u4F53\u4E0D\u662F\u5408\u6CD5\u7684 JSON\u3002");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw httpError(400, "\u8BF7\u6C42\u4F53\u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3002");
  }
  return parsed;
}
function publicMessage(error) {
  const message = String(error?.message || "\u8BF7\u6C42\u5931\u8D25\u3002").trim();
  return message.length > 600 ? `${message.slice(0, 600)}\u2026` : message;
}
function registerRoutes({ ctx, manager, cli, activity, route, logger = console }) {
  const connection = ctx.connection ?? ctx.get?.("connection");
  const snapshot = (qr = false) => {
    const state = {
      ...cli.status(),
      execution: "reverse-mcp",
      nativeToolPolicy: manager.settings?.nativeToolPolicy === "block" ? "block" : "allow",
      cliActivityDisplay: ["native", "cards", "panel", "off"].includes(manager.settings?.cliActivityDisplay) ? manager.settings.cliActivityDisplay : "native"
    };
    if (state.loggedIn && manager.account?.uid && cli.identity === createHash8("sha256").update(String(manager.account.uid)).digest("hex")) {
      state.matchingWebUid = manager.account.uid;
    }
    state.usage = state.loggedIn ? activity.summary(cli.identity || "cli") : [];
    state.webUsage = manager.account ? activity.summary(`web:${manager.account.uid}`) : [];
    if (!qr) delete state.qrDataUrl;
    return { ok: true, cli: state, diagnostics: { events: activity.events, pending: activity.pending() } };
  };
  const handler = async (req, res, peer) => {
    try {
      let admittedPeer = peer;
      if (!admittedPeer) {
        const admission = connection?.admit?.(req);
        if (!admission || "rejection" in admission) {
          sendJson2(res, admission?.rejection ?? 401, { ok: false, error: "\u672A\u8BA4\u8BC1\u8BF7\u6C42\u3002" });
          return;
        }
        admittedPeer = admission.peer;
      }
      if (admittedPeer?.principal?.kind !== "owner" || admittedPeer.signal?.aborted) {
        sendJson2(res, 403, { ok: false, error: "\u53EA\u5141\u8BB8\u5F53\u524D DSH \u8D26\u6237\u8BBF\u95EE\u3002" });
        return;
      }
      const url = new URL(req.url || "/", "http://dsh.internal");
      let sub = url.pathname.startsWith(PREFIX) ? url.pathname.slice(PREFIX.length) : url.pathname;
      if (!sub.startsWith("/")) sub = `/${sub}`;
      if (sub.length > 1 && sub.endsWith("/")) sub = sub.slice(0, -1);
      const method = String(req.method || "GET").toUpperCase();
      if (method === "GET") {
        if (sub === "/cli/pending") return sendJson2(res, 200, { ok: true, pending: activity.pending() });
        if (sub === "/cli") {
          await manager.ensureReady();
          return sendJson2(res, 200, snapshot(true));
        }
        if (sub === "/status") {
          sendJson2(res, 200, await manager.getStatus());
          return;
        }
        if (sub === "/quota") {
          sendJson2(res, 200, await manager.readQuota());
          return;
        }
        if (sub === "/models") {
          sendJson2(res, 200, await manager.getPublicModels({ force: url.searchParams.get("refresh") === "1" }));
          return;
        }
        sendJson2(res, 404, { ok: false, error: "\u672A\u77E5\u63A5\u53E3\u3002" });
        return;
      }
      if (method !== "POST") {
        res.setHeader("allow", "GET, POST");
        sendJson2(res, 405, { ok: false, error: "\u4E0D\u652F\u6301\u7684\u8BF7\u6C42\u65B9\u6CD5\u3002" });
        return;
      }
      const body = await readJsonBody(req);
      switch (sub) {
        case "/models/access": {
          const result = await manager.setAccess(body.channel, body.enabled, body.uid);
          if (result.ok && body.channel === "cli") {
            if (body.enabled) await cli.refresh();
            else {
              activity.reset();
              await cli.cancelLogin();
            }
          }
          return sendJson2(res, result.ok ? 200 : 400, result);
        }
        case "/models/batch": {
          if (!Array.isArray(body.ids) || !body.ids.every((id) => typeof id === "string") || typeof body.enabled !== "boolean") throw httpError(400, "\u6A21\u578B\u9009\u62E9\u65E0\u6548\u3002");
          return sendJson2(res, 200, await manager.setModelVisibility(body.ids, !body.enabled));
        }
        case "/accounts/switch":
        case "/accounts/remove": {
          const result = sub === "/accounts/switch" ? await manager.switchAccount(body.uid) : await manager.removeSavedAccount(body.uid);
          return sendJson2(res, result?.ok === false ? 400 : 200, result ?? { ok: true });
        }
        case "/cli/login":
          await cli.startLogin();
          return sendJson2(res, 200, snapshot(true));
        case "/cli/cancel":
          await cli.cancelLogin();
          return sendJson2(res, 200, snapshot());
        case "/cli/logout":
          await cli.logout();
          return sendJson2(res, 200, snapshot());
        case "/cli/refresh":
          await cli.refresh({ verify: true });
          await manager.getModels({ force: true });
          return sendJson2(res, 200, snapshot());
        case "/cli/mode":
          throw httpError(410, "\u5DE5\u5177\u7531\u53CD\u5411 MCP \u5DE5\u5177\u6865\u7EDF\u4E00\u6267\u884C\uFF0C\u4E0D\u518D\u4F7F\u7528\u65E7\u5DE5\u5177\u6A21\u5F0F\u3002");
        case "/cli/native-tools": {
          if (body.policy !== "allow" && body.policy !== "block") throw httpError(400, "\u65E0\u6548\u7684\u539F\u751F\u5DE5\u5177\u517C\u5BB9\u7B56\u7565\u3002");
          await manager._mutate(async () => {
            const previous = manager.settings.nativeToolPolicy;
            manager.settings.nativeToolPolicy = body.policy;
            try {
              await manager.saveSettings();
            } catch (error) {
              manager.settings.nativeToolPolicy = previous;
              throw error;
            }
          });
          return sendJson2(res, 200, snapshot());
        }
        case "/cli/activity-display": {
          if (!["native", "cards", "panel", "off"].includes(body.mode)) throw httpError(400, "\u65E0\u6548\u7684 CLI \u6D3B\u52A8\u663E\u793A\u65B9\u5F0F\u3002");
          await manager._mutate(async () => {
            const previous = manager.settings.cliActivityDisplay;
            manager.settings.cliActivityDisplay = body.mode;
            try {
              await manager.saveSettings();
            } catch (error) {
              manager.settings.cliActivityDisplay = previous;
              throw error;
            }
          });
          return sendJson2(res, 200, snapshot());
        }
        case "/cli/permission":
          if (!activity.decide(body.id, body.allow)) throw httpError(409, "\u8BE5\u5BA1\u6279\u4E0D\u5B58\u5728\u6216\u5DF2\u7ED3\u675F\u3002");
          return sendJson2(res, 200, { ok: true, pending: activity.pending() });
        case "/login/browser":
          sendJson2(res, 200, await manager.startBrowserLogin());
          return;
        case "/login/cancel":
          sendJson2(res, 200, await manager.cancelLogin());
          return;
        case "/login/cookie": {
          if (typeof body.cookie !== "string") {
            sendJson2(res, 400, { ok: false, error: "\u7F3A\u5C11 cookie \u5B57\u7B26\u4E32\u3002" });
            return;
          }
          sendJson2(res, 200, await manager.loginWithCookie(body.cookie));
          return;
        }
        case "/import/browser":
          sendJson2(res, 200, await manager.importFromBrowser());
          return;
        case "/import/desktop": {
          if (body.userDataDir !== void 0 && typeof body.userDataDir !== "string") {
            sendJson2(res, 400, { ok: false, error: "userDataDir \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u3002" });
            return;
          }
          if (body.profile !== void 0 && typeof body.profile !== "string") {
            sendJson2(res, 400, { ok: false, error: "profile \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u3002" });
            return;
          }
          sendJson2(res, 200, await manager.importFromDesktop({
            userDataDir: body.userDataDir || "",
            profile: body.profile || "auto"
          }));
          return;
        }
        case "/logout":
          sendJson2(res, 200, await manager.logout());
          return;
        case "/models/visibility": {
          if (typeof body.id !== "string" || typeof body.hidden !== "boolean") {
            sendJson2(res, 400, { ok: false, error: "\u9700\u8981\u5B57\u7B26\u4E32 id \u4E0E\u5E03\u5C14\u503C hidden\u3002" });
            return;
          }
          sendJson2(res, 200, await manager.setModelVisibility(body.id, body.hidden));
          return;
        }
        case "/models/limits": {
          if (typeof body.id !== "string" || !body.id) {
            sendJson2(res, 400, { ok: false, error: "\u7F3A\u5C11\u6A21\u578B id\u3002" });
            return;
          }
          const patch = {};
          for (const field of ["contextWindow", "maxTokens"]) {
            if (!Object.prototype.hasOwnProperty.call(body, field)) continue;
            const value = body[field];
            if (value !== null && value !== void 0 && (typeof value !== "number" || !Number.isFinite(value))) {
              sendJson2(res, 400, { ok: false, error: `${field} \u5FC5\u987B\u662F\u6570\u5B57\u6216 null\u3002` });
              return;
            }
            patch[field] = value;
          }
          if (Object.keys(patch).length === 0) {
            sendJson2(res, 400, { ok: false, error: "\u9700\u8981 contextWindow \u6216 maxTokens\u3002" });
            return;
          }
          sendJson2(res, 200, await manager.setModelLimits(body.id, patch));
          return;
        }
        default:
          sendJson2(res, 404, { ok: false, error: "\u672A\u77E5\u63A5\u53E3\u3002" });
      }
    } catch (error) {
      const status = Number(error?.httpStatus) || 500;
      if (status >= 500) {
        logger.warn?.(`[${route}] request failed: ${publicMessage(error)}`);
      }
      sendJson2(res, status, { ok: false, error: status >= 500 ? `\u64CD\u4F5C\u5931\u8D25\uFF1A${publicMessage(error)}` : publicMessage(error) });
    }
  };
  return ctx.webServer.register({
    kind: "prefix",
    path: PREFIX,
    handler
  });
}

// src/index.js
var name = "llm-doubao-work";
var inject = ["llm"];
function createAttributionFetcher() {
  const attribution = attributionHeaders();
  return (input, init = {}) => {
    const headers = new Headers(init?.headers ?? void 0);
    for (const [key, value] of Object.entries(attribution)) {
      if (key.toLowerCase() === "user-agent" && headers.get("user-agent")) {
        headers.set("user-agent", `${headers.get("user-agent")} ${value}`);
      } else {
        headers.set(key, value);
      }
    }
    return fetch(input, { ...init, headers });
  };
}
function apply(ctx) {
  const logger = ctx.logger ?? console;
  const fetcher = createAttributionFetcher();
  setUpstreamFetch(fetcher);
  let manager;
  const notifyModels = () => {
    try {
      ctx.emit("llm/models-updated", ROUTE);
    } catch (error) {
      logger.warn?.(`[${ROUTE}] models-updated listener failed: ${String(error?.message || error)}`);
    }
  };
  const activity = new Activity();
  const trace = new CliTrace({ ctx, logger });
  const bridge = new ToolBridge({ ctx, logger });
  ctx.on("system-prompt/assemble", (assembly, context, next) => bridge.onAssemble(assembly, context, next));
  const cli = new DoubaoCli({ onAuthChanged: () => {
    if (!manager || manager.disposed) return;
    activity.reset();
    manager.invalidateCli();
    manager.getModels({ force: true }).catch(() => {
    });
  } });
  const acp = new AcpManager({
    logger,
    cli,
    bridge,
    nativeToolPolicy: () => manager?.settings?.nativeToolPolicy === "block" ? "block" : "allow",
    onPermission: (request) => cliDecision(ctx, activity, request),
    onActivity: (event) => activity.tool(event)
  });
  manager = new AccountManager({
    fetcher,
    logger,
    acp,
    onModelsChanged: notifyModels,
    onAuthChanged: () => {
      notifyModels();
    }
  });
  let catalogTimer = null;
  const refreshCli = () => manager.channelEnabled("cli") ? cli.refresh() : Promise.resolve();
  manager.ensureReady().then(refreshCli).then(() => {
    if (manager.disposed) return;
    if (manager.hasAccount() || manager.acp?.installed()) manager.getModels({ force: true }).catch(() => {
    });
    catalogTimer = setInterval(() => {
      if (manager.disposed || !manager.hasAccount() && !manager.acp?.installed()) return;
      refreshCli().then(() => manager.disposed ? void 0 : manager.getModels({ force: true })).catch((error) => {
        logger.warn?.(`[${ROUTE}] periodic model catalog refresh failed: ${String(error?.message || error)}`);
      });
    }, 5 * 6e4);
    catalogTimer.unref?.();
  }).catch((error) => {
    logger.warn?.(`[${ROUTE}] account manager initialization failed: ${String(error?.message || error)}`);
  });
  ctx.effect(() => () => {
    if (catalogTimer) {
      clearInterval(catalogTimer);
      catalogTimer = null;
    }
    cli.dispose();
    activity.reset();
    trace.dispose();
    manager.dispose();
    void bridge.stop();
  }, `${ROUTE}: account manager`);
  const resolveWorkDir = (sessionId) => {
    try {
      const agents = ctx.get("agents");
      const workingDirectory = ctx.get("workingDirectory");
      if (!sessionId) return void 0;
      const agent = agents?.get?.(sessionId);
      const session = agent?.session;
      if (!session || session.id !== sessionId || workingDirectory?.host?.(session)) return void 0;
      return workingDirectory?.get?.(session);
    } catch {
      return void 0;
    }
  };
  const Adapter = createDoubaoAdapterClass({
    LlmAdapter,
    LlmError,
    chat,
    manager,
    activity,
    policyFor: (id, cwd) => sessionPolicy(ctx, id, cwd),
    getAttachments: () => ctx.get("attachments"),
    resolveWorkDir,
    getTrace: (sessionId, meta) => trace.begin(sessionId, meta)
  });
  const adapter = new Adapter();
  const registration = ctx.llm.registerAdapter([ROUTE], adapter);
  ctx.effect(() => () => {
    registration();
  }, `${ROUTE}: provider registration`);
  ctx.inject(["webServer", "connection"], (child) => {
    child.effect(
      () => registerRoutes({ ctx: child, manager, cli, activity, route: ROUTE, logger }),
      `${ROUTE}: settings API`
    );
  });
}
export {
  ROUTE,
  apply,
  inject,
  name
};
