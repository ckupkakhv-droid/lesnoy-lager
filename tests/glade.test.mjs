import assert from 'node:assert/strict';
import test from 'node:test';
import {bakeContacts, gladePlan, hearthLogs, paintGlade} from '../src/js/glade.js';
import {markerLayout} from '../src/js/wayfinding.js';

test('the firewood, stump, flowers and shadows agree and leave the path clear', () => {
  const layout = {warehouse:{x:-4.6,z:-4.4}};
  const floor = {room:(x,z)=>Math.hypot(x,z)-2,track:x=>Math.abs(x),offsetAt:()=>0};
  const plan = gladePlan(layout,floor);
  assert.deepEqual(plan,gladePlan(layout,floor));
  assert.ok(plan.shoots.length>20);
  assert.ok(plan.shoots.every(s=>floor.track(s.x,s.z)>=.8 && floor.room(s.x,s.z)>=-.04));
  const contact = (x,z) => {
    const pixel = new Uint8Array(4);
    bakeContacts(plan,(x0,z0,_x1,_z1,_radius,paint)=>paint(0,x-x0,z-z0),pixel);
    return pixel[2];
  };
  assert.equal(contact(0,0),0);
  for (const log of hearthLogs) assert.equal(contact(log.x,log.z),255);
  assert.ok(contact(plan.stump.x,plan.stump.z)>220);
  const batch = {
    ps:[], cs:[],
    face(a,b,c) { this.ps.push(...a,...b,...c); this.cs.push(...Array(9).fill(1)); },
    box() {}
  };
  const bend = paintGlade(batch,floor,plan);
  assert.ok(batch.ps.every(Number.isFinite));
  assert.ok(batch.cs.every(Number.isFinite));
  assert.equal(batch.ps.length,batch.cs.length);
  assert.ok(batch.ps.length/9 < 2500);
  bend({getX:()=>.5,getZ:()=>.5,setXYZ(i,x,y,z) {
    assert.ok(i<batch.ps.length/3 && y>.9);
    assert.ok(Math.abs(Math.hypot(x,y,z)-1)<1e-6);
  }});
});

test('the goal pin stays off the player, and the compass stays clear of the lesson', () => {
  const card = {left:16,right:374,top:620};
  const pin = (x,y) => markerLayout(390,844,x,y,false,195,385,card);
  assert.equal(pin(195,445),null);
  const tree = pin(95,310);
  assert.equal(tree.edge,false);
  assert.equal(tree.x,95);
  assert.ok(tree.y<310);
  const west = pin(-1600,422);
  assert.ok(west.edge && west.x>=23 && west.x<45);
  assert.ok(Math.cos(west.angle)<-.99);
  const south = pin(195,1800);
  assert.ok(south.edge && south.y+23<card.top && south.y>422);
  for (const [w,h] of [[320,568],[568,320],[390,844],[1280,760]]) {
    for(let i=0;i<60;i++) {
      const p=markerLayout(w,h,w/2+3000*Math.cos(i),h/2+3000*Math.sin(i),false,w/2,h/2);
      assert.ok(p.edge && p.x>=20 && p.y>=20 && p.x+20<=w && p.y+20<=h);
    }
  }
});
