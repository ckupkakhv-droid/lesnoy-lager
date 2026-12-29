import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {deck, packScale, PackLayout} from '../src/js/portage.js';

const shape=(y0,y1,z0,z1)=>({geometry:{boundingBox:{min:{y:y0,z:z0},max:{y:y1,z:z1}}}});
const meshes={
  wood:shape(-.097,.1,-.1,.096), berry:shape(-.05,.155,-.15,.15),
  plank:shape(-.038,.038,-.09,.09), yarn:shape(-.115,.115,-.113,.202),
  antler:shape(-.088,.21,-.04,.048), wool:shape(-.12,.15,-.17,.15)
};

function bounds(key,slot,compress) {
  const box=meshes[key].geometry.boundingBox;
  return [slot.z+box.min.z*slot.scale,slot.z+box.max.z*slot.scale,
    slot.y+box.min.y*slot.scale*compress,slot.y+box.max.y*slot.scale*compress];
}

test('different cargo rests on the frame, fits between straps, and stays below the height limit',()=>{
  const plan=new PackLayout(), types=Object.keys(meshes);
  for (let first=0;first<types.length;first++) {
    for(let second=0;second<types.length;second++) {
      const bag=Array.from({length:52},(_,i)=>types[i%2 ? second : first]);
      const copy=bag.slice();
      for(const size of [0,1,2,4,10,16,24,52]) {
        plan.place(bag,size,meshes);
        assert.equal(plan.count,Math.min(size,16));
        assert.ok(plan.height<=.96);
        let y=deck;
        for(let i=0;i<plan.count;i+=2) {
          const a=bounds(bag[i],plan.rows[i],plan.squash);
          assert.ok(Math.abs(a[2]-y)<1e-6);
          assert.ok(a[1]<=-.13 && a[0]>=-.516);
          const b=i+1<plan.count ? bounds(bag[i+1],plan.rows[i+1],plan.squash) : null;
          if (b) {
            assert.ok(b[0]>=-.516 && b[1]<=a[0]);
            assert.ok(Math.abs(b[2]-y)<1e-6);
          }
          y=Math.max(a[3],b ? b[3] : y);
        }
        assert.ok(Math.abs(y-(deck+plan.height))<1e-6);
      }
      assert.deepEqual(bag,copy);
    }
  }
});

test('same length substitutions and landings invalidate slot positions, not the inventory',()=>{
  const bag=['plank','plank','wood'];
  const plan=new PackLayout().place(bag,2,meshes);
  const a=plan.rows[0], old=a.y;
  plan.place(bag,3,meshes);
  assert.equal(plan.rows[0],a);
  assert.equal(a.y,old);
  assert.equal(plan.count,3);
  assert.equal(a.scale,packScale);
  bag[0]='wool';
  plan.place(bag,3,meshes);
  assert.ok(a.y>old);
  assert.ok(a.scale<packScale);
  const next=plan.rows[2].y;
  plan.place(bag,3,meshes);
  assert.equal(plan.rows[2].y,next);
  plan.place([],0,meshes);
  assert.equal(plan.count,0);
  assert.equal(plan.height,0);
});
