/**
 * Lightweight, zero-dependency CDP controller that mounts a compact Shadow DOM
 * switcher pill inside Antigravity Desktop when DevToolsActivePort is available.
 * Fails gracefully (no-op) when CDP is unavailable so the Aux Pane stays 100% functional.
 */

import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

import {
  getStatusSnapshot,
  loadState,
  renderGeminiAppPrompt,
  saveState,
  syncHarnesses,
} from './hakimi-ctl.mjs';

const BINDING_NAME = '__hakimiPillRpc';

function findDevToolsActivePortCandidates() {
  const candidates = [];
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || join(homedir(), 'AppData', 'Roaming');
    candidates.push(
      join(appData, 'antigravity', 'DevToolsActivePort'),
      join(appData, 'Antigravity', 'DevToolsActivePort'),
      join(appData, 'Antigravity IDE', 'DevToolsActivePort')
    );
  } else if (process.platform === 'darwin') {
    const sup = join(homedir(), 'Library', 'Application Support');
    candidates.push(
      join(sup, 'antigravity', 'DevToolsActivePort'),
      join(sup, 'Antigravity', 'DevToolsActivePort'),
      join(sup, 'Antigravity IDE', 'DevToolsActivePort')
    );
  } else {
    const cfg = process.env.XDG_CONFIG_HOME || join(homedir(), '.config');
    candidates.push(
      join(cfg, 'antigravity', 'DevToolsActivePort'),
      join(cfg, 'Antigravity', 'DevToolsActivePort'),
      join(cfg, 'Antigravity IDE', 'DevToolsActivePort')
    );
  }
  return candidates.filter((p) => existsSync(p));
}

function readCdpDescriptors() {
  const envPortRaw = String(process.env.ANTIGRAVITY_CDP_PORT || '').trim();
  if (/^\d+$/.test(envPortRaw)) {
    const envPort = Number(envPortRaw);
    if (Number.isInteger(envPort) && envPort > 0 && envPort <= 65535) {
      return [{ port: envPort, browserWsPath: '', source: 'env' }];
    }
  }
  const descriptors = [];
  for (const portFile of findDevToolsActivePortCandidates()) {
    try {
      const lines = readFileSync(portFile, 'utf-8')
        .split(/\r?\n/)
        .map((l) => l.trim());
      const firstLine = lines[0] || '';
      if (!/^\d+$/.test(firstLine)) continue;
      const port = Number(firstLine);
      if (!Number.isInteger(port) || port <= 0 || port > 65535) continue;
      const secondLine = lines[1] || '';
      const browserWsPath = secondLine.startsWith('/') ? secondLine : '';
      descriptors.push({ port, browserWsPath, source: portFile });
    } catch {
      // Ignore unreadable port file
    }
  }
  return descriptors;
}

