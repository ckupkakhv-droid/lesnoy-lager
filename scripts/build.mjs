#!/usr/bin/env node
// Сборка релизной версии: src/ -> dist/
//  - js/main.js минифицируется (esbuild), комментарии удаляются;
//  - CSS-файлы минифицируются;
//  - ассеты, vendor/, favicon и манифест копируются как есть;
//  - к ссылкам на JS/CSS в index.html добавляется ?v=<хеш>, чтобы после
//    обновления игры браузеры игроков не использовали старую копию из кеша.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(projectRoot, 'src');
const DIST = path.join(projectRoot, 'dist');
const TARGET = ['es2022', 'chrome100', 'safari16', 'firefox100'];

const t0 = Date.now();
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// 1. Копируем всё, кроме файлов, которые обрабатываются отдельно.
const processed = new Set(['index.html', 'js/main.js', 'js/boot.js', 'styles/boot.css', 'styles/game.css', 'styles/theme.css']);
function copyDir(from, rel = '') {
  for (const entry of fs.readdirSync(path.join(from, rel), { withFileTypes: true })) {
    const r = path.posix.join(rel, entry.name);
    if (entry.name.startsWith('.')) continue;
    if (entry.isDirectory()) { fs.mkdirSync(path.join(DIST, r), { recursive: true }); copyDir(from, r); }
    else if (!processed.has(r)) fs.copyFileSync(path.join(from, r), path.join(DIST, r));
  }
}
copyDir(SRC);

const hashes = {};
async function emit(rel, loader) {
  const code = fs.readFileSync(path.join(SRC, rel), 'utf8');
  const out = await esbuild.transform(code, {
    loader, minify: true, legalComments: 'none', charset: 'utf8',
    target: TARGET, format: loader === 'js' && rel === 'js/main.js' ? 'esm' : undefined
  });
  fs.mkdirSync(path.dirname(path.join(DIST, rel)), { recursive: true });
  fs.writeFileSync(path.join(DIST, rel), out.code);
  hashes[rel] = crypto.createHash('sha1').update(out.code).digest('hex').slice(0, 10);
  return out.code.length;
}

// 2. JS и CSS.
const sizes = {};
sizes['js/main.js'] = await emit('js/main.js', 'js');
sizes['js/boot.js'] = await emit('js/boot.js', 'js');
for (const css of ['styles/boot.css', 'styles/game.css', 'styles/theme.css']) sizes[css] = await emit(css, 'css');

// 3. index.html с версионными ссылками.
let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
for (const [rel, h] of Object.entries(hashes)) {
  html = html.replace(new RegExp('(src|href)="' + rel.replace(/[.]/g, '[.]') + '"'), '$1="' + rel + '?v=' + h + '"');
}
fs.writeFileSync(path.join(DIST, 'index.html'), html);

// 4. Итог.
let total = 0, files = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else { total += fs.statSync(p).size; files++; }
  }
})(DIST);
const kb = n => (n / 1024).toFixed(0) + ' КБ';
console.log('Сборка готова за ' + ((Date.now() - t0) / 1000).toFixed(1) + ' с -> ' + path.relative(process.cwd(), DIST) + '/');
for (const [rel, n] of Object.entries(sizes)) console.log('  ' + rel.padEnd(18) + kb(n));
console.log('  всего файлов: ' + files + ', общий размер: ' + (total / 1048576).toFixed(1) + ' МБ');
