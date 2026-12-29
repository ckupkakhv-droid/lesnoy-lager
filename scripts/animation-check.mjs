// Check joint motion on the shipped skeletons. We compare every solve to the
// straightforward world-space implementation, including bent and scaled poses.
import assert from 'node:assert/strict';
import {installDriver} from './driver.mjs';

export async function checkHands(browser,url,errors) {
  const page=await browser.newPage({viewport:{width:640,height:464}});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  try {
    await installDriver(page,888,solveHands,'low');
    await page.goto(url);
    await page.locator('.front45-confirm').click();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    const rows=await page.evaluate(()=>window.campDriver());
    console.table(rows);
    for(const row of rows) {
      assert.equal(row.tested,240);
      assert.ok(row.maxDistance<1e-9 && row.maxRotation<1e-9);
      assert.ok(row.compact && row.optimizedUpdates<row.originalUpdates*.3);
    }
    assert.equal(rows.length,2);
    assert.deepEqual(errors,[]);
  } finally { await page.close(); }
}

async function solveHands() {
  function reference(kit,arm,x,y,z) {
    const {at,wrist,goal,target,worldQ,turn}=kit;
    target.set(x,y,z);
    for(let i=0;i<3;i++) {
      for(const joint of [arm.lower,arm.upper]) {
        joint.getWorldPosition(at);
        arm.fist.getWorldPosition(wrist);
        wrist.sub(at);
        goal.copy(target).sub(at);
        if(wrist.lengthSq()<1e-7 || goal.lengthSq()<1e-7) continue;
        joint.parent.getWorldQuaternion(worldQ).invert();
        wrist.normalize().applyQuaternion(worldQ);
        goal.normalize().applyQuaternion(worldQ);
        turn.setFromUnitVectors(wrist,goal);
        joint.quaternion.premultiply(turn);
      }
    }
  }
  const actor=h.hero;
  const rows=[];
  const base=Xt.prototype.updateWorldMatrix;
  let updates=0;
  Xt.prototype.updateWorldMatrix=function(parents,children) {
    updates++;
    return base.call(this,parents,children);
  };
  try {
    for(const kind of ['forester','goblin']) {
      if(actor.kind!==kind) await actor.load(kind);
      const rig=actor.char,kit=riverArmPair(rig);
      const row={kind,tested:0,compact:true,originalUpdates:0,optimizedUpdates:0,maxDistance:0,maxRotation:0};
      for(const clip of ['Idle','Walk','Run','SwordSlash','Victory']) {
        rig.play(clip,.01);
        for(let i=0;i<24;i++) {
          rig.mixer.update(.039);
          actor.root.position.set(-1.3+i*.29,.09,2-i*.31);
          rig.body.rotation.set(Math.sin(i)*.27,i*.274,Math.cos(i)*.08);
          rig.body.scale.set(1+.02*Math.sin(i),1-.014*Math.sin(i),.99);
          for(const [arm,sign] of [[kit.right,-1],[kit.left,1]]) {
            row.compact &&= arm.fist.parent===arm.lower && arm.lower.parent===arm.upper;
            const target=rig.body.localToWorld(new T(.17*sign,.88+.31*Math.sin(i*.27),.36+.08*Math.cos(i*.13)));
            const joints=[arm.upper,arm.lower];
            const restore=joints.map(j=>j.quaternion.clone());
            function run(fn,field) {
              updates=0;
              fn(kit,arm,target.x,target.y,target.z);
              row[field]+=updates;
              const pose={point:arm.fist.getWorldPosition(new T()),angles:joints.map(j=>j.quaternion.clone())};
              joints.forEach((j,k)=>j.quaternion.copy(restore[k]));
              return pose;
            }
            const a=run(reference,'originalUpdates'), b=run(riverGrip,'optimizedUpdates');
            row.maxDistance=Math.max(row.maxDistance,a.point.distanceTo(b.point));
            a.angles.forEach((q,k)=>{
              // Quantized clips can have slightly non-unit input rotations.
              // Compare the actual four components, including magnitude.
              const r=b.angles[k];
              row.maxRotation=Math.max(row.maxRotation,Math.hypot(q.x-r.x,q.y-r.y,q.z-r.z,q.w-r.w));
            });
            row.tested++;
          }
        }
      }
      rows.push(row);
    }
    return rows;
  } finally {Xt.prototype.updateWorldMatrix=base;}
}