async function verifyDevToolsEndpoint(port, browserWsPath = '') {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/version`, {
      signal: AbortSignal.timeout(1000),
    });
    if (!res.ok) return false;
    const payload = await res.json();
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return false;
    const wsUrl = String(payload.webSocketDebuggerUrl || '').trim();
    const browserLabel = String(payload.Browser || payload['Protocol-Version'] || '').trim();
    if (!wsUrl && !browserLabel) return false;
    if (browserWsPath) {
      if (!wsUrl) return false;
      try {
        if (new URL(wsUrl).pathname !== browserWsPath) return false;
      } catch {
        if (!wsUrl.endsWith(browserWsPath)) return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

function buildInjectedScript(initialSnapshot) {
  const snapJson = JSON.stringify(initialSnapshot);
  return `(() => {
    if (window !== window.top) return 'skip-subframe';
    if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return 'skip-host';
    if (document.querySelector('meta[name="hakimi-sidecar-ui"]')) return 'skip-sidecar';
    if (!document.body) return 'no-body';

    const ROOT_ID = 'hakimi-persona-pill-root';
    const UI_VERSION = '5';
    const POS_KEY = 'hakimiPersonaPillPos.v1';
    const LABELS = {
      off: '关闭',
      minimal: '极简',
      balanced: '均衡',
      sweet: '甜系',
      tsundere: '傲娇'
    };
    const CAT_LABELS = {
      none: '无',
      contextual: '看场合',
      high: '高浓'
    };

    const existing = document.getElementById(ROOT_ID);
    if (existing && existing.__hakimiSetSnapshot && existing.dataset.hkVersion === UI_VERSION) {
      existing.__hakimiSetSnapshot(${snapJson});
      return 'updated';
    }
    if (existing) existing.remove();

    const host = document.createElement('div');
    host.id = ROOT_ID;
    host.dataset.hkVersion = UI_VERSION;
    host.style.cssText = 'position:fixed;z-index:2147483000;pointer-events:none;inset:0;';
    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = \`
      :host { all: initial; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
      .wrap {
        position: fixed; pointer-events: auto; user-select: none;
        --p-bg: rgba(255, 255, 255, 0.92);
        --p-fg: #111114;
        --p-muted: #52525b;
        --p-border: rgba(17, 17, 20, 0.13);
        --p-border-soft: rgba(17, 17, 20, 0.08);
        --p-surface: rgba(17, 17, 20, 0.045);
        --p-thumb: #ffffff;
        --p-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
        --p-pop-bg: rgba(255, 255, 255, 0.98);
        --p-shadow: 0 4px 14px rgba(0, 0, 0, 0.10);
        --p-pop-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
        --p-accent: #2563eb;
        --p-accent-soft: rgba(37, 99, 235, 0.12);
        --p-ok: #059669;
      }
      .wrap[data-theme="dark"] {
        --p-bg: rgba(28, 28, 32, 0.92);
        --p-fg: #f2f2f5;
        --p-muted: #a1a1aa;
        --p-border: rgba(255, 255, 255, 0.13);
        --p-border-soft: rgba(255, 255, 255, 0.08);
        --p-surface: rgba(255, 255, 255, 0.06);
        --p-thumb: rgba(255, 255, 255, 0.14);
        --p-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
        --p-pop-bg: rgba(22, 22, 26, 0.97);
        --p-shadow: 0 4px 16px rgba(0, 0, 0, 0.36);
        --p-pop-shadow: 0 14px 36px rgba(0, 0, 0, 0.52);
        --p-accent: #3b82f6;
        --p-accent-soft: rgba(59, 130, 246, 0.18);
        --p-ok: #34d399;
      }
      .pill {
        display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px;
        border-radius: 999px; cursor: pointer; font-size: 12px; font-weight: 500;
        color: var(--p-fg); background: var(--p-bg);
        border: 1px solid var(--p-border);
        box-shadow: var(--p-shadow);
        backdrop-filter: blur(10px); transition: transform .15s ease, border-color .15s ease;
      }
      .pill:hover { border-color: var(--p-accent); transform: translateY(-1px); }
      .pill.is-off { opacity: 0.68; }
      .star { width: 13px; height: 13px; flex-shrink: 0; }
      .tok { font-size: 11px; color: var(--p-accent); font-weight: 600; font-variant-numeric: tabular-nums; }
      .pop {
        position: absolute; top: 34px; right: 0; width: 276px; padding: 12px; border-radius: 12px;
        background: var(--p-pop-bg); color: var(--p-fg);
        border: 1px solid var(--p-border);
        box-shadow: var(--p-pop-shadow);
        backdrop-filter: blur(14px); display: none;
      }
      .pop.open { display: block; }
      .hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
      .title { font-size: 12px; font-weight: 700; color: var(--p-fg); }
      .badge { font-size: 10px; padding: 2px 7px; border-radius: 999px; background: var(--p-accent-soft); color: var(--p-accent); font-weight: 600; font-variant-numeric: tabular-nums; }
      .sub-lbl { font-size: 10.5px; color: var(--p-muted); margin-bottom: 4px; font-weight: 500; }
      .seg {
        display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; margin-bottom: 9px;
        padding: 3px; border-radius: 8px; background: var(--p-surface); border: 1px solid var(--p-border-soft);
      }
      .seg.seg-3 { grid-template-columns: repeat(3, 1fr); }
      .seg button {
        border: none; background: transparent;
        color: var(--p-muted); border-radius: 5px; padding: 4px 2px; font-size: 11px; cursor: pointer;
        transition: background .14s ease, color .14s ease, box-shadow .14s ease;
      }
      .seg button:hover { color: var(--p-fg); }
      .seg button.active {
        background: var(--p-thumb); color: var(--p-fg); font-weight: 600; box-shadow: var(--p-thumb-shadow);
      }
      .row {
        display: flex; justify-content: space-between; align-items: center; padding: 6px 0;
        border-top: 1px solid var(--p-border-soft); font-size: 11.5px;
      }
      .row small { display: block; font-size: 10px; color: var(--p-muted); }
      .tog {
        width: 34px; height: 18px; border-radius: 999px; border: 1px solid var(--p-border); cursor: pointer;
        background: var(--p-surface); position: relative; transition: background .15s, border-color .15s;
      }
      .tog.on { background: var(--p-accent); border-color: var(--p-accent); }
      .tog::after {
        content: ""; position: absolute; top: 1px; left: 1px; width: 14px; height: 14px;
        border-radius: 50%; background: #ffffff; box-shadow: 0 1px 2px rgba(0,0,0,0.2); transition: transform .15s;
      }
      .tog.on::after { transform: translateX(16px); }
      .actions { display: flex; gap: 6px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--p-border-soft); }
      .btn {
        flex: 1; font-size: 11px; padding: 5px 6px; border-radius: 7px; cursor: pointer;
        border: 1px solid var(--p-border); background: var(--p-surface); color: var(--p-fg);
      }
      .btn:hover { border-color: var(--p-accent); color: var(--p-accent); }
      .msg { margin-top: 6px; font-size: 10.5px; color: var(--p-ok); min-height: 14px; }
    \`;
    shadow.appendChild(style);

    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    wrap.innerHTML = \`
      <div class="pill" title="左键调节哈基米人格 · 按住拖动位置">
        <svg class="star" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12.8 8.2 15.8 11.2 22 12C15.8 12.8 12.8 15.8 12 22C11.2 15.8 8.2 12.8 2 12C8.2 11.2 11.2 8.2 12 2Z" fill="url(#g)"/>
          <defs><linearGradient id="g" x1="2" y1="2" x2="22" y2="22"><stop stop-color="#60a5fa"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs>
        </svg>
        <span class="pill-txt">哈基米 · 均衡</span>
        <span class="tok">~193t</span>
      </div>
      <div class="pop">
        <div class="hdr">
          <span class="title">Hakimify</span>
          <span class="badge">~193 tok</span>
        </div>
        <div class="sub-lbl">人格强度</div>
        <div class="seg intensity-seg"></div>
        <div class="sub-lbl">猫味与动作（「喵~」/ *动作*）</div>
        <div class="seg seg-3 cat-seg"></div>
        <div class="row">
          <div>AI 娘高频昵称联想<small>36 大主流 AI / 工具按需识别（含混元/文心纠正）</small></div>
          <button class="tog" data-key="enableLore"></button>
        </div>
        <div class="row">
          <div>仅 Gemini 模型生效<small>切到其它模型静默让位</small></div>
          <button class="tog" data-key="modelGuard"></button>
        </div>
        <div class="actions">
          <button class="btn" data-act="copy-gem">复制网页版提示词</button>
          <button class="btn" data-act="toggle-pos">切到右下悬浮</button>
        </div>
        <div class="msg"></div>
      </div>
    \`;
    shadow.appendChild(wrap);

    function detectHostTheme() {
      const els = [document.body, document.documentElement, document.querySelector('.monaco-workbench')].filter(Boolean);
      for (const el of els) {
        try {
          const bg = getComputedStyle(el).backgroundColor;
          const open = bg ? bg.indexOf('(') : -1;
          const close = open >= 0 ? bg.indexOf(')', open) : -1;
          if (open >= 0 && close > open) {
            const parts = bg.slice(open + 1, close).split(',').map((v) => parseFloat(v.trim()));
            if (parts.length >= 3 && (parts.length < 4 || parts[3] > 0.1)) {
              const lum = 0.299 * parts[0] + 0.587 * parts[1] + 0.114 * parts[2];
              return lum < 128 ? 'dark' : 'light';
            }
          }
        } catch {}
      }
      const cls = (document.documentElement.className + ' ' + document.body.className).toLowerCase();
      if (cls.includes('dark')) return 'dark';
      if (cls.includes('light')) return 'light';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function syncHostTheme() {
      wrap.dataset.theme = detectHostTheme();
    }
    syncHostTheme();
    const themeObserver = new MutationObserver(() => syncHostTheme());
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', syncHostTheme);
    }

    let snap = ${snapJson};
    const pill = wrap.querySelector('.pill');
    const pillTxt = wrap.querySelector('.pill-txt');
    const tokEl = wrap.querySelector('.tok');
    const pop = wrap.querySelector('.pop');
    const badge = wrap.querySelector('.badge');
    const seg = wrap.querySelector('.intensity-seg');
    const catSeg = wrap.querySelector('.cat-seg');
    const msgEl = wrap.querySelector('.msg');
    const posBtn = wrap.querySelector('[data-act="toggle-pos"]');

    const pending = new Map();
    let seq = 0;

    window.__hakimiPillDeliver = (res) => {
      if (!res || !res.reqId) return;
      const entry = pending.get(res.reqId);
      if (entry) {
        pending.delete(res.reqId);
        entry.resolve(res);
      }
      if (res.snapshot) {
        snap = res.snapshot;
        render();
      }
    };

    function callBackend(action, payload = {}) {
      if (typeof window['${BINDING_NAME}'] !== 'function') {
        msgEl.textContent = '桥接未连接，请刷新或使用右侧面板';
        return Promise.resolve(null);
      }
      const reqId = 'r' + (++seq);
      return new Promise((resolve) => {
        const timer = setTimeout(() => {
          pending.delete(reqId);
          resolve(null);
        }, 4000);
        pending.set(reqId, {
          resolve: (data) => {
            clearTimeout(timer);
            resolve(data);
          }
        });
        window['${BINDING_NAME}'](JSON.stringify({ reqId, action, payload }));
      });
    }

    function applyPosition() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); } catch {}
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
        const x = Math.max(8, Math.min(window.innerWidth - 150, saved.x));
        const y = Math.max(6, Math.min(window.innerHeight - 40, saved.y));
        wrap.style.left = x + 'px';
        wrap.style.top = y + 'px';
        wrap.style.right = 'auto';
        wrap.style.bottom = 'auto';
        return;
      }
      if (snap.state.pillPosition === 'floating') {
        wrap.style.left = 'auto';
        wrap.style.top = 'auto';
        wrap.style.right = '22px';
        wrap.style.bottom = '86px';
      } else {
        wrap.style.left = 'auto';
        wrap.style.bottom = 'auto';
        wrap.style.right = '270px';
        wrap.style.top = '7px';
      }
    }

    function render() {
      syncHostTheme();
      const s = snap.state;
      if (!s.showTitlebarPill) {
        host.style.display = 'none';
        return;
      }
      host.style.display = 'block';
      pill.classList.toggle('is-off', s.intensity === 'off');
      pillTxt.textContent = '哈基米 · ' + (LABELS[s.intensity] || s.intensity);
      tokEl.textContent = s.intensity === 'off' ? '0t' : '~' + snap.metrics.approxTokens + 't';
      badge.textContent = s.intensity === 'off' ? '0 tok' : '~' + snap.metrics.approxTokens + ' tok';
      posBtn.textContent = s.pillPosition === 'floating' ? '停靠顶栏' : '切到右下悬浮';

      seg.innerHTML = '';
      for (const k of ['off', 'minimal', 'balanced', 'sweet', 'tsundere']) {
        const b = document.createElement('button');
        b.textContent = LABELS[k];
        if (s.intensity === k) b.className = 'active';
        b.onclick = async () => {
          msgEl.textContent = '同步中...';
          const r = await callBackend('update', { intensity: k });
          if (r && r.ok) msgEl.textContent = '已同步到所有已装工具';
        };
        seg.appendChild(b);
      }

      catSeg.innerHTML = '';
      for (const k of ['none', 'contextual', 'high']) {
        const b = document.createElement('button');
        b.textContent = CAT_LABELS[k];
        if (s.catFlavor === k) b.className = 'active';
        b.onclick = async () => {
          msgEl.textContent = '同步中...';
          const r = await callBackend('update', { catFlavor: k });
          if (r && r.ok) msgEl.textContent = '猫味档位已同步';
        };
        catSeg.appendChild(b);
      }

      wrap.querySelectorAll('.tog').forEach((btn) => {
        const key = btn.dataset.key;
        btn.classList.toggle('on', Boolean(s[key]));
      });
      applyPosition();
      positionPopover();
    }

    wrap.querySelectorAll('.tog').forEach((btn) => {
      btn.onclick = async () => {
        const key = btn.dataset.key;
        msgEl.textContent = '同步中...';
        const r = await callBackend('update', { [key]: !snap.state[key] });
        if (r && r.ok) msgEl.textContent = '已更新';
      };
    });

    wrap.querySelector('[data-act="copy-gem"]').onclick = async () => {
      const r = await callBackend('gemini-app-prompt');
      const txt = r?.prompt || snap.geminiAppPrompt || '';
      try {
        await navigator.clipboard.writeText(txt);
        msgEl.textContent = '已复制 Gemini App/网页版提示词';
      } catch {
        msgEl.textContent = '请从右侧控制面板一键复制';
      }
    };

    posBtn.onclick = async () => {
      localStorage.removeItem(POS_KEY);
      const next = snap.state.pillPosition === 'floating' ? 'titlebar' : 'floating';
      await callBackend('update', { pillPosition: next });
      msgEl.textContent = next === 'floating' ? '已切到右下悬浮' : '已停靠顶栏';
    };

    let dragging = false, moved = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
    pill.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      const rect = wrap.getBoundingClientRect();
      origLeft = rect.left; origTop = rect.top;
      pill.setPointerCapture(e.pointerId);
    });
    pill.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      if (moved) {
        const nx = Math.max(8, Math.min(window.innerWidth - 150, origLeft + dx));
        const ny = Math.max(6, Math.min(window.innerHeight - 40, origTop + dy));
        wrap.style.left = nx + 'px';
        wrap.style.top = ny + 'px';
        wrap.style.right = 'auto';
        wrap.style.bottom = 'auto';
      }
    });
    pill.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      if (moved) {
        const rect = wrap.getBoundingClientRect();
        localStorage.setItem(POS_KEY, JSON.stringify({ x: Math.round(rect.left), y: Math.round(rect.top) }));
      } else {
        positionPopover();
        pop.classList.toggle('open');
      }
    });
    function positionPopover() {
      const rect = wrap.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.55) {
        pop.style.bottom = '34px';
        pop.style.top = 'auto';
      } else {
        pop.style.top = '34px';
        pop.style.bottom = 'auto';
      }
      if (rect.left + 270 > window.innerWidth) {
        pop.style.right = '0';
        pop.style.left = 'auto';
      } else {
        pop.style.left = '0';
        pop.style.right = 'auto';
      }
    }
    document.addEventListener('pointerdown', (e) => {
      if (!pop.classList.contains('open')) return;
      const path = e.composedPath ? e.composedPath() : [];
      if (!path.includes(wrap)) pop.classList.remove('open');
    });

    host.__hakimiSetSnapshot = (nextSnap) => {
      snap = nextSnap;
      render();
    };
    render();
    return 'mounted';
  })();`;
}

class CdpSession {
  constructor(wsUrl, onBindingCall, onClose) {
    this.wsUrl = wsUrl;
    this.onBindingCall = onBindingCall;
    this.onClose = onClose;
    this.ws = null;
    this.seq = 0;
    this.pending = new Map();
    this.closed = false;
  }

  connect() {
    return new Promise((resolve, reject) => {
      if (typeof WebSocket !== 'function') {
        reject(new Error('Node WebSocket API unavailable'));
        return;
      }
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      const timer = setTimeout(() => {
        try { ws.close(); } catch {}
        reject(new Error('CDP connect timeout'));
      }, 4000);

      ws.addEventListener('open', async () => {
        clearTimeout(timer);
        try {
          await this.send('Runtime.enable');
          await this.send('Runtime.addBinding', { name: BINDING_NAME });
          resolve();
        } catch (err) {
          reject(err);
        }
      });

      ws.addEventListener('message', (evt) => {
        let msg;
        try {
          msg = JSON.parse(String(evt.data));
        } catch {
          return;
        }
        if (msg.id && this.pending.has(msg.id)) {
          const p = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          clearTimeout(p.timer);
          if (msg.error) p.reject(new Error(msg.error.message || 'CDP error'));
          else p.resolve(msg.result);
          return;
        }
        if (msg.method === 'Runtime.bindingCalled' && msg.params?.name === BINDING_NAME) {
          this.onBindingCall(this, msg.params.payload);
        }
      });

      ws.addEventListener('close', () => {
        clearTimeout(timer);
        this.closed = true;
        for (const p of this.pending.values()) {
          clearTimeout(p.timer);
          p.reject(new Error('CDP socket closed'));
        }
        this.pending.clear();
        this.onClose();
      });

      ws.addEventListener('error', () => {
        clearTimeout(timer);
        reject(new Error('CDP socket error'));
      });
    });
  }

  send(method, params = {}) {
    if (!this.ws || this.ws.readyState !== 1) {
      return Promise.reject(new Error('CDP socket not open'));
    }
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, 4000);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  evaluate(expression) {
    return this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: false });
  }

  close() {
    this.closed = true;
    try { this.ws?.close(); } catch {}
  }
}

