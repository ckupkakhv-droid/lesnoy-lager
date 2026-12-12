#!/usr/bin/env node
// Распаковка графики, звуков, шрифтов и 3D-моделей игры.
// В репозитории они хранятся в папке assets-packed/ (текстовые части part-NN.txt),
// а этот скрипт восстанавливает из них обычные файлы в src/assets/ и src/.
// Запускается автоматически перед npm run dev / build / check, вручную: npm run unpack
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packDir = path.join(root, 'assets-packed');
if (!fs.existsSync(packDir)) { console.log('assets-packed/ нет — пропускаю распаковку.'); process.exit(0); }

const sha = b => crypto.createHash('sha256').update(b).digest('hex');
let written = 0, kept = 0;
for (const part of fs.readdirSync(packDir).filter(f => /^part-\d+\.txt$/.test(f)).sort()) {
  for (const line of fs.readFileSync(path.join(packDir, part), 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const { p, s, d } = JSON.parse(line);
    if (p.includes('..') || path.isAbsolute(p)) throw new Error('Недопустимый путь: ' + p);
    const out = path.join(root, p);
    if (fs.existsSync(out) && sha(fs.readFileSync(out)) === s) { kept++; continue; }
    const buf = Buffer.from(d, 'base64');
    if (sha(buf) !== s) throw new Error('Повреждён файл в ' + part + ': ' + p);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, buf);
    written++;
  }
}
console.log('Ресурсы игры готовы: распаковано ' + written + ', уже на месте ' + kept + '.');
