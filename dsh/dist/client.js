window.__ModuleLoader__.load({id:"dsh-doubao-work",factory:(require)=>{var module={exports:{}};var exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  DoubaoWorkSection: () => DoubaoWorkSection,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react = __toESM(require("react"), 1);

// src/client.css
var client_default = `/* Doubao Work settings surface. All colors derive from DSH theme tokens. */
.dbw-root {
  --dbw-accent: #2f6bff;
  --dbw-accent-strong: #2458dc;
  --dbw-accent-soft: color-mix(in srgb, var(--dbw-accent) 11%, transparent);
  --dbw-text: var(--dsw-alias-label-primary, #1b1c1e);
  --dbw-text-2: var(--dsw-alias-label-secondary, #5f636b);
  --dbw-text-3: var(--dsw-alias-state-idle-primary, #8a8f98);
  --dbw-border: var(--dsw-alias-border-l1, rgba(120, 125, 140, 0.2));
  --dbw-border-2: var(--dsw-alias-border-l2, rgba(120, 125, 140, 0.34));
  --dbw-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --dbw-surface-2: var(--dsw-alias-bg-layer-2, #f4f5f8);
  --dbw-base: var(--dsw-alias-bg-base, #fafbfc);
  --dbw-ok: var(--dsw-alias-state-success-primary, #17935a);
  --dbw-err: var(--dsw-alias-state-error-primary, #d83a35);
  --dbw-warn: var(--dsw-alias-state-warn-primary, #b26a00);
  --dbw-radius: 14px;
  --dbw-shadow: 0 1px 2px rgba(15, 23, 42, 0.035), 0 8px 24px -18px rgba(15, 23, 42, 0.25);
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  padding: 6px 2px 36px;
  box-sizing: border-box;
  color: var(--dbw-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.62;
  -webkit-font-smoothing: antialiased;
}
.dbw-root *, .dbw-root *::before, .dbw-root *::after { box-sizing: border-box; }
.dbw-root h2, .dbw-root h3, .dbw-root h4, .dbw-root p, .dbw-root ul, .dbw-root ol { margin: 0; }
.dbw-root button, .dbw-root input, .dbw-root textarea { font-family: inherit; }
.dbw-root button:focus-visible, .dbw-root input:focus-visible, .dbw-root textarea:focus-visible {
  outline: 2px solid var(--dbw-accent);
  outline-offset: 2px;
}

.dbw-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin:14px 0; }
.dbw-stats > div { background:var(--dbw-surface-2); border-radius:10px; padding:12px 15px; min-width:0; }
.dbw-stats span { font-size:12px; color:var(--dbw-text-2); }
.dbw-stats strong { display:block; font-size:21px; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
.dbw-saved { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:12px 0 2px; margin-top:12px; border-top:1px solid var(--dbw-border); overflow-wrap:anywhere; }
.dbw-usage summary { cursor:pointer; font-weight:550; margin-top:12px; }
.dbw-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 2px 2px 18px;
}
.dbw-header--embedded {
  align-items: center;
  padding: 0 2px 14px;
  justify-content: flex-end;
}
.dbw-brand { display: flex; align-items: flex-start; gap: 14px; min-width: 0; }
.dbw-logo {
  flex: none;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--dbw-accent) 5%, var(--dbw-surface));
  border: 1px solid var(--dbw-border);
  box-shadow: var(--dbw-shadow);
}
.dbw-brand-mark { display: block; flex: none; object-fit: contain; }
.dbw-brand-text { min-width: 0; }
.dbw-brand-text h2 { font-size: 21px; line-height: 1.3; font-weight: 650; letter-spacing: -0.01em; }
.dbw-brand-text p { margin-top: 4px; color: var(--dbw-text-2); font-size: 13px; line-height: 1.55; max-width: 590px; }

.dbw-status-chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 28px;
  padding: 0 11px;
  border: 1px solid var(--dbw-border);
  border-radius: 999px;
  background: var(--dbw-surface);
  color: var(--dbw-text-2);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}
.dbw-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dbw-text-3);
}
.dbw-status-chip[data-state="ok"] { color: var(--dbw-ok); border-color: color-mix(in srgb, var(--dbw-ok) 28%, var(--dbw-border)); background: color-mix(in srgb, var(--dbw-ok) 7%, var(--dbw-surface)); }
.dbw-status-chip[data-state="ok"] .dbw-status-dot { background: var(--dbw-ok); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-ok) 16%, transparent); }
.dbw-status-chip[data-state="wait"] { color: var(--dbw-accent); border-color: color-mix(in srgb, var(--dbw-accent) 30%, var(--dbw-border)); background: var(--dbw-accent-soft); }
.dbw-status-chip[data-state="wait"] .dbw-status-dot { background: var(--dbw-accent); animation: dbw-pulse-dot 1.35s ease-in-out infinite; }

.dbw-tabs {
  display: flex;
  align-items: center;
  gap: 26px;
  border-bottom: 1px solid var(--dbw-border);
  margin-bottom: 18px;
  padding: 0 2px;
}
.dbw-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 1px;
  border: 0;
  background: transparent;
  color: var(--dbw-text-2);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: color 140ms ease;
}
.dbw-tab:hover { color: var(--dbw-text); }
.dbw-tab[aria-selected="true"] { color: var(--dbw-text); font-weight: 600; }
.dbw-tab[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: var(--dbw-accent);
}
.dbw-tab-count {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 6px;
  background: var(--dbw-surface-2);
  color: var(--dbw-text-2);
  font-size: 10.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.dbw-tab[aria-selected="true"] .dbw-tab-count { color: var(--dbw-accent); background: var(--dbw-accent-soft); }

.dbw-notices { display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px; }
.dbw-notices:empty { display: none; }
.dbw-alert {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border: 1px solid var(--dbw-border);
  border-radius: 11px;
  background: var(--dbw-surface);
  font-size: 12.5px;
  line-height: 1.55;
}
.dbw-alert > svg { flex: none; margin-top: 2px; }
.dbw-alert > div { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.dbw-alert strong { display: block; font-weight: 600; margin-bottom: 1px; }
.dbw-alert--error {
  color: var(--dbw-text);
  border-color: color-mix(in srgb, var(--dbw-err) 28%, var(--dbw-border));
  background: color-mix(in srgb, var(--dbw-err) 6%, var(--dbw-surface));
}
.dbw-alert--error > svg { color: var(--dbw-err); }
.dbw-alert--success {
  border-color: color-mix(in srgb, var(--dbw-ok) 26%, var(--dbw-border));
  background: color-mix(in srgb, var(--dbw-ok) 6%, var(--dbw-surface));
}
.dbw-alert--success > svg { color: var(--dbw-ok); }
.dbw-alert--compact { margin: 0 0 12px; padding: 8px 10px; }
.dbw-alert--compact p { margin: 0; }
.dbw-icon-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: -2px -4px -2px 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dbw-text-2);
  cursor: pointer;
}
.dbw-icon-btn:hover { background: color-mix(in srgb, var(--dbw-text) 8%, transparent); color: var(--dbw-text); }

.dbw-card {
  background: var(--dbw-surface);
  border: 1px solid var(--dbw-border);
  border-radius: var(--dbw-radius);
  box-shadow: var(--dbw-shadow);
  padding: 18px 20px;
  margin-bottom: 14px;
}
.dbw-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}
.dbw-card-head h3 { font-size: 15px; line-height: 1.4; font-weight: 620; letter-spacing: -0.005em; }
.dbw-card-sub { margin-top: 3px; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.55; max-width: 560px; }
.dbw-card-actions { flex: none; display: flex; align-items: center; gap: 8px; }
.dbw-updated { color: var(--dbw-text-2); opacity: 0.82; font-size: 11.5px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.dbw-card-foot-note { margin-top: 12px !important; padding-top: 10px; border-top: 1px dashed var(--dbw-border); color: var(--dbw-text-2); opacity: 0.84; font-size: 11.5px; line-height: 1.55; }

.dbw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 34px;
  padding: 0 13px;
  border: 1px solid var(--dbw-border-2);
  border-radius: 9px;
  background: var(--dbw-surface);
  color: var(--dbw-text);
  font-size: 12.8px;
  font-weight: 520;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 100ms ease, box-shadow 140ms ease;
}
.dbw-btn:hover:not(:disabled) { background: var(--dbw-surface-2); border-color: color-mix(in srgb, var(--dbw-text) 24%, var(--dbw-border)); }
.dbw-btn:active:not(:disabled) { transform: translateY(0.5px); }
.dbw-btn:disabled { opacity: 0.55; cursor: default; }
.dbw-btn--primary {
  color: #ffffff;
  background: var(--dbw-accent);
  border-color: transparent;
  box-shadow: 0 2px 6px -2px color-mix(in srgb, var(--dbw-accent) 55%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
.dbw-btn--primary:hover:not(:disabled) { background: var(--dbw-accent-strong); border-color: transparent; }
.dbw-btn--ghost { border-color: transparent; background: transparent; color: var(--dbw-text-2); }
.dbw-btn--ghost:hover:not(:disabled) { color: var(--dbw-text); background: color-mix(in srgb, var(--dbw-text) 6%, transparent); border-color: transparent; }
.dbw-btn--danger { color: var(--dbw-err); border-color: color-mix(in srgb, var(--dbw-err) 35%, var(--dbw-border)); background: color-mix(in srgb, var(--dbw-err) 5%, var(--dbw-surface)); }
.dbw-btn--danger:hover:not(:disabled) { background: color-mix(in srgb, var(--dbw-err) 12%, var(--dbw-surface)); border-color: color-mix(in srgb, var(--dbw-err) 50%, var(--dbw-border)); }
.dbw-btn--small { min-height: 30px; padding: 0 10px; border-radius: 8px; font-size: 12px; gap: 5px; }
.dbw-btn--lg { min-height: 42px; padding: 0 17px; border-radius: 10px; font-size: 13.5px; gap: 8px; }
.dbw-link-btn {
  flex: none;
  align-self: center;
  padding: 2px 4px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dbw-accent);
  font-size: 12.5px;
  font-weight: 550;
  cursor: pointer;
  white-space: nowrap;
}
.dbw-link-btn:hover:not(:disabled) { text-decoration: underline; text-underline-offset: 3px; }
.dbw-link-btn:disabled { opacity: 0.5; cursor: default; }

.dbw-eyebrow {
  display: inline-block;
  color: var(--dbw-accent);
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.095em;
  text-transform: uppercase;
}
.dbw-chip {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 7px;
  border: 1px solid var(--dbw-border);
  border-radius: 6px;
  color: var(--dbw-text-2);
  background: transparent;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.dbw-chip--muted { color: var(--dbw-text-3); background: var(--dbw-surface-2); border-color: transparent; }
.dbw-chip--accent { color: var(--dbw-accent); background: var(--dbw-accent-soft); border-color: transparent; }
.dbw-rate {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 7px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dbw-accent) 9%, transparent);
  color: var(--dbw-accent);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.dbw-rate[data-hot="true"] { background: color-mix(in srgb, var(--dbw-ok) 11%, transparent); color: var(--dbw-ok); }
.dbw-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 21px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 10.5px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
}
.dbw-badge--success { background: color-mix(in srgb, var(--dbw-ok) 11%, transparent); color: var(--dbw-ok); }
.dbw-badge--muted { background: var(--dbw-surface-2); color: var(--dbw-text-2); }
.dbw-badge--warn { background: color-mix(in srgb, var(--dbw-warn) 12%, transparent); color: var(--dbw-warn); }
.dbw-badge--danger { background: color-mix(in srgb, var(--dbw-err) 10%, transparent); color: var(--dbw-err); }
.dbw-badge-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }

/* Hero / onboarding */
.dbw-hero {
  position: relative;
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 20px;
  align-items: center;
  padding: 22px 22px;
  border: 1px solid var(--dbw-border);
  border-radius: 18px;
  background:
    radial-gradient(460px 230px at 0% 0%, color-mix(in srgb, var(--dbw-accent) 8%, transparent), transparent 72%),
    var(--dbw-surface);
  box-shadow: var(--dbw-shadow);
  margin-bottom: 14px;
  overflow: hidden;
}
.dbw-hero-art {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.dbw-qr-wrap {
  position: relative;
  width: 180px;
  height: 180px;
  display: grid;
  place-items: center;
}
.dbw-qr-box {
  position: relative;
  width: 158px;
  height: 158px;
  padding: 9px;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 14px 30px -14px rgba(15, 23, 42, 0.35), 0 2px 6px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.06);
  overflow: hidden;
}
.dbw-qr-svg { display: block; width: 100%; height: 100%; }
.dbw-qr-center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: #ffffff;
  box-shadow: 0 0 0 5px #ffffff;
}
.dbw-qr-center .dbw-brand-mark { width: 32px; height: 32px; }
.dbw-qr-scanline {
  position: absolute;
  left: 9px;
  right: 9px;
  top: 12px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, rgba(47, 107, 255, 0.85) 18%, rgba(47, 107, 255, 0.85) 82%, transparent);
  box-shadow: 0 0 8px rgba(47, 107, 255, 0.45);
  animation: dbw-scan 3.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
  pointer-events: none;
}
.dbw-qr-corner {
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid var(--dbw-accent);
  opacity: 0.75;
}
.dbw-qr-corner--tl { left: 2px; top: 2px; border-right: 0; border-bottom: 0; border-radius: 8px 0 0 0; }
.dbw-qr-corner--tr { right: 2px; top: 2px; border-left: 0; border-bottom: 0; border-radius: 0 8px 0 0; }
.dbw-qr-corner--bl { left: 2px; bottom: 2px; border-right: 0; border-top: 0; border-radius: 0 0 0 8px; }
.dbw-qr-corner--br { right: 2px; bottom: 2px; border-left: 0; border-top: 0; border-radius: 0 0 8px 0; }
.dbw-qr-caption { color: var(--dbw-text-2); opacity: 0.82; font-size: 11px; line-height: 1.45; text-align: center; }
.dbw-hero-copy { min-width: 0; }
.dbw-hero-copy h3 { margin-top: 6px; font-size: 19px; line-height: 1.4; font-weight: 650; letter-spacing: -0.018em; }
.dbw-hero-desc { margin-top: 8px; color: var(--dbw-text-2); font-size: 13px; line-height: 1.68; max-width: 510px; }
.dbw-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 16px; }
.dbw-hero-trust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 15px;
  margin-top: 16px;
  padding-top: 13px;
  border-top: 1px solid var(--dbw-border);
  color: var(--dbw-text-2);
  font-size: 11.5px;
}
.dbw-hero-trust span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.dbw-hero-trust svg { color: var(--dbw-text-3); }

.dbw-cookie-form {
  margin-top: 14px;
  padding: 12px;
  border: 1px solid var(--dbw-border);
  border-radius: 11px;
  background: color-mix(in srgb, var(--dbw-base) 55%, var(--dbw-surface));
}
.dbw-cookie-label { display: block; margin-bottom: 6px; color: var(--dbw-text); font-size: 12.5px; font-weight: 550; }
.dbw-textarea {
  display: block;
  width: 100%;
  min-height: 76px;
  padding: 9px 10px;
  border: 1px solid var(--dbw-border-2);
  border-radius: 8px;
  background: var(--dbw-surface);
  color: var(--dbw-text);
  font-size: 12px;
  line-height: 1.55;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  resize: vertical;
}
.dbw-textarea::placeholder { color: var(--dbw-text-3); }
.dbw-hint { margin-top: 6px !important; color: var(--dbw-text-2); opacity: 0.84; font-size: 11.5px; line-height: 1.55; }
.dbw-inline-error { margin-top: 7px !important; color: var(--dbw-err); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.dbw-form-actions { display: flex; align-items: center; gap: 6px; margin-top: 10px; }

.dbw-steps {
  list-style: none;
  padding: 2px 4px 4px !important;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin: 16px 0 14px !important;
}
.dbw-steps li { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
.dbw-step-number {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 27px;
  height: 27px;
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 26%, var(--dbw-border));
  border-radius: 8px;
  background: var(--dbw-accent-soft);
  color: var(--dbw-accent);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
}
.dbw-steps strong { display: block; font-size: 12.5px; font-weight: 580; line-height: 1.45; }
.dbw-steps p { margin-top: 2px; color: var(--dbw-text-2); opacity: 0.86; font-size: 11.5px; line-height: 1.55; }

.dbw-other {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  margin-bottom: 12px;
}
.dbw-other-copy { min-width: 0; }
.dbw-other h4 { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; }
.dbw-other h4 svg { color: var(--dbw-text-2); }
.dbw-other p { margin-top: 2px; color: var(--dbw-text-2); font-size: 12px; line-height: 1.55; }
.dbw-other-actions { flex: none; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 7px; }
.dbw-security-line {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 12px !important;
  color: var(--dbw-text-3);
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}

/* Waiting state */
.dbw-waiting {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 28px 28px;
  min-height: 228px;
  background:
    radial-gradient(360px 220px at 8% 40%, color-mix(in srgb, var(--dbw-accent) 10%, transparent), transparent 72%),
    var(--dbw-surface);
}
.dbw-waiting-visual {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
}
.dbw-waiting-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 38%, transparent);
  transform: translate(-50%, -50%);
  animation: dbw-ripple 2.8s ease-out infinite;
}
.dbw-waiting-ring--one { width: 100px; height: 100px; }
.dbw-waiting-ring--two { width: 100px; height: 100px; animation-delay: 1.2s; }
.dbw-waiting-core {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 24%, var(--dbw-border));
  border-radius: 20px;
  background: var(--dbw-surface);
  color: var(--dbw-accent);
  box-shadow: 0 12px 24px -14px color-mix(in srgb, var(--dbw-accent) 55%, transparent);
}
.dbw-waiting-copy { min-width: 0; }
.dbw-waiting-copy h3 { margin-top: 5px; font-size: 19px; line-height: 1.4; font-weight: 650; letter-spacing: -0.01em; }
.dbw-waiting-copy > p { margin-top: 7px; color: var(--dbw-text-2); font-size: 13px; line-height: 1.65; max-width: 500px; }
.dbw-waiting-steps { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 6px; margin: 13px 0 0 !important; }
.dbw-waiting-steps li { display: flex; align-items: center; gap: 8px; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.5; }
.dbw-waiting-steps li span {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: var(--dbw-surface-2);
  color: var(--dbw-text-2);
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.dbw-waiting-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 18px; }
.dbw-waiting-hint { color: var(--dbw-text-3); font-size: 11.5px; }

/* Account card */
.dbw-account-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 15px 18px;
}
.dbw-account-main { display: flex; align-items: center; gap: 12px; min-width: 0; }
.dbw-account-text { min-width: 0; }
.dbw-account-name-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dbw-account-name { font-size: 15px; font-weight: 620; line-height: 1.35; overflow-wrap: anywhere; }
.dbw-account-meta { margin-top: 2px; color: var(--dbw-text-3); font-size: 11.5px; line-height: 1.5; overflow-wrap: anywhere; }
.dbw-account-actions { flex: none; display: flex; align-items: center; gap: 5px; }
.dbw-confirm { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; }
.dbw-confirm > span { color: var(--dbw-warn); font-size: 11.5px; margin-right: 2px; }

/* Quota */
.dbw-quota-list { display: flex; flex-direction: column; }
.dbw-quota-row { padding: 13px 0; border-top: 1px solid var(--dbw-border); }
.dbw-quota-row:first-child { border-top: 0; padding-top: 2px; }
.dbw-quota-row:last-child { padding-bottom: 0; }
.dbw-quota-row-head { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; }
.dbw-quota-name { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; min-width: 0; font-size: 13px; font-weight: 560; line-height: 1.5; }
.dbw-quota-display { flex: none; color: var(--dbw-text); font-size: 12.5px; font-weight: 560; line-height: 1.5; text-align: right; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.dbw-progress {
  position: relative;
  height: 6px;
  margin-top: 9px;
  border-radius: 99px;
  background: var(--dbw-surface-2);
  overflow: hidden;
}
.dbw-progress-fill {
  display: block;
  height: 100%;
  min-width: 2px;
  border-radius: inherit;
  background: linear-gradient(90deg, #3b78ff, #5b8cff);
  transition: width 420ms cubic-bezier(0.22, 0.61, 0.36, 1);
}
.dbw-progress-fill[data-high="true"] { background: linear-gradient(90deg, #f0a020, #f4b740); }
.dbw-quota-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
  margin-top: 6px;
  color: var(--dbw-text-2);
  opacity: 0.86;
  font-size: 11.5px;
  line-height: 1.5;
}
.dbw-quota-reset { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.dbw-quota-row--checkin {
  padding: 11px 12px;
  border: 1px solid var(--dbw-border);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dbw-base) 48%, var(--dbw-surface));
  margin-top: 10px;
}
.dbw-quota-row--checkin + .dbw-quota-row { margin-top: 2px; }
.dbw-quota-row--checkin .dbw-quota-name { gap: 6px; color: var(--dbw-text-2); font-weight: 550; }
.dbw-quota-row--checkin .dbw-quota-name svg { color: var(--dbw-warn); }
.dbw-checkin-pill {
  flex: none;
  display: inline-flex;
  align-items: center;
  min-height: 22px;
  padding: 1px 8px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dbw-accent) 9%, transparent);
  color: var(--dbw-accent);
  font-size: 11px;
  font-weight: 550;
  line-height: 1.4;
  text-align: right;
}
.dbw-quota-note { margin-top: 5px !important; color: var(--dbw-text-3); font-size: 11.5px; line-height: 1.5; }

/* Quick models */
.dbw-quick-models { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; }
.dbw-quick-model {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  padding: 10px 11px;
  border: 1px solid var(--dbw-border);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface));
}
.dbw-quick-model > div { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dbw-quick-model strong { font-size: 12.5px; font-weight: 570; line-height: 1.45; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dbw-quick-model > div span { color: var(--dbw-text-3); font-size: 10.5px; line-height: 1.45; white-space: nowrap; }
.dbw-quick-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 11px; color: var(--dbw-text-3); font-size: 11.5px; }

/* Models tab */
.dbw-banner {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 20%, var(--dbw-border));
  border-radius: 11px;
  background: color-mix(in srgb, var(--dbw-accent) 5%, var(--dbw-surface));
  color: var(--dbw-text-2);
  font-size: 12.5px;
  line-height: 1.55;
  margin-bottom: 12px;
}
.dbw-banner > svg { flex: none; margin-top: 2px; color: var(--dbw-accent); }
.dbw-banner > div { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; }
.dbw-title-with-meta { display: flex; align-items: center; gap: 8px; }
.dbw-models-card { padding-bottom: 0; overflow: hidden; }
.dbw-models-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 2px 0 12px;
}
.dbw-search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 7px;
  width: min(300px, 100%);
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--dbw-border-2);
  border-radius: 9px;
  background: var(--dbw-surface);
  color: var(--dbw-text-3);
  transition: border-color 140ms ease, box-shadow 140ms ease;
}
.dbw-search:focus-within { border-color: var(--dbw-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-accent) 12%, transparent); }
.dbw-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dbw-text);
  font-size: 12.5px;
  line-height: 1.4;
}
.dbw-search input::placeholder { color: var(--dbw-text-3); }
.dbw-search input::-webkit-search-cancel-button { display: none; }
.dbw-search-clear {
  flex: none;
  display: grid;
  place-items: center;
  width: 19px;
  height: 19px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--dbw-surface-2);
  color: var(--dbw-text-2);
  cursor: pointer;
}
.dbw-models-summary { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 12px; color: var(--dbw-text-2); font-size: 11.5px; }
.dbw-models-summary strong { color: var(--dbw-text); font-weight: 620; font-variant-numeric: tabular-nums; }
.dbw-card.dbw-channels { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr)); gap:16px 32px; margin-bottom:14px; }
.dbw-channels > div, .dbw-batch, .dbw-pick { display:flex; align-items:center; gap:12px; }
.dbw-channels > div { justify-content:space-between; }
.dbw-channels small { display:block; color:var(--dbw-text-2); font-size:12px; margin-top:3px; }
.dbw-batch { flex-wrap:wrap; margin:0 0 16px; gap:8px; color:var(--dbw-text-2); font-size:12px; }
.dbw-batch label { display:flex; gap:6px; align-items:center; cursor:pointer; margin-left:6px; }
.dbw-batch span { margin-right:auto; font-variant-numeric:tabular-nums; }
.dbw-batch button[aria-pressed=true] { color:var(--dbw-accent); border-color:currentColor; }
.dbw-batch input, .dbw-pick > input { accent-color:var(--dbw-accent); margin:0; width:15px; height:15px; cursor:pointer; flex:none; }
.dbw-pick { padding-left:18px; gap:0; }
.dbw-pick .dbw-model-row { flex:1; min-width:0; padding-left:12px; }
.dbw-model-list { margin: 0 -20px; border-top: 1px solid var(--dbw-border); }
.dbw-model-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 12px 20px;
  border-bottom: 1px solid var(--dbw-border);
  transition: background 140ms ease, opacity 140ms ease;
}
.dbw-model-row:hover { background: color-mix(in srgb, var(--dbw-text) 2.4%, transparent); }
.dbw-model-row[data-hidden="true"] { opacity: 0.56; }
.dbw-model-info { min-width: 0; }
.dbw-model-name-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }
.dbw-model-name { color: var(--dbw-text); font-size: 13.5px; font-weight: 580; line-height: 1.45; overflow-wrap: anywhere; }
.dbw-model-default { color: var(--dbw-text-3); font-size: 10.5px; line-height: 1.4; white-space: nowrap; }
.dbw-model-id { margin-top: 1px; color: var(--dbw-text-3); font-size: 11px; line-height: 1.45; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow-wrap: anywhere; }
.dbw-model-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 9px; margin-top: 5px; }
.dbw-meta-item { color: var(--dbw-text-2); font-size: 11px; line-height: 1.4; white-space: nowrap; }
.dbw-level-list { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.dbw-level-list .dbw-chip { height: 19px; padding: 0 5px; font-size: 10px; border-radius: 5px; }
.dbw-model-toggle { flex: none; display: flex; align-items: center; gap: 8px; }
.dbw-toggle-label { color: var(--dbw-text-3); font-size: 11px; min-width: 34px; text-align: right; }
.dbw-switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 21px;
  padding: 0;
  border: 0;
  border-radius: 99px;
  background: color-mix(in srgb, var(--dbw-text-3) 42%, var(--dbw-surface-2));
  cursor: pointer;
  transition: background 160ms ease;
}
.dbw-switch[aria-checked="true"] { background: var(--dbw-accent); }
.dbw-switch:disabled { opacity: 0.5; cursor: default; }
.dbw-switch-knob {
  position: absolute;
  left: 2px;
  top: 2px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.28);
  transition: transform 170ms cubic-bezier(0.22, 0.61, 0.36, 1);
}
.dbw-switch[aria-checked="true"] .dbw-switch-knob { transform: translateX(15px); }
.dbw-models-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  margin: 0 -20px;
  padding: 10px 20px;
  border-top: 1px solid var(--dbw-border);
  background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface));
  color: var(--dbw-text-3);
  font-size: 11.5px;
  line-height: 1.5;
}
.dbw-models-footer > span { display: inline-flex; align-items: center; gap: 5px; }
.dbw-models-footer > span svg { color: var(--dbw-accent); }
.dbw-models-card > .dbw-alert { margin: 0 0 12px; }
.dbw-limit-btn {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 26%, var(--dbw-border));
  border-radius: 6px;
  background: transparent;
  color: var(--dbw-accent);
  font-size: 10.5px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;
}
.dbw-limit-btn:hover { background: var(--dbw-accent-soft); border-color: color-mix(in srgb, var(--dbw-accent) 44%, var(--dbw-border)); }
.dbw-limit-btn[aria-expanded="true"] { background: var(--dbw-accent-soft); border-color: color-mix(in srgb, var(--dbw-accent) 44%, var(--dbw-border)); }

.dbw-limits-editor {
  padding: 14px 20px 16px;
  border-bottom: 1px solid var(--dbw-border);
  background: color-mix(in srgb, var(--dbw-accent) 4%, var(--dbw-base));
  box-shadow: inset 3px 0 0 color-mix(in srgb, var(--dbw-accent) 55%, transparent);
}
.dbw-limits-head { display: flex; flex-direction: column; gap: 2px; margin-bottom: 12px; }
.dbw-limits-head strong { font-size: 12.5px; font-weight: 600; line-height: 1.45; }
.dbw-limits-head span { color: var(--dbw-text-2); font-size: 11.5px; line-height: 1.55; }
.dbw-limits-presets { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.dbw-limits-presets .dbw-limit-label { flex-basis: 100%; }
.dbw-limits-presets .dbw-btn { font-variant-numeric: tabular-nums; }
.dbw-limits-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.dbw-limit-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dbw-limit-label { color: var(--dbw-text); font-size: 11.5px; font-weight: 550; line-height: 1.45; }
.dbw-input-affix {
  display: flex;
  align-items: center;
  border: 1px solid var(--dbw-border-2);
  border-radius: 8px;
  background: var(--dbw-surface);
  overflow: hidden;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}
.dbw-input-affix:focus-within { border-color: var(--dbw-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-accent) 12%, transparent); }
.dbw-input-affix input {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 9px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dbw-text);
  font-size: 12.5px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.dbw-input-affix input:disabled { opacity: 0.6; }
.dbw-input-affix em { flex: none; padding-right: 9px; color: var(--dbw-text-2); opacity: 0.86; font-style: normal; font-size: 10.5px; white-space: nowrap; }
.dbw-limit-field small { color: var(--dbw-text-2); opacity: 0.84; font-size: 10.5px; line-height: 1.5; }
.dbw-limits-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 12px; }
.dbw-reset-link { margin-left: auto; }

.dbw-models-locked {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 32px 26px 26px;
  margin-bottom: 0;
  background:
    radial-gradient(420px 220px at 50% 0%, color-mix(in srgb, var(--dbw-accent) 7%, transparent), transparent 72%),
    var(--dbw-surface);
}
.dbw-models-locked-art {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  margin-bottom: 14px;
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 22%, var(--dbw-border));
  border-radius: 19px;
  background: var(--dbw-accent-soft);
}
.dbw-models-locked-art .dbw-brand-mark { width: 42px; height: 42px; }
.dbw-models-locked h3 { font-size: 17px; font-weight: 650; line-height: 1.4; letter-spacing: -0.012em; }
.dbw-models-locked > p { max-width: 470px; margin-top: 8px !important; color: var(--dbw-text-2); font-size: 12.8px; line-height: 1.68; }
.dbw-models-locked .dbw-hero-actions { justify-content: center; margin-top: 16px; }
.dbw-models-locked-hint { color: var(--dbw-text-2); font-size: 11.5px; line-height: 1.55; }
.dbw-models-locked > p.dbw-models-locked-note {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: none;
  margin-top: 17px !important;
  padding-top: 12px;
  border-top: 1px solid var(--dbw-border);
  color: var(--dbw-text-2);
  opacity: 0.84;
  font-size: 11px;
  line-height: 1.5;
}

/* Empty, error, skeleton */
.dbw-empty {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 16px 2px 6px;
  color: var(--dbw-text-2);
}
.dbw-empty > svg { flex: none; margin-top: 2px; color: var(--dbw-text-3); }
.dbw-empty strong { display: block; color: var(--dbw-text); font-size: 13px; font-weight: 580; line-height: 1.5; }
.dbw-empty p { margin-top: 2px !important; font-size: 12px; line-height: 1.6; max-width: 560px; }
.dbw-empty .dbw-link-btn { align-self: auto; padding-left: 0; margin-top: 4px; }
.dbw-empty--compact { padding: 4px 0 2px; }
.dbw-fatal { display: flex; align-items: center; gap: 12px; }
.dbw-fatal > svg { flex: none; color: var(--dbw-err); }
.dbw-fatal > div { flex: 1; min-width: 0; }
.dbw-fatal h3 { font-size: 14px; font-weight: 600; }
.dbw-fatal p { margin-top: 3px !important; color: var(--dbw-text-2); font-size: 12.5px; overflow-wrap: anywhere; }
.dbw-skeleton-list { display: flex; flex-direction: column; gap: 12px; padding: 6px 0; }
.dbw-skeleton-row { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.dbw-skeleton-row > div { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.dbw-skeleton {
  display: block;
  border-radius: 7px;
  background: linear-gradient(90deg, var(--dbw-surface-2) 20%, color-mix(in srgb, var(--dbw-text) 7%, var(--dbw-surface-2)) 40%, var(--dbw-surface-2) 60%);
  background-size: 240% 100%;
  animation: dbw-shimmer 1.7s linear infinite;
}
.dbw-skeleton--line { width: 44%; height: 13px; }
.dbw-skeleton--sub { width: 28%; height: 10px; }
.dbw-skeleton--short { width: 82px; height: 12px; }
.dbw-skeleton--switch { width: 36px; height: 21px; border-radius: 99px; }
.dbw-skeleton--qr { width: 164px; height: 164px; border-radius: 16px; margin: 14px auto; }
.dbw-skeleton--eyebrow { width: 120px; height: 10px; margin-bottom: 12px; }
.dbw-skeleton--title { width: 76%; height: 22px; margin-bottom: 12px; }
.dbw-skeleton--text { width: 96%; height: 13px; margin-bottom: 8px; }
.dbw-skeleton--text-short { width: 62%; }
.dbw-skeleton-buttons { display: flex; gap: 8px; margin-top: 18px; }
.dbw-skeleton--button { width: 138px; height: 40px; border-radius: 10px; }
.dbw-skeleton--button-short { width: 112px; height: 40px; border-radius: 10px; }
.dbw-hero--loading { grid-template-columns: 220px minmax(0, 1fr); }

/* About */
.dbw-about-card { padding: 22px 22px 16px; }
.dbw-about-intro { display: flex; align-items: flex-start; gap: 13px; padding-bottom: 18px; border-bottom: 1px solid var(--dbw-border); }
.dbw-about-intro > div { min-width: 0; }
.dbw-about-intro h3 { font-size: 15px; font-weight: 620; line-height: 1.45; }
.dbw-about-intro p { margin-top: 4px !important; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.65; max-width: 650px; }
.dbw-about-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 26px; padding: 18px 0 4px; }
.dbw-about-heading { display: flex; align-items: center; gap: 6px; margin-bottom: 11px !important; color: var(--dbw-text); font-size: 12.5px; font-weight: 620; line-height: 1.4; }
.dbw-about-heading svg { color: var(--dbw-text-2); }
.dbw-feature-list { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 12px; }
.dbw-feature-list li { display: flex; align-items: flex-start; gap: 9px; }
.dbw-feature-check {
  flex: none;
  display: grid;
  place-items: center;
  width: 19px;
  height: 19px;
  margin-top: 1px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dbw-ok) 12%, transparent);
  color: var(--dbw-ok);
}
.dbw-feature-list strong { display: block; font-size: 12.5px; font-weight: 580; line-height: 1.45; }
.dbw-feature-list p { margin-top: 2px !important; color: var(--dbw-text-2); font-size: 12px; line-height: 1.6; }
.dbw-privacy-list { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 9px; }
.dbw-privacy-list li { position: relative; padding-left: 13px; color: var(--dbw-text-2); font-size: 12px; line-height: 1.62; }
.dbw-privacy-list li::before { content: ""; position: absolute; left: 1px; top: 7px; width: 4px; height: 4px; border-radius: 50%; background: var(--dbw-accent); opacity: 0.75; }
.dbw-about-tips { margin-top: 16px; padding-top: 15px; border-top: 1px solid var(--dbw-border); }
.dbw-about-tips ul { padding-left: 17px !important; display: flex; flex-direction: column; gap: 5px; color: var(--dbw-text-2); font-size: 12px; line-height: 1.62; }
.dbw-about-tips li::marker { color: var(--dbw-text-3); }
.dbw-about-project { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 16px -22px 0; padding: 12px 22px; border-top: 1px solid var(--dbw-border); background: color-mix(in srgb, var(--dbw-base) 45%, var(--dbw-surface)); }
.dbw-about-project > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.dbw-about-project strong { font-size: 12px; font-weight: 580; }
.dbw-about-project span { color: var(--dbw-text-3); font-size: 11px; line-height: 1.45; overflow-wrap: anywhere; }
.dbw-version-line { text-align: center; color: var(--dbw-text-3); font-size: 11px; line-height: 1.55; margin-top: 10px !important; }
.dbw-version-line code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px; padding: 1px 4px; border-radius: 4px; background: var(--dbw-surface-2); }

.dbw-summary { display: flex; align-items: center; gap: 8px; padding: 2px 0; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.55; }
.dbw-summary .dbw-brand-mark { border-radius: 6px; }
.dbw-spin { animation: dbw-spin 900ms linear infinite; }

/* Local ACP / Doubao CLI */
.dbw-acp-card { padding: 15px 18px; }
.dbw-acp-head { display: flex; align-items: flex-start; gap: 11px; }
.dbw-acp-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--dbw-border);
  border-radius: 10px;
  background: var(--dbw-surface-2);
  color: var(--dbw-text-2);
}
.dbw-acp-card[data-state="ready"] .dbw-acp-icon {
  border-color: color-mix(in srgb, var(--dbw-accent) 24%, var(--dbw-border));
  background: var(--dbw-accent-soft);
  color: var(--dbw-accent);
}
.dbw-acp-title { flex: 1; min-width: 0; }
.dbw-acp-title-row { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 8px; }
.dbw-acp-title-row h3 { font-size: 13.5px; font-weight: 600; line-height: 1.45; }
.dbw-acp-title p { margin-top: 3px !important; color: var(--dbw-text-2); font-size: 12px; line-height: 1.6; }
.dbw-acp-head > .dbw-btn { flex: none; }
.dbw-acp-commands {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  margin-top: 10px;
  padding: 8px 10px;
  border: 1px solid var(--dbw-border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--dbw-base) 45%, var(--dbw-surface));
  color: var(--dbw-text-2);
  font-size: 11.5px;
  line-height: 1.5;
}
.dbw-acp-commands code {
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--dbw-surface-2);
  color: var(--dbw-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  white-space: nowrap;
}
.dbw-acp-error { margin-top: 8px !important; color: var(--dbw-err); font-size: 11.5px; line-height: 1.55; overflow-wrap: anywhere; }
.dbw-acp-note {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  margin-top: 10px !important;
  color: var(--dbw-text-2);
  opacity: 0.82;
  font-size: 11px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.dbw-acp-note svg { flex: none; margin-top: 2px; }
.dbw-tabs { flex-wrap: wrap; row-gap: 0; }
.dbw-tab { white-space: nowrap; }
.dbw-card.dbw-cli-layout { display:flex; flex-wrap:wrap; align-items:center; gap:18px 28px; }
.dbw-cli-main { flex:1 1 310px; min-width:0; }
.dbw-cli-main .dbw-hero-actions:empty { display:none; }
.dbw-cli-layout > .dbw-btn { margin-inline-start:auto; }
.dbw-cli-qr { display:grid; justify-items:center; gap:9px; padding:6px 14px; max-width:100%; margin-inline:auto; font-size:13px; text-align:center; }
.dbw-qr-frame { display:grid; place-items:center; width:min(196px, 100%); aspect-ratio:1; padding:10px; background:white; border-radius:10px; color:#222; box-sizing:border-box; }
.dbw-cli-qr img { width:100%; height:auto; image-rendering:pixelated; }
.dbw-web > summary { cursor: pointer; font-size: 14px; font-weight: 600; padding: 8px 2px 14px; }
.dbw-web > summary span { margin-left: 8px; font-size: 12px; color: var(--dbw-text-2); font-weight: 400; }
.dbw-permission, .dbw-path, .dbw-event { overflow-wrap: anywhere; }
.dbw-permission article { border-top: 1px solid var(--dbw-border); padding-top: 12px; margin-top: 12px; }
.dbw-permission pre { font: 12px/1.6 monospace; padding: 10px; white-space: pre-wrap; background: var(--dbw-surface-2); border-radius: 7px; max-height: 28vh; overflow: auto; user-select: text; }
.dbw-permission small, .dbw-event small, .dbw-event time { color: var(--dbw-text-2); font-size: 12px; }
.dbw-root.dbw-permission-float { position: fixed; right: 16px; bottom: 16px; width: min(430px, calc(100vw - 32px)); padding: 0; max-height: 85vh; overflow: auto; pointer-events: auto; z-index: 50; }
.dbw-permission-float .dbw-permission { margin: 0; border-color: var(--dbw-border-2); }
.dbw-mode { display: flex; gap: 10px; align-items: flex-start; margin-top: 14px; cursor: pointer; }
.dbw-mode input { margin: 5px 0 0; accent-color: var(--dbw-accent); }
.dbw-mode .dbw-card-sub { display: block; }
.dbw-events { max-height: 48vh; overflow: auto; }
.dbw-event { display: flex; align-items: baseline; gap: 14px; padding: 9px 0; border-bottom: 1px solid var(--dbw-border); font-size: 13px; }
.dbw-event time { flex: none; font-variant-numeric: tabular-nums; }
.dbw-event p { white-space: pre-wrap; color: var(--dbw-text-2); }

@keyframes dbw-spin { to { transform: rotate(360deg); } }
@keyframes dbw-shimmer { 0% { background-position: 120% 0; } 100% { background-position: -120% 0; } }
@keyframes dbw-scan { 0%, 8% { transform: translateY(0); opacity: 0; } 16% { opacity: 0.9; } 52% { opacity: 0.9; } 60%, 100% { transform: translateY(120px); opacity: 0; } }
@keyframes dbw-ripple { 0% { width: 68px; height: 68px; opacity: 0.62; } 100% { width: 150px; height: 150px; opacity: 0; } }
@keyframes dbw-pulse-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.82); } }

@media (max-width: 720px) {
  .dbw-root { padding-bottom: 24px; }
  .dbw-header { gap: 10px; padding-bottom: 14px; }
  .dbw-brand-text h2 { font-size: 19px; }
  .dbw-hero { grid-template-columns: 1fr; gap: 16px; padding: 20px 18px; }
  .dbw-qr-wrap { width: 192px; height: 192px; }
  .dbw-qr-box { width: 164px; height: 164px; }
  .dbw-hero-art { padding-top: 2px; }
  .dbw-hero-copy h3 { font-size: 19px; }
  .dbw-hero-desc { max-width: none; }
  .dbw-hero-trust { margin-top: 13px; padding-top: 11px; }
  .dbw-steps { grid-template-columns: 1fr; gap: 12px; padding: 0 2px 2px !important; }
  .dbw-other { align-items: flex-start; flex-direction: column; gap: 10px; }
  .dbw-other-actions { justify-content: flex-start; }
  .dbw-waiting { flex-direction: column; align-items: flex-start; gap: 12px; padding: 21px 18px 22px; }
  .dbw-waiting-visual { width: 100px; height: 100px; align-self: center; }
  .dbw-waiting-copy h3 { font-size: 18px; }
  .dbw-account-card { align-items: flex-start; flex-direction: column; gap: 11px; }
  .dbw-account-actions { width: 100%; }
  .dbw-confirm { justify-content: flex-start; }
  .dbw-quick-models { grid-template-columns: 1fr; }
  .dbw-card { padding: 15px 15px; }
  .dbw-card-head { flex-wrap: wrap; gap: 8px 12px; }
  .dbw-card-head--models { flex-direction: column; align-items: stretch; }
  .dbw-model-list { margin: 0 -15px; }
  .dbw-model-row { padding: 11px 15px; gap: 12px; }
  .dbw-model-toggle { gap: 6px; }
  .dbw-toggle-label { display: none; }
  .dbw-models-footer { margin: 0 -15px; padding: 10px 15px; }
  .dbw-limits-editor { padding: 13px 15px 15px; }
  .dbw-limits-grid { grid-template-columns: 1fr; }
  .dbw-reset-link { margin-left: 0; }
  .dbw-models-locked { padding: 26px 18px 22px; align-items: stretch; text-align: left; }
  .dbw-models-locked-art { align-self: flex-start; }
  .dbw-models-locked .dbw-hero-actions { justify-content: flex-start; }
  .dbw-models-locked > p.dbw-models-locked-note { align-self: flex-start; }
  .dbw-acp-head { flex-wrap: wrap; }
  .dbw-acp-head > .dbw-btn { margin-left: 45px; }
  .dbw-about-card { padding: 18px 16px 14px; }
  .dbw-about-grid { grid-template-columns: 1fr; gap: 20px; }
  .dbw-about-project { margin: 14px -16px 0; padding: 11px 16px; }
  .dbw-hero--loading { grid-template-columns: 1fr; }
  .dbw-skeleton--qr { margin: 0 auto 4px; }
  .dbw-quota-row-head { align-items: flex-start; flex-direction: column; gap: 2px; }
  .dbw-quota-display { text-align: left; }
  .dbw-quota-row--checkin { align-items: flex-start; }
  .dbw-quota-row--checkin .dbw-quota-row-head { flex-direction: row; align-items: baseline; }
  .dbw-quota-row--checkin .dbw-checkin-pill { flex: none; max-width: 60%; text-align: right; }
  .dbw-fatal { align-items: flex-start; flex-wrap: wrap; }
  .dbw-fatal > div { flex-basis: calc(100% - 42px); }
}

@media (max-width: 430px) {
  .dbw-header { flex-direction: column; align-items: flex-start; gap: 9px; }
  .dbw-header--embedded { flex-direction: row; align-items: center; }
  .dbw-brand { gap: 10px; }
  .dbw-logo { width: 42px; height: 42px; border-radius: 12px; }
  .dbw-logo .dbw-brand-mark { width: 36px; height: 36px; }
  .dbw-tabs { gap: 20px; }
  .dbw-card-actions { flex-wrap: wrap; }
  .dbw-models-summary { font-size: 11px; }
  .dbw-model-row { align-items: flex-start; }
  .dbw-model-meta { gap: 4px 7px; }
  .dbw-other-actions { width: 100%; }
  .dbw-other-actions .dbw-btn { flex: 1 1 auto; }
  .dbw-waiting-actions { align-items: flex-start; flex-direction: column; gap: 8px; }
  .dbw-about-project { align-items: flex-start; flex-direction: column; gap: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .dbw-root *, .dbw-root *::before, .dbw-root *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  .dbw-qr-scanline { display: none; }
}

/* Read-only main-chat timeline for tools executed inside the official CLI. */
.dbw-cli-trace {
  --dbw-cli-accent: var(--dsw-alias-state-business-primary, #4176e6);
  --dbw-cli-text: var(--dsw-alias-label-primary, #1b1c1e);
  --dbw-cli-text-2: var(--dsw-alias-label-secondary, #5f636b);
  --dbw-cli-text-3: var(--dsw-alias-state-idle-primary, #8a8f98);
  --dbw-cli-border: var(--dsw-alias-border-l1, rgba(120, 125, 140, 0.24));
  --dbw-cli-ok: var(--dsw-alias-state-success-primary, #17935a);
  --dbw-cli-err: var(--dsw-alias-state-error-primary, #d83a35);
  --dbw-cli-mono: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  margin: 10px 0 4px;
  border: 1px solid var(--dbw-cli-border);
  border-radius: 12px;
  background: color-mix(in srgb, var(--dbw-cli-accent) 4%, transparent);
  color: var(--dbw-cli-text);
  font-size: 12.5px;
  line-height: 1.55;
  overflow: hidden;
  text-align: left;
}
.dbw-cli-trace *, .dbw-cli-trace *::before, .dbw-cli-trace *::after { box-sizing: border-box; }
.dbw-cli-trace[data-status="failed"] { border-color: color-mix(in srgb, var(--dbw-cli-err) 45%, var(--dbw-cli-border)); }
.dbw-cli-trace-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 8px;
  width: 100%;
  margin: 0;
  padding: 8px 11px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dbw-cli-trace-head:hover { background: color-mix(in srgb, var(--dbw-cli-accent) 7%, transparent); }
.dbw-cli-trace-head:focus-visible { outline: 2px solid var(--dbw-cli-accent); outline-offset: -2px; }
.dbw-cli-trace-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--dbw-cli-accent); }
.dbw-cli-trace[data-status="completed"] .dbw-cli-trace-dot { background: var(--dbw-cli-ok); }
.dbw-cli-trace[data-status="failed"] .dbw-cli-trace-dot { background: var(--dbw-cli-err); }
.dbw-cli-trace[data-status="cancelled"] .dbw-cli-trace-dot { background: var(--dbw-cli-text-3); }
.dbw-cli-trace[data-status="running"] .dbw-cli-trace-dot { animation: dbw-cli-trace-pulse 1.25s ease-in-out infinite; }
.dbw-cli-trace-title { font-size: 12.5px; font-weight: 650; letter-spacing: 0.01em; }
.dbw-cli-trace-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border: 1px solid color-mix(in srgb, var(--dbw-cli-accent) 24%, transparent);
  border-radius: 999px;
  color: var(--dbw-cli-accent);
  font-size: 10.5px;
  font-weight: 550;
  white-space: nowrap;
}
.dbw-cli-trace-model { min-width: 0; max-width: 230px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dbw-cli-text-3); font-size: 11px; }
.dbw-cli-trace-meta { margin-left: auto; color: var(--dbw-cli-text-2); font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dbw-cli-trace-chevron { color: var(--dbw-cli-text-3); font-size: 11px; white-space: nowrap; }
.dbw-cli-trace-body { padding: 0 11px 9px 27px; border-top: 1px solid color-mix(in srgb, var(--dbw-cli-border) 60%, transparent); }
.dbw-cli-trace-list { list-style: none; margin: 0; padding: 7px 0 0; display: flex; flex-direction: column; gap: 6px; }
.dbw-cli-trace-tool { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dbw-cli-trace-tool-mark {
  display: inline-flex; align-items: center; justify-content: center;
  width: 16px; height: 18px; flex: none; color: var(--dbw-cli-ok); font-size: 11px; font-weight: 700;
}
.dbw-cli-trace-tool[data-status="failed"] .dbw-cli-trace-tool-mark { color: var(--dbw-cli-err); }
.dbw-cli-trace-tool[data-status="pending"] .dbw-cli-trace-tool-mark { color: var(--dbw-cli-text-3); }
.dbw-cli-trace-tool-main { min-width: 0; flex: 1 1 auto; }
.dbw-cli-trace-tool-line { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 8px; }
.dbw-cli-trace-tool-name { min-width: 0; color: var(--dbw-cli-text); font-weight: 550; overflow-wrap: anywhere; }
.dbw-cli-trace-tool-state { color: var(--dbw-cli-text-3); font-size: 10.5px; white-space: nowrap; }
.dbw-cli-trace-summary {
  display: block; width: fit-content; max-width: 100%; margin-top: 3px; padding: 2px 6px;
  border-radius: 5px; background: color-mix(in srgb, var(--dbw-cli-text) 5%, transparent);
  color: var(--dbw-cli-text-2); font-family: var(--dbw-cli-mono); font-size: 11px; line-height: 1.5;
  white-space: pre-wrap; overflow-wrap: anywhere;
}
.dbw-cli-trace-spinner {
  display: inline-block; width: 10px; height: 10px; border: 1.5px solid color-mix(in srgb, var(--dbw-cli-accent) 28%, transparent);
  border-top-color: var(--dbw-cli-accent); border-radius: 50%; animation: dbw-cli-trace-spin 0.9s linear infinite;
}
.dbw-cli-trace-waiting { display: flex; align-items: center; gap: 7px; padding-top: 8px; color: var(--dbw-cli-text-2); }
.dbw-cli-trace-foot { margin: 8px 0 0; color: var(--dbw-cli-text-3); font-size: 10.5px; line-height: 1.55; }
@keyframes dbw-cli-trace-spin { to { transform: rotate(360deg); } }
@keyframes dbw-cli-trace-pulse { 0%, 100% { opacity: 0.45; transform: scale(0.86); } 50% { opacity: 1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .dbw-cli-trace-spinner, .dbw-cli-trace[data-status="running"] .dbw-cli-trace-dot { animation: none; }
}

/* Full trace v2: chronological phases, returned thoughts and expandable tool data. */
.dbw-cli-trace-phases { display: flex; flex-direction: column; gap: 11px; padding-top: 10px; }
.dbw-cli-trace-phase { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dbw-cli-trace-phase > .dbw-cli-trace-tool { flex: 1 1 auto; }
.dbw-cli-trace-phase-mark {
  display: inline-flex; align-items: center; justify-content: center; flex: none;
  width: 16px; height: 19px; color: var(--dbw-cli-text-3); font-size: 11px; line-height: 1;
}
.dbw-cli-trace-thought > .dbw-cli-trace-phase-mark { color: var(--dbw-cli-accent); }
.dbw-cli-trace-gap > .dbw-cli-trace-phase-mark { letter-spacing: 1px; }
.dbw-cli-trace-answer > .dbw-cli-trace-phase-mark { color: var(--dbw-cli-ok); }
.dbw-cli-trace-phase-main { min-width: 0; flex: 1 1 auto; }
.dbw-cli-trace-hint { margin-top: 2px; color: var(--dbw-cli-text-3); font-size: 11px; line-height: 1.55; }
.dbw-cli-trace-thought-text {
  max-height: 340px; overflow: auto; margin: 5px 0 0; padding: 8px 10px;
  border-left: 2px solid color-mix(in srgb, var(--dbw-cli-accent) 55%, transparent);
  border-radius: 0 7px 7px 0; background: color-mix(in srgb, var(--dbw-cli-accent) 6%, transparent);
  color: var(--dbw-cli-text); font-family: inherit; font-size: 12.5px; line-height: 1.68;
  white-space: pre-wrap; overflow-wrap: anywhere;
}
.dbw-cli-trace .dbw-cli-trace-tool { display: block; padding: 0; }
.dbw-cli-trace-tool-summary { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dbw-cli-trace-tool-summary > .dbw-cli-trace-tool-main { flex: 1 1 auto; min-width: 0; }
.dbw-cli-trace-detail-toggle {
  flex: none; margin: 0; padding: 1px 5px; border: 0; border-radius: 4px; background: transparent;
  color: var(--dbw-cli-accent); font: inherit; font-size: 10.5px; line-height: 1.5; cursor: pointer; white-space: nowrap;
}
.dbw-cli-trace-detail-toggle:hover { background: color-mix(in srgb, var(--dbw-cli-accent) 9%, transparent); }
.dbw-cli-trace-detail-toggle:focus-visible { outline: 2px solid var(--dbw-cli-accent); outline-offset: 1px; }
.dbw-cli-trace-detail {
  display: flex; flex-direction: column; gap: 8px; margin: 7px 0 0 24px; padding: 1px 0 0;
  border-left: 1px solid color-mix(in srgb, var(--dbw-cli-border) 75%, transparent); padding-left: 9px;
}
.dbw-cli-trace-data-label { color: var(--dbw-cli-text-2); font-size: 10.5px; font-weight: 600; letter-spacing: 0.01em; }
.dbw-cli-trace-pre {
  margin: 4px 0 0; padding: 7px 9px; max-height: 320px; overflow: auto;
  border: 1px solid color-mix(in srgb, var(--dbw-cli-border) 65%, transparent);
  border-radius: 6px; background: color-mix(in srgb, var(--dbw-cli-text) 4%, transparent);
  color: var(--dbw-cli-text-2); font-family: var(--dbw-cli-mono); font-size: 11px; line-height: 1.55;
  white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2;
}
.dbw-cli-trace-history { display: flex; flex-direction: column; gap: 4px; }
.dbw-cli-trace-history-row { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 8px; min-width: 0; color: var(--dbw-cli-text-2); font-size: 11px; }
.dbw-cli-trace-history-time { color: var(--dbw-cli-text-3); font-family: var(--dbw-cli-mono); font-size: 10px; min-width: 52px; }
.dbw-cli-trace-history-title { min-width: 0; color: var(--dbw-cli-text); overflow-wrap: anywhere; }
.dbw-cli-trace-history-state { color: var(--dbw-cli-text-3); font-size: 10.5px; }
.dbw-cli-trace-plan { list-style: none; display: flex; flex-direction: column; gap: 3px; margin: 4px 0 0; padding: 0; }
.dbw-cli-trace-plan li { display: flex; align-items: baseline; gap: 7px; color: var(--dbw-cli-text-2); font-size: 11.5px; }
.dbw-cli-trace-plan-status { flex: none; color: var(--dbw-cli-text-3); font-size: 10.5px; }
.dbw-cli-trace-local-name {
  display: inline-block; margin-top: 3px; padding: 0 5px; border-radius: 4px;
  color: var(--dbw-cli-accent); background: color-mix(in srgb, var(--dbw-cli-accent) 8%, transparent);
  font-family: var(--dbw-cli-mono); font-size: 10px; line-height: 1.6; overflow-wrap: anywhere;
}

/* v1.0 native-DSH-like default view: flat, quiet, one real tool per row. */
.dbw-cli-native, .dbw-cli-step-card {
  --dbw-cli-accent: var(--dsw-alias-state-business-primary, #4176e6);
  --dbw-cli-text: var(--dsw-alias-label-primary, #e6e8eb);
  --dbw-cli-text-2: var(--dsw-alias-label-secondary, #a2a7af);
  --dbw-cli-text-3: var(--dsw-alias-state-idle-primary, #7f858e);
  --dbw-cli-border: var(--dsw-alias-border-l1, rgba(140, 146, 158, 0.24));
  --dbw-cli-ok: var(--dsw-alias-state-success-primary, #35a873);
  --dbw-cli-err: var(--dsw-alias-state-error-primary, #e05b55);
  --dbw-cli-mono: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  color: var(--dbw-cli-text);
  font-size: 13px;
  line-height: 1.55;
  text-align: left;
}
.dbw-cli-native *, .dbw-cli-step-card * { box-sizing: border-box; }
.dbw-cli-native { margin: 7px 0 5px; max-width: 100%; }
.dbw-cli-native-head {
  display: flex; align-items: center; flex-wrap: wrap; gap: 3px 8px; width: 100%;
  margin: 0; padding: 5px 4px; border: 0; border-radius: 7px; background: transparent;
  color: inherit; font: inherit; text-align: left; cursor: pointer;
}
.dbw-cli-native-head:hover { background: color-mix(in srgb, var(--dbw-cli-text) 4%, transparent); }
.dbw-cli-native-head:focus-visible, .dbw-cli-row:focus-visible, .dbw-cli-value-toggle:focus-visible {
  outline: 2px solid var(--dbw-cli-accent); outline-offset: -1px;
}
.dbw-cli-native-chevron { display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 16px; flex: none; color: var(--dbw-cli-text-2); }
.dbw-cli-chevron-svg { display: block; transition: transform 0.16s ease; transform: rotate(0deg); }
.dbw-cli-chevron-svg[data-open="true"] { transform: rotate(180deg); }
.dbw-cli-native-title { color: var(--dbw-cli-text); font-size: 13px; font-weight: 500; letter-spacing: 0.01em; }
.dbw-cli-native[data-status="failed"] .dbw-cli-native-title { color: var(--dbw-cli-err); }
.dbw-cli-native[data-status="cancelled"] .dbw-cli-native-title { color: var(--dbw-cli-text-2); }
.dbw-cli-native-badge {
  display: inline-flex; align-items: center; padding: 0 6px; border-radius: 999px;
  background: color-mix(in srgb, var(--dbw-cli-accent) 10%, transparent);
  color: var(--dbw-cli-accent); font-size: 9.5px; font-weight: 550; line-height: 1.65; white-space: nowrap; opacity: 0.9;
}
.dbw-cli-native-meta { margin-left: auto; color: var(--dbw-cli-text-3); font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dbw-cli-native-body { padding: 1px 2px 4px 22px; }
.dbw-cli-native-list { list-style: none; display: flex; flex-direction: column; gap: 1px; margin: 0; padding: 0; }
.dbw-cli-native-empty { display: flex; align-items: center; gap: 8px; padding: 5px 4px; color: var(--dbw-cli-text-3); font-size: 12px; }
.dbw-cli-native-foot { margin: 7px 4px 0; padding-top: 6px; border-top: 1px solid color-mix(in srgb, var(--dbw-cli-border) 50%, transparent); color: var(--dbw-cli-text-3); font-size: 10px; line-height: 1.55; opacity: 0.86; }
.dbw-cli-row-wrap { min-width: 0; }
.dbw-cli-row {
  display: flex; align-items: center; gap: 6px; width: 100%; min-width: 0; min-height: 29px;
  margin: 0; padding: 4px 5px; border: 0; border-radius: 7px; background: transparent;
  color: inherit; font: inherit; text-align: left; cursor: pointer;
}
.dbw-cli-row:hover, .dbw-cli-row[aria-expanded="true"] { background: color-mix(in srgb, var(--dbw-cli-text) 4.5%, transparent); }
.dbw-cli-row-icon { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 20px; flex: none; color: var(--dbw-cli-text-2); }
.dbw-cli-glyph { display: block; }
.dbw-cli-row-wrap[data-status="in_progress"] .dbw-cli-row-icon, .dbw-cli-row-wrap[data-status="pending"] .dbw-cli-row-icon { color: var(--dbw-cli-accent); }
.dbw-cli-row-wrap[data-status="failed"] .dbw-cli-row-icon, .dbw-cli-row-wrap[data-status="failed"] .dbw-cli-row-kind { color: var(--dbw-cli-err); }
.dbw-cli-row-wrap[data-status="cancelled"] .dbw-cli-row-icon { color: var(--dbw-cli-text-3); }
.dbw-cli-row-kind { flex: none; color: var(--dbw-cli-text-2); font-size: 12.5px; font-weight: 500; white-space: nowrap; }
.dbw-cli-row-name {
  flex: 0 1 auto; max-width: 170px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--dbw-cli-text-3); font-family: var(--dbw-cli-mono); font-size: 11px; line-height: 1.55;
}
.dbw-cli-row-dot { flex: none; color: var(--dbw-cli-text-3); opacity: 0.65; }
.dbw-cli-row-summary {
  flex: 1 1 40px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--dbw-cli-text-2); font-size: 12px; font-weight: 400;
}
.dbw-cli-row-trailing { display: inline-flex; align-items: center; gap: 5px; flex: none; margin-left: auto; padding-left: 5px; color: var(--dbw-cli-text-3); font-size: 10.5px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dbw-cli-row-status { display: inline-flex; align-items: center; gap: 4px; }
.dbw-cli-row-status .dbw-cli-trace-spinner { width: 9px; height: 9px; }
.dbw-cli-row-mark { display: inline-block; min-width: 9px; font-size: 10.5px; font-weight: 650; line-height: 1; text-align: center; }
.dbw-cli-row-wrap[data-status="completed"] .dbw-cli-row-mark { color: var(--dbw-cli-ok); }
.dbw-cli-row-wrap[data-status="failed"] .dbw-cli-row-status { color: var(--dbw-cli-err); }
.dbw-cli-row-chevron { display: inline-flex; align-items: center; opacity: 0.58; color: var(--dbw-cli-text-3); }
.dbw-cli-row:hover .dbw-cli-row-chevron { opacity: 1; }
.dbw-cli-row-detail {
  display: flex; flex-direction: column; gap: 8px; min-width: 0;
  margin: 1px 5px 7px 25px; padding: 3px 2px 3px 10px;
  border-left: 1px solid color-mix(in srgb, var(--dbw-cli-border) 75%, transparent);
}
.dbw-cli-row-hint { padding: 1px 0; color: var(--dbw-cli-text-3); font-size: 11.5px; line-height: 1.55; }
.dbw-cli-value { min-width: 0; }
.dbw-cli-value-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 8px; min-width: 0; }
.dbw-cli-value-label { color: var(--dbw-cli-text-2); font-size: 10.5px; font-weight: 600; letter-spacing: 0.01em; }
.dbw-cli-value-toggle {
  margin: 0 0 0 auto; padding: 0 2px; border: 0; border-radius: 3px; background: transparent;
  color: var(--dbw-cli-accent); font: inherit; font-size: 10px; line-height: 1.6; cursor: pointer; white-space: nowrap;
}
.dbw-cli-value-toggle:hover { text-decoration: underline; }
.dbw-cli-value-text {
  margin: 4px 0 0; padding: 7px 9px; max-height: 340px; overflow: auto;
  border: 1px solid color-mix(in srgb, var(--dbw-cli-border) 60%, transparent); border-radius: 7px;
  background: color-mix(in srgb, var(--dbw-cli-text) 3.5%, transparent);
  color: var(--dbw-cli-text-2); font-family: var(--dbw-cli-mono); font-size: 11px; line-height: 1.55;
  white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2;
}
.dbw-cli-value[data-tone="error"] .dbw-cli-value-label { color: var(--dbw-cli-err); }
.dbw-cli-value[data-tone="error"] .dbw-cli-value-text {
  color: color-mix(in srgb, var(--dbw-cli-err) 82%, var(--dbw-cli-text));
  border-color: color-mix(in srgb, var(--dbw-cli-err) 32%, transparent);
  background: color-mix(in srgb, var(--dbw-cli-err) 6%, transparent);
}
.dbw-cli-step-card {
  margin: 8px 0 4px; padding: 3px 8px; max-width: 100%;
  border: 1px solid color-mix(in srgb, var(--dbw-cli-border) 72%, transparent); border-radius: 10px;
  background: color-mix(in srgb, var(--dbw-cli-accent) 2.5%, transparent);
}
.dbw-cli-step-card[data-status="failed"] { border-color: color-mix(in srgb, var(--dbw-cli-err) 38%, transparent); }
.dbw-cli-step-card .dbw-cli-row-detail { margin-left: 25px; }
.dbw-cli-trace-tool[data-status="cancelled"] .dbw-cli-trace-tool-mark { color: var(--dbw-cli-text-3); }
.dbw-display-mode { align-items: flex-start; }
.dbw-display-mode + .dbw-display-mode { margin-top: 8px; }
@media (max-width: 620px) {
  .dbw-cli-native-meta { flex-basis: 100%; margin-left: 0; padding-left: 22px; }
  .dbw-cli-row { flex-wrap: wrap; }
  .dbw-cli-row-summary { flex-basis: calc(100% - 28px); order: 6; padding-left: 24px; }
  .dbw-cli-row-name { max-width: 130px; }
  .dbw-cli-row-trailing { margin-left: auto; }
}
@media (prefers-reduced-motion: reduce) {
  .dbw-cli-chevron-svg { transition: none; }
}

/* v1.0 settings overview: sibling entry pages, one motion language, compact actions. */
.dbw-entry-tabs {
  position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  width: min(100%, 440px); margin: 1px 0 14px; padding: 3px;
  border: 1px solid var(--dbw-border); border-radius: 12px; background: var(--dbw-surface-2);
}
.dbw-entry-indicator {
  position: absolute; z-index: 0; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px);
  border: 1px solid color-mix(in srgb, var(--dbw-accent) 23%, var(--dbw-border));
  border-radius: 9px; background: color-mix(in srgb, var(--dbw-accent) 7%, var(--dbw-surface));
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
  transform: translateX(calc(var(--dbw-entry-index, 0) * 100%));
  transition: transform 240ms cubic-bezier(0.22, 0.8, 0.25, 1), background 180ms ease, border-color 180ms ease;
}
.dbw-entry-tab {
  position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-width: 0; height: 36px; padding: 0 10px; border: 0; border-radius: 9px; background: transparent;
  color: var(--dbw-text-2); font-size: 12.5px; font-weight: 540; line-height: 1; white-space: nowrap; cursor: pointer;
  transition: color 160ms ease;
}
.dbw-entry-tab:hover:not(:disabled) { color: var(--dbw-text); }
.dbw-entry-tab[aria-selected="true"] { color: var(--dbw-text); font-weight: 620; }
.dbw-entry-tab[aria-selected="true"] > svg { color: var(--dbw-accent); }
.dbw-entry-tab > svg { flex: none; color: var(--dbw-text-3); transition: color 160ms ease; }
.dbw-entry-tab:disabled { opacity: 0.44; cursor: default; }
.dbw-entry-tab:focus-visible { outline: 2px solid color-mix(in srgb, var(--dbw-accent) 65%, transparent); outline-offset: -2px; }
.dbw-entry-state { display: inline-flex; align-items: center; gap: 4px; min-width: 0; color: var(--dbw-text-3); font-size: 10.5px; font-weight: 450; }
.dbw-entry-dot { width: 5px; height: 5px; flex: none; border-radius: 50%; background: var(--dbw-text-3); opacity: 0.75; }
.dbw-entry-tab[data-state="ok"] .dbw-entry-dot { background: var(--dbw-ok); opacity: 1; }
.dbw-entry-page { animation: dbw-entry-in 190ms cubic-bezier(0.22, 0.8, 0.25, 1) both; }
.dbw-entry-page > .dbw-card { margin-bottom: 12px; }
.dbw-entry-page > .dbw-card:last-child { margin-bottom: 2px; }
.dbw-entry-disabled { display: flex; align-items: flex-start; gap: 10px; padding: 16px 18px; color: var(--dbw-text-2); }
.dbw-entry-disabled > svg { flex: none; margin-top: 2px; color: var(--dbw-text-3); }
.dbw-entry-disabled strong { display: block; color: var(--dbw-text); font-size: 13px; font-weight: 600; }
.dbw-entry-disabled p { margin-top: 3px !important; font-size: 12px; line-height: 1.55; }
@keyframes dbw-entry-in {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

.dbw-btn svg { flex: none; }
.dbw-btn--small { min-height: 29px; padding: 0 9px; border-radius: 8px; font-size: 12px; gap: 5px; }
.dbw-btn--model-count {
  color: var(--dbw-text);
  border-color: color-mix(in srgb, var(--dbw-accent) 23%, var(--dbw-border));
  background: color-mix(in srgb, var(--dbw-accent) 6%, var(--dbw-surface));
  font-weight: 560;
}
.dbw-btn--model-count:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dbw-accent) 38%, var(--dbw-border));
  background: color-mix(in srgb, var(--dbw-accent) 11%, var(--dbw-surface));
}
.dbw-btn--model-count > svg:first-child { color: var(--dbw-accent); }
.dbw-cli-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 11px; }
.dbw-cli-actions .dbw-btn { min-height: 29px; padding: 0 9px; border-radius: 8px; font-size: 12px; gap: 5px; }
.dbw-cli-actions .dbw-btn--ghost { padding: 0 8px; }
.dbw-acp-card { padding: 14px 17px; }
.dbw-acp-head { align-items: center; gap: 10px; }
.dbw-acp-title-row h3 { font-size: 13.5px; }
.dbw-acp-title p { margin-top: 2px !important; font-size: 11.8px; line-height: 1.5; }
.dbw-acp-note { margin-top: 9px !important; font-size: 10.8px; line-height: 1.5; opacity: 0.78; }
.dbw-acp-card > .dbw-cli-main > .dbw-hero-actions { margin-top: 11px; gap: 7px; }

.dbw-usage-card .dbw-card-head,
.dbw-quota-card .dbw-card-head,
.dbw-quick-card .dbw-card-head { align-items: center; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 12px; }
.dbw-usage-card .dbw-card-actions,
.dbw-quick-card .dbw-card-actions { margin-left: auto; gap: 6px; }
.dbw-usage-metrics {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); overflow: hidden;
  border: 1px solid var(--dbw-border); border-radius: 11px; background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface));
}
.dbw-usage-metrics > div { min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 10px 14px; }
.dbw-usage-metrics > div + div { border-left: 1px solid var(--dbw-border); }
.dbw-usage-metrics span { color: var(--dbw-text-2); font-size: 11.5px; line-height: 1.45; }
.dbw-usage-metrics strong { color: var(--dbw-text); font-size: 22px; font-weight: 620; line-height: 1.28; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.dbw-disclosure { margin-top: 11px; border-top: 1px solid var(--dbw-border); }
.dbw-disclosure > summary {
  list-style: none; display: flex; align-items: center; gap: 7px; margin: 0; padding: 9px 2px 0;
  color: var(--dbw-text-2); font-size: 12px; font-weight: 550; line-height: 1.55; cursor: pointer; user-select: none;
}
.dbw-disclosure > summary::-webkit-details-marker { display: none; }
.dbw-disclosure > summary::marker { content: ''; }
.dbw-disclosure > summary:hover { color: var(--dbw-text); }
.dbw-disclosure > summary:focus-visible { outline: 2px solid color-mix(in srgb, var(--dbw-accent) 60%, transparent); outline-offset: 2px; border-radius: 5px; }
.dbw-disclosure-title { flex: none; }
.dbw-disclosure-meta { margin-left: auto; color: var(--dbw-text-3); font-size: 10.8px; font-weight: 430; white-space: nowrap; }
.dbw-disclosure-chevron { flex: none; display: inline-flex; align-items: center; color: var(--dbw-text-3); }
.dbw-disclosure[open] .dbw-disclosure-chevron .dbw-cli-chevron-svg { transform: rotate(180deg); }
.dbw-disclosure-body { padding: 4px 2px 0; }
.dbw-usage-row {
  display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 3px 12px;
  padding: 7px 0; border-bottom: 1px solid color-mix(in srgb, var(--dbw-border) 66%, transparent);
  color: var(--dbw-text-2); font-size: 12px; line-height: 1.5;
}
.dbw-usage-row:last-child { border-bottom: 0; padding-bottom: 0; }
.dbw-usage-row > span:first-child { min-width: 0; color: var(--dbw-text); font-weight: 540; overflow-wrap: anywhere; }
.dbw-usage-row > span:last-child { color: var(--dbw-text-3); font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }

.dbw-entry-page .dbw-accounts { padding: 0; overflow: hidden; }
.dbw-entry-page .dbw-account-card { flex-wrap: wrap; gap: 10px 14px; padding: 14px 16px; }
.dbw-entry-page .dbw-account-actions { flex-wrap: wrap; gap: 6px; }
.dbw-entry-page .dbw-accounts > .dbw-saved { margin: 0; padding: 11px 16px; }
.dbw-entry-page .dbw-accounts > .dbw-saved:last-child { padding-bottom: 13px; }
.dbw-entry-page .dbw-security-line { margin: 1px 2px 10px; }
.dbw-entry-page .dbw-quick-models { gap: 8px; }
.dbw-entry-page .dbw-quick-model { padding: 9px 10px; border-radius: 9px; }
.dbw-entry-page .dbw-quick-foot { margin-top: 9px; }
.dbw-entry-page .dbw-card-foot-note { margin-top: 10px !important; padding-top: 8px; }

@media (max-width: 560px) {
  .dbw-entry-tabs { width: 100%; }
  .dbw-entry-tab { padding: 0 7px; gap: 5px; font-size: 12px; }
  .dbw-entry-state { font-size: 10px; }
  .dbw-usage-metrics > div { padding: 9px 10px; }
  .dbw-usage-metrics strong { font-size: 20px; }
  .dbw-account-card { align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) {
  .dbw-entry-indicator { transition: none; }
  .dbw-entry-page { animation: none; }
}

/* Final v1.0.0: transparent avatar, merged entry switches, model master-detail, compact tabs. */
.dbw-logo {
  width: 46px; height: 46px; border: 0; border-radius: 0; background: transparent; box-shadow: none;
}
.dbw-logo .dbw-brand-mark { width: 46px; height: 46px; }

.dbw-entry-bar {
  position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%; margin: 1px 0 14px; padding: 3px;
  border: 1px solid var(--dbw-border); border-radius: 12px; background: var(--dbw-surface-2);
}
.dbw-entry-item { position: relative; z-index: 1; display: flex; align-items: center; gap: 1px; min-width: 0; padding-right: 9px; }
.dbw-entry-item .dbw-entry-tab { flex: 1 1 auto; justify-content: flex-start; padding: 0 6px 0 12px; }
.dbw-entry-item .dbw-entry-state { margin-left: auto; }
.dbw-entry-item .dbw-switch { flex: none; }
.dbw-entry-item[data-active="true"] .dbw-switch { opacity: 1; }
.dbw-entry-item .dbw-switch[aria-checked="false"] { background: color-mix(in srgb, var(--dbw-text-3) 34%, var(--dbw-surface-2)); }

.dbw-models-card .dbw-card-head--models { align-items: center; margin-bottom: 11px; }
.dbw-models-count { color: var(--dbw-text-2); font-size: 11.5px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dbw-models-count strong { color: var(--dbw-accent); font-weight: 640; }
.dbw-models-toolbar { justify-content: flex-start; margin: 0 0 12px; gap: 8px; }
.dbw-models-toolbar .dbw-search { flex: 1 1 190px; width: auto; max-width: 290px; min-width: 150px; height: 32px; }
.dbw-source-filter { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: 9px; background: var(--dbw-surface-2); }
.dbw-source-btn {
  display: inline-flex; align-items: center; justify-content: center; height: 27px; padding: 0 10px;
  border: 0; border-radius: 7px; background: transparent; color: var(--dbw-text-2);
  font-size: 11.5px; font-weight: 530; line-height: 1; white-space: nowrap; cursor: pointer;
  transition: background 140ms ease, color 140ms ease, box-shadow 140ms ease;
}
.dbw-source-btn:hover { color: var(--dbw-text); }
.dbw-source-btn[aria-pressed="true"] { color: var(--dbw-text); font-weight: 610; background: var(--dbw-surface); box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12); }
.dbw-source-btn:focus-visible { outline: 2px solid color-mix(in srgb, var(--dbw-accent) 60%, transparent); outline-offset: -2px; }
.dbw-models-toolbar .dbw-updated { margin-left: auto; }

.dbw-model-workspace {
  display: grid; grid-template-columns: minmax(230px, 0.8fr) minmax(0, 1.2fr);
  height: clamp(350px, 55vh, 520px); margin: 0 -20px; border-top: 1px solid var(--dbw-border);
}
.dbw-model-side {
  display: flex; flex-direction: column; min-width: 0; min-height: 0;
  border-right: 1px solid var(--dbw-border); background: color-mix(in srgb, var(--dbw-surface-2) 52%, var(--dbw-surface));
}
.dbw-model-listhead {
  flex: none; display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 9px 9px 8px 16px; color: var(--dbw-text-2); font-size: 11.5px; font-weight: 580;
}
.dbw-model-listhead > span { display: inline-flex; align-items: baseline; gap: 5px; white-space: nowrap; }
.dbw-model-listhead small { color: var(--dbw-text-3); font-size: 10.5px; font-weight: 450; font-variant-numeric: tabular-nums; }
.dbw-model-listhead > div { display: inline-flex; align-items: center; gap: 1px; }
.dbw-model-listhead button {
  display: inline-flex; align-items: center; gap: 3px; height: 24px; padding: 0 5px;
  border: 0; border-radius: 6px; background: transparent; color: var(--dbw-text-3);
  font-size: 10.5px; line-height: 1; cursor: pointer; transition: color 130ms ease, background 130ms ease;
}
.dbw-model-listhead button:hover:not(:disabled) { color: var(--dbw-accent); background: var(--dbw-accent-soft); }
.dbw-model-listhead button:disabled { opacity: 0.4; cursor: default; }
.dbw-model-side .dbw-model-list { flex: 1 1 auto; min-height: 0; overflow-y: auto; margin: 0; border-top: 0; padding: 0 7px 8px; }
.dbw-model-item {
  display: flex; align-items: center; gap: 4px; min-width: 0; padding: 1px 7px 1px 0;
  border-radius: 9px; transition: background 140ms ease;
}
.dbw-model-item:hover { background: color-mix(in srgb, var(--dbw-text) 3.6%, transparent); }
.dbw-model-item[data-selected="true"] { background: color-mix(in srgb, var(--dbw-accent) 10%, var(--dbw-surface)); }
.dbw-model-pick {
  flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
  padding: 8px 3px 8px 10px; border: 0; border-radius: 8px; background: transparent; color: inherit; text-align: left; cursor: pointer;
}
.dbw-model-pick:focus-visible { outline: 2px solid color-mix(in srgb, var(--dbw-accent) 60%, transparent); outline-offset: -2px; }
.dbw-model-item .dbw-model-name-row { flex-wrap: nowrap; gap: 5px; max-width: 100%; }
.dbw-model-item .dbw-model-name { font-size: 12.5px; font-weight: 570; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dbw-model-item .dbw-model-name-row .dbw-chip { height: 17px; padding: 0 4px; font-size: 9.5px; flex: none; }
.dbw-model-item .dbw-rate { font-size: 10.5px; flex: none; }
.dbw-model-item-meta { color: var(--dbw-text-3); font-size: 10.5px; line-height: 1.4; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
.dbw-model-item[data-hidden="true"] .dbw-model-pick { opacity: 0.55; }
.dbw-model-item .dbw-switch { flex: none; transform: scale(0.92); transform-origin: right center; }
.dbw-model-detail { min-width: 0; min-height: 0; overflow-y: auto; padding: 16px 18px 18px; }
.dbw-detail-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 9px 10px; }
.dbw-detail-title { min-width: 0; flex: 1 1 170px; }
.dbw-detail-title h4 { margin: 0; color: var(--dbw-text); font-size: 15px; font-weight: 640; line-height: 1.4; letter-spacing: -0.01em; overflow-wrap: anywhere; }
.dbw-detail-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-top: 6px; }
.dbw-detail-adjust { flex: none; gap: 5px; color: var(--dbw-text); border-color: color-mix(in srgb, var(--dbw-accent) 24%, var(--dbw-border)); }
.dbw-detail-adjust .dbw-cli-chevron-svg { width: 12px; height: 12px; color: var(--dbw-text-3); }
.dbw-detail-id { margin-top: 5px; color: var(--dbw-text-3); font-size: 10.8px; line-height: 1.5; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow-wrap: anywhere; }
.dbw-detail-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 13px; }
.dbw-detail-stats > div { min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border: 1px solid var(--dbw-border); border-radius: 10px; background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface)); }
.dbw-detail-stats span { color: var(--dbw-text-2); font-size: 10.8px; line-height: 1.45; }
.dbw-detail-stats strong { color: var(--dbw-text); font-size: 17px; font-weight: 630; line-height: 1.35; letter-spacing: -0.015em; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.dbw-detail-stats small { color: var(--dbw-text-3); font-size: 10px; line-height: 1.4; }
.dbw-detail-effort { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin-top: 11px; color: var(--dbw-text-2); font-size: 11px; line-height: 1.5; }
.dbw-detail-effort strong { color: var(--dbw-text); font-weight: 590; }
.dbw-detail-note { margin-top: 12px !important; color: var(--dbw-text-2); font-size: 11px; line-height: 1.6; opacity: 0.86; }
.dbw-model-detail .dbw-limits-editor {
  margin: 13px -4px 0; padding: 12px; border: 1px solid var(--dbw-border); border-radius: 10px;
  background: color-mix(in srgb, var(--dbw-base) 55%, var(--dbw-surface)); box-shadow: none;
}
.dbw-model-detail .dbw-limits-head { margin-bottom: 9px; gap: 1px; }
.dbw-model-detail .dbw-limits-head strong { font-size: 12px; }
.dbw-model-detail .dbw-limits-head span { font-size: 10.8px; line-height: 1.5; }
.dbw-model-detail .dbw-limits-presets { margin-bottom: 9px; gap: 5px; }
.dbw-model-detail .dbw-limit-label { font-size: 10.8px; color: var(--dbw-text-2); font-weight: 500; }
.dbw-model-detail .dbw-limits-presets .dbw-btn { min-height: 25px; padding: 0 7px; font-size: 10.8px; }
.dbw-model-detail .dbw-limits-grid { gap: 9px; }
.dbw-model-detail .dbw-limit-field { gap: 3px; }
.dbw-model-detail .dbw-limit-field .dbw-limit-label { color: var(--dbw-text); font-weight: 560; }
.dbw-model-detail .dbw-limit-field small { font-size: 10px; line-height: 1.45; }
.dbw-model-detail .dbw-limits-actions { margin-top: 10px; gap: 5px; }

.dbw-settings-card { padding: 15px 17px; margin-bottom: 11px; }
.dbw-settings-card > h3 { color: var(--dbw-text); font-size: 14px; font-weight: 630; line-height: 1.4; }
.dbw-settings-card > .dbw-card-sub { margin-top: 2px; max-width: none; font-size: 11.8px; line-height: 1.55; }
.dbw-tool-choice { align-items: flex-start; gap: 8px; margin: 0 !important; padding: 7px 8px; border-radius: 8px; transition: background 140ms ease; }
.dbw-tool-choice:hover { background: color-mix(in srgb, var(--dbw-text) 3%, transparent); }
.dbw-tool-choice[data-selected="true"] { background: color-mix(in srgb, var(--dbw-accent) 6%, transparent); }
.dbw-tool-choice input { flex: none; margin: 3px 0 0 !important; accent-color: var(--dbw-accent); }
.dbw-tool-choice > span { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dbw-tool-choice strong { color: var(--dbw-text); font-size: 12.3px; font-weight: 580; line-height: 1.45; }
.dbw-tool-choice small { color: var(--dbw-text-2); font-size: 11.3px; font-weight: 430; line-height: 1.5; }
.dbw-settings-card > .dbw-mode.dbw-tool-choice:first-of-type { margin-top: 8px; }
.dbw-info-fold {
  margin-bottom: 11px; padding: 0 15px; border: 1px solid var(--dbw-border); border-radius: 12px;
  background: var(--dbw-surface); color: var(--dbw-text-2); font-size: 11.5px;
}
.dbw-info-fold > summary { list-style: none; display: flex; align-items: center; gap: 6px; padding: 11px 0; font-weight: 550; color: var(--dbw-text-2); cursor: pointer; user-select: none; }
.dbw-info-fold > summary::-webkit-details-marker { display: none; }
.dbw-info-fold > summary::before { content: '\u203A'; display: inline-block; font-size: 16px; line-height: 1; color: var(--dbw-text-3); transition: transform 150ms ease; }
.dbw-info-fold[open] > summary::before { transform: rotate(90deg); }
.dbw-info-fold > summary:hover { color: var(--dbw-text); }
.dbw-info-body { padding: 9px 0 11px; border-top: 1px solid var(--dbw-border); }
.dbw-info-body p { margin-top: 5px !important; line-height: 1.6; }
.dbw-info-body p:first-child { margin-top: 0 !important; }
.dbw-events-card { padding: 15px 17px; }
.dbw-events-card > h3 { font-size: 13.5px; font-weight: 620; line-height: 1.4; margin-bottom: 6px !important; }
.dbw-events-card .dbw-event { padding: 8px 0; }
.dbw-diag-card .dbw-card-head { margin-bottom: 11px; align-items: center; }
.dbw-diag-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }
.dbw-diag-grid > div { min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 10px 11px; border: 1px solid var(--dbw-border); border-radius: 10px; background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface)); }
.dbw-diag-grid span { color: var(--dbw-text-2); font-size: 10.5px; line-height: 1.4; }
.dbw-diag-grid strong { color: var(--dbw-text); font-size: 13.5px; font-weight: 620; line-height: 1.4; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.dbw-diag-grid small { color: var(--dbw-text-3); font-size: 10px; line-height: 1.45; }
.dbw-diag-path { display: flex; align-items: baseline; gap: 8px; margin-top: 10px !important; color: var(--dbw-text-3); font-size: 10.8px; line-height: 1.5; }
.dbw-diag-path span { flex: none; }
.dbw-diag-path code { min-width: 0; color: var(--dbw-text-2); font-size: 10.8px; overflow-wrap: anywhere; }
.dbw-diag-foot { display: flex; align-items: flex-start; gap: 5px; margin-top: 10px !important; color: var(--dbw-text-3); font-size: 10.8px; line-height: 1.55; }
.dbw-diag-foot svg { flex: none; margin-top: 1px; }
.dbw-usage-page > .dbw-card { margin-bottom: 12px; }

@media (max-width: 720px) {
  .dbw-logo, .dbw-logo .dbw-brand-mark { width: 42px; height: 42px; }
  .dbw-entry-bar { width: 100%; }
  .dbw-entry-item { padding-right: 6px; }
  .dbw-entry-item .dbw-entry-tab { padding: 0 3px 0 7px; gap: 4px; font-size: 11.8px; }
  .dbw-entry-item .dbw-entry-state { font-size: 0; gap: 0; }
  .dbw-entry-item .dbw-entry-dot { width: 5px; height: 5px; }
  .dbw-entry-item .dbw-switch { transform: scale(0.9); transform-origin: right center; margin-right: -2px; }
  .dbw-model-workspace { grid-template-columns: 1fr; height: auto; margin: 0 -15px; }
  .dbw-model-side { border-right: 0; border-bottom: 1px solid var(--dbw-border); max-height: 310px; }
  .dbw-model-detail { overflow: visible; padding: 14px 15px 16px; }
  .dbw-models-toolbar { gap: 6px; }
  .dbw-models-toolbar .dbw-search { flex-basis: 100%; max-width: none; }
  .dbw-models-toolbar .dbw-updated { margin-left: 0; }
  .dbw-model-detail .dbw-limits-grid { grid-template-columns: 1fr; }
  .dbw-diag-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dbw-settings-card { padding: 14px 15px; }
}
@media (max-width: 430px) {
  .dbw-detail-stats { grid-template-columns: 1fr; }
  .dbw-detail-adjust { width: 100%; justify-content: center; }
}

/* v1.0.1: compact dropdown settings and aligned one-row actions. */
.dbw-detail-head { flex-wrap: nowrap; align-items: flex-start; }
.dbw-detail-title { flex: 1 1 auto; min-width: 0; }
.dbw-detail-adjust { flex: 0 0 auto; white-space: nowrap; }
.dbw-detail-adjust .dbw-cli-chevron-svg { transition: transform 150ms ease; }
.dbw-setting-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; min-width: 0;
}
.dbw-setting-row h3 { color: var(--dbw-text); font-size: 13px; font-weight: 610; line-height: 1.4; }
.dbw-setting-row p { margin-top: 1px !important; color: var(--dbw-text-2); font-size: 11.3px; line-height: 1.5; }
.dbw-setting-row--divided { margin-top: 11px; padding-top: 11px; border-top: 1px solid var(--dbw-border); }
.dbw-select-field { position: relative; flex: 0 0 auto; display: inline-flex; align-items: center; min-width: 0; max-width: 100%; }
.dbw-select-field select {
  appearance: none; -webkit-appearance: none; width: 100%; min-width: 170px; max-width: 230px; height: 32px;
  padding: 0 30px 0 10px; border: 1px solid var(--dbw-border-2); border-radius: 8px;
  background: var(--dbw-surface); color: var(--dbw-text); font-family: inherit; font-size: 12px; font-weight: 520; line-height: 1;
  text-overflow: ellipsis; cursor: pointer; transition: border-color 140ms ease, box-shadow 140ms ease, background 140ms ease;
}
.dbw-select-field select:hover:not(:disabled) { border-color: color-mix(in srgb, var(--dbw-accent) 36%, var(--dbw-border)); background: color-mix(in srgb, var(--dbw-accent) 3%, var(--dbw-surface)); }
.dbw-select-field select:focus-visible { outline: none; border-color: var(--dbw-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-accent) 12%, transparent); }
.dbw-select-field select:disabled { opacity: 0.5; cursor: default; }
.dbw-select-field option { background: var(--dbw-surface); color: var(--dbw-text); }
.dbw-select-field > .dbw-cli-chevron-svg {
  position: absolute; right: 10px; top: 50%; width: 13px; height: 13px; margin-top: -6.5px;
  color: var(--dbw-text-3); pointer-events: none;
}
.dbw-setting-hint {
  margin-top: 7px !important; padding: 6px 9px; border-radius: 7px;
  background: color-mix(in srgb, var(--dbw-base) 44%, var(--dbw-surface));
  color: var(--dbw-text-2); font-size: 11px; line-height: 1.55;
}
@media (max-width: 560px) {
  .dbw-detail-head { flex-wrap: wrap; }
  .dbw-setting-row { align-items: stretch; flex-direction: column; gap: 7px; }
  .dbw-select-field, .dbw-select-field select { width: 100%; max-width: none; }
}
@media (max-width: 430px) {
  .dbw-detail-adjust { width: 100%; justify-content: center; }
}

/* v1.0.2: CLI connection actions live in a vertical column at the card's upper right. */
.dbw-cli-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; min-width: 0; }
.dbw-cli-top > .dbw-acp-head { flex: 1 1 auto; min-width: 0; align-items: flex-start; }
.dbw-cli-side-actions { flex: none; display: flex; flex-direction: column; align-items: stretch; gap: 6px; width: 112px; }
.dbw-cli-side-actions .dbw-btn { width: 100%; justify-content: center; min-height: 29px; padding: 0 8px; border-radius: 8px; font-size: 12px; gap: 5px; }
.dbw-cli-side-actions--confirm { width: 124px; gap: 5px; }
.dbw-cli-side-actions--confirm > span { color: var(--dbw-warn); font-size: 10px; line-height: 1.45; text-align: right; }
@media (max-width: 430px) {
  .dbw-cli-top { gap: 8px; }
  .dbw-cli-side-actions { width: 106px; }
}

/* Login indicators are stacked vertically; model list and detail are stacked too. */
.dbw-status-group { flex: none; display: flex; flex-direction: column; flex-wrap: nowrap; align-items: flex-end; justify-content: center; gap: 6px; max-width: 100%; }
.dbw-status-group .dbw-status-chip { width: 112px; height: 27px; justify-content: center; gap: 6px; padding: 0 10px; font-size: 11.5px; }
.dbw-status-group .dbw-status-dot { width: 5px; height: 5px; }
.dbw-model-workspace {
  grid-template-columns: 1fr; height: auto; max-height: none;
  border-radius: 0 0 12px 12px; overflow: hidden; background: var(--dbw-surface);
}
.dbw-model-side { max-height: 250px; border-right: 0; border-bottom: 1px solid var(--dbw-border); }
.dbw-model-side .dbw-model-list {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
  align-content: start; gap: 2px 8px; max-height: 180px; padding: 0 10px 10px;
}
.dbw-model-detail {
  overflow: visible; padding: 18px 20px 20px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--dbw-accent) 3%, var(--dbw-surface)), var(--dbw-surface) 150px);
}
.dbw-detail-stats > div { background: color-mix(in srgb, var(--dbw-accent) 3.5%, var(--dbw-surface)); border-color: color-mix(in srgb, var(--dbw-accent) 13%, var(--dbw-border)); }
.dbw-model-detail .dbw-limits-editor { background: color-mix(in srgb, var(--dbw-base) 68%, var(--dbw-surface)); }
.dbw-tools-card, .dbw-settings-card { border-color: color-mix(in srgb, var(--dbw-accent) 10%, var(--dbw-border)); }
.dbw-permission h3 { font-size: 13.5px; font-weight: 620; letter-spacing: -0.005em; }
.dbw-permission > .dbw-card-sub { margin-top: 4px; font-size: 11.8px; line-height: 1.65; }
.dbw-permission-float .dbw-permission { box-shadow: 0 18px 48px -20px rgba(8, 18, 42, 0.42); }
@media (max-width: 430px) {
  .dbw-header > .dbw-status-group { justify-content: flex-start; }
  .dbw-status-group { align-items: flex-start; }
  .dbw-model-side .dbw-model-list { grid-template-columns: 1fr; max-height: 220px; }
}
`;

// src/assets/doubao-avatar.png
var doubao_avatar_default = "data:image/png;base64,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";

// src/cli-trace-state.mjs
var CLI_TRACE_RECORD = "plugin:dsh-doubao-work/cli-activity";
var CLI_TRACE_NODE_KIND = "doubao-cli-activity";
var CLI_TOOL_STEP_NODE_KIND = "doubao-cli-tool-step";
var CLI_ACTIVITY_DISPLAY_MODES = Object.freeze(["native", "cards", "panel", "off"]);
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
function foldCliToolStep(state, payload, meta = {}) {
  if (!payload || payload.phase !== "tool" || !payload.tool?.id) return state;
  if (!state) {
    const at = finite(meta.time) ?? finite(payload.at) ?? 0;
    const base = {
      seq: finite(meta.seq) ?? 0,
      traceId: payload.traceId,
      model: "",
      startedAt: at,
      status: "running",
      tools: [],
      thoughts: [],
      plans: [],
      answer: { chars: 0 }
    };
    return foldCliTrace(base, payload, meta);
  }
  return foldCliTrace(state, payload, meta);
}
function meaningful(value) {
  if (value === void 0 || value === null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(meaningful);
  if (typeof value === "object") return Object.values(value).some(meaningful);
  return true;
}
function firstText(value) {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = firstText(item);
      if (found) return found;
    }
    return "";
  }
  if (value && typeof value === "object") {
    for (const key of ["text", "content", "message"]) {
      if (Object.hasOwn(value, key)) {
        const found = firstText(value[key]);
        if (found) return found;
      }
    }
  }
  return "";
}
function singleLine(value, max = 180) {
  if (value === void 0 || value === null) return "";
  const text2 = typeof value === "string" ? value : (() => {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  })();
  const line = text2.split(/\r?\n/).map((item) => item.trim()).find(Boolean) || "";
  const compact = line.replace(/\s+/g, " ");
  return compact.length > max ? `${compact.slice(0, max - 1)}\u2026` : compact;
}
function toolDisplayName(tool) {
  return singleLine(tool?.local?.name, 80) || singleLine(tool?.title, 120) || "CLI \u5DE5\u5177";
}
function toolActionSummary(tool) {
  const name = String(tool?.local?.name || "").toLowerCase();
  const input = tool?.local?.input ?? tool?.input;
  const fields = (() => {
    if (/tool_search|search.*tool|工具/.test(name)) return ["query", "keywords", "description", "pattern"];
    if (/powershell|pwsh|terminal|shell|bash|exec|command/.test(name)) return ["command", "cmd", "script", "commandLine", "description"];
    if (/grep|glob|search|find/.test(name)) return ["pattern", "query", "glob", "path", "directory", "file_path", "description"];
    if (/read|view|open/.test(name)) return ["file_path", "filePath", "path", "filename", "offset", "description"];
    if (/edit|write|patch|replace/.test(name)) return ["file_path", "filePath", "path", "description"];
    return ["description", "command", "cmd", "query", "pattern", "file_path", "filePath", "path", "url", "agent"];
  })();
  if (input && typeof input === "object" && !Array.isArray(input)) {
    for (const field of fields) {
      if (!Object.hasOwn(input, field) || !meaningful(input[field])) continue;
      return singleLine(input[field]);
    }
  } else if (typeof input === "string" && input.trim()) {
    return singleLine(input);
  }
  if (meaningful(tool?.summary)) return singleLine(tool.summary);
  return "";
}
function toolIconKind(tool) {
  const name = String(tool?.local?.name || "").toLowerCase();
  if (name) {
    if (/tool_search|search.*tool|工具/.test(name)) return "tools";
    if (/powershell|pwsh|terminal|shell|bash|exec|command/.test(name)) return "terminal";
    if (/grep|glob|search|find/.test(name)) return "search";
    if (/read|view|open/.test(name)) return "read";
    if (/edit|write|patch|replace/.test(name)) return "edit";
    if (/web|fetch|http|browser/.test(name)) return "web";
    return "tool";
  }
  return { read: "read", search: "search", execute: "terminal", edit: "edit", delete: "edit", move: "edit", fetch: "web" }[tool?.kind] || "tool";
}
function toolCleanDetails(tool) {
  const input = meaningful(tool?.local?.input) ? tool.local.input : meaningful(tool?.input) ? tool.input : void 0;
  const localResult = meaningful(tool?.local?.output?.content) ? tool.local.output.content : void 0;
  const acpResult = meaningful(tool?.output) ? tool.output : void 0;
  const contentResult = firstText(tool?.content);
  const result = localResult !== void 0 ? localResult : acpResult !== void 0 ? acpResult : contentResult || void 0;
  const error = meaningful(tool?.error) ? tool.error : void 0;
  const locations = meaningful(tool?.locations) ? tool.locations : void 0;
  const extra = meaningful(tool?.extra) ? tool.extra : void 0;
  const localMeta = meaningful(tool?.local?.output?.meta) ? tool.local.output.meta : void 0;
  const history = Array.isArray(tool?.history) ? tool.history : [];
  const transitions = history.filter((item, index) => index === 0 || item.status !== history[index - 1].status || item.title !== history[index - 1].title || item.kind !== history[index - 1].kind);
  return { input, result, error, locations, extra, localMeta, transitions };
}
function buildCliTracePhases(state, { now = Date.now(), minimumGapMs = 100 } = {}) {
  if (!state || !Number.isFinite(state.startedAt)) return [];
  const start = state.startedAt;
  const running = state.status === "running";
  const entries = [];
  for (const thought of state.thoughts ?? []) {
    const at = finite(thought.startedAt) ?? finite(thought.at) ?? start;
    const end = Math.max(at, finite(thought.at) ?? at);
    entries.push({ type: "thought", at: start + (at - start), end: start + (end - start), text: thought.text ?? "" });
  }
  for (const plan of state.plans ?? []) {
    const at = finite(plan.at) ?? start;
    entries.push({ type: "plan", at, end: at, entries: Array.isArray(plan.entries) ? plan.entries : [] });
  }
  for (const tool of state.tools ?? []) {
    const at = finite(tool.startedAt) ?? finite(tool.updatedAt) ?? start;
    const lastKnown = finite(tool.endedAt) ?? finite(tool.updatedAt) ?? at;
    const end = running && (tool.status === "in_progress" || tool.status === "pending") ? Math.max(lastKnown, now) : lastKnown;
    entries.push({ type: "tool", at, end: Math.max(at, end), tool });
  }
  const priority = { thought: 0, plan: 1, tool: 2 };
  entries.sort((a, b) => a.at - b.at || priority[a.type] - priority[b.type]);
  const phases = [];
  let cursor = start;
  const pushGap = (end) => {
    if (end - cursor < minimumGapMs) return;
    phases.push({
      type: "gap",
      label: phases.length === 0 && cursor === start ? "\u5206\u6790\u4E0E\u89C4\u5212" : "\u7EE7\u7EED\u5206\u6790/\u89C4\u5212",
      startedAt: cursor,
      endedAt: end,
      durationMs: end - cursor,
      missingText: true
    });
  };
  for (const entry of entries) {
    pushGap(entry.at);
    if (entry.type === "thought") {
      phases.push({
        type: "thought",
        startedAt: entry.at,
        endedAt: entry.end,
        durationMs: entry.end - entry.at,
        text: entry.text
      });
    } else if (entry.type === "plan") {
      phases.push({ type: "plan", startedAt: entry.at, endedAt: entry.at, entries: entry.entries });
    } else {
      phases.push({
        type: "tool",
        startedAt: entry.at,
        endedAt: entry.end,
        durationMs: entry.end - entry.at,
        tool: entry.tool,
        live: running && (entry.tool.status === "in_progress" || entry.tool.status === "pending")
      });
    }
    cursor = Math.max(cursor, entry.end);
  }
  if (running) {
    const at = Math.max(cursor, finite(now) ?? cursor);
    phases.push({
      type: "answer",
      running: true,
      label: finite(state.answer?.startedAt) !== void 0 ? "\u751F\u6210\u56DE\u7B54\u4E2D" : "CLI \u6B63\u5728\u5206\u6790/\u5904\u7406\u4E2D",
      startedAt: cursor,
      endedAt: at,
      durationMs: Math.max(0, at - cursor),
      chars: state.answer?.chars ?? 0
    });
  } else {
    const end = finite(state.endedAt) ?? (finite(state.durationMs) ? state.startedAt + state.durationMs : cursor);
    phases.push({
      type: "answer",
      running: false,
      label: "\u751F\u6210\u6700\u7EC8\u56DE\u7B54",
      startedAt: cursor,
      endedAt: Math.max(cursor, end),
      durationMs: Math.max(0, end - cursor),
      chars: state.answer?.chars ?? 0
    });
  }
  return phases;
}

// src/client.jsx
var NS = "dsh-doubao-work";
var API = "/api/dsh-doubao-work";
var GITHUB_URL = "https://github.com/NewbieCheng/magpie-doubao-work-auth";
var ACTIVE_PHASES = /* @__PURE__ */ new Set(["starting", "waiting", "verifying", "saving"]);
var EFFORT_NAMES = { none: "\u5173\u95ED", minimal: "\u6781\u4F4E", low: "\u4F4E", medium: "\u4E2D", high: "\u9AD8", xhigh: "\u8D85\u9AD8", max: "\u6700\u9AD8", auto: "\u81EA\u52A8" };
var TAB_KEYS = ["overview", "models", "usage", "tools", "diagnostics"];
var TAB_LABELS = { overview: "\u5F00\u59CB", models: "\u6A21\u578B", usage: "\u7528\u91CF", tools: "\u5DE5\u5177\u4E0E\u6743\u9650", diagnostics: "\u8BCA\u65AD" };
var CLI_ACTIVITY_DISPLAY_MODES2 = ["native", "cards", "panel", "off"];
var cliActivityPreference = { mode: "native", listeners: /* @__PURE__ */ new Set() };
function normalizeCliActivityDisplay(value) {
  return CLI_ACTIVITY_DISPLAY_MODES2.includes(value) ? value : "native";
}
function setCliActivityDisplay(value) {
  const mode = normalizeCliActivityDisplay(value);
  if (cliActivityPreference.mode === mode) return;
  cliActivityPreference.mode = mode;
  for (const listener of cliActivityPreference.listeners) {
    try {
      listener(mode);
    } catch {
    }
  }
}
function useCliActivityDisplay() {
  const [mode, setMode] = (0, import_react.useState)(() => cliActivityPreference.mode);
  (0, import_react.useEffect)(() => {
    setMode(cliActivityPreference.mode);
    cliActivityPreference.listeners.add(setMode);
    return () => {
      cliActivityPreference.listeners.delete(setMode);
    };
  }, []);
  return mode;
}
var QR_CELLS = (() => {
  const size = 25;
  const cells = [];
  const inFinder = (x, y) => x < 8 && y < 8 || x >= 17 && y < 8 || x < 8 && y >= 17;
  let seed = 20261218;
  const rand = () => {
    seed = seed * 1664525 + 1013904223 >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (inFinder(x, y)) continue;
      if (x === 12 || y === 12) {
        if ((x + y) % 2 === 0) cells.push([x, y]);
        continue;
      }
      if (rand() > 0.5) cells.push([x, y]);
    }
  }
  return cells;
})();
function errorText(error, fallback = "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002") {
  const text2 = String(error?.message || error || fallback).trim();
  return text2.length > 420 ? `${text2.slice(0, 420)}\u2026` : text2;
}
async function api(path, { method = "GET", body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      method,
      signal,
      credentials: "same-origin",
      cache: "no-store",
      headers: method === "POST" ? { "Content-Type": "application/json" } : void 0,
      body: method === "POST" ? JSON.stringify(body ?? {}) : void 0
    });
  } catch (error) {
    throw new Error(`\u65E0\u6CD5\u8FDE\u63A5 DeepSeek Harness \u4E3B\u8FDB\u7A0B\uFF1A${errorText(error, "\u7F51\u7EDC\u9519\u8BEF")}`);
  }
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`\u63A5\u53E3\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u5185\u5BB9\uFF08HTTP ${response.status}\uFF09\u3002`);
  }
  if (response.status === 404 && path.startsWith("/cli")) throw new Error("\u5F53\u524D DSH \u4E3B\u8FDB\u7A0B\u672A\u52A0\u8F7D CLI \u767B\u5F55\u63A5\u53E3\u3002\u8BF7\u4ECE\u7CFB\u7EDF\u6258\u76D8\u5B8C\u5168\u9000\u51FA DSH\uFF0C\u518D\u91CD\u65B0\u6253\u5F00\u3002");
  if (!response.ok) throw new Error(data?.error || `\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${response.status}\uFF09\u3002`);
  return data;
}
function fmtClock(at) {
  if (!at) return "";
  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
}
function fmtDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const now = /* @__PURE__ */ new Date();
  const time = date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
  if (date.toDateString() === now.toDateString()) return `\u4ECA\u5929 ${time}`;
  const sameYear = date.getFullYear() === now.getFullYear();
  return `${sameYear ? "" : `${date.getFullYear()}\u5E74`}${date.getMonth() + 1}\u6708${date.getDate()}\u65E5 ${time}`;
}
function fmtSaved(at) {
  if (!at) return "";
  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getMonth() + 1}\u6708${date.getDate()}\u65E5 ${fmtClock(at)}`;
}
function fmtContext(n) {
  if (!Number.isFinite(Number(n))) return "";
  const value = Number(n);
  if (value >= 1e6) return `${value % 1e6 === 0 ? value / 1e6 : (value / 1e6).toFixed(1)}M`;
  return `${Math.round(value / 1e3)}K`;
}
function sourceLabel(source) {
  if (source === "live") return "\u5B9E\u65F6\u76EE\u5F55";
  if (source === "unavailable") return "\u8BFB\u53D6\u5931\u8D25";
  if (source === "none") return "\u672A\u767B\u5F55";
  return "";
}
function Svg({ children, size = 16, className, ...rest }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      className,
      ...rest
    },
    children
  );
}
function BrandMark({ size = 34 }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      src: doubao_avatar_default,
      width: size,
      height: size,
      className: "dbw-brand-mark",
      alt: "",
      "aria-hidden": "true",
      draggable: "false",
      decoding: "async"
    }
  );
}
function QrIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1.2" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1.2" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1.2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M14 14h3v3h-3zm4 4h3v3h-3zm3-4h.01M14 21h.01M21 17h.01M21 21h.01" }));
}
function ShieldIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 3 4.5 6v5.4c0 4.4 3 8.3 7.5 9.6 4.5-1.3 7.5-5.2 7.5-9.6V6L12 3Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m8.8 12 2.1 2.1 4.3-4.4" }));
}
function RefreshIcon({ size = 15, className }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size, className }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7" }));
}
function SearchIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "10.8", cy: "10.8", r: "6.8" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m16 16 4.5 4.5" }));
}
function SearchOffIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "10.8", cy: "10.8", r: "6.8" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m16 16 4.5 4.5M8.5 8.3l4.5 4.5m0-4.5-4.5 4.5" }));
}
function CheckIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m4.5 12.5 4.6 4.5L19.5 6.8" }));
}
function CloseIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m6 6 12 12M18 6 6 18" }));
}
function ExternalIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M14 4h6v6M20 4 10.5 13.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" }));
}
function ArrowRightIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" }));
}
function VerifyIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "8.7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m8.2 12.2 2.6 2.6 5-5.3" }));
}
function LogOutIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M14.5 8.2 18.3 12l-3.8 3.8M9 12h9" }));
}
function ModelsIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "3.5", y: "3.5", width: "6.8", height: "6.8", rx: "1.7" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: "13.7", y: "3.5", width: "6.8", height: "6.8", rx: "1.7" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: "3.5", y: "13.7", width: "6.8", height: "6.8", rx: "1.7" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: "13.7", y: "13.7", width: "6.8", height: "6.8", rx: "1.7" }));
}
function SlidersIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 7h9m4 0h3M4 17h3m4 0h9" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "15", cy: "7", r: "2" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "9", cy: "17", r: "2" }));
}
function PlusIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 5v14M5 12h14" }));
}
function BrowserIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2.4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 9h18M6.4 6.5h.01M9.2 6.5h.01" }));
}
function InfoIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 11v5.5M12 7.6h.01" }));
}
function KeyIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "8", cy: "15", r: "4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m11 12 9-9m-3 3 3 3m-6 0 2.5 2.5" }));
}
function ClockIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 7.5V12l3 2" }));
}
function SparkIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 3.5c.8 4.6 2.9 6.7 7.5 7.5-4.6.8-6.7 2.9-7.5 7.5-.8-4.6-2.9-6.7-7.5-7.5 4.6-.8 6.7-2.9 7.5-7.5ZM19 16.5c.3 1.6 1 2.3 2.6 2.6-1.6.3-2.3 1-2.6 2.6-.3-1.6-1-2.3-2.6-2.6 1.6-.3 2.3-1 2.6-2.6Z" }));
}
function SunIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "3.6" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2.8v2.1M12 19.1v2.1M4.9 4.9 6.4 6.4m11.2 11.2 1.5 1.5M2.8 12h2.1m14.2 0h2.1M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" }));
}
function TerminalIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2.6" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m7 9 3 3-3 3M12.5 15H17" }));
}
function Spinner({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size, className: "dbw-spin" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 3a9 9 0 1 0 9 9" }));
}
function StatusChip({ status, cli }) {
  const phase = status?.login?.phase;
  let cliLabel = "CLI \u672A\u767B\u5F55";
  let cliState = "idle";
  if (!status) {
    cliLabel = "CLI \u68C0\u6D4B\u4E2D\u2026";
    cliState = "wait";
  } else if (status.channels?.cli === false) {
    cliLabel = cli?.loggedIn ? "CLI \u5DF2\u767B\u5F55 \xB7 \u505C\u7528" : "CLI \u5DF2\u505C\u7528";
  } else if (cli?.loggedIn) {
    cliLabel = "CLI \u5DF2\u767B\u5F55";
    cliState = "ok";
  } else if (cli?.loginState === "waiting") {
    cliLabel = "CLI \u7B49\u5F85\u626B\u7801";
    cliState = "wait";
  } else if (cli?.loginState === "verifying") {
    cliLabel = "CLI \u9A8C\u8BC1\u4E2D\u2026";
    cliState = "wait";
  } else if (cli?.installed === false) {
    cliLabel = "CLI \u672A\u5B89\u88C5";
  } else if (cli?.loginState === "error") {
    cliLabel = "CLI \u9A8C\u8BC1\u5931\u8D25";
  }
  const webEnabled = status?.channels?.web !== false && status?.account?.enabled !== false;
  let webLabel = "\u7F51\u9875\u672A\u767B\u5F55";
  let webState = "idle";
  if (!status) {
    webLabel = "\u7F51\u9875\u68C0\u6D4B\u4E2D\u2026";
    webState = "wait";
  } else if (status.loggedIn) {
    webLabel = webEnabled ? "\u7F51\u9875\u5DF2\u767B\u5F55" : "\u7F51\u9875\u5DF2\u767B\u5F55 \xB7 \u505C\u7528";
    webState = webEnabled ? "ok" : "idle";
  } else if (ACTIVE_PHASES.has(phase)) {
    webLabel = phase === "starting" ? "\u7F51\u9875\u6253\u5F00\u4E2D\u2026" : phase === "waiting" ? "\u7F51\u9875\u7B49\u5F85\u626B\u7801" : "\u7F51\u9875\u9A8C\u8BC1\u4E2D\u2026";
    webState = "wait";
  } else if (status.channels?.web === false) {
    webLabel = "\u7F51\u9875\u5DF2\u505C\u7528";
  }
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-status-group", role: "group", "aria-label": "\u767B\u5F55\u72B6\u6001" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-status-chip", "data-channel": "cli", "data-state": cliState }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-status-dot" }), /* @__PURE__ */ import_react.default.createElement("span", null, cliLabel)), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-status-chip", "data-channel": "web", "data-state": webState }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-status-dot" }), /* @__PURE__ */ import_react.default.createElement("span", null, webLabel)));
}
function Switch({ checked, disabled, label, onChange }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": checked,
      "aria-label": label,
      disabled,
      className: "dbw-switch",
      onClick: () => onChange(!checked)
    },
    /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-switch-knob" })
  );
}
function QrArtwork() {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-qr-wrap", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-corner dbw-qr-corner--tl" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-corner dbw-qr-corner--tr" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-corner dbw-qr-corner--bl" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-corner dbw-qr-corner--br" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-qr-box" }, /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 25 25", className: "dbw-qr-svg" }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "0", y: "0", width: "25", height: "25", rx: "1.5", fill: "#ffffff" }), [[0, 0], [18, 0], [0, 18]].map(([x, y]) => /* @__PURE__ */ import_react.default.createElement("g", { key: `${x}-${y}` }, /* @__PURE__ */ import_react.default.createElement("rect", { x: x + 0.5, y: y + 0.5, width: "6", height: "6", rx: "1.1", fill: "none", stroke: "#111827", strokeWidth: "1.1" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: x + 2, y: y + 2, width: "3", height: "3", rx: "0.55", fill: "#111827" }))), QR_CELLS.map(([x, y]) => /* @__PURE__ */ import_react.default.createElement("rect", { key: `${x}-${y}`, x: x + 0.12, y: y + 0.12, width: "0.78", height: "0.78", rx: "0.18", fill: x % 5 === 0 && y % 3 === 0 ? "#2f6bff" : "#111827", opacity: x % 5 === 0 && y % 3 === 0 ? 0.85 : 0.86 }))), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-center" }, /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 32 })), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-scanline" })));
}
function LoginWaiting({ login, busy, onCancel }) {
  const verifying = login.phase === "verifying" || login.phase === "saving";
  const starting = login.phase === "starting";
  const browser = login.browserName || "\u6D4F\u89C8\u5668";
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-waiting", "aria-live": "polite", "data-phase": login.phase }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-waiting-visual", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-waiting-ring dbw-waiting-ring--one" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-waiting-ring dbw-waiting-ring--two" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-waiting-core" }, /* @__PURE__ */ import_react.default.createElement(QrIcon, { size: 24 }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-waiting-copy" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-eyebrow" }, starting ? "\u6B63\u5728\u51C6\u5907\u767B\u5F55\u7A97\u53E3" : verifying ? "\u6B63\u5728\u9A8C\u8BC1\u767B\u5F55\u6001" : "\u7B49\u5F85\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("h3", null, starting ? "\u6B63\u5728\u6253\u5F00\u8C46\u5305\u767B\u5F55\u7A97\u53E3\u2026" : verifying ? "\u5DF2\u62FF\u5230\u767B\u5F55\u4FE1\u606F\uFF0C\u6B63\u5728\u9A8C\u8BC1\u2026" : "\u8BF7\u5728\u767B\u5F55\u7A97\u53E3\u4E2D\u5B8C\u6210\u8C46\u5305\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("p", null, starting ? `\u6B63\u5728\u542F\u52A8\u4E00\u4E2A\u72EC\u7ACB\u7684 ${browser} \u7A97\u53E3\uFF0C\u8BF7\u7A0D\u5019\u3002` : verifying ? "\u6B63\u5728\u5411\u8C46\u5305\u6821\u9A8C\u8D26\u53F7\u5E76\u52A0\u5BC6\u4FDD\u5B58\u51ED\u636E\uFF0C\u9A6C\u4E0A\u5C31\u597D\u3002" : `\u5DF2\u5728 ${browser} \u4E2D\u6253\u5F00\u8C46\u5305\u767B\u5F55\u7A97\u53E3\u3002\u7528\u8C46\u5305 App \u626B\u63CF\u7A97\u53E3\u91CC\u7684\u4E8C\u7EF4\u7801\uFF0C\u6216\u6309\u9875\u9762\u63D0\u793A\u7528\u624B\u673A\u53F7\u767B\u5F55\u3002`), !verifying && !starting ? /* @__PURE__ */ import_react.default.createElement("ul", { className: "dbw-waiting-steps" }, /* @__PURE__ */ import_react.default.createElement("li", null, /* @__PURE__ */ import_react.default.createElement("span", null, "1"), "\u5207\u6362\u5230\u521A\u6253\u5F00\u7684\u8C46\u5305\u767B\u5F55\u7A97\u53E3"), /* @__PURE__ */ import_react.default.createElement("li", null, /* @__PURE__ */ import_react.default.createElement("span", null, "2"), "\u7528\u8C46\u5305 App \u626B\u4E00\u626B\uFF0C\u6216\u6309\u63D0\u793A\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("li", null, /* @__PURE__ */ import_react.default.createElement("span", null, "3"), "\u767B\u5F55\u6210\u529F\u540E\u9875\u9762\u4F1A\u81EA\u52A8\u66F4\u65B0\uFF0C\u65E0\u9700\u624B\u52A8\u5237\u65B0")) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-waiting-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn", onClick: onCancel, disabled: busy.cancel }, busy.cancel ? /* @__PURE__ */ import_react.default.createElement(Spinner, null) : /* @__PURE__ */ import_react.default.createElement(CloseIcon, null), busy.cancel ? "\u6B63\u5728\u53D6\u6D88\u2026" : "\u53D6\u6D88\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-waiting-hint" }, "\u767B\u5F55\u7A97\u53E3\u4F1A\u5728\u767B\u5F55\u6210\u529F\u540E\u81EA\u52A8\u5173\u95ED"))));
}
function CliCard({ cli, busy, run, error }) {
  const [confirm, setConfirm] = (0, import_react.useState)(false);
  const waiting = cli?.loginState === "waiting";
  const loggedIn = cli?.loggedIn;
  const badge = error ? "\u8FDE\u63A5\u5F02\u5E38" : !cli ? "\u6B63\u5728\u68C0\u6D4B" : !cli.installed ? "\u672A\u5B89\u88C5" : waiting ? "\u7B49\u5F85\u626B\u7801" : cli.loginState === "verifying" ? "\u6B63\u5728\u9A8C\u8BC1" : loggedIn ? "\u5DF2\u767B\u5F55" : cli.loginState === "error" ? "\u9A8C\u8BC1\u5931\u8D25" : cli.loginState === "unknown" ? "\u5F85\u9A8C\u8BC1" : "\u672A\u767B\u5F55";
  const qr = waiting && cli.qrDataUrl?.startsWith("data:image/png;base64,") ? cli.qrDataUrl : null;
  const verifying = cli?.loginState === "verifying";
  const scanning = waiting || verifying || busy === "login";
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-acp-card dbw-cli-layout", "data-state": loggedIn ? "ready" : "idle" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-top" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(TerminalIcon, { size: 18 })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-title-row" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u5B98\u65B9\u8C46\u5305 CLI", cli?.version ? ` \xB7 ${cli.version}` : ""), /* @__PURE__ */ import_react.default.createElement("span", { role: "status", className: `dbw-badge dbw-badge--${loggedIn ? "success" : "muted"}` }, badge)), /* @__PURE__ */ import_react.default.createElement("p", null, loggedIn ? "\u9009\u62E9\u300C\u672C\u673A CLI\u300D\u6A21\u578B\u5373\u53EF\u4F7F\u7528\uFF1B\u4E0E\u7F51\u9875\u7248\u72EC\u7ACB\u767B\u5F55\u3002" : "\u7528\u8C46\u5305 App \u626B\u7801\u5E76\u786E\u8BA4\uFF0C\u767B\u5F55\u540E\u81EA\u52A8\u540C\u6B65\u6A21\u578B\u3002"))), !scanning && (loggedIn || cli?.installed === false) ? loggedIn && confirm ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-side-actions dbw-cli-side-actions--confirm", role: "group", "aria-label": "\u786E\u8BA4\u9000\u51FA CLI" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u9000\u51FA\u4F1A\u505C\u6B62\u5F53\u524D CLI \u4EFB\u52A1\uFF0C\u4E0D\u5F71\u54CD\u7F51\u9875\u7248\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: !!busy, onClick: () => {
    setConfirm(false);
    run("logout");
  } }, /* @__PURE__ */ import_react.default.createElement(LogOutIcon, null), "\u786E\u8BA4\u9000\u51FA CLI"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => setConfirm(false) }, "\u53D6\u6D88")) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-side-actions", role: "group", "aria-label": "CLI \u767B\u5F55\u64CD\u4F5C" }, loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => run("refresh") }, busy === "refresh" ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 14 }) : /* @__PURE__ */ import_react.default.createElement(VerifyIcon, null), "\u9A8C\u8BC1\u767B\u5F55") : /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => run("refresh") }, busy === "refresh" ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 14 }) : /* @__PURE__ */ import_react.default.createElement(RefreshIcon, null), "\u91CD\u65B0\u68C0\u6D4B"), loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", disabled: !!busy, onClick: () => setConfirm(true) }, /* @__PURE__ */ import_react.default.createElement(LogOutIcon, null), "\u9000\u51FA CLI") : null) : null), cli && !cli.installed ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-commands" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5728\u7EC8\u7AEF\u5B89\u88C5\u540E\u91CD\u65B0\u68C0\u6D4B\uFF1A"), /* @__PURE__ */ import_react.default.createElement("code", null, "npm i -g @bytedance/doubao-cli")) : null, error || cli?.error ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-error", role: "alert" }, error || cli.error) : null, loggedIn && /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-note" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), "DSH \u7CFB\u7EDF\u63D0\u793A\u8986\u76D6 CLI \u9ED8\u8BA4\u63D0\u793A\uFF1B\u539F\u751F\u53EA\u8BFB\u641C\u7D22\u7531 CLI \u6267\u884C\uFF0C\u9700\u5BA1\u6279\u64CD\u4F5C\u4ECD\u62D2\u7EDD\uFF0CDSH \u5DE5\u5177\u7ECF\u53CD\u5411 MCP \u6865\u6267\u884C\u3002")), scanning ? /* @__PURE__ */ import_react.default.createElement("aside", { className: "dbw-cli-qr", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-qr-frame" }, qr ? /* @__PURE__ */ import_react.default.createElement("img", { src: qr, alt: "\u5B98\u65B9\u8C46\u5305 CLI \u767B\u5F55\u4E8C\u7EF4\u7801", draggable: false }) : /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 24 })), /* @__PURE__ */ import_react.default.createElement("strong", null, verifying ? "\u6B63\u5728\u786E\u8BA4\u767B\u5F55\u2026" : qr ? "\u8BF7\u7528\u8C46\u5305 App \u626B\u7801\u786E\u8BA4" : "\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u4E8C\u7EF4\u7801\u2026"), !verifying && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", disabled: !!busy, onClick: () => run("cancel") }, "\u53D6\u6D88\u767B\u5F55")) : error ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn", onClick: () => run(), disabled: !!busy }, "\u91CD\u65B0\u8FDE\u63A5") : cli?.installed && !loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", disabled: !!busy, onClick: () => run("login") }, /* @__PURE__ */ import_react.default.createElement(QrIcon, null), "\u626B\u7801\u767B\u5F55 CLI") : null);
}
function CookieForm({ value, onChange, onSubmit, onClose, busy, error }) {
  return /* @__PURE__ */ import_react.default.createElement("form", { className: "dbw-cookie-form", onSubmit: (event) => {
    event.preventDefault();
    onSubmit();
  } }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "dbw-cookie-input", className: "dbw-cookie-label" }, "\u7C98\u8D34\u8C46\u5305\u7F51\u9875 Cookie"), /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      id: "dbw-cookie-input",
      className: "dbw-textarea",
      rows: 3,
      spellCheck: false,
      autoComplete: "off",
      value,
      onChange: (event) => onChange(event.target.value),
      placeholder: "sessionid=...; \u5176\u4ED6 doubao.com Cookie",
      disabled: busy
    }
  ), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-hint" }, "\u5728\u6D4F\u89C8\u5668\u767B\u5F55 doubao.com \u540E\uFF0C\u4ECE\u5F00\u53D1\u8005\u5DE5\u5177 \u2192 \u7F51\u7EDC\u8BF7\u6C42 \u2192 Cookie \u8BF7\u6C42\u5934\u590D\u5236\u5B8C\u6574\u5185\u5BB9\u3002Cookie \u53EA\u63D0\u4EA4\u5230\u672C\u673A DSH \u4E3B\u8FDB\u7A0B\uFF0C\u4E0D\u4F1A\u56DE\u663E\u6216\u4FDD\u5B58\u5230\u6D4F\u89C8\u5668\u5B58\u50A8\u3002"), error ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-inline-error", role: "alert" }, error) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-form-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "submit", className: "dbw-btn dbw-btn--primary", disabled: busy || !value.trim() }, busy ? /* @__PURE__ */ import_react.default.createElement(Spinner, null) : /* @__PURE__ */ import_react.default.createElement(KeyIcon, null), busy ? "\u6B63\u5728\u9A8C\u8BC1\u2026" : "\u9A8C\u8BC1\u5E76\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--ghost", onClick: onClose, disabled: busy }, "\u6536\u8D77")));
}
function Onboarding({ login, busy, showCookie, setShowCookie, cookie, setCookie, cookieError, onSubmitCookie, onLogin, onCancel, onImportBrowser, onImportDesktop }) {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, login.phase === "failed" && login.error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u767B\u5F55\u6CA1\u6709\u5B8C\u6210"), /* @__PURE__ */ import_react.default.createElement("p", null, login.error))) : null, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-hero" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-art" }, /* @__PURE__ */ import_react.default.createElement(QrArtwork, null), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-qr-caption" }, "\u771F\u5B9E\u4E8C\u7EF4\u7801\u5C06\u5728\u8C46\u5305\u767B\u5F55\u7A97\u53E3\u4E2D\u663E\u793A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-copy" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-eyebrow" }, "DOUBAO WORK \xB7 \u8BA2\u9605\u989D\u5EA6"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u7528\u8C46\u5305 App \u626B\u4E00\u626B\uFF0C\u767B\u5F55\u8C46\u5305\u5DE5\u4F5C"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-hero-desc" }, "\u767B\u5F55\u540E\u5373\u53EF\u7528\u8BA2\u9605\u79EF\u5206\u5728 DSH \u4E2D\u76F4\u63A5\u8C03\u7528\u8C46\u5305\u3001DeepSeek\u3001Kimi\u3001GLM \u7B49\u6A21\u578B\u3002\u51ED\u636E\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u4E3B\u8FDB\u7A0B\u91CC\uFF0C\u7531\u7CFB\u7EDF\u52A0\u5BC6\u4FDD\u62A4\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary dbw-btn--lg", onClick: onLogin, disabled: busy.login }, busy.login ? /* @__PURE__ */ import_react.default.createElement(Spinner, null) : /* @__PURE__ */ import_react.default.createElement(QrIcon, { size: 18 }), busy.login ? "\u6B63\u5728\u6253\u5F00\u767B\u5F55\u7A97\u53E3\u2026" : login.phase === "failed" ? "\u91CD\u65B0\u626B\u7801\u767B\u5F55" : "\u626B\u7801\u767B\u5F55\u8C46\u5305"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--ghost dbw-btn--lg", onClick: () => setShowCookie(!showCookie), "aria-expanded": showCookie }, /* @__PURE__ */ import_react.default.createElement(KeyIcon, null), " \u7C98\u8D34 Cookie")), showCookie ? /* @__PURE__ */ import_react.default.createElement(
    CookieForm,
    {
      value: cookie,
      onChange: setCookie,
      onSubmit: onSubmitCookie,
      onClose: () => setShowCookie(false),
      busy: busy.cookie,
      error: cookieError
    }
  ) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-trust" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 14 }), " \u51ED\u636E\u4EC5\u5B58\u672C\u673A"), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(SparkIcon, { size: 14 }), " \u65E0\u9700 API Key"), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(ClockIcon, { size: 14 }), " \u767B\u5F55\u540E\u5B9E\u65F6\u8BFB\u53D6\u989D\u5EA6")))), /* @__PURE__ */ import_react.default.createElement("ol", { className: "dbw-steps", "aria-label": "\u767B\u5F55\u6B65\u9AA4" }, /* @__PURE__ */ import_react.default.createElement("li", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-step-number" }, "01"), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u70B9\u51FB\u300C\u626B\u7801\u767B\u5F55\u8C46\u5305\u300D"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u6253\u5F00\u4E00\u4E2A\u72EC\u7ACB\u7684\u8C46\u5305\u767B\u5F55\u7A97\u53E3\uFF0C\u4E0D\u5F71\u54CD\u4F60\u73B0\u6709\u7684\u6D4F\u89C8\u5668\u3002"))), /* @__PURE__ */ import_react.default.createElement("li", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-step-number" }, "02"), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u7528\u8C46\u5305 App \u626B\u7801\u6216\u6309\u63D0\u793A\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u767B\u5F55\u7A97\u53E3\u652F\u6301\u8C46\u5305 App \u626B\u7801\uFF0C\u4E5F\u652F\u6301\u624B\u673A\u53F7 / \u9A8C\u8BC1\u7801\u767B\u5F55\u3002"))), /* @__PURE__ */ import_react.default.createElement("li", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-step-number" }, "03"), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u81EA\u52A8\u4FDD\u5B58\uFF0C\u56DE\u5230\u5BF9\u8BDD\u5F00\u59CB\u4F7F\u7528"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u767B\u5F55\u6210\u529F\u540E\u672C\u9875\u4F1A\u663E\u793A\u8D26\u53F7\u3001\u771F\u5B9E\u79EF\u5206\u989D\u5EA6\u548C\u8D26\u53F7\u53EF\u7528\u7684\u6A21\u578B\u3002")))), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-other" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-other-copy" }, /* @__PURE__ */ import_react.default.createElement("h4", null, /* @__PURE__ */ import_react.default.createElement(BrowserIcon, { size: 16 }), " \u5DF2\u7ECF\u6709\u767B\u5F55\u6001\uFF1F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u4E5F\u53EF\u4EE5\u4ECE\u672C\u673A\u5DF2\u5F00\u542F\u8C03\u8BD5\u7AEF\u53E3\u7684 Chrome / Edge\uFF0C\u6216\u5DF2\u767B\u5F55\u7684\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u8BFB\u53D6\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-other-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onImportBrowser, disabled: busy.browserImport }, busy.browserImport ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 14 }) : /* @__PURE__ */ import_react.default.createElement(BrowserIcon, { size: 14 }), busy.browserImport ? "\u8BFB\u53D6\u4E2D\u2026" : "\u4ECE\u672C\u673A\u6D4F\u89C8\u5668\u8BFB\u53D6"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onImportDesktop, disabled: busy.desktopImport }, busy.desktopImport ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 14 }) : /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 14 }), busy.desktopImport ? "\u8BFB\u53D6\u4E2D\u2026" : "\u4ECE\u8C46\u5305\u5BA2\u6237\u7AEF\u8BFB\u53D6"))), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-security-line" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), " \u672C\u5730\u52A0\u5BC6\u4FDD\u7BA1\u5E93 \xB7 Cookie \u4E0D\u4F1A\u8FD4\u56DE\u7ED9\u754C\u9762 \xB7 \u4E0D\u7ECF\u8FC7\u4EFB\u4F55\u7B2C\u4E09\u65B9\u4E2D\u8F6C\u670D\u52A1\u5668"));
}
function UsageCard({ rows = [], refresh, busy, linked, channel = "cli" }) {
  const total = (key) => rows.reduce((sum, row) => sum + row[key], 0).toLocaleString("zh-CN");
  const title = channel === "cli" ? "CLI \u672C\u6B21\u7528\u91CF" : "\u7F51\u9875\u7248\u672C\u6B21\u7528\u91CF";
  const note = channel === "cli" ? linked ? "\u672C\u6B21\u542F\u52A8\u4EE5\u6765\u7684 CLI \u672C\u5730\u7EDF\u8BA1\uFF0C\u542B\u4F30\u7B97\uFF1B\u540C\u8D26\u53F7\u8BA2\u9605\u989D\u5EA6\u89C1\u300C\u7F51\u9875\u7248\u300D\u3002" : "\u672C\u6B21\u542F\u52A8\u4EE5\u6765\u7684 CLI \u672C\u5730\u7EDF\u8BA1\uFF0C\u542B\u4F30\u7B97\uFF1BCLI \u4E0D\u63D0\u4F9B\u8BA2\u9605\u4F59\u989D\u3002" : "\u672C\u6B21\u542F\u52A8\u4EE5\u6765\u7684\u7F51\u9875\u7248\u672C\u5730\u7EDF\u8BA1\uFF0C\u542B\u4F30\u7B97\uFF1B\u4EC5\u5BF9\u5E94\u5F53\u524D\u7F51\u9875\u8D26\u53F7\u3002";
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-usage-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, title), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, note)), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { className: "dbw-btn dbw-btn--small", type: "button", onClick: refresh, disabled: busy, "aria-label": `\u5237\u65B0${title}` }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { className: busy ? "dbw-spin" : void 0 }), "\u5237\u65B0"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-usage-metrics" }, [["requests", "\u6A21\u578B\u8BF7\u6C42"], ["input", "\u8F93\u5165 tokens"], ["output", "\u8F93\u51FA tokens"]].map(([key, label]) => /* @__PURE__ */ import_react.default.createElement("div", { key }, /* @__PURE__ */ import_react.default.createElement("span", null, label), /* @__PURE__ */ import_react.default.createElement("strong", null, total(key))))), rows.length > 0 && /* @__PURE__ */ import_react.default.createElement("details", { className: "dbw-disclosure dbw-usage" }, /* @__PURE__ */ import_react.default.createElement("summary", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-disclosure-title" }, "\u6309\u6A21\u578B\u67E5\u770B"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-disclosure-meta" }, rows.length, " \u4E2A\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-disclosure-chevron" }, /* @__PURE__ */ import_react.default.createElement(CliChevron, null))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-disclosure-body" }, rows.map((row) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-usage-row", key: row.model }, /* @__PURE__ */ import_react.default.createElement("span", null, row.model), /* @__PURE__ */ import_react.default.createElement("span", null, row.requests, " \u6B21 \xB7 ", row.estimated ? "\u7EA6 " : "", (row.input + row.output).toLocaleString(), " tokens"))))));
}
function UsageTab({ cli, loggedIn, linked, busy, refreshCli, refreshWeb }) {
  const cliRows = cli?.usage ?? [];
  const webRows = cli?.webUsage ?? [];
  const showCli = Boolean(cli?.loggedIn || cliRows.length);
  const showWeb = Boolean(loggedIn || webRows.length);
  if (!showCli && !showWeb) {
    return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u767B\u5F55\u540E\u67E5\u770B\u672C\u5730\u7528\u91CF"), /* @__PURE__ */ import_react.default.createElement("p", null, "CLI \u4E0E\u7F51\u9875\u7248\u5404\u81EA\u7EDF\u8BA1\u672C\u6B21\u542F\u52A8\u4EE5\u6765\u7684\u8BF7\u6C42\u4E0E tokens\u3002")));
  }
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-usage-page" }, showCli ? /* @__PURE__ */ import_react.default.createElement(UsageCard, { rows: cliRows, channel: "cli", linked, busy: busy === "cli", refresh: refreshCli }) : null, showWeb ? /* @__PURE__ */ import_react.default.createElement(UsageCard, { rows: webRows, channel: "web", linked, busy: busy === "web", refresh: refreshWeb }) : null);
}
function AccountCard({ account, accounts, busy, confirmLogout, setConfirmLogout, onLogin, onLogout, onManage, onAccess }) {
  const [remove, setRemove] = (0, import_react.useState)(null);
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-accounts" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-text" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-name-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-account-name" }, account.name), /* @__PURE__ */ import_react.default.createElement("span", { className: `dbw-badge dbw-badge--${account.enabled === false ? "muted" : "success"}` }, account.enabled === false ? "\u5F53\u524D \xB7 \u5DF2\u505C\u7528" : "\u5F53\u524D\u8D26\u53F7")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-meta" }, "UID ", account.maskedUid, " \xB7 \u767B\u5F55\u4E8E ", fmtSaved(account.savedAt)))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-actions" }, /* @__PURE__ */ import_react.default.createElement(Switch, { checked: account.enabled !== false, label: `\u542F\u7528 ${account.name}`, disabled: busy.account || busy.logout || busy.login, onChange: (enabled) => onAccess("account", enabled, account.uid) }), confirmLogout ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-confirm", role: "group", "aria-label": "\u786E\u8BA4\u9000\u51FA\u767B\u5F55" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u9000\u51FA\u540E\u9700\u91CD\u65B0\u626B\u7801\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", onClick: onLogout, disabled: busy.logout }, busy.logout ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 13 }) : /* @__PURE__ */ import_react.default.createElement(LogOutIcon, { size: 14 }), busy.logout ? "\u9000\u51FA\u4E2D\u2026" : "\u786E\u8BA4\u9000\u51FA"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: () => setConfirmLogout(false), disabled: busy.logout }, "\u53D6\u6D88")) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onLogin, disabled: busy.login }, busy.login ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 13 }) : /* @__PURE__ */ import_react.default.createElement(PlusIcon, null), busy.login ? "\u6B63\u5728\u6253\u5F00\u2026" : "\u6DFB\u52A0\u8D26\u53F7"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: () => setConfirmLogout(true), disabled: busy.logout }, /* @__PURE__ */ import_react.default.createElement(LogOutIcon, null), "\u9000\u51FA\u767B\u5F55")))), (accounts || []).filter((a) => a.uid !== account.uid).map((a) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-saved", key: a.uid }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, a.name), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-sub" }, "UID ", a.maskedUid)), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-actions" }, /* @__PURE__ */ import_react.default.createElement(Switch, { checked: a.enabled !== false, label: `\u542F\u7528 ${a.name}`, disabled: busy.account || busy.logout || busy.login, onChange: (enabled) => onAccess("account", enabled, a.uid) }), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: busy.account || busy.login || a.enabled === false && remove !== a.uid, onClick: () => remove === a.uid ? setRemove(null) : onManage("switch", a.uid) }, remove === a.uid ? "\u53D6\u6D88" : a.enabled === false ? "\u5DF2\u505C\u7528" : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(ArrowRightIcon, { size: 13 }), "\u5207\u6362")), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: busy.account || busy.login, onClick: () => remove === a.uid ? onManage("remove", a.uid) : setRemove(a.uid) }, remove === a.uid ? "\u786E\u8BA4\u79FB\u9664" : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(CloseIcon, { size: 12 }), "\u79FB\u9664"))))));
}
function QuotaRow({ item }) {
  if (item.kind === "checkin") {
    const text2 = item.checkin?.text || item.display || "\u6BCF\u65E5\u7B7E\u5230";
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-row dbw-quota-row--checkin" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-row-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-name" }, /* @__PURE__ */ import_react.default.createElement(SunIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u6BCF\u65E5\u7B7E\u5230")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-checkin-pill" }, text2)), item.checkin?.note ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-quota-note" }, item.checkin.note) : null);
  }
  const used = typeof item.used === "number" && Number.isFinite(item.used) ? Math.max(0, Math.min(100, item.used)) : null;
  const reset = item.resetsAt ? `\u91CD\u7F6E ${fmtDateTime(item.resetsAt)}` : item.runsOutAt ? `\u5230\u671F ${fmtDateTime(item.runsOutAt)}` : "";
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-row", "data-aside": item.aside ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-row-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-name" }, /* @__PURE__ */ import_react.default.createElement("span", null, item.name || "\u989D\u5EA6"), item.aside ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--muted" }, "\u5907\u7528\u989D\u5EA6") : null), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-quota-display" }, used != null ? `\u5269\u4F59 ${Math.round(100 - used)}%` : item.display || "")), used !== null ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-progress", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(100 - used), "aria-label": `${item.name || "\u989D\u5EA6"}\u5269\u4F59\u6BD4\u4F8B` }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-progress-fill", style: { width: `${100 - used}%` }, "data-high": used >= 85 ? "true" : void 0 })) : null, item.usedNote || reset || item.note || used != null ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-foot" }, /* @__PURE__ */ import_react.default.createElement("span", null, [used != null && item.display && `\u5DF2\u7528 ${item.display}`, item.usedNote || item.note].filter(Boolean).join(" \xB7 ")), reset ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-quota-reset" }, /* @__PURE__ */ import_react.default.createElement(ClockIcon, { size: 12 }), " ", reset) : null) : null);
}
function QuotaCard({ quota, loading, error, onRefresh, linked }) {
  const hasData = quota && quota.ok !== false;
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-quota-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u8BA2\u9605\u989D\u5EA6", linked ? " \xB7 \u4E0E CLI \u540C\u8D26\u53F7" : ""), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, hasData ? [quota.plan, quota.user ? `\u8D26\u53F7 ${quota.user}` : "", quota.until ? `\u6709\u6548\u81F3 ${fmtDateTime(quota.until)}` : ""].filter(Boolean).join(" \xB7 ") || "\u5B9E\u65F6\u8BFB\u53D6\u81EA\u8C46\u5305\u5DE5\u4F5C" : "\u767B\u5F55\u7F51\u9875\u7248\u540E\u53EF\u8BFB\u53D6\u8BA2\u9605\u79EF\u5206\u3001\u6D3B\u52A8\u8D60\u9001\u989D\u5EA6\u4E0E\u7B7E\u5230\u72B6\u6001\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, hasData && quota.fetchedAt ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-updated" }, "\u66F4\u65B0\u4E8E ", fmtClock(quota.fetchedAt)) : null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onRefresh, disabled: loading }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { size: 14, className: loading ? "dbw-spin" : void 0 }), loading ? "\u5237\u65B0\u4E2D\u2026" : "\u5237\u65B0"))), error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error dbw-alert--compact", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, error)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: onRefresh, disabled: loading }, "\u91CD\u8BD5")) : null, loading && !hasData ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-list", "aria-label": "\u6B63\u5728\u8BFB\u53D6\u989D\u5EA6" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--short" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--short" }))) : hasData ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, quota.windows && quota.windows.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-list" }, quota.windows.map((item, index) => /* @__PURE__ */ import_react.default.createElement(QuotaRow, { key: `${item.kind || "quota"}-${item.name || index}-${index}`, item }))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u6682\u65F6\u6CA1\u6709\u53EF\u7528\u989D\u5EA6\u4FE1\u606F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u8D26\u53F7\u53EF\u80FD\u8FD8\u6CA1\u6709\u8BA2\u9605\u6216\u6D3B\u52A8\u989D\u5EA6\u3002\u53EF\u4EE5\u7A0D\u540E\u70B9\u51FB\u5237\u65B0\uFF0C\u6216\u5728\u8C46\u5305\u7535\u8111\u7248\u786E\u8BA4\u8D26\u53F7\u72B6\u6001\u3002"))), quota.warning ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, quota.warning) : null) : quota && quota.ok === false ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u989D\u5EA6\u6682\u65F6\u4E0D\u53EF\u7528"), /* @__PURE__ */ import_react.default.createElement("p", null, quota.error || "\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"))) : null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, "\u989D\u5EA6\u6765\u81EA\u7F51\u9875\u8D26\u53F7\uFF1B\u6BCF\u65E5\u7B7E\u5230\u53EA\u8BFB\u5C55\u793A\uFF0C\u9886\u53D6\u8BF7\u5728\u8C46\u5305\u7535\u8111\u7248\u64CD\u4F5C\u3002"));
}
function QuickStartCard({ modelsMeta, models, modelsLoading, onRefreshModels, onOpenModels, channel = "cli" }) {
  const enabled = (models ?? []).filter((model) => !model.hidden);
  const featured = enabled.slice(0, 3);
  const isCli = channel === "cli";
  const label = isCli ? "CLI" : "\u7F51\u9875\u7248";
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-quick-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, label, "\u53EF\u7528\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, isCli ? "\u5728\u5BF9\u8BDD\u4E2D\u9009\u62E9\u5E26\u300C\u672C\u673A CLI\u300D\u6807\u8BB0\u7684\u6A21\u578B\u5373\u53EF\u4F7F\u7528\u3002" : "\u5728\u5BF9\u8BDD\u4E2D\u9009\u62E9\u8C46\u5305\u5DE5\u4F5C\u7684\u7F51\u9875\u7248\u6A21\u578B\u5373\u53EF\u4F7F\u7528\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: onRefreshModels, disabled: modelsLoading }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { size: 14, className: modelsLoading ? "dbw-spin" : void 0 }), "\u5237\u65B0"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onOpenModels }, /* @__PURE__ */ import_react.default.createElement(ModelsIcon, { size: 14 }), "\u67E5\u770B\u5168\u90E8 ", /* @__PURE__ */ import_react.default.createElement(ArrowRightIcon, { size: 13 })))), modelsLoading && !models ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-list" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--short" }))) : featured.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quick-models" }, featured.map((model) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quick-model", key: model.id }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, model.name), /* @__PURE__ */ import_react.default.createElement("span", null, "\u4E0A\u4E0B\u6587 ", fmtContext(model.contextWindow))), model.rate ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-rate", "data-hot": model.rate === "0.01x" || model.rate === "\u514D\u8D39" ? "true" : void 0 }, model.rate) : null))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty dbw-empty--compact" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, enabled.length === 0 ? modelsMeta?.source === "unavailable" ? "\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5230\u300C\u6A21\u578B\u300D\u6807\u7B7E\u9875\u5237\u65B0\u91CD\u8BD5\u3002" : `${label}\u6682\u65E0\u5DF2\u542F\u7528\u6A21\u578B\uFF0C\u8BF7\u5230\u300C\u6A21\u578B\u300D\u6807\u7B7E\u9875\u5F00\u542F\u3002` : `\u8FD8\u6CA1\u6709\u542F\u7528\u4EFB\u4F55 ${label} \u6A21\u578B\uFF0C\u8BF7\u5230\u300C\u6A21\u578B\u300D\u6807\u7B7E\u9875\u5F00\u542F\u3002`))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quick-foot" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5DF2\u542F\u7528 ", enabled.length, " \u4E2A", isCli ? " CLI" : "\u7F51\u9875\u7248", "\u6A21\u578B"), sourceLabel(modelsMeta?.source) ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--muted" }, sourceLabel(modelsMeta.source)) : null));
}
function ModelListItem({ model, busy, selected, onSelect, onToggle }) {
  const acp = model.transport === "acp";
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-item", "data-selected": selected ? "true" : void 0, "data-hidden": model.hidden ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-model-pick", "aria-pressed": selected, onClick: onSelect }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-model-name-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-model-name" }, model.name), model.rate ? acp ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--accent" }, "CLI") : /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-rate", "data-hot": model.rate === "0.01x" || model.rate === "\u514D\u8D39" ? "true" : void 0 }, model.rate) : null), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-model-item-meta" }, fmtContext(model.contextWindow), " \xB7 ", acp ? "\u672C\u673A CLI" : "\u7F51\u9875\u7248", model.hidden ? " \xB7 \u5DF2\u7981\u7528" : "")), /* @__PURE__ */ import_react.default.createElement(Switch, { checked: !model.hidden, disabled: Boolean(busy), label: `\u542F\u7528 ${model.name}`, onChange: (checked) => onToggle(model, !checked) }));
}
var LIMIT_PRESETS_K = [[128, 16], [256, 32], [500, 64], [1e3, 128]];
function ModelLimitsEditor({ model, saving, onCancel, onSave }) {
  const acp = model.transport === "acp";
  const [contextK, setContextK] = (0, import_react.useState)(String(Math.max(1, Math.round((model.contextWindow || 0) / 1e3))));
  const [maxTokens, setMaxTokens] = (0, import_react.useState)(model.maxTokens ? String(model.maxTokens) : "");
  const [error, setError] = (0, import_react.useState)("");
  const applyPreset = (windowK, outputK) => {
    const output = outputK * 1e3;
    setContextK(String(windowK));
    setMaxTokens(output == null ? "" : String(output));
    setError("");
    void onSave({ contextWindow: windowK * 1e3, maxTokens: output });
  };
  const submit = (event) => {
    event.preventDefault();
    const k = Number(contextK);
    if (!Number.isInteger(k) || k < 4 || k > 4e3) {
      setError("\u4E0A\u4E0B\u6587\u7A97\u53E3\u9700\u4E3A 4 \u5230 4000 K\uFF08\u5373 4K\u20134M tokens\uFF09\u4E4B\u95F4\u7684\u6574\u6570\u3002");
      return;
    }
    let output = null;
    if (String(maxTokens).trim() !== "") {
      const n = Number(maxTokens);
      if (!Number.isInteger(n) || n < 64 || n > 1e6) {
        setError("\u6700\u5927\u8F93\u51FA\u9700\u4E3A 64 \u5230 1,000,000 tokens \u4E4B\u95F4\u7684\u6574\u6570\uFF1B\u7559\u7A7A\u8868\u793A\u4F7F\u7528\u4E0A\u6E38\u9ED8\u8BA4\u3002");
        return;
      }
      output = n;
    }
    setError("");
    void onSave({ contextWindow: k * 1e3, maxTokens: output });
  };
  const reset = () => {
    setError("");
    void onSave({ contextWindow: null, maxTokens: null });
  };
  return /* @__PURE__ */ import_react.default.createElement("form", { className: "dbw-limits-editor", id: `dbw-limits-${model.id}`, onSubmit: submit }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-head" }, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u4E0A\u4E0B\u6587\u4E0E\u8F93\u51FA"), /* @__PURE__ */ import_react.default.createElement("span", null, acp ? "CLI \u4E0D\u8BBE\u786C\u4E0A\u9650\uFF0C\u503C\u4E3A DSH \u9884\u7B97\u4E0E\u672C\u8F6E\u63D0\u793A\u3002" : "\u4EC5\u8C03\u6574 DSH \u9884\u7B97\u4E0E\u4E0A\u6E38 max_tokens\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-presets", role: "group", "aria-label": `${model.name} \u5FEB\u6377\u8BBE\u7F6E` }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-limit-label" }, "\u5FEB\u6377\u9884\u8BBE\uFF08\u4E0A\u4E0B\u6587 / \u8F93\u51FA\uFF09"), LIMIT_PRESETS_K.map(([windowK, outputK]) => /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      key: windowK,
      type: "button",
      className: "dbw-btn dbw-btn--small",
      disabled: saving,
      onClick: () => applyPreset(windowK, outputK)
    },
    windowK,
    "K / ",
    outputK,
    "K"
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-grid" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "dbw-limit-field" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-limit-label" }, "\u4E0A\u4E0B\u6587\u7A97\u53E3"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-input-affix" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "number",
      inputMode: "numeric",
      min: 4,
      max: 4e3,
      step: 1,
      value: contextK,
      disabled: saving,
      onChange: (event) => setContextK(event.target.value),
      "aria-label": `${model.name} \u4E0A\u4E0B\u6587\u7A97\u53E3\uFF0C\u5355\u4F4D\u5343 tokens`
    }
  ), /* @__PURE__ */ import_react.default.createElement("em", null, "K tokens")), /* @__PURE__ */ import_react.default.createElement("small", null, "\u9ED8\u8BA4 ", fmtContext(model.defaultContextWindow), "\u3002")), /* @__PURE__ */ import_react.default.createElement("label", { className: "dbw-limit-field" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-limit-label" }, "\u6700\u5927\u8F93\u51FA\uFF08", acp ? "CLI \u8F6F\u9884\u7B97" : "max_tokens", "\uFF09"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-input-affix" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "number",
      inputMode: "numeric",
      min: 64,
      max: 1e6,
      step: 1,
      value: maxTokens,
      placeholder: "\u4F7F\u7528\u4E0A\u6E38\u9ED8\u8BA4",
      disabled: saving,
      onChange: (event) => setMaxTokens(event.target.value),
      "aria-label": `${model.name} \u6700\u5927\u8F93\u51FA tokens`
    }
  ), /* @__PURE__ */ import_react.default.createElement("em", null, "tokens")), /* @__PURE__ */ import_react.default.createElement("small", null, "\u7559\u7A7A\u6062\u590D\u9ED8\u8BA4\u3002"))), error ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-inline-error", role: "alert" }, error) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "submit", className: "dbw-btn dbw-btn--primary dbw-btn--small", disabled: saving }, saving ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 13 }) : /* @__PURE__ */ import_react.default.createElement(CheckIcon, { size: 13 }), saving ? "\u4FDD\u5B58\u4E2D\u2026" : "\u4FDD\u5B58\u8BBE\u7F6E"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: onCancel, disabled: saving }, "\u53D6\u6D88"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "dbw-link-btn dbw-reset-link",
      onClick: reset,
      disabled: saving || !model.contextOverridden && !model.maxTokensOverridden
    },
    "\u6062\u590D\u4E0A\u6E38\u9ED8\u8BA4"
  )));
}
function ModelsTab({ status, cli, modelsMeta, models, loading, error, busyModel, onRefresh, onToggle, onSaveLimits, onTab, onBatch }) {
  const [query, setQuery] = (0, import_react.useState)("");
  const [source, setSource] = (0, import_react.useState)("all");
  const [selectedId, setSelectedId] = (0, import_react.useState)(null);
  const [editingId, setEditingId] = (0, import_react.useState)(null);
  const list = models ?? [];
  const filtered = (0, import_react.useMemo)(() => {
    const q = query.trim().toLowerCase();
    return list.filter((m) => (source === "all" || (m.transport === "acp" ? "cli" : "web") === source) && `${m.name || ""} ${m.id || ""} ${m.acpModelId || ""}`.toLowerCase().includes(q));
  }, [list, query, source]);
  (0, import_react.useEffect)(() => {
    if (!filtered.length) {
      if (selectedId !== null) setSelectedId(null);
      return;
    }
    if (!filtered.some((model) => model.id === selectedId)) {
      setSelectedId(filtered[0].id);
      setEditingId(null);
    }
  }, [filtered, selectedId]);
  const selected = filtered.find((model) => model.id === selectedId) ?? null;
  const bulk = async (enabled) => {
    await onBatch(filtered.map((model) => model.id), enabled);
  };
  const enabledCount = list.filter((m) => !m.hidden).length;
  if (status && cli && !loading && !error && !cli.loggedIn && !status.loggedIn && list.length === 0) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-tab-panel" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-models-locked" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-locked-art" }, /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 42 })), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u767B\u5F55\u540E\u81EA\u52A8\u8BFB\u53D6\u4F60\u7684\u6A21\u578B\u76EE\u5F55"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u63A8\u8350\u4F7F\u7528\u5B98\u65B9\u8C46\u5305 CLI\uFF0C\u4E5F\u53EF\u4EE5\u5355\u72EC\u767B\u5F55\u7F51\u9875\u7248\u3002\u4E24\u4E2A\u901A\u9053\u7684\u6A21\u578B\u6309\u8D26\u53F7\u5206\u522B\u8BFB\u53D6\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", onClick: () => onTab("overview") }, /* @__PURE__ */ import_react.default.createElement(QrIcon, { size: 16 }), " \u524D\u5F80\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-models-locked-hint" }, "\u767B\u5F55\u6210\u529F\u540E\u6A21\u578B\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u548C\u5BF9\u8BDD\u7684\u6A21\u578B\u9009\u62E9\u5668\u4E2D\u3002")), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-models-locked-note" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), " \u6A21\u578B\u76EE\u5F55\u53EA\u6765\u81EA\u5F53\u524D\u8D26\u53F7\u7684\u8C46\u5305\u5DE5\u4F5C\u5B9E\u65F6\u8FD4\u56DE\u4E0E\u672C\u673A CLI\uFF0C\u4E0D\u4F7F\u7528\u5199\u6B7B\u5217\u8868\u3002")));
  }
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-tab-panel" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-models-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head dbw-card-head--models" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-title-with-meta" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u6A21\u578B"), sourceLabel(modelsMeta?.source) ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--muted" }, sourceLabel(modelsMeta.source)) : null), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u5DE6\u4FA7\u542F\u7528\u6A21\u578B\uFF0C\u53F3\u4FA7\u6309\u9700\u8C03\u6574\u4E0A\u4E0B\u6587\u4E0E\u8F93\u51FA\u9884\u7B97\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-models-count" }, "\u5DF2\u542F\u7528 ", /* @__PURE__ */ import_react.default.createElement("strong", null, enabledCount), " / ", list.length), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onRefresh, disabled: loading }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { size: 14, className: loading ? "dbw-spin" : void 0 }), loading ? "\u5237\u65B0\u4E2D\u2026" : "\u5237\u65B0\u76EE\u5F55"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-toolbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-search" }, /* @__PURE__ */ import_react.default.createElement(SearchIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("input", { type: "search", value: query, onChange: (event) => setQuery(event.target.value), placeholder: "\u641C\u7D22\u6A21\u578B\u540D\u79F0\u6216 ID", "aria-label": "\u641C\u7D22\u6A21\u578B", autoComplete: "off" }), query ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-search-clear", onClick: () => setQuery(""), "aria-label": "\u6E05\u7A7A\u641C\u7D22" }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, { size: 12 })) : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-source-filter", role: "group", "aria-label": "\u6A21\u578B\u6765\u6E90" }, Object.entries({ all: "\u5168\u90E8", cli: "CLI", web: "\u7F51\u9875\u7248" }).map(([id, label]) => /* @__PURE__ */ import_react.default.createElement("button", { type: "button", key: id, className: "dbw-source-btn", "aria-pressed": source === id, onClick: () => setSource(id) }, label))), modelsMeta?.updatedAt && !loading ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-updated" }, "\u66F4\u65B0\u4E8E ", fmtClock(modelsMeta.updatedAt)) : null), error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error dbw-alert--compact", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, error)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: onRefresh, disabled: loading }, "\u91CD\u8BD5")) : null, loading && list.length === 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-list dbw-skeleton-list--models", "aria-label": "\u6B63\u5728\u8BFB\u53D6\u6A21\u578B\u76EE\u5F55" }, [0, 1, 2, 3].map((i) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row", key: i }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--sub" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--switch" })))) : !loading && list.length === 0 && !error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, modelsMeta?.source === "unavailable" ? "\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u6682\u4E0D\u53EF\u7528" : "\u8D26\u53F7\u6682\u672A\u8FD4\u56DE\u53EF\u7528\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("p", null, modelsMeta?.warning || "\u70B9\u51FB\u300C\u5237\u65B0\u300D\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8D26\u53F7\u7684\u6A21\u578B\u76EE\u5F55\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onRefresh, disabled: loading }, "\u91CD\u65B0\u8BFB\u53D6\u6A21\u578B\u76EE\u5F55"))) : filtered.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-workspace" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-side" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-listhead" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u6A21\u578B\u5217\u8868 ", /* @__PURE__ */ import_react.default.createElement("small", null, filtered.length)), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !filtered.length || !!busyModel || loading, onClick: () => {
    void bulk(true);
  } }, /* @__PURE__ */ import_react.default.createElement(CheckIcon, { size: 12 }), "\u5168\u542F\u7528"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !filtered.length || !!busyModel || loading, onClick: () => {
    void bulk(false);
  } }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, { size: 12 }), "\u5168\u7981\u7528"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-list" }, filtered.map((model) => /* @__PURE__ */ import_react.default.createElement(
    ModelListItem,
    {
      key: model.id,
      model,
      busy: !!busyModel,
      selected: selectedId === model.id,
      onSelect: () => {
        if (selectedId !== model.id) {
          setSelectedId(model.id);
          setEditingId(null);
        }
      },
      onToggle
    }
  )))), /* @__PURE__ */ import_react.default.createElement("aside", { className: "dbw-model-detail", "aria-label": "\u6A21\u578B\u8BE6\u60C5" }, selected ? (() => {
    const acp = selected.transport === "acp";
    const levels = Array.isArray(selected.levels) ? selected.levels : [];
    const custom = Boolean(selected.contextOverridden || selected.maxTokensOverridden);
    const adjusting = editingId === selected.id;
    return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-detail-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-detail-title" }, /* @__PURE__ */ import_react.default.createElement("h4", null, selected.name), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-detail-badges" }, /* @__PURE__ */ import_react.default.createElement("span", { className: `dbw-chip ${acp ? "dbw-chip--accent" : "dbw-chip--muted"}` }, acp ? "\u672C\u673A CLI" : "\u7F51\u9875\u7248"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip" }, selected.hidden ? "\u5DF2\u7981\u7528" : "\u5DF2\u542F\u7528"), !acp && selected.rate ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-rate", "data-hot": selected.rate === "0.01x" || selected.rate === "\u514D\u8D39" ? "true" : void 0 }, selected.rate) : null, custom ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--accent" }, "\u5DF2\u81EA\u5B9A\u4E49") : null)), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "dbw-btn dbw-btn--small dbw-detail-adjust",
        "aria-expanded": adjusting,
        "aria-controls": `dbw-limits-${selected.id}`,
        onClick: () => setEditingId(adjusting ? null : selected.id)
      },
      /* @__PURE__ */ import_react.default.createElement(SlidersIcon, { size: 14 }),
      adjusting ? "\u6536\u8D77\u53C2\u6570" : "\u8C03\u6574\u53C2\u6570",
      /* @__PURE__ */ import_react.default.createElement(CliChevron, { open: adjusting })
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-detail-id" }, selected.id, selected.acpModelId ? ` \xB7 CLI\uFF1A${selected.acpModelId}` : ""), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-detail-stats" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u4E0A\u4E0B\u6587\u7A97\u53E3"), /* @__PURE__ */ import_react.default.createElement("strong", null, fmtContext(selected.contextWindow)), /* @__PURE__ */ import_react.default.createElement("small", null, "\u9ED8\u8BA4 ", fmtContext(selected.defaultContextWindow))), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, acp ? "\u8F93\u51FA\u9884\u7B97" : "\u6700\u5927\u8F93\u51FA"), /* @__PURE__ */ import_react.default.createElement("strong", null, selected.maxTokens ? Number(selected.maxTokens).toLocaleString("en-US") : "\u4E0A\u6E38\u9ED8\u8BA4"), /* @__PURE__ */ import_react.default.createElement("small", null, selected.maxTokens ? "tokens" : "\u8DDF\u968F\u6A21\u578B\u9ED8\u8BA4\u503C"))), levels.length > 0 || selected.defaultEffort ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-detail-effort" }, selected.defaultEffort ? /* @__PURE__ */ import_react.default.createElement("span", null, "\u9ED8\u8BA4\u6863\u4F4D ", /* @__PURE__ */ import_react.default.createElement("strong", null, EFFORT_NAMES[selected.defaultEffort] || selected.defaultEffort)) : /* @__PURE__ */ import_react.default.createElement("span", null, "\u652F\u6301\u6863\u4F4D"), levels.length > 0 ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-level-list", "aria-label": "\u652F\u6301\u7684\u63A8\u7406\u6863\u4F4D" }, levels.map((level) => /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip", key: level }, EFFORT_NAMES[level] || level))) : null) : null, adjusting ? /* @__PURE__ */ import_react.default.createElement(
      ModelLimitsEditor,
      {
        key: selected.id,
        model: selected,
        saving: !!busyModel,
        onCancel: () => setEditingId(null),
        onSave: async (patch) => {
          const ok = await onSaveLimits(selected.id, patch);
          if (ok) setEditingId(null);
        }
      }
    ) : /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-detail-note" }, acp ? "CLI \u4E0D\u63D0\u4F9B\u786C\u4E0A\u9650\uFF1B\u81EA\u5B9A\u4E49\u503C\u7528\u4E8E DSH \u4E0A\u4E0B\u6587\u9884\u7B97\u4E0E\u672C\u8F6E\u8F93\u51FA\u9884\u7B97\u63D0\u793A\u3002" : "\u81EA\u5B9A\u4E49\u503C\u53EA\u5F71\u54CD DSH \u4E0A\u4E0B\u6587\u9884\u7B97\u548C\u53D1\u9001\u7ED9\u4E0A\u6E38\u7684 max_tokens\uFF0C\u4E0D\u6539\u53D8\u8D26\u53F7\u5B9E\u9645\u6A21\u578B\u80FD\u529B\u3002", " \u70B9\u51FB\u300C\u8C03\u6574\u53C2\u6570\u300D\u5C55\u5F00\u8BBE\u7F6E\u3002"));
  })() : null)) : list.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(SearchOffIcon, { size: 20 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u6CA1\u6709\u5339\u914D\u300C", query, "\u300D\u7684\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u8BD5\u8BD5\u641C\u7D22\u5B8C\u6574\u6A21\u578B\u540D\u6216\u66F4\u77ED\u7684\u5173\u952E\u8BCD\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: () => setQuery("") }, "\u6E05\u7A7A\u641C\u7D22"))) : null, modelsMeta?.warning && list.length > 0 ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, "\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u63D0\u793A\uFF1A", modelsMeta.warning) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-footer" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(SparkIcon, { size: 14 }), " \u76EE\u5F55\u6765\u81EA\u5F53\u524D\u767B\u5F55\u7684 CLI \u4E0E\u7F51\u9875\u8D26\u53F7\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: () => onTab("overview") }, "\u8FD4\u56DE\u5F00\u59CB"))));
}
function EventList({ events = [] }) {
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-events-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u8FD1\u671F\u6D3B\u52A8"), !events.length ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u6682\u65E0\u4E8B\u4EF6\u3002\u4F7F\u7528 CLI \u6A21\u578B\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u8FD1\u671F\u6D3B\u52A8\u3002") : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-events" }, [...events].sort((a, b) => new Date(b.time) - new Date(a.time)).map((item, index) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-event", key: `${item.time}-${index}` }, /* @__PURE__ */ import_react.default.createElement("time", null, fmtDateTime(item.time)), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, item.label || item.kind), item.detail ? /* @__PURE__ */ import_react.default.createElement("p", null, item.detail) : null, item.session ? /* @__PURE__ */ import_react.default.createElement("small", null, "\u4F1A\u8BDD ", item.session) : null)))));
}
function createPermissionFeed() {
  const listeners = /* @__PURE__ */ new Set();
  let snapshot = { pending: [], busy: false, error: "", inline: false };
  let timer, controller;
  function publish(patch) {
    snapshot = { ...snapshot, ...patch, inline: [...listeners].some((listener) => listener.inline) };
    listeners.forEach((listener) => listener.update(snapshot));
  }
  async function poll() {
    if (controller || snapshot.busy || document.hidden) return;
    const current = new AbortController();
    controller = current;
    try {
      const data = await api("/cli/pending", { signal: current.signal });
      if (current !== controller) return;
      if (!data.ok) throw new Error(data.error || "\u83B7\u53D6\u6388\u6743\u8BF7\u6C42\u5931\u8D25");
      if (snapshot.pending.length || data.pending?.length || snapshot.error) publish({ pending: data.pending || [], error: "" });
    } catch (err) {
      if (current === controller) publish({ pending: [], error: errorText(err) });
    } finally {
      if (current === controller) controller = null;
    }
  }
  return {
    subscribe(update, inline) {
      const listener = { update, inline };
      listeners.add(listener);
      publish({});
      if (listeners.size === 1) {
        timer = window.setInterval(poll, 3e3);
        document.addEventListener("visibilitychange", poll);
      }
      void poll();
      return () => {
        listeners.delete(listener);
        if (!listeners.size) {
          window.clearInterval(timer);
          document.removeEventListener("visibilitychange", poll);
          controller?.abort();
          controller = null;
          publish({ pending: [], error: "" });
        } else publish({});
      };
    },
    async decide(id, allow) {
      if (snapshot.busy || !snapshot.pending.some((item) => item.id === id)) return;
      controller?.abort();
      controller = null;
      publish({ busy: true, error: "" });
      try {
        const result = await api("/cli/permission", { method: "POST", body: { id, allow } });
        if (!result.ok) throw new Error(result.error || "\u6388\u6743\u8BF7\u6C42\u5DF2\u5931\u6548");
        publish({ pending: result.pending || [] });
      } catch (err) {
        publish({ error: errorText(err) });
      } finally {
        publish({ busy: false });
      }
    }
  };
}
var permissions = createPermissionFeed();
function PermissionRequests({ floating = false }) {
  const [state, setState] = (0, import_react.useState)({ pending: [] });
  (0, import_react.useEffect)(() => permissions.subscribe(setState, !floating), [floating]);
  const { pending, busy, error, inline } = state;
  if (floating && (inline || !pending.length)) return null;
  return /* @__PURE__ */ import_react.default.createElement("div", { className: floating ? "dbw-root dbw-permission-float" : void 0 }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-permission", "aria-label": "\u8C46\u5305 CLI \u6743\u9650\u8BF7\u6C42" }, /* @__PURE__ */ import_react.default.createElement("h3", { role: "status" }, "CLI \u539F\u751F\u5DE5\u5177\u5BA1\u6279", pending.length ? ` \xB7 ${pending.length} \u9879\u7B49\u5F85\u786E\u8BA4` : ""), !pending.length ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\u3002\u5199\u6587\u4EF6\u3001\u8FD0\u884C\u547D\u4EE4\u7B49\u539F\u751F\u5DE5\u5177\u4F1A\u9075\u5FAA DSH \u5F53\u524D\u4F1A\u8BDD\u7684\u6743\u9650\u8BBE\u7F6E\uFF1B\u5B8C\u5168\u8BBF\u95EE\u6A21\u5F0F\u4E0B\u81EA\u52A8\u653E\u884C\uFF0C\u9700\u786E\u8BA4\u6A21\u5F0F\u4E0B\u624D\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002") : null, error ? /* @__PURE__ */ import_react.default.createElement("p", { role: "alert", className: "dbw-inline-error" }, error) : null, (floating ? pending.slice(0, 1) : pending).map((item) => /* @__PURE__ */ import_react.default.createElement("article", { key: item.id }, /* @__PURE__ */ import_react.default.createElement("strong", null, item.title), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u4F1A\u8BDD\uFF1A", item.session, /* @__PURE__ */ import_react.default.createElement("br", null), "\u76EE\u5F55\uFF1A", item.cwd), /* @__PURE__ */ import_react.default.createElement("pre", null, item.detail || "\u7F3A\u5C11\u64CD\u4F5C\u8BE6\u60C5\uFF0C\u8BF7\u62D2\u7EDD\u6B64\u8BF7\u6C42\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: busy, onClick: () => permissions.decide(item.id, false) }, "\u62D2\u7EDD"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: busy || !item.detail || !item.session || !item.cwd, onClick: () => permissions.decide(item.id, true) }, "\u4EC5\u5141\u8BB8\u8FD9\u4E00\u6B21"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u672A\u786E\u8BA4\u5C06\u8D85\u65F6\u62D2\u7EDD"))))));
}
function ToolsTab({ cli, events, run, busy }) {
  const policy = cli?.nativeToolPolicy === "block" ? "block" : "allow";
  const displayMode = normalizeCliActivityDisplay(cli?.cliActivityDisplay);
  const displayOptions = [
    ["native", "\u539F\u751F\u6298\u53E0\uFF08\u9ED8\u8BA4\uFF09", "\u6BCF\u4E2A\u5DE5\u5177\u4E00\u884C\uFF0C\u5B9E\u65F6\u663E\u793A\u8FDB\u5EA6\uFF1B\u5B8C\u6210\u540E\u81EA\u52A8\u6536\u8D77\u3002"],
    ["cards", "\u72EC\u7ACB\u5DE5\u5177\u5361", "\u6BCF\u4E2A\u5DE5\u5177\u4E00\u5F20\u5C0F\u5361\u7247\uFF0C\u5355\u72EC\u5C55\u5F00\u67E5\u770B\u3002"],
    ["panel", "\u5B8C\u6574\u65F6\u95F4\u7EBF", "\u6574\u8F6E\u805A\u5408\u8BE6\u60C5\uFF0C\u4FDD\u7559\u9636\u6BB5\u8017\u65F6\uFF0C\u9002\u5408\u6392\u67E5\u3002"],
    ["off", "\u9690\u85CF\u8FC7\u7A0B\u5757", "\u53EA\u9690\u85CF\u63D2\u4EF6\u8F68\u8FF9\uFF0C\u4E0D\u5F71\u54CD\u56DE\u7B54\u548C\u5DE5\u5177\u3002"]
  ];
  const policyOptions = [
    ["allow", "\u5141\u8BB8\u539F\u751F\u5DE5\u5177\uFF08\u9ED8\u8BA4\uFF09", "\u53EA\u8BFB\u641C\u7D22\u53EF\u76F4\u63A5\u6267\u884C\uFF1B\u5199\u64CD\u4F5C\u3001\u547D\u4EE4\u7B49\u6309 DSH \u5F53\u524D\u4F1A\u8BDD\u6743\u9650\u5904\u7406\uFF0C\u5B8C\u5168\u8BBF\u95EE\u65F6\u81EA\u52A8\u653E\u884C\u3002"],
    ["block", "\u4EC5 DSH \u5DE5\u5177\u6865\uFF08\u4E25\u683C\uFF09", "\u51FA\u73B0\u4EFB\u4F55 CLI \u539F\u751F\u5DE5\u5177\u5373\u4E2D\u6B62\u672C\u8F6E\uFF0C\u6240\u6709\u64CD\u4F5C\u7EDF\u4E00\u7ECF DSH \u5DE5\u5177\u6865\u3002"]
  ];
  const displayHint = displayOptions.find(([value]) => value === displayMode)?.[2];
  const policyHint = policyOptions.find(([value]) => value === policy)?.[2];
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(PermissionRequests, null), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-settings-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-setting-row" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "CLI \u6D3B\u52A8\u663E\u793A"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u4E3B\u5BF9\u8BDD\u8FC7\u7A0B\u5757\u7684\u6392\u7248\u3002")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-select-field" }, /* @__PURE__ */ import_react.default.createElement("select", { "aria-label": "CLI \u6D3B\u52A8\u663E\u793A", value: displayMode, disabled: !cli || !!busy, onChange: (event) => run("activity-display", { mode: event.target.value }) }, displayOptions.map(([value, label]) => /* @__PURE__ */ import_react.default.createElement("option", { key: value, value }, label))), /* @__PURE__ */ import_react.default.createElement(CliChevron, null))), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-setting-hint" }, displayHint, "\u771F\u5B9E\u601D\u8003\u4ECD\u7531 DSH \u539F\u751F\u533A\u57DF\u663E\u793A\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-setting-row dbw-setting-row--divided" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u539F\u751F\u5DE5\u5177\u517C\u5BB9"), /* @__PURE__ */ import_react.default.createElement("p", null, "CLI \u81EA\u5DF1\u6267\u884C\u5DE5\u5177\u7684\u8FB9\u754C\u3002")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-select-field" }, /* @__PURE__ */ import_react.default.createElement("select", { "aria-label": "\u539F\u751F\u5DE5\u5177\u517C\u5BB9", value: policy, disabled: !cli || !!busy, onChange: (event) => run("native-tools", { policy: event.target.value }) }, policyOptions.map(([value, label]) => /* @__PURE__ */ import_react.default.createElement("option", { key: value, value }, label))), /* @__PURE__ */ import_react.default.createElement(CliChevron, null))), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-setting-hint" }, policyHint, "DSH \u6865\u63A5\u5DE5\u5177\u59CB\u7EC8\u7531 DSH \u6743\u9650\u7CFB\u7EDF\u6267\u884C\u3002")), /* @__PURE__ */ import_react.default.createElement("details", { className: "dbw-info-fold" }, /* @__PURE__ */ import_react.default.createElement("summary", null, "\u5DE5\u5177\u6865\u4E0E\u517C\u5BB9\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-info-body" }, /* @__PURE__ */ import_react.default.createElement("p", null, "DSH \u5DE5\u5177\u7ECF\u53CD\u5411 MCP \u6865\u7531 DSH \u6743\u9650\u7CFB\u7EDF\u6267\u884C\uFF1BCLI \u539F\u751F\u5DE5\u5177\u540C\u6837\u8BFB\u53D6\u5F53\u524D\u4F1A\u8BDD\u6743\u9650\u3002DSH \u8BBE\u4E3A\u5B8C\u5168\u8BBF\u95EE\u65F6\u4E24\u8005\u5747\u76F4\u63A5\u6267\u884C\uFF0C\u4E0D\u518D\u9010\u9879\u8BE2\u95EE\uFF1B\u5176\u4ED6\u6863\u4F4D\u53EA\u8BFB\u6216\u6309\u9700\u786E\u8BA4\u3002\u8FC7\u7A0B\u8F68\u8FF9\u53EA\u662F\u53EA\u8BFB\u65C1\u8DEF\u3002"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u53EA\u8F6C\u53D1\u5F53\u524D\u4EE3\u7406\u83B7\u51C6\u7684\u5DE5\u5177\uFF1B\u53D6\u6D88\u3001\u8DEF\u7531\u4E0D\u7B26\u6216\u672A\u83B7\u51C6\u8BF7\u6C42\u4F1A\u88AB\u62D2\u7EDD\u3002\u9700\u786E\u8BA4\u6A21\u5F0F\u4E0B\uFF0CCLI \u539F\u751F\u5DE5\u5177\u8BF7\u6C42\u4F1A\u5728\u4E0A\u65B9\u5C55\u793A\uFF0C\u8D85\u65F6\u672A\u786E\u8BA4\u81EA\u52A8\u62D2\u7EDD\u3002\u6A21\u578B\u5207\u6362\u3001\u6863\u4F4D\u6216\u63D0\u793A\u53D8\u5316\u4F1A\u81EA\u52A8\u91CD\u8FDE\u5E76\u4FDD\u7559\u4E0A\u4E0B\u6587\u3002"))), /* @__PURE__ */ import_react.default.createElement(EventList, { events }));
}
function NoticeStack({ error, notice, onDismissError, onDismissNotice }) {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-notices", "aria-live": "polite" }, error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, error)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-icon-btn", onClick: onDismissError, "aria-label": "\u5173\u95ED\u9519\u8BEF\u63D0\u793A" }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, null))) : null, notice ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--success", role: "status" }, /* @__PURE__ */ import_react.default.createElement(CheckIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, notice)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-icon-btn", onClick: onDismissNotice, "aria-label": "\u5173\u95ED\u63D0\u793A" }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, null))) : null);
}
function LoadingView() {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-loading", "aria-label": "\u6B63\u5728\u52A0\u8F7D\u8C46\u5305\u5DE5\u4F5C" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-hero dbw-hero--loading" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton dbw-skeleton--qr" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-copy" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--eyebrow" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--title" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--text" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--text dbw-skeleton--text-short" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-buttons" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--button" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--button-short" })))));
}
function OverviewChannelTabs({ value, onChange, status, cli, loggedIn, onAccess, busy }) {
  if (!status) return null;
  const items = [
    { id: "cli", label: "\u8C46\u5305 CLI", Icon: TerminalIcon, enabled: status.channels?.cli !== false, state: status.channels?.cli === false ? "\u5DF2\u505C\u7528" : cli?.loggedIn ? "\u5DF2\u767B\u5F55" : "\u672A\u767B\u5F55", ok: Boolean(cli?.loggedIn) },
    { id: "web", label: "\u7F51\u9875\u7248", Icon: BrowserIcon, enabled: status.channels?.web !== false, state: status.channels?.web === false ? "\u5DF2\u505C\u7528" : loggedIn ? "\u5DF2\u8FDE\u63A5" : "\u672A\u767B\u5F55", ok: Boolean(loggedIn) }
  ];
  const enabledItems = items.filter((item) => item.enabled);
  const selected = enabledItems.some((item) => item.id === value) ? value : enabledItems[0]?.id ?? value;
  const activeIndex = items.findIndex((item) => item.id === selected);
  const move = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = items.length - 1;
    for (let step = 0; step < items.length && !items[nextIndex].enabled; step += 1) {
      nextIndex = event.key === "ArrowLeft" ? (nextIndex - 1 + items.length) % items.length : (nextIndex + 1) % items.length;
    }
    if (!items[nextIndex].enabled) return;
    onChange(items[nextIndex].id);
    const root = event.currentTarget.parentElement;
    queueMicrotask(() => root?.querySelector(`[data-entry="${items[nextIndex].id}"]`)?.focus());
  };
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-entry-bar", role: "tablist", "aria-label": "\u63A5\u5165\u5165\u53E3\u4E0E\u5F00\u5173", "data-selected": selected, style: { "--dbw-entry-index": String(Math.max(0, activeIndex)) } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-entry-indicator", "aria-hidden": "true" }), items.map((item, index) => {
    const active = selected === item.id;
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-entry-item", key: item.id, "data-active": active ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "data-entry": item.id,
        "aria-selected": active,
        "aria-controls": `dbw-entry-${item.id}`,
        tabIndex: active ? 0 : -1,
        disabled: !item.enabled,
        className: "dbw-entry-tab",
        "data-state": item.ok ? "ok" : "idle",
        onClick: () => {
          if (item.enabled) onChange(item.id);
        },
        onKeyDown: (event) => move(event, index)
      },
      /* @__PURE__ */ import_react.default.createElement(item.Icon, { size: 15 }),
      /* @__PURE__ */ import_react.default.createElement("span", null, item.label),
      /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-entry-state" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-entry-dot", "aria-hidden": "true" }), item.state)
    ), /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        checked: item.enabled,
        disabled: !!busy || !onAccess,
        label: `${item.enabled ? "\u5173\u95ED" : "\u542F\u7528"}${item.label}\u63A5\u5165`,
        onChange: (enabled) => onAccess?.(item.id, enabled)
      }
    ));
  }));
}
function DoubaoWorkSection(props = {}) {
  const { embedded = false, view } = props;
  const isSummary = view === "summary";
  const [tab, setTab] = (0, import_react.useState)("overview");
  const [overviewChannel, setOverviewChannel] = (0, import_react.useState)("cli");
  const [status, setStatus] = (0, import_react.useState)(null);
  const [statusError, setStatusError] = (0, import_react.useState)("");
  const [quota, setQuota] = (0, import_react.useState)(null);
  const [quotaLoading, setQuotaLoading] = (0, import_react.useState)(false);
  const [quotaError, setQuotaError] = (0, import_react.useState)("");
  const [models, setModels] = (0, import_react.useState)(null);
  const [modelsMeta, setModelsMeta] = (0, import_react.useState)(null);
  const [modelsLoading, setModelsLoading] = (0, import_react.useState)(false);
  const [modelsError, setModelsError] = (0, import_react.useState)("");
  const [busy, setBusy] = (0, import_react.useState)({});
  const [busyModel, setBusyModel] = (0, import_react.useState)(null);
  const [actionError, setActionError] = (0, import_react.useState)("");
  const [notice, setNotice] = (0, import_react.useState)("");
  const [showCookie, setShowCookie] = (0, import_react.useState)(false);
  const [cookie, setCookie] = (0, import_react.useState)("");
  const [cookieError, setCookieError] = (0, import_react.useState)("");
  const [confirmLogout, setConfirmLogout] = (0, import_react.useState)(false);
  const [cli, setCli] = (0, import_react.useState)(null);
  const [cliBusy, setCliBusy] = (0, import_react.useState)("");
  const [cliError, setCliError] = (0, import_react.useState)("");
  const [events, setEvents] = (0, import_react.useState)([]);
  const cliRequest = (0, import_react.useRef)(null);
  const lastCliLogin = (0, import_react.useRef)(null);
  const modelRequest = (0, import_react.useRef)(0);
  const mountedRef = (0, import_react.useRef)(true);
  const loadedUidRef = (0, import_react.useRef)(null);
  const quotaRequest = (0, import_react.useRef)(0);
  const prevPhaseRef = (0, import_react.useRef)("idle");
  const id = (0, import_react.useId)();
  const tabsRef = (0, import_react.useRef)(null);
  const setBusyFlag = (0, import_react.useCallback)((key, value) => {
    setBusy((prev) => ({ ...prev, [key]: value }));
  }, []);
  const refreshStatus = (0, import_react.useCallback)(async (quiet = false) => {
    try {
      const data = await api("/status");
      if (!mountedRef.current) return data;
      setStatus(data);
      setStatusError("");
      return data;
    } catch (error) {
      if (!mountedRef.current) return null;
      if (!quiet) setStatusError(errorText(error, "\u52A0\u8F7D\u8C46\u5305\u5DE5\u4F5C\u72B6\u6001\u5931\u8D25\u3002"));
      return null;
    }
  }, []);
  const loadQuota = (0, import_react.useCallback)(async () => {
    if (!mountedRef.current) return;
    const seq = ++quotaRequest.current;
    setQuotaLoading(true);
    setQuotaError("");
    try {
      const data = await api("/quota");
      if (!mountedRef.current || seq !== quotaRequest.current) return;
      setQuota(data);
      if (data && data.ok === false) setQuotaError(data.error || "\u8BFB\u53D6\u989D\u5EA6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
    } catch (error) {
      if (!mountedRef.current || seq !== quotaRequest.current) return;
      setQuotaError(errorText(error, "\u8BFB\u53D6\u989D\u5EA6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"));
    } finally {
      if (mountedRef.current && seq === quotaRequest.current) setQuotaLoading(false);
    }
  }, []);
  const loadModels = (0, import_react.useCallback)(async (force = false) => {
    if (!mountedRef.current) return;
    const seq = ++modelRequest.current;
    setModelsLoading(true);
    setModelsError("");
    try {
      const data = await api(`/models${force ? "?refresh=1" : ""}`);
      if (!mountedRef.current || seq !== modelRequest.current) return;
      if (data?.ok === false) {
        setModelsError(data.error || "\u8BFB\u53D6\u6A21\u578B\u76EE\u5F55\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
        return;
      }
      setModels(Array.isArray(data.models) ? [...data.models].sort((a, b) => Number(b.transport === "acp") - Number(a.transport === "acp")) : []);
      setModelsMeta({ source: data.source, updatedAt: data.updatedAt, warning: data.warning || "" });
      if (data.acp) setStatus((prev) => prev ? { ...prev, acp: data.acp } : prev);
    } catch (error) {
      if (!mountedRef.current || seq !== modelRequest.current) return;
      setModelsError(errorText(error, "\u8BFB\u53D6\u6A21\u578B\u76EE\u5F55\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"));
    } finally {
      if (mountedRef.current && seq === modelRequest.current) setModelsLoading(false);
    }
  }, []);
  const runCli = (0, import_react.useCallback)(async (action = "", body) => {
    if (cliRequest.current && (!action || cliRequest.current.action)) return;
    cliRequest.current?.controller.abort();
    const current = { action, controller: new AbortController() };
    cliRequest.current = current;
    if (action) {
      setCliBusy(action);
      setActionError("");
      setNotice("");
    }
    try {
      const data = await api(action ? `/cli/${action}` : "/cli", {
        method: action ? "POST" : "GET",
        body,
        signal: current.controller.signal
      });
      if (cliRequest.current !== current || !mountedRef.current) return;
      if (!data.ok || !data.cli) throw new Error(data.error || "\u8BFB\u53D6 CLI \u72B6\u6001\u5931\u8D25\u3002");
      const next = data.cli;
      const changed = lastCliLogin.current !== null && lastCliLogin.current !== next.loggedIn;
      lastCliLogin.current = next.loggedIn;
      setCli(next);
      setCliActivityDisplay(next.cliActivityDisplay);
      setCliError("");
      setEvents(data.diagnostics?.events ?? []);
      if (changed || action === "refresh" || action === "logout" || action === "login" && next.loggedIn) {
        if (!next.loggedIn) setModels((prev) => prev?.filter((m) => m.transport !== "acp") ?? null);
        void loadModels(false);
        if (next.loggedIn) setNotice("CLI \u767B\u5F55\u5DF2\u786E\u8BA4\uFF0C\u6B63\u5728\u66F4\u65B0\u6A21\u578B\u76EE\u5F55\u3002");
        else if (action === "logout") setNotice("\u5DF2\u9000\u51FA CLI\uFF0C\u7F51\u9875\u8D26\u53F7\u4E0D\u53D7\u5F71\u54CD\u3002");
      }
    } catch (err) {
      if (current === cliRequest.current && mountedRef.current) {
        setCliError(errorText(err));
      }
    } finally {
      if (current === cliRequest.current) {
        cliRequest.current = null;
        if (action && mountedRef.current) setCliBusy("");
      }
    }
  }, [loadModels]);
  (0, import_react.useEffect)(() => {
    mountedRef.current = true;
    if (isSummary) return;
    let cancelled = false;
    void runCli();
    (async () => {
      const data = await refreshStatus();
      if (cancelled) return;
      if (!data?.loggedIn || !data.account?.uid) loadModels(false);
    })();
    return () => {
      cancelled = true;
      mountedRef.current = false;
      cliRequest.current?.controller.abort();
      cliRequest.current = null;
    };
  }, [refreshStatus, loadModels, runCli, isSummary]);
  (0, import_react.useEffect)(() => {
    if (isSummary) return;
    const poll = () => {
      if (!document.hidden) void runCli();
    };
    const waiting = cli?.loginState === "waiting" || cli?.loginState === "verifying";
    if (tab === "tools" || tab === "diagnostics") poll();
    const timer = waiting || cli?.loginState === "unknown" && status?.channels?.cli !== false || tab === "tools" || tab === "diagnostics" ? window.setInterval(poll, waiting ? 800 : 3500) : null;
    document.addEventListener("visibilitychange", poll);
    return () => {
      if (timer !== null) window.clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [runCli, isSummary, tab, cli?.loginState, status?.channels?.cli]);
  const loginPhase = status?.login?.phase || "idle";
  const loggedIn = Boolean(status?.loggedIn);
  const accountUid = status?.account?.uid || null;
  const webActive = status?.channels?.web !== false && status?.account?.enabled !== false;
  const cliActive = status?.channels?.cli !== false;
  const linked = Boolean(webActive && cliActive && accountUid && accountUid === cli?.matchingWebUid);
  const cliEntryEnabled = status?.channels?.cli !== false;
  const webEntryEnabled = status?.channels?.web !== false;
  const shownOverviewChannel = overviewChannel === "cli" && !cliEntryEnabled && webEntryEnabled ? "web" : overviewChannel === "web" && !webEntryEnabled && cliEntryEnabled ? "cli" : overviewChannel;
  (0, import_react.useEffect)(() => {
    if (!status) return;
    const cliEnabled = status.channels?.cli !== false;
    const webEnabled = status.channels?.web !== false;
    if (overviewChannel === "cli" && !cliEnabled && webEnabled) setOverviewChannel("web");
    else if (overviewChannel === "web" && !webEnabled && cliEnabled) setOverviewChannel("cli");
  }, [status, overviewChannel]);
  (0, import_react.useEffect)(() => {
    if (!status) return;
    if (loggedIn && accountUid) {
      if (loadedUidRef.current !== accountUid) {
        loadedUidRef.current = accountUid;
        setQuota(null);
        void runCli();
        if (webActive) loadQuota();
        loadModels(false);
      }
    } else {
      if (loadedUidRef.current !== null) {
        loadedUidRef.current = null;
        setQuota(null);
        setQuotaError("");
      }
    }
  }, [status, loggedIn, accountUid, loadQuota, loadModels, runCli, webActive]);
  (0, import_react.useEffect)(() => {
    if (!ACTIVE_PHASES.has(loginPhase)) return void 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refreshStatus(true);
    }, 1200);
    return () => window.clearInterval(timer);
  }, [loginPhase, refreshStatus]);
  (0, import_react.useEffect)(() => {
    const previous = prevPhaseRef.current;
    prevPhaseRef.current = loginPhase;
    if (ACTIVE_PHASES.has(previous) && loginPhase === "success") {
      setActionError("");
      setNotice("\u767B\u5F55\u6210\u529F\uFF0C\u5DF2\u8FDE\u63A5\u5230\u8C46\u5305\u5DE5\u4F5C\u3002");
      setCookie("");
      setCookieError("");
      setShowCookie(false);
    }
    if (ACTIVE_PHASES.has(previous) && loginPhase === "failed" && status?.login?.error) {
      setActionError(status.login.error);
    }
  }, [loginPhase, status?.login?.error]);
  const openBrowserLogin = (0, import_react.useCallback)(async () => {
    setActionError("");
    setNotice("");
    setCookieError("");
    setConfirmLogout(false);
    setBusyFlag("login", true);
    try {
      const data = await api("/login/browser", { method: "POST", body: {} });
      if (!mountedRef.current) return;
      if (!data.ok) {
        setActionError(data.error || "\u6253\u5F00\u8C46\u5305\u767B\u5F55\u7A97\u53E3\u5931\u8D25\u3002");
        return;
      }
      setStatus((prev) => prev ? { ...prev, login: data.login } : prev);
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, "\u6253\u5F00\u8C46\u5305\u767B\u5F55\u7A97\u53E3\u5931\u8D25\u3002"));
    } finally {
      if (mountedRef.current) setBusyFlag("login", false);
    }
  }, [setBusyFlag]);
  const cancelBrowserLogin = (0, import_react.useCallback)(async () => {
    setActionError("");
    setBusyFlag("cancel", true);
    try {
      const data = await api("/login/cancel", { method: "POST", body: {} });
      if (!mountedRef.current) return;
      if (data.ok) setStatus((prev) => prev ? { ...prev, login: data.login } : prev);
      else setActionError(data.error || "\u53D6\u6D88\u767B\u5F55\u5931\u8D25\u3002");
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, "\u53D6\u6D88\u767B\u5F55\u5931\u8D25\u3002"));
    } finally {
      if (mountedRef.current) setBusyFlag("cancel", false);
    }
  }, [setBusyFlag]);
  const submitCookie = (0, import_react.useCallback)(async () => {
    if (!cookie.trim()) {
      setCookieError("\u8BF7\u5148\u7C98\u8D34\u8C46\u5305\u7F51\u9875\u7684 Cookie\u3002");
      return;
    }
    setCookieError("");
    setActionError("");
    setNotice("");
    setBusyFlag("cookie", true);
    try {
      const data = await api("/login/cookie", { method: "POST", body: { cookie } });
      if (!mountedRef.current) return;
      if (!data.ok) {
        setCookieError(data.error || "Cookie \u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002");
        return;
      }
      setCookie("");
      setShowCookie(false);
      setNotice("Cookie \u767B\u5F55\u6210\u529F\uFF0C\u5DF2\u8FDE\u63A5\u5230\u8C46\u5305\u5DE5\u4F5C\u3002");
      const refreshed = await refreshStatus(true);
      if (refreshed?.loggedIn) {
        void runCli();
        loadModels(true);
      }
    } catch (error) {
      if (mountedRef.current) setCookieError(errorText(error, "Cookie \u767B\u5F55\u5931\u8D25\u3002"));
    } finally {
      if (mountedRef.current) setBusyFlag("cookie", false);
    }
  }, [cookie, refreshStatus, loadQuota, loadModels, setBusyFlag]);
  const importFrom = (0, import_react.useCallback)(async (kind) => {
    const busyKey = kind === "browser" ? "browserImport" : "desktopImport";
    setActionError("");
    setNotice("");
    setBusyFlag(busyKey, true);
    try {
      const data = await api(kind === "browser" ? "/import/browser" : "/import/desktop", { method: "POST", body: {} });
      if (!mountedRef.current) return;
      if (!data.ok) {
        setActionError(data.error || (kind === "browser" ? "\u4ECE\u672C\u673A\u6D4F\u89C8\u5668\u8BFB\u53D6\u767B\u5F55\u6001\u5931\u8D25\u3002" : "\u4ECE\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u8BFB\u53D6\u767B\u5F55\u6001\u5931\u8D25\u3002"));
        return;
      }
      setNotice(kind === "browser" ? "\u5DF2\u4ECE\u672C\u673A\u6D4F\u89C8\u5668\u8BFB\u53D6\u8D26\u53F7\u5E76\u767B\u5F55\u3002" : "\u5DF2\u4ECE\u8C46\u5305\u5DE5\u4F5C\u5BA2\u6237\u7AEF\u8BFB\u53D6\u8D26\u53F7\u5E76\u767B\u5F55\u3002");
      setActionError("");
      const refreshed = await refreshStatus(true);
      if (refreshed?.loggedIn) {
        void runCli();
        loadModels(true);
      }
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, "\u8BFB\u53D6\u767B\u5F55\u6001\u5931\u8D25\u3002"));
    } finally {
      if (mountedRef.current) setBusyFlag(busyKey, false);
    }
  }, [refreshStatus, loadQuota, loadModels, setBusyFlag]);
  const manageAccount = async (action, uid) => {
    setBusyFlag("account", true);
    setActionError("");
    try {
      const data = await api(`/accounts/${action}`, { method: "POST", body: { uid } });
      if (!mountedRef.current) return;
      if (!data.ok) throw new Error(data.error || "\u8D26\u53F7\u64CD\u4F5C\u5931\u8D25");
      if (action === "switch") {
        ++quotaRequest.current;
        ++modelRequest.current;
        setQuota(null);
        setModels((prev) => prev?.filter((m) => m.transport === "acp") ?? null);
        setConfirmLogout(false);
      }
      await refreshStatus();
      void runCli();
      setNotice(action === "switch" ? "\u5DF2\u5207\u6362\u7F51\u9875\u8D26\u53F7\uFF0C\u6B63\u5728\u540C\u6B65\u989D\u5EA6\u548C\u6A21\u578B\u3002" : "\u5DF2\u79FB\u9664\u6240\u9009\u7F51\u9875\u8D26\u53F7\u3002");
    } catch (error) {
      setActionError(errorText(error));
    } finally {
      setBusyFlag("account", false);
    }
  };
  const logout = (0, import_react.useCallback)(async () => {
    setActionError("");
    setNotice("");
    setBusyFlag("logout", true);
    try {
      const data = await api("/logout", { method: "POST", body: {} });
      if (!mountedRef.current) return;
      if (!data.ok) {
        setActionError(data.error || "\u9000\u51FA\u767B\u5F55\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
        return;
      }
      setConfirmLogout(false);
      loadedUidRef.current = null;
      setQuota(null);
      setQuotaError("");
      setNotice("\u5DF2\u9000\u51FA\u767B\u5F55\uFF0C\u672C\u5730\u8D26\u53F7\u51ED\u636E\u5DF2\u79FB\u9664\u3002");
      await refreshStatus(true);
      loadModels(true);
    } catch (error) {
      if (mountedRef.current) setActionError(errorText(error, "\u9000\u51FA\u767B\u5F55\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"));
    } finally {
      if (mountedRef.current) setBusyFlag("logout", false);
    }
  }, [refreshStatus, loadModels, setBusyFlag]);
  const setAccess = async (channel, enabled, uid) => {
    if (busyModel || busy.account) return;
    setBusyModel("access");
    setBusyFlag("account", true);
    setActionError("");
    try {
      const data = await api("/models/access", { method: "POST", body: { channel, enabled, uid } });
      if (!data.ok) throw new Error(data.error || "\u63A5\u5165\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25");
      ++modelRequest.current;
      if (channel === "web" || channel === "account" && uid === accountUid) {
        ++quotaRequest.current;
        setQuota(null);
        setQuotaError("");
        setQuotaLoading(false);
      }
      const next = await refreshStatus();
      if (!mountedRef.current) return;
      if (enabled && channel !== "cli" && next?.account?.enabled && next.channels?.web) void loadQuota();
      if (channel === "cli") void runCli();
      setModels((prev) => prev?.filter((m) => m.transport === "acp" ? next?.channels?.cli : next?.channels?.web && next?.account?.enabled) ?? null);
      await loadModels(false);
    } catch (err) {
      setActionError(errorText(err));
    } finally {
      setBusyModel(null);
      setBusyFlag("account", false);
    }
  };
  const batchModels = async (ids, enabled) => {
    if (busyModel || !ids.length) return false;
    setBusyModel("batch");
    setModelsError("");
    try {
      const data = await api("/models/batch", { method: "POST", body: { ids, enabled } });
      if (!data.ok) throw new Error(data.error || "\u6279\u91CF\u66F4\u65B0\u5931\u8D25");
      const selected = new Set(ids);
      setModels((prev) => prev?.map((m) => selected.has(m.id) ? { ...m, hidden: !enabled } : m));
      return true;
    } catch (err) {
      setModelsError(errorText(err));
      return false;
    } finally {
      setBusyModel(null);
    }
  };
  const toggleModel = (0, import_react.useCallback)(async (model, hidden) => {
    if (busyModel) return;
    setModelsError("");
    setBusyModel(model.id);
    setModels((prev) => (prev ?? []).map((m) => m.id === model.id ? { ...m, hidden } : m));
    try {
      const data = await api("/models/visibility", { method: "POST", body: { id: model.id, hidden } });
      if (!mountedRef.current) return;
      if (!data.ok) {
        setModels((prev) => (prev ?? []).map((m) => m.id === model.id ? { ...m, hidden: !hidden } : m));
        setModelsError(data.error || "\u66F4\u65B0\u6A21\u578B\u663E\u793A\u72B6\u6001\u5931\u8D25\u3002");
        return;
      }
      setStatus((prev) => {
        if (!prev?.models) return prev;
        const nextEnabled = (models ?? []).filter((m) => m.id === model.id ? !hidden : !m.hidden).length;
        return { ...prev, models: { ...prev.models, enabledCount: nextEnabled } };
      });
    } catch (error) {
      if (!mountedRef.current) return;
      setModels((prev) => (prev ?? []).map((m) => m.id === model.id ? { ...m, hidden: !hidden } : m));
      setModelsError(errorText(error, "\u66F4\u65B0\u6A21\u578B\u663E\u793A\u72B6\u6001\u5931\u8D25\u3002"));
    } finally {
      if (mountedRef.current) setBusyModel(null);
    }
  }, [busyModel, models]);
  const saveModelLimits = (0, import_react.useCallback)(async (id2, patch) => {
    if (busyModel) return false;
    setBusyModel(id2);
    setModelsError("");
    setActionError("");
    try {
      const data = await api("/models/limits", {
        method: "POST",
        body: { id: id2, contextWindow: patch.contextWindow ?? null, maxTokens: patch.maxTokens ?? null }
      });
      if (!mountedRef.current) return false;
      if (!data.ok) {
        setModelsError(data.error || "\u4FDD\u5B58\u4E0A\u4E0B\u6587\u957F\u5EA6\u5931\u8D25\u3002");
        return false;
      }
      if (data.model) {
        setModels((prev) => (prev ?? []).map((model) => model.id === id2 ? data.model : model));
      }
      setNotice("\u5DF2\u66F4\u65B0\u6A21\u578B\u7684\u6700\u5927\u957F\u5EA6\u8BBE\u7F6E\uFF0CDSH \u4F1A\u7ACB\u5373\u6309\u65B0\u8BBE\u7F6E\u8BA1\u7B97\u4E0A\u4E0B\u6587\u9884\u7B97\u3002");
      return true;
    } catch (error) {
      if (mountedRef.current) setModelsError(errorText(error, "\u4FDD\u5B58\u4E0A\u4E0B\u6587\u957F\u5EA6\u5931\u8D25\u3002"));
      return false;
    } finally {
      if (mountedRef.current) setBusyModel(null);
    }
  }, [busyModel]);
  const selectTab = (0, import_react.useCallback)((next) => setTab(next), []);
  const onTabKeyDown = (0, import_react.useCallback)((event, index) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % TAB_KEYS.length;
    else if (event.key === "ArrowLeft") next = (index + TAB_KEYS.length - 1) % TAB_KEYS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TAB_KEYS.length - 1;
    if (next < 0) return;
    event.preventDefault();
    selectTab(TAB_KEYS[next]);
    const target = tabsRef.current?.querySelector(`#${CSS.escape(`${id}-${TAB_KEYS[next]}-tab`)}`);
    target?.focus();
  }, [id, selectTab]);
  const loginActive = ACTIVE_PHASES.has(loginPhase);
  if (isSummary) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-root dbw-summary" }, /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 20 }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u626B\u7801\u767B\u5F55\u5B98\u65B9\u8C46\u5305 CLI\uFF0C\u7BA1\u7406\u6A21\u578B\u3001\u5DE5\u5177\u6743\u9650\u4E0E\u72EC\u7ACB\u7F51\u9875\u8D26\u53F7\u3002"));
  }
  return /* @__PURE__ */ import_react.default.createElement("section", { className: `dbw-root${embedded ? " dbw-root--embedded" : ""}`, "data-embedded": embedded ? "true" : void 0, "aria-label": "\u8C46\u5305\u5DE5\u4F5C\u8BBE\u7F6E" }, /* @__PURE__ */ import_react.default.createElement("header", { className: `dbw-header${embedded ? " dbw-header--embedded" : ""}` }, embedded ? null : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-brand" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-logo" }, /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 36 })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-brand-text" }, /* @__PURE__ */ import_react.default.createElement("h2", null, "\u8C46\u5305\u5DE5\u4F5C"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u5728 DeepSeek Harness \u4E2D\u76F4\u63A5\u4F7F\u7528\u8C46\u5305\u8BA2\u9605\u6A21\u578B\uFF0C\u53EF\u9009\u62E9\u672C\u673A CLI \u6216\u72EC\u7ACB\u7F51\u9875\u8D26\u53F7\u63A5\u5165\u3002"))), /* @__PURE__ */ import_react.default.createElement(StatusChip, { status, cli })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-tabs", role: "tablist", "aria-label": "\u8C46\u5305\u5DE5\u4F5C\u8BBE\u7F6E", ref: tabsRef }, TAB_KEYS.map((key, index) => /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      key,
      type: "button",
      role: "tab",
      id: `${id}-${key}-tab`,
      "aria-controls": `${id}-${key}`,
      "aria-selected": tab === key,
      tabIndex: tab === key ? 0 : -1,
      className: "dbw-tab",
      onClick: () => selectTab(key),
      onKeyDown: (event) => onTabKeyDown(event, index)
    },
    TAB_LABELS[key],
    key === "models" && models && models.length > 0 ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-tab-count" }, models.filter((m) => !m.hidden).length) : null
  ))), /* @__PURE__ */ import_react.default.createElement(NoticeStack, { error: actionError, notice, onDismissError: () => setActionError(""), onDismissNotice: () => setNotice("") }), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-overview`, "aria-labelledby": `${id}-overview-tab`, hidden: tab !== "overview" }, statusError && !status ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card dbw-fatal", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 20 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u65E0\u6CD5\u52A0\u8F7D\u8C46\u5305\u5DE5\u4F5C\u72B6\u6001"), /* @__PURE__ */ import_react.default.createElement("p", null, statusError)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", onClick: () => {
    setStatusError("");
    void refreshStatus();
  } }, "\u91CD\u8BD5")) : !status ? /* @__PURE__ */ import_react.default.createElement(LoadingView, null) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(
    OverviewChannelTabs,
    {
      value: shownOverviewChannel,
      onChange: setOverviewChannel,
      status,
      cli,
      loggedIn,
      onAccess: setAccess,
      busy: !!(busyModel || busy.account || busy.login || busy.logout || cliBusy)
    }
  ), !cliEntryEnabled && !webEntryEnabled ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-entry-page", key: "none" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-entry-disabled" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u4E24\u4E2A\u63A5\u5165\u5165\u53E3\u90FD\u5DF2\u505C\u7528"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u6253\u5F00\u4E0A\u65B9\u300C\u63A5\u5165\u901A\u9053\u300D\u4E2D\u7684\u5F00\u5173\u5373\u53EF\u6062\u590D\uFF1B\u5DF2\u6709\u767B\u5F55\u4E0E\u6A21\u578B\u9009\u62E9\u4F1A\u4FDD\u7559\u3002")))) : shownOverviewChannel === "cli" ? /* @__PURE__ */ import_react.default.createElement("div", { key: "cli", id: "dbw-entry-cli", className: "dbw-entry-page", role: "tabpanel", "aria-label": "\u8C46\u5305 CLI \u5165\u53E3" }, /* @__PURE__ */ import_react.default.createElement(CliCard, { cli, error: cliError, busy: cliBusy, run: runCli }), cli?.loggedIn ? /* @__PURE__ */ import_react.default.createElement(
    QuickStartCard,
    {
      channel: "cli",
      models: models ? models.filter((m) => m.transport === "acp") : null,
      modelsMeta,
      modelsLoading,
      onRefreshModels: () => loadModels(true),
      onOpenModels: () => selectTab("models")
    }
  ) : null) : /* @__PURE__ */ import_react.default.createElement("div", { key: "web", id: "dbw-entry-web", className: "dbw-entry-page", role: "tabpanel", "aria-label": "\u7F51\u9875\u7248\u5165\u53E3" }, loginActive ? /* @__PURE__ */ import_react.default.createElement(LoginWaiting, { login: status.login, busy, onCancel: cancelBrowserLogin }) : loggedIn && status.account ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(
    AccountCard,
    {
      account: status.account,
      accounts: status.accounts,
      onAccess: setAccess,
      onManage: manageAccount,
      busy,
      confirmLogout,
      setConfirmLogout,
      onLogin: openBrowserLogin,
      onLogout: logout
    }
  ), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-security-line" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), " \u51ED\u636E\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u4E3B\u8FDB\u7A0B\u7684\u52A0\u5BC6\u4FDD\u7BA1\u5E93\u4E2D\uFF0C\u754C\u9762\u4E0D\u4F1A\u63A5\u89E6 Cookie\u3002"), webActive ? /* @__PURE__ */ import_react.default.createElement(QuotaCard, { linked, quota, loading: quotaLoading, error: quotaError, onRefresh: loadQuota }) : null, webActive ? /* @__PURE__ */ import_react.default.createElement(
    QuickStartCard,
    {
      channel: "web",
      models: models ? models.filter((m) => m.transport !== "acp") : null,
      modelsMeta,
      modelsLoading,
      onRefreshModels: () => loadModels(true),
      onOpenModels: () => selectTab("models")
    }
  ) : null) : /* @__PURE__ */ import_react.default.createElement(
    Onboarding,
    {
      login: status.login || { phase: "idle" },
      busy,
      showCookie,
      setShowCookie,
      cookie,
      setCookie,
      cookieError,
      onSubmitCookie: submitCookie,
      onLogin: openBrowserLogin,
      onCancel: cancelBrowserLogin,
      onImportBrowser: () => importFrom("browser"),
      onImportDesktop: () => importFrom("desktop")
    }
  )))), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-models`, "aria-labelledby": `${id}-models-tab`, hidden: tab !== "models" }, !webActive && !cliActive ? /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, "\u5F53\u524D\u6CA1\u6709\u542F\u7528\u7684\u63A5\u5165\u901A\u9053\u3002\u6253\u5F00\u4E0A\u65B9\u5F00\u5173\u5373\u53EF\u6062\u590D\uFF0C\u539F\u6709\u6A21\u578B\u9009\u62E9\u5DF2\u4FDD\u7559\u3002") : tab === "models" ? /* @__PURE__ */ import_react.default.createElement(
    ModelsTab,
    {
      key: `${accountUid}:${webActive}:${cliActive}`,
      onBatch: batchModels,
      status,
      cli,
      modelsMeta,
      models,
      loading: modelsLoading,
      error: modelsError,
      busyModel,
      onRefresh: () => loadModels(true),
      onToggle: toggleModel,
      onSaveLimits: saveModelLimits,
      onTab: selectTab
    }
  ) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-usage`, "aria-labelledby": `${id}-usage-tab`, hidden: tab !== "usage" }, tab === "usage" ? /* @__PURE__ */ import_react.default.createElement(
    UsageTab,
    {
      cli,
      loggedIn,
      linked,
      busy: cliBusy,
      refreshCli: () => {
        void runCli();
      },
      refreshWeb: () => {
        void runCli();
        if (loggedIn && webActive) void loadQuota();
      }
    }
  ) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-tools`, "aria-labelledby": `${id}-tools-tab`, hidden: tab !== "tools" }, tab === "tools" ? /* @__PURE__ */ import_react.default.createElement(ToolsTab, { cli, events, run: runCli, busy: cliBusy }) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-diagnostics`, "aria-labelledby": `${id}-diagnostics-tab`, hidden: tab !== "diagnostics" }, tab === "diagnostics" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-settings-card dbw-diag-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u8FD0\u884C\u72B6\u6001"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u8C46\u5305\u5DE5\u4F5C v0.1.11 \xB7 \u5B98\u65B9 CLI \u4E0E\u7F51\u9875\u7248\u72EC\u7ACB\u8FDE\u63A5\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer") }, "GitHub ", /* @__PURE__ */ import_react.default.createElement(ExternalIcon, { size: 13 })))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-diag-grid" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5B98\u65B9 CLI"), /* @__PURE__ */ import_react.default.createElement("strong", null, cli?.version || (cli?.installed ? "\u5DF2\u5B89\u88C5" : "\u672A\u68C0\u6D4B")), /* @__PURE__ */ import_react.default.createElement("small", null, cli?.loggedIn ? "\u5DF2\u767B\u5F55" : "\u672A\u786E\u8BA4\u767B\u5F55")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u7F51\u9875\u7248"), /* @__PURE__ */ import_react.default.createElement("strong", null, loggedIn ? "\u5DF2\u8FDE\u63A5" : "\u672A\u8FDE\u63A5"), /* @__PURE__ */ import_react.default.createElement("small", null, linked ? "\u4E0E CLI \u540C\u4E00\u8D26\u53F7" : "\u72EC\u7ACB\u8D26\u53F7")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "CLI \u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("strong", null, (models ?? []).filter((m) => m.transport === "acp" && !m.hidden).length), /* @__PURE__ */ import_react.default.createElement("small", null, "\u5DF2\u542F\u7528")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u7F51\u9875\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("strong", null, (models ?? []).filter((m) => m.transport !== "acp" && !m.hidden).length), /* @__PURE__ */ import_react.default.createElement("small", null, "\u5DF2\u542F\u7528"))), cli?.executable ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-diag-path" }, /* @__PURE__ */ import_react.default.createElement("span", null, "CLI \u8DEF\u5F84"), /* @__PURE__ */ import_react.default.createElement("code", null, cli.executable)) : null, cli?.error || modelsError || modelsMeta?.warning ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-error" }, cli?.error || modelsError || modelsMeta.warning) : null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-diag-foot" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), "CLI \u51ED\u636E\u7531\u5B98\u65B9\u7BA1\u7406\uFF0C\u7F51\u9875\u51ED\u636E\u7531\u672C\u673A\u52A0\u5BC6\u4FDD\u5B58\uFF1B\u4E24\u4E2A\u901A\u9053\u72EC\u7ACB\u9000\u51FA\u3002")), /* @__PURE__ */ import_react.default.createElement(EventList, { events })) : null));
}
function SettingsNavIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(BrandMark, { size });
}
var CLI_TOOL_KIND_LABELS = {
  read: "\u8BFB\u53D6",
  search: "\u641C\u7D22",
  execute: "\u6267\u884C",
  edit: "\u7F16\u8F91",
  delete: "\u5220\u9664",
  move: "\u79FB\u52A8",
  fetch: "\u7F51\u7EDC",
  other: "\u5DE5\u5177"
};
var CLI_TOOL_STATUS_LABELS = { pending: "\u7B49\u5F85\u4E2D", in_progress: "\u8FDB\u884C\u4E2D", completed: "\u5DF2\u5B8C\u6210", failed: "\u5931\u8D25", cancelled: "\u5DF2\u4E2D\u65AD" };
var CLI_TRACE_STATUS_LABELS = { running: "\u8FDB\u884C\u4E2D", completed: "\u5DF2\u5B8C\u6210", failed: "\u5931\u8D25", cancelled: "\u5DF2\u53D6\u6D88" };
function formatTraceDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return "";
  if (ms < 1e3) return `${Math.round(ms)} \u6BEB\u79D2`;
  if (ms < 6e4) return `${(ms / 1e3).toFixed(ms < 1e4 ? 1 : 0)} \u79D2`;
  const minutes = Math.floor(ms / 6e4);
  const seconds = Math.floor(ms % 6e4 / 1e3);
  return `${minutes} \u5206 ${seconds} \u79D2`;
}
function formatTraceValue(value) {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}
function CliTraceDataBlock({ label, value }) {
  if (value === void 0) return null;
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-data" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-data-label" }, label), /* @__PURE__ */ import_react.default.createElement("pre", { className: "dbw-cli-trace-pre" }, formatTraceValue(value)));
}
function CliTraceTool({ tool, now, running }) {
  const clean = toolCleanDetails(tool);
  const [open, setOpen] = (0, import_react.useState)(() => tool.status === "failed");
  (0, import_react.useEffect)(() => {
    if (tool.status === "failed") setOpen(true);
  }, [tool.status]);
  const state = tool.status === "completed" ? "completed" : tool.status === "failed" ? "failed" : tool.status === "cancelled" ? "cancelled" : tool.status === "pending" ? "pending" : "in_progress";
  const active = state === "in_progress" || state === "pending";
  const started = Number(tool.startedAt);
  const ended = Number.isFinite(Number(tool.endedAt)) ? Number(tool.endedAt) : Number(tool.updatedAt);
  const durationMs = Number.isFinite(Number(tool.durationMs)) ? Number(tool.durationMs) : Number.isFinite(started) ? Math.max(0, (running && active ? now : Number.isFinite(ended) ? ended : started) - started) : NaN;
  const history = clean.transitions;
  const hasDetails = clean.input !== void 0 || clean.result !== void 0 || clean.error !== void 0 || clean.locations !== void 0 || clean.extra !== void 0 || clean.localMeta !== void 0 || history.length > 1;
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool", "data-status": state }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-summary" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-mark", "aria-hidden": "true" }, state === "completed" ? "\u2713" : state === "failed" ? "!" : state === "cancelled" ? "\u2013" : state === "pending" ? "\xB7" : /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-spinner" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-name" }, tool.title || "CLI \u5DE5\u5177\u6D3B\u52A8"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-state" }, CLI_TOOL_STATUS_LABELS[tool.status] || "\u8FDB\u884C\u4E2D", clean.localMeta || tool.local?.name ? "" : ` \xB7 ${CLI_TOOL_KIND_LABELS[tool.kind] || "\u5DE5\u5177"}`, Number.isFinite(durationMs) ? ` \xB7 ${formatTraceDuration(durationMs)}` : "")), tool.summary ? /* @__PURE__ */ import_react.default.createElement("code", { className: "dbw-cli-trace-summary" }, tool.summary) : null, tool.local?.name ? /* @__PURE__ */ import_react.default.createElement("code", { className: "dbw-cli-trace-local-name" }, tool.local.name) : null), hasDetails ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-cli-trace-detail-toggle", "aria-expanded": open, onClick: () => setOpen((value) => !value) }, open ? "\u9690\u85CF\u660E\u7EC6" : "\u67E5\u770B\u660E\u7EC6") : null), open && hasDetails ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-detail" }, /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u9519\u8BEF", value: clean.error }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u8C03\u7528\u53C2\u6570", value: clean.input }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u7ED3\u679C", value: clean.result }), active && clean.result === void 0 && clean.error === void 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-hint" }, "\u6B63\u5728\u6267\u884C\uFF0C\u5C1A\u672A\u8FD4\u56DE\u7ED3\u679C\u2026") : null, !active && clean.result === void 0 && clean.error === void 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-hint" }, "CLI \u672A\u4E0A\u62A5\u8FD9\u9879\u64CD\u4F5C\u7684\u7ED3\u679C\u6B63\u6587\u3002") : null, /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u6587\u4EF6\u4F4D\u7F6E", value: clean.locations }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "CLI \u672C\u5730\u8F68\u8FF9 \xB7 \u9644\u52A0\u5143\u6570\u636E", value: clean.localMeta }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u5176\u4ED6\u4E0A\u62A5\u5B57\u6BB5", value: clean.extra }), history.length > 1 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-history" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-data-label" }, "\u72B6\u6001\u53D8\u5316\uFF08", history.length, " \u6B21\uFF09"), history.map((item, index) => {
    const offset = Number.isFinite(started) && Number.isFinite(Number(item.at)) ? Math.max(0, Number(item.at) - started) : void 0;
    return /* @__PURE__ */ import_react.default.createElement("div", { key: `${item.at}-${index}`, className: "dbw-cli-trace-history-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-history-time" }, offset === void 0 ? "\u2014" : `+${formatTraceDuration(offset)}`), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-history-title" }, item.title || "CLI \u5DE5\u5177\u6D3B\u52A8"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-history-state" }, CLI_TOOL_STATUS_LABELS[item.status] || item.status || "\u72B6\u6001\u672A\u77E5"));
  })) : null) : null);
}
function CliTracePlan({ entries }) {
  if (!Array.isArray(entries) || entries.length === 0) return null;
  return /* @__PURE__ */ import_react.default.createElement("ul", { className: "dbw-cli-trace-plan" }, entries.map((entry, index) => {
    const content = typeof entry === "string" ? entry : entry?.content ?? entry?.title ?? formatTraceValue(entry);
    const status = typeof entry === "object" && entry ? entry.status ?? "" : "";
    return /* @__PURE__ */ import_react.default.createElement("li", { key: index }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-plan-status" }, String(status)), /* @__PURE__ */ import_react.default.createElement("span", null, String(content)));
  }));
}
function CliTracePanelNode({ node }) {
  const data = node?.data ?? {};
  const [open, setOpen] = (0, import_react.useState)(true);
  const running = data.status === "running";
  const [now, setNow] = (0, import_react.useState)(() => Date.now());
  (0, import_react.useEffect)(() => {
    setNow(Date.now());
    if (!running) return void 0;
    const timer = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(timer);
  }, [running]);
  const started = Number.isFinite(data.startedAt) ? data.startedAt : 0;
  const elapsed = running ? Math.max(0, now - started) : Number.isFinite(data.durationMs) ? data.durationMs : Math.max(0, (Number(data.endedAt) || started) - started);
  const status = ["running", "completed", "failed", "cancelled"].includes(data.status) ? data.status : "completed";
  const duration = formatTraceDuration(elapsed);
  const phases = (0, import_react.useMemo)(() => buildCliTracePhases(data, { now }), [data, now]);
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace", "data-status": status }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-cli-trace-head", "aria-expanded": open, onClick: () => setOpen((value) => !value) }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-dot", "aria-hidden": "true" }), /* @__PURE__ */ import_react.default.createElement("strong", { className: "dbw-cli-trace-title" }, "\u8C46\u5305 CLI \u5185\u90E8\u6D3B\u52A8"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-chip" }, "\u4EC5\u89C2\u5BDF \xB7 \u4E0D\u7ECF DSH \u5BA1\u6279"), data.model ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-model" }, data.model) : null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-meta" }, CLI_TRACE_STATUS_LABELS[status] || "\u5DF2\u5B8C\u6210", duration ? ` \xB7 ${duration}` : ""), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-chevron", "aria-hidden": "true" }, open ? "\u6536\u8D77" : "\u5C55\u5F00")), open ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-phases" }, phases.map((phase, index) => {
    if (phase.type === "gap") return /* @__PURE__ */ import_react.default.createElement("div", { key: index, className: "dbw-cli-trace-phase dbw-cli-trace-gap" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-phase-mark", "aria-hidden": "true" }, "\u2026"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-phase-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("strong", null, phase.label), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-state" }, formatTraceDuration(phase.durationMs))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-hint" }, "CLI \u6CA1\u6709\u8FD4\u56DE\u8FD9\u6BB5\u8FC7\u7A0B\u7684\u601D\u8003\u6B63\u6587\uFF0C\u4EC5\u8BB0\u5F55\u5230\u8017\u65F6\u3002")));
    if (phase.type === "thought") return /* @__PURE__ */ import_react.default.createElement("div", { key: index, className: "dbw-cli-trace-phase dbw-cli-trace-thought" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-phase-mark", "aria-hidden": "true" }, "\u270E"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-phase-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("strong", null, "CLI \u8FD4\u56DE\u7684\u601D\u8003\u6B63\u6587"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-state" }, formatTraceDuration(phase.durationMs))), /* @__PURE__ */ import_react.default.createElement("pre", { className: "dbw-cli-trace-pre dbw-cli-trace-thought-text" }, phase.text)));
    if (phase.type === "plan") return /* @__PURE__ */ import_react.default.createElement("div", { key: index, className: "dbw-cli-trace-phase dbw-cli-trace-plan-phase" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-phase-mark", "aria-hidden": "true" }, "\u2630"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-phase-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("strong", null, "CLI \u8BA1\u5212\u66F4\u65B0")), /* @__PURE__ */ import_react.default.createElement(CliTracePlan, { entries: phase.entries })));
    if (phase.type === "tool") return /* @__PURE__ */ import_react.default.createElement("div", { key: index, className: "dbw-cli-trace-phase" }, /* @__PURE__ */ import_react.default.createElement(CliTraceTool, { tool: phase.tool, now, running }));
    return /* @__PURE__ */ import_react.default.createElement("div", { key: index, className: "dbw-cli-trace-phase dbw-cli-trace-answer", "data-running": phase.running ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-phase-mark", "aria-hidden": "true" }, phase.running ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-spinner" }) : "\u2713"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-phase-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("strong", null, phase.label), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-state" }, phase.running && phase.durationMs < 1e3 ? "\u6B63\u5728\u5F00\u59CB\u2026" : formatTraceDuration(phase.durationMs), phase.chars > 0 ? ` \xB7 ${phase.chars} \u5B57` : "")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-hint" }, phase.running ? data.answer?.startedAt !== void 0 ? "\u6A21\u578B\u6B63\u5728\u6D41\u5F0F\u751F\u6210\u6700\u7EC8\u56DE\u7B54\uFF0C\u6B63\u6587\u663E\u793A\u5728\u4E0B\u65B9 DSH \u6D88\u606F\u4E2D\u3002" : "\u7B49\u5F85 CLI \u4E0A\u62A5\u601D\u8003\u3001\u5DE5\u5177\u6216\u56DE\u7B54\uFF1B\u672A\u4E0A\u62A5\u7684\u5185\u5BB9\u4E0D\u4F1A\u4F2A\u9020\u3002" : "\u6700\u7EC8\u56DE\u7B54\u6B63\u6587\u7531 DSH \u539F\u751F\u6D88\u606F\u663E\u793A\uFF0C\u8FD9\u91CC\u53EA\u8BB0\u5F55\u9636\u6BB5\u8017\u65F6\u3002")));
  })), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-cli-trace-foot" }, "\u5B8C\u6574\u8BB0\u5F55 CLI \u901A\u8FC7 ACP \u5B9E\u9645\u4E0A\u62A5\u7684\u601D\u8003\u6B63\u6587\u3001\u5DE5\u5177\u53C2\u6570/\u7ED3\u679C/\u9519\u8BEF\u3001\u6BCF\u6B21\u72B6\u6001\u53D8\u5316\u4E0E\u5404\u9636\u6BB5\u8017\u65F6\u3002\u672A\u4E0A\u62A5\u7684\u601D\u8003\u663E\u793A\u4E3A\u201C\u6CA1\u6709\u8FD4\u56DE\u6B63\u6587\u201D\uFF0C\u4E0D\u4F1A\u4F2A\u9020\uFF1B\u771F\u5B9E\u8FD4\u56DE\u7684\u601D\u8003\u4E5F\u540C\u65F6\u663E\u793A\u5728 DSH \u63A8\u7406\u533A\u3002\u8FD9\u662F\u65C1\u8DEF\u89C2\u5BDF\uFF0C\u4E0D\u662F DSH \u5DE5\u5177\u8C03\u7528\u6216\u5BA1\u6279\u7ED3\u679C\u3002")) : null);
}
var CLI_NATIVE_KIND_LABELS = {
  terminal: "\u6267\u884C\u547D\u4EE4",
  tools: "\u67E5\u627E\u5DE5\u5177",
  search: "\u641C\u7D22\u5185\u5BB9",
  read: "\u8BFB\u53D6\u6587\u4EF6",
  edit: "\u7F16\u8F91\u6587\u4EF6",
  web: "\u7F51\u7EDC\u8BF7\u6C42",
  tool: "\u8C03\u7528\u5DE5\u5177"
};
function CliToolGlyph({ kind }) {
  const shapes = {
    terminal: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 4.5l3 3-3 3" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 11h5" })),
    tools: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("path", { d: "M10.3 3.2a3 3 0 0 0-3.5 4.2L3 11.2 4.8 13l3.8-3.8a3 3 0 0 0 4.2-3.5l-2 2-1.9-.4-.4-1.9z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 4l1.8 1.8" })),
    search: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "6.8", cy: "6.8", r: "3.6" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9.5 9.5L13 13" })),
    read: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 2.5h5l3 3v8H4z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9 2.5v3h3" })),
    edit: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 13l.7-3 7-7 2.3 2.3-7 7z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9.5 4l2.3 2.3" })),
    web: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "8", cy: "8", r: "5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 8h10M8 3c1.7 1.5 1.7 8.5 0 10M8 3c-1.7 1.5-1.7 8.5 0 10" })),
    tool: /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "8", cy: "8", r: "2.2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 2.5v2M8 11.5v2M2.5 8h2M11.5 8h2" }))
  };
  return /* @__PURE__ */ import_react.default.createElement("svg", { className: "dbw-cli-glyph", viewBox: "0 0 16 16", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.35", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, shapes[kind] || shapes.tool);
}
function CliChevron({ open }) {
  return /* @__PURE__ */ import_react.default.createElement("svg", { className: "dbw-cli-chevron-svg", "data-open": open ? "true" : void 0, viewBox: "0 0 12 12", width: "11", height: "11", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 4.5l3 3 3-3" }));
}
function CliRowStatusMark({ state }) {
  if (state === "in_progress" || state === "pending") return /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-spinner", "aria-hidden": "true" });
  return /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-mark", "aria-hidden": "true" }, state === "completed" ? "\u2713" : state === "failed" ? "!" : "\u2013");
}
function CliPreviewValue({ label, value, tone }) {
  const text2 = formatTraceValue(value);
  const lines = text2.split(/\r?\n/);
  const shortened = lines.length > 7 || text2.length > 640;
  const preview = shortened ? `${lines.slice(0, 7).join("\n").slice(0, 640)}${lines.length > 7 || text2.length > 640 ? "\u2026" : ""}` : text2;
  const [expanded, setExpanded] = (0, import_react.useState)(false);
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-value", "data-tone": tone }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-value-head" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-value-label" }, label), shortened ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-cli-value-toggle", "aria-expanded": expanded, onClick: () => setExpanded((value2) => !value2) }, expanded ? "\u6536\u8D77\u9884\u89C8" : `\u5C55\u5F00\u5168\u90E8 \xB7 ${text2.length.toLocaleString("en-US")} \u5B57\u7B26`) : null), /* @__PURE__ */ import_react.default.createElement("pre", { className: "dbw-cli-value-text" }, expanded ? text2 : preview));
}
function CliToolRow({ tool, now }) {
  const state = tool.status === "completed" || tool.status === "failed" || tool.status === "cancelled" ? tool.status : tool.status === "pending" ? "pending" : "in_progress";
  const active = state === "in_progress" || state === "pending";
  const clean = toolCleanDetails(tool);
  const [open, setOpen] = (0, import_react.useState)(() => state === "failed");
  (0, import_react.useEffect)(() => {
    if (state === "failed") setOpen(true);
  }, [state]);
  const started = Number(tool.startedAt);
  const ended = Number.isFinite(Number(tool.endedAt)) ? Number(tool.endedAt) : Number(tool.updatedAt);
  const durationMs = Number.isFinite(Number(tool.durationMs)) ? Number(tool.durationMs) : Number.isFinite(started) ? Math.max(0, (active ? now : Number.isFinite(ended) ? ended : started) - started) : NaN;
  const icon = toolIconKind(tool);
  const name = toolDisplayName(tool);
  const summary = toolActionSummary(tool);
  const kindLabel = CLI_NATIVE_KIND_LABELS[icon] || CLI_NATIVE_KIND_LABELS.tool;
  const hasDuration = Number.isFinite(durationMs) && durationMs >= 1;
  const statusText = state === "failed" ? "\u5931\u8D25" : state === "cancelled" ? "\u5DF2\u4E2D\u65AD" : state === "pending" ? "\u7B49\u5F85\u4E2D" : state === "in_progress" ? `\u8FD0\u884C\u4E2D${hasDuration ? ` \xB7 ${formatTraceDuration(durationMs)}` : ""}` : hasDuration ? formatTraceDuration(durationMs) : "\u5DF2\u5B8C\u6210";
  const hint = active ? "\u6B63\u5728\u6267\u884C\uFF0C\u5C1A\u672A\u8FD4\u56DE\u7ED3\u679C\u2026" : state === "cancelled" ? "\u672C\u8F6E\u5DF2\u7ED3\u675F\uFF0C\u672A\u6536\u5230\u8BE5\u5DE5\u5177\u7684\u5B8C\u6210\u901A\u77E5\u3002" : state === "failed" && clean.error === void 0 && clean.result === void 0 ? "CLI \u5C06\u8FD9\u9879\u5DE5\u5177\u6807\u8BB0\u4E3A\u5931\u8D25\uFF0C\u4F46\u6CA1\u6709\u4E0A\u62A5\u9519\u8BEF\u6B63\u6587\u3002" : "CLI \u672A\u4E0A\u62A5\u8FD9\u9879\u64CD\u4F5C\u7684\u7ED3\u679C\u6B63\u6587\u3002";
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-row-wrap", "data-status": state, "data-icon": icon }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-cli-row", "aria-expanded": open, onClick: () => setOpen((value) => !value) }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(CliToolGlyph, { kind: icon })), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-kind" }, kindLabel), name && name !== kindLabel ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-dot", "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-name" }, name)) : null, summary ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-dot", "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-summary" }, summary)) : null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-trailing" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-status" }, /* @__PURE__ */ import_react.default.createElement(CliRowStatusMark, { state }), statusText), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-row-chevron" }, /* @__PURE__ */ import_react.default.createElement(CliChevron, { open })))), open ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-row-detail" }, clean.error !== void 0 ? /* @__PURE__ */ import_react.default.createElement(CliPreviewValue, { label: "\u9519\u8BEF", value: clean.error, tone: "error" }) : null, clean.input !== void 0 ? /* @__PURE__ */ import_react.default.createElement(CliPreviewValue, { label: "\u53C2\u6570", value: clean.input }) : null, clean.result !== void 0 ? /* @__PURE__ */ import_react.default.createElement(CliPreviewValue, { label: "\u7ED3\u679C", value: clean.result, tone: state === "failed" ? "error" : void 0 }) : null, clean.result === void 0 && clean.error === void 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-row-hint" }, hint) : null, clean.localMeta !== void 0 ? /* @__PURE__ */ import_react.default.createElement(CliPreviewValue, { label: "\u9644\u52A0\u5143\u6570\u636E", value: clean.localMeta }) : null) : null);
}
function CliNativeTrace({ node }) {
  const data = node?.data ?? {};
  const tools = Array.isArray(data.tools) ? data.tools : [];
  const status = ["running", "completed", "failed", "cancelled"].includes(data.status) ? data.status : "completed";
  const running = status === "running";
  const [open, setOpen] = (0, import_react.useState)(() => running);
  const wasRunning = (0, import_react.useRef)(running);
  (0, import_react.useEffect)(() => {
    if (running) setOpen(true);
    else if (wasRunning.current) setOpen(false);
    wasRunning.current = running;
  }, [running]);
  const [now, setNow] = (0, import_react.useState)(() => Date.now());
  (0, import_react.useEffect)(() => {
    setNow(Date.now());
    if (!running) return void 0;
    const timer = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(timer);
  }, [running]);
  const started = Number.isFinite(data.startedAt) ? data.startedAt : 0;
  const elapsed = running ? Math.max(0, now - started) : Number.isFinite(data.durationMs) ? data.durationMs : Math.max(0, (Number(data.endedAt) || started) - started);
  const duration = elapsed >= 1 ? formatTraceDuration(elapsed) : "";
  const title = running ? "\u8C46\u5305 CLI \u6B63\u5728\u5904\u7406" : status === "failed" ? "\u8C46\u5305 CLI \u5904\u7406\u5931\u8D25" : status === "cancelled" ? "\u8C46\u5305 CLI \u5DF2\u4E2D\u65AD" : "\u8C46\u5305 CLI \u5DF2\u5B8C\u6210\u5904\u7406";
  const meta = [duration, tools.length > 0 ? `${tools.length} \u9879\u64CD\u4F5C` : ""].filter(Boolean).join(" \xB7 ");
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-native", "data-status": status }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-cli-native-head", "aria-expanded": open, onClick: () => setOpen((value) => !value) }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-native-chevron" }, /* @__PURE__ */ import_react.default.createElement(CliChevron, { open })), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-native-title" }, title), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-native-badge" }, "\u4EC5\u89C2\u5BDF \xB7 CLI"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-native-meta" }, meta)), open ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-native-body" }, tools.length > 0 ? /* @__PURE__ */ import_react.default.createElement("ol", { className: "dbw-cli-native-list" }, tools.map((tool) => /* @__PURE__ */ import_react.default.createElement("li", { key: tool.id }, /* @__PURE__ */ import_react.default.createElement(CliToolRow, { tool, now })))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-native-empty" }, running ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-spinner", "aria-hidden": "true" }), /* @__PURE__ */ import_react.default.createElement("span", null, "CLI \u6B63\u5728\u5206\u6790\u8BF7\u6C42\uFF0C\u7B49\u5F85\u4E0A\u62A5\u5185\u90E8\u64CD\u4F5C\u2026")) : /* @__PURE__ */ import_react.default.createElement("span", null, "\u672C\u8F6E CLI \u6CA1\u6709\u4E0A\u62A5\u539F\u751F\u5DE5\u5177\u64CD\u4F5C\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-native-foot" }, "CLI \u5185\u90E8\u8FC7\u7A0B\u7531 ACP \u4E0E\u5B98\u65B9 CLI \u672C\u5730\u8F68\u8FF9\u65C1\u8DEF\u89C2\u5BDF \xB7 \u4E0D\u662F DSH \u5DE5\u5177\u8C03\u7528\u6216\u5BA1\u6279\uFF0C\u771F\u5B9E\u8FD4\u56DE\u7684\u601D\u8003\u7531 DSH \u539F\u751F\u63A8\u7406\u533A\u663E\u793A\u3002")) : null);
}
function CliTraceStepNode({ node }) {
  const mode = useCliActivityDisplay();
  const data = node?.data ?? {};
  const tool = Array.isArray(data.tools) ? data.tools[0] : void 0;
  const active = tool?.status === "in_progress" || tool?.status === "pending";
  const [now, setNow] = (0, import_react.useState)(() => Date.now());
  (0, import_react.useEffect)(() => {
    setNow(Date.now());
    if (!active || mode !== "cards") return void 0;
    const timer = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(timer);
  }, [active, mode]);
  if (mode !== "cards" || !tool) return null;
  const status = tool.status === "completed" || tool.status === "failed" || tool.status === "cancelled" ? tool.status : "in_progress";
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-step-card", "data-status": status }, /* @__PURE__ */ import_react.default.createElement(CliToolRow, { tool, now }));
}
function DoubaoCliActivityNode({ node }) {
  const mode = useCliActivityDisplay();
  if (mode === "native") return /* @__PURE__ */ import_react.default.createElement(CliNativeTrace, { node });
  if (mode === "panel") return /* @__PURE__ */ import_react.default.createElement(CliTracePanelNode, { node });
  return null;
}
function cliActivityDefinition() {
  return {
    kind: CLI_TRACE_NODE_KIND,
    target: "chat",
    match: (event) => {
      if (event?.type !== CLI_TRACE_RECORD || !event.data?.traceId) return null;
      return { id: String(event.data.traceId), role: event.data.phase === "begin" ? "start" : "update" };
    },
    start: (_context, match) => {
      const event = match?.event ?? {};
      return foldCliTrace(void 0, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 });
    },
    update: (context, match) => {
      const event = match?.event ?? {};
      const next = foldCliTrace(context.state, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 });
      return next === context.state ? context.state : next;
    },
    buildViewNode: (context) => {
      const state = context.state;
      if (!state || !state.traceId) return null;
      return {
        key: context.key,
        kind: CLI_TRACE_NODE_KIND,
        id: context.id,
        target: "chat",
        anchorSeq: state.seq,
        location: context.start?.location ?? { kind: "unresolved" },
        visibility: "visible",
        data: state
      };
    }
  };
}
function cliToolStepDefinition() {
  const replayedStarts = /* @__PURE__ */ new Set();
  return {
    kind: CLI_TOOL_STEP_NODE_KIND,
    target: "chat",
    match: (event) => {
      const data = event?.data;
      if (event?.type !== CLI_TRACE_RECORD || data?.phase !== "tool" || !data.tool?.id || !data.traceId) return null;
      const id = `${data.traceId}:tool:${data.tool.id}`;
      let role;
      if (data.stepStart === true) role = "start";
      else if (data.stepStart === false) role = "update";
      else if (replayedStarts.has(id)) role = "update";
      else {
        replayedStarts.add(id);
        role = "start";
      }
      return { id, role };
    },
    start: (_context, match) => {
      const event = match?.event ?? {};
      return foldCliToolStep(void 0, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 });
    },
    update: (context, match) => {
      const event = match?.event ?? {};
      const next = foldCliToolStep(context.state, event.data, { seq: Number(event.seq) || 0, time: Number(event.time) || 0 });
      return next === context.state ? context.state : next;
    },
    buildViewNode: (context) => {
      const state = context.state;
      if (!state?.traceId || !state.tools?.length) return null;
      return {
        key: context.key,
        kind: CLI_TOOL_STEP_NODE_KIND,
        id: context.id,
        target: "chat",
        anchorSeq: state.seq,
        location: context.start?.location ?? { kind: "unresolved" },
        visibility: "visible",
        data: state
      };
    }
  };
}
var inject = ["slots"];
function apply(ctx) {
  ctx.effect(() => {
    if (typeof document === "undefined") return void 0;
    const style = document.createElement("style");
    style.dataset.plugin = NS;
    style.textContent = client_default;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, `${NS}: styles`);
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay",
    id: `${NS}.cli-permissions`,
    order: 22
  }, () => /* @__PURE__ */ import_react.default.createElement(PermissionRequests, { floating: true })));
  ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "doubao-work",
    order: 16,
    label: () => "\u8C46\u5305\u5DE5\u4F5C"
  }, DoubaoWorkSection));
  ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
    name: "settings.section.icon",
    id: "doubao-work"
  }, SettingsNavIcon));
  ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({
    name: "plugins.bundle.config",
    key: "dsh-doubao-work",
    inject: () => ({ embedded: true })
  }, DoubaoWorkSection));
  const uiConversationOf = (scope) => {
    try {
      return scope?.uiConversation ?? scope?.get?.("uiConversation") ?? void 0;
    } catch {
      return void 0;
    }
  };
  ctx.inject(["uiConversation"], (scope) => {
    try {
      scope.effect(() => {
        const uiConversation = uiConversationOf(scope);
        if (typeof uiConversation?.events?.register !== "function") return void 0;
        const disposers = [];
        for (const [name, definition] of [["overview", cliActivityDefinition()], ["tool steps", cliToolStepDefinition()]]) {
          try {
            disposers.push(uiConversation.events.register(definition));
          } catch (error) {
            console.warn(`[dsh-doubao-work] CLI activity ${name} definition unavailable:`, error);
          }
        }
        return () => {
          for (const dispose of disposers.reverse()) {
            try {
              dispose?.();
            } catch {
            }
          }
        };
      }, `${NS}: CLI activity definition`);
    } catch (error) {
      console.warn("[dsh-doubao-work] CLI activity definition registration failed:", error);
    }
  });
  try {
    const registerNode = () => ctx.slots.register({
      name: "conversation.chat.node",
      key: CLI_TRACE_NODE_KIND
    }, DoubaoCliActivityNode);
    const injected = ctx.slots.inject("conversation.chat.node", registerNode);
    if (typeof injected === "function") ctx.effect(() => injected, `${NS}: CLI activity chat node`);
    const registerStepNode = () => ctx.slots.register({
      name: "conversation.chat.node",
      key: CLI_TOOL_STEP_NODE_KIND
    }, CliTraceStepNode);
    const injectedSteps = ctx.slots.inject("conversation.chat.node", registerStepNode);
    if (typeof injectedSteps === "function") ctx.effect(() => injectedSteps, `${NS}: CLI tool step chat node`);
  } catch (error) {
    console.warn("[dsh-doubao-work] conversation chat slot unavailable:", error);
  }
}
return module.exports;}});
