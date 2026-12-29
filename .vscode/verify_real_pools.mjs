import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 用内置脱敏真实抓包池（.vscode/bro_sanitized_pools.json）回放验证 Bro-Stat 全部 7 个品牌脚本
// 用法：node .vscode/verify_real_pools.mjs [pools.json]

const __dir = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dir, '..');
const POOL_PATH = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dir, 'bro_sanitized_pools.json');
const bp = JSON.parse(fs.readFileSync(POOL_PATH, 'utf8'));

// Reverse GBK encoder built from Node's built-in TextDecoder('gbk') for H3C GBK responses
const gbkDec = new TextDecoder('gbk');
const gbkRev = new Map();
{
  const pair = new Uint8Array(2);
  for (let b1 = 0x81; b1 <= 0xfe; b1++) {
    pair[0] = b1;
    for (let b2 = 0x40; b2 <= 0xfe; b2++) {
      if (b2 === 0x7f) continue;
      pair[1] = b2;
      const ch = gbkDec.decode(pair);
      if (ch.length === 1 && ch !== '\uFFFD' && !gbkRev.has(ch)) gbkRev.set(ch, [b1, b2]);
    }
  }
}
function encodeGBK(str) {
  const out = [];
  for (const ch of String(str)) {
    const code = ch.charCodeAt(0);
    if (code < 0x80) out.push(code);
    else {
      const p = gbkRev.get(ch);
      if (p) out.push(p[0], p[1]);
      else out.push(0x3f);
    }
  }
  return new Uint8Array(out).buffer;
}

