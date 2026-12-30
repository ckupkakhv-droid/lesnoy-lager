// The world is reconstructed from the flight card. Keep only completed
// observations and the hunter's choice in the camp save.
export const firstFlight=80,flightCount=12,freeFlight=firstFlight+flightCount;
const species=["hare","fox","fox","boar","moose","deer","wolf","bull","boar","moose","deer","wolf"];
export const flightGate=n=>[3,7,11,15][Math.min(3,Math.floor(n/3))];
const number=(x,limit)=>Number.isSafeInteger(x)&&x>0?Math.min(limit,x):0;
export function flights(s) {
  const n=s?.flight?.stars.indexOf(0)??0;
  return n<0?flightCount:n;
}
export function readFlights(raw,done,raven) {
  let open=!!raven;
  const stars=species.map((_,i)=>{
    const count=open && done>=flightGate(i)?number(raw?.stars?.[i],3):0;
    if(!count) open=false;
    return count;
  });
  return {stars,round:open?number(raw?.round,1e8):0};
}
export function flightMission(s,key,done) {
  if(!Number.isInteger(key) || !s?.gear?.raven || key<firstFlight || key>freeFlight) return null;
  const i=key-firstFlight;
  if(i>flights(s)||done<flightGate(i)) return null;
  const extra=i===flightCount,round=extra?s.flight.round:0;
  const n=extra?(round*7+4)%flightCount:i;
  const biome=extra?(round+1)%4:Math.floor(n/3);
  const count=extra?5:2+Math.min(3,Math.floor((i+1)/3));
  return {key,n,flight:true,kind:species[n],extra,round,task:"look",level:biome+1,biome,count};
}
export function readFlight(o,d,gear) {
  const signs=number(o.signs,d.count),ready=signs===d.count;
  const mode=ready && (o.mode==="hunt" || o.mode==="look")?o.mode:"";
  const atHide=!!mode && o.atHide===true;
  return {key:d.key,id:o.id,signs,mode,plume:o.plume===true && signs>=Math.floor(d.count/2),
    mistakes:number(o.mistakes,99),tips:number(o.tips,d.count),revealed:!ready&&o.revealed===true&&o.tips>0,
    misses:mode?number(o.misses,99):0,scares:mode?number(o.scares,99):0,
    assist:mode?number(o.assist,5):0,side:atHide && (o.side===1 || o.side===-1)?o.side:0,atHide,
    lured:!!mode&&!!gear.pipe&&o.lured===true,unsteady:!!mode&&o.unsteady===true,calls:0,snags:0};
}
