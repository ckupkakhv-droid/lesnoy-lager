#!/usr/bin/env node
// Подготовка файлов игры после скачивания с GitHub.
//  1) Картинки, звуки, шрифты и 3D-модели хранятся в assets-packed/ (текстовые части part-NN.txt);
//     скрипт восстанавливает из них обычные файлы в src/ и сверяет контрольные суммы.
//  2) Большой файл кода src/js/main.js хранится частями в main-js-parts/ (обычный читаемый код);
//     скрипт склеивает их обратно в src/js/main.js.
// Запускается автоматически перед npm run dev / build / check, вручную: npm run unpack
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const sameFile = (out, buf) => fs.existsSync(out) && fs.statSync(out).size === buf.length && fs.readFileSync(out).equals(buf);

// 1. Ресурсы (игра: assets-packed/, рекламная страница: landing/assets-packed/)
let written = 0, kept = 0;
for (const packDir of [path.join(root, 'assets-packed'), path.join(root, 'landing/assets-packed')]) {
  if (!fs.existsSync(packDir)) continue;
  const pieces = new Map(); // путь -> { s, d: [] }
  for (const part of fs.readdirSync(packDir).filter(f => /^part-\d+\.txt$/.test(f)).sort()) {
    for (const line of fs.readFileSync(path.join(packDir, part), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      const { p, s, d } = JSON.parse(line);
      if (p.includes('..') || path.isAbsolute(p)) throw new Error('Недопустимый путь: ' + p);
      if (!pieces.has(p)) pieces.set(p, { s, d: [] });
      pieces.get(p).d.push(d);
    }
  }
  for (const [p, { s, d }] of pieces) {
    const out = path.join(root, p);
    if (fs.existsSync(out) && sha(fs.readFileSync(out)) === s) { kept++; continue; }
    const buf = Buffer.concat(d.map(x => Buffer.from(x, 'base64')));
    if (sha(buf) !== s) throw new Error('Повреждён файл: ' + p);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, buf);
    written++;
  }
}

// 2. Код игры
const partsDir = path.join(root, 'main-js-parts');
let code = 'на месте';
if (fs.existsSync(partsDir)) {
  const buf = Buffer.concat(fs.readdirSync(partsDir).filter(f => /^part-\d+\.js$/.test(f)).sort()
    .map(f => fs.readFileSync(path.join(partsDir, f))));
  const out = path.join(root, 'src/js/main.js');
  if (!sameFile(out, buf)) { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, buf); code = 'собран из частей'; }
}
console.log('Файлы игры готовы: ресурсов распаковано ' + written + ', уже на месте ' + kept + '; main.js ' + code + '.');
