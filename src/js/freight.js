// Coal and concentrate travel in the same consist. The office quotes only
// the material in the depot, never the cart still moving through the drift.
export const railPrice=Object.freeze({coal:4,metal:19});
export const railTime=Object.freeze({load:4.8,out:12,return:10});
export const railBed=Object.freeze({x:-44.9,z:-102.4,end:-21.3,pitch:3.202,first:3.608});
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=t=>(t=clamp(t),t*t*(3-2*t));
const blend=(a,b,t)=>a+(b-a)*t;
export const railCapacity=mine=>12+6*Math.max(0,Math.min(3,mine?.yard?.wagon|0));
export const railPay=(coal,metal)=>coal*railPrice.coal+metal*railPrice.metal;
const quantity=(v,max)=>Number.isSafeInteger(v)&&v>0?Math.min(max,v):0;
export const cargoKinds=Object.freeze(["mixed","coal","metal"]);

export function quoteFreight(mine,what="mixed") {
  const store=mine?.haul?.store,yard=mine?.yard;
  if(!store || !yard?.level || yard.train?.phase!=="home" || !cargoKinds.includes(what)) return null;
  const limit=railCapacity(mine);
  const ore=what==="coal"?0:quantity(store.metal,limit);
  // The standard loading plan gives a third of the available space to
  // concentrate, then makes a second pass so no empty slots are wasted.
  let metal=Math.min(ore,Math.ceil(limit/3));
  const coal=what==="metal"?0:quantity(store.coal,limit-metal);
  metal=Math.min(ore,limit-coal);
  const value=railPay(coal,metal);
  if(!value) return null;
  return {coal,metal,value,key:[what,coal,metal].join("/")};
}
export function reserveFreight(mine,what="mixed",token=null) {
  const lot=quoteFreight(mine,what);
  if(!lot || token!==null && lot.key!==token) return false;
  const {coal,metal,value}=lot;
  mine.haul.store.coal-=coal;
  mine.haul.store.metal-=metal;
  mine.yard.train={phase:"load",time:0,total:railTime.load,coal,metal};
  return {ok:true,code:"reserved",count:coal+metal,value};
}
// Keep the last waybill as a receipt only. A restored receipt never
// enters the accounting path. Empty trains on their way back have no load.
export function readWaybill(raw,level,runs) {
  if(!level || !runs || !raw) return null;
  const coal=quantity(raw.coal,30),metal=quantity(raw.metal,30);
  if(coal!==raw.coal || metal!==raw.metal || !railPay(coal,metal) || coal+metal>30) return null;
  return {coal,metal};
}

function packets(){return Array.from({length:3},()=>({coal:0,metal:0}));}
export function emptyRun(){return {sacks:packets()};}
// Simulation, wheel rotation, unloading and framing all sample the same
// normalized time. The final 3.1 seconds of the outward leg are stationary.
export function railMotion(yard,out=emptyRun()) {
  const t=yard?.train,mode=t?.phase||"home";
  const q=t?.total?clamp(t.time/t.total):0;
  const count=yard?.wagon?3:2;
  const hold=Math.ceil((12+6*(yard?.wagon||0))/count);
  const coal=t?.coal||0,metal=t?.metal||0;
  const loaded=Math.max(1,Math.ceil((coal+metal)/hold));
  for(let i=0;i<3;i++){
    const a=i*hold,b=a+hold,sack=out.sacks[i];
    sack.coal=Math.max(0,Math.min(b,coal)-a);
    sack.metal=Math.max(0,Math.min(b,coal+metal)-Math.max(a,coal));
  }
  const slot=Math.min(loaded-1,Math.floor(q*loaded)),p=q*loaded-slot;
  const shift=mode==="load"?railBed.pitch*(slot+(slot<loaded-1?smooth((p-.83)/.17):0)):
    mode==="out"?railBed.pitch*(loaded-1):0;
  const sway=mode==="load"?Math.sin(p*Math.PI*5)*.033*smooth((p-.16)/.15)*(1-smooth((p-.68)/.12)):0;
  const trip=mode==="out"?smooth(q/.74):mode==="return"?1-smooth(q):0;
  out.mode=mode;out.q=q;out.count=count;out.loaded=loaded;
  out.slot=slot;out.p=p;out.shift=shift;out.sway=sway;
  out.travel=(railBed.end-railBed.x)*trip+shift*(1-trip);
  out.x=railBed.x+out.travel;
  out.dump=mode==="out"?clamp((q-.74)/.26):0;
  out.distance=trip;
  return out;
}
export function tipper(motion,index,out={}) {
  const phase=motion.dump;
  const delay=index*.116;
  const swing=smooth((phase-delay)/.273)-smooth((phase-.491-delay)/.244);
  out.radians=-1.099*swing;
  out.door=2.317*(smooth((phase-.099-delay)/.124)-smooth((phase-.504-delay)/.211));
  out.fill=1-smooth((phase-.203-delay)/.193);
  out.drop=smooth((phase-.187-delay)/.133)-smooth((phase-.371-delay)/.179);
  return out;
}

export function followFreight(shot,target,m,aspect,quiet=false) {
  const {mode,q,x}=m;
  const zoom=clamp((1.36-aspect)/.9);
  const small=clamp((1.91-aspect)/.83);
  const load=mode==="load"?1-smooth((q-.793)*4.8/2.57):
    mode==="out"?1-smooth((.207*4.8+q*12)/2.57):0;
  const arrived=mode==="return"?1-smooth(q/.368):mode==="out"?smooth((q-.381)/.351):0;
  const trainX=x-.617+zoom*.734;
  // Centre on the receiving pit. The last, stationary car gets the same
  // framing before and after the receipt, including on a restored return.
  const end=railBed.end-railBed.first-railBed.pitch*(m.count-1)*.5;
  const unloading=end+.263;
  target.x=blend(blend(trainX,-48.38,load),unloading,arrived);
  target.z=railBed.z+1.507*load-.69*arrived;
  shot.centered=true;
  shot.lookY=1.083+.833*load-.144*arrived;
  shot.pitch=quiet?29:19.85+9.4*load+14.074*arrived;
  shot.yaw=quiet?2.68:2.326-.21*load-.04*m.distance+.232*arrived;
  shot.distL=6.896+1.184*small+2.33*load+3.459*arrived;
  shot.distP=10.636+2.708*load+4.981*arrived;
  return shot;
}
