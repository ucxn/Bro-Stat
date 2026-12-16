import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 热路径性能隐患与废物变量扫描器（v2）
// 用法：node .vscode/hunt_wasteful_vars.mjs [自定义文件或目录...]
// 不传参数时默认扫描 Reserved/*.part.js、Source/*.user.js 与根目录独立脚本。

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function scanFile(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  const lines = src.split(/\r?\n/);
  const findings = [];
  let inBlockComment = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();
    const ln = i + 1;

    if (inBlockComment) {
      if (trimmed.includes('*/')) inBlockComment = false;
      continue;
    }
    if (trimmed.startsWith('/*')) {
      if (!trimmed.includes('*/')) inBlockComment = true;
      continue;
    }
    if (!trimmed || trimmed.startsWith('//')) continue;

    // 剥掉行尾注释（跳过含引号/正则的复杂行，防止误吞）
    const line = /['"`/]/.test(raw) ? raw : raw.replace(/\/\/.*$/, '');

    if (/setLineDash\(\s*\[/.test(line)) findings.push(`  [HOT-DASH] L${ln}: ${trimmed.slice(0, 110)}`);
    if (/\.replace\(\s*\/\[&<>'"\]\/g\s*,/.test(line)) findings.push(`  [HOT-ESC]  L${ln}: ${trimmed.slice(0, 110)}`);
    if (/Math\.max\(\s*\.\.\./.test(line)) findings.push(`  [HOT-SPREAD] L${ln}: ${trimmed.slice(0, 110)}`);
    if (/Object\.values\(/.test(line) && /^\s{4,}/.test(raw)) findings.push(`  [HOT-VALS] L${ln}: ${trimmed.slice(0, 110)}`);
    if (/for\s*\(\s*let\s+\w+\s+in\b/.test(line)) findings.push(`  [FOR-LET]  L${ln}: ${trimmed.slice(0, 110)}`);
    if (/(?:const|let)\s+\w+\s*=\s*cache\.\w+\s*\?\?=/.test(line)) findings.push(`  [R1-CACHE] L${ln}: ${trimmed.slice(0, 110)}`);
    if (/Object\.keys\([^)]+\)/.test(line) && !/\baM\b/.test(line)) {
      if (/\.(length|forEach|sort|map|reduce)/.test(line)) {
        findings.push(`  [R3-KEYS]  L${ln}: ${trimmed.slice(0, 110)}`);
      }
    }
    if (/(?:const|let)\s+\w+\s*=\s*\[(?:'[^']*'|"[^"]*"|\d+)(?:\s*,\s*(?:'[^']*'|"[^"]*"|\d+)){2,}\]/.test(line) && /^\s{4,}/.test(raw)) {
      findings.push(`  [HOT-ARR]  L${ln}: ${trimmed.slice(0, 110)}`);
    }
    if (/^\s{4,}const\s+\w+\s*=\s*(?:\([^)]*\)|\w+)\s*=>/.test(raw) && !/\b(?:pT|gHP|图表起手|gegeBoot|recPhys|setText)\b/.test(raw)) {
      findings.push(`  [HOT-FN]   L${ln}: ${trimmed.slice(0, 110)}`);
    }
    if (/^\s{4,}(?:const|let)\s+(?:dt|wDt|lDt|ms|wEU|wED|eU|eD|su|sd|dU|dD|rs2|zK|cv|gw|y|xx|mn|mx|htm|bI|c|i|ol|p|dp|pu|pd|kU|kD|kPU|kPD)\s*=/.test(raw)) {
      if (!/for\s*\(/.test(raw)) findings.push(`  [R2-VAR]   L${ln}: ${trimmed.slice(0, 110)}`);
    }
  }

  if (findings.length) {
    console.log(`\n=== ${path.relative(rootDir, filePath)} (${findings.length}) ===`);
    for (const f of findings) console.log(f);
  }
  return findings.length;
}

const args = process.argv.slice(2);
const targets = [];
if (args.length) {
  for (const a of args) {
    const p = path.resolve(a);
    if (fs.statSync(p).isDirectory()) {
      for (const f of fs.readdirSync(p).filter(x => x.endsWith('.js')).sort()) targets.push(path.join(p, f));
    } else targets.push(p);
  }
} else {
  const resDir = path.join(rootDir, 'Reserved');
  if (fs.existsSync(resDir)) {
    for (const f of fs.readdirSync(resDir).filter(x => x.endsWith('.part.js')).sort()) targets.push(path.join(resDir, f));
  }
  const srcDir = path.join(rootDir, 'Source');
  if (fs.existsSync(srcDir)) {
    for (const f of fs.readdirSync(srcDir).filter(x => x.endsWith('.user.js')).sort()) targets.push(path.join(srcDir, f));
  }
  const cmcc = path.join(rootDir, 'ZTE-ONU-E8-CMCC1.user.js');
  if (fs.existsSync(cmcc)) targets.push(cmcc);
}

let total = 0;
for (const t of targets) total += scanFile(t);
console.log(`\nScanned ${targets.length} files, ${total} candidate findings.`);
