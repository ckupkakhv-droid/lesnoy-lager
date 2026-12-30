import {nights} from "./watch-state.js";
import {acceptsTrail,completed,readMission,rank} from "../trail-state.js";
import {crossing,sitePrices,boxCount,tradeCosts,hides,hutCapacity,firstPatrol,openZones,keepPicture,readSurvey,folderSize,coatSlot,tracks} from "./hut-state.js";

export function hasCabin(g) {
  return acceptsTrail(g) && !!g.trailCareer && completed(g.trailCareer)>=4;
}
export function supplyPrice(s,name,level) {
  if(typeof name!=="string"||!Object.hasOwn(sitePrices,name)||s.hut[name]!==level) return 0;
  return sitePrices[name][level] || 0;
}
export function improve(g,name,level) {
  if(!hasCabin(g)) return false;
  const s=g.trailCareer,cost=supplyPrice(s,name,level);
  if(!cost || cost>s.hut.supplies) return false;
  s.hut[name]++;s.hut.supplies-=cost;
  return true;
}
export function inReach(g,ops) {
  const h=g.world?.hero,list=[];
  if(!h || g.uf || g.passenger39?.aboard || !hasCabin(g)) return list;
  const hold=g.trailCareer.hut;
  const radius=[1.05,1.56,2,2.85][hold.sled];
  let room=hutCapacity(hold)-boxCount(hold);
  // Only actual loose game within arm's reach. Never drain the backpack,
  // market, crafting benches, reservations or the original travois.
  for(const d of g.drops) {
    if(room<=0) break;
    if(d.from!=="hunt" || d===g.iskra?.guide.carried || !hides.includes(d.item) || !(d.life>0) ||
       !(Math.hypot(d.x-h.x,d.z-h.z)<=radius) || !ops.mayStow(d)) continue;
    list.push(d);room--;
  }
  return list;
}
export function stow(g,ops) {
  const batch=inReach(g,ops);
  if(!batch.length) return 0;
  const stock=g.trailCareer.hut.stock,taken=new Set(batch);
  let kept=0;
  for(const d of g.drops) {
    if(taken.has(d)) {
      stock[hides.indexOf(d.item)]++;
      g.events.push({type:"dropGone",drop:d});
    } else g.drops[kept++]=d;
  }
  g.drops.length=kept;
  g.stats.dropsPicked+=batch.length;
  return batch.length;
}
export function withdraw(g,index,ops) {
  if(!hasCabin(g)||g.uf||g.passenger39?.aboard||!Number.isInteger(index)||!hides[index]) return 0;
  const stock=g.trailCareer.hut.stock;
  if(!stock[index] || g.bag.length+g.pending.length>=g.cap || !ops.mayCarry(hides[index])) return 0;
  const {x,z}=g.world.hero;
  const item=hides[index];
  stock[index]--;g.bag.push(item);
  g.events.push({type:"toBag",item,x,z,y:.42,slot:g.bag.length-1});
  return 1;
}
export function barter(g,index,count) {
  if(!hasCabin(g)||!Number.isInteger(index)||!tradeCosts[index]) return false;
  const hut=g.trailCareer.hut,cost=tradeCosts[index];
  if(hut.stock[index]!==count || count<cost || hut.supplies>=1e9) return false;
  hut.stock[index]-=cost;
  hut.supplies++;
  return true;
}

export function assignPatrol(g,zone) {
  if(!hasCabin(g) || !Number.isInteger(zone) || zone<0 || zone>=openZones(completed(g.trailCareer))) return false;
  const s=g.trailCareer;
  if(s.outing || s.trips>=1e9) return false;
  s.outing=readSurvey({id:++s.trips},{key:firstPatrol+zone},s.hut);
  return true;
}
export function supplyAmount(hut,def,stars,s) {
  return 2+Number(!!s && nights(s)>=6)+def.biome+Number(stars===3)+Number(hut.feeder>0)+Number(hut.feeder===3)+Number(hut.feeder===2&&stars===3);
}
export function patrolEnd(g,id,proof,thumbnail) {
  if(!hasCabin(g)) return null;
  const s=g.trailCareer,a=s.outing,def=a && readMission(s,true);
  if(!def?.patrol || a.id!==id || a.mask!==7 || !a.installed ||
      !proof?.complete || proof.id!==id || proof.task!=="camera" || proof.post!==a.post ||
      a.post!==crossing(s.hut,def).target) return null;
  const hut=s.hut,before=rank(s);
  const stars=1+Number(a.misses<1)+Number(proof.precise);
  const mark=coatSlot(def.kind,def.variant);
  const old=hut.album[mark]?.stars||0;
  const fresh=keepPicture(hut,def,stars,thumbnail);
  const bonus=fresh && folderSize(hut)===21;
  const marks=2+Math.max(0,stars-old)+Number(hut.blind===3)+(bonus?30:0);
  const supplies=supplyAmount(hut,def,stars,s);
  const coins=12+stars*4+def.biome*7+(fresh?18:0)+(bonus?450:0);
  s.outing=null;
  hut.supplies+=supplies;
  hut.runs[def.biome]++;
  const species=tracks.indexOf(def.kind);
  s.records[species]++;
  s.rare[species]=Math.max(s.rare[species],stars);
  s.sightings++;
  s.marks+=marks;
  s.earned+=coins;
  g.coins+=coins;g.stats.earned+=coins;g.stats.lastProgress=g.time;
  if(g.fieldbook37?.pages) g.fieldbook37.pages[def.kind]="seen";
  return {...def,fresh,bonus,supplies,marks,stars,coins,rank:rank(s),promotion:rank(s)>before,misses:a.misses,scares:0};
}
export function smallFrame(source) {
  if(!source || !source.width || !source.height) return "";
  try {
    const canvas=document.createElement("canvas");
    const context=canvas.getContext("2d",{alpha:false});
    if(!context) return "";
    const edge=Math.min(source.width,source.height);
    for(const n of [154,120,88]) {
      canvas.width=n;canvas.height=n;
      context.drawImage(source,(source.width-edge)/2,(source.height-edge)/2,edge,edge,0,0,n,n);
      const thumb=canvas.toDataURL("image/jpeg",.76);
      if(thumb.length<=12288) return thumb;
    }
  } catch { /* a missing thumbnail must never block the reward */ }
  return "";
}
