import {firstFlight,flightMission,readFlight,readFlights} from "./hunt/flight-state.js";
import {firstDrive,driveMission,readHerd,readDrive} from "./hunt/herd-state.js";
import {firstWatch,readWatch,watchMission,readCrossing} from "./hunt/watch-state.js";
import {firstSearch,readSearch,searchMission,readHunt} from "./hunt/search-state.js";
// Compact, language-independent data in the camp save. Field geometry,
// animations, input devices and timers are reconstructed on each visit.
import {tracks,readHut,readSurvey,patrolMission,firstPatrol} from "./hunt/hut-state.js";
export {tracks};
export const errands=[
  // Timberline. Learn to read two types of print and to move quietly.
  ["hare","look",0],["fox","hunt",0],["hare","rescue",0],["fox","call",0],
  // The flooded trail. Rain washes the signs from the ground.
  ["boar","look",1],["deer","call",1],["boar","hunt",1],["moose","rescue",1],
  // The pass. The wind shifts and the quarry moves at dusk.
  ["wolf","look",2],["bull","hunt",2],["deer","rescue",2],["wolf","call",2],
  // Deep winter. Return to the den and find the missing herd.
  ["fox","rescue",3],["moose","hunt",3],["wolf","hunt",3],["bull","call",3],
  ["deer","look",3],["moose","call",3],["bull","rescue",3],["wolf","look",3]
];
export const gearPrices={
  boots:[3,7,12],glass:[4,8,14],raven:[5,9,16],pipe:[4,9,14],cloak:[6,11,18]
};
const cap=(n,limit=1e6)=>Number.isSafeInteger(n)?Math.min(limit,Math.max(0,n)):0;
export const totalStars=s=>s.stars.reduce((sum,n)=>sum+n,0);
export const completed=s=>s.stars.findIndex(n=>!n)<0?errands.length:s.stars.findIndex(n=>!n);
export function rank(s) {
  const view=s.records.reduce((n,r)=>n+Math.min(8,r),0);
  const score=totalStars(s)+view;
  return [0,5,14,26,40,59,80,103].filter(n=>score>=n).length-1;
}
export function acceptsTrail(g) {
  return g?.heroKind==="goblin" && !!g.isBuilt?.("workbench");
}
export function gamePickup(g,base) {
  if(g.heroKind!=="goblin"||!g.trailCareer) return base;
  const s=g.trailCareer;
  const radius=s.gear.raven===3?Math.max(base,2.85):base;
  return radius+Number(!!s.flight?.stars[2])*.25+Number(!!s.flight?.stars[8])*.25;
}
export function fieldMission(s,key) {
  if(!Number.isInteger(key) || key<0 || key>=errands.length+3 || key>completed(s) && key<errands.length) return null;
  if(key<errands.length) {
    const [kind,task,biome]=errands[key];
    return {key,kind,task,biome,level:Math.floor(key/4),special:false};
  }
  if(completed(s)<4) return null;
  // Three commissions stay on the board until one is completed. They
  // rotate with play time, never by changing the system clock or locale.
  const slot=key-errands.length,turn=s.round;
  const count=completed(s)<8?3:7;
  // With seven species there is no overlap between adjacent boards.
  const kind=tracks[(turn*3+slot+(count===3?turn:0))%count];
  const task=["hunt","rescue","call","look"][(turn+slot)%4];
  const biome=(turn+slot)%Math.min(4,1+Math.floor(completed(s)/4));
  return {key,kind,task,biome,level:Math.min(5,1+Math.floor(turn/3)),special:true};
}
export function restoreTrail(raw) {
  let open=true;
  const stars=errands.map((_,i)=>{
    const value=open?cap(raw?.stars?.[i],3):0;
    if(!value) open=false;
    return value;
  });
  const result={stars,records:tracks.map((_,i)=>cap(raw?.records?.[i])),
    gear:Object.fromEntries(Object.keys(gearPrices).map(k=>[k,cap(raw?.gear?.[k],gearPrices[k].length)])),
    marks:cap(raw?.marks,1e9),round:cap(raw?.round),trips:cap(raw?.trips,1e9),
    rescues:cap(raw?.rescues),sightings:cap(raw?.sightings),earned:cap(raw?.earned,1e9),
    rare:tracks.map((_,i)=>cap(raw?.rare?.[i],3)),outing:null};
  result.hut=readHut(raw?.hut,completed(result));
  result.search=readSearch(raw?.search,completed(result));
  result.watch=readWatch(raw?.watch,completed(result));
  result.herd=readHerd(raw?.herd,completed(result));
  result.flight=readFlights(raw?.flight,completed(result),result.gear.raven);
  const trip=raw?.outing;
  const def=trip && missionOf(result,trip.key);
  if(def && trip.id===result.trips && trip.id>0) {
    result.outing=def.flight?readFlight(trip,def,result.gear):def.herd?readDrive(trip,def):def.watch?readCrossing(trip,def):def.search?readHunt(trip,def):def.patrol?readSurvey(trip,def,result.hut):{
      key:def.key,id:trip.id,signs:cap(trip.signs,signCount(def)),misses:cap(trip.misses,99),
      assist:cap(trip.assist,3+Number(!!result.search.badges[11])+Number(!!result.watch.stars[2])),calls:cap(trip.calls,1),snags:cap(trip.snags,2),
      care:!!trip.care,unsteady:trip.unsteady===true,atHide:trip.atHide===true && trip.signs===signCount(def),
      side:[-1,0,1].includes(trip.side)?trip.side:0,scares:cap(trip.scares,99),
      lured:trip.lured===true && result.gear.pipe>0
    };
  }
  return result;
}
export function trailSave(s) {
  return s && (s.trips || s.marks || completed(s)) ? restoreTrail(s) : undefined;
}
function missionOf(s,key) {
  if(key>=firstFlight) return flightMission(s,key,completed(s));
  if(key>=firstDrive) return driveMission(s,key,completed(s));
  if(key>=firstWatch) return watchMission(s,key,completed(s));
  if(key>=firstSearch) return searchMission(s,key,completed(s));
  if(key>=firstPatrol) return patrolMission(s,key,completed(s));
  return fieldMission(s,key);
}
export function readMission(s,peaceful=false) {
  const trip=s.outing;
  if(!trip || trip.id!==s.trips) return null;
  const def=missionOf(s,trip.key);
  if(!def || def.herd || def.patrol || def.watch || def.search) return def;
  if(def.flight) return {...def,task:!peaceful && trip.mode==="hunt"?"hunt":"look"};
  if((trip.care || peaceful) && def.task==="hunt") def.task="look";
  // A silver coat is a deterministic encounter, fixed for this saved walk.
  const variant=def.special?1+(s.round+def.key+Math.floor(s.round/5))%3:
    [3,7,11,15,19].includes(def.key)?1+Math.floor(def.key/4)%3:0;
  return {...def,variant};
}
export function signCount(def) {
  return def.flight?def.count:def.key===0?1:def.level>=3?3:2;
}
export function startTrail(g,key,care=false) {
  if(!acceptsTrail(g)) return false;
  const s=g.trailCareer;
  if(!s || s.outing || !fieldMission(s,key) || s.trips>=1e9) return false;
  s.outing={key,id:++s.trips,signs:0,misses:0,assist:0,calls:0,snags:0,care:!!(g.peaceful||care),
    atHide:false,side:0,scares:0,lured:false,unsteady:false};
  return true;
}
export function shelveTrail(g,id) {
  const s=g.trailCareer;
  if(!acceptsTrail(g)||!s?.outing||id!==s.outing.id) return false;
  s.outing=null;
  return true;
}
export function buyFieldKit(g,key,level) {
  const s=g.trailCareer;
  if(!acceptsTrail(g)||!s||typeof key!=="string"||!Object.hasOwn(gearPrices,key)||s.gear[key]!==level) return false;
  const cost=gearPrices[key][level];
  if(!cost || cost>s.marks) return false;
  s.marks-=cost;
  s.gear[key]++;
  return true;
}
export function trailFee(def,s,stars) {
  const first=!def.special && !s.stars[def.key];
  const record=def.special?stars:Math.max(0,stars-s.stars[def.key]);
  const marks=1+record+(def.special?2:first?1:0)+Number(def.task==="rescue" && !!s.herd?.stars[5])+
    Number(def.task==="look" && !!s.flight?.stars[5])+Number(def.task==="hunt" && !!s.flight?.stars[11]);
  const coins=first?14+def.level*7+stars*2:def.special?24+def.level*6+stars*3:4+def.level+stars;
  return {marks,coins};
}

