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
`;

// src/assets/doubao-avatar.svg
var doubao_avatar_default = 'data:image/svg+xml,<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1797650223098" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1801" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><path d="M511.80883257-508.87557546c-0.01357283-0.00138598-0.06279037-0.00605678-0.10936413-0.01040403-0.28029138-0.02601001-0.59544595-0.10623804-0.86455791-0.22005928-0.23195307-0.09816029-0.50021635-0.25338385-0.59989696-0.34713588-0.02133921-0.02008753-0.07690658-0.06697881-0.12350478-0.10422318C509.49560284-510.04984171 509.09237452-510.81973175 509.02769142-511.62670742l-0.00842578-0.10530999 0.00383433-0.19818893 0.00384656-0.19815837 0.01122826-0.08583911C509.16374939-513.1750354 509.70622284-513.9925677 510.52437183-514.45387285l0.08116829-0.04577393 0.08116834-0.08135149c0.27298295-0.27354466 0.59445683-0.45869195 0.92100449-0.53041483l0.04233037-0.00934161h0.52932192l0.0792206 0.02286559 0.07925116 0.02283507 0.06972635 0.03592557c0.07575261 0.03902722 0.15312932 0.09402678 0.2105345 0.149643l0.03646285 0.03529055 0.01648522-0.00373665c0.00907297-0.00202707 0.04158548-0.010404 0.0722907-0.01856113l0.05582383-0.01486111h0.11096379l0.04193352 0.01707136 0.04198234 0.01704694 0.06917074 0.05879115c0.08794556 0.07476352 0.09391688 0.07889703 0.20349471 0.14003885 0.12963483 0.07236398 0.19125291 0.11872406 0.28466303 0.21411241 0.04499852 0.04598154 0.10248308 0.09820913 0.12771766 0.11603148C514.32585616-513.87070532 514.75058855-513.2422279 514.91062946-512.50588833c0.23483494 1.08042875-0.13211982 2.17825244-0.97152865 2.90648374-0.04136568 0.03590113-0.07681499 0.06948213-0.07881764 0.07463527-0.00197212 0.00514705-0.03323297 0.03160887-0.06945771 0.05879115-0.43099679 0.32339107-0.93604878 0.52096942-1.47736828 0.57797162l-0.11291149 0.01189378-0.18352319 0.00152641c-0.10090782 0.00085478-0.19458659 0.00039686-0.2081594-0.00098911z m0.5158773-3.07106724c0.00965911-0.0778102-0.00605678-0.14590636-0.02616875-0.11336332-0.00714359 0.01154575-0.00821208 0.08346403-0.0015203 0.10277616 0.00506767 0.01466573 0.02616876 0.02272518 0.02768905 0.01058716z m0.64279515-0.2251575c0.0230732-0.0209118 0.01181441-0.05185517-0.01886641-0.05185516-0.02971002 0-0.04198235 0.03113262-0.02066758 0.0524474 0.01414066 0.01413454 0.02339068 0.01397579 0.03953399-0.00059224z m-1.65760663-0.13187561c0.00197212-0.005202 0.00109291-0.01355451-0.00200264-0.01856111l-0.00560495-0.00907298-0.00783964 0.00485398c-0.00432278 0.00266816-0.00787016 0.01102068-0.00787019 0.0185428v0.01370716h0.00984229c0.00541569 0 0.01147249-0.00426785 0.01347513-0.00946374z m0.8798159-1.08398222c0.00399919-0.00752213 0.00730844-0.02021576 0.00730844-0.02824466v-0.01456196h-0.02825076v0.05644051h0.0068322c0.00373056 0 0.0100804-0.00613615 0.014104-0.01363389z m0.20490511-0.02869648v-0.01414065H512.28171399v0.02827519h0.11288099z m-0.0788726-0.07708976l0.01013536-0.0056538-0.0076809-0.00472577c-0.00933552-0.00578814-0.00282691-0.02547272 0.0084258-0.02547269 0.00448764 0 0.01222348-0.00653303 0.01723619-0.01453142l0.00906688-0.01456805 0.01909843 0.00221635 0.01907399 0.00218581 0.00221634 0.01941591 0.00224078 0.01941593h0.0273105v-0.01333471c0-0.00730844 0.00475019-0.02240767 0.01056275-0.03350161 0.01342019-0.02574135 0.01342019-0.03787936 0.00003053-0.03787937h-0.01059328v-0.01674776c0-0.00923172 0.00477461-0.02075305 0.01059328-0.02558261 0.01874429-0.01555105-0.00725961-0.04240974-0.02822636-0.0291544-0.00388928 0.00245446-0.01658902 0.00522643-0.02824466 0.00613617-0.01163123 0.00095858-0.0378244 0.00365728-0.05820502 0.00600183l-0.03707342 0.00426784v0.0268648h0.03058924c0.03529057 0 0.03980264 0.00279638 0.03486318 0.02160173-0.00423731 0.01621656-0.01986773 0.01813372-0.02565589 0.00309556-0.00221635-0.00581868-0.00725349-0.01059327-0.01114889-0.01059328h-0.00709474l0.00407855 0.02053936 0.0041091 0.02053935-0.0144093 0.007687c-0.00791902 0.00426785-0.02474614 0.00772973-0.03744585 0.00772973h-0.02304878l0.00848684 0.00845632c0.01120385 0.01120385 0.01080087 0.03339782-0.00064109 0.03779387-0.00498832 0.00192328-0.00960419 0.01014147-0.01021474 0.0183047l-0.001099 0.01477562 0.03627968-0.00479903c0.02000817-0.00266816 0.04086501-0.0073634 0.04641503-0.01048338z m-0.11872407-0.02171163v-0.02825077h-0.05647102v0.05647101h0.05647102z m0.05644049-0.07058115v-0.01414064h-0.02822024v0.02827519h0.02822024z m0.23996367-0.11293591v-0.01411013h-0.04233646v0.02824467h0.04233646z" fill="%23CAE3FD" p-id="1802"></path><path d="M474.334 0l-15.601 2.005-15.605 2.001-14.67 4.5c-19.118 5.858-37.769 13.827-56.096 23.958-31.892 17.641-70.49 49.52-89.096 73.596-2.949 3.814-8.59 10.743-12.538 15.396-17.572 20.708-47.008 70.765-56.537 96.148-0.834 2.228-3.163 7.95-5.172 12.713-17.947 42.586-37.427 112.369-41.626 149.114-5.88 51.517-7.715 119.678-4.015 149.11 0.284 2.229 0.817 9.507 1.189 16.183 0.37 6.675 1.406 22.018 2.298 34.102 0.89 12.08 2.175 35.483 2.857 52.015 1.909 46.396 3.473 69.76 4.87 72.827l1.281 2.809 8.213 3.364c4.513 1.852 14.71 4.775 22.657 6.5a2881.1 2881.1 0 0 1 23.788 5.274c5.133 1.18 17.095 3.495 26.583 5.155 9.49 1.66 25.055 4.526 34.588 6.365 9.537 1.84 20.721 3.504 24.854 3.696l7.514 0.35 0.577-8.091 0.576-8.091 19.651 0.34c10.808 0.188 24.072 0.835 29.476 1.442 5.404 0.612 17.628 1.39 27.165 1.73 9.537 0.345 20.59 0.909 24.561 1.25l7.226 0.624-0.022 8.288c-0.104 37.807-12.713 74.618-32.232 94.116l-7.235 7.226-3.084 0.63c-8.45 1.72-12.071 3.245-17.17 7.216-11.437 8.908-21.913 14.666-74.059 40.735-51.67 25.824-73.046 37.903-74.697 42.202l-0.786 2.045 2.634 2.817c1.446 1.547 7.576 6.09 13.613 10.092 74.151 49.131 155.79 76.279 245.053 81.504 19.37 1.136 53.002 0.463 62.766-1.245 3.687-0.647 11.49-1.341 17.34-1.538 19.755-0.664 67.086-10.201 93.002-18.742 58.34-19.222 114.92-48.755 151.989-79.337l5.491-4.526v-2.15c0-1.179-4.207-8.413-9.349-16.076l-9.358-13.928-8.27-7.606c-13.853-12.726-23.045-16.06-55.527-20.14-29.493-3.713-43.25-5.723-55.046-8.06a1929.621 1929.621 0 0 0-21.966-4.185l-10.979-2.019-9.249-4.316c-5.085-2.372-12.32-5.116-16.077-6.095l-6.824-1.778-5.015-4.919-5.01-4.923-4.72-9.057-4.709-9.06-2.804-11.224c-4.212-16.864-6.672-49.096-3.95-51.814l1.175-1.17 7.209 0.89c3.962 0.49 20.987 1.958 37.833 3.256 16.85 1.297 37.694 2.927 46.322 3.612l15.693 1.254 31.123-1.28c41.224-1.7 38.117-0.48 36.33-14.242-0.598-4.605-1.11-20.708-1.127-35.78l-0.035-27.414 2.95-18.83c1.616-10.349 4.364-24.281 6.098-30.956l3.146-12.137 16.155-2.027 16.156-2.023 11.56-3.565c12.966-4.001 18.467-6.828 29.747-15.29l7.78-5.841 4.588-6.536c8.47-12.07 12.739-26.003 12.77-41.634l0.017-9.87-1.77-6.793c-0.974-3.74-3.442-9.956-5.486-13.818l-3.723-7.02-7.986-8.433-7.99-8.427-8.773-5.723c-13.35-8.707-13.975-9.2-13.975-11.07 0-0.962 2.08-5.19 4.622-9.406 6.4-10.616 11.568-24.5 13.442-36.134l1.582-9.83 0.734-26.584 0.73-26.584-1.368-12.713c-0.751-6.994-2.433-18.698-3.73-26.012-2.098-11.813-3.889-19.2-12.504-51.603-1.206-4.544-3.032-15.728-4.054-24.854l-1.866-16.593-4.478-16.758c-6.011-22.486-10.074-32.653-20-50.08l-8.362-14.679-7.514-8.943c-21.9-26.081-42.526-42.333-73.976-58.292l-9.821-4.98-10.704-10.184-10.708-10.18-6.378-2.826-6.383-2.818H638.88l-8.607 2.888c-10.454 3.508-11.096 3.53-13.87 0.437-1.21-1.354-7.406-6.614-13.762-11.695l-11.56-9.24-13.29-6.662-13.294-6.663-13.87-3.718-13.871-3.722-31.21-0.611L474.333 0z m-5.304 449.939h1.162c1.791 0 4.714 11.219 4.806 18.419 0.043 3.538 0.458 7.405 0.926 8.593l0.847 2.154-2.503 5.19c-1.372 2.853-3.224 5.649-4.106 6.203-4.767 3.024-5.138 1.735-2.106-7.274l2.394-7.099 0.179-8.76c0.1-4.814-0.218-10.703-0.708-13.088l-0.891-4.334z m-72.766 6.099c1.817-0.46 3.862 0.332 4.744 2.73l0.91 2.464-1.713 2.447c-2.845 4.063-7.362 2.315-7.362-2.849 0-2.617 1.6-4.33 3.42-4.792z m334.682 15.491l1.485 1.805c3.18 3.844 4.347 13.473 2.43 19.97-0.848 2.865-2.762 6.64-4.256 8.378l-2.708 3.163 0.834-4.045c0.463-2.224 1.15-9.72 1.53-16.658l0.685-12.613z m-66.414 2.687h2.783c5.264 0 8.152 5.487 4.967 9.441-3.123 3.88-9.275 3.115-10.686-1.332l-0.773-2.447 1.857-2.831 1.852-2.83z m-102.439 26.698c2.678-1.263 4.474 8.676 3.09 19.825-0.25 1.988-3.701 0.668-4.536-1.734-1.092-3.163-0.921-14.942 0.25-16.838 0.41-0.664 0.812-1.074 1.196-1.253z m-10.965 491.145c0.511 0-1.416 2.341-4.277 5.198-6.737 6.746-7.55 6.833-4.264 0.472 1.555-3.001 5.574-5.67 8.54-5.67z" fill="%23EEC5B9" p-id="1803"></path><path d="M478.96 1022.509c-89.8-7.156-169.814-34.666-240.75-82.766-11.895-8.07-14.294-10.49-13.263-13.39 1.337-3.745 24.758-16.864 75.104-42.072 51.918-25.994 62.7-31.905 72.914-39.996 5.841-4.626 11.73-7.116 16.829-7.116h3.958l5.832-5.243c19.808-17.811 31.717-49.555 34.382-91.63l0.8-12.613-1.45-0.891c-0.796-0.494-11.687-1.315-24.2-1.826-12.511-0.512-28.182-1.486-34.827-2.172-6.64-0.681-20.402-1.363-30.573-1.516l-18.493-0.28-0.576 8.092-0.581 8.095-7.515-0.34c-4.128-0.184-15.312-1.901-24.849-3.82a1374.076 1374.076 0 0 0-30.053-5.67c-6.99-1.205-25.789-5.059-41.77-8.562l-29.052-6.379-6.3-2.778-6.29-2.783-1.918-6.824c-2.648-9.45-2.958-12.94-4.304-48.384-1.62-42.727-2.883-65.912-5.718-105.187l-2.42-33.522-0.023-26.583c-0.03-37.825 3.928-87.533 8.244-103.566 0.616-2.298 1.67-10.879 2.333-19.053 0.664-8.182 1.936-18.008 2.822-21.839 0.892-3.831 3.255-14.247 5.252-23.15 9.087-40.485 21.162-76.135 39.354-116.165C267.783 101.513 354.162 25.033 445.439 4.613l10.402-2.328 38.257-0.524 38.257-0.516 15.225 3.679 15.23 3.682 12.403 6.117c13.355 6.588 21.861 12.42 35.67 24.465l8.786 7.663 9.979-3.338 9.982-3.338 11.56 0.092 11.555 0.096 6.938 3.565 6.933 3.565 8.13 8.475 8.13 8.48 15.567 8.187c68.59 36.064 106.772 90.975 112.054 161.15l1.088 14.452 4.6 14.448a430.205 430.205 0 0 1 14.16 57.799l2.664 15.6v31.788l0.009 31.787-1.547 10.878c-1.935 13.661-8.947 32.622-15.78 42.678-1.572 2.307-2.852 5.33-2.852 6.71v2.517l9.82 6.601c9.022 6.064 23.697 19.996 23.697 22.49 0 0.582-3.39-0.532-7.536-2.472l-7.536-3.525-2.7 0.677-2.705 0.677-1.987 5.513c-1.093 3.028-2.438 6.549-2.989 7.82-0.546 1.272-1.31 3.937-1.703 5.924-0.385 1.984-1.975 4.806-3.535 6.27-1.555 1.463-2.826 3.696-2.826 4.967 0 1.267-0.682 3.128-1.512 4.133-2.315 2.804-9.537 20.463-12.329 30.144-1.371 4.766-3.272 10.1-4.22 11.848-0.948 1.748-1.424 3.67-1.061 4.26 0.367 0.594-0.193 3.228-1.241 5.854l-1.914 4.77 1.206 2.53c0.664 1.39 1.53 3.508 1.922 4.714l0.708 2.184 7.195-0.699c20.184-1.966 37.886-10.48 47.052-22.639l3.914-5.198 0.455 1.363c0.249 0.747-1.005 4.036-2.783 7.304l-3.233 5.942-6.575 5.933c-15.963 14.408-34.199 21.66-63.137 25.107-6.523 0.777-12.307 1.983-12.858 2.678-1.795 2.272-8.073 29.8-10.489 46.016l-2.364 15.859 0.035 27.488c0.018 15.12 0.525 31.258 1.123 35.867 1.787 13.762 4.893 12.539-36.33 14.238l-31.123 1.28-15.689-1.254a22870.472 22870.472 0 0 0-46.322-3.612c-16.85-1.298-33.88-2.766-37.846-3.255-3.967-0.494-7.812-0.524-8.55-0.07l-1.337 0.83 0.634 17.737 0.633 17.746 2.534 12.136 2.534 12.141 4.312 9.262 4.316 9.266 6.366 6.837 6.36 6.837 3.723 0.263c5.823 0.401 9.205 1.485 19.174 6.142l9.284 4.338 10.978 2.014c6.042 1.11 15.925 2.993 21.962 4.194 11.8 2.333 25.557 4.347 55.055 8.052 32.482 4.085 41.67 7.418 55.519 20.144l8.278 7.602 9.35 13.936c5.146 7.659 9.349 14.636 9.349 15.496 0 5.374-43.6 35.077-78.63 53.57-51.079 26.968-132.167 51.018-172.198 51.075-4.767 0.009-12.744 0.795-17.729 1.748l-9.06 1.734-27.35-0.197c-15.045-0.104-29.432-0.358-31.978-0.559z m84.405-9.673l2.114-2.337-1.354-1.359-1.363-1.363-1.027 1.101c-0.568 0.603-1.38 2.272-1.813 3.696l-0.786 2.604h1.057c0.581 0 2.01-1.053 3.172-2.342z m-11.337-17.885c5.788-2.753 6.247-4.046 1.428-4.046-7.34 0-13.814 6.108-13.814 13.041 0 4.858 1.499 4.47 4.544-1.18l2.97-5.504z m11.035-31.792c23.137-2.25 40.38-8.261 54.592-19.039l6.925-5.251 4.92-7.213 4.918-7.217 2.888-9.284c3.067-9.864 4.876-24.858 3.613-29.9l-0.765-3.04-11.821-5.82a1345.08 1345.08 0 0 1-19.913-10.004 332.874 332.874 0 0 0-12.137-6.016 41.503 41.503 0 0 1-7.313-4.425c-1.796-1.429-4.225-2.6-5.395-2.6-1.171 0-3.605-0.73-5.405-1.625a102.666 102.666 0 0 0-6.16-2.787l-4.626-1.861c-0.952-0.393-3.814-1.962-6.357-3.495a129.097 129.097 0 0 0-8.09-4.478c-1.91-0.93-5.26-3.045-7.45-4.7-2.188-1.661-4.63-3.015-5.43-3.015-0.8 0-2.852-1.302-4.57-2.888-1.712-1.59-4.176-2.892-5.473-2.892-1.298 0-3.465-1.036-4.815-2.307l-2.455-2.307-3.399-0.157c-1.87-0.087-4.377-0.402-5.574-0.708l-2.176-0.554 1.599-1.101 1.599-1.106-4.627 0.555-17.042 2.04-12.42 1.486-0.638 2-0.634 1.997-3.416 0.752c-1.879 0.415-3.417 1.227-3.417 1.813 0 0.585-0.389 0.974-0.865 0.865-1.59-0.372-7.75 2.97-12.547 6.81-2.608 2.084-5.01 3.793-5.343 3.793-0.332 0-2.604 1.834-5.054 4.076-2.447 2.245-6.396 4.661-8.773 5.373-2.377 0.712-5.47 2.521-6.876 4.015-1.407 1.494-3.128 2.717-3.823 2.717-0.699 0-4.037 1.822-7.414 4.046-3.381 2.228-6.75 4.05-7.488 4.054-1.533 0.009-11.079 8.912-16.658 15.544l-3.757 4.46v2.766c0 11.184 30.638 45.348 50.87 56.72 3.504 1.966 12.844 6.002 20.76 8.965l14.39 5.382 13.339 2.687c7.34 1.476 14.64 2.918 16.23 3.202 5.54 0.987 42.272 0.764 53.473-0.328z m1.416-241.636l8.078-1.17 17.807-8.686c9.799-4.78 19.79-10.384 22.215-12.455 2.42-2.075 5.81-4.522 7.532-5.44 1.72-0.917 6.16-4.53 9.873-8.025 8.724-8.213 12.198-10.782 17.16-12.67 2.224-0.847 5.964-3.022 8.31-4.84 2.346-1.813 4.85-3.298 5.557-3.298 0.712 0 3.473-2.447 6.138-5.43 2.665-2.989 6.038-6.58 7.488-7.978 1.455-1.398 2.844-3.578 3.089-4.84 0.65-3.369 3.276-7.183 4.95-7.183 0.8 0 1.454-0.786 1.454-1.747 0-2.054 5.252-7.733 8.948-9.673 1.42-0.747 2.927-2.708 3.337-4.36 0.415-1.651 2.11-5.312 3.77-8.143 1.66-2.827 3.649-6.265 4.413-7.641 0.769-1.372 2.119-3.023 2.997-3.67 1.914-1.411 3.224-7.335 1.813-8.209-0.55-0.336-1.005-1.612-1.005-2.826v-2.207l-3.495-2.59-3.5-2.587 0.569-1.494 0.577-1.49h-2.316c-1.267 0-2.604-0.764-2.962-1.703-0.358-0.93-2.377-2.32-4.491-3.085l-3.84-1.389-1.223-2.691c-0.678-1.481-2.05-2.691-3.045-2.691h-1.818l-1.66-3.757c-2.184-4.968-3.962-6.982-7.567-8.572-1.642-0.725-3.05-2.018-3.119-2.874-0.074-0.857-0.891-4.522-1.809-8.144l-1.673-6.588 1.573-2.084c2.547-3.35 1.948-4.775-3.08-7.34-7.165-3.656-14.561-11.07-19.048-19.1l-4.032-7.208-1.678-7.908c-0.917-4.355-1.682-11.459-1.695-15.788l-0.022-7.868-1.066 0.655c-1.573 0.97-4.893 11.62-5.723 18.34l-0.725 5.828-3.438 0.917-3.443 0.918-1.127-1.127c-0.62-0.62-1.337-4.64-1.59-8.93-0.258-4.286-0.93-8.292-1.503-8.895-0.568-0.603-1.031-1.992-1.031-3.084s-0.9-3.552-1.997-5.466l-1.996-3.477 1.415-3.923c0.782-2.158 1.42-4.832 1.42-5.946 0-1.114 0.782-2.805 1.735-3.757l1.734-1.735v-7.846l2.403-1.284c1.32-0.708 3.14-1.005 4.045-0.656l1.643 0.634v-4.526l4.334-3.98 4.334-3.984 3.713-0.7 3.705-0.698 2.372-3.334 2.372-3.333 8.37-2.43c4.601-1.336 9.83-2.904 11.63-3.49 1.792-0.585 4.006-0.778 4.92-0.428 0.913 0.35 2.826-0.11 4.25-1.018l2.591-1.66 7.252 0.218c3.989 0.127 7.501-0.174 7.803-0.668 0.306-0.494 1.594-0.625 2.866-0.293l2.31 0.607v-3.74h2.168c1.197 0 2.818-0.777 3.608-1.734l1.442-1.73h8.882l4.054-3.56c4.002-3.513 6.946-3.744 5.68-0.45l-0.656 1.695h1.214c0.669 0 1.543-0.533 1.945-1.184 0.402-0.655 2.123-1.044 3.827-0.87l3.088 0.324 0.372-2.604 0.367-2.6h2.232c2.927 0 2.87-1.952-0.079-2.891-1.27-0.402-2.315-1.197-2.315-1.765 0-1.717-8.357-3.417-18.323-3.723-5.172-0.161-9.41-0.73-9.41-1.266l-0.004-0.983-7.226 0.917c-3.976 0.511-9.699 0.83-12.73 0.712-3.028-0.114-7.838 0.581-10.691 1.551l-5.19 1.76-9.734 0.245-9.733 0.24-3.268-2.415c-1.8-1.333-4.439-4.138-5.872-6.239l-2.6-3.823v-9l2.242-4.394c4.596-9.009 13.067-14.312 27.235-17.06l8.09-1.569h29.39l16.513 3.539c9.087 1.944 20.097 3.976 24.478 4.504l7.965 0.97 3.307-1.153 3.307-1.15v-13.132l-2.315-1.979-2.312-1.979v-7.855l-3.634-7.934c-2.001-4.36-5.06-9.493-6.79-11.402-1.734-1.905-5.985-7.208-9.449-11.778-10.079-13.299-31.621-35.61-46.012-47.663-18.082-15.138-19.458-16.165-44.5-32.967-12.08-8.109-23.897-16.597-26.256-18.86l-4.286-4.12-6.116-0.493-6.112-0.494-15.029 3.102c-32.433 6.693-63.347 20.524-86.431 38.672-3.67 2.888-8.904 6.81-11.621 8.72-9.384 6.575-25.243 23.508-29.542 31.542-0.716 1.337-3.32 4.762-5.775 7.602-2.46 2.84-6.182 8.676-8.27 12.962l-3.797 7.79-1.153 10.061c-1.63 14.19-1.062 14.95 13.084 17.458 26.938 4.779 45.086 17.379 45.077 31.293l-0.004 4.972-2.39 3.918-2.39 3.915-7.745-0.647c-4.26-0.358-11.08-1.804-15.156-3.215-4.076-1.407-12.569-3.727-18.873-5.147l-11.472-2.586-4.216 0.494c-5.732 0.668-8.921 2.416-10.424 5.71l-1.258 2.77 0.712 5.181c0.389 2.853 1.42 5.775 2.29 6.496 0.864 0.721 1.572 2.128 1.572 3.128 0 2.062 5.575 8.292 7.444 8.323 2.526 0.044 14.885 9.087 22.674 16.601 6.667 6.422 13.255 11.097 15.658 11.11l2.425 0.009 2.14 4.753c1.18 2.612 3.539 6.247 5.247 8.073 5.107 5.461 7.925 18.035 7.969 35.51l0.022 9.61-1.263 2.36-1.263 2.36-4.73-4.929-4.737-4.923-1.441-5.557c-1.879-7.253-9.516-20.184-14.942-25.296l-4.285-4.045 0.72 3.469c0.394 1.909 1.294 6.33 1.993 9.83l1.28 6.352-0.734 6.937-0.734 6.933-3.495 8.804-3.495 8.803-5.627 6.317c-3.102 3.477-10.136 9.349-15.645 13.05l-10.013 6.727 0.503 4.16c0.28 2.284 0.013 5.587-0.586 7.339l-1.088 3.176h-2.359c-1.302 0-5.802 2.176-10.004 4.836l-7.637 4.836-3.18-0.231-3.18-0.232v1.791c0 0.983-0.918 2.163-2.041 2.622-2.464 1-12.984 12.158-12.984 13.77 0 1.844-3.364 8.073-5.173 9.572l-1.66 1.376 1.38 2.215 1.386 2.21-1.433 2.299c-2.163 3.464-1.77 5.33 2.031 9.663 1.91 2.172 3.469 4.448 3.469 5.05 0 0.612 1.77 3.4 3.932 6.204 2.158 2.81 6.85 10.922 10.424 18.039l6.496 12.931 2.29 0.73 2.289 0.725v6.234l8.09 8.638c4.448 4.748 8.092 9.121 8.092 9.711 0 0.594 0.305 0.774 0.677 0.402 0.865-0.865 5.102 2.726 5.102 4.325 0 2.172 10.433 13.194 17.72 18.72 3.923 2.971 8.65 7.196 10.507 9.38l3.377 3.971 7.178 3.22c3.95 1.774 7.514 3.757 7.92 4.417 1.761 2.848 14.828 8.995 25.514 12.001 6.374 1.791 14.185 3.989 17.366 4.875 10.598 2.958 26.099 3.648 39.284 1.744zM539.2 667.809l-9.109-1.595-6.313-3.189c-3.473-1.76-8.3-5.185-10.734-7.619l-4.42-4.421-1.718-5.042-1.717-5.037 1.276-1.275c0.699-0.7 3.77-1.276 6.824-1.276h5.548v-1.11c0-0.611-3.77-2.228-8.379-3.595-15.042-4.465-26.3-10.455-26.3-13.993v-1.197l4.915 0.733c2.7 0.407 10.891 1.031 18.205 1.39l13.294 0.655 13.25-2.425c7.287-1.332 16.798-2.42 21.132-2.42h7.881l4.15-1.734c2.28-0.957 6.348-1.735 9.04-1.735h4.888l3.932 2.892c2.158 1.59 7.824 4.832 12.59 7.2l8.673 4.308 10.306 0.026 10.301 0.022 0.463 1.385 0.463 1.38-4.87 3.53c-2.683 1.94-5.444 3.548-6.143 3.565-0.7 0.022-2.753 1.337-4.557 2.927l-3.285 2.888-0.516 3.722-0.515 3.722-5.636 5.321c-3.097 2.928-8.672 7.07-12.381 9.201l-6.75 3.88-17.34 0.253-17.335 0.253z m19.507-84.929l-9.262-0.812-5.19-2.303c-2.853-1.267-5.898-3.158-6.763-4.207l-1.573-1.905 0.69-1.8c1.481-3.866 20.582-8.628 34.614-8.632h6.728l1.686-1.686c2.766-2.766 11.031 4.849 12.766 11.76l0.716 2.857-2.861 2.862c-4.793 4.792-11.556 5.623-31.551 3.866zM448.842 705.625c-8.869-7.466-29.992-22.43-47.209-33.438-3.748-2.399-8.951-6.03-11.56-8.074-9.773-7.645-26.43-18.825-28.047-18.825h-1.682l2.088 3.582c3.246 5.562 23.172 24.138 32.757 30.538 10.035 6.697 49.184 26.85 52.5 27.025l2.254 0.118z m319.986-169.399l4.465-7.916 0.074-3.64c0.043-2.004 0.786-5.045 1.656-6.762 0.865-1.717 1.581-4.316 1.585-5.78 0-1.463 0.804-4.194 1.783-6.072 0.978-1.875 1.643-4.474 1.477-5.776-0.17-1.302 0.096-3.014 0.59-3.81 0.493-0.79 1.04-8.256 1.218-16.588l0.323-15.15-4.456 0.716c-2.455 0.393-7.182 1.616-10.507 2.717l-6.042 2.006-2.612 9.244c-3.412 12.088-11.708 28.851-17.576 35.514-5.212 5.92-5.6 7.252-2.577 8.868 1.144 0.612 4.92 4.107 8.38 7.768l9.466 9.982 3.172 3.343 2.556-0.372 2.56-0.371z m-38.533-24.565c1.97-1.66 4.954-5.352 6.628-8.214l3.049-5.198 0.533-8.318 0.537-8.314-3.145-6.304c-2.709-5.426-6.754-10.232-8.69-10.32-0.319-0.012-0.393 6.484-0.17 14.435l0.41 14.46-3.014 9.075c-4.299 12.97-3.46 14.858 3.862 8.693z m-58.803-25.929l2.232-1.197v-7.252l-1.913-2.11c-2.377-2.63-5.916-2.709-8.69-0.201l-2.11 1.913v7.62l2.023 1.18c2.62 1.528 5.662 1.546 8.453 0.047zM401.275 463.7l1.153-1.843-0.742-2.94c-1.385-5.536-8.083-4.906-9.542 0.9l-0.716 2.87 1.472 1.778 1.477 1.774 2.87-0.35c1.581-0.188 3.39-1.175 4.028-2.184z m349.348-60.433c1.254-0.878 3.32-1.856 4.592-2.18l2.315-0.58-4.216-0.132-4.211-0.14-0.664-1.73c-0.367-0.956-1.46-1.734-2.434-1.734a1.756 1.756 0 0 0-1.77 1.734c0 0.953 0.52 1.73 1.154 1.73 0.638 0 1.158 1.045 1.158 2.316 0 2.722 0.965 2.892 4.076 0.716z m117.183 132.789a1023.531 1023.531 0 0 0-0.506-16.143l-0.332-8.051 1.253 2.24c0.69 1.233 1.486 7.515 1.774 13.963l0.524 11.726-1.267 2.176-1.267 2.184z" fill="%23DDAFA2" p-id="1804"></path><path d="M493.408 1022.579c-95.881-5.151-179.801-32.5-253.9-82.745-12.98-8.798-14.6-10.301-13.683-12.686 1.486-3.871 22.015-15.326 74.549-41.604 30.83-15.422 58.402-29.734 61.259-31.805 2.861-2.07 7.724-5.653 10.808-7.96 3.08-2.31 7.44-4.967 9.686-5.906l4.08-1.704 3.32 1.372 3.32 1.376 8.31-7.842c21.879-20.642 31.28-44.775 34.513-88.63l1.28-17.37-1.083-1.078-1.08-1.084-25.308-1.027c-13.918-0.563-30.507-1.542-36.863-2.17-6.357-0.63-19.878-1.311-30.057-1.508l-18.493-0.363-0.131 6.934c-0.075 3.814-0.206 7.645-0.289 8.519l-0.157 1.572-7.803-0.795c-4.29-0.437-14.04-2.097-21.669-3.687a1536.765 1536.765 0 0 0-32.368-6.247c-10.17-1.844-29.083-5.693-42.023-8.55l-23.526-5.199-6.037-2.765-6.03-2.761-3.097-10.896-3.088-10.896v-20.847c0-11.468-0.765-32.513-1.695-46.768a7793.61 7793.61 0 0 1-2.928-47.305 2218.375 2218.375 0 0 0-2.45-36.86c-2.425-30.895-1.167-89.681 2.42-112.827 5.216-33.705 14.137-70.145 26.737-109.232 11.083-34.382 35.88-92.43 58.021-135.82 4.317-8.458 17.659-30.341 20.442-33.522 9-10.288 6.326-10.79-5.177-0.979l-9.013 7.69-1.857-1.206-1.856-1.206 0.183-2.761c0.371-5.61 17.274-28.515 36.75-49.795 14.692-16.06 29.524-29.022 49.45-43.216l14.181-10.105 21.018-10.808 21.018-10.813 18.86-6.208 18.86-6.208 12.713-2.123 12.718-2.124 33.521 0.105 33.522 0.105 14.447 3.714 14.452 3.713 13.871 7.003c15.3 7.733 16.34 8.432 32.534 21.975l11.272 9.415 9.305-3.364 9.305-3.364h24.273l6.938 4.25c7.077 4.343 12.503 9.459 15.977 15.069l1.94 3.136 16.47 8.043c9.06 4.426 22.175 11.857 29.148 16.514l12.678 8.467 11.595 10.913c26.151 24.605 43.054 51.132 52.206 81.94l2.976 10.022 0.904 17.344 0.9 17.336 2.914 8.667a3238.17 3238.17 0 0 0 8.121 23.696c5.339 15.392 12.124 43.889 14.863 62.421l1.538 10.398-0.044 30.634-0.035 30.633-1.464 9.245c-0.803 5.09-1.922 10.55-2.49 12.14-3.97 11.202-10.223 25.667-12.949 29.988-1.79 2.826-3.25 6.51-3.25 8.182v3.037l2.927 2.748 2.923 2.748-3.351 2.62-3.351 2.622-0.747 3.792c-0.415 2.084-2.119 7.283-3.788 11.547l-3.032 7.754-3.748 4.094c-2.062 2.25-4.587 4.094-5.614 4.094h-1.865v-4.138c0-2.271 1.157-11.245 2.573-19.939l2.573-15.806-0.022-21.38-0.022-21.386-3.67-14.618c-17.282-68.86-70.773-136.27-149.158-187.966-11-7.252-23.12-15.788-26.933-18.96l-6.933-5.767-6.03-0.625-6.028-0.624-14.745 1.904c-46.566 6.003-102.71 34.732-128.966 65.986-2.14 2.543-6.82 7.82-10.406 11.73-9.06 9.883-10.463 11.905-20.402 29.402l-8.781 15.452-0.223 5.745-0.232 5.741 4.627 0.821c2.542 0.446 11.385 1.717 19.646 2.818l15.029 2.001 10.817 3.408 10.817 3.407 6.186 3.958 6.19 3.959 2.936 5.006 2.932 5.007v8.152l-2.394 3.045-2.399 3.05h-2.555c-1.403 0-7.917-1.827-14.474-4.055-16.435-5.592-33.705-9.847-44.313-10.922l-8.912-0.909-8.951 0.874-8.943 0.874-2.757 3.311c-1.516 1.822-3.74 5.392-4.937 7.934l-2.188 4.627-0.027 7.046-0.026 7.052 3.478 4.797c1.909 2.638 3.696 4.796 3.967 4.796 12.673 0 40.28 9.328 53.464 18.06l9.468 6.274 7.531 8.249 7.532 8.257 4.731 9.344 4.732 9.35 1.232 8.344 1.232 8.349-0.782 4.163-0.782 4.163-1.726-1.432c-2.503-2.08-3.866-4.99-5.793-12.403-2.83-10.874-19.196-31.412-25.033-31.412h-1.704l2.919 7.798 2.91 7.803 0.122 9.83 0.122 9.82-3.207 8.712-3.202 8.711-4.998 6.09c-5.44 6.628-13.49 12.521-21.31 15.597l-4.981 1.957-12.652-0.769-12.652-0.764-4.718 2.127-4.719 2.128-1.922-1.206-1.926-1.206-0.359-4.194-0.358-4.202-2.477-1.735-2.473-1.734-2.739 2.573c-1.507 1.415-4.194 5.697-5.972 9.52-1.778 3.818-4.39 7.977-5.802 9.244-8.23 7.352-16.155 42.953-11.498 51.652 0.694 1.297 2.21 5.557 3.364 9.458 3.158 10.66 8.187 25.37 9.349 27.327 3.962 6.697 6.828 12.997 6.828 15.028 0 1.31 1.293 4.946 2.875 8.07l2.883 5.679-0.695 1.79c-1.424 3.714-12.424-1.078-28.082-12.236-3.438-2.45-6.95-4.456-7.803-4.456h-1.546v6.536l3.43 5.111c12.512 18.655 41.297 41.617 69.222 55.221 7.851 3.827 15.282 7.873 16.514 8.987 3.4 3.075 26.466 12.416 54.169 21.935l24.85 8.541 12.136 1.717c19.178 2.713 45.042 1.075 54.906-3.482 1.91-0.882 8.563-3.43 14.788-5.662 13.994-5.02 40.368-17.724 55.742-26.855 6.352-3.77 12.328-7.173 13.28-7.562 4.238-1.739 37.021-24.622 46.842-32.7 11.551-9.506 28.122-27.405 40.228-43.452 4.054-5.373 8.641-10.354 10.188-11.061 1.55-0.704 4.093-3.155 5.657-5.444 3.4-4.972 4.806-5.649 8.707-4.168 1.626 0.62 4.614 1.145 6.641 1.167 3.989 0.043 9.83 2.708 8.17 3.722-0.564 0.345-4.666 0.979-9.114 1.415-4.451 0.433-9 1.04-10.113 1.35l-2.023 0.564v3.84c0 2.115-1.354 8.97-3.006 15.238-7.357 27.904-10.904 80.586-7.34 109l1.215 9.695-1.503 1.499-1.507 1.498-30.63 1.298-30.633 1.302-13.29-0.77c-11.096-0.637-59.275-4.372-92.159-7.142l-8.353-0.704-0.786 2.045c-1.267 3.32 1.555 38.384 4.058 50.302l2.303 10.979 3.993 8.672c4.98 10.79 9.838 17.5 15.832 21.843l4.64 3.36 4.412-0.594 4.417-0.59 12.713 5.907c6.99 3.246 13.901 5.906 15.356 5.906 1.46 0 9.218 1.328 17.244 2.958 16.868 3.416 44.775 7.667 67.191 10.227 29.25 3.347 37.113 6.247 51.495 19l9.983 8.847 4.578 7.514a276.9 276.9 0 0 0 8.563 13.132c6.247 8.808 5.998 9.166-17.764 25.807-59.908 41.953-128.079 70.092-198.215 81.813-27.195 4.544-33.622 4.36-28.908-0.83 1.298-1.428 2.683-3.975 3.08-5.657l0.721-3.058-2.228-2.722-2.237-2.717-2.053 1.253c-1.132 0.69-3.255 3.522-4.718 6.291-1.464 2.766-3.43 5.885-4.374 6.925-0.943 1.04-1.712 2.46-1.712 3.15 0 2.944-35.51 5.491-58.952 4.229z m50.86-12.141c0-1.258 1.071-4.386 2.377-6.95l2.381-4.667 4.845-2.201c2.665-1.21 5.754-2.211 6.868-2.224 2.355-0.03 2.6-1.298 0.634-3.264l-1.385-1.384-5.26 0.004h-5.26l-3.7 2.259c-2.036 1.24-4.562 3.927-5.619 5.963l-1.913 3.709 0.598 4.482c0.935 6.96 5.435 10.503 5.435 4.273z m20.228-46.125c50.433-5.531 74.138-27.152 78.682-71.749l0.773-7.597-1.433-8.51-1.437-8.515-3.037-2.778c-3.9-3.574-16.12-12.486-23.678-17.27a122.352 122.352 0 0 1-11.058-8.091c-2.852-2.403-6.583-5.238-8.292-6.3-1.712-1.061-5.963-5.483-9.445-9.825-3.482-4.343-8.493-9.454-11.131-11.359a105.995 105.995 0 0 1-8.231-6.65c-1.883-1.747-4.08-3.188-4.88-3.197-1.333-0.022-9.913-5.23-13.255-8.052-0.769-0.646-2.084-1.18-2.923-1.18-0.838 0-2.721-0.83-4.18-1.856-3.823-2.678-15.536-8.51-17.126-8.528-0.743-0.009-2.827-0.76-4.627-1.669-4.997-2.53-22.695-8.951-24.653-8.947-0.956 0-5.216-0.795-9.467-1.77l-7.732-1.777-4.404 2.708c-6.54 4.02-17.466 15.22-19.428 19.917-0.944 2.259-2.416 4.53-3.277 5.042-0.856 0.511-2.031 1.791-2.612 2.848-0.577 1.058-2.656 3.683-4.622 5.833-1.962 2.153-5.033 6.413-6.829 9.475-3.582 6.108-24.915 27.808-33.64 34.208-9.016 6.623-15.26 13.04-17.199 17.685l-1.826 4.368 1.293 4.867c3.845 14.487 26.846 43.854 46.746 59.678 9.812 7.806 19.769 12.983 36.41 18.93l14.447 5.163 12.713 2.386c6.999 1.31 13.761 2.616 15.028 2.896 4.596 1.01 44.169 0.73 54.33-0.384z m-163.36-498.948c2.773-2.508 2.686-6.759-0.202-9.646-2.992-2.993-4.124-2.914-7.567 0.524-6.312 6.317 1.163 15.098 7.768 9.122zM542.01 664.747l-7.453-1.066-6.99-3.338c-3.849-1.835-8.528-4.937-10.398-6.894l-3.403-3.552 1.341-1.341c0.743-0.743 3.312-2.036 5.715-2.883l4.373-1.547 13.438 1.258 13.443 1.263 8.519-1.145c4.688-0.629 10.332-1.061 12.538-0.965l4.02 0.174 0.401-2.022 0.402-2.023h-4.194c-2.31 0-7.68-0.511-11.935-1.136-4.255-0.629-14.496-1.979-22.761-2.997-27.567-3.408-53.478-11.28-50.896-15.461l0.611-0.992 6.65 1.853 6.644 1.856 16.763 0.005 16.759 0.009 6.356-1.678 6.361-1.678 12.858 0.175 12.857 0.184 3.648 1.887c2.01 1.035 7.93 2.992 13.15 4.342l9.502 2.451 11.328-0.07 11.324-0.07-0.415 1.246c-0.664 1.987-7.903 5.308-17.16 7.872-11.263 3.12-16.877 8.362-10.005 9.345l2.59 0.371 0.368 1.91 0.362 1.909-3.451 3.927c-1.892 2.158-6.221 5.33-9.611 7.047l-6.17 3.124-15.01-0.145c-8.257-0.078-18.367-0.62-22.469-1.21z m164.851-129.268l-5.46-3.464-5.213 1.17-5.212 1.167-7.759-1.193c-4.264-0.655-11.14-2.201-15.268-3.43l-7.515-2.236-4.81-4.967c-2.647-2.73-6.466-7.803-8.493-11.272l-3.682-6.312-1.73-8.14-1.735-8.138 0.734-10.114 0.73-10.114h-1.18c-2.154 0-7.195 9.013-9.786 17.501-1.402 4.596-3.233 8.585-4.063 8.865l-1.507 0.502 0.45-8.519 0.445-8.523 3.54-7.515c8.868-18.833 30.72-36.903 53.049-43.875l8.091-2.525 12.77-0.656 12.765-0.655 8.017 1.398c4.413 0.765 8.55 1.822 9.196 2.35 0.647 0.525 3.124 1.761 5.5 2.744l4.326 1.791 3.355-2.826c1.848-1.556 3.971-2.827 4.718-2.827h1.363l-0.773 6.169-0.769 6.173 8.633 5.378c10.878 6.78 17.864 9.965 21.93 9.995l3.177 0.027v2.228c0 3.333-4.509 6.256-14.482 9.401l-8.948 2.823-1.441 2.31c-0.795 1.268-2.342 6.082-3.439 10.695-1.096 4.61-2.892 9.555-3.988 10.979-1.101 1.429-3.465 5.33-5.26 8.668-1.796 3.337-3.757 6.072-4.36 6.072h-1.097l0.721-1.887c0.398-1.035 1.306-4.194 2.018-7.025l1.294-5.142-0.647-7.715c-0.354-4.238-1.813-10.835-3.237-14.649l-2.595-6.933-3.382-3.163c-3.36-3.137-11.813-6.496-13.106-5.203-0.371 0.367 0.725 4.727 2.438 9.681l3.11 9.013-0.515 12.176-0.511 12.175-2.604 6.501c-1.429 3.582-5.404 10.232-8.825 14.784l-6.23 8.279 1.997 0.707c1.1 0.394 2.91 1.495 4.023 2.447l2.023 1.739v6.575h-2.665c-1.464 0-5.12-1.556-8.126-3.465z m-34.544-49.192l2.57-1.8v-7.868l-2.535-2.36c-3.206-2.992-7.217-3.01-10.179-0.043l-2.315 2.311v7.96l2.568 1.8c1.412 0.987 3.64 1.8 4.946 1.8 1.306 0 3.53-0.813 4.945-1.8z m57.886 46.357c-2.293-1.555-4.478-3.635-4.849-4.614l-0.686-1.782 2.49-2.32c1.368-1.275 2.783-2.315 3.137-2.302 2.15 0.061 9.943 5.579 10.267 7.265l0.393 2.023-2.696 2.245c-3.394 2.831-3.11 2.849-8.056-0.515zM774.87 397.19c-11.962-7.234-21.678-10.755-41.613-15.09l-8.09-1.756-19.075-0.17-19.07-0.166-14.582 3.18c-8.021 1.748-16.208 3.177-18.205 3.177h-3.626l-2.311-2.311-2.311-2.312v-10.06l2.612-3.88c3.718-5.514 11.525-11.119 18.533-13.307l6.02-1.88 14.49-0.61 14.496-0.604 12.093 2.023c6.65 1.114 17.388 3.508 23.862 5.321l11.774 3.299 9.035 5.334c9.428 5.57 21.394 14.753 27.816 21.35l3.757 3.858v3.014c0 6.99-5.719 7.571-15.605 1.59z" fill="%23C68878" p-id="1805"></path><path d="M471.953 1020.888c-53.954-4.163-110.346-18.847-162.911-42.42-33.251-14.916-82.649-45.165-82.649-50.613v-1.73l8.755-5.714c4.815-3.146 33.924-18.235 64.689-33.535 30.764-15.303 57.383-29.008 59.153-30.459 1.773-1.45 5.076-3.757 7.344-5.129 2.271-1.367 5.128-3.6 6.356-4.958 4.286-4.74 15.531-8.926 15.531-5.784 0 0.59-1.284 2.595-2.857 4.464-4.015 4.771-5.234 8.607-5.234 16.466v6.816l2.316 6.194c7.623 20.372 35.67 53.81 56.36 67.192 12.54 8.117 37.76 17.562 55.76 20.891 5.4 0.997 12.778 2.386 16.391 3.08l6.57 1.267 22.906-0.751c71.547-2.342 99.293-22.285 103.876-74.67l0.76-8.669-1.367-7.514c-2.346-12.931-9.109-24.592-20.254-34.92l-4.626-4.28 3.6-0.053 3.6-0.044 10.73 5.33 10.729 5.33 7.632 0.979c4.198 0.541 12.805 2.075 19.127 3.407 13.123 2.766 25.513 4.657 52.66 8.039 26.344 3.28 37.66 5.5 45.016 8.825l6.291 2.84 6.466 6.033c3.552 3.315 7.82 7.151 9.48 8.519 1.66 1.371 5.186 6.055 7.83 10.406a279.12 279.12 0 0 0 8.767 13.504l3.967 5.592-1.21 2.263c-2.569 4.806-37.414 28.773-62.334 42.88-51.804 29.331-116.012 50.878-171.91 57.693-13.01 1.586-14.238 1.267-11.455-2.98l1.887-2.883v-5.299c0-6.308-2.088-10.756-6.981-14.876l-3.596-3.027h-4.264c-5.622 0-11.795 3.416-14.504 8.02l-2.176 3.714v9.258l2.25 3.014c1.237 1.66 2.87 3.22 3.626 3.473l1.372 0.455v-3.674c0-5.33 3.154-11.158 7.484-13.836 6.728-4.155 9.187-2.578 6.204 3.975l-1.342 2.94h-1.87c-1.026 0-3.031 0.813-4.451 1.81l-2.578 1.808 0.297 4.683 0.306 4.683-5.203 1.582-5.203 1.581-27.742-0.144c-15.26-0.083-32.975-0.55-39.371-1.048z m57.86-270.339l-8.1-0.655-4.43-4.041c-2.438-2.228-5.164-4.46-6.06-4.972-5.46-3.089 0.603-3.993 9.236-1.376 5.522 1.673 10.166 2.272 26.55 3.425 4.368 0.306 8.58 1.088 9.353 1.73 0.777 0.647 1.834 0.786 2.359 0.315l0.943-0.857-0.786 1.376-0.786 1.372 2.359-0.175 2.368-0.179-0.546-1.428-0.55-1.424 1.602 0.611 1.604 0.616-0.93 2.508-0.936 2.503-2.175 0.044c-1.197 0.022-2.823 0.441-3.618 0.935l-1.441 0.89v-1.039c0-0.568-1.433-0.865-3.18-0.655a114.418 114.418 0 0 1-22.836 0.48z m152.006-4.814a3872.122 3872.122 0 0 0-36.99-2.774c-33.01-2.347-58.056-5.06-59.476-6.449l-1.11-1.079 1.686-1.516c0.927-0.83 6.366-3.233 12.089-5.338 31.21-11.482 87.209-44.265 115.872-67.834 11.447-9.41 29.577-29.009 40.953-44.251l6.99-9.371 2.761-0.69c1.516-0.38 3.539-0.394 4.491-0.027l1.74 0.664-0.023 3.216c-0.008 1.769-1.057 7.116-2.324 11.883-1.267 4.77-3.39 15.172-4.71 23.12l-2.402 14.447-0.97 28.322-0.97 28.319 1.04 8.09c0.568 4.452 1.053 10.564 1.075 13.583l0.034 5.492-1.446 0.157c-5.163 0.559-64.557 3.373-66.173 3.132-0.638-0.092-6.099-0.585-12.141-1.096z m-372.2-10.883a344.394 344.394 0 0 1-20.228-3.989c-5.723-1.34-16.248-3.433-23.386-4.652-15.13-2.587-24.116-4.404-49.437-10.01l-18.493-4.093-4.622-2.49-4.627-2.49-3.42-9.825-3.421-9.826-0.219-23.115c-0.253-26.13-2.263-69.389-4.028-86.694-2.332-22.83-3.656-53.78-3.787-88.423l-0.131-35.256 2.07-18.498c3.474-31.04 5.322-42.14 9.62-57.794 2.272-8.266 5.606-20.76 7.419-27.768 1.808-7.007 5.692-20.27 8.628-29.476a2471.457 2471.457 0 0 0 6.566-20.778c0.669-2.228 2.95-8.209 5.068-13.294a961.866 961.866 0 0 0 8.056-20.227 327.133 327.133 0 0 1 8.663-20.228c2.447-5.09 6.265-14.19 8.484-20.227 16.672-45.378 34.5-76.165 60.516-104.514 9.835-10.716 9.839-10.542-0.187-7.916l-7.781 2.04-1.643-2.245c-3.63-4.963-0.061-10.38 19.895-30.193 22.679-22.517 45.93-39.096 76.21-54.343l19.209-9.672 18.082-5.933 18.082-5.929 14.465-2.28 14.47-2.276 33.521 0.502 33.522 0.507 12.713 3.582 12.713 3.583 15.028 7.514 15.029 7.523 9.825 8.226a1287.343 1287.343 0 0 1 13.692 11.595c4.696 4.098 4.338 4.09 12.573 0.306l6.676-3.067 11.83-0.529c15.073-0.677 15.802-0.463 26.16 7.768l8.65 6.876 0.376 2.657 0.376 2.656 21.962 10.979 21.962 10.983 8.095 6.029 12.132 9.03c26.746 19.921 54.898 61.52 61.818 91.338l1.76 7.601 0.464 15.824 0.467 15.82 2.316 6.937c1.28 3.814 5.002 13.958 8.274 22.543 6.636 17.383 13.936 44.836 17.056 64.15l2.053 12.714-0.026 34.679-0.026 34.675-1.412 6.81c-1.917 9.25-9.506 29.678-14.583 39.245l-4.163 7.842 0.105 4.264c0.218 8.882-8.205 32.303-13.355 37.143l-2.709 2.543-0.778-1.258c-0.428-0.69 0.612-11.525 2.307-24.072l3.08-22.814-0.56-19.07-0.567-19.074-3.622-12.486c-20.786-71.595-70.949-133.395-151.041-186.087-10.223-6.728-21.595-14.679-25.278-17.68l-6.693-5.453-5.351-1.026-5.357-1.027-17.335 1.289-17.344 1.289-13.342 3.285-13.342 3.285-16.13 6.925c-19.703 8.458-33.875 16.195-51.538 28.126l-13.443 9.078-11.9 12.416c-10.25 10.69-16.601 18.345-27.008 32.517a103.583 103.583 0 0 1-5.334 6.492c-4.897 5.443-11.634 17.886-13.443 24.828l-1.651 6.334 1.887 1.376c1.036 0.76 5.872 1.674 10.747 2.032 4.871 0.363 16.4 1.503 25.619 2.543l16.758 1.891 9.249 2.862c20.044 6.203 30.542 15.662 29.275 26.365l-0.376 3.207-2.97 2.206-2.971 2.206-7.986-3.01c-4.395-1.651-15.54-5.133-24.771-7.737l-16.785-4.736-20.227-0.541-20.228-0.542-4.862 1.31c-2.674 0.717-6.41 2.609-8.3 4.199l-3.439 2.896-1.8 5.457c-0.992 2.997-2.328 8.257-2.97 11.678l-1.171 6.225 1.371 4.587 1.376 4.579 2.381 1.494 2.386 1.494 9.825 0.752c24.199 1.856 38.437 5.233 52.285 12.394l9.555 4.936 11.577 11.6 11.577 11.603 4.457 9.126 4.456 9.131 1.18 8.397c0.646 4.618 0.825 9.314 0.392 10.441l-0.777 2.036-1.69-1.69c-0.931-0.927-2.47-4.675-3.422-8.332-3.215-12.342-11.568-23.377-24.015-31.726-5.526-3.709-6.535-2.682-3.503 3.556 1.319 2.713 3.04 8.039 3.827 11.822l1.433 6.89-0.708 8.37-0.704 8.37-3.394 7.484c-6.038 13.312-15.736 22.486-28.288 26.768l-5.395 1.835-11.486-1.333-11.48-1.337-4.636 1.39-4.631 1.389-1.774-1.468c-0.974-0.808-1.77-2.403-1.77-3.547v-2.08l-6.211-5.928-6.213-5.929-3.853-8.322-3.853-8.327 0.043-12.137c0.022-6.675 0.612-14.084 1.302-16.47 1.416-4.867 0.284-5.684-2.333-1.686-3.023 4.609-5.124 17.322-5.338 32.316l-0.131 8.96h-1.228c-0.677 0-3.95-2.73-7.274-6.073l-6.038-6.063-4.578-11.272c-4.819-11.861-5.61-12.879-6.737-8.667-1.271 4.74-0.76 9.79 2.097 20.703 1.551 5.937 3.412 15.929 4.138 22.202l1.315 11.411-1.407 16.746-1.403 16.75 0.647 12.874 0.647 12.88 2.437 8.09c6.038 20.04 8.707 32.076 8.257 37.253-0.065 0.778-1.437 2.28-3.05 3.338l-2.926 1.918-4.483-2.023-4.486-2.023-1.39 0.856-1.389 0.861 0.59 4.373 0.585 4.378 3.806 5.592c14.923 21.913 43.425 45.317 73.47 60.31l14.036 7.008 2.35 2.988 2.35 2.988-0.646 6.602c-0.358 3.63-1.223 7.322-1.922 8.204l-1.267 1.603-23.137-0.825c-12.722-0.45-27.108-1.272-31.966-1.826-4.854-0.55-19.288-1.368-32.076-1.818l-23.242-0.817-0.157 1.617c-0.087 0.89-0.218 4.727-0.293 8.527l-0.13 6.907-1.735 0.219c-0.952 0.118-6.156-0.48-11.56-1.341z m91.91-268.749l2.105-2.324v-7.235l-2.15-1.572c-1.179-0.861-3.32-1.569-4.748-1.569h-2.604l-1.8 2.57c-5.334 7.614 3.08 16.889 9.196 10.135z m171.635 170.972c-32.49-1.577-74.715-7.92-71.539-10.747 0.896-0.795 70.04 2.721 79.625 4.045 5.4 0.747 15.44 1.403 22.312 1.46l12.494 0.1-1.852 1.354c-1.879 1.372-12.385 3.478-20.813 4.168-2.542 0.21-11.643 0.04-20.227-0.38z m135.2-103.383l-1.481-1.782 1.223-1.223 1.223-1.224 2.43 0.774 2.424 0.769v4.473h-2.167c-1.197 0-2.84-0.804-3.652-1.782z m-32.237-2.944a104.785 104.785 0 0 1-10.59-2.822l-5.474-1.818-5.208-5.566a50.503 50.503 0 0 1-12.341-23.128l-1.481-6.273 0.76-13.325 0.764-13.32-3.52 3.372c-3.47 3.32-10.39 15.71-10.39 18.598a3.058 3.058 0 0 1-1.337 2.307l-1.337 0.83 0.704-5.977 0.708-5.972 3.477-7.287 3.478-7.287 6.99-7.623c12.07-13.172 28.095-23.605 43.381-28.236l6.934-2.097 16.758-0.022 16.763-0.017 8.397 3.932 8.397 3.936 3.163-1.586c1.739-0.873 3.63-1.8 4.202-2.066l1.049-0.48-0.677 4.163-0.677 4.163 3.228 2.639c7.475 6.107 23.548 14.749 27.467 14.766 7.435 0.03 1.664 5.697-9.468 9.297-4.451 1.442-8.99 3.451-10.091 4.474l-1.997 1.856-2.333 9.118c-2.424 9.48-3.888 12.254-6.457 12.254h-1.52l-0.73-5.491c-1.25-9.459-4.984-20.463-8.667-25.549l-3.548-4.893-8.768-3.997c-4.823-2.198-8.943-3.998-9.152-3.998-0.21 0 1.738 4.413 4.325 9.808l4.705 9.804 1.232 8.55 1.232 8.55-1.45 8.116c-1.932 10.791-6.554 20.219-13.815 28.157l-5.963 6.518-5.19 2.442-5.19 2.438-7.812-0.127c-4.298-0.07-10.118-0.576-12.931-1.131z m-4.793-43.203c5.308-2.743 6.204-7.645 2.311-12.6l-2.398-3.044h-7.833l-2.36 2.53-2.354 2.529v3.027c0 6.798 6.54 10.712 12.634 7.558z m58.157 41.967c-3.582-3.583-0.616-6.497 4.47-4.391l3.45 1.428-0.353 1.862-0.35 1.86-2.892 0.341c-1.585 0.184-3.534-0.305-4.325-1.1z m-362.533-21.298c-1.974-5.142 1.376-10.018 6.89-10.018h3.036l2.394 2.394 2.394 2.394-1.555 1.87c-3.818 4.6-11.892 6.663-13.159 3.364z m411.38-111.592c-15.946-10.52-39.633-17.492-68.336-20.113l-8.23-0.756-9.11 1.337a430.297 430.297 0 0 0-20.664 3.74c-6.36 1.323-13.787 2.643-16.505 2.93l-4.937 0.525-1.834-1.516-1.827-1.52 0.538-5.61 0.542-5.605 4.5-4.648c5.53-5.723 10.904-8.572 20.35-10.8l7.26-1.712 11.734-0.018 11.735-0.013 13.115 2.268c27.908 4.823 40.883 10.594 60.52 26.929l10.975 9.13 0.686 2.73c1.398 5.567-4.063 6.978-10.512 2.722z" fill="%23A66A5D" p-id="1806"></path><path d="M495.142 1021.395c-73.893-3.744-136.83-19.467-197.66-49.367-26.02-12.8-62.312-34.727-68.166-41.198l-1.992-2.201 0.83-1.342c2.691-4.36 30.725-19.21 45.924-24.334 3.758-1.262 8.974-3.652 11.6-5.308 2.625-1.66 13.896-7.492 25.05-12.966s21.962-11.154 24.02-12.617c2.057-1.468 7.566-4.434 12.24-6.597 4.675-2.158 9.236-4.814 10.132-5.898 0.891-1.088 4.229-3.643 7.41-5.68 3.18-2.04 8.038-5.596 10.799-7.902 2.76-2.307 6.055-4.194 7.326-4.194h2.303l-2.993 3.556c-3.888 4.626-4.565 7.645-3.875 17.318l0.568 7.973 4.609 9.563c20.817 43.224 62.08 74.457 110.32 83.5 5.308 0.992 12.158 2.315 15.225 2.945 3.067 0.629 15.29 1.122 27.165 1.1l21.582-0.034 10.983-1.59c50.739-7.349 74.483-30.862 77.1-76.358l0.598-10.402-1.289-6.894c-0.707-3.792-2.822-10.166-4.696-14.168l-3.403-7.278-6.003-6.348-6.003-6.348h1.792c0.982 0 6.225 2.342 11.651 5.2l9.86 5.202 3.832 0.018c2.105 0.013 8.772 1.066 14.81 2.35 16.352 3.469 57.672 10.005 72.827 11.512 27.349 2.726 33.303 4.98 47.515 18.008l9.698 8.89 4.12 7.065c2.263 3.888 5.776 9.349 7.803 12.15 2.022 2.795 3.683 6.01 3.683 7.146v2.062l-4.915 3.941c-59.398 47.659-155.939 87.55-230.308 95.17l-7.882 0.807 0.822-2.778c0.45-1.53 1.114-4.67 1.472-6.981l0.651-4.199-1.31-3.975c-0.721-2.185-3.08-5.684-5.239-7.777l-3.923-3.805-5.046-0.568-5.05-0.568-4.146 1.73c-2.28 0.953-5.566 3.596-7.3 5.867l-3.155 4.133 0.044 5.898 0.048 5.898 2.438 4.133 2.438 4.133-0.926 0.895c-1.07 1.04-34.029 2.123-46.008 1.516z m189.565-276.923c-56.969-3.521-94.92-6.964-96.737-8.781l-0.983-0.983 9.83-3.735c32.263-12.255 90.315-46.213 116.637-68.227 12.525-10.477 28.2-27.034 39.886-42.124l9.546-12.32h6.78v2.621c0 1.442-1.026 6.33-2.28 10.861-1.254 4.53-3.552 16.221-5.107 25.986l-2.822 17.745-0.328 26.589c-0.175 14.622 0.105 31.918 0.633 38.432l0.957 11.848-1.594 0.179c-5.575 0.633-9.878 0.834-32.224 1.516-13.67 0.415-25.632 0.865-26.589 1.005-0.952 0.13-7.973-0.14-15.605-0.612z m-377.68-11.402c-6.823-1.197-16.448-3.176-21.38-4.391a260.833 260.833 0 0 0-17.641-3.595c-10.77-1.713-37.292-7.222-52.425-10.879l-11.39-2.756-3.058-2.276-3.058-2.272-0.328-2.779c-0.179-1.524-1.428-5.893-2.77-9.707l-2.446-6.938 0.786-27.427 0.787-27.431-1.193-7.248c-1.747-10.616-3.57-31.206-4.683-52.906-0.538-10.485-1.564-21.931-2.28-25.426-0.717-3.495-1.53-13.382-1.805-21.966a9587.98 9587.98 0 0 0-1.04-30.63c-0.882-24.543 2.905-70.358 8.074-97.672 5.028-26.584 6.16-31.726 9.537-43.347a709.692 709.692 0 0 0 5.95-21.962c1.42-5.723 5.623-18.204 9.336-27.741 3.713-9.537 8.327-22.084 10.254-27.886 1.922-5.802 4.818-13.342 6.43-16.759 3.233-6.854 10.914-27.138 15.046-39.738 3.692-11.25 12.137-31.053 19.961-46.811l6.597-13.294 10.63-15.029 10.628-15.028 14.841-14.548c8.161-8.004 16.138-15.234 17.729-16.073 5.692-3.001 20.804-15.763 20.804-17.571 0-2.036-3.932-0.69-12.451 4.255l-8.934 5.186-5.475 0.747-5.474 0.751-1.747-1.455c-0.961-0.8-1.752-2.739-1.752-4.312v-2.861l7.803-8.126c15.823-16.479 35.378-30.158 63.342-44.3l20.861-10.559 18.502-5.994 18.502-5.998 14.836-2.276 14.836-2.28 25.558 0.034c29.742 0.044 37.304 0.848 54.504 5.802l12.665 3.648 13.294 6.79 13.29 6.788 10.983 8.768c6.038 4.823 13.937 11.857 17.54 15.632 3.614 3.774 7.318 6.867 8.24 6.867 0.922 0 2.324 0.778 3.115 1.735 1.892 2.272 5.107 2.202 7.065-0.153l1.564-1.887-4.998-4.308-4.994-4.303 3.11-2.447c4.094-3.22 9.145-4.067 20.36-3.42l9.23 0.537 6.344 6.256 6.343 6.256-0.65 2.6-0.647 2.603 6.09 2.818c3.35 1.547 13.373 6.086 22.272 10.079l16.182 7.265 8.672 6.05c4.766 3.33 11.52 8.026 15.006 10.438 27.017 18.68 53.963 57.449 61.303 88.183l1.516 6.361-0.398 7.514a411.275 411.275 0 0 0-0.445 16.182l-0.044 8.668 5.57 11.56c20.013 41.52 28.681 78.157 30.201 127.725l0.73 23.696-1.73 12.796-1.73 12.792-4.675 14.373c-2.577 7.908-6.51 18.013-8.75 22.46-2.242 4.452-4.08 9.13-4.08 10.398-0.023 7.82-10.014 36.413-12.727 36.413h-1.289l0.669-4.91c2.158-15.863 4.054-35.79 4.705-49.415l0.743-15.606-1.857-8.855c-15.758-75.16-67.672-142.78-153.807-200.343-12.08-8.073-24.303-16.627-27.165-19.008-2.861-2.386-6.453-5.003-7.986-5.815l-2.783-1.485-22.648 0.703c-35.819 1.11-43.272 2.709-77.545 16.623-14.264 5.789-31.905 15.649-42.552 23.784-3.617 2.76-11.52 8.318-17.562 12.341-19.022 12.67-49.455 44.68-58.096 61.089l-5.269 10c-1.005 1.909-2.044 6.422-2.306 10.035l-0.481 6.57 3.893 0.595c2.14 0.332 12.796 0.9 23.678 1.271l19.79 0.677 12.854 2.158 12.857 2.163 7.357 3.442c7.243 3.39 20.808 11.088 25.894 14.697l2.599 1.848v9.056l-2.254 1.206-2.255 1.21-7.654-2.883c-8.938-3.364-34.15-10.459-43.32-12.193-3.495-0.66-15.2-1.241-26.008-1.29l-19.65-0.086-10.979 2.01c-6.042 1.1-12.329 2.686-13.971 3.52-6.226 3.155-13.862 16.016-17.113 28.817-1.293 5.085-3.67 12.486-5.286 16.448-1.612 3.958-2.931 7.536-2.931 7.951 0 2.215 24.124-4.001 24.356-6.278 0.93-9.187 1.463-9.655 5.692-5.024l3.399 3.727 2.639-0.55c1.45-0.306 6.029-0.87 10.179-1.254l7.55-0.7 10.37 1.228c29.69 3.521 44.335 10.31 62.793 29.105l7.23 7.361 5.155 10.402 5.16 10.407 0.555 7.514 0.554 7.514-2.118-6.36c-4.693-14.09-11.814-22.963-26.086-32.504l-7.038-4.705-0.359 1.747c-0.192 0.966 0.913 4.268 2.46 7.34 9.419 18.698 6.335 40.965-7.864 56.754l-5.373 5.972-7.148 3.517-7.147 3.517-18.454-0.463-18.449-0.463-0.49-1.573c-0.266-0.865-3.468-4.705-7.107-8.532-7.453-7.838-10.586-13.338-12.705-22.338l-1.454-6.181 0.62-8.847c0.786-11.28 2.04-15.269 7.746-24.732 5.68-9.41 5.692-8.964-0.297-8.964h-4.937l-4.294 2.918-4.295 2.918-4.578 9.507c-2.517 5.229-5.475 12.887-6.571 17.02-1.097 4.133-2.416 7.995-2.927 8.585l-0.935 1.07-3.102-6.85-3.102-6.85-1.258-9.825-1.258-9.826-4.85-0.35-4.84-0.353-1.673 2.665c-7.978 12.713-9.061 89.21-1.822 128.655l2.337 12.714-0.358 7.514-0.354 7.514-2.604 0.371c-1.433 0.201-3.18 1.446-3.888 2.766l-1.28 2.398 0.603 4.5 0.603 4.509 4.915 8.33c6.898 11.696 17.453 24.055 33.818 39.586l14.068 13.351 11.227 7.458c6.174 4.098 18.009 10.891 26.3 15.094l15.081 7.64 0.734 2.928c0.407 1.603 0.271 5.84-0.297 9.414l-1.03 6.492-20.228-0.362c-11.123-0.201-24.649-0.874-30.053-1.49-5.404-0.62-20.8-1.442-34.216-1.835l-24.386-0.699-1.04 1.617c-0.572 0.887-1.044 4.687-1.044 8.444v6.829l-1.154 0.297c-0.638 0.162-6.74-0.686-13.569-1.887z m96.262-267.238l2.32-3.757-0.695-2.883c-0.996-4.172-3.897-6.938-7.26-6.938h-2.928l-2.674 2.512-2.678 2.512v8.716l2.57 1.8c1.415 0.987 4.023 1.796 5.797 1.796h3.232z m277.954 64.265c-1.272-0.267-5.937-1.333-10.363-2.36l-8.052-1.878-5.627-5.264c-12.022-11.245-18.654-34.382-13.687-47.75 0.546-1.473 1.35-4.627 1.787-7.008l0.786-4.338h-1.743c-0.961 0-3.66 1.682-5.998 3.735l-4.255 3.735 2.066-3.988c9.991-19.324 39.616-36.628 66.16-38.642l9.516-0.721 7.82 1.236c4.303 0.682 11.206 2.761 15.334 4.622 4.137 1.862 8.559 3.268 9.83 3.124l2.311-0.262 0.345 2.311 0.34 2.311 11.22 7.274c6.164 3.998 13.425 7.877 16.125 8.62 7.667 2.101 6.343 3.81-6.068 7.837-10.367 3.364-11.52 4.561-14.356 14.867-3.246 11.809-4.959 12.552-6.422 2.787-0.454-3.005-1.861-8.243-3.132-11.642l-2.316-6.178-7.112-8.003-7.121-8-6.934-2.271c-6.723-2.202-9.873-2.81-13.119-2.534l-1.56 0.13 5.606 6.143c6.99 7.646 11.424 16.589 13.145 26.462l1.324 7.61-1.359 9.083-1.363 9.078-4.037 7.724c-4.823 9.218-11.49 16.125-19.34 20.04l-5.758 2.866-5.841-0.131c-3.211-0.075-6.881-0.354-8.152-0.625z m-6.65-43.854l2.604-2.91v-3.245c0-4.282-3.814-8.978-8.038-9.909l-3.386-0.742-2.665 1.424c-7.558 4.02-7.833 14.657-0.48 17.912l3.586 1.586 2.892-0.603c1.586-0.328 4.059-1.91 5.487-3.513z m-303.69 18.629" fill="%2347332F" p-id="1807"></path></svg>';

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
  let label = "\u672A\u767B\u5F55";
  let state = "idle";
  if (status?.channels?.cli === false && status?.channels?.web === false) label = "\u901A\u9053\u5DF2\u5173\u95ED";
  else if (cli?.loggedIn && status?.channels?.cli !== false) {
    state = "ok";
    label = "CLI \u5DF2\u767B\u5F55";
  } else if (cli?.loginState === "waiting") {
    state = "wait";
    label = "CLI \u7B49\u5F85\u626B\u7801";
  } else if (!status) label = "\u8FDE\u63A5\u4E2D\u2026";
  else if (ACTIVE_PHASES.has(phase)) {
    state = "wait";
    label = phase === "starting" ? "\u6B63\u5728\u6253\u5F00\u767B\u5F55\u7A97\u53E3\u2026" : phase === "waiting" ? "\u7B49\u5F85\u626B\u7801\u767B\u5F55\u2026" : "\u6B63\u5728\u9A8C\u8BC1\u767B\u5F55\u2026";
  } else if (status.loggedIn && status.channels?.web !== false && status.account?.enabled !== false) {
    state = "ok";
    label = "\u7F51\u9875\u5DF2\u8FDE\u63A5";
  } else if (status.loggedIn || cli?.loggedIn) label = "\u5DF2\u767B\u5F55 \xB7 \u63A5\u5165\u505C\u7528";
  return /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-status-chip", "data-state": state }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-status-dot" }), /* @__PURE__ */ import_react.default.createElement("span", null, label));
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
function CliCard({ cli, busy, run, count, openModels, error }) {
  const [confirm, setConfirm] = (0, import_react.useState)(false);
  const waiting = cli?.loginState === "waiting";
  const loggedIn = cli?.loggedIn;
  const badge = error ? "\u8FDE\u63A5\u5F02\u5E38" : !cli ? "\u6B63\u5728\u68C0\u6D4B" : !cli.installed ? "\u672A\u5B89\u88C5" : waiting ? "\u7B49\u5F85\u626B\u7801" : cli.loginState === "verifying" ? "\u6B63\u5728\u9A8C\u8BC1" : loggedIn ? "\u5DF2\u767B\u5F55" : cli.loginState === "error" ? "\u9A8C\u8BC1\u5931\u8D25" : cli.loginState === "unknown" ? "\u5F85\u9A8C\u8BC1" : "\u672A\u767B\u5F55";
  const qr = waiting && cli.qrDataUrl?.startsWith("data:image/png;base64,") ? cli.qrDataUrl : null;
  const verifying = cli?.loginState === "verifying";
  const scanning = waiting || verifying || busy === "login";
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-acp-card dbw-cli-layout", "data-state": loggedIn ? "ready" : "idle" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(TerminalIcon, { size: 18 })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-title-row" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u5B98\u65B9\u8C46\u5305 CLI", cli?.version ? ` \xB7 ${cli.version}` : ""), /* @__PURE__ */ import_react.default.createElement("span", { role: "status", className: `dbw-badge dbw-badge--${loggedIn ? "success" : "muted"}` }, badge)), /* @__PURE__ */ import_react.default.createElement("p", null, loggedIn ? "\u9009\u62E9\u300C\u672C\u673A CLI\u300D\u6A21\u578B\u5373\u53EF\u4F7F\u7528\uFF1B\u4E0E\u7F51\u9875\u7248\u72EC\u7ACB\u767B\u5F55\u3002" : "\u7528\u8C46\u5305 App \u626B\u7801\u5E76\u786E\u8BA4\uFF0C\u767B\u5F55\u540E\u81EA\u52A8\u540C\u6B65\u6A21\u578B\u3002"))), cli && !cli.installed ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-commands" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5728\u7EC8\u7AEF\u5B89\u88C5\u540E\u91CD\u65B0\u68C0\u6D4B\uFF1A"), /* @__PURE__ */ import_react.default.createElement("code", null, "npm i -g @bytedance/doubao-cli")) : null, error || cli?.error ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-error", role: "alert" }, error || cli.error) : null, scanning ? null : loggedIn && confirm ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions", role: "group", "aria-label": "\u786E\u8BA4\u9000\u51FA CLI" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u9000\u51FA\u4F1A\u505C\u6B62\u5F53\u524D CLI \u8D26\u53F7\u7684\u4EFB\u52A1\uFF0C\u4E0D\u5F71\u54CD\u7F51\u9875\u7248\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => setConfirm(false) }, "\u53D6\u6D88"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: !!busy, onClick: () => {
    setConfirm(false);
    run("logout");
  } }, /* @__PURE__ */ import_react.default.createElement(LogOutIcon, null), "\u786E\u8BA4\u9000\u51FA CLI")) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-actions" }, loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--model-count", onClick: openModels }, /* @__PURE__ */ import_react.default.createElement(ModelsIcon, null), count, " \u4E2A CLI \u6A21\u578B", /* @__PURE__ */ import_react.default.createElement(ArrowRightIcon, { size: 13 })) : null, loggedIn || cli?.installed === false ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => run("refresh") }, busy === "refresh" ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 14 }) : cli?.installed ? /* @__PURE__ */ import_react.default.createElement(VerifyIcon, null) : /* @__PURE__ */ import_react.default.createElement(RefreshIcon, null), cli?.installed ? "\u9A8C\u8BC1\u767B\u5F55" : "\u91CD\u65B0\u68C0\u6D4B") : null, loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", disabled: !!busy, onClick: () => setConfirm(true) }, /* @__PURE__ */ import_react.default.createElement(LogOutIcon, null), "\u9000\u51FA CLI") : null), loggedIn && /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-note" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), "DSH \u7CFB\u7EDF\u63D0\u793A\u8986\u76D6 CLI \u9ED8\u8BA4\u63D0\u793A\uFF1B\u539F\u751F\u53EA\u8BFB\u641C\u7D22\u7531 CLI \u6267\u884C\uFF0C\u9700\u5BA1\u6279\u64CD\u4F5C\u4ECD\u62D2\u7EDD\uFF0CDSH \u5DE5\u5177\u7ECF\u53CD\u5411 MCP \u6865\u6267\u884C\u3002")), scanning ? /* @__PURE__ */ import_react.default.createElement("aside", { className: "dbw-cli-qr", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-qr-frame" }, qr ? /* @__PURE__ */ import_react.default.createElement("img", { src: qr, alt: "\u5B98\u65B9\u8C46\u5305 CLI \u767B\u5F55\u4E8C\u7EF4\u7801", draggable: false }) : /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 24 })), /* @__PURE__ */ import_react.default.createElement("strong", null, verifying ? "\u6B63\u5728\u786E\u8BA4\u767B\u5F55\u2026" : qr ? "\u8BF7\u7528\u8C46\u5305 App \u626B\u7801\u786E\u8BA4" : "\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u4E8C\u7EF4\u7801\u2026"), !verifying && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", disabled: !!busy, onClick: () => run("cancel") }, "\u53D6\u6D88\u767B\u5F55")) : error ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn", onClick: () => run(), disabled: !!busy }, "\u91CD\u65B0\u8FDE\u63A5") : cli?.installed && !loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", disabled: !!busy, onClick: () => run("login") }, /* @__PURE__ */ import_react.default.createElement(QrIcon, null), "\u626B\u7801\u767B\u5F55 CLI") : null);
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
  return /* @__PURE__ */ import_react.default.createElement("div", { className: floating ? "dbw-root dbw-permission-float" : void 0 }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-permission", "aria-label": "\u8C46\u5305 CLI \u6743\u9650\u8BF7\u6C42" }, /* @__PURE__ */ import_react.default.createElement("h3", { role: "status" }, "\u8C46\u5305 CLI \xB7 ", pending.length ? `${pending.length} \u9879\u7B49\u5F85\u5BA1\u6279` : "\u6682\u65E0\u5F85\u5BA1\u6279\u8BF7\u6C42"), error ? /* @__PURE__ */ import_react.default.createElement("p", { role: "alert", className: "dbw-inline-error" }, error) : null, (floating ? pending.slice(0, 1) : pending).map((item) => /* @__PURE__ */ import_react.default.createElement("article", { key: item.id }, /* @__PURE__ */ import_react.default.createElement("strong", null, item.title), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u4F1A\u8BDD\uFF1A", item.session, /* @__PURE__ */ import_react.default.createElement("br", null), "\u76EE\u5F55\uFF1A", item.cwd), /* @__PURE__ */ import_react.default.createElement("pre", null, item.detail || "\u7F3A\u5C11\u64CD\u4F5C\u8BE6\u60C5\uFF0C\u8BF7\u62D2\u7EDD\u6B64\u8BF7\u6C42\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: busy, onClick: () => permissions.decide(item.id, false) }, "\u62D2\u7EDD"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: busy || !item.detail || !item.session || !item.cwd, onClick: () => permissions.decide(item.id, true) }, "\u4EC5\u5141\u8BB8\u8FD9\u4E00\u6B21"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u672A\u786E\u8BA4\u5C06\u8D85\u65F6\u62D2\u7EDD"))))));
}
function ToolsTab({ cli, events, run, busy }) {
  const policy = cli?.nativeToolPolicy === "block" ? "block" : "allow";
  const displayMode = normalizeCliActivityDisplay(cli?.cliActivityDisplay);
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(PermissionRequests, null), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-settings-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "CLI \u6D3B\u52A8\u663E\u793A"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u53EA\u5F71\u54CD\u4E3B\u5BF9\u8BDD\u8FC7\u7A0B\u5757\u7684\u6392\u7248\uFF0C\u771F\u5B9E\u601D\u8003\u4ECD\u7531 DSH \u539F\u751F\u533A\u57DF\u663E\u793A\u3002"), [
    ["native", "\u539F\u751F\u6298\u53E0\uFF08\u9ED8\u8BA4\uFF09", "\u6BCF\u4E2A\u5DE5\u5177\u4E00\u884C\uFF0C\u5B9E\u65F6\u663E\u793A\u8FDB\u5EA6\uFF1B\u5B8C\u6210\u540E\u81EA\u52A8\u6536\u8D77\u3002"],
    ["cards", "\u72EC\u7ACB\u5DE5\u5177\u5361", "\u6BCF\u4E2A\u5DE5\u5177\u4E00\u5F20\u5C0F\u5361\u7247\uFF0C\u5355\u72EC\u5C55\u5F00\u67E5\u770B\u3002"],
    ["panel", "\u5B8C\u6574\u65F6\u95F4\u7EBF", "\u6574\u8F6E\u805A\u5408\u8BE6\u60C5\uFF0C\u4FDD\u7559\u9636\u6BB5\u8017\u65F6\uFF0C\u9002\u5408\u6392\u67E5\u3002"],
    ["off", "\u9690\u85CF\u8FC7\u7A0B\u5757", "\u53EA\u9690\u85CF\u63D2\u4EF6\u8F68\u8FF9\uFF0C\u4E0D\u5F71\u54CD\u56DE\u7B54\u548C\u5DE5\u5177\u3002"]
  ].map(([value, label, hint]) => /* @__PURE__ */ import_react.default.createElement("label", { key: value, className: "dbw-mode dbw-tool-choice", "data-selected": displayMode === value ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("input", { type: "radio", name: "dbw-cli-display", checked: displayMode === value, disabled: !cli || !!busy, onChange: () => run("activity-display", { mode: value }) }), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, label), /* @__PURE__ */ import_react.default.createElement("small", null, hint))))), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-settings-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u539F\u751F\u5DE5\u5177\u517C\u5BB9"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u51B3\u5B9A CLI \u81EA\u5DF1\u6267\u884C\u5DE5\u5177\u7684\u8FB9\u754C\uFF0CDSH \u5DE5\u5177\u59CB\u7EC8\u7ECF\u8FC7\u5BA1\u6279\u6865\u3002"), [
    ["allow", "\u5141\u8BB8\u53EA\u8BFB\u641C\u7D22\uFF08\u9ED8\u8BA4\uFF09", "CLI \u53EF\u76F4\u63A5\u53EA\u8BFB\u641C\u7D22\uFF1B\u5199\u64CD\u4F5C\u548C\u9700\u5BA1\u6279\u8BF7\u6C42\u4ECD\u62D2\u7EDD\u3002"],
    ["block", "\u4EC5 DSH \u5DE5\u5177\u6865\uFF08\u4E25\u683C\uFF09", "\u51FA\u73B0\u4EFB\u4F55 CLI \u539F\u751F\u5DE5\u5177\u5373\u4E2D\u6B62\u672C\u8F6E\u3002"]
  ].map(([value, label, hint]) => /* @__PURE__ */ import_react.default.createElement("label", { key: value, className: "dbw-mode dbw-tool-choice", "data-selected": policy === value ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("input", { type: "radio", checked: policy === value, disabled: !cli || !!busy, onChange: () => run("native-tools", { policy: value }) }), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, label), /* @__PURE__ */ import_react.default.createElement("small", null, hint))))), /* @__PURE__ */ import_react.default.createElement("details", { className: "dbw-info-fold" }, /* @__PURE__ */ import_react.default.createElement("summary", null, "\u5DE5\u5177\u6865\u4E0E\u517C\u5BB9\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-info-body" }, /* @__PURE__ */ import_react.default.createElement("p", null, "DSH \u5DE5\u5177\u7ECF\u53CD\u5411 MCP \u6865\u7531 DSH \u5BA1\u6279\u6267\u884C\uFF1B\u8FC7\u7A0B\u8F68\u8FF9\u662F\u53EA\u8BFB\u65C1\u8DEF\uFF0C\u4E0D\u4F1A\u521B\u5EFA\u6216\u6279\u51C6\u5DE5\u5177\u8C03\u7528\u3002"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u53EA\u8F6C\u53D1\u5F53\u524D\u4EE3\u7406\u83B7\u51C6\u7684\u5DE5\u5177\uFF1B\u53D6\u6D88\u3001\u8DEF\u7531\u4E0D\u7B26\u6216\u672A\u83B7\u51C6\u8BF7\u6C42\u4F1A\u88AB\u62D2\u7EDD\u3002\u6A21\u578B\u5207\u6362\u3001\u6863\u4F4D\u6216\u63D0\u793A\u53D8\u5316\u4F1A\u81EA\u52A8\u91CD\u8FDE\u5E76\u4FDD\u7559\u4E0A\u4E0B\u6587\u3002"))), /* @__PURE__ */ import_react.default.createElement(EventList, { events }));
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
  return /* @__PURE__ */ import_react.default.createElement("section", { className: `dbw-root${embedded ? " dbw-root--embedded" : ""}`, "data-embedded": embedded ? "true" : void 0, "aria-label": "\u8C46\u5305\u5DE5\u4F5C\u8BBE\u7F6E" }, /* @__PURE__ */ import_react.default.createElement("header", { className: `dbw-header${embedded ? " dbw-header--embedded" : ""}` }, embedded ? null : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-brand" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-logo" }, /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 36 })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-brand-text" }, /* @__PURE__ */ import_react.default.createElement("h2", null, "\u8C46\u5305\u5DE5\u4F5C"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u4F18\u5148\u4F7F\u7528\u672C\u673A CLI\uFF0C\u4E5F\u53EF\u5355\u72EC\u8FDE\u63A5\u7F51\u9875\u7248\u3002"))), /* @__PURE__ */ import_react.default.createElement(StatusChip, { status, cli })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-tabs", role: "tablist", "aria-label": "\u8C46\u5305\u5DE5\u4F5C\u8BBE\u7F6E", ref: tabsRef }, TAB_KEYS.map((key, index) => /* @__PURE__ */ import_react.default.createElement(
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
  ), !cliEntryEnabled && !webEntryEnabled ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-entry-page", key: "none" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-entry-disabled" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u4E24\u4E2A\u63A5\u5165\u5165\u53E3\u90FD\u5DF2\u505C\u7528"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u6253\u5F00\u4E0A\u65B9\u300C\u63A5\u5165\u901A\u9053\u300D\u4E2D\u7684\u5F00\u5173\u5373\u53EF\u6062\u590D\uFF1B\u5DF2\u6709\u767B\u5F55\u4E0E\u6A21\u578B\u9009\u62E9\u4F1A\u4FDD\u7559\u3002")))) : shownOverviewChannel === "cli" ? /* @__PURE__ */ import_react.default.createElement("div", { key: "cli", id: "dbw-entry-cli", className: "dbw-entry-page", role: "tabpanel", "aria-label": "\u8C46\u5305 CLI \u5165\u53E3" }, /* @__PURE__ */ import_react.default.createElement(CliCard, { cli, error: cliError, busy: cliBusy, run: runCli, count: models?.filter((m) => m.transport === "acp" && !m.hidden).length ?? 0, openModels: () => selectTab("models") }), cli?.loggedIn ? /* @__PURE__ */ import_react.default.createElement(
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
  ) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-tools`, "aria-labelledby": `${id}-tools-tab`, hidden: tab !== "tools" }, tab === "tools" ? /* @__PURE__ */ import_react.default.createElement(ToolsTab, { cli, events, run: runCli, busy: cliBusy }) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-diagnostics`, "aria-labelledby": `${id}-diagnostics-tab`, hidden: tab !== "diagnostics" }, tab === "diagnostics" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-settings-card dbw-diag-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u8FD0\u884C\u72B6\u6001"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u8C46\u5305\u5DE5\u4F5C v1.0.0 \xB7 \u5B98\u65B9 CLI \u4E0E\u7F51\u9875\u7248\u72EC\u7ACB\u8FDE\u63A5\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer") }, "GitHub ", /* @__PURE__ */ import_react.default.createElement(ExternalIcon, { size: 13 })))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-diag-grid" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5B98\u65B9 CLI"), /* @__PURE__ */ import_react.default.createElement("strong", null, cli?.version || (cli?.installed ? "\u5DF2\u5B89\u88C5" : "\u672A\u68C0\u6D4B")), /* @__PURE__ */ import_react.default.createElement("small", null, cli?.loggedIn ? "\u5DF2\u767B\u5F55" : "\u672A\u786E\u8BA4\u767B\u5F55")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u7F51\u9875\u7248"), /* @__PURE__ */ import_react.default.createElement("strong", null, loggedIn ? "\u5DF2\u8FDE\u63A5" : "\u672A\u8FDE\u63A5"), /* @__PURE__ */ import_react.default.createElement("small", null, linked ? "\u4E0E CLI \u540C\u4E00\u8D26\u53F7" : "\u72EC\u7ACB\u8D26\u53F7")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "CLI \u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("strong", null, (models ?? []).filter((m) => m.transport === "acp" && !m.hidden).length), /* @__PURE__ */ import_react.default.createElement("small", null, "\u5DF2\u542F\u7528")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u7F51\u9875\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("strong", null, (models ?? []).filter((m) => m.transport !== "acp" && !m.hidden).length), /* @__PURE__ */ import_react.default.createElement("small", null, "\u5DF2\u542F\u7528"))), cli?.executable ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-diag-path" }, /* @__PURE__ */ import_react.default.createElement("span", null, "CLI \u8DEF\u5F84"), /* @__PURE__ */ import_react.default.createElement("code", null, cli.executable)) : null, cli?.error || modelsError || modelsMeta?.warning ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-error" }, cli?.error || modelsError || modelsMeta.warning) : null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-diag-foot" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), "CLI \u51ED\u636E\u7531\u5B98\u65B9\u7BA1\u7406\uFF0C\u7F51\u9875\u51ED\u636E\u7531\u672C\u673A\u52A0\u5BC6\u4FDD\u5B58\uFF1B\u4E24\u4E2A\u901A\u9053\u72EC\u7ACB\u9000\u51FA\u3002")), /* @__PURE__ */ import_react.default.createElement(EventList, { events })) : null));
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
