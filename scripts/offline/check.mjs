import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {catalog,listFiles,script} from './build.mjs';

export function checkPackage(root,html) {
  const built=path.basename(root)==='play' || html.includes('name="camp-package"');
  function icon(name,dimension) {
    const png=fs.readFileSync(path.join(root,name));
    assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a',name+' must be PNG');
    assert.equal(png.readUInt32BE(16),dimension,name+' width');
    assert.equal(png.readUInt32BE(20),dimension,name+' height');
  }
  function manifest(file,prefix) {
    const app=JSON.parse(fs.readFileSync(file,'utf8'));
    assert.equal(app.start_url,'./'+prefix);
    assert.equal(app.scope,app.start_url);
    assert.equal(app.id,app.start_url);
    for(const [dimension,purpose] of [[192,'any'],[512,'any'],[512,'maskable']]) {
      const row=app.icons.find(i=>i.type==='image/png' && i.sizes===dimension+'x'+dimension && i.purpose===purpose);
      assert.ok(row?.src.startsWith(prefix+'icons/'),'Missing '+purpose+' '+dimension+' px app icon');
      icon(row.src.slice(prefix.length),dimension);
    }
  }
  manifest(path.join(root,'manifest.webmanifest'),'');
  assert.match(html,/rel="apple-touch-icon"[^>]+href="icons\/touch\.png"/);
  icon('icons/touch.png',180);
  if(!built) return;
  const landing=path.resolve(root,'..');
  if(fs.existsSync(path.join(landing,'manifest.webmanifest'))) manifest(path.join(landing,'manifest.webmanifest'),'play/');
  const data=JSON.parse(fs.readFileSync(path.join(root,catalog),'utf8'));
  const hashes=Object.fromEntries([...html.matchAll(/(?:src|href)="((?:js|styles)\/[^"]+?)\?v=(\w+)"/g)].map(([,file,h])=>[file,h]));
  assert.equal(Object.keys(hashes).length,5);
  assert.ok(html.includes('name="camp-package" content="'+data.version+'"'));
  assert.ok(fs.statSync(path.join(root,script)).size>500);
  const files=listFiles(root,hashes);
  assert.equal(files.length,data.files.length,'Incomplete offline package');
  for(const [i,row] of files.entries()) assert.deepEqual(row,data.files[i],'Offline mismatch for '+row[0]);
  assert.equal(data.bytes,files.reduce((t,row)=>t+row[1],0));
  const size=Number(html.match(/data-size="(\d+\.\d+)"/)?.[1]);
  assert.ok(size*1e6>=data.bytes && size*1e6-data.bytes<=100200,'Incorrect download size');
  console.log('  Офлайн-пакет проверен, файлов '+files.length);
}
