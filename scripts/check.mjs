#!/usr/bin/env node
// Проверка целостности проекта: все ли файлы, на которые ссылаются код и стили,
// действительно существуют, и нет ли в assets/ файлов, которые нигде не используются.
// Использование: npm run check            (проверяет src/)
//                node scripts/check.mjs dist/play (проверяет готовую сборку)
import fs from 'node:fs';
import path from 'node:path';
import {checkPackage} from './offline/check.mjs';
import {soundRefs} from './audio-banks.mjs';

const root = path.resolve(process.argv[2] || 'src');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const js = fs.readdirSync(path.join(root, 'js')).filter(name => name.endsWith('.js'))
  .map(name => read('js/' + name)).join('\n');
const css = ['styles/boot.css', 'styles/game.css', 'styles/theme.css'];
const html = read('index.html');
checkPackage(root,html);

const all = [];
(function walk(rel) {
  for (const e of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
    const r = path.posix.join(rel, e.name);
    if (e.isDirectory()) walk(r); else all.push(r);
  }
})('assets');

const used = soundRefs(root,html.includes('name="camp-package"'),js);
const missing = [];
// Прямые ссылки из JS: "assets/...".
for (const m of js.matchAll(/assets\/[A-Za-z0-9_\-./]+\.(?:webp|png|jpg|avif|ogg|mp3|woff2|bin|json)/g)) used.add(m[0]);
// Ссылки из CSS: url(../assets/...).
for (const file of css) for (const m of read(file).matchAll(/url\(["']?\.\.\/(assets\/[^)"']+)["']?\)/g)) used.add(m[1]);
// Динамические пути: картинки сцен (campSceneArt) и модели зданий (loadRiverAsset).
for (const f of all) {
  const base = path.posix.basename(f).replace(/\.[^.]+$/, '');
  if (f.startsWith('assets/images/scenes/') && new RegExp('["\'](meadow-card-)?' + base.replace('meadow-card-', '') + '["\']').test(js)) used.add(f);
  if (f.startsWith('assets/models/') && f.endsWith('.bin') && base !== 'characters' && new RegExp('["\'](q:)?' + base + '["\']').test(js)) used.add(f);
}
for (const u of used) if (!fs.existsSync(path.join(root, u))) missing.push(u);
const unused = all.filter(f => !used.has(f));
for (const ref of ['favicon.svg', 'manifest.webmanifest', 'js/boot.js', 'js/main.js', 'credits.txt', 'vendor/pako.min.js', ...css]) {
  if (!fs.existsSync(path.join(root, ref))) missing.push(ref);
}
console.log('Проверено: ' + root);
console.log('  файлов в assets/: ' + all.length + ', используется: ' + (all.length - unused.length));
if (missing.length) console.log('  ОТСУТСТВУЮТ (' + missing.length + '):\n    ' + missing.join('\n    '));
if (unused.length) console.log('  НЕ ИСПОЛЬЗУЮТСЯ (' + unused.length + '):\n    ' + unused.join('\n    '));
if (!missing.length && !unused.length) console.log('  Всё в порядке: битых ссылок и лишних файлов нет.');
process.exit(missing.length ? 1 : 0);
