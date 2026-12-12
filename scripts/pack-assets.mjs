#!/usr/bin/env node
// Обратная операция к unpack-assets.mjs: после того как вы добавили или заменили
// картинку, звук, шрифт или модель в src/, запустите  npm run pack  —
// скрипт заново соберёт assets-packed/ из всех нетекстовых файлов src/.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packDir = path.join(root, 'assets-packed');
const BIN = new Set(['.bin', '.jpg', '.jpeg', '.mp3', '.ogg', '.png', '.webp', '.woff2', '.avif', '.gif']);
const files = [];
(function walk(rel) {
  for (const e of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
    const r = path.posix.join(rel, e.name);
    if (e.isDirectory()) walk(r); else if (BIN.has(path.extname(e.name).toLowerCase())) files.push(r);
  }
})('src');
files.sort();
fs.rmSync(packDir, { recursive: true, force: true });
fs.mkdirSync(packDir);
let part = [], size = 0, n = 1;
const flush = () => { if (!part.length) return; fs.writeFileSync(path.join(packDir, 'part-' + String(n++).padStart(2, '0') + '.txt'), part.join('\n') + '\n'); part = []; size = 0; };
for (const p of files) {
  const b = fs.readFileSync(path.join(root, p));
  const line = JSON.stringify({ p, s: crypto.createHash('sha256').update(b).digest('hex'), d: b.toString('base64') });
  if (size + line.length > 2500000) flush();
  part.push(line); size += line.length;
}
flush();
console.log('Упаковано файлов: ' + files.length + ', частей: ' + (n - 1));