function createEnv({ href = 'http://192.168.1.1/', fetchImpl, preMount = null }) {
  let fakeNow = 100000;
  let fakeDateNow = 1782000000000;
  const errors = [], warns = [], timers = [], intervals = [], rafs = [];
  let nextTimerId = 1;
  const gmStore = Object.create(null);
  const byId = new Map();

  class MockClassList {
    constructor(el) { this.el = el; this.set = new Set(); }
    _sync() { this.el._className = [...this.set].join(' '); }
    add(...c) { c.forEach(x => x && this.set.add(x)); this._sync(); }
    remove(...c) { c.forEach(x => this.set.delete(x)); this._sync(); }
    toggle(c, f) { const on = f === undefined ? !this.set.has(c) : !!f; if (on) this.set.add(c); else this.set.delete(c); this._sync(); return on; }
    contains(c) { return this.set.has(c); }
  }

  class MockElement {
    constructor(tag = 'div') {
      this.tagName = tag.toUpperCase();
      this.nodeType = tag === '#text' ? 3 : 1;
      this.children = []; this.parentNode = null;
      this.attributes = Object.create(null); this.dataset = Object.create(null);
      this.style = { cssText: '', setProperty(k, v) { this[k] = v; }, removeProperty(k) { delete this[k]; } };
      this.classList = new MockClassList(this);
      this.listeners = Object.create(null);
      this._id = ''; this._className = ''; this._innerHTML = ''; this._textContent = '';
      this.value = ''; this.checked = false; this.disabled = false;
      this.offsetWidth = 800; this.offsetHeight = 600; this.clientWidth = 800; this.clientHeight = 600;
      this.width = 400; this.height = 112; this.scrollTop = 0; this.scrollLeft = 0;
    }
    get nodeValue() { return this.nodeType === 3 ? this._textContent : null; }
    set nodeValue(v) { if (this.nodeType === 3) this._textContent = String(v ?? ''); }
    get data() { return this._textContent; }
    set data(v) { this._textContent = String(v ?? ''); }
    get id() { return this._id; }
    set id(v) {
      if (this._id && byId.get(this._id) === this) byId.delete(this._id);
      this._id = String(v || '');
      if (this._id) byId.set(this._id, this);
    }
    get className() { return this._className; }
    set className(v) { this._className = String(v || ''); this.classList.set = new Set(this._className.split(/\s+/).filter(Boolean)); }
    get childNodes() { return this.children; }
    get firstChild() { return this.children[0] || null; }
    get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
    get lastChild() { return this.children[this.children.length - 1] || null; }
    get isConnected() {
      let cur = this;
      while (cur) { if (cur === doc.documentElement || cur === doc.body || cur === doc.head) return true; cur = cur.parentNode; }
      return false;
    }
    getContext() {
      return {
        clearRect() {}, fillRect() {}, strokeRect() {}, rect() {}, clip() {}, arc() {},
        beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {}, bezierCurveTo() {},
        stroke() {}, fill() {}, save() {}, restore() {},
        scale() {}, translate() {}, setTransform() {}, setLineDash() {},
        createLinearGradient: () => ({ addColorStop() {} }),
        fillText() {}, measureText: () => ({ width: 20 }),
      };
    }
    _unregisterTree(node) { if (node._id && byId.get(node._id) === node) byId.delete(node._id); for (const c of node.children) this._unregisterTree(c); }
    _registerTree(node) { if (node._id) byId.set(node._id, node); for (const c of node.children) this._registerTree(c); }
    appendChild(child) {
      if (!child) return child;
      if (child.nodeType === 11) { for (const c of [...child.children]) this.appendChild(c); child.children.length = 0; return child; }
      if (child.parentNode) child.parentNode.removeChild(child);
      child.parentNode = this; this.children.push(child); this._registerTree(child); return child;
    }
    insertBefore(child, ref) {
      if (!ref) return this.appendChild(child);
      if (child.parentNode) child.parentNode.removeChild(child);
      const idx = this.children.indexOf(ref);
      child.parentNode = this;
      if (idx === -1) this.children.push(child); else this.children.splice(idx, 0, child);
      this._registerTree(child); return child;
    }
    removeChild(child) {
      const idx = this.children.indexOf(child);
      if (idx !== -1) { this.children.splice(idx, 1); child.parentNode = null; this._unregisterTree(child); }
      return child;
    }
    remove() { if (this.parentNode) this.parentNode.removeChild(this); }
    replaceChildren(...nodes) { for (const c of [...this.children]) this.removeChild(c); for (const n of nodes) if (typeof n !== 'string') this.appendChild(n); }
    append(...nodes) { for (const n of nodes) if (n && typeof n !== 'string') this.appendChild(n); }
    prepend(...nodes) { for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i] && typeof nodes[i] !== 'string') this.insertBefore(nodes[i], this.children[0] || null); }
    cloneNode(deep) {
      const c = new MockElement(this.tagName);
      c._className = this._className; c.classList.set = new Set(this.classList.set);
      c._innerHTML = this._innerHTML; c._textContent = this._textContent;
      if (deep) for (const ch of this.children) c.appendChild(ch.cloneNode(true));
      return c;
    }
    setAttribute(k, v) {
      const s = String(v); this.attributes[k] = s;
      if (k === 'id') this.id = s;
      else if (k === 'class') this.className = s;
      else if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = s;
    }
    getAttribute(k) { return k === 'id' ? (this._id || null) : k === 'class' ? (this._className || null) : (k in this.attributes ? this.attributes[k] : null); }
    removeAttribute(k) { delete this.attributes[k]; }
    hasAttribute(k) { return k in this.attributes; }
    addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
    removeEventListener(ev, fn) { if (this.listeners[ev]) this.listeners[ev] = this.listeners[ev].filter(f => f !== fn); }
    dispatchEvent(ev) {
      ev.target ||= this; ev.currentTarget = this; ev.preventDefault ||= () => {}; ev.stopPropagation ||= () => {};
      for (const fn of (this.listeners[ev.type] || [])) fn.call(this, ev);
      if (this['on' + ev.type]) this['on' + ev.type].call(this, ev);
      return true;
    }
    click() { this.dispatchEvent({ type: 'click', target: this }); }
    getBoundingClientRect() { return { top: 0, left: 0, right: 800, bottom: 600, width: 800, height: 600 }; }
    contains(other) { let cur = other; while (cur) { if (cur === this) return true; cur = cur.parentNode; } return false; }
    matches(sel) {
      if (this.nodeType !== 1) return false;
      for (const part of sel.split(',').map(s => s.trim())) {
        if (!part) continue;
        const seg = part.split(/\s+/).pop();
        if (seg.startsWith('#')) { if (this._id === seg.slice(1)) return true; }
        else if (seg.startsWith('.')) { if (this.classList.contains(seg.slice(1))) return true; }
        else if (seg.includes('#')) { const [t, id] = seg.split('#'); if ((!t || this.tagName === t.toUpperCase()) && this._id === id) return true; }
        else if (seg.includes('.')) { const [t, ...cls] = seg.split('.'); if ((!t || this.tagName === t.toUpperCase()) && cls.every(c => this.classList.contains(c))) return true; }
        else if (seg.includes('[')) {
          const m = /^([a-zA-Z0-9-]*)?\[([^=\]]+)(?:=['"]?([^'"\]]+)['"]?)?\]$/.exec(seg);
          if (m && (!m[1] || this.tagName === m[1].toUpperCase()) && (m[3] === undefined ? this.getAttribute(m[2]) !== null : this.getAttribute(m[2]) === m[3])) return true;
        } else if (this.tagName === seg.toUpperCase()) return true;
      }
      return false;
    }
    closest(sel) { let cur = this; while (cur) { if (cur.matches && cur.matches(sel)) return cur; cur = cur.parentNode; } return null; }
    querySelectorAll(sel) {
      const out = [];
      const walk = n => { for (const c of n.children) { if (c.nodeType === 1 && c.matches(sel)) out.push(c); walk(c); } };
      walk(this); return out;
    }
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    getElementsByClassName(cls) {
      const want = String(cls || '').trim().split(/\s+/).filter(Boolean), out = [];
      const walk = n => { for (const c of n.children) { if (c.nodeType === 1 && want.every(w => c.classList.contains(w))) out.push(c); walk(c); } };
      walk(this); return out;
    }
    getElementsByTagName(tag) {
      const want = String(tag || '').toUpperCase(), out = [];
      const walk = n => { for (const c of n.children) { if (c.nodeType === 1 && (want === '*' || c.tagName === want)) out.push(c); walk(c); } };
      walk(this); return out;
    }
    get textContent() {
      if (this.nodeType === 3) return this._textContent;
      if (this.children.length) return this.children.map(c => c.textContent).join('');
      return this._textContent || this._innerHTML.replace(/<[^>]+>/g, '');
    }
    set textContent(v) { for (const c of [...this.children]) this.removeChild(c); this._innerHTML = ''; this._textContent = String(v ?? ''); }
    get innerText() { return this.textContent; }
    set innerText(v) { this.textContent = v; }
    get innerHTML() {
      if (this.nodeType === 3) return this._textContent;
      if (this.children.length) return this.children.map(c => c.nodeType === 3 ? c._textContent : `<${c.tagName.toLowerCase()}${c._id ? ` id="${c._id}"` : ''}${c._className ? ` class="${c._className}"` : ''}>${c.innerHTML}</${c.tagName.toLowerCase()}>`).join('');
      return this._innerHTML || this._textContent;
    }
    set innerHTML(html) {
      for (const c of [...this.children]) this.removeChild(c);
      this._textContent = ''; const s = String(html ?? ''); this._innerHTML = s;
      const tokenRe = /<(\/)?([a-zA-Z0-9-]+)([^>]*)>|([^<]+)/g, stack = [this];
      const voids = new Set(['br','hr','img','input','meta','link','path','circle','rect','line','polygon','stop']);
      let m;
      while ((m = tokenRe.exec(s)) !== null) {
        if (m[4] !== undefined) { const t = new MockElement('#text'); t._textContent = m[4]; stack[stack.length - 1].appendChild(t); continue; }
        const isClose = !!m[1], tag = m[2].toLowerCase(), attrs = m[3] || '';
        const selfClose = /\/\s*$/.test(attrs) || voids.has(tag);
        if (isClose) { for (let i = stack.length - 1; i >= 1; i--) if (stack[i].tagName.toLowerCase() === tag) { stack.length = i; break; } continue; }
        const el = new MockElement(tag), attrRe = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
        let am; while ((am = attrRe.exec(attrs)) !== null) if (am[1] !== '/') el.setAttribute(am[1], am[2] ?? am[3] ?? am[4] ?? '');
        stack[stack.length - 1].appendChild(el);
        if (!selfClose) stack.push(el);
      }
    }
    insertAdjacentHTML(_pos, html) { const tmp = new MockElement('div'); tmp.innerHTML = html; for (const c of [...tmp.children]) this.appendChild(c); }
    focus() {} blur() {} select() {}
  }

  class MockFragment extends MockElement { constructor() { super('#fragment'); this.nodeType = 11; } }

  const doc = {
    documentElement: new MockElement('html'), head: new MockElement('head'), body: new MockElement('body'),
    readyState: 'complete', hidden: false, visibilityState: 'visible', title: 'Router',
    createElement: tag => new MockElement(tag), createElementNS: (_ns, tag) => new MockElement(tag),
    createDocumentFragment: () => new MockFragment(),
    createTextNode: txt => { const e = new MockElement('#text'); e._textContent = String(txt ?? ''); return e; },
    getElementById: id => byId.get(id) || null,
    querySelector: sel => doc.documentElement.querySelector(sel),
    querySelectorAll: sel => doc.documentElement.querySelectorAll(sel),
    getElementsByClassName: cls => doc.documentElement.getElementsByClassName(cls),
    getElementsByTagName: tag => doc.documentElement.getElementsByTagName(tag),
    addEventListener: () => {}, removeEventListener: () => {},
  };
  doc.documentElement.appendChild(doc.head); doc.documentElement.appendChild(doc.body);

  const storageFactory = () => {
    const map = new Map();
    return { getItem: k => map.has(k) ? map.get(k) : null, setItem: (k, v) => map.set(k, String(v)), removeItem: k => map.delete(k), clear: () => map.clear(), get length() { return map.size; } };
  };

  class MockXHR {
    constructor() { this.readyState = 0; this.status = 0; this.responseText = ''; this.response = ''; this._headers = Object.create(null); this._listeners = Object.create(null); }
    open(method, url) { this._method = method; this._url = url; this.readyState = 1; }
    setRequestHeader(k, v) { this._headers[k] = v; }
    addEventListener(ev, fn) { (this._listeners[ev] ||= []).push(fn); }
    removeEventListener(ev, fn) { if (this._listeners[ev]) this._listeners[ev] = this._listeners[ev].filter(f => f !== fn); }
    send(body) {
      this._body = body; this.readyState = 4; this.status = 200;
      if (this._mockResponse !== undefined) { this.responseText = this._mockResponse; this.response = this._mockResponse; }
      if (this.onreadystatechange) this.onreadystatechange();
      if (this.onload) this.onload();
      for (const fn of (this._listeners.load || [])) fn.call(this);
      for (const fn of (this._listeners.readystatechange || [])) fn.call(this);
    }
  }
  class MockBlob { constructor(parts, opts) { this.parts = parts; this.type = opts?.type || ''; this.textContent = parts.join(''); } }

  const u = new URL(href);
  const loc = { href: u.href, origin: u.origin, protocol: u.protocol, host: u.host, hostname: u.hostname, pathname: u.pathname, search: u.search, hash: u.hash, reload() {} };
  const sandbox = {
    console: { log() {}, info() {}, debug() {}, warn(...a) { warns.push(a.map(String).join(' ')); }, error(...a) { errors.push(a.map(String).join(' ')); } },
    document: doc, location: loc,
    navigator: { userAgent: 'Mozilla/5.0', clipboard: { writeText: async () => {} } },
    localStorage: storageFactory(), sessionStorage: storageFactory(),
    performance: { now: () => fakeNow, timeOrigin: fakeDateNow - 100000 },
    Date: new Proxy(Date, {
      get(target, prop) { return prop === 'now' ? () => fakeDateNow : Reflect.get(target, prop); },
      construct(target, args) { return args.length === 0 ? new target(fakeDateNow) : new target(...args); },
    }),
    Math, Number, String, Array, Object, RegExp, Set, Map, JSON, Error, TypeError, RangeError,
    Promise, Symbol, BigInt, Uint8Array, Uint16Array, Uint32Array, Int32Array, Float64Array, ArrayBuffer, DataView,
    TextDecoder, TextEncoder, encodeURIComponent, decodeURIComponent, encodeURI, decodeURI, parseInt, parseFloat, isNaN, isFinite,
    atob: s => Buffer.from(s, 'base64').toString('binary'), btoa: s => Buffer.from(s, 'binary').toString('base64'),
    XMLHttpRequest: MockXHR, Blob: MockBlob,
    URL: Object.assign(URL, { createObjectURL: () => 'blob:mock', revokeObjectURL: () => {} }),
    fetch: fetchImpl,
    requestAnimationFrame: fn => { const id = nextTimerId++; rafs.push({ id, fn }); return id; },
    cancelAnimationFrame: id => { const i = rafs.findIndex(r => r.id === id); if (i !== -1) rafs.splice(i, 1); },
    setTimeout: (fn, ms = 0) => { const id = nextTimerId++; timers.push({ id, fn, due: fakeNow + ms }); return id; },
    clearTimeout: id => { const i = timers.findIndex(t => t.id === id); if (i !== -1) timers.splice(i, 1); },
    setInterval: (fn, ms = 1000) => { const id = nextTimerId++; intervals.push({ id, fn, ms, last: fakeNow }); return id; },
    clearInterval: id => { const i = intervals.findIndex(t => t.id === id); if (i !== -1) intervals.splice(i, 1); },
    addEventListener: () => {}, removeEventListener: () => {},
    matchMedia: () => ({ matches: false, addEventListener: () => {} }),
    getComputedStyle: () => ({ getPropertyValue: () => '', transitionTimingFunction: 'cubic-bezier(0.21733, 0.21733, 0.31185, 0.25216)' }),
    innerWidth: 1920, innerHeight: 1080, devicePixelRatio: 1,
    GM_getValue: (k, d) => (k in gmStore ? gmStore[k] : d), GM_setValue: (k, v) => { gmStore[k] = v; },
    GM_addStyle: css => { const s = doc.createElement('style'); s.textContent = css; doc.head.appendChild(s); return s; },
    GM_registerMenuCommand: () => {}, GM_xmlhttpRequest: () => {},
    alert: () => {}, confirm: () => true, prompt: () => '', open: () => null,
  };
  sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox; sandbox.unsafeWindow = sandbox;
  if (preMount) preMount(sandbox);

  const ctx = vm.createContext(sandbox);
  async function flushMicro(n = 10) { for (let i = 0; i < n; i++) await Promise.resolve(); }
  async function flushRAFs() {
    let guard = 0;
    while (rafs.length && guard++ < 20) {
      const batch = rafs.splice(0, rafs.length);
      for (const r of batch) { try { r.fn(fakeNow); } catch (e) { errors.push('rAF: ' + (e.stack || e)); } }
      await flushMicro();
    }
  }
  async function advance(ms) {
    fakeNow += ms; fakeDateNow += ms;
    const dueT = timers.filter(t => t.due <= fakeNow);
    for (const t of dueT) { const idx = timers.indexOf(t); if (idx !== -1) timers.splice(idx, 1); try { await t.fn(); } catch (e) { errors.push('timeout: ' + (e.stack || e)); } }
    for (const iv of [...intervals]) { if (fakeNow - iv.last >= iv.ms) { iv.last = fakeNow; try { await iv.fn(); } catch (e) { errors.push('interval: ' + (e.stack || e)); } } }
    await flushMicro(12); await flushRAFs();
  }
  function loadScript(relFile) {
    const code = fs.readFileSync(path.join(REPO, relFile), 'utf8');
    const probe = `\n;globalThis.__PROBE__ = {
      get S(){ try{return S}catch{return undefined} }, get CONFIG(){ try{return CONFIG}catch{return undefined} },
      get rSD(){ try{return rSD}catch{return undefined} }, get doSettle(){ try{return doSettle}catch{return undefined} },
      get buildCSV(){ try{return buildCSV}catch{return undefined} }, get eBET(){ try{return eBET}catch{return undefined} },
      get 锐(){ try{return 锐}catch{return undefined} }, get 刷无线信息(){ try{return 刷无线信息}catch{return undefined} },
      get 刷端口信息(){ try{return 刷端口信息}catch{return undefined} },
    };\n`;
    const idx = code.lastIndexOf('})();');
    vm.runInContext(idx !== -1 ? code.slice(0, idx) + probe + code.slice(idx) : code + probe, ctx, { filename: relFile });
  }
  return { sandbox, doc, errors, warns, advance, flushMicro, flushRAFs, loadScript };
}

