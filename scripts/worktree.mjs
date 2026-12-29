// Track the last expanded version of each generated file. This lets us tell a
// developer's unsaved edit from an unchanged file left by the previous checkout.
// The index is local to this working tree, and is never part of a game build.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const digest = data => crypto.createHash('sha256').update(data).digest('hex');
export const main = 'src/js/main.js';
export const formats = new Set(['.bin','.jpg','.jpeg','.mp3','.ogg','.png','.webp','.woff2','.avif','.gif']);
export const folders = [['src','assets-packed'],['landing/img','landing/assets-packed']];
const index = path.join(root,'.camp-worktree.json');

export function previous() {
  if (!fs.existsSync(index)) return new Map();
  return new Map(JSON.parse(fs.readFileSync(index,'utf8')));
}

export function record(hashes) {
  const temp = index+'.'+process.pid;
  const data = JSON.stringify([...hashes].sort(([a],[b])=>a<b ? -1 : a>b ? 1 : 0))+'\n';
  if (fs.existsSync(index) && fs.readFileSync(index,'utf8')===data) return;
  fs.writeFileSync(temp,data);
  fs.renameSync(temp,index);
}

export function files() {
  const expanded=new Map();
  for (const [prefix,dir] of folders) {
    const source=path.join(root,dir);
    const pieces=new Map();
    for (const name of fs.readdirSync(source).filter(f=>/^part-\d+\.txt$/.test(f)).sort()) {
      for (const line of fs.readFileSync(path.join(source,name),'utf8').split('\n')) {
        if (!line.trim()) continue;
        const {p,s,d}=JSON.parse(line);
        if (!p.startsWith(prefix+'/') || p.includes('\\') || p.includes('..') ||
            path.posix.normalize(p)!==p || !formats.has(path.extname(p).toLowerCase()))
          throw Error('Недопустимый путь к ресурсу '+p);
        if (!pieces.has(p)) pieces.set(p,{expected:s,chunks:[]});
        const item=pieces.get(p);
        if (s!==item.expected) throw Error('Разные версии одного ресурса в частях '+p);
        item.chunks.push(d);
      }
    }
    if (!pieces.size) throw Error('Нет ресурсов в '+dir);
    for(const [p,{expected,chunks}] of pieces) {
      const buf=Buffer.concat(chunks.map(x=>Buffer.from(x,'base64')));
      if (digest(buf)!==expected) throw Error('Повреждён файл '+p);
      expanded.set(p,{hash:expected,buf});
    }
  }
  const code=path.join(root,'main-js-parts');
  const parts=fs.readdirSync(code).filter(f=>/^part-\d+\.js$/.test(f)).sort();
  if (!parts.length || parts.some((file,i)=>file!=='part-'+String(i+1).padStart(2,'0')+'.js'))
    throw Error('Пропущена часть кода в main-js-parts');
  const buf=Buffer.concat(parts.map(file=>fs.readFileSync(path.join(code,file))));
  if (!buf.length) throw Error('Пустой исходный файл '+main);
  expanded.set(main,{hash:digest(buf),buf});
  return expanded;
}

export function conflict(paths) {
  throw Error('Файлы отличаются и в рабочей папке, и в упакованной версии. '+
    'Сохраните свои изменения отдельно и совместите версии перед повтором.\n'+paths.join('\n'));
}
