// Hold only secondary models. Inspect the in-world replacements, movement,
// warning strips, stowing sheared wool, crew retries and handover in place.
import assert from "node:assert/strict";
import {installDriver} from "./driver.mjs";
import {mkdir,writeFile,readFile} from "node:fs/promises";
import {join} from "node:path";

export async function checkModels(browser,url,errors,source) {
  const viewport=source?{width:550,height:683}:{width:369,height:458};
  const page=await browser.newPage({viewport,locale:"ru-RU",reducedMotion:"reduce"});
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  page.setDefaultTimeout(140000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",e=>{if(e.type()==="error") errors.push(e.text());});
  try {
    if(source) {
      await installDriver(page,359,checkSubstitutes,"low");
      await page.goto(url);
      await page.locator(".front45-confirm").click();
      await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
      const {samples,png}=await page.evaluate(()=>window.campDriver());
      console.table(samples);
      if(dir) await writeFile(join(dir,"recovery.png"),Buffer.from(png,"base64"));
      assert.equal(samples.length,6);
      for(const row of samples) {
        assert.ok(row.triangles>300 && row.triangles<15000);
        assert.ok(row.offset<.0001);
        assert.ok(row.area>360);
      }
    } else {
      // An actual walkthrough save is optional. Without one start directly
      // at a small forester camp with the first gates unlocked.
      const save=process.env.CAMP_SAVES?JSON.parse(await readFile(join(process.env.CAMP_SAVES,"chapter-4.json"))):
        {hero:"forester",schema:5,camp:{level:5,xp:8,coins:171},settings:{quality:"low",sound:false,music:false},
          buildings:{},estate:{journal:{stamped:3}}};
      for(const id of ["gate_oak","trail_birch","sawmill"]) save.buildings[id]={state:"done"};
      save.hero_pos={x:-.25,z:-13.66,rot:0};
      if(save.estate.reveals195) save.estate.reveals195.pending=[];
      await page.addInitScript(data=>{
        data.updated=Date.now();
        localStorage.setItem("lesnoy-lager-save",JSON.stringify(data));
        const network=window.fetch.bind(window);
        window.attempts=[];
        window.fetch=async function(url,...options) {
          const group=String(url).match(/actors-(camp|woods|wool|crew)-[a-z0-9]+\.bin/)?.[1];
          if(!group) return network(url,...options);
          const row={group,done:false};
          window.attempts.push(row);
          if(group!=="camp" && !window.connected) throw TypeError("Interrupted connection");
          const response=await network(url,...options);
          row.done=response.ok;
          return response;
        };
      },save);
      await page.goto(url);
      await page.waitForFunction(()=>!document.querySelector("#boot") && window.attempts.length,null,{timeout:54000});
      await page.waitForFunction(()=>window.attempts.some(a=>a.group==="woods") && window.attempts.some(a=>a.group==="wool"),null,{timeout:22000});
      const pending=await page.evaluate(()=>[...new Set(window.attempts.map(a=>a.group))]);
      if(process.env.CAMP_SAVES) assert.ok(pending.includes("crew"));
      const away=page.getByRole("button",{name:"К игре",exact:true});
      if(await away.isVisible()) await away.click();
      console.log("Waiting for",pending);
      if(dir) await page.screenshot({path:join(dir,"away.png")});
      await page.evaluate(()=>{
        window.connected=true;
        window.dispatchEvent(new Event("online"));
      });
      await page.waitForFunction(groups=>groups.every(g=>window.attempts.some(a=>a.group===g && a.done)),pending,{timeout:25000})
        .catch(async error=>{
          console.table(await page.evaluate(()=>window.attempts));
          console.log(errors);
          throw error;
        });
      if(dir) await page.screenshot({path:join(dir,"back.png")});
      const attempts=await page.evaluate(()=>window.attempts);
      console.table(attempts);
      for(const group of pending) assert.equal(attempts.filter(a=>a.group===group && a.done).length,1);
      assert.equal(attempts.filter(a=>a.group==="camp").length,1);
    }
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}

async function checkSubstitutes() {
  const originals=Xe;
  const r=h.renderer, scene=new lb();
  const size=171, side=6, samples=[];
  const sheet=document.createElement("canvas"),ctx=sheet.getContext("2d");
  sheet.width=size*side;sheet.height=size*3;
  const target=new Zn(size,size);
  const camera=new mc(-1,1,1,-1,.1,18);
  const sun=h.sun.clone(),sky=h.hemi.clone();
  sun.position.set(-5,7,3);sun.intensity=2.2;
  sun.castShadow=false;sky.intensity=1.84;
  scene.add(sky,sun);
  scene.background=new lt("#668979");
  target.texture.colorSpace=r.outputColorSpace;
  const check=(test,m)=>{if(!test) throw Error(m);};
  const animals=["boar","wolf","deer","sheep","shorn"].map((kind,id)=>({
    kind,id,alive:true,x:id,z:-1,rot:.213,speed:1.12,state:id<2?"warn":"roam",
    sx:id,sz:-1,cx:0,cz:1,wool:kind==="sheep",shear:0
  }));
  const fake={time:2,heroKind:"forester",beasts:{list:animals.slice(0,3)},mouflons:{list:animals.slice(3)}};
  const woods=new f1(fake),flock=new d1(fake),crew=new l1(fake);
  const worker={id:316,kind:"lumberjack",x:5,z:0,rot:.213,bag:[]};
  fake.workers={list:[worker]};
  const near=()=>true;
  const march=()=>{
    crew.update(.035,{add(){}},near);
    return crew.views.get(worker.id);
  };
  const tick=()=>{
    woods.update(.051,2.1,near);
    flock.update(.051,near);
  };
  const spin=async predicate=>{
    for(let i=0;i<600 && !predicate();i++) await new Promise(resolve=>setTimeout(resolve,10));
    check(predicate(),"Model request did not settle");
  };
  function shot(object,id,row,info,initial=false) {
    // Move the display node to the staging scene for a single draw.
    const parent=object.parent;
    scene.add(object);
    const rot=object.rotation.y;
    object.rotation.y=row===1?.08:.926;
    object.updateMatrixWorld(true);
    const box=new Ee().setFromObject(object,true);
    const centre=box.getCenter(new T()),dim=box.getSize(new T());
    const zoom=1.69/Math.max(dim.x,dim.y);
    check(Number.isFinite(zoom) && zoom>0,"Empty rig "+id);
    camera.zoom=zoom;
    camera.position.set(centre.x,centre.y+.52,centre.z+6);
    camera.lookAt(centre);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    r.render(scene,camera);
    const pixels=new Uint8Array(size*size*4);
    r.readRenderTargetPixels(target,0,0,size,size,pixels);
    const image=ctx.createImageData(size,size);
    for(let i=0;i<size;i++) image.data.set(pixels.subarray(i*size*4,(i+1)*size*4),(size-1-i)*size*4);
    ctx.putImageData(image,id*size,row*size);
    if(initial) {
      info.triangles=r.info.render.triangles;
      info.area=0;
      for(let i=0;i<pixels.length;i+=4) {
        if(pixels[i]!==pixels[0]||pixels[i+1]!==pixels[1]||pixels[i+2]!==pixels[2]) info.area++;
      }
    }
    object.rotation.y=rot;
    if(parent) parent.add(object); else object.removeFromParent();
  }
  try {
    r.setRenderTarget(target);
    await crew.load();
    Xe=async name=>{
      if(name==="q:Cowboy_Male") return originals(name);
      throw Error("Missing late model");
    };
    crew.view(worker);
    tick();
    await spin(()=>!crew.loadingKeys.size && !woods.loading.size && !flock.loading);
    const key=crew.lookOf(worker.kind).key;
    crew.requestedAt[key]-=500;
    crew.view(worker);
    await spin(()=>crew.standin);
    worker.speed=2.3;worker.moving=true;worker.state="walk";
    let sub=march();
    const origin=sub.ch.root.position.clone();
    worker.z-=.48;
    sub=march();
    check(sub.waiting && sub.ch.root.position.distanceTo(origin)>.47,"No moving spare worker");
    check(woods.strips.get(0)?.visible && woods.strips.get(1)?.visible,"Charge not marked");
    const entries=animals.map(a=>(a.id<3?woods:flock).fallback.actors.get(a.id));
    const angle=entries.map(v=>v.legs[0].rotation.x);
    tick();
    entries.forEach((v,id)=>{
      const row={kind:v.kind,offset:0};
      check(v.legs[0].rotation.x!==angle[id] && v.root.visible,"Motion "+id);
      shot(v.root,id,0,row,true);shot(v.root,id,1,row);samples.push(row);
    });
    const row={kind:"worker",offset:0};
    shot(sub.ch.root,5,0,row,true);shot(sub.ch.root,5,1,row);samples.push(row);
    animals[3].wool=false;
    animals[1].alive=false;
    tick();
    check(!entries[1].root.parent && !woods.strips.get(1)?.visible,"Stale wolf");
    check(flock.fallback.actors.get(3).kind==="shorn" && !entries[3].root.parent,"Stale fleece");
    animals[3].wool=animals[1].alive=true;
    animals[2].x+=.51;
    tick();
    const saved=animals.map(a=>(a.id<3?woods:flock).fallback.actors.get(a.id).root);
    Xe=originals;
    woods.retryAt={};flock.retryAt=0;crew.retryAt={};
    tick();crew.view(worker);
    await spin(()=>!crew.loadingKeys.size && !woods.loading.size && !flock.loading);
    tick();
    const full=march();
    row.offset=full.ch.root.position.distanceTo(sub.ch.root.position);
    check(!full.waiting && !sub.ch.root.parent && !sub.axe.parent,"Stale worker");
    animals.forEach(({id})=>{
      const root=id<3?woods.views.get(id).ch.root:flock.views.get(id).root;
      samples[id].offset=root.position.distanceTo(saved[id].position);
      check(!saved[id].parent && root.visible,"Double body "+id);
      shot(root,id,2,samples[id]);
    });
    shot(full.ch.root,5,2,row);
    return {samples,png:sheet.toDataURL().split(",")[1]};
  } finally {Xe=originals;r.setRenderTarget(null);target.dispose();}
}
