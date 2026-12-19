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
var client_default = '/* Doubao Work settings surface. All colors derive from DSH theme tokens. */\n.dbw-root {\n  --dbw-accent: #2f6bff;\n  --dbw-accent-strong: #2458dc;\n  --dbw-accent-soft: color-mix(in srgb, var(--dbw-accent) 11%, transparent);\n  --dbw-text: var(--dsw-alias-label-primary, #1b1c1e);\n  --dbw-text-2: var(--dsw-alias-label-secondary, #5f636b);\n  --dbw-text-3: var(--dsw-alias-state-idle-primary, #8a8f98);\n  --dbw-border: var(--dsw-alias-border-l1, rgba(120, 125, 140, 0.2));\n  --dbw-border-2: var(--dsw-alias-border-l2, rgba(120, 125, 140, 0.34));\n  --dbw-surface: var(--dsw-alias-bg-layer-1, #ffffff);\n  --dbw-surface-2: var(--dsw-alias-bg-layer-2, #f4f5f8);\n  --dbw-base: var(--dsw-alias-bg-base, #fafbfc);\n  --dbw-ok: var(--dsw-alias-state-success-primary, #17935a);\n  --dbw-err: var(--dsw-alias-state-error-primary, #d83a35);\n  --dbw-warn: var(--dsw-alias-state-warn-primary, #b26a00);\n  --dbw-radius: 14px;\n  --dbw-shadow: 0 1px 2px rgba(15, 23, 42, 0.035), 0 8px 24px -18px rgba(15, 23, 42, 0.25);\n  width: 100%;\n  max-width: 880px;\n  margin: 0 auto;\n  padding: 6px 2px 36px;\n  box-sizing: border-box;\n  color: var(--dbw-text);\n  font-family: inherit;\n  font-size: 14px;\n  line-height: 1.62;\n  -webkit-font-smoothing: antialiased;\n}\n.dbw-root *, .dbw-root *::before, .dbw-root *::after { box-sizing: border-box; }\n.dbw-root h2, .dbw-root h3, .dbw-root h4, .dbw-root p, .dbw-root ul, .dbw-root ol { margin: 0; }\n.dbw-root button, .dbw-root input, .dbw-root textarea { font-family: inherit; }\n.dbw-root button:focus-visible, .dbw-root input:focus-visible, .dbw-root textarea:focus-visible {\n  outline: 2px solid var(--dbw-accent);\n  outline-offset: 2px;\n}\n\n.dbw-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin:14px 0; }\n.dbw-stats > div { background:var(--dbw-surface-2); border-radius:10px; padding:12px 15px; min-width:0; }\n.dbw-stats span { font-size:12px; color:var(--dbw-text-2); }\n.dbw-stats strong { display:block; font-size:21px; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }\n.dbw-saved { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:12px 0 2px; margin-top:12px; border-top:1px solid var(--dbw-border); overflow-wrap:anywhere; }\n.dbw-usage summary { cursor:pointer; font-weight:550; margin-top:12px; }\n.dbw-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n  padding: 2px 2px 18px;\n}\n.dbw-header--embedded {\n  align-items: center;\n  padding: 0 2px 14px;\n  justify-content: flex-end;\n}\n.dbw-brand { display: flex; align-items: flex-start; gap: 14px; min-width: 0; }\n.dbw-logo {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 48px;\n  height: 48px;\n  border-radius: 13px;\n  background: var(--dbw-surface);\n  border: 1px solid var(--dbw-border);\n  box-shadow: var(--dbw-shadow);\n}\n.dbw-brand-mark { display: block; flex: none; }\n.dbw-brand-text { min-width: 0; }\n.dbw-brand-text h2 { font-size: 21px; line-height: 1.3; font-weight: 650; letter-spacing: -0.01em; }\n.dbw-brand-text p { margin-top: 4px; color: var(--dbw-text-2); font-size: 13px; line-height: 1.55; max-width: 590px; }\n\n.dbw-status-chip {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 28px;\n  padding: 0 11px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 999px;\n  background: var(--dbw-surface);\n  color: var(--dbw-text-2);\n  font-size: 12px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.dbw-status-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dbw-text-3);\n}\n.dbw-status-chip[data-state="ok"] { color: var(--dbw-ok); border-color: color-mix(in srgb, var(--dbw-ok) 28%, var(--dbw-border)); background: color-mix(in srgb, var(--dbw-ok) 7%, var(--dbw-surface)); }\n.dbw-status-chip[data-state="ok"] .dbw-status-dot { background: var(--dbw-ok); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-ok) 16%, transparent); }\n.dbw-status-chip[data-state="wait"] { color: var(--dbw-accent); border-color: color-mix(in srgb, var(--dbw-accent) 30%, var(--dbw-border)); background: var(--dbw-accent-soft); }\n.dbw-status-chip[data-state="wait"] .dbw-status-dot { background: var(--dbw-accent); animation: dbw-pulse-dot 1.35s ease-in-out infinite; }\n\n.dbw-tabs {\n  display: flex;\n  align-items: center;\n  gap: 26px;\n  border-bottom: 1px solid var(--dbw-border);\n  margin-bottom: 18px;\n  padding: 0 2px;\n}\n.dbw-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 40px;\n  padding: 0 1px;\n  border: 0;\n  background: transparent;\n  color: var(--dbw-text-2);\n  font-size: 13.5px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: color 140ms ease;\n}\n.dbw-tab:hover { color: var(--dbw-text); }\n.dbw-tab[aria-selected="true"] { color: var(--dbw-text); font-weight: 600; }\n.dbw-tab[aria-selected="true"]::after {\n  content: "";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -1px;\n  height: 2px;\n  border-radius: 2px;\n  background: var(--dbw-accent);\n}\n.dbw-tab-count {\n  display: inline-grid;\n  place-items: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 6px;\n  background: var(--dbw-surface-2);\n  color: var(--dbw-text-2);\n  font-size: 10.5px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.dbw-tab[aria-selected="true"] .dbw-tab-count { color: var(--dbw-accent); background: var(--dbw-accent-soft); }\n\n.dbw-notices { display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px; }\n.dbw-notices:empty { display: none; }\n.dbw-alert {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  padding: 10px 12px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 11px;\n  background: var(--dbw-surface);\n  font-size: 12.5px;\n  line-height: 1.55;\n}\n.dbw-alert > svg { flex: none; margin-top: 2px; }\n.dbw-alert > div { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n.dbw-alert strong { display: block; font-weight: 600; margin-bottom: 1px; }\n.dbw-alert--error {\n  color: var(--dbw-text);\n  border-color: color-mix(in srgb, var(--dbw-err) 28%, var(--dbw-border));\n  background: color-mix(in srgb, var(--dbw-err) 6%, var(--dbw-surface));\n}\n.dbw-alert--error > svg { color: var(--dbw-err); }\n.dbw-alert--success {\n  border-color: color-mix(in srgb, var(--dbw-ok) 26%, var(--dbw-border));\n  background: color-mix(in srgb, var(--dbw-ok) 6%, var(--dbw-surface));\n}\n.dbw-alert--success > svg { color: var(--dbw-ok); }\n.dbw-alert--compact { margin: 0 0 12px; padding: 8px 10px; }\n.dbw-alert--compact p { margin: 0; }\n.dbw-icon-btn {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  margin: -2px -4px -2px 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dbw-text-2);\n  cursor: pointer;\n}\n.dbw-icon-btn:hover { background: color-mix(in srgb, var(--dbw-text) 8%, transparent); color: var(--dbw-text); }\n\n.dbw-card {\n  background: var(--dbw-surface);\n  border: 1px solid var(--dbw-border);\n  border-radius: var(--dbw-radius);\n  box-shadow: var(--dbw-shadow);\n  padding: 18px 20px;\n  margin-bottom: 14px;\n}\n.dbw-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 14px;\n}\n.dbw-card-head h3 { font-size: 15px; line-height: 1.4; font-weight: 620; letter-spacing: -0.005em; }\n.dbw-card-sub { margin-top: 3px; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.55; max-width: 560px; }\n.dbw-card-actions { flex: none; display: flex; align-items: center; gap: 8px; }\n.dbw-updated { color: var(--dbw-text-2); opacity: 0.82; font-size: 11.5px; white-space: nowrap; font-variant-numeric: tabular-nums; }\n.dbw-card-foot-note { margin-top: 12px !important; padding-top: 10px; border-top: 1px dashed var(--dbw-border); color: var(--dbw-text-2); opacity: 0.84; font-size: 11.5px; line-height: 1.55; }\n\n.dbw-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 34px;\n  padding: 0 13px;\n  border: 1px solid var(--dbw-border-2);\n  border-radius: 9px;\n  background: var(--dbw-surface);\n  color: var(--dbw-text);\n  font-size: 12.8px;\n  font-weight: 520;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 100ms ease, box-shadow 140ms ease;\n}\n.dbw-btn:hover:not(:disabled) { background: var(--dbw-surface-2); border-color: color-mix(in srgb, var(--dbw-text) 24%, var(--dbw-border)); }\n.dbw-btn:active:not(:disabled) { transform: translateY(0.5px); }\n.dbw-btn:disabled { opacity: 0.55; cursor: default; }\n.dbw-btn--primary {\n  color: #ffffff;\n  background: var(--dbw-accent);\n  border-color: transparent;\n  box-shadow: 0 2px 6px -2px color-mix(in srgb, var(--dbw-accent) 55%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.16);\n}\n.dbw-btn--primary:hover:not(:disabled) { background: var(--dbw-accent-strong); border-color: transparent; }\n.dbw-btn--ghost { border-color: transparent; background: transparent; color: var(--dbw-text-2); }\n.dbw-btn--ghost:hover:not(:disabled) { color: var(--dbw-text); background: color-mix(in srgb, var(--dbw-text) 6%, transparent); border-color: transparent; }\n.dbw-btn--danger { color: var(--dbw-err); border-color: color-mix(in srgb, var(--dbw-err) 35%, var(--dbw-border)); background: color-mix(in srgb, var(--dbw-err) 5%, var(--dbw-surface)); }\n.dbw-btn--danger:hover:not(:disabled) { background: color-mix(in srgb, var(--dbw-err) 12%, var(--dbw-surface)); border-color: color-mix(in srgb, var(--dbw-err) 50%, var(--dbw-border)); }\n.dbw-btn--small { min-height: 30px; padding: 0 10px; border-radius: 8px; font-size: 12px; gap: 5px; }\n.dbw-btn--lg { min-height: 42px; padding: 0 17px; border-radius: 10px; font-size: 13.5px; gap: 8px; }\n.dbw-link-btn {\n  flex: none;\n  align-self: center;\n  padding: 2px 4px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--dbw-accent);\n  font-size: 12.5px;\n  font-weight: 550;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.dbw-link-btn:hover:not(:disabled) { text-decoration: underline; text-underline-offset: 3px; }\n.dbw-link-btn:disabled { opacity: 0.5; cursor: default; }\n\n.dbw-eyebrow {\n  display: inline-block;\n  color: var(--dbw-accent);\n  font-size: 10.5px;\n  font-weight: 650;\n  letter-spacing: 0.095em;\n  text-transform: uppercase;\n}\n.dbw-chip {\n  display: inline-flex;\n  align-items: center;\n  height: 21px;\n  padding: 0 7px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 6px;\n  color: var(--dbw-text-2);\n  background: transparent;\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 1;\n  white-space: nowrap;\n}\n.dbw-chip--muted { color: var(--dbw-text-3); background: var(--dbw-surface-2); border-color: transparent; }\n.dbw-chip--accent { color: var(--dbw-accent); background: var(--dbw-accent-soft); border-color: transparent; }\n.dbw-rate {\n  display: inline-flex;\n  align-items: center;\n  height: 21px;\n  padding: 0 7px;\n  border-radius: 6px;\n  background: color-mix(in srgb, var(--dbw-accent) 9%, transparent);\n  color: var(--dbw-accent);\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.dbw-rate[data-hot="true"] { background: color-mix(in srgb, var(--dbw-ok) 11%, transparent); color: var(--dbw-ok); }\n.dbw-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 21px;\n  padding: 0 8px;\n  border-radius: 6px;\n  font-size: 10.5px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n}\n.dbw-badge--success { background: color-mix(in srgb, var(--dbw-ok) 11%, transparent); color: var(--dbw-ok); }\n.dbw-badge--muted { background: var(--dbw-surface-2); color: var(--dbw-text-2); }\n.dbw-badge--warn { background: color-mix(in srgb, var(--dbw-warn) 12%, transparent); color: var(--dbw-warn); }\n.dbw-badge--danger { background: color-mix(in srgb, var(--dbw-err) 10%, transparent); color: var(--dbw-err); }\n.dbw-badge-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }\n\n/* Hero / onboarding */\n.dbw-hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: 190px minmax(0, 1fr);\n  gap: 20px;\n  align-items: center;\n  padding: 22px 22px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 18px;\n  background:\n    radial-gradient(460px 230px at 0% 0%, color-mix(in srgb, var(--dbw-accent) 8%, transparent), transparent 72%),\n    var(--dbw-surface);\n  box-shadow: var(--dbw-shadow);\n  margin-bottom: 14px;\n  overflow: hidden;\n}\n.dbw-hero-art {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n}\n.dbw-qr-wrap {\n  position: relative;\n  width: 180px;\n  height: 180px;\n  display: grid;\n  place-items: center;\n}\n.dbw-qr-box {\n  position: relative;\n  width: 158px;\n  height: 158px;\n  padding: 9px;\n  border-radius: 16px;\n  background: #ffffff;\n  box-shadow: 0 14px 30px -14px rgba(15, 23, 42, 0.35), 0 2px 6px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.06);\n  overflow: hidden;\n}\n.dbw-qr-svg { display: block; width: 100%; height: 100%; }\n.dbw-qr-center {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n  background: #ffffff;\n  box-shadow: 0 0 0 5px #ffffff;\n}\n.dbw-qr-center .dbw-brand-mark { width: 32px; height: 32px; }\n.dbw-qr-scanline {\n  position: absolute;\n  left: 9px;\n  right: 9px;\n  top: 12px;\n  height: 2px;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, rgba(47, 107, 255, 0.85) 18%, rgba(47, 107, 255, 0.85) 82%, transparent);\n  box-shadow: 0 0 8px rgba(47, 107, 255, 0.45);\n  animation: dbw-scan 3.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;\n  pointer-events: none;\n}\n.dbw-qr-corner {\n  position: absolute;\n  width: 20px;\n  height: 20px;\n  border: 2px solid var(--dbw-accent);\n  opacity: 0.75;\n}\n.dbw-qr-corner--tl { left: 2px; top: 2px; border-right: 0; border-bottom: 0; border-radius: 8px 0 0 0; }\n.dbw-qr-corner--tr { right: 2px; top: 2px; border-left: 0; border-bottom: 0; border-radius: 0 8px 0 0; }\n.dbw-qr-corner--bl { left: 2px; bottom: 2px; border-right: 0; border-top: 0; border-radius: 0 0 0 8px; }\n.dbw-qr-corner--br { right: 2px; bottom: 2px; border-left: 0; border-top: 0; border-radius: 0 0 8px 0; }\n.dbw-qr-caption { color: var(--dbw-text-2); opacity: 0.82; font-size: 11px; line-height: 1.45; text-align: center; }\n.dbw-hero-copy { min-width: 0; }\n.dbw-hero-copy h3 { margin-top: 6px; font-size: 19px; line-height: 1.4; font-weight: 650; letter-spacing: -0.018em; }\n.dbw-hero-desc { margin-top: 8px; color: var(--dbw-text-2); font-size: 13px; line-height: 1.68; max-width: 510px; }\n.dbw-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 16px; }\n.dbw-hero-trust {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 15px;\n  margin-top: 16px;\n  padding-top: 13px;\n  border-top: 1px solid var(--dbw-border);\n  color: var(--dbw-text-2);\n  font-size: 11.5px;\n}\n.dbw-hero-trust span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }\n.dbw-hero-trust svg { color: var(--dbw-text-3); }\n\n.dbw-cookie-form {\n  margin-top: 14px;\n  padding: 12px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 11px;\n  background: color-mix(in srgb, var(--dbw-base) 55%, var(--dbw-surface));\n}\n.dbw-cookie-label { display: block; margin-bottom: 6px; color: var(--dbw-text); font-size: 12.5px; font-weight: 550; }\n.dbw-textarea {\n  display: block;\n  width: 100%;\n  min-height: 76px;\n  padding: 9px 10px;\n  border: 1px solid var(--dbw-border-2);\n  border-radius: 8px;\n  background: var(--dbw-surface);\n  color: var(--dbw-text);\n  font-size: 12px;\n  line-height: 1.55;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  resize: vertical;\n}\n.dbw-textarea::placeholder { color: var(--dbw-text-3); }\n.dbw-hint { margin-top: 6px !important; color: var(--dbw-text-2); opacity: 0.84; font-size: 11.5px; line-height: 1.55; }\n.dbw-inline-error { margin-top: 7px !important; color: var(--dbw-err); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }\n.dbw-form-actions { display: flex; align-items: center; gap: 6px; margin-top: 10px; }\n\n.dbw-steps {\n  list-style: none;\n  padding: 2px 4px 4px !important;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 18px;\n  margin: 16px 0 14px !important;\n}\n.dbw-steps li { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }\n.dbw-step-number {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 27px;\n  height: 27px;\n  border: 1px solid color-mix(in srgb, var(--dbw-accent) 26%, var(--dbw-border));\n  border-radius: 8px;\n  background: var(--dbw-accent-soft);\n  color: var(--dbw-accent);\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: 0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.dbw-steps strong { display: block; font-size: 12.5px; font-weight: 580; line-height: 1.45; }\n.dbw-steps p { margin-top: 2px; color: var(--dbw-text-2); opacity: 0.86; font-size: 11.5px; line-height: 1.55; }\n\n.dbw-other {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 14px 18px;\n  margin-bottom: 12px;\n}\n.dbw-other-copy { min-width: 0; }\n.dbw-other h4 { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; }\n.dbw-other h4 svg { color: var(--dbw-text-2); }\n.dbw-other p { margin-top: 2px; color: var(--dbw-text-2); font-size: 12px; line-height: 1.55; }\n.dbw-other-actions { flex: none; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 7px; }\n.dbw-security-line {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 12px !important;\n  color: var(--dbw-text-3);\n  font-size: 11px;\n  line-height: 1.5;\n  text-align: center;\n}\n\n/* Waiting state */\n.dbw-waiting {\n  display: flex;\n  align-items: center;\n  gap: 28px;\n  padding: 28px 28px;\n  min-height: 228px;\n  background:\n    radial-gradient(360px 220px at 8% 40%, color-mix(in srgb, var(--dbw-accent) 10%, transparent), transparent 72%),\n    var(--dbw-surface);\n}\n.dbw-waiting-visual {\n  position: relative;\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 150px;\n  height: 150px;\n}\n.dbw-waiting-ring {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  border-radius: 50%;\n  border: 1px solid color-mix(in srgb, var(--dbw-accent) 38%, transparent);\n  transform: translate(-50%, -50%);\n  animation: dbw-ripple 2.8s ease-out infinite;\n}\n.dbw-waiting-ring--one { width: 100px; height: 100px; }\n.dbw-waiting-ring--two { width: 100px; height: 100px; animation-delay: 1.2s; }\n.dbw-waiting-core {\n  position: relative;\n  z-index: 1;\n  display: grid;\n  place-items: center;\n  width: 68px;\n  height: 68px;\n  border: 1px solid color-mix(in srgb, var(--dbw-accent) 24%, var(--dbw-border));\n  border-radius: 20px;\n  background: var(--dbw-surface);\n  color: var(--dbw-accent);\n  box-shadow: 0 12px 24px -14px color-mix(in srgb, var(--dbw-accent) 55%, transparent);\n}\n.dbw-waiting-copy { min-width: 0; }\n.dbw-waiting-copy h3 { margin-top: 5px; font-size: 19px; line-height: 1.4; font-weight: 650; letter-spacing: -0.01em; }\n.dbw-waiting-copy > p { margin-top: 7px; color: var(--dbw-text-2); font-size: 13px; line-height: 1.65; max-width: 500px; }\n.dbw-waiting-steps { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 6px; margin: 13px 0 0 !important; }\n.dbw-waiting-steps li { display: flex; align-items: center; gap: 8px; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.5; }\n.dbw-waiting-steps li span {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  background: var(--dbw-surface-2);\n  color: var(--dbw-text-2);\n  font-size: 10px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.dbw-waiting-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 18px; }\n.dbw-waiting-hint { color: var(--dbw-text-3); font-size: 11.5px; }\n\n/* Account card */\n.dbw-account-card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 15px 18px;\n}\n.dbw-account-main { display: flex; align-items: center; gap: 12px; min-width: 0; }\n.dbw-avatar {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  background: linear-gradient(145deg, #3b78ff, #2558da);\n  color: #ffffff;\n  font-size: 17px;\n  font-weight: 650;\n  box-shadow: 0 5px 12px -6px rgba(47, 107, 255, 0.55);\n}\n.dbw-account-text { min-width: 0; }\n.dbw-account-name-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.dbw-account-name { font-size: 15px; font-weight: 620; line-height: 1.35; overflow-wrap: anywhere; }\n.dbw-account-meta { margin-top: 2px; color: var(--dbw-text-3); font-size: 11.5px; line-height: 1.5; overflow-wrap: anywhere; }\n.dbw-account-actions { flex: none; display: flex; align-items: center; gap: 5px; }\n.dbw-confirm { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; }\n.dbw-confirm > span { color: var(--dbw-warn); font-size: 11.5px; margin-right: 2px; }\n\n/* Quota */\n.dbw-quota-list { display: flex; flex-direction: column; }\n.dbw-quota-row { padding: 13px 0; border-top: 1px solid var(--dbw-border); }\n.dbw-quota-row:first-child { border-top: 0; padding-top: 2px; }\n.dbw-quota-row:last-child { padding-bottom: 0; }\n.dbw-quota-row-head { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; }\n.dbw-quota-name { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; min-width: 0; font-size: 13px; font-weight: 560; line-height: 1.5; }\n.dbw-quota-display { flex: none; color: var(--dbw-text); font-size: 12.5px; font-weight: 560; line-height: 1.5; text-align: right; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }\n.dbw-progress {\n  position: relative;\n  height: 6px;\n  margin-top: 9px;\n  border-radius: 99px;\n  background: var(--dbw-surface-2);\n  overflow: hidden;\n}\n.dbw-progress-fill {\n  display: block;\n  height: 100%;\n  min-width: 2px;\n  border-radius: inherit;\n  background: linear-gradient(90deg, #3b78ff, #5b8cff);\n  transition: width 420ms cubic-bezier(0.22, 0.61, 0.36, 1);\n}\n.dbw-progress-fill[data-high="true"] { background: linear-gradient(90deg, #f0a020, #f4b740); }\n.dbw-quota-foot {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px 12px;\n  margin-top: 6px;\n  color: var(--dbw-text-2);\n  opacity: 0.86;\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.dbw-quota-reset { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; font-variant-numeric: tabular-nums; }\n.dbw-quota-row--checkin {\n  padding: 11px 12px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--dbw-base) 48%, var(--dbw-surface));\n  margin-top: 10px;\n}\n.dbw-quota-row--checkin + .dbw-quota-row { margin-top: 2px; }\n.dbw-quota-row--checkin .dbw-quota-name { gap: 6px; color: var(--dbw-text-2); font-weight: 550; }\n.dbw-quota-row--checkin .dbw-quota-name svg { color: var(--dbw-warn); }\n.dbw-checkin-pill {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  min-height: 22px;\n  padding: 1px 8px;\n  border-radius: 6px;\n  background: color-mix(in srgb, var(--dbw-accent) 9%, transparent);\n  color: var(--dbw-accent);\n  font-size: 11px;\n  font-weight: 550;\n  line-height: 1.4;\n  text-align: right;\n}\n.dbw-quota-note { margin-top: 5px !important; color: var(--dbw-text-3); font-size: 11.5px; line-height: 1.5; }\n\n/* Quick models */\n.dbw-quick-models { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; }\n.dbw-quick-model {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n  padding: 10px 11px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface));\n}\n.dbw-quick-model > div { min-width: 0; display: flex; flex-direction: column; gap: 1px; }\n.dbw-quick-model strong { font-size: 12.5px; font-weight: 570; line-height: 1.45; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dbw-quick-model > div span { color: var(--dbw-text-3); font-size: 10.5px; line-height: 1.45; white-space: nowrap; }\n.dbw-quick-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 11px; color: var(--dbw-text-3); font-size: 11.5px; }\n\n/* Models tab */\n.dbw-banner {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  padding: 10px 12px;\n  border: 1px solid color-mix(in srgb, var(--dbw-accent) 20%, var(--dbw-border));\n  border-radius: 11px;\n  background: color-mix(in srgb, var(--dbw-accent) 5%, var(--dbw-surface));\n  color: var(--dbw-text-2);\n  font-size: 12.5px;\n  line-height: 1.55;\n  margin-bottom: 12px;\n}\n.dbw-banner > svg { flex: none; margin-top: 2px; color: var(--dbw-accent); }\n.dbw-banner > div { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; }\n.dbw-title-with-meta { display: flex; align-items: center; gap: 8px; }\n.dbw-models-card { padding-bottom: 0; overflow: hidden; }\n.dbw-models-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin: 2px 0 12px;\n}\n.dbw-search {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  width: min(300px, 100%);\n  height: 34px;\n  padding: 0 10px;\n  border: 1px solid var(--dbw-border-2);\n  border-radius: 9px;\n  background: var(--dbw-surface);\n  color: var(--dbw-text-3);\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n.dbw-search:focus-within { border-color: var(--dbw-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-accent) 12%, transparent); }\n.dbw-search input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  padding: 0;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--dbw-text);\n  font-size: 12.5px;\n  line-height: 1.4;\n}\n.dbw-search input::placeholder { color: var(--dbw-text-3); }\n.dbw-search input::-webkit-search-cancel-button { display: none; }\n.dbw-search-clear {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: var(--dbw-surface-2);\n  color: var(--dbw-text-2);\n  cursor: pointer;\n}\n.dbw-models-summary { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 12px; color: var(--dbw-text-2); font-size: 11.5px; }\n.dbw-models-summary strong { color: var(--dbw-text); font-weight: 620; font-variant-numeric: tabular-nums; }\n.dbw-card.dbw-channels { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr)); gap:16px 32px; margin-bottom:14px; }\n.dbw-channels > div, .dbw-batch, .dbw-pick { display:flex; align-items:center; gap:12px; }\n.dbw-channels > div { justify-content:space-between; }\n.dbw-channels small { display:block; color:var(--dbw-text-2); font-size:12px; margin-top:3px; }\n.dbw-batch { flex-wrap:wrap; margin:0 0 16px; gap:8px; color:var(--dbw-text-2); font-size:12px; }\n.dbw-batch label { display:flex; gap:6px; align-items:center; cursor:pointer; margin-left:6px; }\n.dbw-batch span { margin-right:auto; font-variant-numeric:tabular-nums; }\n.dbw-batch button[aria-pressed=true] { color:var(--dbw-accent); border-color:currentColor; }\n.dbw-batch input, .dbw-pick > input { accent-color:var(--dbw-accent); margin:0; width:15px; height:15px; cursor:pointer; flex:none; }\n.dbw-pick { padding-left:18px; gap:0; }\n.dbw-pick .dbw-model-row { flex:1; min-width:0; padding-left:12px; }\n.dbw-model-list { margin: 0 -20px; border-top: 1px solid var(--dbw-border); }\n.dbw-model-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  padding: 12px 20px;\n  border-bottom: 1px solid var(--dbw-border);\n  transition: background 140ms ease, opacity 140ms ease;\n}\n.dbw-model-row:hover { background: color-mix(in srgb, var(--dbw-text) 2.4%, transparent); }\n.dbw-model-row[data-hidden="true"] { opacity: 0.56; }\n.dbw-model-info { min-width: 0; }\n.dbw-model-name-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }\n.dbw-model-name { color: var(--dbw-text); font-size: 13.5px; font-weight: 580; line-height: 1.45; overflow-wrap: anywhere; }\n.dbw-model-default { color: var(--dbw-text-3); font-size: 10.5px; line-height: 1.4; white-space: nowrap; }\n.dbw-model-id { margin-top: 1px; color: var(--dbw-text-3); font-size: 11px; line-height: 1.45; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow-wrap: anywhere; }\n.dbw-model-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 9px; margin-top: 5px; }\n.dbw-meta-item { color: var(--dbw-text-2); font-size: 11px; line-height: 1.4; white-space: nowrap; }\n.dbw-level-list { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; }\n.dbw-level-list .dbw-chip { height: 19px; padding: 0 5px; font-size: 10px; border-radius: 5px; }\n.dbw-model-toggle { flex: none; display: flex; align-items: center; gap: 8px; }\n.dbw-toggle-label { color: var(--dbw-text-3); font-size: 11px; min-width: 34px; text-align: right; }\n.dbw-switch {\n  position: relative;\n  flex: none;\n  width: 36px;\n  height: 21px;\n  padding: 0;\n  border: 0;\n  border-radius: 99px;\n  background: color-mix(in srgb, var(--dbw-text-3) 42%, var(--dbw-surface-2));\n  cursor: pointer;\n  transition: background 160ms ease;\n}\n.dbw-switch[aria-checked="true"] { background: var(--dbw-accent); }\n.dbw-switch:disabled { opacity: 0.5; cursor: default; }\n.dbw-switch-knob {\n  position: absolute;\n  left: 2px;\n  top: 2px;\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.28);\n  transition: transform 170ms cubic-bezier(0.22, 0.61, 0.36, 1);\n}\n.dbw-switch[aria-checked="true"] .dbw-switch-knob { transform: translateX(15px); }\n.dbw-models-footer {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px 12px;\n  margin: 0 -20px;\n  padding: 10px 20px;\n  border-top: 1px solid var(--dbw-border);\n  background: color-mix(in srgb, var(--dbw-base) 42%, var(--dbw-surface));\n  color: var(--dbw-text-3);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.dbw-models-footer > span { display: inline-flex; align-items: center; gap: 5px; }\n.dbw-models-footer > span svg { color: var(--dbw-accent); }\n.dbw-models-card > .dbw-alert { margin: 0 0 12px; }\n.dbw-limit-btn {\n  display: inline-flex;\n  align-items: center;\n  height: 20px;\n  padding: 0 7px;\n  border: 1px solid color-mix(in srgb, var(--dbw-accent) 26%, var(--dbw-border));\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dbw-accent);\n  font-size: 10.5px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background 140ms ease, border-color 140ms ease;\n}\n.dbw-limit-btn:hover { background: var(--dbw-accent-soft); border-color: color-mix(in srgb, var(--dbw-accent) 44%, var(--dbw-border)); }\n.dbw-limit-btn[aria-expanded="true"] { background: var(--dbw-accent-soft); border-color: color-mix(in srgb, var(--dbw-accent) 44%, var(--dbw-border)); }\n\n.dbw-limits-editor {\n  padding: 14px 20px 16px;\n  border-bottom: 1px solid var(--dbw-border);\n  background: color-mix(in srgb, var(--dbw-accent) 4%, var(--dbw-base));\n  box-shadow: inset 3px 0 0 color-mix(in srgb, var(--dbw-accent) 55%, transparent);\n}\n.dbw-limits-head { display: flex; flex-direction: column; gap: 2px; margin-bottom: 12px; }\n.dbw-limits-head strong { font-size: 12.5px; font-weight: 600; line-height: 1.45; }\n.dbw-limits-head span { color: var(--dbw-text-2); font-size: 11.5px; line-height: 1.55; }\n.dbw-limits-presets { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }\n.dbw-limits-presets .dbw-limit-label { flex-basis: 100%; }\n.dbw-limits-presets .dbw-btn { font-variant-numeric: tabular-nums; }\n.dbw-limits-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }\n.dbw-limit-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.dbw-limit-label { color: var(--dbw-text); font-size: 11.5px; font-weight: 550; line-height: 1.45; }\n.dbw-input-affix {\n  display: flex;\n  align-items: center;\n  border: 1px solid var(--dbw-border-2);\n  border-radius: 8px;\n  background: var(--dbw-surface);\n  overflow: hidden;\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n.dbw-input-affix:focus-within { border-color: var(--dbw-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dbw-accent) 12%, transparent); }\n.dbw-input-affix input {\n  flex: 1;\n  min-width: 0;\n  height: 32px;\n  padding: 0 9px;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--dbw-text);\n  font-size: 12.5px;\n  line-height: 1.4;\n  font-variant-numeric: tabular-nums;\n}\n.dbw-input-affix input:disabled { opacity: 0.6; }\n.dbw-input-affix em { flex: none; padding-right: 9px; color: var(--dbw-text-2); opacity: 0.86; font-style: normal; font-size: 10.5px; white-space: nowrap; }\n.dbw-limit-field small { color: var(--dbw-text-2); opacity: 0.84; font-size: 10.5px; line-height: 1.5; }\n.dbw-limits-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 12px; }\n.dbw-reset-link { margin-left: auto; }\n\n.dbw-models-locked {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 32px 26px 26px;\n  margin-bottom: 0;\n  background:\n    radial-gradient(420px 220px at 50% 0%, color-mix(in srgb, var(--dbw-accent) 7%, transparent), transparent 72%),\n    var(--dbw-surface);\n}\n.dbw-models-locked-art {\n  display: grid;\n  place-items: center;\n  width: 68px;\n  height: 68px;\n  margin-bottom: 14px;\n  border: 1px solid color-mix(in srgb, var(--dbw-accent) 22%, var(--dbw-border));\n  border-radius: 19px;\n  background: var(--dbw-accent-soft);\n}\n.dbw-models-locked-art .dbw-brand-mark { width: 42px; height: 42px; }\n.dbw-models-locked h3 { font-size: 17px; font-weight: 650; line-height: 1.4; letter-spacing: -0.012em; }\n.dbw-models-locked > p { max-width: 470px; margin-top: 8px !important; color: var(--dbw-text-2); font-size: 12.8px; line-height: 1.68; }\n.dbw-models-locked .dbw-hero-actions { justify-content: center; margin-top: 16px; }\n.dbw-models-locked-hint { color: var(--dbw-text-2); font-size: 11.5px; line-height: 1.55; }\n.dbw-models-locked > p.dbw-models-locked-note {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  max-width: none;\n  margin-top: 17px !important;\n  padding-top: 12px;\n  border-top: 1px solid var(--dbw-border);\n  color: var(--dbw-text-2);\n  opacity: 0.84;\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n/* Empty, error, skeleton */\n.dbw-empty {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 16px 2px 6px;\n  color: var(--dbw-text-2);\n}\n.dbw-empty > svg { flex: none; margin-top: 2px; color: var(--dbw-text-3); }\n.dbw-empty strong { display: block; color: var(--dbw-text); font-size: 13px; font-weight: 580; line-height: 1.5; }\n.dbw-empty p { margin-top: 2px !important; font-size: 12px; line-height: 1.6; max-width: 560px; }\n.dbw-empty .dbw-link-btn { align-self: auto; padding-left: 0; margin-top: 4px; }\n.dbw-empty--compact { padding: 4px 0 2px; }\n.dbw-fatal { display: flex; align-items: center; gap: 12px; }\n.dbw-fatal > svg { flex: none; color: var(--dbw-err); }\n.dbw-fatal > div { flex: 1; min-width: 0; }\n.dbw-fatal h3 { font-size: 14px; font-weight: 600; }\n.dbw-fatal p { margin-top: 3px !important; color: var(--dbw-text-2); font-size: 12.5px; overflow-wrap: anywhere; }\n.dbw-skeleton-list { display: flex; flex-direction: column; gap: 12px; padding: 6px 0; }\n.dbw-skeleton-row { display: flex; align-items: center; justify-content: space-between; gap: 20px; }\n.dbw-skeleton-row > div { flex: 1; display: flex; flex-direction: column; gap: 6px; }\n.dbw-skeleton {\n  display: block;\n  border-radius: 7px;\n  background: linear-gradient(90deg, var(--dbw-surface-2) 20%, color-mix(in srgb, var(--dbw-text) 7%, var(--dbw-surface-2)) 40%, var(--dbw-surface-2) 60%);\n  background-size: 240% 100%;\n  animation: dbw-shimmer 1.7s linear infinite;\n}\n.dbw-skeleton--line { width: 44%; height: 13px; }\n.dbw-skeleton--sub { width: 28%; height: 10px; }\n.dbw-skeleton--short { width: 82px; height: 12px; }\n.dbw-skeleton--switch { width: 36px; height: 21px; border-radius: 99px; }\n.dbw-skeleton--qr { width: 164px; height: 164px; border-radius: 16px; margin: 14px auto; }\n.dbw-skeleton--eyebrow { width: 120px; height: 10px; margin-bottom: 12px; }\n.dbw-skeleton--title { width: 76%; height: 22px; margin-bottom: 12px; }\n.dbw-skeleton--text { width: 96%; height: 13px; margin-bottom: 8px; }\n.dbw-skeleton--text-short { width: 62%; }\n.dbw-skeleton-buttons { display: flex; gap: 8px; margin-top: 18px; }\n.dbw-skeleton--button { width: 138px; height: 40px; border-radius: 10px; }\n.dbw-skeleton--button-short { width: 112px; height: 40px; border-radius: 10px; }\n.dbw-hero--loading { grid-template-columns: 220px minmax(0, 1fr); }\n\n/* About */\n.dbw-about-card { padding: 22px 22px 16px; }\n.dbw-about-intro { display: flex; align-items: flex-start; gap: 13px; padding-bottom: 18px; border-bottom: 1px solid var(--dbw-border); }\n.dbw-about-intro > div { min-width: 0; }\n.dbw-about-intro h3 { font-size: 15px; font-weight: 620; line-height: 1.45; }\n.dbw-about-intro p { margin-top: 4px !important; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.65; max-width: 650px; }\n.dbw-about-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 26px; padding: 18px 0 4px; }\n.dbw-about-heading { display: flex; align-items: center; gap: 6px; margin-bottom: 11px !important; color: var(--dbw-text); font-size: 12.5px; font-weight: 620; line-height: 1.4; }\n.dbw-about-heading svg { color: var(--dbw-text-2); }\n.dbw-feature-list { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 12px; }\n.dbw-feature-list li { display: flex; align-items: flex-start; gap: 9px; }\n.dbw-feature-check {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  margin-top: 1px;\n  border-radius: 6px;\n  background: color-mix(in srgb, var(--dbw-ok) 12%, transparent);\n  color: var(--dbw-ok);\n}\n.dbw-feature-list strong { display: block; font-size: 12.5px; font-weight: 580; line-height: 1.45; }\n.dbw-feature-list p { margin-top: 2px !important; color: var(--dbw-text-2); font-size: 12px; line-height: 1.6; }\n.dbw-privacy-list { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 9px; }\n.dbw-privacy-list li { position: relative; padding-left: 13px; color: var(--dbw-text-2); font-size: 12px; line-height: 1.62; }\n.dbw-privacy-list li::before { content: ""; position: absolute; left: 1px; top: 7px; width: 4px; height: 4px; border-radius: 50%; background: var(--dbw-accent); opacity: 0.75; }\n.dbw-about-tips { margin-top: 16px; padding-top: 15px; border-top: 1px solid var(--dbw-border); }\n.dbw-about-tips ul { padding-left: 17px !important; display: flex; flex-direction: column; gap: 5px; color: var(--dbw-text-2); font-size: 12px; line-height: 1.62; }\n.dbw-about-tips li::marker { color: var(--dbw-text-3); }\n.dbw-about-project { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 16px -22px 0; padding: 12px 22px; border-top: 1px solid var(--dbw-border); background: color-mix(in srgb, var(--dbw-base) 45%, var(--dbw-surface)); }\n.dbw-about-project > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.dbw-about-project strong { font-size: 12px; font-weight: 580; }\n.dbw-about-project span { color: var(--dbw-text-3); font-size: 11px; line-height: 1.45; overflow-wrap: anywhere; }\n.dbw-version-line { text-align: center; color: var(--dbw-text-3); font-size: 11px; line-height: 1.55; margin-top: 10px !important; }\n.dbw-version-line code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px; padding: 1px 4px; border-radius: 4px; background: var(--dbw-surface-2); }\n\n.dbw-summary { display: flex; align-items: center; gap: 8px; padding: 2px 0; color: var(--dbw-text-2); font-size: 12.5px; line-height: 1.55; }\n.dbw-summary .dbw-brand-mark { border-radius: 6px; }\n.dbw-spin { animation: dbw-spin 900ms linear infinite; }\n\n/* Local ACP / Doubao CLI */\n.dbw-acp-card { padding: 15px 18px; }\n.dbw-acp-head { display: flex; align-items: flex-start; gap: 11px; }\n.dbw-acp-icon {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 10px;\n  background: var(--dbw-surface-2);\n  color: var(--dbw-text-2);\n}\n.dbw-acp-card[data-state="ready"] .dbw-acp-icon {\n  border-color: color-mix(in srgb, var(--dbw-accent) 24%, var(--dbw-border));\n  background: var(--dbw-accent-soft);\n  color: var(--dbw-accent);\n}\n.dbw-acp-title { flex: 1; min-width: 0; }\n.dbw-acp-title-row { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 8px; }\n.dbw-acp-title-row h3 { font-size: 13.5px; font-weight: 600; line-height: 1.45; }\n.dbw-acp-title p { margin-top: 3px !important; color: var(--dbw-text-2); font-size: 12px; line-height: 1.6; }\n.dbw-acp-head > .dbw-btn { flex: none; }\n.dbw-acp-commands {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 8px;\n  margin-top: 10px;\n  padding: 8px 10px;\n  border: 1px solid var(--dbw-border);\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--dbw-base) 45%, var(--dbw-surface));\n  color: var(--dbw-text-2);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.dbw-acp-commands code {\n  padding: 2px 6px;\n  border-radius: 5px;\n  background: var(--dbw-surface-2);\n  color: var(--dbw-text);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 11px;\n  white-space: nowrap;\n}\n.dbw-acp-error { margin-top: 8px !important; color: var(--dbw-err); font-size: 11.5px; line-height: 1.55; overflow-wrap: anywhere; }\n.dbw-acp-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 5px;\n  margin-top: 10px !important;\n  color: var(--dbw-text-2);\n  opacity: 0.82;\n  font-size: 11px;\n  line-height: 1.55;\n  overflow-wrap: anywhere;\n}\n.dbw-acp-note svg { flex: none; margin-top: 2px; }\n.dbw-tabs { flex-wrap: wrap; row-gap: 0; }\n.dbw-tab { white-space: nowrap; }\n.dbw-card.dbw-cli-layout { display:flex; flex-wrap:wrap; align-items:center; gap:18px 28px; }\n.dbw-cli-main { flex:1 1 310px; min-width:0; }\n.dbw-cli-main .dbw-hero-actions:empty { display:none; }\n.dbw-cli-layout > .dbw-btn { margin-inline-start:auto; }\n.dbw-cli-qr { display:grid; justify-items:center; gap:9px; padding:6px 14px; max-width:100%; margin-inline:auto; font-size:13px; text-align:center; }\n.dbw-qr-frame { display:grid; place-items:center; width:min(196px, 100%); aspect-ratio:1; padding:10px; background:white; border-radius:10px; color:#222; box-sizing:border-box; }\n.dbw-cli-qr img { width:100%; height:auto; image-rendering:pixelated; }\n.dbw-web > summary { cursor: pointer; font-size: 14px; font-weight: 600; padding: 8px 2px 14px; }\n.dbw-web > summary span { margin-left: 8px; font-size: 12px; color: var(--dbw-text-2); font-weight: 400; }\n.dbw-permission, .dbw-path, .dbw-event { overflow-wrap: anywhere; }\n.dbw-permission article { border-top: 1px solid var(--dbw-border); padding-top: 12px; margin-top: 12px; }\n.dbw-permission pre { font: 12px/1.6 monospace; padding: 10px; white-space: pre-wrap; background: var(--dbw-surface-2); border-radius: 7px; max-height: 28vh; overflow: auto; user-select: text; }\n.dbw-permission small, .dbw-event small, .dbw-event time { color: var(--dbw-text-2); font-size: 12px; }\n.dbw-root.dbw-permission-float { position: fixed; right: 16px; bottom: 16px; width: min(430px, calc(100vw - 32px)); padding: 0; max-height: 85vh; overflow: auto; pointer-events: auto; z-index: 50; }\n.dbw-permission-float .dbw-permission { margin: 0; border-color: var(--dbw-border-2); }\n.dbw-mode { display: flex; gap: 10px; align-items: flex-start; margin-top: 14px; cursor: pointer; }\n.dbw-mode input { margin: 5px 0 0; accent-color: var(--dbw-accent); }\n.dbw-mode .dbw-card-sub { display: block; }\n.dbw-events { max-height: 48vh; overflow: auto; }\n.dbw-event { display: flex; align-items: baseline; gap: 14px; padding: 9px 0; border-bottom: 1px solid var(--dbw-border); font-size: 13px; }\n.dbw-event time { flex: none; font-variant-numeric: tabular-nums; }\n.dbw-event p { white-space: pre-wrap; color: var(--dbw-text-2); }\n\n@keyframes dbw-spin { to { transform: rotate(360deg); } }\n@keyframes dbw-shimmer { 0% { background-position: 120% 0; } 100% { background-position: -120% 0; } }\n@keyframes dbw-scan { 0%, 8% { transform: translateY(0); opacity: 0; } 16% { opacity: 0.9; } 52% { opacity: 0.9; } 60%, 100% { transform: translateY(120px); opacity: 0; } }\n@keyframes dbw-ripple { 0% { width: 68px; height: 68px; opacity: 0.62; } 100% { width: 150px; height: 150px; opacity: 0; } }\n@keyframes dbw-pulse-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.82); } }\n\n@media (max-width: 720px) {\n  .dbw-root { padding-bottom: 24px; }\n  .dbw-header { gap: 10px; padding-bottom: 14px; }\n  .dbw-brand-text h2 { font-size: 19px; }\n  .dbw-hero { grid-template-columns: 1fr; gap: 16px; padding: 20px 18px; }\n  .dbw-qr-wrap { width: 192px; height: 192px; }\n  .dbw-qr-box { width: 164px; height: 164px; }\n  .dbw-hero-art { padding-top: 2px; }\n  .dbw-hero-copy h3 { font-size: 19px; }\n  .dbw-hero-desc { max-width: none; }\n  .dbw-hero-trust { margin-top: 13px; padding-top: 11px; }\n  .dbw-steps { grid-template-columns: 1fr; gap: 12px; padding: 0 2px 2px !important; }\n  .dbw-other { align-items: flex-start; flex-direction: column; gap: 10px; }\n  .dbw-other-actions { justify-content: flex-start; }\n  .dbw-waiting { flex-direction: column; align-items: flex-start; gap: 12px; padding: 21px 18px 22px; }\n  .dbw-waiting-visual { width: 100px; height: 100px; align-self: center; }\n  .dbw-waiting-copy h3 { font-size: 18px; }\n  .dbw-account-card { align-items: flex-start; flex-direction: column; gap: 11px; }\n  .dbw-account-actions { width: 100%; }\n  .dbw-confirm { justify-content: flex-start; }\n  .dbw-quick-models { grid-template-columns: 1fr; }\n  .dbw-card { padding: 15px 15px; }\n  .dbw-card-head { flex-wrap: wrap; gap: 8px 12px; }\n  .dbw-card-head--models { flex-direction: column; align-items: stretch; }\n  .dbw-model-list { margin: 0 -15px; }\n  .dbw-model-row { padding: 11px 15px; gap: 12px; }\n  .dbw-model-toggle { gap: 6px; }\n  .dbw-toggle-label { display: none; }\n  .dbw-models-footer { margin: 0 -15px; padding: 10px 15px; }\n  .dbw-limits-editor { padding: 13px 15px 15px; }\n  .dbw-limits-grid { grid-template-columns: 1fr; }\n  .dbw-reset-link { margin-left: 0; }\n  .dbw-models-locked { padding: 26px 18px 22px; align-items: stretch; text-align: left; }\n  .dbw-models-locked-art { align-self: flex-start; }\n  .dbw-models-locked .dbw-hero-actions { justify-content: flex-start; }\n  .dbw-models-locked > p.dbw-models-locked-note { align-self: flex-start; }\n  .dbw-acp-head { flex-wrap: wrap; }\n  .dbw-acp-head > .dbw-btn { margin-left: 45px; }\n  .dbw-about-card { padding: 18px 16px 14px; }\n  .dbw-about-grid { grid-template-columns: 1fr; gap: 20px; }\n  .dbw-about-project { margin: 14px -16px 0; padding: 11px 16px; }\n  .dbw-hero--loading { grid-template-columns: 1fr; }\n  .dbw-skeleton--qr { margin: 0 auto 4px; }\n  .dbw-quota-row-head { align-items: flex-start; flex-direction: column; gap: 2px; }\n  .dbw-quota-display { text-align: left; }\n  .dbw-quota-row--checkin { align-items: flex-start; }\n  .dbw-quota-row--checkin .dbw-quota-row-head { flex-direction: row; align-items: baseline; }\n  .dbw-quota-row--checkin .dbw-checkin-pill { flex: none; max-width: 60%; text-align: right; }\n  .dbw-fatal { align-items: flex-start; flex-wrap: wrap; }\n  .dbw-fatal > div { flex-basis: calc(100% - 42px); }\n}\n\n@media (max-width: 430px) {\n  .dbw-header { flex-direction: column; align-items: flex-start; gap: 9px; }\n  .dbw-header--embedded { flex-direction: row; align-items: center; }\n  .dbw-brand { gap: 10px; }\n  .dbw-logo { width: 42px; height: 42px; border-radius: 12px; }\n  .dbw-logo .dbw-brand-mark { width: 31px; height: 31px; }\n  .dbw-tabs { gap: 20px; }\n  .dbw-card-actions { flex-wrap: wrap; }\n  .dbw-models-summary { font-size: 11px; }\n  .dbw-model-row { align-items: flex-start; }\n  .dbw-model-meta { gap: 4px 7px; }\n  .dbw-other-actions { width: 100%; }\n  .dbw-other-actions .dbw-btn { flex: 1 1 auto; }\n  .dbw-waiting-actions { align-items: flex-start; flex-direction: column; gap: 8px; }\n  .dbw-about-project { align-items: flex-start; flex-direction: column; gap: 8px; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dbw-root *, .dbw-root *::before, .dbw-root *::after {\n    animation-duration: 0.001ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.001ms !important;\n  }\n  .dbw-qr-scanline { display: none; }\n}\n\n/* Read-only main-chat timeline for tools executed inside the official CLI. */\n.dbw-cli-trace {\n  --dbw-cli-accent: var(--dsw-alias-state-business-primary, #4176e6);\n  --dbw-cli-text: var(--dsw-alias-label-primary, #1b1c1e);\n  --dbw-cli-text-2: var(--dsw-alias-label-secondary, #5f636b);\n  --dbw-cli-text-3: var(--dsw-alias-state-idle-primary, #8a8f98);\n  --dbw-cli-border: var(--dsw-alias-border-l1, rgba(120, 125, 140, 0.24));\n  --dbw-cli-ok: var(--dsw-alias-state-success-primary, #17935a);\n  --dbw-cli-err: var(--dsw-alias-state-error-primary, #d83a35);\n  --dbw-cli-mono: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n  margin: 10px 0 4px;\n  border: 1px solid var(--dbw-cli-border);\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--dbw-cli-accent) 4%, transparent);\n  color: var(--dbw-cli-text);\n  font-size: 12.5px;\n  line-height: 1.55;\n  overflow: hidden;\n  text-align: left;\n}\n.dbw-cli-trace *, .dbw-cli-trace *::before, .dbw-cli-trace *::after { box-sizing: border-box; }\n.dbw-cli-trace[data-status="failed"] { border-color: color-mix(in srgb, var(--dbw-cli-err) 45%, var(--dbw-cli-border)); }\n.dbw-cli-trace-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px 8px;\n  width: 100%;\n  margin: 0;\n  padding: 8px 11px;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.dbw-cli-trace-head:hover { background: color-mix(in srgb, var(--dbw-cli-accent) 7%, transparent); }\n.dbw-cli-trace-head:focus-visible { outline: 2px solid var(--dbw-cli-accent); outline-offset: -2px; }\n.dbw-cli-trace-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--dbw-cli-accent); }\n.dbw-cli-trace[data-status="completed"] .dbw-cli-trace-dot { background: var(--dbw-cli-ok); }\n.dbw-cli-trace[data-status="failed"] .dbw-cli-trace-dot { background: var(--dbw-cli-err); }\n.dbw-cli-trace[data-status="cancelled"] .dbw-cli-trace-dot { background: var(--dbw-cli-text-3); }\n.dbw-cli-trace[data-status="running"] .dbw-cli-trace-dot { animation: dbw-cli-trace-pulse 1.25s ease-in-out infinite; }\n.dbw-cli-trace-title { font-size: 12.5px; font-weight: 650; letter-spacing: 0.01em; }\n.dbw-cli-trace-chip {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 7px;\n  border: 1px solid color-mix(in srgb, var(--dbw-cli-accent) 24%, transparent);\n  border-radius: 999px;\n  color: var(--dbw-cli-accent);\n  font-size: 10.5px;\n  font-weight: 550;\n  white-space: nowrap;\n}\n.dbw-cli-trace-model { min-width: 0; max-width: 230px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dbw-cli-text-3); font-size: 11px; }\n.dbw-cli-trace-meta { margin-left: auto; color: var(--dbw-cli-text-2); font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.dbw-cli-trace-chevron { color: var(--dbw-cli-text-3); font-size: 11px; white-space: nowrap; }\n.dbw-cli-trace-body { padding: 0 11px 9px 27px; border-top: 1px solid color-mix(in srgb, var(--dbw-cli-border) 60%, transparent); }\n.dbw-cli-trace-list { list-style: none; margin: 0; padding: 7px 0 0; display: flex; flex-direction: column; gap: 6px; }\n.dbw-cli-trace-tool { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }\n.dbw-cli-trace-tool-mark {\n  display: inline-flex; align-items: center; justify-content: center;\n  width: 16px; height: 18px; flex: none; color: var(--dbw-cli-ok); font-size: 11px; font-weight: 700;\n}\n.dbw-cli-trace-tool[data-status="failed"] .dbw-cli-trace-tool-mark { color: var(--dbw-cli-err); }\n.dbw-cli-trace-tool[data-status="pending"] .dbw-cli-trace-tool-mark { color: var(--dbw-cli-text-3); }\n.dbw-cli-trace-tool-main { min-width: 0; flex: 1 1 auto; }\n.dbw-cli-trace-tool-line { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 8px; }\n.dbw-cli-trace-tool-name { min-width: 0; color: var(--dbw-cli-text); font-weight: 550; overflow-wrap: anywhere; }\n.dbw-cli-trace-tool-state { color: var(--dbw-cli-text-3); font-size: 10.5px; white-space: nowrap; }\n.dbw-cli-trace-summary {\n  display: block; width: fit-content; max-width: 100%; margin-top: 3px; padding: 2px 6px;\n  border-radius: 5px; background: color-mix(in srgb, var(--dbw-cli-text) 5%, transparent);\n  color: var(--dbw-cli-text-2); font-family: var(--dbw-cli-mono); font-size: 11px; line-height: 1.5;\n  white-space: pre-wrap; overflow-wrap: anywhere;\n}\n.dbw-cli-trace-spinner {\n  display: inline-block; width: 10px; height: 10px; border: 1.5px solid color-mix(in srgb, var(--dbw-cli-accent) 28%, transparent);\n  border-top-color: var(--dbw-cli-accent); border-radius: 50%; animation: dbw-cli-trace-spin 0.9s linear infinite;\n}\n.dbw-cli-trace-waiting { display: flex; align-items: center; gap: 7px; padding-top: 8px; color: var(--dbw-cli-text-2); }\n.dbw-cli-trace-foot { margin: 8px 0 0; color: var(--dbw-cli-text-3); font-size: 10.5px; line-height: 1.55; }\n@keyframes dbw-cli-trace-spin { to { transform: rotate(360deg); } }\n@keyframes dbw-cli-trace-pulse { 0%, 100% { opacity: 0.45; transform: scale(0.86); } 50% { opacity: 1; transform: scale(1); } }\n@media (prefers-reduced-motion: reduce) {\n  .dbw-cli-trace-spinner, .dbw-cli-trace[data-status="running"] .dbw-cli-trace-dot { animation: none; }\n}\n\n/* Full trace v2: chronological phases, returned thoughts and expandable tool data. */\n.dbw-cli-trace-phases { display: flex; flex-direction: column; gap: 11px; padding-top: 10px; }\n.dbw-cli-trace-phase { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }\n.dbw-cli-trace-phase > .dbw-cli-trace-tool { flex: 1 1 auto; }\n.dbw-cli-trace-phase-mark {\n  display: inline-flex; align-items: center; justify-content: center; flex: none;\n  width: 16px; height: 19px; color: var(--dbw-cli-text-3); font-size: 11px; line-height: 1;\n}\n.dbw-cli-trace-thought > .dbw-cli-trace-phase-mark { color: var(--dbw-cli-accent); }\n.dbw-cli-trace-gap > .dbw-cli-trace-phase-mark { letter-spacing: 1px; }\n.dbw-cli-trace-answer > .dbw-cli-trace-phase-mark { color: var(--dbw-cli-ok); }\n.dbw-cli-trace-phase-main { min-width: 0; flex: 1 1 auto; }\n.dbw-cli-trace-hint { margin-top: 2px; color: var(--dbw-cli-text-3); font-size: 11px; line-height: 1.55; }\n.dbw-cli-trace-thought-text {\n  max-height: 340px; overflow: auto; margin: 5px 0 0; padding: 8px 10px;\n  border-left: 2px solid color-mix(in srgb, var(--dbw-cli-accent) 55%, transparent);\n  border-radius: 0 7px 7px 0; background: color-mix(in srgb, var(--dbw-cli-accent) 6%, transparent);\n  color: var(--dbw-cli-text); font-family: inherit; font-size: 12.5px; line-height: 1.68;\n  white-space: pre-wrap; overflow-wrap: anywhere;\n}\n.dbw-cli-trace .dbw-cli-trace-tool { display: block; padding: 0; }\n.dbw-cli-trace-tool-summary { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }\n.dbw-cli-trace-tool-summary > .dbw-cli-trace-tool-main { flex: 1 1 auto; min-width: 0; }\n.dbw-cli-trace-detail-toggle {\n  flex: none; margin: 0; padding: 1px 5px; border: 0; border-radius: 4px; background: transparent;\n  color: var(--dbw-cli-accent); font: inherit; font-size: 10.5px; line-height: 1.5; cursor: pointer; white-space: nowrap;\n}\n.dbw-cli-trace-detail-toggle:hover { background: color-mix(in srgb, var(--dbw-cli-accent) 9%, transparent); }\n.dbw-cli-trace-detail-toggle:focus-visible { outline: 2px solid var(--dbw-cli-accent); outline-offset: 1px; }\n.dbw-cli-trace-detail {\n  display: flex; flex-direction: column; gap: 8px; margin: 7px 0 0 24px; padding: 1px 0 0;\n  border-left: 1px solid color-mix(in srgb, var(--dbw-cli-border) 75%, transparent); padding-left: 9px;\n}\n.dbw-cli-trace-data-label { color: var(--dbw-cli-text-2); font-size: 10.5px; font-weight: 600; letter-spacing: 0.01em; }\n.dbw-cli-trace-pre {\n  margin: 4px 0 0; padding: 7px 9px; max-height: 320px; overflow: auto;\n  border: 1px solid color-mix(in srgb, var(--dbw-cli-border) 65%, transparent);\n  border-radius: 6px; background: color-mix(in srgb, var(--dbw-cli-text) 4%, transparent);\n  color: var(--dbw-cli-text-2); font-family: var(--dbw-cli-mono); font-size: 11px; line-height: 1.55;\n  white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2;\n}\n.dbw-cli-trace-history { display: flex; flex-direction: column; gap: 4px; }\n.dbw-cli-trace-history-row { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 8px; min-width: 0; color: var(--dbw-cli-text-2); font-size: 11px; }\n.dbw-cli-trace-history-time { color: var(--dbw-cli-text-3); font-family: var(--dbw-cli-mono); font-size: 10px; min-width: 52px; }\n.dbw-cli-trace-history-title { min-width: 0; color: var(--dbw-cli-text); overflow-wrap: anywhere; }\n.dbw-cli-trace-history-state { color: var(--dbw-cli-text-3); font-size: 10.5px; }\n.dbw-cli-trace-plan { list-style: none; display: flex; flex-direction: column; gap: 3px; margin: 4px 0 0; padding: 0; }\n.dbw-cli-trace-plan li { display: flex; align-items: baseline; gap: 7px; color: var(--dbw-cli-text-2); font-size: 11.5px; }\n.dbw-cli-trace-plan-status { flex: none; color: var(--dbw-cli-text-3); font-size: 10.5px; }\n.dbw-cli-trace-local-name {\n  display: inline-block; margin-top: 3px; padding: 0 5px; border-radius: 4px;\n  color: var(--dbw-cli-accent); background: color-mix(in srgb, var(--dbw-cli-accent) 8%, transparent);\n  font-family: var(--dbw-cli-mono); font-size: 10px; line-height: 1.6; overflow-wrap: anywhere;\n}\n';

