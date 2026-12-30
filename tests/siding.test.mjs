import {test} from "node:test";
import assert from "node:assert/strict";
import {railBed,railMotion} from "../src/js/freight.js";
import {meetFreight,sidingNav,sidingFixtures,freightOccupies} from "../src/js/siding.js";

const track=railBed.z;
const yard=(wagon,phase="home",time=0)=>({wagon,level:3,
  train:{phase,time,total:1,coal:phase==="out"?12:0,metal:phase==="out"?9:0}});
const walker=(x,z,vx=0,vz=0)=>({hero:{x,z,vx,vz,speed:Math.hypot(vx,vz)}});

test("Couplers are solid, free ground opens behind the departing train and side contact lets the hero slide",()=>{
  for(const count of [0,1,2,3]) for(let n=0;n<24;n++) {
    const y=yard(count,"out",n/23),m=railMotion(y);
    const last=m.x-railBed.first-railBed.pitch*(m.count-1);
    for(const side of [-1,1]) {
      for(let x=last-1.2;x<m.x+1.5;x+=.15) {
        const w=walker(x,track+.96*side,.74,-3*side);
        assert.ok(freightOccupies(y,w.hero.x,w.hero.z));
        assert.ok(meetFreight(w,y,x-.03,track+1.09*side));
        assert.ok(!freightOccupies(y,w.hero.x,w.hero.z));
        assert.ok((w.hero.z-track)*side>1.06);
        assert.ok(w.hero.speed===.74 && w.hero.vx===.74 && w.hero.vz===0);
      }
      for (const x of [last-2.15,m.x+2.19]) {
        const w=walker(x,track+.94*side);
        assert.equal(meetFreight(w,y,x,track+1.08*side),false);
      }
    }
  }
  const idle=walker(-44,track);
  assert.equal(meetFreight(idle,yard(0,"out",.94),-44,track),false);
  assert.equal(meetFreight(idle,{level:0},-44,track),false);
  assert.equal(meetFreight(idle,yard(0),-44,track),true);
  assert.ok(idle.hero.z>track+1);
});

test("The body stops forward motion at both buffers and clears an occupied track without pushing along the line",()=>{
  const y=yard(1),m=railMotion(y);
  for(const sign of [-1,1]) {
    const face=sign>0?m.x+1.98:m.x-railBed.first-2*railBed.pitch-1.876;
    const w=walker(face-.04*sign,track,-2*sign,.55);
    assert.equal(meetFreight(w,y,face+.09*sign,track),true);
    assert.ok(sign*(w.hero.x-face)>0);
    assert.equal(w.hero.vx,0);
    assert.equal(w.hero.vz,.55);
    assert.equal(w.hero.speed,.55);
  }
  for(const x of [-49.29,-47.71,-44.2]) {
    const w=walker(x,track-.12);
    assert.ok(meetFreight(w,y,x,w.hero.z));
    assert.ok((w.hero.z-track)*(x===-44.2?-1:1)>1.06);
    assert.equal(w.hero.x,x);
  }
  const obstacles=[];
  sidingFixtures({addObstacle:p=>obstacles.push(p)});
  for(const p of obstacles) {
    assert.ok(p.mine184);
    assert.ok(p.x< -18 && Math.hypot(p.x+50.5,p.z+95)>p.r+2);
  }
});

class Grid {
  cell=.5;
  constructor({x0=-58,z0=-108,x1=0,z1=-91}={}) {
    this.x0=x0;this.z0=z0;
    this.nx=Math.round((x1-x0)/this.cell);
    this.nz=Math.round((z1-z0)/this.cell);
    this.blocked=new Uint8Array(this.nx*this.nz);
  }
  ci(x){return Math.max(0,Math.min(this.nx-1,Math.floor((x-this.x0)/this.cell)));}
  cj(z){return Math.max(0,Math.min(this.nz-1,Math.floor((z-this.z0)/this.cell)));}
  center(i,j){return [this.x0+(i+.5)*this.cell,this.z0+(j+.5)*this.cell];}
  index(x,z){return this.cj(z)*this.nx+this.ci(x);}
}

test("Tap-to-walk reuses the siding overlay but restores cells and never changes the worker grid",()=>{
  const base=new Grid(),p={x:-52,z:-101};
  base.blocked[base.index(-47,track)]=1;
  const original=base.blocked.slice();
  const a=sidingNav(base,yard(0),p,-21,-106);
  assert.notEqual(a,base);
  assert.equal(a.blocked[a.index(-44,track)],1);
  assert.equal(a.blocked[a.index(-21,track)],0);
  const b=sidingNav(base,yard(3,"out",1),p,-21,-106);
  assert.equal(b,a);
  assert.equal(b.blocked[b.index(-44,track)],0);
  assert.equal(b.blocked[b.index(-47,track)],1);
  assert.equal(b.blocked[b.index(-21,track)],1);
  assert.equal(sidingNav(base,yard(0),{x:-15,z:-92},-14,-112),base);
  assert.equal(sidingNav(base,yard(0),p,-49,-96),base);
  assert.deepEqual(base.blocked,original);
});
