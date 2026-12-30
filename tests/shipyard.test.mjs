import test from "node:test";
import assert from "node:assert/strict";
import {atlasHeight} from "../src/js/bark.js";
import {boundLogs} from "../src/js/stowage.js";
import {shipRail,deckBoards,forecastle,wheelhouse,finishBridge} from "../src/js/shipyard.js";
import {hullSections,sailingRoute} from "../src/js/sea-route.js";
import {detailLens,followVessel} from "../src/js/shipview.js";

class Faces {
  ps=[];
  face(a,b,c) {this.ps.push(...a,...b,...c);}
  quad(a,b,c,d){this.face(a,b,c);this.face(a,c,d);}
  box(x,y,z,w,h,d) {
    // The game has 12 triangles per box. Keep box vertices at their
    // respective extrema for the material mask and reject empty panels.
    assert.ok([x,y,z,w,h,d].every(Number.isFinite) && w>0 && h>0 && d>0);
    for(let i=0;i<36;i++) this.ps.push(x+(i%2-.5)*w,y+(i%2-.5)*h,z+(i%2-.5)*d);
  }
}

test("Seven export logs, steel straps and both cuts stay in their own atlas regions",()=>{
  const b=new Faces(),uv=boundLogs(b);
  assert.equal(uv.length*3,b.ps.length*2);
  assert.equal(b.ps.length/9,236);
  const regions={wood:0,near:0,far:0,white:0};
  for(let j=0;j<uv.length;j+=6) {
    const band=new Set();
    for(let i=j;i<j+6;i+=2) {
      const x=uv[i]*256,y=uv[i+1]*atlasHeight;
      assert.ok(x>0 && x<256 && y>0 && y<512);
      if(y<128){
        const cx=x<128?64:192;
        assert.ok(Math.abs(Math.hypot(x-cx,y-64)-56)<1e-7);
        band.add(cx===64?"near":"far");
      } else if(y>=140 && y<=364) {
        assert.ok(x>=16 && x<=240);
        band.add("wood");
      } else {
        assert.ok(y>=492 && y<=510 && x>=2 && x<=20);
        band.add("white");
      }
    }
    assert.equal(band.size,1,"A triangle crosses atlas tiles");
    ++regions[[...band][0]];
  }
  assert.equal(regions.near,42);
  assert.equal(regions.far,42);
  assert.ok(regions.wood>70 && regions.white>30);
});

test("Rails, bollards and cabin stay in a single budgeted batch with separate light masks",()=>{
  const b=new Faces(),boards=deckBoards(b,hullSections);
  shipRail(b,hullSections);
  forecastle(b,(z,y,x)=>[x,y,z]);
  wheelhouse(b);
  class Attribute {
    constructor(array,n){this.array=array;this.count=array.length/n}
    getX(i){return this.array[i*3]}
    getY(i){return this.array[i*3+1]}
    getZ(i){return this.array[i*3+2]}
  }
  let batches=0;
  b.mesh=()=>{
    ++batches;
    return {geometry:{attributes:{position:new Attribute(b.ps,3)},setAttribute(k,v){this.attributes[k]=v}},
      material:{customProgramCacheKey:()=>"",onBeforeCompile(){}}};
  };
  const m=finishBridge(b,{}, {},boards,{});
  assert.equal(batches,1);
  assert.ok(b.ps.length/9<=4304,"Exceeded the old flat deck budget");
  assert.ok(b.ps.every(Number.isFinite));
  const {position,timber,lampLevel}=m.geometry.attributes;
  assert.equal(position.count,lampLevel.count);
  assert.equal(position.count,timber.count);
  for(let j=0;j<position.count;j++) {
    assert.equal(timber.array[j],+(j>=boards[0] && j<boards[1]));
    assert.ok(Math.abs(position.getX(j))<2.5 && Math.abs(position.getZ(j))<=10.01);
    assert.ok(position.getY(j)>0 && position.getY(j)<3.96);
  }
  const lights=Array.from(lampLevel.array);
  assert.equal(lights.filter(x=>x>.7 && x<1).length,20*6);
  assert.equal(lights.filter(x=>x>1.5).length,2*36);
});

test("Both close cameras stay fixed to the moving vessel on each leg, without writing voyage data",()=>{
  const origin={x:48,z:-206};
  for(const aspect of [.39,.462,.63,1,1.1,1.5,1.93,2.6]) for(const phase of ["sailing","return"]){
    for(let elapsed=0;elapsed<(phase==="sailing"?80:14);elapsed+=.46) {
      const pose=Object.freeze(sailingRoute({phase,elapsed,pilot:2},10000));
      const actual={},target={},other={},goal={};
      for(const lens of [1,2]) {
        detailLens(actual,target,pose,origin,aspect,lens);
        const tall=aspect<=1;
        const dist=tall?actual.distP*Math.max(1,.49/aspect):actual.distL;
        const tan=Math.tan((tall?20:17)*Math.PI/180);
        const q=actual.yaw-pose.yaw,b=Math.sin(q),a=Math.cos(q);
        const pitch=actual.pitch*Math.PI/180;
        const offset=lens===1?6.94:-6.68;
        assert.ok(Math.abs(target.x-origin.x-pose.x-Math.sin(pose.yaw)*offset)<1e-8);
        assert.ok(Math.abs(target.z-origin.z-pose.z-Math.cos(pose.yaw)*offset)<1e-8);
        const landmarks=lens===1?[[0,3.93,8.57],[0,1.86,9.98],[.53,1.66,7.18],[-1.04,2.04,7.36]]:
          [[1.09,3.86,-7.6],[-.83,3.81,-6.92],[1.8,1.76,-6.98],[1.7,2.64,-6.14]];
        for(const [x,h,u] of landmarks) {
          const z=u-offset,y=h-actual.lookY;
          const depth=x*b+z*a;
          const span=tan*(dist-y*Math.sin(pitch)-depth*Math.cos(pitch));
          assert.ok(Math.abs(x*a-z*b)/span/aspect<.96);
          assert.ok(Math.abs(y*Math.cos(pitch)-depth*Math.sin(pitch))/span<.82);
        }
      }
      followVessel(other,goal,pose,origin,aspect);
      detailLens(actual,target,pose,origin,aspect,0);
      assert.deepEqual(actual,other);
      assert.deepEqual(target,goal);
    }
  }
});
