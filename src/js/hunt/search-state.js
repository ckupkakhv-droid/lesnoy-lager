// A separate line of scent searches. The credits, trails and the photo
// book keep their original IDs. Nothing is unlocked just by loading a save.
export const firstSearch=27;
export const searchLength=12;
export const repeatSearch=firstSearch+searchLength;
const gates=[4,5,9,13];
const limit=(n,max)=>Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0;
export function readSearch(raw,done) {
  let open=true;
  const badges=Array.from({length:searchLength},(_,i)=>{
    const n=open && done>=gates[Math.floor(i/3)]?limit(raw?.badges?.[i],3):0;
    if(!n) open=false;
    return n;
  });
  return {badges,extras:open?limit(raw?.extras,1e8):0,rest:!!badges[0] && raw?.rest===true,
    fetch:!!badges[0] && raw?.fetch===true,fetched:badges[0]?limit(raw?.fetched,1e8):0};
}
export function graduated(s) {
  const n=s.search?.badges.indexOf(0)??0;
  return n<0?searchLength:n;
}
export const nextSearch=done=>gates[Math.min(3,Math.floor(done/3))];
export const dogGuides=s=>!s.search?.rest && !!s.search?.badges?.[0];
export const training=s=>graduated(s)>=12?3:graduated(s)>=7?2:graduated(s)>=1?1:0;
export const rangeBonus=s=>Number(!!s.herd?.stars[2])+Number(!!s.herd?.stars[8]);
export const fetchRadius=s=>training(s)?[0,4,5.5,7][training(s)]+rangeBonus(s):0;
export function searchMission(s,key,done) {
  if(!s?.search || !Number.isInteger(key) || key<firstSearch || key>repeatSearch) return null;
  const i=key-firstSearch;
  if(i>graduated(s) || done<nextSearch(i)) return null;
  const extra=key===repeatSearch;
  const biome=extra?(s.search.extras+1)%4:Math.floor(i/3);
  const item=extra?(s.search.extras*5+2)%searchLength:i;
  // Subsequent jobs use a different sequence of sites, independent of
  // local time, language, error count and zoom.
  const steps=extra?4:i===0?1:i<4?2:i<9?3:4;
  return {key,biome,task:"search",kind:"dog",search:true,extra,item,steps,round:extra?s.search.extras:0};
}
export function readHunt(trip,d) {
  const found=limit(trip.found,trip.carrying===true?d.steps:d.steps-1);
  return {id:trip.id,key:d.key,found,misses:limit(trip.misses,99),help:limit(trip.help,9),
    carrying:found===d.steps && trip.carrying===true,delivered:found===d.steps &&
      trip.carrying===true && trip.delivered===true};
}
