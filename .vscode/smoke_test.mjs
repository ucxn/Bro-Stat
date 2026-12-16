import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

// 全系 8 份油猴脚本端到端运行态冒烟测试（零外部依赖，内置轻量 DOM 模拟环境）
// 测试夹具保留各品牌真实接口报文结构与标准内网 IP（MAC / 设备名 / SSID 均已脱敏）
// 覆盖：各品牌真实报文解析 rSD()、全部 3 套 uiLayout、连续多帧渲染与 rTick 回绕、bVD 销毁重建、CSV 导出
// 用法：node .vscode/smoke_test.mjs

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function createEnv(extraSetup) {
  const idMap = new Map();
  class StyleObj {
    constructor() { this._css = ''; }
    setProperty(k, v) { this[k] = v; }
    get cssText() { return this._css; }
    set cssText(v) { this._css = v; }
  }
  class ClassList {
    constructor(el) { this.el = el; }
    add(...cs) { const s = new Set(this.el.className.split(/\s+/).filter(Boolean)); cs.forEach(c => s.add(c)); this.el.className = [...s].join(' '); }
    remove(...cs) { const s = new Set(this.el.className.split(/\s+/).filter(Boolean)); cs.forEach(c => s.delete(c)); this.el.className = [...s].join(' '); }
    toggle(c, f) { const has = this.contains(c); const on = f === undefined ? !has : !!f; on ? this.add(c) : this.remove(c); return on; }
    contains(c) { return this.el.className.split(/\s+/).includes(c); }
  }
  const mockCtx2D = {
    setTransform() {}, clearRect() {}, fillRect() {}, beginPath() {}, roundRect() {}, rect() {},
    fill() {}, stroke() {}, moveTo() {}, lineTo() {}, setLineDash() {}, fillText() {}, closePath() {},
    measureText() { return { width: 20 }; },
    fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: ''
  };
  class TextNode {
    constructor(v = '') { this.nodeType = 3; this.nodeValue = String(v); this.parentNode = null; }
    get textContent() { return this.nodeValue; }
    set textContent(v) { this.nodeValue = String(v); }
  }
  function matchSimple(el, sel) {
    if (el.nodeType !== 1) return false;
    if (sel === '[id]') return !!el.id;
    if (sel.startsWith('[') && sel.endsWith(']')) {
      const inner = sel.slice(1, -1), eq = inner.indexOf('=');
      return eq < 0 ? el.getAttribute(inner) !== null : el.getAttribute(inner.slice(0, eq)) === inner.slice(eq + 1).replace(/^["']|["']$/g, '');
    }
    if (sel.startsWith('#')) return el.id === sel.slice(1);
    if (sel.startsWith('.')) return el._clsSet.has(sel.slice(1).split(':not(')[0]);
    return el.tagName === sel.toUpperCase();
  }
  function matchSelector(el, sel) {
    const parts = sel.trim().split(/\s+/);
    if (!matchSimple(el, parts[parts.length - 1])) return false;
    if (parts.length === 1) return true;
    let cur = el.parentNode;
    for (let i = parts.length - 2; i >= 0; i--) {
      while (cur && !matchSimple(cur, parts[i])) cur = cur.parentNode;
      if (!cur) return false;
      cur = cur.parentNode;
    }
    return true;
  }
  function detachIds(node) {
    if (node.nodeType !== 1) return;
    if (node._id && idMap.get(node._id) === node) idMap.delete(node._id);
    for (const ch of node.childNodes) detachIds(ch);
  }
  function attachIds(node) {
    if (node.nodeType !== 1) return;
    if (node._id) idMap.set(node._id, node);
    for (const ch of node.childNodes) attachIds(ch);
  }
  function parseHTMLInto(parent, html) {
    for (const ch of parent.childNodes) detachIds(ch);
    parent.childNodes.length = 0; parent.firstChild = null;
    if (!html) return;
    const stack = [parent];
    const rx = /<(\/?)([a-zA-Z0-9-]+)([^>]*)>|([^<]+)/g;
    let m;
    while ((m = rx.exec(html)) !== null) {
      const top = stack[stack.length - 1];
      if (m[4] !== undefined) { if (m[4]) top.appendChild(new TextNode(m[4])); }
      else if (m[1]) { if (stack.length > 1) stack.pop(); }
      else {
        const tag = m[2].toLowerCase(), attrs = m[3] || '';
        const selfClose = attrs.endsWith('/') || tag === 'img' || tag === 'br' || tag === 'input' || tag === 'hr' || tag === 'path' || tag === 'rect' || tag === 'circle' || tag === 'stop';
        const el = new Element(tag);
        const arx = /([a-zA-Z0-9_-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
        let am;
        while ((am = arx.exec(attrs)) !== null) {
          const k = am[1], v = am[2] ?? am[3] ?? am[4] ?? '';
          if (k === 'id') el.id = v; else if (k === 'class') el.className = v; else { el._attrs[k] = v; if (k.startsWith('data-')) el.dataset[k.slice(5)] = v; }
        }
        top.appendChild(el);
        if (!selfClose && tag !== 'svg') stack.push(el);
      }
    }
  }
  class Element {
    constructor(tag) {
      this.nodeType = 1; this.tagName = tag.toUpperCase();
      this._id = ''; this._cls = ''; this._clsSet = new Set(); this._attrs = Object.create(null); this.dataset = Object.create(null);
      this.style = new StyleObj(); this.childNodes = []; this.firstChild = null; this.parentNode = null;
      this.classList = new ClassList(this);
      this.clientWidth = 520; this.clientHeight = 140; this.offsetWidth = 520; this.offsetHeight = 140;
      this.offsetLeft = 0; this.offsetTop = 0; this.title = '';
    }
    get id() { return this._id; }
    set id(v) { if (this._id && idMap.get(this._id) === this) idMap.delete(this._id); this._id = v; if (v) idMap.set(v, this); }
    get className() { return this._cls; }
    set className(v) { this._cls = String(v); this._clsSet = new Set(this._cls.split(/\s+/).filter(Boolean)); }
    get children() { return this.childNodes.filter(c => c.nodeType === 1); }
    get nextSibling() {
      if (!this.parentNode) return null;
      const i = this.parentNode.childNodes.indexOf(this);
      return i >= 0 && i + 1 < this.parentNode.childNodes.length ? this.parentNode.childNodes[i + 1] : null;
    }
    append(...nodes) { for (const n of nodes) this.appendChild(typeof n === 'string' ? new TextNode(n) : n); }
    appendChild(ch) {
      if (ch.parentNode) { const i = ch.parentNode.childNodes.indexOf(ch); if (i >= 0) ch.parentNode.childNodes.splice(i, 1); }
      ch.parentNode = this; this.childNodes.push(ch); this.firstChild = this.childNodes[0] || null;
      attachIds(ch);
      return ch;
    }
    insertBefore(ch, ref) {
      if (ch.parentNode) { const i = ch.parentNode.childNodes.indexOf(ch); if (i >= 0) ch.parentNode.childNodes.splice(i, 1); }
      ch.parentNode = this; const idx = ref ? this.childNodes.indexOf(ref) : -1;
      if (idx < 0) this.childNodes.push(ch); else this.childNodes.splice(idx, 0, ch);
      this.firstChild = this.childNodes[0] || null;
      attachIds(ch);
      return ch;
    }
    remove() {
      if (!this.parentNode) return;
      detachIds(this);
      const i = this.parentNode.childNodes.indexOf(this);
      if (i >= 0) this.parentNode.childNodes.splice(i, 1);
      this.parentNode.firstChild = this.parentNode.childNodes[0] || null; this.parentNode = null;
    }
    setAttribute(k, v) { if (k === 'id') this.id = v; else if (k === 'class') this.className = v; else this._attrs[k] = String(v); }
    getAttribute(k) { return k === 'id' ? this.id : k === 'class' ? this.className : (this._attrs[k] ?? null); }
    addEventListener() {}
    removeEventListener() {}
    setPointerCapture() {}
    getContext() { return mockCtx2D; }
    get innerHTML() { return this._html || ''; }
    set innerHTML(v) { this._html = String(v); parseHTMLInto(this, this._html); }
    get textContent() { return this.childNodes.map(c => c.textContent).join(''); }
    set textContent(v) { for (const ch of this.childNodes) detachIds(ch); this.childNodes.length = 0; this.appendChild(new TextNode(v)); }
    get innerText() { return this.textContent; }
    closest(sel) { let c = this; while (c) { if (matchSimple(c, sel)) return c; c = c.parentNode; } return null; }
    querySelector(sel) {
      const sels = sel.split(',').map(s => s.trim());
      const dfs = node => {
        for (const ch of node.childNodes) if (ch.nodeType === 1) {
          for (const s of sels) if (matchSelector(ch, s)) return ch;
          const r = dfs(ch); if (r) return r;
        }
        return null;
      };
      return dfs(this);
    }
    querySelectorAll(sel) {
      const out = [], sels = sel.split(',').map(s => s.trim());
      const dfs = node => {
        for (const ch of node.childNodes) if (ch.nodeType === 1) {
          for (const s of sels) if (matchSelector(ch, s)) { out.push(ch); break; }
          dfs(ch);
        }
      };
      dfs(this); return out;
    }
    getElementsByClassName(cls) {
      const out = [];
      const dfs = node => {
        for (const ch of node.childNodes) if (ch.nodeType === 1) { if (ch._clsSet.has(cls)) out.push(ch); dfs(ch); }
      };
      dfs(this); return out;
    }
    click() {}
  }

  const docEl = new Element('html'), head = new Element('head'), body = new Element('body');
  docEl.appendChild(head); docEl.appendChild(body);
  const document = {
    documentElement: docEl, head, body, title: 'Router',
    createElement: tag => new Element(tag),
    createTextNode: v => new TextNode(v),
    getElementById: id => idMap.get(id) || null,
    querySelector: sel => docEl.querySelector(sel),
    querySelectorAll: sel => docEl.querySelectorAll(sel),
    getElementsByClassName: cls => docEl.getElementsByClassName(cls),
    addEventListener() {}, hidden: false, visibilityState: 'visible', readyState: 'complete',
  };

  let rafQueue = [];
  const errors = [];
  const gmStore = Object.create(null);
  const ctx = {
    console: { log() {}, warn() {}, error(...a) { errors.push(a.join(' ')); } },
    document,
    location: { href: 'http://192.168.1.1/;stok=abcdef123456/web/home', origin: 'http://192.168.1.1', hostname: '192.168.1.1', pathname: '/', replace() {} },
    navigator: { userAgent: 'Mozilla/5.0' },
    performance: { now: () => ctx._now, timeOrigin: Date.now() - 10000 },
    _now: 1000,
    devicePixelRatio: 1,
    getComputedStyle: () => ({ display: 'block', visibility: 'visible', transitionTimingFunction: 'cubic-bezier(0.21733, 0.21733, 0.31185, 0.25216)' }),
    matchMedia: () => ({ matches: false }),
    localStorage: { getItem: () => null, setItem() {} },
    sessionStorage: { getItem: () => null, setItem() {} },
    XMLHttpRequest: class { open() {} send() {} setRequestHeader() {} addEventListener() {} },
    MutationObserver: class { observe() {} disconnect() {} },
    IntersectionObserver: class { observe() {} disconnect() {} },
    AbortController, FormData, URLSearchParams, Blob, URL, TextDecoder, BigInt,
    DOMParser: class { parseFromString() { return document; } },
    requestAnimationFrame: cb => { rafQueue.push(cb); return rafQueue.length; },
    cancelAnimationFrame() {},
    setInterval: () => 1, clearInterval() {},
    setTimeout: () => 1, clearTimeout() {},
    addEventListener() {}, removeEventListener() {},
    open: () => ({ document: { write() {}, close() {} }, close() {} }),
    GM_getValue: (k, d) => (k in gmStore ? gmStore[k] : d),
    GM_setValue: (k, v) => { gmStore[k] = v; },
    GM_info: { script: { version: '6.0.0' } },
    fetch: async () => ({ ok: false, status: 404, text: async () => '', json: async () => ({}), arrayBuffer: async () => new ArrayBuffer(0) }),
    Math, Date, Number, String, Array, Object, RegExp, Set, Map, JSON, Error, Promise,
    Float64Array, Int32Array, Uint32Array, Uint16Array, Uint8Array,
    parseInt, parseFloat, isNaN, isFinite, Infinity, NaN, encodeURIComponent, decodeURIComponent
  };
  ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx; ctx.top = ctx; ctx.unsafeWindow = ctx;
  if (extraSetup) extraSetup(ctx);

  const flushRAF = () => {
    let guard = 0;
    while (rafQueue.length && ++guard < 20) {
      const q = rafQueue; rafQueue = [];
      for (const cb of q) cb(ctx._now);
    }
  };
  return { ctx, flushRAF, errors, document };
}

function injectHook(src, hookExpr) {
  const idx = src.lastIndexOf('})();');
  if (idx < 0) throw new Error('Cannot find IIFE closing })();');
  return src.slice(0, idx) + `\nwindow.__smoke = (${hookExpr});\n` + src.slice(idx);
}

const results = [];

// ======== [1] 全系 7 品牌 3 套布局 + 12 帧渲染 + 看板重建 + CSV 冒烟 ========
const standardBrands = [
  {
    name: 'ASUS-1.user.js',
    hook: '{ S, CONFIG, rUI, bVD, buildCSV, nM, escapeHTML }',
    makeCI: t => ({
      '02:00:00:00:00:0c': { upRate: 120000 + t * 5000, dnRate: 850000 + t * 10000, iface: 'wl1', offUp: 12619 + t * 5e5, offDn: 10158 + t * 2e6, onSec: 3600 + t * 3, name: 'Device-AS-1<5G>', ip: '192.168.22.168', rssi: -48, phyUp: 1201, phyDn: 1201 },
      '02:00:00:00:00:0d': { upRate: 50000, dnRate: 200000, iface: 'eth1', offUp: 7957022 + t * 1e5, offDn: 13141849 + t * 1e6, onSec: 7200 + t * 3, name: 'Device-AS-2&LAN', ip: '192.168.22.101', rssi: 0 }
    }),
    initS: (S, cI) => {
      S.有线统一PHY = 1000; S.wTotUp = 2e7; S.wTotDn = 2e8; S.lTotUp = 1.5e7; S.lTotDn = 1.3e8; S.oWU = 2e7; S.oWD = 2e8; S.dTU = 2e7; S.dTD = 2e8;
      for (const m in cI) S.cls[m] = { upR: 0, dnR: 0, lUT: 1000, intUp: 1e6, intDn: 5e6, uB: 0, dB: 0, oU: 0, oD: 0, lU: cI[m].offUp, lD: cI[m].offDn, name: cI[m].name, ip: cI[m].ip, hU: new Float64Array(64), hD: new Float64Array(64), hIdx: 0, ifc: cI[m].iface, onS: cI[m].onSec, zEU: 1000, zED: 2000, zUC: 6, zDC: 2 };
    }
  },
  {
    name: 'H3C-TX_1801.user.js',
    hook: '{ S, CONFIG, rUI, bVD, nM, escapeHTML, 取网口图标 }',
    makeCI: t => ({
      '02:00:00:00:00:11': { upRate: 120000 + t * 5000, dnRate: 850000 + t * 10000, iface: 'wl1', offUp: 1e7, offDn: 9e7, onSec: 3600 + t * 3, name: 'Device-H3C-1<5G>', ip: '10.10.8.12', 信号: -50, 协商: 866, 包上: 100 + t, 包下: 500 + t * 5 },
      '02:00:00:00:00:12': { upRate: 50000, dnRate: 200000, iface: 'eth1', offUp: 5e6, offDn: 4e7, onSec: 7200 + t * 3, name: 'Device-H3C-2&LAN', ip: '10.10.8.25', 信号: 0, 协商: 0, 包上: 50 + t, 包下: 200 + t * 2 }
    }),
    initS: (S, cI) => {
      S.包数据可用 = true; S.端口状态 = { eth1: { rate: 1000, half: false } }; S.wTotUp = 2e7; S.wTotDn = 2e8; S.dTU = 2e7; S.dTD = 2e8; S.oWU = 2e7; S.oWD = 2e8;
      for (const m in cI) S.cls[m] = { intUp: 1e6, intDn: 5e6, onS: cI[m].onSec, 包上总: 1000, 包下总: 5000, hU: new Float64Array(32), hD: new Float64Array(32), hIdx: 0, name: cI[m].name, ip: cI[m].ip, zEU: 1000, zED: 2000, zUC: 7, zDC: 1 };
    }
  },
  {
    name: 'Huawei-1.user.js',
    hook: '{ S, CONFIG, rUI, bVD, buildCSV, nM, escapeHTML, getPortSvg }',
    makeCI: t => ({
      '02:00:00:00:00:01': { upRate: 136000 + t * 5000, dnRate: 32000 + t * 10000, iface: '5GHz', offUp: 128529 * 8000 + t * 5e5, offDn: 2874691 * 8000 + t * 2e6, onSec: 3600 + t * 3, name: 'Device-HW-1<5G>', ip: '192.168.3.4', rssi: 50, vendor: 'Vendor-1', rate: 1921 },
      '02:00:00:00:00:02': { upRate: 192000, dnRate: 384000, iface: 'LAN1', offUp: 11157 * 8000 + t * 1e5, offDn: 1721596 * 8000 + t * 1e6, onSec: 7200 + t * 3, name: 'Device-HW-2', ip: '192.168.3.5', rssi: 0, vendor: '', rate: 1000 }
    }),
    initS: (S, cI) => {
      S.wTotUp = 2e7; S.wTotDn = 2e8; S.lTotUp = 1.5e7; S.lTotDn = 1.3e8;
      for (const m in cI) S.cls[m] = { intUp: 1e6, intDn: 5e6, uB: 0, dB: 0, oU: 0, oD: 0, lU: cI[m].offUp, lD: cI[m].offDn, name: cI[m].name, ip: cI[m].ip, hU: new Float64Array(64), hD: new Float64Array(64), hIdx: 0, ifc: cI[m].iface, onS: cI[m].onSec, zEU: 1000, zED: 2000, zUC: 6, zDC: 2 };
    }
  },
  {
    name: 'Mi-WiFi_RD.user.js',
    hook: '{ S, CONFIG, rUI, bVD, buildCSV, nM, escapeHTML, rSD }',
    makeCI: t => ({
      '02:00:00:00:00:21': { upRate: 120000 + t * 5000, dnRate: 850000 + t * 10000, iface: '5.2G', offUp: 1e7 + t * 5e5, offDn: 9e7 + t * 2e6, onSec: 3600 + t * 3, name: 'Device-MI-1<5G>', ip: '192.168.31.10' },
      '02:00:00:00:00:22': { upRate: 50000, dnRate: 200000, iface: '有线', offUp: 5e6 + t * 1e5, offDn: 4e7 + t * 1e6, onSec: 7200 + t * 3, name: 'Device-MI-2', ip: '192.168.31.11' }
    }),
    initS: (S, cI) => {
      S.wTotUp = 2e7; S.wTotDn = 2e8; S.lTotUp = 1.5e7; S.lTotDn = 1.3e8; S.oWU = 2e7; S.oWD = 2e8; S.dTU = 2e7; S.dTD = 2e8;
      for (const m in cI) S.cls[m] = { intUp: 1e6, intDn: 5e6, uB: 0, dB: 0, oU: 0, oD: 0, lU: cI[m].offUp, lD: cI[m].offDn, name: cI[m].name, ip: cI[m].ip, hU: new Float64Array(64), hD: new Float64Array(64), hIdx: 0, ifc: cI[m].iface, onS: cI[m].onSec, zEU: 1000, zED: 2000, zUC: 6, zDC: 2 };
    }
  },
  {
    name: 'Ruijie-1.user.js',
    hook: '{ S, 锐, CONFIG, rUI, bVD, buildCSV, nM, escapeHTML, 锐计数, 画锐行 }',
    makeCI: t => ({
      '02:00:00:00:00:07': { upRate: 624 + t * 5000, dnRate: 850000 + t * 10000, iface: '5G', offUp: 1651872 * 8 + t * 5e5, offDn: 120296704 * 8 + t * 2e6, onSec: 3600 + t * 3, name: 'Device-RJ-3<5G>', ip: '192.168.110.230', rssi: -56, rate: 1440, conn: 71, ssid: 'Demo_WiFi' },
      '02:00:00:00:00:08': { upRate: 50000, dnRate: 200000, iface: '有线', offUp: 126432 * 8 + t * 1e5, offDn: 17024 * 8 + t * 1e6, onSec: 7200 + t * 3, name: 'Device-RJ-4', ip: '192.168.110.145', rssi: 0, rate: 0, conn: 12, ssid: '' }
    }),
    initS: (S, cI, hk) => {
      S.wTotUp = 2e7; S.wTotDn = 2e8; S.lTotUp = 1.5e7; S.lTotDn = 1.3e8;
      hk.锐.ov = { status: 'connected', conntrack_count: 212, conntrack_max: 32768, online_users: 7, cpuutil: '74%', runtime: 1340 };
      hk.锐.延迟 = 12.4; hk.锐.丢包 = 0; hk.锐.延迟图[0] = 12.4; hk.锐.延迟图[1] = 15.1; hk.锐.延迟点数 = 2; hk.锐.连接比 = 100 / 83; hk.锐.信道文 = '5.3G 信道60 占用12%';
      for (const m in cI) S.cls[m] = { intUp: 1e6, intDn: 5e6, uB: 0, dB: 0, oU: 0, oD: 0, lU: cI[m].offUp, lD: cI[m].offDn, name: cI[m].name, ip: cI[m].ip, hU: new Float64Array(64), hD: new Float64Array(64), hIdx: 0, ifc: cI[m].iface, onS: cI[m].onSec, zEU: 1000, zED: 2000, zUC: 6, zDC: 2 };
    },
    extraAssert: (doc, hk) => {
      const st = doc.getElementById('gb-rj-st')?.textContent;
      if (st !== '正常上网') throw new Error(`Ruijie #gb-rj-st unexpected: ${st}`);
      const c1 = hk.锐计数('k1', '1000', 1000), c2 = hk.锐计数('k1', '2000', 2000);
      if (c2 !== c1 + 8000) throw new Error(`Ruijie 锐计数 mismatch: ${c1} -> ${c2}`);
    }
  },
  {
    name: 'Tenda-1.user.js',
    hook: '{ S, CONFIG, rUI, bVD, buildCSV, nM, escapeHTML, gPSvg }',
    makeCI: t => ({
      '02:00:00:00:00:31': { upRate: 120000 + t * 5000, dnRate: 850000 + t * 10000, iface: '5G', onSec: 3600 + t * 3, name: 'Device-TD-1<5G>', ip: '192.168.0.102', rssi: -55, rate: 1201, vendor: '' },
      '02:00:00:00:00:32': { upRate: 50000, dnRate: 200000, iface: 'wire', onSec: 7200 + t * 3, name: 'Device-TD-2', ip: '192.168.0.105', rssi: 0, rate: 1000, vendor: 'Vendor-LAN' }
    }),
    initS: (S, cI) => {
      S.wTotUp = 2e7; S.wTotDn = 2e8;
      S.pI = { ports: [{ name: 'wan', connected: true, portSpeedType: 2 }, { name: 'lan', connected: true, portSpeedType: 1 }] };
      for (const m in cI) S.cls[m] = { intUp: 1e6 + 5e4, intDn: 5e6 + 1e5, onS: cI[m].onSec, name: cI[m].name, ip: cI[m].ip, hU: new Float64Array(128), hD: new Float64Array(128), hIdx: 0, zEU: 1000, zED: 2000, zUC: 6, zDC: 2 };
    },
    callRUI: (hk, wU, wD, sU, sD, cI, t) => hk.rUI(wU, wD, sU, sD, cI, (t & 1) === 0),
    extraAssert: doc => {
      const row = doc.getElementById('gb-phys-row');
      const data = doc.getElementById('gb-phys-data');
      if (!row || row.style.display !== 'flex' || !data?.innerHTML.includes('2.5GE')) {
        throw new Error(`Tenda #gb-phys-row failed after rebuild! display=${row?.style.display}`);
      }
    }
  },
  {
    name: 'TP-L1.user.js',
    hook: '{ S, CONFIG, rUI, bVD, buildCSV, nM, escapeHTML }',
    makeCI: t => ({
      '02:00:00:00:00:0a': { upRate: 160000 + t * 5000, dnRate: 95512 + t * 10000, iface: 'eth1', offUp: 1e7, offDn: 9e7, onSec: 33329 + t * 3, name: 'Device-TP-2', ip: '192.168.8.3' },
      '02:00:00:00:00:0b': { upRate: 612664, dnRate: 576232, iface: 'wl1', offUp: 5e6, offDn: 4e7, onSec: 439 + t * 3, name: 'Device-TP-3<5G>', ip: '192.168.8.4' }
    }),
    initS: (S, cI) => {
      S.wTotUp = 2e7; S.wTotDn = 2e8;
      for (const m in cI) S.cls[m] = { intUp: 1e6, intDn: 5e6, onS: cI[m].onSec, name: cI[m].name, ip: cI[m].ip, hU: new Float64Array(128), hD: new Float64Array(128), hIdx: 0, zEU: 1000, zED: 2000, zUC: 6, zDC: 2 };
    }
  }
];

for (const b of standardBrands) {
  for (const layout of [0, 1, 2]) {
    const { ctx, flushRAF, errors, document } = createEnv();
    const raw = fs.readFileSync(path.join(rootDir, b.name), 'utf8');
    vm.runInNewContext(injectHook(raw, b.hook), ctx, { filename: b.name });
    const hk = ctx.__smoke;
    hk.CONFIG.uiLayout = layout;
    const ol = document.createElement('div'); ol.id = 'gege-global-overlay'; ol.style.display = 'block';
    document.body.appendChild(ol);
    let cI = b.makeCI(0);
    const firstMac = Object.keys(cI)[0];
    b.initS(hk.S, cI, hk);
    await hk.bVD(ol, cI);
    flushRAF();

    for (let t = 0; t < 10; t++) {
      ctx._now = 2000 + t * 3000;
      cI = b.makeCI(t);
      if (b.callRUI) b.callRUI(hk, 200000 + t * 10000, 1200000 + t * 20000, 170000 + t * 5000, 1050000 + t * 10000, cI, t);
      else hk.rUI(200000 + t * 10000, 1200000 + t * 20000, 170000 + t * 5000, 1050000 + t * 10000, cI);
      flushRAF();
    }

    await hk.bVD(ol, cI);
    flushRAF();
    for (let t = 10; t < 12; t++) {
      ctx._now = 2000 + t * 3000;
      if (b.callRUI) b.callRUI(hk, 300000, 1500000, 220000, 1300000, cI, t);
      else hk.rUI(300000, 1500000, 220000, 1300000, cI);
      flushRAF();
    }

    const wanTxt = document.getElementById('gb-wan-up-bytes')?.textContent || '';
    if (!wanTxt.includes('🔼')) throw new Error(`${b.name} (layout=${layout}) missing #gb-wan-up-bytes`);
    const items = ol.getElementsByClassName('gege-list-item');
    if (items.length !== 2) throw new Error(`${b.name} (layout=${layout}) expected 2 cards, got ${items.length}`);
    const valTxt = items[0].querySelector('.zte-bar-up .v-val')?.textContent || '';
    if (!valTxt.includes('🔼')) throw new Error(`${b.name} (layout=${layout}) card .v-val empty after rebuild`);
    if (hk.escapeHTML('a<b>&"c\'') !== 'a&lt;b&gt;&amp;&quot;c&#39;') throw new Error(`${b.name} escapeHTML broken`);
    if (hk.nM('02-00-00-00-00-FF') !== '02:00:00:00:00:ff') throw new Error(`${b.name} nM broken`);
    if (hk.buildCSV && !hk.buildCSV().includes(firstMac)) throw new Error(`${b.name} buildCSV missing device`);
    if (b.extraAssert) b.extraAssert(document, hk);
    if (errors.length) throw new Error(`${b.name} console.error: ${errors.join('; ')}`);
  }
  results.push(`[SMOKE OK] ${b.name} (layouts 0/1/2 + 12 frames + rebuild)`);
}

// ======== [2] 真实报文结构端到端解析链路（rSD）测试 ========

// 2a. Huawei-1 真实 /api/ntwk/wan + /api/system/HostInfo 报文解析（含 Active=false 过滤）
{
  const { ctx, flushRAF, errors, document } = createEnv();
  const raw = fs.readFileSync(path.join(rootDir, 'Huawei-1.user.js'), 'utf8');
  vm.runInNewContext(injectHook(raw, '{ S, rSD, setLCxt: v => { lCxt = v; } }'), ctx, { filename: 'Huawei-1.user.js' });
  const ol = document.createElement('div'); ol.id = 'gege-global-overlay'; ol.style.display = 'block';
  document.body.appendChild(ol);
  for (let i = 0; i < 6; i++) {
    ctx._now = 2000 + i * 3000;
    const wanTxt = JSON.stringify({ UpBandwidth: 244 + i * 10, DownBandwidth: 39173 + i * 200, AccessStatus: 'Up', WanType: 'IP_Routed' });
    ctx.__smoke.setLCxt(JSON.stringify([
      { MACAddress: '02:00:00:00:00:01', IPAddress: '192.168.3.4', Active: true, UpRate: 17 + i, DownRate: 4 + i * 5, TxKBytes: String(128529 + i * 100), RxKBytes: String(2874691 + i * 500), ActualName: 'Device-HW-1', HostName: 'host-hw-1', InterfaceType: '5GHz', Layer2Interface: 'SSID5', AccessRecord: '2026-06-25 19:10:33#1#1', VendorClassID: 'Vendor-1', rate: 1921, rssi: 50 },
      { MACAddress: '02:00:00:00:00:02', IPAddress: '192.168.3.5', Active: true, UpRate: 24, DownRate: 48, TxKBytes: String(11157 + i * 50), RxKBytes: String(1721596 + i * 300), ActualName: 'Device-HW-2', HostName: 'host-hw-2', InterfaceType: '5GHz', Layer2Interface: 'SSID5', AccessRecord: '2026-06-25 19:56:54#1#1', VendorClassID: 'Vendor-2', rate: 1921, rssi: 48 },
      { MACAddress: '02:00:00:00:00:03', IPAddress: '192.168.3.3', Active: false, UpRate: 22, DownRate: 260, TxKBytes: '0', RxKBytes: '0', ActualName: 'Device-HW-3', HostName: 'host-hw-3', InterfaceType: '2.4GHz', Layer2Interface: 'SSID1', AccessRecord: '2026-06-25 19:05:41#1#1', VendorClassID: 'Vendor-3', rate: 154, rssi: 58 }
    ]));
    await ctx.__smoke.rSD(wanTxt, ctx._now, ctx._now);
    flushRAF();
  }
  if (Object.keys(ctx.__smoke.S.cls).length !== 2) throw new Error('Huawei rSD Active filter failed');
  if (errors.length) throw new Error(`Huawei rSD errors: ${errors.join('; ')}`);
  results.push('[SMOKE OK] Huawei-1.user.js rSD() HostInfo+WAN pipeline (6 ticks)');
}

// 2b. Ruijie-1 真实 overview + user_list 报文解析（含 4 台 192.168.110.x 终端与 BigInt 计数）
{
  const { ctx, flushRAF, errors, document } = createEnv();
  const raw = fs.readFileSync(path.join(rootDir, 'Ruijie-1.user.js'), 'utf8');
  vm.runInNewContext(injectHook(raw, '{ S, rSD }'), ctx, { filename: 'Ruijie-1.user.js' });
  const ol = document.createElement('div'); ol.id = 'gege-global-overlay'; ol.style.display = 'block';
  document.body.appendChild(ol);
  for (let i = 0; i < 6; i++) {
    ctx._now = 2000 + i * 1000;
    const ovD = { status: 'connected', up_rate: 1088926 + i * 10000, down_rate: 32076942 + i * 50000, conntrack_count: 212 + i, conntrack_max: 32768, online_users: 4, cpuutil: '74%', runtime: 1340 + i };
    const ulD = { code: '0', list: [
      { mac: '02:00:00:00:00:05', userIp: '192.168.110.210', name: 'Device-RJ-1', hostName: 'host-rj-1', connectType: 'wireless', ssid: 'Demo_WiFi', band: '5G', channel: '60', onlinetime: '2026-10-12 21:19:18', flowUp: String(i * 4000), flowDown: String(i * 12000), up: String(400544 + i * 500), down: String(487488 + i * 1500), rssi: '-60', rxrate: '780M', flow_cnt: '1' },
      { mac: '02:00:00:00:00:06', userIp: '192.168.110.27', name: 'Device-RJ-2', hostName: 'host-rj-2', connectType: 'wireless', ssid: 'Demo_WiFi', band: '2.4G', channel: '6', onlinetime: '2026-10-12 21:17:22', flowUp: '0', flowDown: '0', up: '105056', down: '26432', rssi: '-65', rxrate: '52M', flow_cnt: '1' },
      { mac: '02:00:00:00:00:07', userIp: '192.168.110.230', name: 'Device-RJ-3', hostName: 'host-rj-3', connectType: 'wireless', ssid: 'Demo_WiFi', band: '5G', channel: '60', onlinetime: '2026-10-12 21:35:47', flowUp: String(624 + i * 2000), flowDown: String(i * 80000), up: String(1651872 + i * 1000), down: String(120296704 + i * 10000), rssi: '-56', rxrate: '1440M', flow_cnt: '71' },
      { mac: '02:00:00:00:00:08', userIp: '192.168.110.145', name: 'Device-RJ-4', hostName: 'host-rj-4', connectType: 'wireless', ssid: 'Demo_WiFi', band: '2.4G', channel: '6', onlinetime: '2026-10-12 21:22:00', flowUp: '0', flowDown: '0', up: '126432', down: '17024', rssi: '-33', rxrate: '65M', flow_cnt: '1' }
    ] };
    await ctx.__smoke.rSD(ovD, ulD, ctx._now);
    flushRAF();
  }
  if (Object.keys(ctx.__smoke.S.cls).length !== 4) throw new Error('Ruijie rSD failed to parse 4 devices');
  if (errors.length) throw new Error(`Ruijie rSD errors: ${errors.join('; ')}`);
  results.push('[SMOKE OK] Ruijie-1.user.js rSD() overview+user_list pipeline (6 ticks)');
}

// 2c. Mi-WiFi_RD 真实 devicelist + status 报文解析
{
  const { ctx, flushRAF, errors, document } = createEnv(c => {
    let seq = 0;
    c.fetch = async url => {
      seq++;
      const s = String(url);
      if (s.includes('devicelist')) {
        return { ok: true, json: async () => ({ code: 0, list: [
          { mac: '02:00:00:00:00:21', name: 'Device-MI-1', type: 2, isap: 0, ip: [{ ip: '192.168.31.10' }], statistics: { upspeed: 12000 + seq * 100, downspeed: 95000 + seq * 500, online: 3600 + seq * 3 } },
          { mac: '02:00:00:00:00:22', name: 'Device-MI-2', type: 0, isap: 0, ip: [{ ip: '192.168.31.11' }], statistics: { upspeed: 3000, downspeed: 40000, online: 7200 + seq * 3 } }
        ] }) };
      }
      if (s.includes('misystem/status')) {
        return { ok: true, json: async () => ({
          wan: { upload: 1e7 + seq * 1e5, download: 8e7 + seq * 5e5, upspeed: 15000, downspeed: 135000 },
          dev: [
            { mac: '02:00:00:00:00:21', upload: 5e6 + seq * 5e4, download: 5e7 + seq * 3e5, upspeed: 12000, downspeed: 95000, online: 3600 },
            { mac: '02:00:00:00:00:22', upload: 2e6 + seq * 1e4, download: 2e7 + seq * 1e5, upspeed: 3000, downspeed: 40000, online: 7200 }
          ]
        }) };
      }
      return { ok: false, json: async () => ({}) };
    };
  });
  const raw = fs.readFileSync(path.join(rootDir, 'Mi-WiFi_RD.user.js'), 'utf8');
  vm.runInNewContext(injectHook(raw, '{ S, rSD }'), ctx, { filename: 'Mi-WiFi_RD.user.js' });
  const ol = document.createElement('div'); ol.id = 'gege-global-overlay'; ol.style.display = 'block';
  document.body.appendChild(ol);
  for (let i = 0; i < 6; i++) { ctx._now = 2000 + i * 3000; await ctx.__smoke.rSD(); flushRAF(); }
  if (Object.keys(ctx.__smoke.S.cls).length !== 2) throw new Error('Mi-WiFi_RD rSD failed to parse 2 devices');
  if (errors.length) throw new Error(`Mi-WiFi_RD rSD errors: ${errors.join('; ')}`);
  results.push('[SMOKE OK] Mi-WiFi_RD.user.js rSD() devicelist+status pipeline (6 ticks)');
}

// 2d. TP-L1 真实 hosts_info + network.wan_status 报文解析（192.168.8.2..4）
{
  const { ctx, flushRAF, errors, document } = createEnv(c => {
    let seq = 0;
    c.__tpStok = 'demo0123456789abcdef';
    c.fetch = async (url, init) => {
      seq++;
      const body = String(init?.body || '');
      const resp = { error_code: 0 };
      if (body.includes('online_host')) {
        resp.hosts_info = { online_host: [
          { host_info_1: { mac: '02-00-00-00-00-09', ip: '192.168.8.2', hostname: 'Device-TP-1', type: '0', wifi_mode: '0', up_speed: String(seq * 500), down_speed: String(seq * 1000), online_time: '33329', is_mesh: '0' } },
          { host_info_2: { mac: '02-00-00-00-00-0a', ip: '192.168.8.3', hostname: 'Device-TP-2', type: '0', wifi_mode: '0', up_speed: String(20000 + seq * 200), down_speed: String(11939 + seq * 300), online_time: '33329', is_mesh: '0' } },
          { host_info_3: { mac: '02-00-00-00-00-0b', ip: '192.168.8.4', hostname: 'Device-TP-3', type: '1', wifi_mode: '1', up_speed: String(76583 + seq * 500), down_speed: String(72029 + seq * 800), online_time: '439', is_mesh: '0' } }
        ] };
      }
      if (body.includes('wan_status')) {
        resp.network = { wan_status: { link_status: 1, up_speed: 93 + seq * 2, down_speed: 81 + seq * 5 } };
      }
      return { ok: true, json: async () => resp };
    };
  });
  const raw = fs.readFileSync(path.join(rootDir, 'TP-L1.user.js'), 'utf8');
  vm.runInNewContext(injectHook(raw, '{ S, rSD }'), ctx, { filename: 'TP-L1.user.js' });
  const ol = document.createElement('div'); ol.id = 'gege-global-overlay'; ol.style.display = 'block';
  document.body.appendChild(ol);
  for (let i = 0; i < 6; i++) { ctx._now = 2000 + i * 3000; await ctx.__smoke.rSD(); flushRAF(); }
  if (Object.keys(ctx.__smoke.S.cls).length !== 3) throw new Error('TP-L1 rSD failed to parse 3 devices');
  if (errors.length) throw new Error(`TP-L1 rSD errors: ${errors.join('; ')}`);
  results.push('[SMOKE OK] TP-L1.user.js rSD() hosts_info+wan_status pipeline (6 ticks)');
}

// 2e. ZTE-ONU-E8-CMCC1 光猫解析与渲染测试
{
  const { ctx, flushRAF, errors, document } = createEnv(c => { c.location.pathname = '/start.ghtml'; });
  const raw = fs.readFileSync(path.join(rootDir, 'ZTE-ONU-E8-CMCC1.user.js'), 'utf8');
  vm.runInNewContext(injectHook(raw, '{ S, esc, kvRows, render }'), ctx, { filename: 'ZTE-ONU-E8-CMCC1.user.js' });
  const hk = ctx.__smoke;
  if (hk.esc('a<b>&"c\'') !== 'a&lt;b&gt;&amp;&quot;c&#39;') throw new Error('CMCC1 esc broken');
  const kvs = hk.kvRows('<tr><td class="tdleft">状态</td><td class="tdright"><b>已连接</b></td></tr><tr><td class="tdleft">x</td><td class="tdright"><scr<script>ipt>ok</td></tr>');
  if (kvs[0]?.[0] !== '状态' || kvs[0]?.[1] !== '已连接' || kvs[1]?.[1].includes('<script')) throw new Error('CMCC1 kvRows broken');
  document.getElementById('bro-ont-ov').style.display = 'flex';
  hk.S.tick = 5; hk.S.wanName = 'Internet'; hk.S.wanUp = 500000; hk.S.wanDn = 2400000;
  hk.S.devs.set('02:00:00:00:00:41', { mac: '02:00:00:00:00:41', name: 'Device-ONT-1', ip: '192.168.1.2', band: '5G', iface: '5G', online: true, rssi: -50, up: 100000, dn: 800000, rawUp: 1e7, rawDn: 8e7, iu: { tot: 5e6 }, id: { tot: 4e7 }, hU: new Float64Array(64), hD: new Float64Array(64), hIdx: 0 });
  hk.S.ok = { pon: Date.now() - 2000, topo: Date.now() - 1000 };
  for (let i = 0; i < 4; i++) { hk.render(); flushRAF(); }
  if (!(document.getElementById('gb-wan-up-bytes')?.textContent || '').includes('🔼')) throw new Error('CMCC1 #gb-wan-up-bytes empty');
  if (errors.length) throw new Error(`CMCC1 console.error: ${errors.join('; ')}`);
  results.push('[SMOKE OK] ZTE-ONU-E8-CMCC1.user.js (esc + kvRows + 4 render frames)');
}

console.log(results.join('\n'));
console.log(`All ${results.length} runtime smoke suites passed.`);