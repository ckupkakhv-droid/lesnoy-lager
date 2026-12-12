#!/usr/bin/env node
// Простой локальный веб-сервер без зависимостей.
// Использование: node scripts/serve.mjs <папка> [порт]
//   npm run dev      -> раздаёт исходники из src/ (порт 5173)
//   npm run preview  -> раздаёт готовую сборку из dist/ (порт 4173)
// Сервер слушает все сетевые интерфейсы, поэтому игру можно открыть
// с телефона в той же Wi-Fi-сети по адресу, который будет напечатан в консоли.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const root = path.resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || process.env.PORT || 4173);
if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('Не найден ' + path.join(root, 'index.html') + '. Для папки dist сначала выполните: npm run build');
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.bin': 'application/octet-stream',
  '.txt': 'text/plain; charset=utf-8'
};

http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(root, path.normalize(rel));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404: ' + rel);
      console.warn('404', rel);
      return;
    }
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, '0.0.0.0', () => {
  console.log('Игра запущена. Откройте в браузере:');
  console.log('  на этом компьютере:  http://localhost:' + port + '/');
  for (const list of Object.values(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family === 'IPv4' && !a.internal) console.log('  с телефона (та же Wi-Fi сеть):  http://' + a.address + ':' + port + '/');
    }
  }
  console.log('Остановить сервер: Ctrl+C');
});
