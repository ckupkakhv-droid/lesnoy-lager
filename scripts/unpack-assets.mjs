#!/usr/bin/env node
// Run before dev, build and source checks. Keep edited sources intact, and
// report conflicting edits before updating any other file.
import fs from 'node:fs';
import path from 'node:path';
import {root, digest, files, record, main, previous, conflict} from './worktree.mjs';

const before=previous(), incoming=files(), next=new Map(), edited=[], changes=[], conflicts=[];
for(const [p,{hash,buf}] of incoming) {
  const out=path.join(root,p);
  const local=fs.existsSync(out) && digest(fs.readFileSync(out));
  next.set(p,hash);
  if (local===hash) continue;
  if (!local || before.get(p)===local) changes.push({out,buf,p});
  else if (before.get(p)===hash) edited.push(p);
  else conflicts.push(p);
}
if (conflicts.length) conflict(conflicts);
for (const {out,buf} of changes) {
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,buf);
}
record(next);
const code=changes.some(change=>change.p===main);
const count=changes.length-Number(code);
console.log('Распаковано ресурсов '+count+' из '+(incoming.size-1)+'. Файл main.js '+(code?'собран из частей.':'на месте.'));
if (edited.length) console.warn('Для сборки использованы локальные изменения. Сохраните их через npm run pack перед коммитом.\n'+edited.join('\n'));
