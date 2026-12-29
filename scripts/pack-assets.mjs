#!/usr/bin/env node
// Обратная операция к unpack-assets.mjs. После того как вы изменили код в src/js/main.js
// или добавили/заменили картинку, звук, шрифт или модель в src/, выполните  npm run pack  —
// скрипт заново соберёт папки assets-packed/ и main-js-parts/, которые хранятся на GitHub.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PART_LIMIT = 900000;   // символов в одном файле части (ограничение размера одной загрузки)
const CHUNK = 600000;        // символов base64 в одной строке

// 1. Ресурсы -> assets-packed/ (игра из src/) и landing/assets-packed/ (картинки из landing/img/)
const BIN = new Set(['.bin', '.jpg', '.jpeg', '.mp3', '.ogg', '.png', '.webp', '.woff2', '.avif', '.gif']);
let total = 0, n = 0;
function pack(srcRel, packRel) {
  const packDir = path.join(root, packRel);
  const files = [];
  (function walk(rel) {
    for (const e of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
      const r = path.posix.join(rel, e.name);
      if (e.isDirectory()) walk(r); else if (BIN.has(path.extname(e.name).toLowerCase())) files.push(r);
    }
  })(srcRel);
  files.sort();
  fs.rmSync(packDir, { recursive: true, force: true });
  fs.mkdirSync(packDir, { recursive: true });
  let part = [], size = 0; n = 1;
  const flush = () => { if (!part.length) return; fs.writeFileSync(path.join(packDir, 'part-' + String(n++).padStart(2, '0') + '.txt'), part.join('\n') + '\n'); part = []; size = 0; };
  for (const p of files) {
    const b = fs.readFileSync(path.join(root, p));
    const s = crypto.createHash('sha256').update(b).digest('hex');
    const d = b.toString('base64');
    for (let i = 0; i < d.length || i === 0; i += CHUNK) {
      const line = JSON.stringify({ p, s, d: d.slice(i, i + CHUNK) });
      if (size + line.length > PART_LIMIT) flush();
      part.push(line); size += line.length;
    }
  }
  flush();
  total += files.length;
  console.log(packRel + ': ' + files.length + ' файлов, частей: ' + (n - 1));
}
pack('src', 'assets-packed');
pack('landing/img', 'landing/assets-packed');

// 2. src/js/main.js -> main-js-parts/ (разрез по границам строк)
const partsDir = path.join(root, 'main-js-parts');
fs.rmSync(partsDir, { recursive: true, force: true });
fs.mkdirSync(partsDir);
const lines = fs.readFileSync(path.join(root, 'src/js/main.js'), 'utf8').split(/(?<=\n)/);
let buf = '', bytes = 0, k = 1;
const out = () => {
  if (!buf) return;
  fs.writeFileSync(path.join(partsDir, 'part-' + String(k++).padStart(2, '0') + '.js'), buf);
  buf = '';
  bytes = 0;
};
// Не измеряем весь растущий буфер на каждой строке.
for (const line of lines) {
  const size = Buffer.byteLength(line);
  // Маркер сохраняет границы частей при изменении каталога иллюстраций.
  if (line.trimEnd() === '// @camp-part' || bytes + size > PART_LIMIT) out();
  buf += line;
  bytes += size;
}
out();
console.log('Упаковано ресурсов: ' + total + '; main.js разделён на ' + (k - 1) + ' частей.');
