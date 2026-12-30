// Persist only counts and validated camera thumbnails. World geometry,
// active cameras, the clue board and paths are rebuilt when entering a patrol.
export const tracks=["hare","fox","boar","deer","wolf","moose","bull"];
export const hides=["meat","hide","fur","antler"];
export const zones=[
  {from:4,animals:[0,1,3,2]},
  {from:5,animals:[2,5,0,3]},
  {from:9,animals:[4,6,3,1]},
  {from:13,animals:[1,0,4,5,6,3,2]}
];
export const sitePrices={
  sled:[2,5,8],blind:[3,6,10],bridge:[2,5,9],feeder:[4,8,12]
};
export const firstPatrol=23;
export const hutCapacity=hut=>[16,40,80,128][hut.sled];
export const boxCount=hut=>hut.stock.reduce((sum,n)=>sum+n,0);
export const tradeCosts=[4,2,2,1];
export const specimens=tracks.length*3;
export const coatSlot=(kind,coat)=>3*tracks.indexOf(kind)+coat-1;
export const folderSize=hut=>hut.album.reduce((sum,entry)=>sum+Number(!!entry),0);
export const siteCount=hut=>hut.sled+hut.blind+hut.bridge+hut.feeder;
export const bound=(n,max=1e6)=>Number.isSafeInteger(n)?Math.min(max,Math.max(0,n)):0;
export function openZones(completed) {
  return zones.reduce((n,z)=>n+Number(completed>=z.from),0);
}
function thumbnail(s) {
  // A file import must never install arbitrary markup or external URLs.
  return typeof s==="string" && s.length>64 && s.length<=12288 &&
    s.startsWith("data:image/jpeg;base64,/9j/") && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(s)?s:"";
}
export function readHut(raw,done) {
  const size=openZones(done),v=size?raw:null;
  const hut={supplies:bound(v?.supplies,1e9),runs:zones.map((_,i)=>i<size?bound(v?.runs?.[i],1e9):0),
    album:Array.from({length:specimens},(_,i)=>{
      const item=v?.album?.[i];
      const stars=bound(item?.stars,3);
      if(!stars) return null;
      return {stars,photo:thumbnail(item.photo),zone:bound(item.zone,Math.max(0,size-1))};
    })};
  for(const k of Object.keys(sitePrices)) hut[k]=bound(v?.[k],sitePrices[k].length);
  let room=hutCapacity(hut);
  hut.stock=hides.map((_,i)=>{
    const n=bound(v?.stock?.[i],room);
    room-=n;
    return n;
  });
  return hut;
}
// Prefer a missing coat. The first cycle in winter can finish the whole
// album even when the player skips the other routes. Leaving a patrol
// does not reroll its animal, and building a project never changes a clue.
export function patrolOffer(hut,zone) {
  const list=zones[zone].animals;
  const turn=hut.runs[zone],length=list.length,cycle=length*3;
  for(let i=0;i<cycle;i++) {
    const n=(turn+i)%cycle;
    const animal=list[(n+zone)%length];
    const variant=1+((Math.floor(n/length)+animal+zone)%3);
    const kind=tracks[animal];
    if(!hut.album[coatSlot(kind,variant)]) return {kind,variant};
  }
  const animal=list[(turn+zone)%length];
  return {kind:tracks[animal],variant:1+((Math.floor(turn/length)+animal+zone)%3)};
}
export function patrolMission(s,key,done) {
  if(!Number.isInteger(key)) return null;
  const biome=key-firstPatrol;
  if(!Number.isInteger(biome) || biome<0 || biome>=openZones(done)) return null;
  return {key,biome,...patrolOffer(s.hut,biome),patrol:true,special:false,task:"camera",
    level:Math.min(5,biome+Math.floor(s.hut.runs[biome]/4))};
}
// Follow a real chain of evidence. Of three places, two share the print
// of the quarry. Of these only one has fresh tracks going into cover.
// Clues never change on reload, between Russian and English or with gear.
export function crossing(hut,d) {
  const species=tracks.indexOf(d.kind),zone=d.biome,turn=hut.runs[zone];
  const seed=(Math.imul(turn+17,2654435761) ^ Math.imul(species+1,1013904223) ^ (zone+1)*7919)>>>0;
  const target=(seed+Math.floor(seed/19))%3;
  const other=(target+1+(seed>>10&1))%3;
  const decoy=tracks[(species+1+Math.floor(seed/817)%6)%7];
  const reverse=!!(seed&8);
  const sites=[[-2.25,8.94],[.03,4.6],[2.46,8.86]].map(([x,z],i)=>({
    x,z,side:i,kind:i===other?decoy:d.kind,
    old:i===target||i===other?false:!reverse,back:i===target||i===other?false:reverse,
    place:(i+Math.floor(seed/17))%3
  }));
  return {sites,target,seed};
}
export function surveyCount(mask) {
  return (mask&1)+(mask>>1&1)+(mask>>2&1);
}
export function readSurvey(trip,def,hut) {
  const mask=bound(trip.mask,7);
  const post=Number.isInteger(trip.post)&&trip.post>=0&&trip.post<3?trip.post:-1;
  return {id:trip.id,key:def.key,mask,signs:surveyCount(mask),post,
    misses:bound(trip.misses,99),care:true,assist:0,scares:0,
    installed:mask===7 && post!==-1 && trip.installed===true &&
      hut && crossing(hut,def).target===post};
}
export function keepPicture(hut,d,stars,photo) {
  const index=coatSlot(d.kind,d.variant);
  const item=hut.album[index],stamp=thumbnail(photo);
  if(!item || stars>item.stars || stamp && !item.photo) {
    hut.album[index]={stars:Math.max(stars,item?.stars||0),zone:d.biome,photo:stamp || item?.photo || ""};
  }
  return !item;
}
