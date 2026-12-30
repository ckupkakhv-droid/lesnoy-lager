import {acceptsTrail,completed,readMission} from "../trail-state.js";
import {firstSearch,graduated,searchMission,readHunt,training} from "./search-state.js";

export function beginSearch(g,key) {
  const s=g.trailCareer;
  if(!acceptsTrail(g)||!s||s.outing||s.trips>=1e9) return false;
  const def=searchMission(s,key,completed(s));
  if(!def) return false;
  s.outing=readHunt({id:++s.trips,key},def);
  return true;
}
export function searchFee(d,stars,old) {
  const first=!d.extra && !old;
  const marks=d.extra?2+stars:first?3+stars:1+Math.max(0,stars-old);
  const supplies=d.extra?5+stars:first?3+d.biome+stars:1;
  const coins=d.extra?62+7*stars:first?26+13*d.biome+5*stars:5+stars;
  return {coins,supplies,marks};
}
export function finishSearch(g,id,proof) {
  const s=g.trailCareer,a=s?.outing,d=a&&readMission(s);
  if(!acceptsTrail(g)||!d?.search||!a.delivered||a.found!==d.steps||!a.carrying||a.id!==id||
     proof?.id!==id||proof.task!=="search"||!proof.complete) return null;
  const i=d.key-firstSearch;
  const stars=1+Number(!a.misses)+Number(a.misses<2 && !a.help);
  const prior=s.search.badges[i]||0;
  const {coins,marks,supplies}=searchFee(d,stars,prior);
  const before=training(s);
  s.outing=null;
  if(d.extra) s.search.extras++;
  else s.search.badges[i]=Math.max(prior,stars);
  s.marks+=marks;
  s.earned+=coins;
  s.hut.supplies+=supplies;
  g.coins+=coins;
  g.stats.earned+=coins;
  g.stats.lastProgress=g.time;
  return {...d,stars,coins,marks,supplies,misses:a.misses,help:a.help,
    bond:training(s)>before?training(s):0,total:graduated(s)};
}
