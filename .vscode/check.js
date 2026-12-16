const fs = require('fs');
const vm = require('vm');
const { spawnSync } = require('child_process');

const files = fs.readdirSync('.').filter(f => f.endsWith('.user.js')).sort();
for (const f of files) {
  new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f });
  console.log('[V8 OK]', f);
}
console.log(`All ${files.length} scripts passed V8 syntax check.`);

// 静态作用域校验：依赖 oxlint 检查真实未定义变量与未用绑定（过滤浏览器/油猴全局白名单）
const OK_GLOBALS = new Set([
  'window', 'document', 'navigator', 'location', 'performance', 'console', 'fetch',
  'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'requestAnimationFrame',
  'cancelAnimationFrame', 'getComputedStyle', 'matchMedia', 'sessionStorage', 'localStorage',
  'TextDecoder', 'BigInt', 'globalThis', 'unsafeWindow', 'GM_getValue', 'GM_setValue',
  'GM_deleteValue', 'GM_info', 'GM_registerMenuCommand', 'GM_xmlhttpRequest', 'GM_addStyle',
  'XMLHttpRequest', 'URL', 'Blob', 'DOMParser', 'MutationObserver', 'IntersectionObserver',
  'AbortController', 'FormData', 'URLSearchParams', 'Event', 'CustomEvent', 'HTMLElement', 'Node'
]);

const oxArgs = ['--format', 'json', '-A', 'all', '-D', 'eslint/no-undef', '-D', 'eslint/no-unused-vars', ...files];
const res = process.platform === 'win32'
  ? spawnSync('cmd.exe', ['/d', '/s', '/c', 'oxlint', ...oxArgs], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 })
  : spawnSync('oxlint', oxArgs, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });

if (res.error) {
  console.log('[oxlint skipped]', res.error.message);
} else {
  const data = JSON.parse(res.stdout || '{"diagnostics":[]}');
  const issues = [];
  for (const d of data.diagnostics || []) {
    const m = d.message.match(/'([^']+)'/);
    if (d.code === 'eslint(no-undef)' && m && OK_GLOBALS.has(m[1])) continue;
    issues.push(`${d.filename}:${d.labels?.[0]?.span?.line ?? '?'} [${d.code}] ${d.message}`);
  }
  if (issues.length) {
    console.error('[oxlint FAIL]\n' + issues.join('\n'));
    process.exit(1);
  }
  console.log(`[oxlint OK] 0 real no-undef / no-unused-vars across ${files.length} scripts.`);
}