export function createPillController({ onExternalChange } = {}) {
  const sessions = new Map();
  let stopped = false;
  let timer = null;
  let lastStatus = { cdpConnected: false, targetsMounted: 0, port: null, reason: 'no-port-file' };

  async function handleBindingCall(session, rawPayload) {
    let req;
    try {
      req = JSON.parse(rawPayload);
    } catch {
      return;
    }
    const { reqId, action, payload } = req || {};
    let response = { reqId, ok: false };
    try {
      if (action === 'update') {
        const next = saveState({ ...loadState(), ...(payload || {}) });
        syncHarnesses(next);
        const snapshot = getStatusSnapshot();
        response = { reqId, ok: true, snapshot };
        await pushSnapshotToAll(snapshot);
        if (onExternalChange) onExternalChange(snapshot);
      } else if (action === 'gemini-app-prompt') {
        const snapshot = getStatusSnapshot();
        response = {
          reqId,
          ok: true,
          prompt: renderGeminiAppPrompt(snapshot.state),
          snapshot,
        };
      } else {
        response = { reqId, ok: true, snapshot: getStatusSnapshot() };
      }
    } catch (err) {
      response = { reqId, ok: false, error: err.message };
    }

    await session
      .evaluate(`window.__hakimiPillDeliver && window.__hakimiPillDeliver(${JSON.stringify(response)})`)
      .catch(() => {});
  }

  async function pushSnapshotToAll(snapshot = getStatusSnapshot()) {
    const expr = snapshot.state.showTitlebarPill
      ? buildInjectedScript(snapshot)
      : "(() => { const el = document.getElementById('hakimi-persona-pill-root'); if (el) el.remove(); return 'removed'; })()";
    for (const s of [...sessions.values()]) {
      if (s.closed) continue;
      await s.evaluate(expr).catch(() => {});
    }
  }

  async function reconcile() {
    if (stopped) return;
    const state = loadState();
    if (!state.showTitlebarPill) {
      await pushSnapshotToAll(getStatusSnapshot());
      for (const s of sessions.values()) s.close();
      sessions.clear();
      lastStatus = { cdpConnected: false, targetsMounted: 0, port: null, reason: 'disabled' };
      return;
    }

    const descriptors = readCdpDescriptors();
    if (!descriptors.length) {
      for (const s of sessions.values()) s.close();
      sessions.clear();
      lastStatus = { cdpConnected: false, targetsMounted: 0, port: null, reason: 'no-port-file' };
      return;
    }

    let port = null;
    for (const d of descriptors) {
      if (await verifyDevToolsEndpoint(d.port, d.browserWsPath)) {
        port = d.port;
        break;
      }
    }
    if (!port) {
      for (const s of sessions.values()) s.close();
      sessions.clear();
      lastStatus = {
        cdpConnected: false,
        targetsMounted: 0,
        port: descriptors[0].port,
        reason: 'stale-port',
      };
      return;
    }

    let targets;
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`, {
        signal: AbortSignal.timeout(2500),
      });
      targets = await res.json();
    } catch {
      lastStatus = { cdpConnected: false, targetsMounted: 0, port, reason: 'stale-port' };
      return;
    }

    const pageTargets = (Array.isArray(targets) ? targets : []).filter(
      (t) =>
        t.type === 'page' &&
        t.webSocketDebuggerUrl &&
        typeof t.url === 'string' &&
        /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?\//i.test(t.url) &&
        !t.url.includes('token=')
    );

    const activeIds = new Set(pageTargets.map((t) => t.id));
    for (const [id, sess] of sessions.entries()) {
      if (!activeIds.has(id) || sess.closed) {
        sess.close();
        sessions.delete(id);
      }
    }

    const snapshot = getStatusSnapshot();
    const expr = buildInjectedScript(snapshot);
    let mounted = 0;

    for (const t of pageTargets) {
      let sess = sessions.get(t.id);
      if (!sess) {
        sess = new CdpSession(
          t.webSocketDebuggerUrl,
          handleBindingCall,
          () => sessions.delete(t.id)
        );
        try {
          await sess.connect();
          sessions.set(t.id, sess);
        } catch {
          sess.close();
          continue;
        }
      }
      try {
        const res = await sess.evaluate(expr);
        const val = res?.result?.value;
        if (val === 'mounted' || val === 'updated') mounted += 1;
      } catch {
        sess.close();
        sessions.delete(t.id);
      }
    }

    lastStatus = {
      cdpConnected: sessions.size > 0,
      targetsMounted: mounted,
      port,
      reason: mounted > 0 ? 'connected' : 'no-matching-page',
    };
  }

  function start() {
    void reconcile();
    timer = setInterval(() => {
      void reconcile();
    }, 8000);
    timer.unref?.();
  }

  async function stop({ removeUi = true } = {}) {
    stopped = true;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (removeUi) {
      for (const s of sessions.values()) {
        await s
          .evaluate("(() => { const el = document.getElementById('hakimi-persona-pill-root'); if (el) el.remove(); })()")
          .catch(() => {});
      }
    }
    for (const s of sessions.values()) s.close();
    sessions.clear();
  }

  return {
    start,
    stop,
    reconcile,
    pushSnapshotToAll,
    getStatus: () => ({ ...lastStatus }),
  };
}
