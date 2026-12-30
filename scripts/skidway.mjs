// Bake the road texture at development time. It is loaded on demand
// only after the harbor opens. No run-time map generation on phones.
import {groveSites,plotGrove} from "../src/js/teamster.js";
import {skidLoops} from "../src/js/skidway.js";
import {writeFileSync,readFileSync} from "node:fs";
import {gzipSync,gunzipSync} from "node:zlib";
import assert from "node:assert/strict";
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=t=>(t=clamp(t),t*t*(3-2*t));

// Static route data for the gravel shader. Red is the road shoulder,
// green is paired tyre tracks, blue holds puddles and alpha is shade.
export function skidRoadData() {
  const width=480,depth=512,scale=6.4;
  const data=new Uint8Array(width*depth*4);
  const mark=(x,z,r,fn)=>{
    const u=(x+10)*scale,v=(z+40)*scale,t=Math.ceil(scale*r);
    for(let b=Math.max(0,Math.floor(v)-t);b<Math.min(depth,v+t+1);b++) {
      const dz=(b+.5-v)/scale;
      for(let a=Math.max(0,Math.floor(u)-t);a<Math.min(width,u+t+1);a++) {
        const dx=(a+.5-u)/scale;
        fn(dx,dz,(a+b*width)*4);
      }
    }
  };
  const max=(i,v)=>{if(v>0) data[i]=Math.max(data[i],Math.round(255*clamp(v)));};
  for(let i=0;i<skidLoops.length;i++) {
    const [left,right,z,r]=skidLoops[i];
    const mid=(left+right)*.5;
    mark(mid,z,(right-left)*.5+r+2.55,(dx,dz,at)=>{
      const x=dx+mid,d=Math.abs(Math.hypot(Math.max(0,left-x,x-right),dz)-r);
      max(at,1-ease((d-1.11)/1.17));
      max(at+1,1-ease((Math.abs(d-.681)-.07)/.30));
    });
  }
  // Project the routes the crew actually take through the growing trees.
  // Shared steps leave a wider, firmer strip than a single approach.
  const wear=new Float32Array(width*depth);
  for(let i=0;i<skidLoops.length;i++) {
    const points=groveSites(i);
    plotGrove(points,i);
    for(const {trip} of points) for(const {a,b,d} of trip.track) {
      const x=b.x-a.x,z=b.z-a.z;
      mark((a.x+b.x)*.5,(a.z+b.z)*.5,d*.5+.6,(dx,dz,at)=>{
        const u=clamp(.5+(dx*x+dz*z)/(d*d))-.5;
        const offset=Math.hypot(dx-u*x,dz-u*z);
        const depth=1-ease((offset-.083)/.328);
        if(depth>0) wear[at/4]+=depth*depth;
      });
    }
  }
  for(let i=0;i<wear.length;i++) if(wear[i]>0) {
    const v=Math.sqrt(wear[i]);
    max(i*4,Math.min(.79,.42*clamp(v)+.162*v));
  }
  // Old concession tracks, side walks to the unloading apron and footpaths.
  for(const [x0,z0,x1,z1,size] of [[-10,2.35,57,2.32,2.55],[30,-15.6,31.6,2.35,1.35],
    [33,1.5,36,13.7,1.1],[36,12,43,21,1.17],[32,-24,32,-15,1.14],
    [50,2,57,7,1.24],[57,2,64,.1,1.47],[12,-15,12,-21,.64],[12,16,11,22,.58],
    [27,23,23,22,.55],[27,-24.86,23,-22,.59],[39,13,35,3,.74],[6,2,10,14,.82]]) {
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
    for(let j=0;j<=len*2.7;j++){
      const t=j/(len*2.7),wobble=.17*Math.sin(t*len*.54)+.22*Math.sin(t*len*.96);
      mark(x0+dx*t+dz/len*wobble,z0+dz*t-dx/len*wobble,size+1.3,(u,v,i)=>{
        const d=Math.hypot(u,v);
        max(i,(1-ease((d-size*.76)/(size*.42+.54)))*.95);
        if(size>2) max(i+1,(1-ease(Math.abs(Math.abs(v)-1.43)/.43))*.73*(1-ease(d/2.5)*.51));
      });
    }
  }
  for(const [x,z,r,d,turn] of [
    [33.6,-26.63,2.03,.57,-.09],[36,26.31,1.76,.58,.095],[18.32,14.11,.79,.4,.21],
    [16,-13.1,1.48,.57,.17],[23,-18.48,1.14,.43,.04],[13,-17.33,1.38,.47,-.15],
    [31,-23.28,1.57,.65,.41],[29.8,-13.82,1.17,.51,-.14],[13,13.9,1.28,.6,-.19],
    [20,18.3,1.92,.55,.13],[29,14.18,1.3,.51,-.28],[32,21.21,1.51,.5,.18],
    [40,23.38,1.24,.49,-1.02],[11,1.2,1.63,.69,.36],[29,3.8,2.4,.75,-.21],
    [36.9,1.75,1.85,.56,-.1],[24,-.26,1.81,.53,.44],[51,2.85,1.63,.66,.07],
    [52,-1.65,1.94,.56,-.18],[57,5,1.93,.79,.51],[6,8.9,.86,.66,-.32],
    [26,16.9,.71,.35,.17],[28.6,-14.5,.51,.41,.82],[17.87,-13.17,.52,.32,.11]
  ]) {
    const cs=Math.cos(turn),sn=Math.sin(turn);
    mark(x,z,r*1.6,(u,v,i)=>{
      const t=((u*cs+v*sn)/r)**2+((v*cs-u*sn)/d)**2;
      max(i+2,1-t*.58);
    });
  }
  for(const [x,z,w,d] of [[40,-16,4.91,4.87],[47,15,3.95,4.23],[34,9.09,3.08,1.93],
    [29.25,9.4,1.68,1.5],[35,-5,24,.51],[32.091,1.44,.216,.188],[30.8,-10.25,2.1,1.24],[55,8.8,2.93,1.19]]) {
    mark(x,z,Math.max(w,d)+2.4,(dx,dz,i)=>{
      max(i+3,(1-ease(Math.hypot(Math.max(0,Math.abs(dx)-w),Math.max(0,Math.abs(dz)-d))/2.44))*.87);
    });
  }
  return {width,depth,data};
}

const file="src/assets/world/skid-roads-v1.bin";
const {data}=skidRoadData();
if(process.argv.includes("--check")) {
  assert.deepEqual(gunzipSync(readFileSync(file)),Buffer.from(data));
} else {
  writeFileSync(file,gzipSync(data,{level:9}));
}
console.log("Skid roads",data.length,"bytes on GPU,",readFileSync(file).length,"packed");
