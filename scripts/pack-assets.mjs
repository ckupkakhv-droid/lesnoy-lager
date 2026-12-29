#!/usr/bin/env node
// Run after changing generated files in src/ or landing/img/. Prepare all
// output in memory first so a bad source file can't erase the packed copy.
import fs from 'node:fs';
import path from 'node:path';
import {root,digest,files,record,main,formats,folders,previous,conflict} from './worktree.mjs';

const limit=900000, chunk=600000;
const code=path.join(root,main);
if (!fs.existsSync(code) || !fs.statSync(code).size)
  throw Error('Сначала выполните npm run unpack. Не найден исходный файл '+main);
const before=previous(), packed=files(), next=new Map(), output=new Map();
const conflicts=[];
const numbered=(number,ext)=>'part-'+String(number).padStart(2,'0')+'.'+ext;

function contents(p) {
  const b=fs.readFileSync(path.join(root,p)), hash=digest(b);
  next.set(p,hash);
  if (packed.get(p)?.hash!==hash && packed.get(p)?.hash!==before.get(p)) conflicts.push(p);
  return b;
}

for(const [prefix,dir] of folders) {
  const paths=[];
  function walk(rel) {
    for(const entry of fs.readdirSync(path.join(root,rel),{withFileTypes:true})) {
      const file=path.posix.join(rel,entry.name);
      if (entry.isDirectory()) walk(file);
      else if (formats.has(path.extname(entry.name).toLowerCase())) paths.push(file);
    }
  }
  walk(prefix);
  if (!paths.length) throw Error('Сначала выполните npm run unpack. Нет ресурсов в '+prefix);
  let rows=[], bytes=0;
  const parts=new Map();
  const flush=()=>{
    if (!rows.length) return;
    parts.set(numbered(parts.size+1,'txt'),rows.join('\n')+'\n');
    rows=[]; bytes=0;
  };
  for (const p of paths.sort()) {
    const data=contents(p).toString('base64');
    for(let i=0;i<data.length || !i;i+=chunk) {
      const row=JSON.stringify({p,s:next.get(p),d:data.slice(i,i+chunk)});
      const size=Buffer.byteLength(row)+1;
      if (bytes+size>limit) flush();
      rows.push(row);
      bytes+=size;
    }
  }
  flush();
  output.set(dir,parts);
}
const lines=contents(main).toString('utf8').split(/(?<=\n)/);
const parts=new Map();
let buf='', bytes=0;
function flush() {
  if (!buf) return;
  parts.set(numbered(parts.size+1,'js'),buf);
  buf=''; bytes=0;
}
for (const line of lines) {
  const size=Buffer.byteLength(line);
  if (line.trimEnd()==='// @camp-part' || bytes+size>limit) flush();
  buf+=line;
  bytes+=size;
}
flush();
output.set('main-js-parts',parts);

// An existing file may be intentionally deleted after expansion. A new
// upstream asset missing locally, however, must be expanded before packing.
for(const [p,{hash}] of packed)
  if (!next.has(p) && before.get(p)!==hash) conflicts.push(p);
if (conflicts.length) conflict(conflicts);
for (const [dir,bundle] of output) {
  const dest=path.join(root,dir);
  for(const [name,data] of bundle) {
    const file=path.join(dest,name);
    if (fs.existsSync(file) && fs.readFileSync(file,'utf8')===data) continue;
    const tmp=file+'.'+process.pid;
    fs.writeFileSync(tmp,data);
    fs.renameSync(tmp,file);
  }
  for(const name of fs.readdirSync(dest))
    if (/^part-\d+\.(txt|js)$/.test(name) && !bundle.has(name)) fs.unlinkSync(path.join(dest,name));
}
record(next);
console.log('Упаковано ресурсов '+(next.size-1)+'. Файл main.js разделён на '+parts.size+' частей.');
