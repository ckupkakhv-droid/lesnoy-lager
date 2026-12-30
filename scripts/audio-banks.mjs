import {readFileSync,writeFileSync,mkdirSync,readdirSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {soundSets,clipPath,backing,splitBank} from "../src/js/audio-bank.js";

export const formats=["ogg","mp3"];
const keys=Object.values(soundSets).flat();
assert.equal(keys.length,new Set(keys).size);
assert.ok(!keys.includes(backing));

export function packEffects(buffers) {
  const head=Buffer.alloc(4*(buffers.length+1));
  head.writeUInt32BE(0x4c4c3031,0);
  let end=head.length;
  for(const [i,buf] of buffers.entries()) {
    assert.ok(buf.length);
    end+=buf.length;
    head.writeUInt32BE(end,(i+1)*4);
  }
  return Buffer.concat([head,...buffers]);
}

// Derive the URL from *all* clip contents including the seek table.
// A cached old game and the replacement can use different banks.
export function soundFiles(from,to) {
  const list={};
  for(const codec of formats) {
    for(const key of [...keys,backing]) assert.ok(readFileSync(join(from,clipPath(key,codec))).length>64,key);
    for(const [name,entries] of Object.entries(soundSets)) {
      const inputs=entries.map(key=>readFileSync(join(from,clipPath(key,codec))));
      const bytes=packEffects(inputs),ab=Uint8Array.from(bytes).buffer;
      const read=splitBank(ab,entries);
      for(const [i,raw] of inputs.entries()) assert.ok(raw.equals(Buffer.from(read(i))),entries[i]);
      const id=createHash("sha256").update(bytes).digest("hex").slice(0,12);
      const url="assets/audio/"+name+"-"+codec+"-"+id+".bin";
      (list[name]??={})[codec]=url;
      if(to) {
        mkdirSync(join(to,"assets/audio"),{recursive:true});
        writeFileSync(join(to,url),bytes);
      }
    }
  }
  return list;
}

export function soundRefs(root,built,js) {
  const wanted=new Set(formats.map(c=>clipPath(backing,c)));
  if(!built) {
    for(const codec of formats) for(const key of keys) wanted.add(clipPath(key,codec));
    soundFiles(root);
  } else {
    const files=readdirSync(join(root,"assets/audio"));
    for(const [name,entries] of Object.entries(soundSets)) for(const codec of formats) {
      const choices=files.filter(f=>f.startsWith(name+"-"+codec+"-") && f.endsWith(".bin"));
      assert.equal(choices.length,1,name+" "+codec);
      const file="assets/audio/"+choices[0];
      const data=readFileSync(join(root,file));
      assert.ok(file.endsWith(createHash("sha256").update(data).digest("hex").slice(0,12)+".bin"));
      splitBank(Uint8Array.from(data).buffer,entries);
      assert.ok(js.includes(file),file+" missing from bundle");
      wanted.add(file);
    }
  }
  return wanted;
}

export const audioSourceFiles=new Set(formats.flatMap(fmt=>keys.map(key=>clipPath(key,fmt))));
