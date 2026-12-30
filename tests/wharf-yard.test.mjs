import assert from "node:assert/strict";
import {test} from "node:test";
import {officeSolids,wharfSolids,crewSolids,freeApron} from "../src/js/wharf-yard.js";

const origin={x:48,z:-206},radius=.35;
const trestle=[[33.69,5.08,.32],[34.31,5.08,.32]];
const make=level=>officeSolids.concat(
  level>0?wharfSolids:[],level<3?trestle:crewSolids
).map(([x,z,r])=>({x:x+origin.x,z:z+origin.z,r,port160:true}));
const clear=(p,solids)=>solids.every(o=>Math.hypot(p.x-o.x,p.z-o.z)+1e-7>=o.r+radius);

test("Old saves and building completions move a trapped hero onto free ground only once",()=>{
  for(const i of [0,1,2,3]) {
    const solids=make(i);
    for(const o of solids) for(let j=0;j<13;j++) {
      const px=o.x+o.r*.95*Math.cos(j*.52),pz=o.z+o.r*.95*Math.sin(j*.52);
      const hero={x:j?px:o.x,z:j?pz:o.z,vx:4,vz:3,rot:1.55};
      assert.ok(!clear(hero,solids));
      freeApron(hero,origin,solids,radius);
      assert.ok(clear(hero,solids),JSON.stringify({i,o,j,hero}));
      assert.equal(hero.vx,0);
      assert.equal(hero.vz,0);
      assert.equal(hero.rot,1.55);
      const point={...hero};
      freeApron(hero,origin,solids,radius);
      assert.deepEqual(hero,point);
    }
  }
});

test("The office entrance and the road to the pier stay clear during all building stages",()=>{
  for(const i of [0,1,2,3]) {
    const solids=make(i);
    for(let k=0;k<=330;k++) for(const side of [0,-.32,.32]) {
      const t=k/330;
      const p={x:82+(121.92-82)*t,z:-203-1.35*t+side,vx:4.2,vz:0};
      assert.ok(clear(p,solids));
      const saved={...p};
      freeApron(p,origin,solids,radius);
      assert.deepEqual(p,saved);
    }
    for(let j=0;j<=32;j++) {
      const t=j/32;
      assert.ok(clear({x:82+.61*t,z:-203-3.21*t},solids));
    }
  }
});