// src/cli-trace-state.mjs
var CLI_TRACE_RECORD = "plugin:dsh-doubao-work/cli-activity";
var CLI_TRACE_NODE_KIND = "doubao-cli-activity";
var CLI_TRACE_MAX_TOOLS = 64;
var CLI_TRACE_MAX_THOUGHTS = 512;
var CLI_TRACE_MAX_PLANS = 64;
var CLI_TOOL_KINDS = Object.freeze(["read", "search", "execute", "edit", "delete", "move", "fetch", "other"]);
var CLI_TOOL_STATUSES = Object.freeze(["pending", "in_progress", "completed", "failed"]);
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
    if (incoming.status === "completed" || incoming.status === "failed") {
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
var TAB_KEYS = ["overview", "models", "tools", "diagnostics"];
var TAB_LABELS = { overview: "\u5F00\u59CB", models: "\u6A21\u578B", tools: "\u5DE5\u5177\u4E0E\u6743\u9650", diagnostics: "\u8BCA\u65AD" };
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
  return /* @__PURE__ */ import_react.default.createElement("svg", { width: size, height: size, viewBox: "0 0 64 64", role: "img", "aria-label": "\u8C46\u5305\u5DE5\u4F5C", className: "dbw-brand-mark" }, /* @__PURE__ */ import_react.default.createElement("rect", { width: "64", height: "64", rx: "15", fill: "#2f6bff" }), /* @__PURE__ */ import_react.default.createElement("rect", { x: "0.75", y: "0.75", width: "62.5", height: "62.5", rx: "14.25", fill: "none", stroke: "#fff", strokeOpacity: "0.2", strokeWidth: "1.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M18 18.5h26c3.9 0 7 3.1 7 7v14c0 3.9-3.1 7-7 7H30l-11 8V46.1c-2.9-.8-5-3.5-5-6.6V25.5c0-3.9 1.9-7 4-7Z", fill: "#fff", fillOpacity: "0.96" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "25", cy: "31", r: "2.7", fill: "#2f6bff" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "38", cy: "31", r: "2.7", fill: "#2f6bff" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M27 38.5c2.2 2.3 10 2.3 12.2 0", fill: "none", stroke: "#2f6bff", strokeWidth: "2.3", strokeLinecap: "round" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M48.5 10.2c.7 3.5 2 4.8 5.5 5.5-3.5.7-4.8 2-5.5 5.5-.7-3.5-2-4.8-5.5-5.5 3.5-.7 4.8-2 5.5-5.5Z", fill: "#dce8ff" }));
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
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-acp-card dbw-cli-layout", "data-state": loggedIn ? "ready" : "idle" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(TerminalIcon, { size: 18 })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-title-row" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u5B98\u65B9\u8C46\u5305 CLI", cli?.version ? ` \xB7 ${cli.version}` : ""), /* @__PURE__ */ import_react.default.createElement("span", { role: "status", className: `dbw-badge dbw-badge--${loggedIn ? "success" : "muted"}` }, badge)), /* @__PURE__ */ import_react.default.createElement("p", null, loggedIn ? "\u9009\u62E9\u5E26\u6709\u300C\u672C\u673A CLI\u300D\u6807\u8BB0\u7684\u6A21\u578B\u5373\u53EF\u4F7F\u7528\u3002CLI \u4E0E\u7F51\u9875\u7248\u72EC\u7ACB\u767B\u5F55\uFF0C\u4E0D\u81EA\u52A8\u5207\u6362\u3002" : "\u7528\u8C46\u5305 App \u626B\u7801\u5E76\u786E\u8BA4\uFF0C\u767B\u5F55\u540E\u81EA\u52A8\u540C\u6B65\u6A21\u578B\uFF0C\u65E0\u9700\u6253\u5F00\u7EC8\u7AEF\u3002")), loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: openModels }, count, " \u4E2A CLI \u6A21\u578B ", /* @__PURE__ */ import_react.default.createElement(ArrowRightIcon, null)) : null), cli && !cli.installed ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-acp-commands" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5728\u7EC8\u7AEF\u5B89\u88C5\u540E\u91CD\u65B0\u68C0\u6D4B\uFF1A"), /* @__PURE__ */ import_react.default.createElement("code", null, "npm i -g @bytedance/doubao-cli")) : null, error || cli?.error ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-error", role: "alert" }, error || cli.error) : null, scanning ? null : loggedIn && confirm ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions", role: "group", "aria-label": "\u786E\u8BA4\u9000\u51FA CLI" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u9000\u51FA\u4F1A\u505C\u6B62\u5F53\u524D CLI \u8D26\u53F7\u7684\u4EFB\u52A1\uFF0C\u4E0D\u5F71\u54CD\u7F51\u9875\u7248\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => setConfirm(false) }, "\u53D6\u6D88"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: !!busy, onClick: () => {
    setConfirm(false);
    run("logout");
  } }, "\u786E\u8BA4\u9000\u51FA CLI")) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions" }, loggedIn || cli?.installed === false ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: !!busy, onClick: () => run("refresh") }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { className: busy === "refresh" ? "dbw-spin" : void 0 }), cli?.installed ? "\u9A8C\u8BC1\u767B\u5F55" : "\u91CD\u65B0\u68C0\u6D4B") : null, loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", disabled: !!busy, onClick: () => setConfirm(true) }, "\u9000\u51FA CLI") : null), loggedIn && /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-note" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), "\u5B98\u65B9 CLI \u5171\u7528\u4E00\u4E2A\u767B\u5F55\u8D26\u53F7\u3002DSH \u5B8C\u6574\u7CFB\u7EDF\u63D0\u793A\u4F1A\u8986\u76D6 CLI \u9ED8\u8BA4\u63D0\u793A\uFF1B\u9ED8\u8BA4\u5141\u8BB8 CLI \u539F\u751F\u53EA\u8BFB\u641C\u7D22\uFF0C\u9700\u8981\u5BA1\u6279\u7684\u539F\u751F\u64CD\u4F5C\u4ECD\u62D2\u7EDD\uFF0CDSH \u5DE5\u5177\u7ECF\u53CD\u5411 MCP \u6865\u6267\u884C\u3002")), scanning ? /* @__PURE__ */ import_react.default.createElement("aside", { className: "dbw-cli-qr", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-qr-frame" }, qr ? /* @__PURE__ */ import_react.default.createElement("img", { src: qr, alt: "\u5B98\u65B9\u8C46\u5305 CLI \u767B\u5F55\u4E8C\u7EF4\u7801", draggable: false }) : /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 24 })), /* @__PURE__ */ import_react.default.createElement("strong", null, verifying ? "\u6B63\u5728\u786E\u8BA4\u767B\u5F55\u2026" : qr ? "\u8BF7\u7528\u8C46\u5305 App \u626B\u7801\u786E\u8BA4" : "\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u4E8C\u7EF4\u7801\u2026"), !verifying && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", disabled: !!busy, onClick: () => run("cancel") }, "\u53D6\u6D88\u767B\u5F55")) : error ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn", onClick: () => run(), disabled: !!busy }, "\u91CD\u65B0\u8FDE\u63A5") : cli?.installed && !loggedIn ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", disabled: !!busy, onClick: () => run("login") }, /* @__PURE__ */ import_react.default.createElement(QrIcon, null), "\u626B\u7801\u767B\u5F55 CLI") : null);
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
function UsageCard({ cli, refresh, busy, linked }) {
  const rows = [...cli?.usage || [], ...cli?.webUsage || []];
  const total = (key) => rows.reduce((sum, row) => sum + row[key], 0).toLocaleString("zh-CN");
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u4ECA\u65E5\u7528\u91CF"), /* @__PURE__ */ import_react.default.createElement("button", { className: "dbw-btn dbw-btn--small", type: "button", onClick: refresh, disabled: busy }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, null), " \u5237\u65B0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-stats" }, [["requests", "\u6A21\u578B\u8BF7\u6C42"], ["input", "\u8F93\u5165 tokens"], ["output", "\u8F93\u51FA tokens"]].map(([key, label]) => /* @__PURE__ */ import_react.default.createElement("div", { key }, /* @__PURE__ */ import_react.default.createElement("span", null, label), /* @__PURE__ */ import_react.default.createElement("strong", null, total(key))))), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u672C\u6B21\u542F\u52A8\u4EE5\u6765\u5F53\u524D\u8D26\u53F7\u7684\u672C\u5730\u7EDF\u8BA1\uFF0C\u542B\u4F30\u7B97\u3002", linked ? "\u4E24\u4E2A\u901A\u9053\u5DF2\u786E\u8BA4\u540C\u4E00\u8D26\u53F7\uFF0C\u8BA2\u9605\u989D\u5EA6\u89C1\u4E0A\u65B9\u3002" : "CLI \u672A\u63D0\u4F9B\u4F59\u989D\uFF1B\u7F51\u9875\u989D\u5EA6\u53EA\u5BF9\u5E94\u6240\u9009\u7F51\u9875\u8D26\u53F7\u3002"), rows.length > 0 && /* @__PURE__ */ import_react.default.createElement("details", { className: "dbw-usage" }, /* @__PURE__ */ import_react.default.createElement("summary", null, "\u6309\u6A21\u578B\u67E5\u770B"), rows.map((row) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-saved", key: row.model }, /* @__PURE__ */ import_react.default.createElement("span", null, row.model), /* @__PURE__ */ import_react.default.createElement("span", null, row.requests, " \u6B21 \xB7 ", row.estimated ? "\u7EA6 " : "", (row.input + row.output).toLocaleString(), " tokens")))));
}
function AccountCard({ account, accounts, busy, confirmLogout, setConfirmLogout, onLogin, onLogout, onManage, onAccess }) {
  const [remove, setRemove] = (0, import_react.useState)(null);
  const initial = String(account.name || "\u8C46").trim().slice(0, 1).toUpperCase();
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-accounts" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-avatar", "aria-hidden": "true" }, initial), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-text" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-name-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-account-name" }, account.name), /* @__PURE__ */ import_react.default.createElement("span", { className: `dbw-badge dbw-badge--${account.enabled === false ? "muted" : "success"}` }, account.enabled === false ? "\u5F53\u524D \xB7 \u5DF2\u505C\u7528" : "\u5F53\u524D\u8D26\u53F7")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-meta" }, "UID ", account.maskedUid, " \xB7 \u767B\u5F55\u4E8E ", fmtSaved(account.savedAt)))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-actions" }, /* @__PURE__ */ import_react.default.createElement(Switch, { checked: account.enabled !== false, label: `\u542F\u7528 ${account.name}`, disabled: busy.account || busy.logout || busy.login, onChange: (enabled) => onAccess("account", enabled, account.uid) }), confirmLogout ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-confirm", role: "group", "aria-label": "\u786E\u8BA4\u9000\u51FA\u767B\u5F55" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u9000\u51FA\u540E\u9700\u91CD\u65B0\u626B\u7801\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", onClick: onLogout, disabled: busy.logout }, busy.logout ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 13 }) : null, busy.logout ? "\u9000\u51FA\u4E2D\u2026" : "\u786E\u8BA4\u9000\u51FA"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: () => setConfirmLogout(false), disabled: busy.logout }, "\u53D6\u6D88")) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onLogin, disabled: busy.login }, busy.login ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 13 }) : /* @__PURE__ */ import_react.default.createElement(QrIcon, { size: 14 }), busy.login ? "\u6B63\u5728\u6253\u5F00\u2026" : "\u6DFB\u52A0\u8D26\u53F7"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: () => setConfirmLogout(true), disabled: busy.logout }, "\u9000\u51FA\u767B\u5F55")))), (accounts || []).filter((a) => a.uid !== account.uid).map((a) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-saved", key: a.uid }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, a.name), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-sub" }, "UID ", a.maskedUid)), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-account-actions" }, /* @__PURE__ */ import_react.default.createElement(Switch, { checked: a.enabled !== false, label: `\u542F\u7528 ${a.name}`, disabled: busy.account || busy.logout || busy.login, onChange: (enabled) => onAccess("account", enabled, a.uid) }), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", disabled: busy.account || busy.login || a.enabled === false && remove !== a.uid, onClick: () => remove === a.uid ? setRemove(null) : onManage("switch", a.uid) }, remove === a.uid ? "\u53D6\u6D88" : a.enabled === false ? "\u5DF2\u505C\u7528" : "\u5207\u6362"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--danger", disabled: busy.account || busy.login, onClick: () => remove === a.uid ? onManage("remove", a.uid) : setRemove(a.uid) }, remove === a.uid ? "\u786E\u8BA4\u79FB\u9664" : "\u79FB\u9664")))));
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
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-quota-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, linked ? "\u8BA2\u9605\u989D\u5EA6 \xB7 CLI \u540C\u8D26\u53F7\uFF08\u6765\u81EA\u7F51\u9875\uFF09" : "\u7F51\u9875\u7248\u8BA2\u9605\u989D\u5EA6"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, hasData ? [quota.plan, quota.user ? `\u8D26\u53F7 ${quota.user}` : "", quota.until ? `\u6709\u6548\u81F3 ${fmtDateTime(quota.until)}` : ""].filter(Boolean).join(" \xB7 ") || "\u5B9E\u65F6\u8BFB\u53D6\u81EA\u8C46\u5305\u5DE5\u4F5C" : "\u767B\u5F55\u540E\u53EF\u8BFB\u53D6\u8C46\u5305\u5DE5\u4F5C\u8BA2\u9605\u79EF\u5206\u3001\u6D3B\u52A8\u8D60\u9001\u989D\u5EA6\u4E0E\u7B7E\u5230\u72B6\u6001\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, hasData && quota.fetchedAt ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-updated" }, "\u66F4\u65B0\u4E8E ", fmtClock(quota.fetchedAt)) : null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onRefresh, disabled: loading }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { size: 14, className: loading ? "dbw-spin" : void 0 }), loading ? "\u5237\u65B0\u4E2D\u2026" : "\u5237\u65B0"))), error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error dbw-alert--compact", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, error)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: onRefresh, disabled: loading }, "\u91CD\u8BD5")) : null, loading && !hasData ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-list", "aria-label": "\u6B63\u5728\u8BFB\u53D6\u989D\u5EA6" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--short" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--short" }))) : hasData ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, quota.windows && quota.windows.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quota-list" }, quota.windows.map((item, index) => /* @__PURE__ */ import_react.default.createElement(QuotaRow, { key: `${item.kind || "quota"}-${item.name || index}-${index}`, item }))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u6682\u65F6\u6CA1\u6709\u53EF\u7528\u989D\u5EA6\u4FE1\u606F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u8D26\u53F7\u53EF\u80FD\u8FD8\u6CA1\u6709\u8BA2\u9605\u6216\u6D3B\u52A8\u989D\u5EA6\u3002\u53EF\u4EE5\u7A0D\u540E\u70B9\u51FB\u5237\u65B0\uFF0C\u6216\u5728\u8C46\u5305\u7535\u8111\u7248\u786E\u8BA4\u8D26\u53F7\u72B6\u6001\u3002"))), quota.warning ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, quota.warning) : null) : quota && quota.ok === false ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u989D\u5EA6\u6682\u65F6\u4E0D\u53EF\u7528"), /* @__PURE__ */ import_react.default.createElement("p", null, quota.error || "\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"))) : null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, "\u6BCF\u65E5\u7B7E\u5230\u72B6\u6001\u53EA\u8BFB\u5C55\u793A\uFF1B\u9886\u53D6\u7B7E\u5230\u989D\u5EA6\u8BF7\u5728\u8C46\u5305\u7535\u8111\u7248\u4E2D\u64CD\u4F5C\u3002"));
}
function QuickStartCard({ modelsMeta, models, modelsLoading, onRefreshModels, onOpenModels }) {
  const enabled = (models ?? []).filter((model) => !model.hidden);
  const featured = enabled.slice(0, 3);
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-quick-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u53EF\u7528\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u5728\u5BF9\u8BDD\u7684\u6A21\u578B\u9009\u62E9\u5668\u4E2D\u9009\u62E9\u300C\u8C46\u5305\u5DE5\u4F5C\u300D\u5206\u7EC4\u4E0B\u7684\u6A21\u578B\u5373\u53EF\u4F7F\u7528\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: onRefreshModels, disabled: modelsLoading }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { size: 14, className: modelsLoading ? "dbw-spin" : void 0 }), "\u5237\u65B0"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onOpenModels }, "\u67E5\u770B\u5168\u90E8 ", /* @__PURE__ */ import_react.default.createElement(ArrowRightIcon, { size: 13 })))), modelsLoading && !models ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-list" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--short" }))) : featured.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quick-models" }, featured.map((model) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quick-model", key: model.id }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, model.name), /* @__PURE__ */ import_react.default.createElement("span", null, "\u4E0A\u4E0B\u6587 ", fmtContext(model.contextWindow))), model.rate ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-rate", "data-hot": model.rate === "0.01x" || model.rate === "\u514D\u8D39" ? "true" : void 0 }, model.rate) : null))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty dbw-empty--compact" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, (models ?? []).length === 0 ? modelsMeta?.source === "unavailable" ? "\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5230\u300C\u6A21\u578B\u300D\u6807\u7B7E\u9875\u5237\u65B0\u91CD\u8BD5\u3002" : "\u8D26\u53F7\u6682\u672A\u8FD4\u56DE\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5230\u300C\u6A21\u578B\u300D\u6807\u7B7E\u9875\u5237\u65B0\u3002" : "\u8FD8\u6CA1\u6709\u542F\u7528\u4EFB\u4F55\u6A21\u578B\uFF0C\u8BF7\u5230\u300C\u6A21\u578B\u300D\u6807\u7B7E\u9875\u5F00\u542F\u81F3\u5C11\u4E00\u4E2A\u6A21\u578B\u3002"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-quick-foot" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5DF2\u542F\u7528 ", (models ?? []).filter((m) => !m.hidden).length, " \u4E2A\u6A21\u578B"), sourceLabel(modelsMeta?.source) ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--muted" }, sourceLabel(modelsMeta.source)) : null));
}
function ModelRow({ model, busy, adjusting, onToggle, onAdjust }) {
  const levels = Array.isArray(model.levels) ? model.levels : [];
  const custom = Boolean(model.contextOverridden || model.maxTokensOverridden);
  const acp = model.transport === "acp";
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-row", "data-hidden": model.hidden ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-info" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-name-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-model-name" }, model.name), model.rate ? acp ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--accent" }, "\u672C\u673A CLI") : /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-rate", "data-hot": model.rate === "0.01x" || model.rate === "\u514D\u8D39" ? "true" : void 0 }, model.rate) : null, model.defaultEffort ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-model-default" }, "\u9ED8\u8BA4 ", EFFORT_NAMES[model.defaultEffort] || model.defaultEffort) : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-id" }, model.id, acp && model.acpModelId ? ` \xB7 CLI ID\uFF1A${model.acpModelId}` : ""), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-meta" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-meta-item" }, "\u4E0A\u4E0B\u6587 ", fmtContext(model.contextWindow)), model.maxTokens ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-meta-item" }, acp ? "\u8F93\u51FA\u9884\u7B97" : "\u6700\u5927\u8F93\u51FA", " ", Number(model.maxTokens).toLocaleString("en-US"), " tokens") : null, custom ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--accent" }, "\u5DF2\u81EA\u5B9A\u4E49\u957F\u5EA6") : null, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "dbw-limit-btn",
      onClick: onAdjust,
      "aria-expanded": adjusting,
      "aria-controls": `dbw-limits-${model.id}`
    },
    adjusting ? "\u6536\u8D77" : "\u8C03\u6574\u957F\u5EA6"
  ), levels.length > 0 ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-level-list", "aria-label": "\u652F\u6301\u7684\u63A8\u7406\u6863\u4F4D" }, levels.map((level) => /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip", key: level }, EFFORT_NAMES[level] || level))) : null)), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-toggle" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-toggle-label" }, model.hidden ? "\u5DF2\u7981\u7528" : "\u5DF2\u542F\u7528"), /* @__PURE__ */ import_react.default.createElement(
    Switch,
    {
      checked: !model.hidden,
      disabled: Boolean(busy),
      label: `\u542F\u7528 ${model.name}`,
      onChange: (checked) => onToggle(model, !checked)
    }
  )));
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
  return /* @__PURE__ */ import_react.default.createElement("form", { className: "dbw-limits-editor", id: `dbw-limits-${model.id}`, onSubmit: submit }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-head" }, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u81EA\u5B9A\u4E49 ", model.name, " \u7684\u4E0A\u4E0B\u6587\u4E0E\u8F93\u51FA"), /* @__PURE__ */ import_react.default.createElement("span", null, acp ? "CLI \u4E0D\u63D0\u4F9B\u786C\u4E0A\u9650\u3002\u6700\u5927\u8F93\u51FA\u4F5C\u4E3A DSH \u9ED8\u8BA4\u9884\u7B97\u548C\u672C\u8F6E\u63D0\u793A\uFF0C\u5B9E\u9645\u8F93\u51FA\u53EF\u80FD\u8D85\u51FA\u3002" : "\u53EA\u5F71\u54CD DSH \u7684\u4E0A\u4E0B\u6587\u9884\u7B97\u4E0E\u53D1\u9001\u7ED9\u4E0A\u6E38\u7684 max_tokens\uFF0C\u4E0D\u4F1A\u6539\u53D8\u8C46\u5305\u8D26\u53F7\u672C\u8EAB\u7684\u5B9E\u9645\u80FD\u529B\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-presets", role: "group", "aria-label": `${model.name} \u5FEB\u6377\u8BBE\u7F6E` }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-limit-label" }, "\u4E00\u952E\u4FDD\u5B58\u5230\u5F53\u524D\u6A21\u578B\uFF08\u4E0A\u4E0B\u6587 / \u6700\u5927\u8F93\u51FA\uFF0C1K = 1000 tokens\uFF09"), LIMIT_PRESETS_K.map(([windowK, outputK]) => /* @__PURE__ */ import_react.default.createElement(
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
  ), /* @__PURE__ */ import_react.default.createElement("em", null, "K tokens")), /* @__PURE__ */ import_react.default.createElement("small", null, "\u9ED8\u8BA4 ", fmtContext(model.defaultContextWindow), "\uFF1BDSH \u6309\u6B64\u8BA1\u7B97\u4E0A\u4E0B\u6587\u5360\u7528\u4E0E\u81EA\u52A8\u538B\u7F29\u3002")), /* @__PURE__ */ import_react.default.createElement("label", { className: "dbw-limit-field" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-limit-label" }, "\u6700\u5927\u8F93\u51FA\uFF08", acp ? "CLI \u8F6F\u9884\u7B97" : "max_tokens", "\uFF09"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-input-affix" }, /* @__PURE__ */ import_react.default.createElement(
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
  ), /* @__PURE__ */ import_react.default.createElement("em", null, "tokens")), /* @__PURE__ */ import_react.default.createElement("small", null, "\u7559\u7A7A\u6062\u590D\u9ED8\u8BA4\uFF0C\u53EF\u586B 64 \u81F3 1,000,000 tokens\u3002"))), error ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-inline-error", role: "alert" }, error) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-limits-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "submit", className: "dbw-btn dbw-btn--primary dbw-btn--small", disabled: saving }, saving ? /* @__PURE__ */ import_react.default.createElement(Spinner, { size: 13 }) : /* @__PURE__ */ import_react.default.createElement(CheckIcon, { size: 13 }), saving ? "\u4FDD\u5B58\u4E2D\u2026" : "\u4FDD\u5B58\u8BBE\u7F6E"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small dbw-btn--ghost", onClick: onCancel, disabled: saving }, "\u53D6\u6D88"), /* @__PURE__ */ import_react.default.createElement(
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
function Channels({ status, onAccess, busy }) {
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-channels", "aria-label": "\u6A21\u578B\u63A5\u5165" }, ["cli", "web"].map((channel) => {
    const label = channel === "cli" ? "\u672C\u673A CLI" : "\u7F51\u9875\u7248";
    const active = status?.channels?.[channel] !== false;
    return /* @__PURE__ */ import_react.default.createElement("div", { key: channel }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, label), /* @__PURE__ */ import_react.default.createElement("small", null, !active ? "\u5DF2\u5173\u95ED \xB7 \u4FDD\u7559\u767B\u5F55\u548C\u6A21\u578B\u8BBE\u7F6E" : channel === "web" && status?.account?.enabled === false ? "\u5F53\u524D\u8D26\u53F7\u5DF2\u505C\u7528" : "\u5141\u8BB8\u63A5\u5165")), /* @__PURE__ */ import_react.default.createElement(Switch, { checked: active, disabled: !!busy || !status?.channels, label: `\u542F\u7528${label}\u63A5\u5165`, onChange: (enabled) => onAccess(channel, enabled) }));
  }));
}
function ModelsTab({ status, cli, modelsMeta, models, loading, error, busyModel, onRefresh, onToggle, onSaveLimits, onTab, onBatch }) {
  const [query, setQuery] = (0, import_react.useState)("");
  const [source, setSource] = (0, import_react.useState)("all");
  const [checked, setChecked] = (0, import_react.useState)([]);
  const [editingId, setEditingId] = (0, import_react.useState)(null);
  const list = models ?? [];
  const filtered = (0, import_react.useMemo)(() => {
    const q = query.trim().toLowerCase();
    return list.filter((m) => (source === "all" || (m.transport === "acp" ? "cli" : "web") === source) && `${m.name || ""} ${m.id || ""} ${m.acpModelId || ""}`.toLowerCase().includes(q));
  }, [list, query, source]);
  const chosen = filtered.filter((m) => checked.includes(m.id));
  const targets = chosen.length ? chosen : filtered;
  const batch = async (enabled) => {
    if (await onBatch(targets.map((m) => m.id), enabled)) setChecked([]);
  };
  const enabledCount = list.filter((m) => !m.hidden).length;
  if (status && cli && !loading && !error && !cli.loggedIn && !status.loggedIn && list.length === 0) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-tab-panel" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-models-locked" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-locked-art" }, /* @__PURE__ */ import_react.default.createElement(BrandMark, { size: 42 })), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u767B\u5F55\u540E\u81EA\u52A8\u8BFB\u53D6\u4F60\u7684\u6A21\u578B\u76EE\u5F55"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u63A8\u8350\u4F7F\u7528\u5B98\u65B9\u8C46\u5305 CLI\uFF0C\u4E5F\u53EF\u4EE5\u5355\u72EC\u767B\u5F55\u7F51\u9875\u7248\u3002\u4E24\u4E2A\u901A\u9053\u7684\u6A21\u578B\u6309\u8D26\u53F7\u5206\u522B\u8BFB\u53D6\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", onClick: () => onTab("overview") }, /* @__PURE__ */ import_react.default.createElement(QrIcon, { size: 16 }), " \u524D\u5F80\u767B\u5F55"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-models-locked-hint" }, "\u767B\u5F55\u6210\u529F\u540E\u6A21\u578B\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u548C\u5BF9\u8BDD\u7684\u6A21\u578B\u9009\u62E9\u5668\u4E2D\u3002")), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-models-locked-note" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), " \u6A21\u578B\u76EE\u5F55\u53EA\u6765\u81EA\u5F53\u524D\u8D26\u53F7\u7684\u8C46\u5305\u5DE5\u4F5C\u5B9E\u65F6\u8FD4\u56DE\u4E0E\u672C\u673A CLI\uFF0C\u4E0D\u4F7F\u7528\u5199\u6B7B\u5217\u8868\u3002")));
  }
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-tab-panel" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card dbw-models-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head dbw-card-head--models" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-title-with-meta" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u6A21\u578B\u76EE\u5F55"), sourceLabel(modelsMeta?.source) ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-chip dbw-chip--muted" }, sourceLabel(modelsMeta.source)) : null), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u6309\u8D26\u53F7\u4FDD\u5B58\u542F\u7528\u72B6\u6001\u3002\u7981\u7528\u540E\u4ECE\u9009\u62E9\u5668\u79FB\u9664\uFF0C\u5DF2\u6709\u4F1A\u8BDD\u4E5F\u4E0D\u80FD\u518D\u8C03\u7528\u8BE5\u6A21\u578B\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onRefresh, disabled: loading }, /* @__PURE__ */ import_react.default.createElement(RefreshIcon, { size: 14, className: loading ? "dbw-spin" : void 0 }), loading ? "\u5237\u65B0\u4E2D\u2026" : "\u5237\u65B0"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-toolbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-search" }, /* @__PURE__ */ import_react.default.createElement(SearchIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("input", { type: "search", value: query, onChange: (event) => {
    setQuery(event.target.value);
    setChecked([]);
  }, placeholder: "\u641C\u7D22\u6A21\u578B\u540D\u79F0\u6216 ID", "aria-label": "\u641C\u7D22\u6A21\u578B", autoComplete: "off" }), query ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-search-clear", onClick: () => {
    setQuery("");
    setChecked([]);
  }, "aria-label": "\u6E05\u7A7A\u641C\u7D22" }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, { size: 12 })) : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-summary" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5DF2\u542F\u7528 ", /* @__PURE__ */ import_react.default.createElement("strong", null, enabledCount), " / \u5171 ", list.length, " \u4E2A"), modelsMeta?.updatedAt && !loading ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-updated" }, "\u66F4\u65B0\u4E8E ", fmtClock(modelsMeta.updatedAt)) : null)), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-batch" }, Object.entries({ all: "\u5168\u90E8", cli: "CLI", web: "\u7F51\u9875" }).map(([id, label]) => /* @__PURE__ */ import_react.default.createElement("button", { type: "button", key: id, className: "dbw-btn dbw-btn--small", "aria-pressed": source === id, onClick: () => {
    setSource(id);
    setChecked([]);
  } }, label)), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", checked: !!filtered.length && chosen.length === filtered.length, disabled: !filtered.length || !!busyModel, onChange: (e) => setChecked(e.target.checked ? filtered.map((m) => m.id) : []) }), " \u5168\u9009"), /* @__PURE__ */ import_react.default.createElement("span", null, chosen.length ? "\u5DF2\u9009" : "\u5F53\u524D\u5217\u8868", " ", targets.length, " \u4E2A"), [true, false].map((enabled) => /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", key: String(enabled), disabled: !targets.length || !!busyModel || loading, onClick: () => batch(enabled) }, chosen.length ? "\u6279\u91CF" : "\u5168\u90E8", enabled ? "\u542F\u7528" : "\u7981\u7528"))), error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error dbw-alert--compact", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 15 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, error)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: onRefresh, disabled: loading }, "\u91CD\u8BD5")) : null, loading && list.length === 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-list dbw-skeleton-list--models", "aria-label": "\u6B63\u5728\u8BFB\u53D6\u6A21\u578B\u76EE\u5F55" }, [0, 1, 2, 3].map((i) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-row", key: i }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--line" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--sub" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--switch" })))) : !loading && list.length === 0 && !error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 18 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, modelsMeta?.source === "unavailable" ? "\u5B9E\u65F6\u6A21\u578B\u76EE\u5F55\u6682\u4E0D\u53EF\u7528" : "\u8D26\u53F7\u6682\u672A\u8FD4\u56DE\u53EF\u7528\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("p", null, modelsMeta?.warning || "\u70B9\u51FB\u300C\u5237\u65B0\u300D\u91CD\u65B0\u8BFB\u53D6\u5F53\u524D\u8D26\u53F7\u7684\u6A21\u578B\u76EE\u5F55\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: onRefresh, disabled: loading }, "\u91CD\u65B0\u8BFB\u53D6\u6A21\u578B\u76EE\u5F55"))) : filtered.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-model-list" }, filtered.map((model) => /* @__PURE__ */ import_react.default.createElement(import_react.Fragment, { key: model.id }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-pick" }, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", disabled: !!busyModel, "aria-label": `\u9009\u62E9 ${model.name}`, checked: checked.includes(model.id), onChange: (e) => setChecked(e.target.checked ? [...checked, model.id] : checked.filter((id) => id !== model.id)) }), /* @__PURE__ */ import_react.default.createElement(
    ModelRow,
    {
      model,
      busy: !!busyModel,
      adjusting: editingId === model.id,
      onToggle,
      onAdjust: () => setEditingId((prev) => prev === model.id ? null : model.id)
    }
  )), editingId === model.id ? /* @__PURE__ */ import_react.default.createElement(
    ModelLimitsEditor,
    {
      key: model.id,
      model,
      saving: !!busyModel,
      onCancel: () => setEditingId(null),
      onSave: async (patch) => {
        const ok = await onSaveLimits(model.id, patch);
        if (ok) setEditingId(null);
      }
    }
  ) : null))) : list.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-empty" }, /* @__PURE__ */ import_react.default.createElement(SearchOffIcon, { size: 20 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u6CA1\u6709\u5339\u914D\u300C", query, "\u300D\u7684\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u8BD5\u8BD5\u641C\u7D22\u5B8C\u6574\u6A21\u578B\u540D\u6216\u66F4\u77ED\u7684\u5173\u952E\u8BCD\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: () => setQuery("") }, "\u6E05\u7A7A\u641C\u7D22"))) : null, modelsMeta?.warning && list.length > 0 ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, "\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u63D0\u793A\uFF1A", modelsMeta.warning) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-models-footer" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(SparkIcon, { size: 14 }), " \u76EE\u5F55\u6765\u81EA\u5F53\u524D\u767B\u5F55\u7684 CLI \u4E0E\u7F51\u9875\u8D26\u53F7\u3002"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-link-btn", onClick: () => onTab("overview") }, "\u8FD4\u56DE\u5F00\u59CB"))));
}
function EventList({ events = [] }) {
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u8FD1\u671F\u6A21\u578B\u4E0E\u5DE5\u5177\u6D3B\u52A8"), !events.length ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u6682\u65E0\u4E8B\u4EF6\u3002\u4F7F\u7528 CLI \u6A21\u578B\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u8FD1\u671F\u6D3B\u52A8\u3002") : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-events" }, [...events].sort((a, b) => new Date(b.time) - new Date(a.time)).map((item, index) => /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-event", key: `${item.time}-${index}` }, /* @__PURE__ */ import_react.default.createElement("time", null, fmtDateTime(item.time)), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, item.label || item.kind), item.detail ? /* @__PURE__ */ import_react.default.createElement("p", null, item.detail) : null, item.session ? /* @__PURE__ */ import_react.default.createElement("small", null, "\u4F1A\u8BDD ", item.session) : null)))));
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
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(PermissionRequests, null), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u539F\u751F\u5DE5\u5177\u517C\u5BB9"), [
    ["allow", "\u5141\u8BB8\u539F\u751F\u53EA\u8BFB\u641C\u7D22\uFF08\u9ED8\u8BA4 \xB7 \u63A8\u8350\uFF09", "CLI \u81EA\u5E26\u7684\u53EA\u8BFB\u641C\u7D22/\u6587\u4EF6\u8BFB\u53D6\u53EF\u4EE5\u76F4\u63A5\u6267\u884C\uFF1B\u4E3B\u5BF9\u8BDD\u300C\u8C46\u5305 CLI \u5185\u90E8\u6D3B\u52A8\u300D\u5361\u7247\u4F1A\u5C55\u793A\u901A\u8FC7 ACP \u6216 CLI \u672C\u5730\u8F68\u8FF9\u53EF\u83B7\u5F97\u7684\u771F\u5B9E\u5DE5\u5177\u540D\u3001\u53C2\u6570/\u8F93\u51FA\u3001\u6BCF\u6B21\u72B6\u6001\u53D8\u5316\u4E0E\u9636\u6BB5\u8017\u65F6\u3002\u9700\u8981 CLI \u5BA1\u6279\u7684\u539F\u751F\u5199/\u6267\u884C\u8BF7\u6C42\u4ECD\u88AB\u62D2\u7EDD\uFF1BDSH \u56E2\u961F\u4E0E\u5B50\u4EE3\u7406\u5DE5\u5177\u7EE7\u7EED\u901A\u8FC7\u53CD\u5411 MCP \u5DE5\u5177\u6865\u7531 DSH \u5BA1\u6279\u6267\u884C\u3002"],
    ["block", "\u4EC5 DSH \u5DE5\u5177\u6865\uFF08\u4E25\u683C\uFF09", "\u4EFB\u4F55\u4E0D\u5C5E\u4E8E dsh_tools \u7684 CLI \u539F\u751F\u5DE5\u5177\u6D3B\u52A8\u4E00\u65E6\u4E0A\u62A5\uFF0C\u5C31\u7ACB\u5373\u4E2D\u6B62\u672C\u8F6E\u5E76\u62A5 cli_native_tool_blocked\u3002\u4E25\u683C\u6A21\u5F0F\u53EF\u907F\u514D\u4EFB\u52A1\u7EE7\u7EED\uFF0C\u4F46 CLI \u53EF\u80FD\u5728\u901A\u77E5\u5230\u8FBE\u524D\u5DF2\u505A\u5185\u90E8\u8BFB\u53D6\u3002"]
  ].map(([value, label, hint]) => /* @__PURE__ */ import_react.default.createElement("label", { key: value, className: "dbw-mode" }, /* @__PURE__ */ import_react.default.createElement("input", { type: "radio", checked: policy === value, disabled: !cli || !!busy, onChange: () => run("native-tools", { policy: value }) }), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, label), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-card-sub" }, hint))))), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u53CD\u5411 MCP \u5DE5\u5177\u6865"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "DSH \u7CFB\u7EDF\u63D0\u793A\u901A\u8FC7 ACP ", /* @__PURE__ */ import_react.default.createElement("code", null, "systemPrompt: override"), " \u4F20\u7ED9 CLI\u3002\u6BCF\u4E00\u6B65\u53EA\u5411\u5F53\u524D DSH \u4EE3\u7406\u5F00\u653E\u5B83\u5DF2\u83B7\u51C6\u7684\u5DE5\u5177\uFF0C\u7531 DSH \u6267\u884C\u5668\u5904\u7406\u5BA1\u6279\u3001\u7ED3\u679C\u548C\u53D6\u6D88\uFF1B\u6A21\u578B\u5207\u6362\u3001\u6863\u4F4D\u6216\u7CFB\u7EDF\u63D0\u793A\u53D8\u5316\u65F6\u4F1A\u91CD\u8FDE\u5E76\u7528 ", /* @__PURE__ */ import_react.default.createElement("code", null, "session/load"), " \u4FDD\u7559\u539F\u751F\u4E0A\u4E0B\u6587\u3002"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u8FD9\u662F\u57FA\u4E8E\u5B98\u65B9 CLI \u53EF\u63A7\u63A5\u53E3\u7684\u6DF7\u5408\u517C\u5BB9\u65B9\u6848\uFF0C\u4E0D\u662F\u7EAF\u6A21\u578B\u8865\u5168 API \u6216\u5185\u6838\u7EA7\u6C99\u7BB1\u3002\u539F\u751F\u5199\u5165\u3001\u5220\u9664\u548C\u7EC8\u7AEF\u6267\u884C\u82E5\u8BF7\u6C42\u5BA1\u6279\u4F1A\u88AB\u62D2\u7EDD\uFF1B\u5B98\u65B9\u660E\u786E\u514D\u5BA1\u6279\u7684\u53EA\u8BFB\u641C\u7D22/\u8BFB\u53D6\u4ECD\u7531 CLI \u81EA\u5DF1\u6267\u884C\uFF0C\u4E0D\u4F1A\u51FA\u73B0\u5728 DSH \u5DE5\u5177\u8C03\u7528\u5361\u4E2D\uFF0C\u4F46\u4F1A\u8BB0\u5F55\u5728\u4E0B\u65B9\u6D3B\u52A8\u5217\u8868\u3002"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u672A\u7ED1\u5B9A\u5F53\u524D\u6B65\u9AA4\u3001\u6B65\u9AA4\u5DF2\u53D6\u6D88\u6216\u5DE5\u5177\u4E0D\u5728\u5DE5\u5177\u96C6\u4E2D\u7684\u8BF7\u6C42\u4F1A\u88AB\u62D2\u7EDD\u3002\u81EA\u5B9A\u4E49\u6A21\u578B\u8BF7\u5728\u300C\u6A21\u578B\u300D\u4E2D\u914D\u7F6E\u3002")), /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u56FE\u7247\u4E0E\u4E3B\u5BF9\u8BDD\u65F6\u95F4\u7EBF"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "CLI \u56DE\u7B54\u4E2D\u72EC\u7ACB\u6210\u6BB5\u7684 ", /* @__PURE__ */ import_react.default.createElement("code", null, "[Image](https://\u2026\u56FE\u7247\u5730\u5740)"), " \u4F1A\u89C4\u8303\u4E3A Markdown \u5185\u8054\u56FE\u7247\uFF0C\u76F4\u63A5\u663E\u793A\u5728\u56DE\u7B54\u4E2D\u5E76\u53EF\u70B9\u5F00 DSH \u539F\u751F\u56FE\u7247\u9884\u89C8\uFF1B\u666E\u901A\u94FE\u63A5\u3001\u5DF2\u6709\u56FE\u7247\u548C\u601D\u8003\u5185\u5BB9\u4E0D\u6539\u5199\u3002\u56FE\u7247\u4ECD\u7531\u8FDC\u7A0B\u7B7E\u540D\u5730\u5740\u52A0\u8F7D\uFF0C\u5730\u5740\u8FC7\u671F\u6216\u7F51\u7EDC\u4E0D\u53EF\u8FBE\u65F6\u4F1A\u663E\u793A\u52A0\u8F7D\u5931\u8D25\u3002"), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub" }, "\u4E3B\u5BF9\u8BDD\u7684\u300C\u8C46\u5305 CLI \u5185\u90E8\u6D3B\u52A8\u300D\u5361\u7247\u662F\u53EA\u8BFB\u65C1\u8DEF\u89C2\u5BDF\uFF1A\u6309\u65F6\u95F4\u5C55\u793A\u5206\u6790/\u89C4\u5212\u3001\u5B9E\u9645\u8FD4\u56DE\u7684\u601D\u8003\u6B63\u6587\u3001\u8BA1\u5212\u66F4\u65B0\u3001\u6BCF\u4E2A\u539F\u751F\u5DE5\u5177\u53CA\u5176\u53C2\u6570/\u7ED3\u679C/\u9519\u8BEF\u3001\u6BCF\u6B21\u6807\u9898\u4E0E\u72B6\u6001\u53D8\u5316\u548C\u9010\u9636\u6BB5\u8017\u65F6\u3002\u5DE5\u5177\u660E\u7EC6\u4F18\u5148\u6765\u81EA ACP\uFF1B\u5F53\u4E3B\u667A\u80FD\u4F53\u8EAB\u4EFD\u4E0E\u5F53\u8F6E\u8C03\u7528\u6570\u552F\u4E00\u5339\u914D\u65F6\uFF0C\u4F1A\u53EA\u8BFB\u8865\u5145\u5B98\u65B9 CLI \u672C\u5730\u8F68\u8FF9\u91CC\u7684\u5B9E\u9645\u5DE5\u5177\u540D\u3001\u53C2\u6570\u548C\u7ED3\u679C\uFF0C\u4E0D\u521B\u5EFA\u989D\u5916\u5DE5\u5177\u5361\u3002\u51ED\u636E\u4F1A\u8131\u654F\uFF0C\u5355\u5B57\u6BB5\u6709\u660E\u793A\u4E0A\u9650\u3002\u672A\u8FD4\u56DE\u7684\u601D\u8003\u6807\u8BB0\u4E3A\u201C\u6CA1\u6709\u8FD4\u56DE\u6B63\u6587\u201D\uFF0C\u4E0D\u4F2A\u9020\uFF1B\u8FD9\u4ECD\u4E0D\u662F DSH ", /* @__PURE__ */ import_react.default.createElement("code", null, "tool/call"), "\uFF0C\u6CA1\u6709\u5BA1\u6279\u6309\u94AE\u3002")), /* @__PURE__ */ import_react.default.createElement(EventList, { events }));
}
function NoticeStack({ error, notice, onDismissError, onDismissNotice }) {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-notices", "aria-live": "polite" }, error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--error", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, error)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-icon-btn", onClick: onDismissError, "aria-label": "\u5173\u95ED\u9519\u8BEF\u63D0\u793A" }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, null))) : null, notice ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-alert dbw-alert--success", role: "status" }, /* @__PURE__ */ import_react.default.createElement(CheckIcon, { size: 16 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", null, notice)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-icon-btn", onClick: onDismissNotice, "aria-label": "\u5173\u95ED\u63D0\u793A" }, /* @__PURE__ */ import_react.default.createElement(CloseIcon, null))) : null);
}
function LoadingView() {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-loading", "aria-label": "\u6B63\u5728\u52A0\u8F7D\u8C46\u5305\u5DE5\u4F5C" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-hero dbw-hero--loading" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton dbw-skeleton--qr" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-hero-copy" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--eyebrow" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--title" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--text" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--text dbw-skeleton--text-short" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-skeleton-buttons" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--button" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-skeleton dbw-skeleton--button-short" })))));
}
function DoubaoWorkSection(props = {}) {
  const { embedded = false, view } = props;
  const isSummary = view === "summary";
  const [tab, setTab] = (0, import_react.useState)("overview");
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
  ))), /* @__PURE__ */ import_react.default.createElement(NoticeStack, { error: actionError, notice, onDismissError: () => setActionError(""), onDismissNotice: () => setNotice("") }), (tab === "overview" || tab === "models") && /* @__PURE__ */ import_react.default.createElement(Channels, { status, onAccess: setAccess, busy: busyModel || busy.account || busy.login || busy.logout || cliBusy }), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-overview`, "aria-labelledby": `${id}-overview-tab`, hidden: tab !== "overview" }, cliActive && /* @__PURE__ */ import_react.default.createElement(CliCard, { cli, error: cliError, busy: cliBusy, run: runCli, count: models?.filter((m) => m.transport === "acp" && !m.hidden).length ?? 0, openModels: () => selectTab("models") }), linked && /* @__PURE__ */ import_react.default.createElement(QuotaCard, { linked: true, quota, loading: quotaLoading, error: quotaError, onRefresh: loadQuota }), cli?.loggedIn || loggedIn ? /* @__PURE__ */ import_react.default.createElement(UsageCard, { cli, linked, busy: !!cliBusy, refresh: () => {
    void runCli();
    if (loggedIn && webActive) void loadQuota();
  } }) : null, cliActive && cli?.loggedIn || webActive && loggedIn ? /* @__PURE__ */ import_react.default.createElement(
    QuickStartCard,
    {
      models,
      modelsMeta,
      modelsLoading,
      onRefreshModels: () => loadModels(true),
      onOpenModels: () => selectTab("models")
    }
  ) : null, /* @__PURE__ */ import_react.default.createElement("details", { className: "dbw-web", open: loginActive || loggedIn || void 0 }, /* @__PURE__ */ import_react.default.createElement("summary", null, "\u7F51\u9875\u7248\u8D26\u53F7\u4E0E\u989D\u5EA6 ", /* @__PURE__ */ import_react.default.createElement("span", null, !webActive ? "\u63A5\u5165\u5DF2\u505C\u7528" : loggedIn ? "\u5DF2\u8FDE\u63A5" : "\u72EC\u7ACB\u767B\u5F55 \xB7 \u53EF\u9009")), statusError && !status ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card dbw-fatal", role: "alert" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, { size: 20 }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u65E0\u6CD5\u52A0\u8F7D\u8C46\u5305\u5DE5\u4F5C\u72B6\u6001"), /* @__PURE__ */ import_react.default.createElement("p", null, statusError)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--primary", onClick: () => {
    setStatusError("");
    void refreshStatus();
  } }, "\u91CD\u8BD5")) : !status ? /* @__PURE__ */ import_react.default.createElement(LoadingView, null) : loginActive ? /* @__PURE__ */ import_react.default.createElement(LoginWaiting, { login: status.login, busy, onCancel: cancelBrowserLogin }) : loggedIn && status.account ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(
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
  ), webActive && !linked && /* @__PURE__ */ import_react.default.createElement(QuotaCard, { quota, loading: quotaLoading, error: quotaError, onRefresh: loadQuota }), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-security-line" }, /* @__PURE__ */ import_react.default.createElement(ShieldIcon, { size: 13 }), " \u51ED\u636E\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u4E3B\u8FDB\u7A0B\u7684\u52A0\u5BC6\u4FDD\u7BA1\u5E93\u4E2D\uFF0C\u754C\u9762\u4E0D\u4F1A\u63A5\u89E6 Cookie\u3002")) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(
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
  ) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-tools`, "aria-labelledby": `${id}-tools-tab`, hidden: tab !== "tools" }, tab === "tools" ? /* @__PURE__ */ import_react.default.createElement(ToolsTab, { cli, events, run: runCli, busy: cliBusy }) : null), /* @__PURE__ */ import_react.default.createElement("div", { role: "tabpanel", id: `${id}-diagnostics`, "aria-labelledby": `${id}-diagnostics-tab`, hidden: tab !== "diagnostics" }, tab === "diagnostics" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("section", { className: "dbw-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-card-head" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u8C46\u5305\u5DE5\u4F5C v0.9.0"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-btn dbw-btn--small", onClick: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer") }, "GitHub ", /* @__PURE__ */ import_react.default.createElement(ExternalIcon, { size: 13 }))), /* @__PURE__ */ import_react.default.createElement("p", null, "\u5B98\u65B9 CLI\uFF1A", cli?.version || (cli?.installed ? "\u5DF2\u5B89\u88C5" : "\u672A\u68C0\u6D4B\u5230"), " \xB7 ", cli?.loggedIn ? "\u5DF2\u767B\u5F55" : "\u672A\u786E\u8BA4\u767B\u5F55"), cli?.executable ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-sub dbw-path" }, cli.executable) : null, /* @__PURE__ */ import_react.default.createElement("p", null, "\u7F51\u9875\u8D26\u53F7\uFF1A", loggedIn ? "\u5DF2\u8FDE\u63A5" : "\u672A\u8FDE\u63A5"), cli?.error || modelsError || modelsMeta?.warning ? /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-acp-error" }, cli?.error || modelsError || modelsMeta.warning) : null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-card-foot-note" }, "CLI \u51ED\u636E\u7531\u5B98\u65B9\u5BA2\u6237\u7AEF\u7BA1\u7406\u3002\u7F51\u9875\u51ED\u636E\u7531\u672C\u673A\u4E3B\u8FDB\u7A0B\u52A0\u5BC6\u4FDD\u5B58\u3002\u4E24\u4E2A\u901A\u9053\u5355\u72EC\u9000\u51FA\u3002")), /* @__PURE__ */ import_react.default.createElement(EventList, { events })) : null));
}
function SettingsNavIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M5.5 5h13A3.5 3.5 0 0 1 22 8.5v7a3.5 3.5 0 0 1-3.5 3.5h-6L6 23v-4H5.5A3.5 3.5 0 0 1 2 15.5v-7A3.5 3.5 0 0 1 5.5 5Z", transform: "scale(.9) translate(1 0)" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "8.5", cy: "11.3", r: "1.15", fill: "currentColor", stroke: "none" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12.8", cy: "11.3", r: "1.15", fill: "currentColor", stroke: "none" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9.3 14.3c1 1 3.3 1 4.3 0", strokeWidth: "1.5" }));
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
var CLI_TOOL_STATUS_LABELS = { pending: "\u7B49\u5F85\u4E2D", in_progress: "\u8FDB\u884C\u4E2D", completed: "\u5DF2\u5B8C\u6210", failed: "\u5931\u8D25" };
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
  const [open, setOpen] = (0, import_react.useState)(true);
  const state = tool.status === "completed" ? "completed" : tool.status === "failed" ? "failed" : tool.status === "pending" ? "pending" : "in_progress";
  const active = state === "in_progress" || state === "pending";
  const started = Number(tool.startedAt);
  const ended = Number.isFinite(Number(tool.endedAt)) ? Number(tool.endedAt) : Number(tool.updatedAt);
  const durationMs = Number.isFinite(Number(tool.durationMs)) ? Number(tool.durationMs) : Number.isFinite(started) ? Math.max(0, (running && active ? now : Number.isFinite(ended) ? ended : started) - started) : NaN;
  const hasDetails = ["input", "output", "content", "locations", "error", "extra", "local"].some((key) => tool[key] !== void 0) || Array.isArray(tool.history) && tool.history.length > 0;
  const history = Array.isArray(tool.history) ? tool.history : [];
  const local = tool.local && typeof tool.local === "object" ? tool.local : void 0;
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool", "data-status": state }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-summary" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-mark", "aria-hidden": "true" }, state === "completed" ? "\u2713" : state === "failed" ? "!" : state === "pending" ? "\xB7" : /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-spinner" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-name" }, tool.title || "CLI \u5DE5\u5177\u6D3B\u52A8"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-state" }, CLI_TOOL_STATUS_LABELS[tool.status] || "\u8FDB\u884C\u4E2D", " \xB7 ", CLI_TOOL_KIND_LABELS[tool.kind] || "\u5DE5\u5177", Number.isFinite(durationMs) ? ` \xB7 ${formatTraceDuration(durationMs)}` : "")), tool.summary ? /* @__PURE__ */ import_react.default.createElement("code", { className: "dbw-cli-trace-summary" }, tool.summary) : null, local?.name ? /* @__PURE__ */ import_react.default.createElement("code", { className: "dbw-cli-trace-local-name" }, local.name) : null), hasDetails ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "dbw-cli-trace-detail-toggle", "aria-expanded": open, onClick: () => setOpen((value) => !value) }, open ? "\u9690\u85CF\u660E\u7EC6" : "\u67E5\u770B\u660E\u7EC6") : null), open && hasDetails ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-detail" }, local ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "CLI \u672C\u5730\u8F68\u8FF9 \xB7 \u5B9E\u9645\u5DE5\u5177\u540D", value: local.name }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "CLI \u672C\u5730\u8F68\u8FF9 \xB7 \u8C03\u7528\u53C2\u6570", value: local.input }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "CLI \u672C\u5730\u8F68\u8FF9 \xB7 \u8FD4\u56DE\u7ED3\u679C", value: local.output })) : null, /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u8C03\u7528\u53C2\u6570", value: tool.input }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u5DE5\u5177\u8F93\u51FA", value: tool.output }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u5DE5\u5177\u5185\u5BB9", value: tool.content }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u9519\u8BEF", value: tool.error }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u4F4D\u7F6E", value: tool.locations }), /* @__PURE__ */ import_react.default.createElement(CliTraceDataBlock, { label: "\u5176\u4ED6\u4E0A\u62A5\u5B57\u6BB5", value: tool.extra }), history.length > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-history" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-data-label" }, "\u72B6\u6001\u53D8\u5316\uFF08", history.length, " \u6B21\uFF09"), history.map((item, index) => {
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
function DoubaoCliActivityNode({ node }) {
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
    return /* @__PURE__ */ import_react.default.createElement("div", { key: index, className: "dbw-cli-trace-phase dbw-cli-trace-answer", "data-running": phase.running ? "true" : void 0 }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-phase-mark", "aria-hidden": "true" }, phase.running ? /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-spinner" }) : "\u2713"), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-phase-main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-tool-line" }, /* @__PURE__ */ import_react.default.createElement("strong", null, phase.label), /* @__PURE__ */ import_react.default.createElement("span", { className: "dbw-cli-trace-tool-state" }, formatTraceDuration(phase.durationMs), phase.chars > 0 ? ` \xB7 ${phase.chars} \u5B57` : "")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dbw-cli-trace-hint" }, phase.running ? data.answer?.startedAt !== void 0 ? "\u6A21\u578B\u6B63\u5728\u6D41\u5F0F\u751F\u6210\u6700\u7EC8\u56DE\u7B54\uFF0C\u6B63\u6587\u663E\u793A\u5728\u4E0B\u65B9 DSH \u6D88\u606F\u4E2D\u3002" : "\u7B49\u5F85 CLI \u4E0A\u62A5\u601D\u8003\u3001\u5DE5\u5177\u6216\u56DE\u7B54\uFF1B\u672A\u4E0A\u62A5\u7684\u5185\u5BB9\u4E0D\u4F1A\u4F2A\u9020\u3002" : "\u6700\u7EC8\u56DE\u7B54\u6B63\u6587\u7531 DSH \u539F\u751F\u6D88\u606F\u663E\u793A\uFF0C\u8FD9\u91CC\u53EA\u8BB0\u5F55\u9636\u6BB5\u8017\u65F6\u3002")));
  })), /* @__PURE__ */ import_react.default.createElement("p", { className: "dbw-cli-trace-foot" }, "\u5B8C\u6574\u8BB0\u5F55 CLI \u901A\u8FC7 ACP \u5B9E\u9645\u4E0A\u62A5\u7684\u601D\u8003\u6B63\u6587\u3001\u5DE5\u5177\u53C2\u6570/\u7ED3\u679C/\u9519\u8BEF\u3001\u6BCF\u6B21\u72B6\u6001\u53D8\u5316\u4E0E\u5404\u9636\u6BB5\u8017\u65F6\u3002\u672A\u4E0A\u62A5\u7684\u601D\u8003\u663E\u793A\u4E3A\u201C\u6CA1\u6709\u8FD4\u56DE\u6B63\u6587\u201D\uFF0C\u4E0D\u4F1A\u4F2A\u9020\uFF1B\u771F\u5B9E\u8FD4\u56DE\u7684\u601D\u8003\u4E5F\u540C\u65F6\u663E\u793A\u5728 DSH \u63A8\u7406\u533A\u3002\u8FD9\u662F\u65C1\u8DEF\u89C2\u5BDF\uFF0C\u4E0D\u662F DSH \u5DE5\u5177\u8C03\u7528\u6216\u5BA1\u6279\u7ED3\u679C\u3002")) : null);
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
        let dispose;
        try {
          dispose = uiConversation.events.register(cliActivityDefinition());
        } catch (error) {
          console.warn("[dsh-doubao-work] CLI activity definition unavailable:", error);
          return void 0;
        }
        return () => {
          try {
            dispose?.();
          } catch {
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
  } catch (error) {
    console.warn("[dsh-doubao-work] conversation chat slot unavailable:", error);
  }
}
return module.exports;}});
