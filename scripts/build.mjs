#!/usr/bin/env node
// Сборка сайта: рекламная страница -> dist/, игра -> dist/play/
//  - игра (src/): js/main.js и CSS минифицируются, к ссылкам добавляется ?v=<хеш>;
//  - рекламная страница (landing/): CSS и JS минифицируются, картинки копируются в dist/img/,
//    превью для соцсетей -> dist/og-preview.jpg, шрифты -> dist/fonts/;
//  - создаются robots.txt, sitemap.xml и общий _headers.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import {makeOffline} from './offline/build.mjs';
import {modelFiles,modelSources} from "./model-packs.mjs";
import {soundFiles,audioSourceFiles} from './audio-banks.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(projectRoot, 'src');
const LANDING = path.join(projectRoot, 'landing');
const DIST = path.join(projectRoot, 'dist');
const GAME = path.join(DIST, 'play');
const SITE = 'https://ckupkakhv-droid.github.io/lesnoy-lager/';
const TARGET = ['es2022', 'chrome100', 'safari16', 'firefox100'];

const t0 = Date.now();
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(GAME, { recursive: true });
const sha = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);

// ---------- 1. Игра -> dist/play/ ----------
const processed = new Set([...modelSources,'js/field-standins.js','js/boom.js',...audioSourceFiles,'js/audio-bank.js','index.html', '_headers', 'js/main.js', 'js/hunt', 'js/metal.js', 'js/pass-art.js', 'js/wharf-map.js', 'js/scenery.js', 'js/river-scene.js', 'js/mine-scene.js', 'js/port-scene.js', 'js/tiles.js', 'js/port-ground.js', 'js/harbor-motion.js', 'js/fauna.js', 'js/trail-state.js', 'js/opening.js', 'js/north-mail.js', 'js/campaign.js', 'js/narration.js', 'js/woodland.js', 'js/quality.js', 'js/station.js', 'js/glade.js', 'js/cache-names.js', 'js/offline.js', 'js/yard.js', 'js/crowd.js', 'js/crowd-data.js', 'js/work.js', 'js/outfit.js', 'js/controls.js', 'js/orientation.js', 'js/storefront.js', 'js/photography.js', 'js/portage.js', 'js/districts.js', 'js/wayfinding.js', 'js/market.js', 'js/parcel.js', 'js/voyage.js', 'js/shipyard.js', 'js/sea-route.js', 'js/rockport.js', 'js/northern-fir.js', 'js/stowage.js', 'js/tide.js', 'js/skidway.js', 'js/wharf-yard.js', 'js/winch.js', 'js/beacon.js', 'js/pilot.js', 'js/bandmill.js', 'js/hardwood.js', 'js/forwarder.js', 'js/teamster.js', 'js/shipview.js', 'js/signal.js', 'js/expedition.js', 'js/charter.js', 'js/shunter.js', 'js/siding.js', 'js/freight.js', 'js/freight-panel.js', 'js/ironworks.js', 'js/foundry-panel.js', 'js/pass.js', 'js/stone.js', 'js/bark.js', 'js/boot.js', 'styles/boot.css', 'styles/game.css', 'styles/theme.css']);
function copyDir(from, to, rel = '', skip = new Set()) {
  for (const entry of fs.readdirSync(path.join(from, rel), { withFileTypes: true })) {
    const r = path.posix.join(rel, entry.name);
    if (entry.name.startsWith('.') || skip.has(r)) continue;
    if (entry.isDirectory()) { fs.mkdirSync(path.join(to, r), { recursive: true }); copyDir(from, to, r, skip); }
    else fs.copyFileSync(path.join(from, r), path.join(to, r));
  }
}
copyDir(SRC, GAME, '', processed);
const audioFiles=soundFiles(SRC,GAME);
const models={CAMP_PACKED_MODELS:"true",CAMP_MODEL_FILES:JSON.stringify(modelFiles(SRC,GAME))};

