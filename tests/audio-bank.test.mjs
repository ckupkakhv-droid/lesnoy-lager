import assert from "node:assert/strict";
import {test} from "node:test";
import {setImmediate} from "node:timers/promises";
import {packEffects} from "../scripts/audio-banks.mjs";
import {splitBank,soundSets,SoundLibrary,backing} from "../src/js/audio-bank.js";

const bytes=v=>Uint8Array.from(v).buffer;
const keys=Object.values(soundSets).flat();
const contents=Object.fromEntries(Object.entries(soundSets).map(([name,list])=>[
  name,packEffects(list.map(key=>Buffer.from([keys.indexOf(key),9])))
]));
const banks={camp:{ogg:"camp.ogg",mp3:"camp.mp3"},woods:{ogg:"woods.ogg",mp3:"woods.mp3"}};
function rig({sound=true,music=true,codec="ogg",drop=()=>false,reject=()=>false}={}) {
  let active=0,peak=0;
  const requests=[],decoded=[];
  const bus={ctx:{
    async decodeAudioData(data) {
      const index=new Uint8Array(data)[0];
      structuredClone(data,{transfer:[data]});
      peak=Math.max(peak,++active);
      await setImmediate();
      active--;
      decoded.push(index);
      if(reject(index)) throw Error("Damaged clip");
      return index+1;
    }
  },sound,music,soundLevel:100,musicLevel:100,buf:new Map(),syncLoops(){}};
  const library=new SoundLibrary(bus,{banks,codec,load:async url=>{
    requests.push(url);
    await setImmediate();
    if(drop(url)) throw Error("Gateway unavailable");
    return url.startsWith("assets/")?bytes([97]):bytes(contents[url.split(".")[0]]);
  }});
  async function done() {
    for(let i=0;i<200 && library.pending.size;i++) await setImmediate();
    assert.equal(library.pending.size,0);
    assert.equal(library.opened.size,0);
    assert.equal(library.running,0);
    assert.ok(peak<=3);
  }
  return {bus,library,requests,decoded,done};
}

test("Audio cut points are exact even after the decoder detaches a previous file",()=>{
  const input=bytes(packEffects([Buffer.from([5]),Buffer.from([1,2,3])]));
  const take=splitBank(input,["wood","iron"]);
  const first=take(0);
  structuredClone(first,{transfer:[first]});
  assert.deepEqual(take(0),bytes([5]));
  assert.deepEqual(take(1),bytes([1,2,3]));
  assert.throws(()=>splitBank(input.slice(0,7),["a","b"]));
  assert.throws(()=>splitBank(input,["a"]));
  for(const [offset,n] of [[0,7],[4,6],[4,16],[8,999],[8,15]]) {
    const broken=input.slice(0);
    new DataView(broken).setUint32(offset,n);
    assert.throws(()=>splitBank(broken,["a","b"]));
  }
});

test("A muted bus does not download or decode, changing the music setting leaves effects alone",async()=>{
  const {bus,library,requests,decoded,done}=rig({sound:false,music:false});
  library.refresh();
  library.want("coin",true);
  assert.deepEqual(requests,[]);
  bus.sound=true;
  bus.soundLevel=0;
  library.refresh();
  assert.deepEqual(requests,[]);
  bus.soundLevel=40;
  library.refresh();
  library.want("pickaxe_1",true);
  library.refresh();
  await done();
  assert.deepEqual(requests.sort(),["camp.ogg","woods.ogg"]);
  assert.equal(decoded.length,54);
  keys.forEach((key,index)=>assert.equal(bus.buf.get(key),index+1));
  bus.music=true;
  library.refresh();
  await done();
  assert.equal(requests.length,3);
  assert.equal(bus.buf.get(backing),98);
});

test("A lost bank falls back once as a group and a broken individual decoder never blocks other clips",async()=>{
  let failed=false;
  const {library,requests,done,bus,decoded}=rig({drop:p=>p==="woods.ogg",reject:i=>{
    if(failed || i!==0) return false;
    failed=true;
    return true;
  }});
  library.refresh();
  await done();
  assert.deepEqual(requests.filter(k=>!k.includes("/")).sort(),["camp.mp3","camp.ogg","woods.mp3","woods.ogg"]);
  assert.equal(decoded.length,56);
  assert.equal(library.failed.size,0);
  assert.equal(bus.buf.size,55);
});

test("Mid-load mute cancels queued clips, and absence of both formats cannot create a request loop",async()=>{
  const {library,requests,done,bus}=rig({drop:()=>true,codec:"mp3"});
  library.refresh();
  bus.sound=false;
  bus.music=false;
  await done();
  assert.deepEqual(requests,["assets/audio/mp3/music_ukulele_loop.mp3","camp.mp3"]);
  bus.sound=true;
  library.refresh();
  await done();
  assert.equal(library.failed.size,54);
  const count=requests.length;
  for(let j=0;j<100;j++) library.want("tree_fall",true);
  assert.equal(requests.length,count);
});

test("Reconnect recovers a missing group once and observes muted settings",async()=>{
  let away=true;
  const {library,bus,requests,done,decoded}=rig({drop:url=>away&&url.startsWith("woods")});
  library.refresh();
  await done();
  assert.equal(library.failed.size,soundSets.woods.length);
  const count=requests.length;
  away=false;
  bus.sound=false;
  library.reconnect();
  await done();
  assert.equal(requests.length,count);
  bus.sound=true;
  library.refresh();
  library.reconnect();
  await done();
  library.reconnect();
  assert.deepEqual(requests.slice(count),["woods.ogg"]);
  assert.equal(decoded.length,55);
  assert.equal(bus.buf.size,55);
  assert.equal(library.failed.size,0);
});

test("Going online mid-batch defers retry until the failed reads have drained",async()=>{
  let offline=true;
  const {library,bus,requests,done}=rig({drop:()=>offline});
  library.refresh();
  library.reconnect();
  library.reconnect();
  await done();
  assert.equal(requests.length,12);
  assert.equal(library.failed.size,55);
  offline=false;
  library.reconnect();
  await done();
  assert.equal(requests.length,15);
  assert.equal(bus.buf.size,55);
});

test("The raven, hammer and Iskra share the decoder limit and are requested only on demand",async()=>{
  const {bus,library,requests,done}=rig({sound:false,music:false});
  library.want("iskra",true);
  library.want("raven_call",true);
  library.want("pass_hammer",true);
  assert.deepEqual(requests,[]);
  bus.sound=true;
  library.refresh();
  await done();
  assert.equal(bus.buf.size,54);
  assert.deepEqual(requests,["camp.ogg","woods.ogg"]);
  for(let i=0;i<800;i++) {
    library.want("iskra",true);
    library.want("pass_hammer",true);
    library.want("raven_call",true);
  }
  await done();
  assert.equal(bus.buf.size,57);
  assert.deepEqual(requests.slice(2),["assets/world/z-iskra.mp3","assets/world/z-hammer.mp3","assets/world/z-raven.mp3"]);
});

test("Unavailable optional audio cannot starve the camp, reconnect retries just what was missing",async()=>{
  let offline=true;
  const {bus,library,requests,done}=rig({drop:url=>url.includes("hammer") && offline});
  library.refresh();
  library.want("pass_hammer",true);
  await done();
  assert.equal(bus.buf.size,55);
  assert.equal(requests.length,4);
  assert.equal(library.failed.size,1);
  offline=false;
  library.reconnect();
  await done();
  assert.equal(bus.buf.size,56);
  assert.equal(requests.length,5);
  assert.equal(requests.at(-1),"assets/world/z-hammer.mp3");
});
