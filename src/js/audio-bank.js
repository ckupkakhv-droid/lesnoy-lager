// Preserve every source clip and both codecs. Production joins the bytes
// per group, while the development server can serve the original files.
export const soundSets={
  camp:[
    "ui_click","axe_hit_1","axe_hit_2","axe_hit_3","pickup_log","tree_fall",
    "unload_warehouse","coin","till","customer_happy","puff","backpack_full",
    "hologram_tick","hologram_complete","quest_complete","upgrade_bought",
    "warning_alert","footstep_grass_1","footstep_grass_2","voice_mmm",
    "coin_rain","gold_tree_chime","forest_birds_loop","wind_pines_loop"
  ],
  woods:[
    "worker_hired","sawmill_loop","tree_fall_heavy","pickaxe_1","pickaxe_2",
    "ore_break","gate_open","merchant_bell","merchant_cart","scissors_shear",
    "berry_pick","leather_work","jar_clink","tannery_splash","anvil_hit",
    "smelter_pour","club_hit","rabbit_flee","hunting_horn","boar_grunt",
    "boar_charge","deer_snort","mouflon_bleat","wolf_scare","wolf_whimper",
    "voice_oof","heart_heal","spinning_wheel_loop","charcoal_pit_loop","cooking_pot_loop"
  ]
};
export const backing="music_ukulele_loop";
export const clipPath=(key,codec)=>"assets/audio/"+(codec==="mp3"?"mp3/":"")+key+"."+codec;
const banks=typeof CAMP_SOUND_FILES==="undefined"?null:CAMP_SOUND_FILES;
const formats=["ogg","mp3"];
const indexes=new Map();
for(const [name,keys] of Object.entries(soundSets))
  keys.forEach((key,i)=>indexes.set(key,{name,i,keys}));
indexes.set(backing,{name:"music",i:0,keys:[backing]});
// These short effects are optional. An outing or a fitted machine
// requests its own clip and uses the same decoder slots as the camp.
indexes.set("pass_hammer",{url:"assets/world/z-hammer.mp3"});
indexes.set("raven_call",{url:"assets/world/z-raven.mp3"});
indexes.set("iskra",{url:"assets/world/z-iskra.mp3"});
indexes.set("snow_step",{url:"assets/world/z-snow.mp3"});
indexes.set("water_step",{url:"assets/world/z-puddle.mp3"});
indexes.set("night_wolf",{url:"assets/world/z-howl.mp3"});
indexes.set("night_stag",{url:"assets/world/z-bugle.mp3"});
indexes.set("night_moose",{url:"assets/world/z-moose.mp3"});

// Per-clip slices are fresh ArrayBuffers because decodeAudioData can
// detach its input. Keep the master copy intact until every slice is read.
export function splitBank(data,keys) {
  const start=4*(keys.length+1);
  if(data.byteLength<start) throw Error("Short audio index");
  const table=new DataView(data,0,start);
  const cuts=[start];
  if(table.getUint32(0)!==0x4c4c3031) throw Error("Unknown audio bank");
  for(let i=1;i<=keys.length;i++) {
    const next=table.getUint32(4*i);
    if(next<=cuts[i-1] || next>data.byteLength) throw Error("Invalid audio offsets");
    cuts.push(next);
  }
  if(cuts.at(-1)!==data.byteLength) throw Error("Incomplete audio bank");
  return i=>data.slice(cuts[i],cuts[i+1]);
}

async function read(url) {
  const controller=new AbortController();
  const expiry=setTimeout(()=>controller.abort(),12000);
  try {
    const r=await fetch(url,{signal:controller.signal});
    if(!r.ok) throw Error("Sound unavailable");
    return await r.arrayBuffer();
  } finally {clearTimeout(expiry);}
}

export class SoundLibrary {
  pending=new Map();
  queue=[];
  running=0;
  opened=new Map();
  failed=new Map();

  constructor(bus,settings={}) {
    this.bus=bus;
    this.banks=settings.banks===undefined?banks:settings.banks;
    this.load=settings.load||read;
    this.prefer=settings.codec||(document.createElement("audio").canPlayType('audio/ogg; codecs="opus"')?"ogg":"mp3");
    this.limit=3;
  }
  allowed(key) {
    const b=this.bus;
    return key===backing?b.music && b.musicLevel>0:b.sound && b.soundLevel>0;
  }
  // Selectors are checked on every batch so muting a bus stops new work.
  // Neither the first click nor a slow decode may delay the first frame.
  refresh() {
    if(this.allowed(backing)) this.want(backing);
    if(this.allowed("ui_click")) {
      this.want("forest_birds_loop");
      this.want("wind_pines_loop");
      for(const keys of Object.values(soundSets)) for(const key of keys) this.want(key);
    }
  }
  reconnect() {
    // A cached rejection can still be in use by the tail of the queue.
    // Discard that batch first, then retry only the missing recordings.
    this.resumeWhenIdle=this.running>0;
    if(!this.resumeWhenIdle && this.failed.size) {
      const optional=[];
      for(const key of this.failed.keys()) if(indexes.get(key)?.url) optional.push(key);
      this.failed.clear();
      for(const key of optional) this.want(key,true);
      this.refresh();
    }
  }
  want(key,urgent=false) {
    const slot=indexes.get(key),bus=this.bus;
    if(!slot || bus.buf.has(key) || !this.allowed(key)) return;
    if(this.pending.has(key)) {
      if(urgent) {
        const i=this.queue.indexOf(key);
        if(i>0) this.queue.unshift(...this.queue.splice(i,1));
      }
      return;
    }
    if(performance.now()<(this.failed.get(key)||0)) return;
    this.pending.set(key,slot);
    if(urgent) this.queue.unshift(key);
    else this.queue.push(key);
    this.drain();
  }
  drain() {
    while(this.running<this.limit && this.queue.length) {
      const key=this.queue.shift();
      if(!this.allowed(key)) {
        this.pending.delete(key);
        continue;
      }
      this.running++;
      this.fetchClip(key,this.pending.get(key)).then(value=>{
        if(value) {
          this.bus.buf.set(key,value);
          this.bus.ok=true;
          this.failed.delete(key);
          if(key===backing || key.endsWith("_loop")) this.bus.syncLoops();
        }
      }).catch(()=>{
        this.failed.set(key,performance.now()+15000);
      }).finally(()=>{
        this.pending.delete(key);
        this.running--;
        this.drain();
        if(!this.running) {
          this.opened.clear();
          if(this.resumeWhenIdle) this.reconnect();
        }
      });
    }
  }
  async bytes(key,slot,codec) {
    if(key===backing || !this.banks) return this.load(clipPath(key,codec));
    const path=this.banks[slot.name][codec];
    if(!this.opened.has(path)) {
      const pack=this.load(path).then(ab=>splitBank(ab,slot.keys));
      this.opened.set(path,pack);
    }
    return (await this.opened.get(path))(slot.i);
  }
  async fetchClip(key,slot) {
    if(slot.url) {
      const bytes=await this.load(slot.url);
      if(this.allowed(key)) return this.bus.ctx.decodeAudioData(bytes);
      return;
    }
    for(let i=0;i<2;i++) {
      const codec=i?formats.find(c=>c!==this.prefer):this.prefer;
      try {
        const bytes=await this.bytes(key,slot,codec);
        // Firefox can invoke a legacy callback before it settles the
        // promise. Release the decoder slot only when that promise settles.
        return await this.bus.ctx.decodeAudioData(bytes);
      } catch(err) {
        if(i) throw err;
        if(!this.allowed(key)) return;
      }
    }
  }
}
