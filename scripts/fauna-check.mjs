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
    const {samples,png,laika,poses}=await page.evaluate(()=>window.campDriver());
    console.table(samples);
    console.log("Tracking dog",laika);
    if(process.env.CAMP_SHOTS) {
      await mkdir(process.env.CAMP_SHOTS,{recursive:true});
      await writeFile(join(process.env.CAMP_SHOTS,"animals.png"),Buffer.from(png,"base64"));
      await writeFile(join(process.env.CAMP_SHOTS,"poses.png"),Buffer.from(poses,"base64"));
    }
    assert.equal(laika.calls,1);
    assert.ok(laika.triangles>1000 && laika.triangles<=3200);
    assert.equal(laika.bones,23);
    assert.ok(laika.changed>20 && laika.changed<150);
    assert.ok(laika.minY>-.014 && laika.maxY<1.03);
    assert.ok(laika.floor<.012 && laika.slide<.008);
    assert.ok(laika.clearance>.081 && laika.nose<.18);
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
  const {makeLaika}=await import("./hunt/laika.js");
  const {makeFind}=await import("./hunt/search-art.js");
  const laika={minY:2,maxY:0,floor:0,slide:0,clearance:0,nose:2,calls:0,changed:0};
  const poses=document.createElement("canvas"),paint=poses.getContext("2d");
  poses.width=size*4;poses.height=size*5;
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
    const api={...wildKit,Attribute:ce,Joints:fc,Group:rt,Batch:CampTimberBatch,rod:campCookRod35,wildKit};
    const dog=makeLaika(api);
    const {position,skinIndex,skinWeight,hair,color}=dog.mesh.geometry.attributes;
    const paws=dog.bones.filter(b=>b.name.endsWith(" paw")).map(b=>dog.bones.indexOf(b));
    if(paws.length!==4 || hair.count!==position.count) throw Error("Incomplete tracking dog");
    for(let j=0;j<position.count;j++) {
      if(Math.abs(skinWeight.getX(j)+skinWeight.getY(j)-1)>.00001 ||
        !dog.bones[skinIndex.getX(j)] || !dog.bones[skinIndex.getY(j)]) throw Error("Coat weights");
    }
    laika.triangles=position.count/3;laika.bones=dog.bones.length;
    const shade=color.array.slice();
    const pose={x:0,z:0,speed:0,show:true,rot:1.25,wag:.43,sniff:0,ears:1,distance:0};
    scene.add(dog.root);
    camera.zoom=1.29;camera.position.set(0,.83,6);camera.lookAt(0,.47,0);
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    function expose(i) {
      r.render(scene,camera);
      const pixels=new Uint8Array(size*size*4);
      r.readRenderTargetPixels(target,0,0,size,size,pixels);
      const image=paint.createImageData(size,size);
      for(let j=0;j<size;j++) image.data.set(pixels.subarray(j*size*4,(j+1)*size*4),(size-1-j)*size*4);
      paint.putImageData(image,(i%4)*size,Math.floor(i/4)*size);
    }
    let last=null;
    for(let j=0;j<108;j++) {
      pose.speed=j<13 || j>=84?0:2.73;
      pose.distance+=pose.speed/60;
      pose.sniff=j>=72?1:0;
      dog.update(pose,j/60,1/60,false,j>97);
      dog.root.updateMatrixWorld(true);
      const sole=[1,1,1,1],track=[];
      for(let k=0;k<position.count;k++) {
        dog.mesh.getVertexPosition(k,a).applyMatrix4(dog.mesh.matrixWorld);
        if(!Number.isFinite(a.x+a.y+a.z)) throw Error("Tracking dog pose");
        laika.minY=Math.min(laika.minY,a.y);laika.maxY=Math.max(laika.maxY,a.y);
        const foot=paws.indexOf(skinIndex.getX(k));
        if(foot!==-1) sole[foot]=Math.min(a.y,sole[foot]);
      }
      laika.nose=Math.min(laika.nose,dog.jaw.getWorldPosition(a).y);
      laika.floor=Math.max(laika.floor,sole.sort((x,y)=>x-y)[1]);
      laika.clearance=Math.max(laika.clearance,sole[3]);
      for(const i of paws) {
        dog.bones[i].getWorldPosition(a);
        const x=a.x*Math.sin(pose.rot)+a.z*Math.cos(pose.rot)+pose.distance;
        if(j>24 && j<82 && Math.abs(a.y-.062)<.0001 && last?.[i]!=null)
          laika.slide=Math.max(laika.slide,Math.abs(x-last[i]));
        if(Math.abs(a.y-.062)<.0001) track[i]=x;
      }
      last=track;
      const at=[1,28,33,39,45,51,80,105].indexOf(j);
      if(at!==-1) {expose(at);laika.calls=Math.max(laika.calls,r.info.render.calls);}
    }
    for(let i=0;i<color.count;i++) if(shade[3*i]!==color.getX(i)) laika.changed++;
    pose.rot=-.48;pose.sniff=0;pose.wag=.7;
    for(let i=0;i<12;i++) {
      const item=makeFind(api,i);dog.jaw.add(item);
      dog.update(pose,0,.24,false,false);
      expose(i+8);
      item.removeFromParent();item.geometry.dispose();item.material.dispose();
    }
    if(shade.some((v,i)=>v!==color.array[i])) throw Error("Collar not restored");
  } finally {r.setRenderTarget(null);target.dispose();}
  return {samples,laika,poses:poses.toDataURL().split(",")[1],png:sheet.toDataURL().split(",")[1]};
}
