// Compact trail cards double as the save validator. Each row describes the
// next left, middle and right clearing. # blocks a path, * marks fireweed.
// A gust acts on the herd, not on the control (the dog circles in reverse).
export const firstDrive=60;
const trails=[
  ".## *.# .##",
  "..# #.* #.. #.#",
  "##. #.. .*# .##",
  "..#> #*. .#. .##",
  "#..> .#.> ##*< #.. #.#",
  "..# .#.> .*#< .#. .##>",
  ".#. #..> ##. #*.< ..# .##",
  "#..< #.# .*#> .#.< #.. ##.>",
  "..#< .#.> .#* #..> #.#< .##",
  ".#.> #.. #.#> ..*< ##.> #..< #.#",
  "#..< .#. #..> #*.> ..#< .#.> .##",
  ".#.> #.#< ..#> .#*< #..> #.#> .##<"
];
export const driveCount=trails.length,extraDrive=firstDrive+driveCount;
const species=["deer","boar","deer","moose","deer","boar","deer","boar","moose","moose","boar","deer"];
export const driveGate=i=>[6,10,14,18][Math.min(3,Math.floor(i/3))];
export function drives(s) {
  const n=s?.herd?.stars.indexOf(0)??0;
  return n<0?driveCount:n;
}
const cap=(n,limit)=>Number.isSafeInteger(n)&&n>0?Math.min(n,limit):0;
export function readHerd(book,done) {
  let open=true;
  const stars=trails.map((_,i)=>{
    const n=open && done>=driveGate(i)?cap(book?.stars?.[i],3):0;
    if(!n) open=false;
    return n;
  });
  return {stars,extra:open?cap(book?.extra,1e8):0};
}
export function driveMission(s,key,done) {
  if(!Number.isInteger(key)||key<firstDrive||key>extraDrive||!s?.herd) return null;
  const i=key-firstDrive;
  if(i>drives(s) || done<driveGate(i)) return null;
  const extra=i===driveCount,round=extra?s.herd.extra:0;
  const n=extra?4+(round*3+5)%8:i;
  const kind=species[extra?(round*7+1)%driveCount:n],biome=extra?(round+2)%4:Math.floor(n/3);
  const mirror=extra && Math.floor(round/8)%2;
  const path=trails[n].split(" ").map((row,k)=>{
    let wind=row[3]==="<"?-1:row[3]===">"?1:0;
    if(extra && k>0 && (k+round)%3===0) wind=(round+k)%2?1:-1;
    const cells=mirror?row[2]+row[1]+row[0]:row.slice(0,3);
    return {cells,wind:mirror?-wind:wind};
  });
  return {key,herd:true,task:"drive",kind,biome,n,extra,round,path};
}
// Three steering commands plus one bit indicating Iskra has gathered
// the family. A file cannot teleport a herd or create a second flower.
export function landing(row,lane,move) {
  if(!row || !Number.isInteger(move) || move<0 || move>5 || move>=3 && !row.wind) return -1;
  const step=move%3-1+(move>=3?0:row.wind);
  const next=lane+step;
  return Math.abs(step)>1 || next<0 || next>2 || row.cells[next]==="#"?-1:next;
}
export function readDrive(raw,d) {
  const moves=[];
  let lane=1;
  if(Array.isArray(raw.moves)) for(const row of d.path) {
    const move=raw.moves[moves.length];
    const next=landing(row,lane,move);
    if(next<0) break;
    moves.push(move);lane=next;
  }
  return {id:raw.id,key:d.key,moves,gathered:!!d.path[moves.length]?.wind && raw.gathered===true,
    hints:cap(raw.hints,99)};
}
