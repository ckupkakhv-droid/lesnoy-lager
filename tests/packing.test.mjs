// Always use a temporary project. These tests deliberately edit both the
// expanded working copy and the tracked parts, and simulate checkout conflicts.
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';

function project(t) {
  const root=fs.mkdtempSync(join(tmpdir(),'lager-pack-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const file=rel=>join(root,rel);
  const write=(rel,b)=>fs.writeFileSync(file(rel),b);
  const read=rel=>fs.readFileSync(file(rel),'utf8');
  const run=(cmd,fail=false)=>{
    const p=spawnSync(process.execPath,['scripts/'+cmd+'-assets.mjs'],{cwd:root,encoding:'utf8'});
    assert.equal(p.status,fail?1:0,p.stderr || p.stdout);
    return p.stderr;
  };
  for (const dir of ['scripts','assets-packed','main-js-parts','landing/assets-packed'])
    fs.mkdirSync(file(dir),{recursive:true});
  for (const name of ['worktree','pack-assets','unpack-assets'])
    fs.copyFileSync(new URL('../scripts/'+name+'.mjs',import.meta.url),file('scripts/'+name+'.mjs'));
  const packed=(p,b)=>JSON.stringify({p,s:createHash('sha256').update(b).digest('hex'),d:Buffer.from(b).toString('base64')})+'\n';
  const picture='src/assets/world/door.png', main='src/js/main.js';
  const js='main-js-parts/part-01.js', art='assets-packed/part-01.txt';
  write(art,packed(picture,'picture'));
  write('landing/assets-packed/part-01.txt',packed('landing/img/cover.webp','cover'));
  write(js,'let title = "Лес";\n');
  return {file,read,write,run,packed,picture,main,js,art};
}

test('rebuilding leaves local code and image edits intact and pack is reproducible',t=>{
  const {file,read,write,run,main,picture,js,art}=project(t);
  const original=read(js);
  assert.match(run('pack',true),/npm run unpack/);
  assert.equal(read(js),original);
  run('unpack');
  assert.equal(read(picture),'picture');
  write(main,'let local = 1;\n// @camp-part\nlet more = 2;\n');
  const big='a'.repeat(780000);
  write(picture,big);
  const warning=run('unpack');
  assert.match(warning,/main\.js/);
  assert.match(warning,/door\.png/);
  assert.equal(read(picture),big);
  run('pack');
  assert.equal(read(js),'let local = 1;\n');
  const before=read(art);
  fs.rmSync(file(main));
  fs.rmSync(file(picture));
  run('unpack');
  assert.equal(read(picture),big);
  assert.equal(read(main),'let local = 1;\n// @camp-part\nlet more = 2;\n');
  run('pack');
  assert.equal(read(art),before);
  assert.equal(run('unpack'),'');
});

test('a checkout can update untouched files but cannot clobber a concurrent local edit',t=>{
  const {read,write,run,main,js,art,picture,packed}=project(t);
  run('unpack');
  write(js,'const fresh=1;');
  run('unpack');
  assert.equal(read(main),'const fresh=1;');
  write(main,'const local=1;');
  write(js,'const remote=2;');
  write(art,packed(picture,'remote art'));
  assert.match(run('unpack',true),/main\.js/);
  assert.equal(read(main),'const local=1;');
  assert.equal(read(picture),'picture');
  assert.match(run('pack',true),/door\.png/);
  assert.equal(read(js),'const remote=2;');
  write(main,read(js));
  run('unpack');
  assert.equal(read(picture),'remote art');
});

test('even a warm checkout rejects damaged assets before overwriting code',t=>{
  const {read,write,run,main,js,art}=project(t);
  run('unpack');
  const original=read(main);
  write(js,'// changed upstream');
  write(art,read(art).replace(/"d":"[^"]+"/,'"d":"YQ=="'));
  assert.match(run('unpack',true),/Повреждён/);
  assert.equal(read(main),original);
});

test('a newly added asset and an upstream update survive a round trip',t=>{
  const {file,read,write,run,main,js,art,picture,packed}=project(t);
  run('unpack');
  const extra='src/assets/world/fire.webp';
  write(extra,'fire');
  write(main,'// Local build');
  run('pack');
  assert.match(read(art),/fire\.webp/);
  const updated=read(art)+packed('src/assets/world/new.png','new');
  write(art,updated);
  assert.match(run('pack',true),/new\.png/);
  assert.equal(read(js),'// Local build');
  assert.equal(read(art),updated);
  run('unpack');
  assert.equal(read('src/assets/world/new.png'),'new');
  assert.equal(read(picture),'picture');
  fs.rmSync(file(extra));
  run('pack');
  assert.doesNotMatch(read(art),/fire\.webp/);
});
