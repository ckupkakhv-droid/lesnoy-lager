// Only the compact rules and validation are needed by camp save/load.
// Routes start in the north at a call and leave to the south at a beacon.
// Paths are cell indices, row-major. Each step crosses a common edge.
export const firstWatch=40;
export const watchCount=12;
export const extraWatch=firstWatch+watchCount;
const routes=[
  [1,4,7],
  [0,3,4,7],
  [2,5,4,3,6],
  [0,1,4,5,8],
  [1,0,3,4,7,8],
  [2,1,0,3,4,7,6],
  [0,3,6,7,4,5,8],
  [1,2,5,4,3,6,7],
  [2,5,8,7,4,1,0,3,6],
  [0,1,2,5,4,3,6,7,8],
  [1,0,3,4,5,8,7,6],
  [0,3,6,7,4,1,2,5,8]
];
const order=["deer","boar","wolf","moose","boar","deer","wolf","deer","moose","wolf","moose","deer"];
const gates=[8,9,13,17];
export const gateWatch=i=>gates[Math.min(3,Math.floor(i/3))];
export function nights(s) {
  const i=s.watch?.stars.indexOf(0)??0;
  return i<0?watchCount:i;
}
const cap=(v,n)=>Number.isSafeInteger(v)&&v>0?Math.min(v,n):0;
export function readWatch(raw,done) {
  let ok=true;
  const stars=routes.map((_,i)=>{
    const n=ok && done>=gateWatch(i)?cap(raw?.stars?.[i],3):0;
    if(!n) ok=false;
    return n;
  });
  return {stars,extra:ok?cap(raw?.extra,1e8):0};
}
const side=(i,j)=>j===i-3?1:j===i+1?2:j===i+3?4:8;
export const rotateTrack=mask=>((mask<<1)&15)|(mask>>3);
export const dial=(bits,i)=>(bits>>(2*i))&3;
export const turnLamp=(bits,i,n=1)=>{
  const j=i*2;
  return (bits&~(3<<j))|(((dial(bits,i)+n)&3)<<j);
};
export function lantern(d,i,bits) {
  let mark=d.pieces[i];
  for(let j=0;j<dial(bits,i);j++) mark=rotateTrack(mark);
  return mark;
}
export function trace(d,bits) {
  // A mirror only accepts a ray on an open end. Keep a visited mask
  // as a guard even for data from an unsupported edition of the game.
  const cells=[];
  let slot=d.start,entry=1,lit=0;
  while(slot>=0 && slot<=8 && !(lit&1<<slot)) {
    const piece=lantern(d,slot,bits);
    if(!(piece&entry)) break;
    const dir=piece^entry;
    cells.push(slot);
    lit|=1<<slot;
    if(slot===d.exit && dir===4) return {lit,cells,open:true};
    if(dir===2 && slot%3===2 || dir===8 && slot%3===0) break;
    entry=dir===1?4:dir===2?8:dir===4?1:2;
    slot+=dir===1?-3:dir===2?1:dir===4?3:-1;
  }
  return {lit,cells,open:false};
}
export function watchMission(s,key,done) {
  if(!s?.watch || !Number.isInteger(key) || key<firstWatch || key>extraWatch) return null;
  const i=key-firstWatch;
  if(i>nights(s) || done<gateWatch(i)) return null;
  const extra=i===watchCount;
  const round=extra?s.watch.extra:0;
  const n=extra?4+(round*5+1)%8:i;
  const biome=extra?(round+1)%4:Math.floor(i/3);
  const kind=order[extra?(round*5+3)%watchCount:i];
  const path=routes[n].map(k=>extra && Math.floor(round/8)%2?k+2-2*(k%3):k);
  const seed=37+43*n+round*271;
  const pieces=Array(9).fill(0);
  let fixed=0;
  for(let j=0;j<path.length;j++){
    const k=path[j];
    pieces[k]=(j?side(k,path[j-1]):1)|(j+1<path.length?side(k,path[j+1]):4);
    if(n<2 && (n===0?k!==4:j===0||j===3)) fixed|=1<<k;
  }
  // Non-route pieces open alternate connections on advanced crossings.
  if(n>=4) for(let k=0;k<9;k++) if(!pieces[k]) pieces[k]=(k+seed)%3?3:5;
  const d={key,watch:true,task:"watch",kind,biome,n,extra,round,seed,
    stops:n<2?1:n<7?2:3,path,start:path[0],exit:path[path.length-1],pieces,fixed,initial:0};
  for(let k=0;k<9;k++) if(pieces[k] && !(fixed&1<<k)) {
    const spin=n===0?1:n===1?3:(seed*3+k*11+Math.floor(k/3)+Math.floor(seed/9))%4;
    d.initial=turnLamp(d.initial,k,spin);
  }
  if(trace(d,d.initial).open) d.initial=turnLamp(d.initial,path.find(k=>!(fixed&1<<k)));
  return d;
}
export function readCrossing(raw,d) {
  const found=cap(raw.found,d.stops);
  let bits=d.initial;
  if(found===d.stops && Number.isSafeInteger(raw.bits) && raw.bits>=0 && raw.bits<1<<18) {
    bits=0;
    for(let k=0;k<9;k++) if(d.pieces[k] && !(d.fixed&1<<k))
      bits=turnLamp(bits,k,dial(raw.bits,k));
  }
  return {key:d.key,id:raw.id,found,bits,misses:cap(raw.misses,99),hints:cap(raw.hints,99)};
}
