// Build from the artist's original catalogue. Never decode, requantise or
// resample geometry, animation, texture or rig data. Common byte ranges are
// stored just once within each group, even across different models.
import {readFileSync,writeFileSync} from "node:fs";
import {join} from "node:path";
import {gzipSync,gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {modelGroup,modelKey,openingModels,readPack,unpackModel} from "../src/js/model-library.js";

export const modelSources=[...openingModels,"js/model-library.js"];

export function sourceLibrary(root) {
  const [bin,json]=openingModels.map(path=>readFileSync(join(root,path)));
  return {index:JSON.parse(json),data:gunzipSync(bin)};
}

export function splitModels(source) {
  const {index,data}=source;
  const grouped=new Map();
  for(const path of Object.keys(index.files)) {
    const name=modelGroup(modelKey(path));
    if(!grouped.has(name)) grouped.set(name,[]);
    grouped.get(name).push(path);
  }
  const parts={};
  for(const [name,paths] of grouped) {
    const ids=new Set(paths.flatMap(path=>index.files[path].slice(1)));
    const files={},ends=[],chunks=[],map=new Map();
    let size=0;
    for(const id of [...ids].sort((a,b)=>a-b)) {
      const bytes=data.subarray(id?index.ends[id-1]:0,index.ends[id]);
      assert.ok(bytes.length);
      map.set(id,ends.length);
      chunks.push(bytes);
      ends.push(size+=bytes.length);
    }
    for(const key of paths) {
      const [len,...refs]=index.files[key];
      files[key]=[len,...refs.map(id=>map.get(id))];
    }
    const directory=Buffer.from(JSON.stringify({ends,files}));
    const head=Buffer.alloc(4);
    head.writeUInt32BE(directory.length);
    const payload=gzipSync(Buffer.concat([head,directory,...chunks]),{level:9});
    const packed=readPack(gunzipSync(payload));
    for(const path of paths) {
      const key=modelKey(path);
      assert.deepEqual(unpackModel(packed,key),unpackModel(source,key),path);
    }
    parts[name]=payload;
  }
  return parts;
}

export function modelFiles(from,to) {
  const packs=splitModels(sourceLibrary(from));
  const names={};
  for(const [name,payload] of Object.entries(packs)) {
    const hash=createHash("sha256").update(payload).digest("hex").slice(0,12);
    const path="assets/models/actors-"+name+"-"+hash+".bin";
    writeFileSync(join(to,path),payload);
    names[name]=path;
  }
  return names;
}
