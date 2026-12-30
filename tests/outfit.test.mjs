import test from 'node:test';
import assert from 'node:assert/strict';
import {sewOutfit,sewGuide,sewRiver} from '../src/js/outfit.js';

// The runtime batches are triangles in bind pose. Validate floats, winding
// area, all seven attachment points, and the simpler occlusion mesh offline.
class Batch {
  ps=[];
  face(a,b,c,color,shade=1) {
    for(const p of [a,b,c]) {
      assert.equal(p.length,3);
      assert.ok(p.every(Number.isFinite));
    }
    const [x,y,z]=b.map((v,i)=>v-a[i]),[u,v,w]=c.map((v,i)=>v-a[i]);
    assert.ok(Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)>1e-8,'Degenerate triangle '+[a,b,c]);
    assert.match(color,/^#[a-f0-9]{6}$/i);
    assert.ok(shade>0);
    this.ps.push(...a,...b,...c);
  }
  quad(a,b,c,d,col,shade) {
    this.face(a,b,c,col,shade);
    this.face(a,c,d,col,shade);
  }
  box(x,y,z,w,h,d,col,angle=0) {
    assert.ok([x,y,z,angle].every(Number.isFinite));
    assert.ok([w,h,d].every(v=>v>0));
    assert.match(col,/^#[a-f0-9]{6}$/i);
    for(let i=0;i<36;i++) this.ps.push(x,y,z);
  }
}

function inspect(sew,kind) {
  const b=new Batch(),joints=new Set();
  let cursor=0;
  sew(b,kind,(name,start,end)=>{
    assert.equal(start,cursor);
    assert.ok(end>start && end%3===0);
    assert.equal(end,b.ps.length/3);
    joints.add(name);
    cursor=end;
  });
  assert.equal(3*cursor,b.ps.length);
  for(const name of ['Head','Torso','Hips','LowerLegL','LowerLegR','LowerArmL','LowerArmR']) assert.ok(joints.has(name));
  return {faces:cursor/3,joints};
}

for(const kind of ['forester','goblin']) {
  test(kind+': every surface belongs to an animated joint and the occlusion figure stays small',()=>{
    const full=inspect(sewOutfit,kind),ghost=inspect(sewGuide,kind);
    assert.equal(full.joints.size,7);
    assert.ok(full.faces<1300);
    assert.ok(ghost.faces<400);
    assert.ok(ghost.joints.size>full.joints.size);
    for(const name of ['FistL','FistR','UpperArmL','UpperArmR','UpperLegL','UpperLegR']) assert.ok(ghost.joints.has(name));
  });
}

test("Raftsman • boots, watch cap, vest and sleeves share the worker's seven joints",()=>{
  const kit=inspect(sewRiver,"raftsman");
  assert.equal(kit.joints.size,7);
  assert.ok(kit.faces<1250);
});
