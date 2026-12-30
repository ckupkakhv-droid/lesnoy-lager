// Keep a reference render with the full forest. Compare the actual pixels
// on the ground and the animated kerf, including shadows from hidden trees.
import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
import {installDriver} from "./driver.mjs";

export async function checkFelling(browser,url,errors) {
  const quality=process.env.CAMP_QUALITY||"low";
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const page=await browser.newPage({viewport:{width:660,height:450},deviceScaleFactor:1});
  page.setDefaultTimeout(165000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text().slice(-400));});
  const fallback=!!process.env.CAMP_FALLBACK;
  if(fallback) await page.route("**/assets/world/pine-bark-v1.webp",r=>r.fulfill({status:204}));
  try {
    await installDriver(page,888,grove,quality);
    await page.goto(url);
    await page.locator(".front45-confirm").click();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    const {frames,geometry}=await page.evaluate(capture=>window.campDriver(capture),!!dir);
    console.log("Trees",JSON.stringify(geometry));
    for(const f of frames) {
      if(dir && f.shot) await writeFile(join(dir,f.name+".png"),Buffer.from(f.shot,"base64"));
      delete f.shot;
      console.log("Forest",f.name,f.faces,f.full,f.calls,f.bad,f.pines,f.stumps,f.scars);
    }
    assert.deepEqual(errors,[]);
    assert.equal(geometry.bark,!fallback);
    assert.equal(geometry.shared,true);
    assert.equal(geometry.chips,252);
    assert.equal(geometry.log,216);
    for(const f of frames){
      assert.equal(f.bad,0,"Changed pixels at "+f.name);
      assert.ok(f.faces>0 && f.full>=f.faces,f.name);
    }
    assert.ok(frames.find(f=>f.name==="kerf").scars>0);
    assert.ok(frames.find(f=>f.name==="stump").stumps>0);
    assert.ok(frames.find(f=>f.name==="clear").stumps>=4);
    console.log("Verified harvested stands",quality,frames.length);
  } finally {await page.close();}
}

async function grove(capture) {
  const [,bark]=await Promise.all([h.soil,h.trees.mesh.material.map.userData.barkReady]);
  for(let frame=0;frame<10;frame++) It(W+33);
  const camera=h.camera,trees=h.trees,hero=n.world.hero;
  const renderer=h.renderer,gl=renderer.getContext(),w=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
  const visible=new Uint8Array(w*height*4),full=new Uint8Array(visible.length);
  const first=n.trees.filter(tree=>trees.kind[tree.idx]==="pine"&&tree.state==="grown")
    .sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[0];
  const px=first.x,pz=first.z;
  const log=campBillet("log_pine");
  const geometry={bark,log:log.attributes.position.count,shared:trees.stumps.material.map===trees.mesh.material.map,x:px,z:pz,count:n.trees.length,first:first.id,mesh:trees.mesh.geometry.attributes.position.count,
    chips:trees.stumps.geometry.attributes.position.count,zoom:camera.zoom,type:camera.type,shapes:Object.values(trees.shapes||{}).map(s=>[
      +s.radius.toFixed(2),+s.high.toFixed(2),s.bands?.length])};
  const frames=[],initial=camera.zoom;
  const shot=()=>{
    const canvas=document.createElement("canvas");
    canvas.width=w;canvas.height=height;
    canvas.getContext("2d").drawImage(renderer.domElement,0,0);
    return canvas.toDataURL().split(",")[1];
  };
  function draw(name,x,z,y=0,zoom=1,dx=0,dy=11.5,dz=9.4) {
    camera.position.set(x+dx,y+dy,z+dz);
    camera.zoom=initial*zoom;camera.lookAt(x,y,z);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    h.sun.target.position.set(x,0,z-1.5);
    h.sun.position.copy(Yd).normalize().multiplyScalar(30).add(h.sun.target.position);
    campForesterInView.value.w=0;
    h.updateCampStands(0,1,hero,true);
    function render(dst) {
      renderer.shadowMap.needsUpdate=true;
      renderer.render(h.scene,camera);
      gl.readPixels(0,0,w,height,gl.RGBA,gl.UNSIGNED_BYTE,dst);
      if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Forest readback");
      return renderer.info.render.triangles;
    }
    const faces=render(visible);
    const frame={name,faces,calls:renderer.info.render.calls,pines:trees.mesh.count,
      stumps:trees.stumps.count,scars:trees.cuts.sources.get(trees.mesh).capped,shot:capture?shot():null};
    // Restore every interactive tree including distant canopies and cut
    // faces. Do not advance wind, physics or lighting between these draws.
    trees.update(0);
    frame.full=render(full);
    let bad=0;
    for(let i=0;i<full.length;i+=4)
      if(visible[i]!==full[i] || visible[i+1]!==full[i+1] || visible[i+2]!==full[i+2])bad++;
    frame.bad=bad;frames.push(frame);
  }
  draw("clearing",0,0,.6,1.32);
  draw("hearth",-1.07,.1,.33,2.3,.3,7,9);
  draw("standing",px,pz,1.88,1.75,.48,3.9,9);
  draw("block",gt.warehouse.x+2.75,gt.warehouse.z+1.75,.38,3.5,.48,6,8.5);
  const same=Object.assign({},first);
  Object.assign(first,{hp:first.maxHp*.35,kerfYaw:0,hitT:0});
  draw("kerf",px,pz,.69,4.1,.76,4.9,10);
  first.hitT=.117;
  draw("impact",px,pz,.79,3,.5,4.6,10);
  Object.assign(first,{state:"falling",fallX:.96,fallZ:-.28,t:nt.trees.pine.fallSec*.58});
  draw("hinge",px,pz,.72,3.2,.3,4.3,11);
  first.t=nt.trees.pine.fallSec*.92;
  draw("fall",px+1,pz,.76,1.9,.3,5.2,11);
  first.state="stump";
  draw("stump",px,pz,.39,4.18,.8,7,9);
  Object.assign(first,{state:"growing",t:nt.trees.pine.regrow*.26});
  draw("new",px,pz,.45,3.6,1,7,9);
  Object.assign(first,same);
  for(const [x,z] of [[4,3],[-5,-3],[12,-1],[11,-7],[21,-8],[0,-19],[-7,5],[28,-16]]) draw("pan"+frames.length,x,z,.5,1.27);
  const ring=n.trees.filter(t=>Math.hypot(t.x-px,t.z-pz)<9.7);
  for(let j=0;j<ring.length;j++) {
    const t=ring[j];
    if(j%5===0 && t!==first) {t.hp=t.maxHp*.55;t.kerfYaw=0;} else t.state="stump";
  }
  draw("clear",px,pz,.6,1.2);
  draw("clearRight",px+3.6,pz,.64,1.8);
  draw("clearLeft",px-3.6,pz,.64,1.8);
  for(const t of ring) {t.state="grown";t.hp=t.maxHp;}
  draw("regrown",px,pz,.6,1.2);
  return {frames,geometry};
}