function checkOverlay(doc, label) {
  const issues = [];
  const ol = doc.getElementById('gege-global-overlay');
  if (!ol) return { issues: [`[${label}] overlay missing`], items: 0, board: false };
  const text = ol.textContent || '', items = ol.getElementsByClassName('gege-list-item').length, board = !!doc.getElementById('zte-geek-board');
  if (!board) issues.push(`[${label}] board missing`);
  if (items === 0) issues.push(`[${label}] 0 device cards rendered`);
  if (/\bNaN\b|\bInfinity\b|\bundefined\b|\[object Object\]/.test(text)) {
    const m = text.match(/.{0,35}(?:\bNaN\b|\bInfinity\b|\bundefined\b|\[object Object\]).{0,35}/);
    issues.push(`[${label}] bad token in overlay: ${m ? m[0] : ''}`);
  }
  return { issues, items, board };
}

function checkCSV(probe, label) {
  if (typeof probe.buildCSV !== 'function') return [];
  const csv = probe.buildCSV();
  if (typeof csv !== 'string' || !csv.length) return [`[${label}] empty CSV`];
  if (/\bNaN\b|\bInfinity\b|\bundefined\b/.test(csv)) return [`[${label}] bad token in CSV`];
  return [];
}

const REPORT = [];
function record(name, ok, detail, issues, errors) {
  REPORT.push({ name, ok, detail, issues, errors });
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name.padEnd(20)} | ${detail}`);
  for (const i of issues) console.log('   [ISSUE]', i);
  for (const e of errors) console.log('   [ERROR]', e);
}

// 1. ASUS
async function testASUS() {
  const { traffic, clients, ports, onboard } = bp.asus;
  let ti = 0, ci = 0;
  const env = createEnv({
    href: 'http://www.asusrouter.com/index.asp',
    fetchImpl: async url => {
      const u = String(url);
      let text = '';
      if (u.includes('getTraffic.asp')) text = traffic[ti++ % traffic.length];
      else if (u.includes('update_clients.asp')) text = clients[ci++ % clients.length];
      else if (u.includes('get_port_status.cgi')) text = ports[0];
      else if (u.includes('ajax_onboarding.asp')) text = onboard[0];
      else return { ok: false, status: 404, text: async () => '' };
      return { ok: true, status: 200, text: async () => text, json: async () => JSON.parse(text) };
    },
  });
  env.loadScript('ASUS-1.user.js');
  const P = env.sandbox.__PROBE__, issues = [];
  await env.advance(1000);
  env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
  for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(3000); await env.advance(3000); issues.push(...checkOverlay(env.doc, `ASUS L${l}`).issues); }
  const devs = Object.keys(P.S.cls).length;
  if (P.doSettle) { P.doSettle(env.sandbox.Date.now()); if (P.S.wTotUp !== 0 || P.S.wTotDn !== 0) issues.push('doSettle failed'); }
  issues.push(...checkCSV(P, 'ASUS'));
  record('ASUS-1.user.js', !issues.length && !env.errors.length, `cls=${devs}, layouts=0/1/2, doSettle+CSV ok`, issues, env.errors);
}

// 2. H3C
async function testH3C() {
  const { flows, ips, wifis, basic5g, maint } = bp.h3c;
  let fi = 0, ii = 0, wi = 0;
  const env = createEnv({
    href: 'http://192.168.124.1/index.asp',
    fetchImpl: async url => {
      const u = String(url);
      let text = '';
      if (u.includes('flow_polling.asp')) text = flows[fi++ % flows.length];
      else if (u.includes('ip_statistics.asp')) text = ips[ii++ % ips.length];
      else if (u.includes('wlan_ap_client_list.asp')) text = wifis[wi++ % wifis.length];
      else if (u.includes('maintain_basic.asp')) text = maint[0];
      else if (u.includes('wlan_ap_basic_5g.asp')) text = basic5g[0];
      else return { ok: false, status: 404, text: async () => '', arrayBuffer: async () => new ArrayBuffer(0) };
      return { ok: true, status: 200, text: async () => text, arrayBuffer: async () => encodeGBK(text) };
    },
  });
  env.loadScript('H3C-TX_1801.user.js');
  const P = env.sandbox.__PROBE__, issues = [];
  env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
  if (P.刷无线信息) await P.刷无线信息();
  if (P.刷端口信息) await P.刷端口信息();
  for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(3000); await P.rSD(); await env.flushRAFs(); issues.push(...checkOverlay(env.doc, `H3C L${l}`).issues); }
  const devs = Object.keys(P.S.cls).length;
  if (P.doSettle) { P.doSettle(env.sandbox.Date.now()); if (P.S.wTotUp !== 0 || P.S.wTotDn !== 0) issues.push('doSettle failed'); }
  issues.push(...checkCSV(P, 'H3C'));
  record('H3C-TX_1801.user.js', !issues.length && !env.errors.length, `cls=${devs}, GBK+channel+ports ok`, issues, env.errors);
}

// 3. Huawei
async function testHuawei() {
  const { wans, hosts, diag1, diag2 } = bp.huawei;
  let wi = 0, hi = 0;
  const env = createEnv({
    href: 'http://192.168.3.1/html/index.html',
    fetchImpl: async url => {
      const u = String(url);
      let text = '';
      if (u.includes('/api/ntwk/wan')) text = wans[wi++ % wans.length];
      else if (u.includes('/api/system/HostInfo')) text = hosts[hi++ % hosts.length];
      else if (u.includes('diagnose_wlan_basic?type=1')) text = diag1;
      else if (u.includes('diagnose_wlan_basic?type=2')) text = diag2;
      else return { ok: false, status: 404, text: async () => '' };
      return { ok: true, status: 200, text: async () => text, json: async () => JSON.parse(text) };
    },
  });
  env.loadScript('Huawei-1.user.js');
  const P = env.sandbox.__PROBE__, issues = [];
  env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
  for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(2000); await P.eBET(true); await env.flushRAFs(); issues.push(...checkOverlay(env.doc, `Huawei L${l}`).issues); }
  const devs = Object.keys(P.S.cls).length;
  if (P.doSettle) { P.doSettle(env.sandbox.Date.now()); if (P.S.wTotUp !== 0 || P.S.wTotDn !== 0 || P.S.lwTU !== 0) issues.push('doSettle failed'); }
  issues.push(...checkCSV(P, 'Huawei'));
  record('Huawei-1.user.js', !issues.length && !env.errors.length, `cls=${devs}, layouts=0/1/2, doSettle+CSV ok`, issues, env.errors);
}

// 4. Xiaomi
async function testMi() {
  const issues = [], errors = [];
  let totalDevs = 0;
  for (const [label, pair] of [['SingleWAN', bp.xiaomi.singleWan], ['DualWAN', bp.xiaomi.dualWan]]) {
    const env = createEnv({
      href: 'http://192.168.31.1/cgi-bin/luci/;stok=00000000000000000000000000000000/web/home',
      fetchImpl: async url => {
        const u = String(url);
        if (u.includes('devicelist')) return { ok: true, status: 200, text: async () => pair.devicelist, json: async () => JSON.parse(pair.devicelist) };
        if (u.includes('status')) return { ok: true, status: 200, text: async () => pair.status, json: async () => JSON.parse(pair.status) };
        return { ok: false, status: 404, text: async () => '' };
      },
    });
    env.loadScript('Mi-WiFi_RD.user.js');
    const P = env.sandbox.__PROBE__;
    env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
    for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(3000); await P.rSD(); await env.flushRAFs(); issues.push(...checkOverlay(env.doc, `Mi-${label} L${l}`).issues); }
    totalDevs += Object.keys(P.S.cls).length;
    if (P.doSettle) P.doSettle(env.sandbox.Date.now());
    issues.push(...checkCSV(P, `Mi-${label}`));
    errors.push(...env.errors);
  }
  record('Mi-WiFi_RD.user.js', !issues.length && !errors.length, `single+dualWAN clsSum=${totalDevs}, doSettle+CSV ok`, issues, errors);
}

// 5. Ruijie
async function testRuijie() {
  const { pings, overviews, userLists, portStatus } = bp.ruijie;
  let oi = 0, ui = 0;
  const env = createEnv({
    href: 'http://192.168.110.1/cgi-bin/luci',
    fetchImpl: async (_url, init) => {
      const body = String(init?.body || '');
      let text = '{"code":0,"data":{}}';
      if (body.includes('overview')) {
        const raw = overviews[oi++ % overviews.length];
        text = body.includes('cmdArr') ? raw : JSON.stringify({ code: 0, data: (Array.isArray(JSON.parse(raw).data) ? JSON.parse(raw).data[0] : JSON.parse(raw).data) });
      } else if (body.includes('user_list')) {
        const raw = userLists[ui++ % userLists.length];
        text = body.includes('cmdArr') ? raw : JSON.stringify({ code: 0, data: (Array.isArray(JSON.parse(raw).data) ? JSON.parse(raw).data[0] : JSON.parse(raw).data) });
      } else if (body.includes('port_status') && portStatus.length) text = portStatus[0];
      return { ok: true, status: 200, text: async () => text, json: async () => JSON.parse(text) };
    },
  });
  env.loadScript('Ruijie-1.user.js');
  const P = env.sandbox.__PROBE__, issues = [];
  for (let k = 0; k < Math.min(4, pings.length); k++) {
    const x = new env.sandbox.XMLHttpRequest();
    x.open('POST', '/cgi-bin/luci/api/system?auth=00000000000000000000000000000000');
    x._mockResponse = pings[k]; x.send('{"method":"ping","params":null}');
    await env.advance(1000);
  }
  env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
  for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(3000); await env.advance(3000); issues.push(...checkOverlay(env.doc, `Ruijie L${l}`).issues); }
  const devs = Object.keys(P.S.cls).length;
  if (P.doSettle) { P.doSettle(env.sandbox.Date.now()); if (P.S.lwTU !== 0) issues.push('doSettle lwTU not zero'); }
  issues.push(...checkCSV(P, 'Ruijie'));
  record('Ruijie-1.user.js', !issues.length && !env.errors.length, `cls=${devs}, layouts=0/1/2, doSettle+CSV ok`, issues, env.errors);
}

// 6. Tenda
async function testTenda() {
  const { frames } = bp.tenda;
  let fi = 0;
  const env = createEnv({
    href: 'http://tendawifi.com/#/status',
    fetchImpl: async () => ({ ok: true, status: 200, text: async () => '{}' }),
    preMount: sb => {
      const app = sb.document.createElement('div');
      app.id = 'app';
      app.__vue__ = {
        $getData: async params => {
          const f = frames[fi % frames.length];
          if (String(params.modules).includes('wanStatus') || String(params.modules).includes('deviceList')) fi++;
          const out = {};
          for (const mod of String(params.modules || '').split(',')) if (f[mod] !== undefined) out[mod] = f[mod];
          return out;
        },
      };
      sb.document.body.appendChild(app);
    },
  });
  env.loadScript('Tenda-1.user.js');
  const P = env.sandbox.__PROBE__, issues = [];
  env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
  for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(3000); await P.rSD(true, true); await env.flushRAFs(); issues.push(...checkOverlay(env.doc, `Tenda L${l}`).issues); }
  const devs = Object.keys(P.S.cls).length;
  if (P.doSettle) { P.doSettle(env.sandbox.Date.now()); if (P.S.wTotUp !== 0 || P.S.wTotDn !== 0) issues.push('doSettle failed'); }
  issues.push(...checkCSV(P, 'Tenda'));
  record('Tenda-1.user.js', !issues.length && !env.errors.length, `cls=${devs}, frames=${frames.length}, doSettle+CSV ok`, issues, env.errors);
}

// 7. TP-Link
async function testTPLink() {
  const { wanResps, hostResps, portResp } = bp.tplink;
  let wi = 0, hi = 0;
  const env = createEnv({
    href: 'http://tplogin.cn/#stok=00000000000000000000000000000000',
    fetchImpl: async (_url, init) => {
      const body = JSON.parse(init?.body || '{}');
      const merged = { error_code: 0 };
      if (body.network) Object.assign(merged, JSON.parse(wanResps[wi++ % wanResps.length]));
      if (body.hosts_info) merged.hosts_info = JSON.parse(hostResps[hi++ % hostResps.length]).hosts_info;
      if (body.port_manage && portResp) merged.port_manage = JSON.parse(portResp).port_manage;
      const text = JSON.stringify(merged);
      return { ok: true, status: 200, text: async () => text, json: async () => merged };
    },
  });
  env.loadScript('TP-L1.user.js');
  const x = new env.sandbox.XMLHttpRequest();
  x.open('POST', '/stok=00000000000000000000000000000000/ds');
  x._mockResponse = wanResps[0]; x.send('{"network":{"name":["wan_status"]},"method":"get"}');
  await env.advance(100);
  const P = env.sandbox.__PROBE__, issues = [];
  env.sandbox.gegeTogglePanel(true); await env.flushMicro(); await env.flushRAFs();
  for (const l of [0, 1, 2]) { P.CONFIG.uiLayout = l; env.sandbox.gegeForceUIRedraw = true; await env.advance(3000); await P.rSD(); await env.flushRAFs(); issues.push(...checkOverlay(env.doc, `TP-Link L${l}`).issues); }
  const devs = Object.keys(P.S.cls).length;
  if (P.doSettle) { P.doSettle(env.sandbox.Date.now()); if (P.S.wTotUp !== 0 || P.S.wTotDn !== 0) issues.push('doSettle failed'); }
  issues.push(...checkCSV(P, 'TP-Link'));
  record('TP-L1.user.js', !issues.length && !env.errors.length, `cls=${devs}, layouts=0/1/2, doSettle+CSV ok`, issues, env.errors);
}

await testASUS();
await testH3C();
await testHuawei();
await testMi();
await testRuijie();
await testTenda();
await testTPLink();

const failed = REPORT.filter(r => !r.ok);
console.log(`\n=== Bro-Stat 脱敏真实池全量回放：${REPORT.length - failed.length}/${REPORT.length} 通过 ===`);
if (failed.length) process.exit(1);
