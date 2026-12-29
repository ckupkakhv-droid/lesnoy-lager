import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
export const catalog='camp-files.json';
export const script='camp-worker.js';

export function listFiles(root,hashes) {
  const files=[];
  function walk(rel) {
    for (const e of fs.readdirSync(path.join(root,rel),{withFileTypes:true})) {
      if(e.name.startsWith('.')) continue;
      const name=path.posix.join(rel,e.name);
      if(e.isDirectory()) { walk(name); continue; }
      if(name===script || name===catalog) continue;
      const content=fs.readFileSync(path.join(root,name));
      const key=hashes[name] ? name+'?v='+hashes[name] : name;
      files.push([key,content.byteLength,digest(content)]);
    }
  }
  walk('');
  return files.sort(([a],[b])=>a<b ? -1 : a>b ? 1 : 0);
}

export async function makeOffline(root,hashes,target) {
  const worker=await build({
    entryPoints:[fileURLToPath(new URL('./worker.js',import.meta.url))],
    bundle:true,format:'iife',target,write:false,minify:true,charset:'utf8'
  });
  fs.writeFileSync(path.join(root,script),worker.outputFiles[0].contents);
  const files=listFiles(root,hashes);
  const version=digest(JSON.stringify(files)).slice(0,20);
  const html=path.join(root,'index.html');
  const current=files.find(row=>row[0]==='index.html');
  // Banner size is rounded up to a tenth of a decimal MB, including icons.
  const label=(Math.ceil((files.reduce((sum,row)=>sum+row[1],0)+200)/1e5)/10).toFixed(1);
  const updated=fs.readFileSync(html,'utf8').replace('</head>',
    '<meta name="camp-package" content="'+version+'" data-size="'+label+'" />\n  </head>');
  fs.writeFileSync(html,updated);
  current[1]=Buffer.byteLength(updated);
  current[2]=digest(updated);
  const bytes=files.reduce((sum,row)=>sum+row[1],0);
  fs.writeFileSync(path.join(root,catalog),JSON.stringify({version,bytes,files}));
  console.log('  Офлайн-версия '+version+', файлов '+files.length+', размер '+label+' МБ');
}
