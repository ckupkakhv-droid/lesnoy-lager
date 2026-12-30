// Compare every animated vertex with the unbatched GLB at several poses.
// Render the actual camp and reserve coats and check the palette survives
// changing species and revisiting a saved animal.
import assert from "node:assert/strict";
import {installDriver} from "./driver.mjs";
import {mkdir,writeFile} from "node:fs/promises";
import {join} from "node:path";

export async function checkFauna(browser,url,errors) {
  const page=await browser.newPage({viewport:{width:640,height:464}});
  page.setDefaultTimeout(155000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{ if(m.type()==="error") errors.push(m.text()); });
  try {
    await installDriver(page,888,fauna,"low");
    await page.goto(url);
    await page.locator(".front45-confirm").click();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    const {samples,png}=await page.evaluate(()=>window.campDriver());
    console.table(samples);
    if(process.env.CAMP_SHOTS) {
      await mkdir(process.env.CAMP_SHOTS,{recursive:true});
      await writeFile(join(process.env.CAMP_SHOTS,"animals.png"),Buffer.from(png,"base64"));
    }
    assert.equal(samples.length,7);
    for(const row of samples) {
      assert.ok(row.calls<=2 && row.calls>0);
      assert.ok(row.painted>400);
      assert.ok(row.vertices>800 && Number.isFinite(row.maxError) && row.maxError<.000015);
      assert.ok(row.change>260 && row.restore===0);
    }
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}
async function fauna() {
  const painter=await import("./fauna.js");
  const samples=[],r=h.renderer,scene=new lb(),size=196;
  const target=new Zn(size,size);
  const camera=new mc(-1,1,1,-1,.1,18);
  const sun=h.sun.clone(),sky=h.hemi.clone();
  sun.position.set(-5,7,3);sun.intensity=2.2;
  sun.castShadow=false;sky.intensity=1.84;
  scene.add(sky,sun);
  scene.background=new lt("#668979");
  target.texture.colorSpace=r.outputColorSpace;
  const sheet=document.createElement("canvas"),ctx=sheet.getContext("2d");
  sheet.width=size*4;sheet.height=size*7;
  const kinds=["hare","fox","boar","deer","wolf","moose","bull"];
  const a=new T(),b=new T();
  const skinOf=actor=>{
    const skins=[];
    actor.model.traverse(o=>{if(o.isSkinnedMesh && o.visible) skins.push(o);});
    return skins;
  };
  function compare(old,now,row) {
    const source=skinOf(old),current=skinOf(now);
    if(source.length<4 || current.length!==1) throw Error("Skin count "+row.kind);
    const mesh=current[0];
    const g=mesh.geometry;
    if(g.attributes.hair.count!==g.attributes.position.count ||
       !g.attributes.hair.array.every(Number.isFinite) || !g.attributes.color.array.every(x=>Number.isFinite(x) && x>=0))
      throw Error("Pigment "+row.kind);
    for(const name of ["Idle","Walk","Gallop","Run","Eating","Listen","Graze","Forage"]) {
      if(!now.has(name)) continue;
      for(const actor of [old,now]) {
        actor.play(name,.11);actor.mixer.update(.327);
        actor.root.updateMatrixWorld(true);
      }
      let at=0;
      for(const s of source) {
        for(let i=0;i<s.geometry.attributes.position.count;i++) {
          s.getVertexPosition(i,a).applyMatrix4(s.matrixWorld);
          mesh.getVertexPosition(at++,b).applyMatrix4(mesh.matrixWorld);
          row.maxError=Math.max(row.maxError,a.distanceTo(b));
        }
      }
      if(at!==g.attributes.position.count) throw Error("Vertex count "+row.kind);
      row.vertices+=at;
    }
  }
  try {
    r.setRenderTarget(target);
    for(const [index,kind] of kinds.entries()) {
      const row={kind,maxError:0,vertices:0,painted:0,calls:0,change:0,restore:0};
      let root,coat;
      if(kind==="hare") {
        const a=fieldHare(wildKit),b=fieldHare(wildKit);
        if(a.mesh.geometry!==b.mesh.geometry || a.coat===b.coat || a.bones[0]===b.bones[0]) throw Error("Hare reuse");
        for(let j=0;j<21;j++) {
          harePose(a,j*.11,.14*j,Math.sin(.19*j)*3);
          a.mesh.updateMatrixWorld(true);
          if(!a.bones.every(b=>b.matrixWorld.elements.every(Number.isFinite))) throw Error("Hare gait");
        }
        harePose(a,1,0,0);
        root=a.mesh;coat=a.coat;row.vertices=root.geometry.attributes.position.count;
      } else if(kind==="moose") {
        const animal=new CampMoose37();
        root=animal.skin;coat=animal.coat;
        row.vertices=root.geometry.attributes.position.count;
      } else {
        const extra=kind==="fox"||kind==="bull";
        const asset=extra?await trailModel(kind==="fox"?"HuntingFox":"WildBull"):await Xe(u1[kind]);
        const height=extra?(kind==="fox"?.74:1.56):$r[kind];
        const make=()=>$l(new _n(asset,{},height),height);
        const old=make(),now=make(),other=make();
        coat=furRig(now,kind,height,wildKit);
        const alternative=furRig(other,kind,height,wildKit);
        if(!coat || !alternative || coat===alternative || now.skinMesh.geometry!==other.skinMesh.geometry ||
          now.skinMesh.skeleton===other.skinMesh.skeleton) throw Error("Rig reuse "+kind);
        compare(old,now,row);
        old.dispose();other.dispose();
        now.play("Idle",.01);
        now.mixer.update(.44);
        root=now.root;
      }
      scene.add(root);
      root.rotation.y=1.17;
      root.updateMatrixWorld(true);
      const box=new Ee().setFromObject(root,true);
      const centre=box.getCenter(a),dim=box.getSize(b);
      camera.zoom=1.65/Math.max(dim.x,dim.y);
      camera.position.set(centre.x,centre.y+.54,6);
      camera.lookAt(centre);camera.updateProjectionMatrix();camera.updateMatrixWorld();
      let base;
      for(let j=0;j<=4;j++) {
        painter.peltColour({coat},j%4);
        r.render(scene,camera);
        row.calls=r.info.render.calls;
        const pixels=new Uint8Array(size*size*4);
        r.readRenderTargetPixels(target,0,0,size,size,pixels);
        if(j===0) base=pixels;
        const image=ctx.createImageData(size,size);
        for(let i=0;i<size;i++) image.data.set(pixels.subarray(i*size*4,(i+1)*size*4),(size-1-i)*size*4);
        if(j<4) ctx.putImageData(image,j*size,index*size);
        for(let k=0;k<pixels.length;k+=4) {
          const changed=(c,u,d)=>pixels[k]!==c || pixels[k+1]!==u || pixels[k+2]!==d;
          if(!j && changed(base[0],base[1],base[2])) row.painted++;
          if(j && changed(base[k],base[k+1],base[k+2])) j===4?row.restore++:row.change++;
        }
      }
      root.removeFromParent();
      samples.push(row);
    }
  } finally {r.setRenderTarget(null);target.dispose();}
  return {samples,png:sheet.toDataURL().split(",")[1]};
}