// All gameplay state is awarded in the same camp save as clearing the
// outing. A second touch, a stale finish event or a reload cannot pay it.
export function finishTrail(g,id,proof,harvest) {
  if(!acceptsTrail(g)) return null;
  const s=g.trailCareer,a=s?.outing;
  const def=a && readMission(s,g.peaceful);
  if(!def || def.flight || def.herd || def.patrol || def.search || def.watch || a.id!==id || a.signs!==signCount(def) || !a.atHide ||
     !proof || proof.task!==def.task || proof.id!==id || !proof.complete ||
     def.task==="call" && !a.calls || def.task==="rescue" && a.snags!==2) return null;
  const stars=1+Number(!a.misses)+Number(!a.scares && !a.unsteady && proof.precise);
  const species=tracks.indexOf(def.kind);
  const {coins,marks}=trailFee(def,s,stars);
  const before=rank(s);
  s.outing=null;
  if(def.special) s.round++;
  else s.stars[def.key]=Math.max(s.stars[def.key],stars);
  s.records[species]++;
  if(def.variant) s.rare[species]=Math.max(s.rare[species],stars);
  s.marks+=marks;
  s.earned+=coins;
  g.coins+=coins;
  g.stats.earned+=coins;
  g.stats.lastProgress=g.time;
  if(def.task==="rescue") s.rescues++;
  if(def.task!=="hunt") s.sightings++;
  if(g.fieldbook37?.pages && g.fieldbook37.pages[def.kind]!=="seen") g.fieldbook37.pages[def.kind]=def.task==="hunt"?"hunt":"seen";
  const loot=def.task==="hunt"?harvest?.(def.kind):null;
  return {key:def.key,kind:def.kind,variant:def.variant,task:def.task,stars,coins,marks,
    rank:rank(s),promotion:rank(s)>before,misses:a.misses,scares:a.scares,loot};
}