const hashes = {};
const preload = [];
async function emit(from, to, rel, loader, format) {
  const input = path.join(from, rel);
  const options = { minify: true, legalComments: 'inline', charset: 'utf8', target: TARGET, format };
  // Only the Goblin's hunting lodge imports the side campaign. Keep its
  // graphics and artwork off the critical path and in the offline catalogue.
  let out;
  if (rel === 'js/main.js') {
    const outdir=path.dirname(path.join(to,rel));
    const build=await esbuild.build({...options, entryPoints:[input],bundle:true,write:false,
      splitting:true,metafile:true,outdir,chunkNames:"[name]-[hash]",define:{...models,CAMP_SOUND_FILES:JSON.stringify(audioFiles)}});
    // Follow only the immediate static dependencies of the entry. A
    // dynamic import is intentionally absent from the initial waterfall.
    const meta=build.metafile.outputs[path.relative(projectRoot,path.join(to,rel)).split(path.sep).join("/")];
    for(const item of meta.imports) if(item.kind==="import-statement" && !item.external) {
      const local=path.relative(to,path.resolve(projectRoot,item.path)).split(path.sep).join("/");
      if(/^js\/[\w-]+\.js$/.test(local)) preload.push('<link rel="modulepreload" href="'+local+'" />');
    }
    fs.mkdirSync(outdir,{recursive:true});
    for(const entry of build.outputFiles) {
      if(entry.path===path.join(to,rel)) out={code:entry.text};
      else fs.writeFileSync(entry.path,entry.contents);
    }
    if(!out) throw new Error("Missing main module");
  } else if (rel === 'js/boot.js') {
    // The hero screen shares a small letter with the campaign. It must
    // never wait for the 3D engine or one of the optional game chunks.
    const build=await esbuild.build({...options,entryPoints:[input],bundle:true,write:false,format:'esm',define:models});
    out={code:build.outputFiles[0].text};
  } else out=await esbuild.transform(fs.readFileSync(input,'utf8'),{...options,loader});
  fs.mkdirSync(path.dirname(path.join(to, rel)), { recursive: true });
  fs.writeFileSync(path.join(to, rel), out.code);
  return { size: Buffer.byteLength(out.code), hash: sha(out.code) };
}
const sizes = {};
for (const [rel, loader, format] of [['js/main.js', 'js', 'esm'], ['js/boot.js', 'js'], ['styles/boot.css', 'css'], ['styles/game.css', 'css'], ['styles/theme.css', 'css']]) {
  const r = await emit(SRC, GAME, rel, loader, format); hashes[rel] = r.hash; sizes['play/' + rel] = r.size;
}
let game = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
for (const [rel, h] of Object.entries(hashes)) game = game.replace(new RegExp('(src|href)="' + rel.replace(/[.]/g, '[.]') + '"'), '$1="' + rel + '?v=' + h + '"');
game=game.replace('<link rel="stylesheet" href="styles/boot.css',preload.join('\n    ')+'\n    <link rel="stylesheet" href="styles/boot.css');
game = game.replace('<title>', '<link rel="canonical" href="' + SITE + 'play/" />\n    <meta property="og:image" content="' + SITE + 'og-preview.jpg" />\n    <title>');
fs.writeFileSync(path.join(GAME, 'index.html'), game);
await makeOffline(GAME,hashes,TARGET);

