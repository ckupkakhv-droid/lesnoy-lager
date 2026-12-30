// Development uses the original GLB catalogue. The release builder writes
// self-contained packs, each with a small table of its shared byte ranges.
// The menu and the renderer must consume exactly the same opening URL.
const files=typeof CAMP_MODEL_FILES==="undefined"?null:CAMP_MODEL_FILES;
export const openingModels=typeof CAMP_PACKED_MODELS==="undefined"?
  ["assets/models/characters.bin","assets/models/characters.json"]:[CAMP_MODEL_FILES.camp];

export function modelGroup(key) {
  switch(key) {
    case "q:A_Boar": case "q:A_Deer": case "q:A_Wolf": return "woods";
    case "q:A_Mouflon": case "q:A_MouflonSheared": case "q:P_Shears": return "wool";
    case "q:Worker_Male": case "q:Cashier_Taiga": return "crew";
    default:return "camp";
  }
}

export const modelKey=name=>"q:"+name.slice("characters/".length,-4);

export function readPack(raw) {
  const data=new Uint8Array(raw);
  const length=new DataView(data.buffer,data.byteOffset,data.byteLength).getUint32(0);
  if(length===0 || length>65536 || length+4>=data.length) throw Error("Invalid model directory");
  const index=JSON.parse(new TextDecoder().decode(data.subarray(4,4+length)));
  const bytes=data.subarray(4+length);
  if(!Array.isArray(index.ends) || !index.files || !index.ends.length ||
     index.ends.at(-1)!==bytes.byteLength ||
     index.ends.some((n,i)=>!Number.isSafeInteger(n) || n<=(index.ends[i-1]||0))) throw Error("Incomplete model pack");
  // Check all ranges before caching a group or allocating a GLB. A partial
  // index must fail the request as a whole, so a fresh retry can replace it.
  for(const entry of Object.values(index.files)) {
    if(!Array.isArray(entry) || entry.length<2) throw Error("Invalid model entry");
    let n=0;
    for(let i=1;i<entry.length;i++) {
      const id=entry[i];
      if(!Number.isSafeInteger(id) || id<0 || id>=index.ends.length) throw Error("Unknown model chunk");
      n+=index.ends[id]-(id?index.ends[id-1]:0);
    }
    if(n!==entry[0] || n>33554432) throw Error("Invalid model length");
  }
  return {index,data:bytes};
}

export function unpackModel({index,data},key) {
  const path="characters/"+key.slice(2)+".glb";
  const record=index.files[path];
  if(!record) throw Error("Missing model "+key);
  const output=new Uint8Array(record[0]);
  let cursor=0;
  for(let i=1;i<record.length;i++) {
    const id=record[i],from=id?index.ends[id-1]:0,to=index.ends[id];
    output.set(data.subarray(from,to),cursor);
    cursor+=to-from;
  }
  if(cursor!==output.length) throw Error("Incomplete model "+key);
  return output.buffer;
}

export function modelLibrary(fetchBytes,inflate,urls=files,lateTimeout=24000) {
  const pending=new Map(),interrupted=new Set();
  async function load(name) {
    if(urls) {
      // A proxy can go silent after headers. Bound the whole late transfer
      // including response.arrayBuffer(), without cutting off the opening
      // download on a slow connection.
      if(name==="camp") return readPack(await inflate(await fetchBytes(urls[name])));
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),lateTimeout);
      try {return readPack(await inflate(await fetchBytes(urls[name],controller.signal)));}
      finally {clearTimeout(timer);}
    }
    const [raw,index]=await Promise.all(openingModels.map(path=>fetchBytes(path)));
    return {index:JSON.parse(new TextDecoder().decode(index)),data:new Uint8Array(await inflate(raw))};
  }
  function request(name) {
    if(!urls) name="camp";
    if(!pending.has(name)) {
      interrupted.delete(name);
      const result=load(name).catch(error=>{
        interrupted.add(name);
        pending.delete(name);
        throw error;
      });
      pending.set(name,result);
    }
    return pending.get(name);
  }
  return {
    // A failed preload never poisons a later request. Optional scenery may
    // come back online after a player has already started walking.
    prepare(name) {return request(name).then(()=>true,()=>false);},
    // First boar spawns after a short delay. Resume the interrupted
    // preload even before there is a live animal asking for its GLB.
    reconnect() {return Promise.all([...interrupted].map(name=>this.prepare(name)));},
    async get(key) {return unpackModel(await request(modelGroup(key)),key);}
  };
}
