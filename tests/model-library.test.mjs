import {test} from "node:test";
import assert from "node:assert/strict";
import {gunzipSync} from "node:zlib";
import {splitModels} from "../scripts/model-packs.mjs";
import {modelLibrary,modelGroup,readPack,unpackModel} from "../src/js/model-library.js";

// A tiny source catalogue with overlapping blocks, repeated references,
// non-sequential keys and common bytes across regions. No downloads.
const files={
  "characters/Cowboy_Male.glb":[4,2,0,2],
  "characters/Goblin_Male.glb":[3,1,2],
  "characters/Worker_Male.glb":[3,1,2],
  "characters/A_Wolf.glb":[6,4,1,2],
  "characters/A_Boar.glb":[3,1,2],
  "characters/A_MouflonSheared.glb":[7,2,2,3,4]
};
const source={index:{files,ends:[2,4,5,7,10]},data:Uint8Array.from([41,19,32,27,17,15,38,60,33,52])};
const packed=splitModels(source);
const urls={camp:"home",woods:"grove",crew:"team",wool:"sheep"};
const bytes=buffer=>Array.from(new Uint8Array(buffer));

test("split catalogue preserves GLB bytes, offsets and independent array buffers",async()=>{
  assert.deepEqual(Object.keys(packed).sort(),["camp","crew","woods","wool"]);
  const core=readPack(gunzipSync(packed.camp));
  assert.equal(core.data.length,5);
  assert.deepEqual(bytes(unpackModel(core,"q:Cowboy_Male")),[17,41,19,17]);
  const first=unpackModel(core,"q:Goblin_Male");
  new Uint8Array(first).fill(11);
  assert.deepEqual(bytes(unpackModel(core,"q:Goblin_Male")),[32,27,17]);
  assert.throws(()=>unpackModel(core,"q:A_Wolf"),/Missing/);
  const flock=readPack(gunzipSync(packed.wool));
  assert.deepEqual(bytes(unpackModel(flock,"q:A_MouflonSheared")),[17,17,15,38,60,33,52]);
  assert.deepEqual(["A_Mouflon","A_MouflonSheared","P_Shears","Worker_Male","Cashier_Taiga",
    "A_Boar","A_Deer","A_Wolf","Cowboy_Male","Goblin_Male","S_Axe"].map(k=>modelGroup("q:"+k)),
    ["wool","wool","wool","crew","crew","woods","woods","woods","camp","camp","camp"]);
});

test("parallel fetches join one request, failed visits retry independently of the opening",async()=>{
  const log=[];
  let offline=true;
  const library=modelLibrary(async name=>{
    log.push(name);
    if(name==="home") return packed.camp;
    if(name!=="grove") throw Error("Wrong region");
    if(offline) throw Error("Offline");
    return packed.woods;
  },gunzipSync,urls);
  const hero=library.get("q:Cowboy_Male");
  const other=library.get("q:Goblin_Male");
  assert.deepEqual(log,["home"]);
  const [warm]=await Promise.all([library.prepare("woods"),assert.rejects(library.get("q:A_Boar"),/Offline/)]);
  assert.equal(warm,false);
  assert.deepEqual(bytes(await hero),[17,41,19,17]);
  assert.deepEqual(bytes(await other),[32,27,17]);
  offline=false;
  const [wolf,boar]=await Promise.all(["q:A_Wolf","q:A_Boar"].map(library.get));
  assert.deepEqual(bytes(wolf),[60,33,52,32,27,17]);
  assert.deepEqual(bytes(boar),[32,27,17]);
  await library.get("q:Cowboy_Male");
  assert.equal(await library.prepare("woods"),true);
  assert.deepEqual(log,["home","grove","grove"]);
});

test("reject truncated payloads without wedging the next load",async()=>{
  const input=gunzipSync(packed.wool);
  assert.throws(()=>readPack(input.subarray(0,-1)),/Incomplete/);
  assert.throws(()=>readPack(new Uint8Array(8)),/Invalid/);
  let calls=0;
  const library=modelLibrary(async()=>++calls===1?input.subarray(0,-1):input,v=>v,urls);
  assert.equal(await library.prepare("wool"),false);
  assert.equal(await library.prepare("wool"),true);
  assert.equal(calls,2);
});

test("reconnecting warms only interrupted regions and joins a concurrent load",async()=>{
  const log=[];
  const library=modelLibrary(async name=>{
    log.push(name);
    if(name==="home") return packed.camp;
    if(name!=="grove" || log.length===2) throw Error("Interrupted");
    return packed.woods;
  },gunzipSync,urls);
  await library.prepare("camp");
  assert.deepEqual(await library.reconnect(),[]);
  assert.equal(await library.prepare("woods"),false);
  const again=library.reconnect();
  const animal=library.get("q:A_Wolf");
  assert.deepEqual(await again,[true]);
  assert.deepEqual(bytes(await animal),[60,33,52,32,27,17]);
  assert.deepEqual(await library.reconnect(),[]);
  assert.deepEqual(log,["home","grove","grove"]);
});

test("an unresponsive secondary request can be retried without imposing a deadline on the opening",async()=>{
  let loads=0;
  const library=modelLibrary(async(name,signal)=>{
    if(name==="home") {
      assert.equal(signal,undefined);
      return packed.camp;
    }
    if(++loads===1) return new Promise((resolve,reject)=>{
      signal.addEventListener("abort",()=>reject(Error("Interrupted")),{once:true});
    });
    return packed.crew;
  },gunzipSync,urls,10);
  assert.equal(await library.prepare("camp"),true);
  assert.equal(await library.prepare("crew"),false);
  assert.deepEqual(bytes(await library.get("q:Worker_Male")),[32,27,17]);
  assert.equal(loads,2);
});
test("bad ranges and invalid decoded sizes cannot be cached",()=>{
  const raw=gunzipSync(packed.woods);
  const size=raw.readUInt32BE(0);
  const index=JSON.parse(raw.subarray(4,size+4));
  function changed(edit) {
    const out=structuredClone(index);
    edit(out);
    const header=Buffer.from(JSON.stringify(out));
    const len=Buffer.alloc(4);
    len.writeUInt32BE(header.length);
    return Buffer.concat([len,header,raw.subarray(size+4)]);
  }
  assert.throws(()=>readPack(changed(i=>i.ends[0]=0)),/Incomplete/);
  assert.throws(()=>readPack(changed(i=>i.files["characters/A_Boar.glb"][1]=-1)),/Unknown/);
  assert.throws(()=>readPack(changed(i=>i.files["characters/A_Boar.glb"][0]=42)),/length/);
});