// ---------- 2. Рекламная страница -> dist/ ----------
const lh = {};
for (const [rel, loader] of [['landing.css', 'css'], ['landing.js', 'js']]) { const r = await emit(LANDING, DIST, rel, loader); lh[rel] = r.hash; sizes[rel] = r.size; }
let page = fs.readFileSync(path.join(LANDING, 'index.html'), 'utf8');
for (const [rel, h] of Object.entries(lh)) page = page.replace('"' + rel + '"', '"' + rel + '?v=' + h + '"');
fs.mkdirSync(path.join(DIST, 'img'), { recursive: true });
const artwork = new Map();
for (const f of fs.readdirSync(path.join(LANDING, 'img'))) {
  const file = path.join(LANDING, 'img', f);
  if (f === 'og-preview.jpg') fs.copyFileSync(file, path.join(DIST, f));
  else if (page.includes('img/' + f)) {
    fs.copyFileSync(file, path.join(DIST, 'img', f));
    artwork.set('img/' + f, sha(fs.readFileSync(file)));
  }
}
// Preloads, src and srcset must use the same URL. Keep public image links
// in the sitemap and JSON-LD independent of a particular release.
page = page.replace(/(?:href|src|imagesrcset|srcset)="[^"]*"/g, attr =>
  attr.replace(/img\/[A-Za-z0-9._-]+/g, asset => {
    if (!artwork.has(asset)) throw new Error('Missing cover art: ' + asset);
    return asset + '?v=' + artwork.get(asset);
  }));
fs.writeFileSync(path.join(DIST, 'index.html'), page);
fs.mkdirSync(path.join(DIST, 'fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(SRC, 'assets/fonts'))) fs.copyFileSync(path.join(SRC, 'assets/fonts', f), path.join(DIST, 'fonts', f));
fs.copyFileSync(path.join(SRC, 'favicon.svg'), path.join(DIST, 'favicon.svg'));
fs.copyFileSync(path.join(LANDING, 'manifest.webmanifest'), path.join(DIST, 'manifest.webmanifest'));

// ---------- 3. Файлы для поисковых роботов и хостинга ----------
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(DIST, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + 'sitemap.xml\n');
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  '  <url>\n    <loc>' + SITE + '</loc>\n    <lastmod>' + today + '</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n' +
  ['og-preview.jpg', 'img/mech-heroes.webp', 'img/mech-chop.webp', 'img/mech-camp.webp', 'img/mech-build.webp', 'img/mech-estate.webp', 'img/mech-journal.webp', 'img/phone-overview.webp', 'img/field-fox.webp', 'img/ch-pass.webp', 'img/ch-open.webp'].map(i => '    <image:image><image:loc>' + SITE + i + '</image:loc></image:image>\n').join('') +
  '  </url>\n  <url>\n    <loc>' + SITE + 'play/</loc>\n    <lastmod>' + today + '</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n</urlset>\n');
fs.writeFileSync(path.join(DIST, '_headers'), [
  '# Заголовки кеширования для Netlify и Cloudflare Pages (GitHub Pages этот файл игнорирует).',
  '/', '  Cache-Control: no-cache', '/index.html', '  Cache-Control: no-cache',
  '/landing.*', '  Cache-Control: public, max-age=31536000, immutable',
  '/img/*', '  Cache-Control: public, max-age=604800', '/fonts/*', '  Cache-Control: public, max-age=31536000, immutable',
  '/play/', '  Cache-Control: no-cache', '/play/index.html', '  Cache-Control: no-cache',
  '/play/camp-files.json', '  Cache-Control: no-cache', '/play/camp-worker.js', '  Cache-Control: no-cache',
  '/play/js/*', '  Cache-Control: public, max-age=31536000, immutable', '/play/styles/*', '  Cache-Control: public, max-age=31536000, immutable',
  '/play/assets/*', '  Cache-Control: public, max-age=604800', '/play/vendor/*', '  Cache-Control: public, max-age=604800', ''].join('\n'));

// ---------- 4. Итог ----------
let total = 0, files = 0;
(function walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p); else { total += fs.statSync(p).size; files++; } } })(DIST);
const kb = n => (n / 1024).toFixed(0) + ' КБ';
console.log('Сборка готова за ' + ((Date.now() - t0) / 1000).toFixed(1) + ' с -> dist/ (страница) и dist/play/ (игра)');
for (const [rel, n] of Object.entries(sizes)) console.log('  ' + rel.padEnd(22) + kb(n));
console.log('  всего файлов: ' + files + ', общий размер: ' + (total / 1048576).toFixed(1) + ' МБ');
