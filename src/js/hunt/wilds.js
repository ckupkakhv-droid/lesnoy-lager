import {makeRaven} from "./raven.js";
import {airborne} from "./flight.js";
import {herdScene} from "./meadow.js";
import {moonlight,watchScene} from "./lamplight.js";
import {makeLaika} from "./laika.js";
import {fieldPose} from "./cover.js";
import {footfalls} from "./footfall.js";
import {depots,makeFind,noseCamera} from "./search-art.js";
import {cameraPosts,makeCamera,siteCamera} from "./stations.js";
import {peltColour} from "../fauna.js";
import {growScenery} from "./landscape.js";
import {clamp,smooth,markPoint} from "./field.js";

const TAU=Math.PI*2;
function patch(b,x,z,w,h,ang,col) {
  const mx=Math.cos(ang),mz=Math.sin(ang);
  const point=phi=>[x+w*Math.cos(phi)*mx+h*Math.sin(phi)*mz,.018,z-w*Math.cos(phi)*mz+h*Math.sin(phi)*mx];
  for(let i=0;i<7;i++) b.face([x,.018,z],point(i*TAU/7),point((i+1)*TAU/7),col);
}
function paw(b,x,z,kind,old,back,snow) {
  const hoof=kind==="deer"||kind==="moose"||kind==="boar"||kind==="bull";
  const tint=snow?old?"#b2c2cd":"#648095":old?"#b68e59":"#614124";
  const print=(a,d,w,h,ang=0)=>patch(b,x+a,z+d*(back?-1:1),w,h,back?-ang:ang,tint);
  if(kind==="hare") {
    for(const s of [-1,1]) {
      print(s*.135,-.11,.065,.158,s*.21);
      print(s*.047,.13+s*.049,.055,.073,s*.04);
    }
  } else if(hoof) {
    for(const s of [-1,1]) {
      print(s*.11,0,kind==="bull"?.102:.081,kind==="moose"?.266:.194,s*(kind==="deer"?.36:.14));
      if(kind==="boar") print(s*.198,.172,.051,.056);
    }
  } else {
    print(0,.086,.14,.12);
    for(const s of [-1,1]) {
      print(s*.186,-.018,.047,.085,s*.21);
      print(s*.071,kind==="fox"?-.19:-.148,.059,.084,s*.11);
    }
  }
  if(old) {
    for(let i=0;i<3;i++) patch(b,x+(i-1)*.142,z+.18-i*.132,.12,.044,1.3*i,"#c48136");
  }
}
function signs(api,run) {
  const b=new api.Batch();
  for(const pair of run.footprints) for(const p of pair) {
    for(let i=0;i<3;i++) paw(b,p.x+.104*(i%2?.91:-1),p.z+(i-1)*.67,p.kind,p.old,p.back,run.def.biome===3);
  }
  if(run.def.patrol) cameraPosts(b,run,api);
  if(run.def.search) depots(b,run,api);
  const stamps=b.mesh("wilds · prints");
  stamps.castShadow=stamps.receiveShadow=false;
  return stamps;
}
function goldFeather(api) {
  const b=new api.Batch();
  const p=(along,across)=>[along*.36-across*.83,.13+.28*along+.04*Math.sin(along*6),along*.87+across*.42];
  for(let i=0;i<14;i++) {
    const u=i/14,v=u+.071;
    for(const s of [-1,1]) {
      const a=Math.sin(u*Math.PI)*.137*s;
      if(!(s<0 && i===5)) b.quad(p(u,0),p(v,0),p(v-.123,a),p(u-.16,a*.91),s<0?"#ffca48":"#fff394");
    }
  }
  api.rod(b,p(-.17,0),p(.96,0),.019,.006,"#fff2b3",5);
  const part=b.mesh("Raven · amber plume");
  part.castShadow=part.receiveShadow=false;
  return part;
}
// Both flight and the hunting lens use the same camera and render pass.
// Keep the vanishing point near the upper third of the screen. The
// tighter turn above a clearing avoids dragging the UI with each flap.
function flyCamera(r,stage,camera,focus,origin,aspect) {
  const wide=aspect>1.48&&stage.hudHeight<520;
  const fov=aspect<.8?53:46;
  if(camera.aspect!==aspect||camera.fov!==fov) {
    camera.aspect=aspect;camera.fov=fov;camera.updateProjectionMatrix();
  }
  const b=r.bird,found=r.phase==="quarry";
  const t=smooth(r.phase==="swoop"?r.phaseTime/1.27:0);
  const next=r.plan[r.a.signs];
  const dive=found?1:next?0:smooth((t-.17)/.83);
  const high=Math.max(wide?13.47:11.39,8.74/aspect);
  const span=high+(Math.max(5.7,3.64/aspect)-high)*dive;
  const distance=span/(2*Math.tan(Math.PI*fov/360));
  const pitch=(aspect<.85?.936:.827)*(1-dive)+.36*dive;
  const row=found?0:r.clue.z+((next?.z??-4.85)-r.clue.z)*t;
  const x=.096*b.x*(1-dive),z=(row+(wide?1.73:aspect<.8?2.39:2.14))*(1-dive)-7.62*dive;
  const y=.82-.21*dive;
  focus.set(x,y,z);
  origin.set(x+.94*dive,y+distance*Math.sin(pitch),z+distance*Math.cos(pitch));
  camera.position.copy(origin);
  camera.lookAt(focus);camera.updateMatrixWorld();
}
function bodyColour(animal,api,variant) {
  if(peltColour(animal,variant)) return;
  if(!animal.tints) {
    animal.tints=[];
    animal.skin.traverse(o=>{
      if(!o.isMesh || !o.material?.color || !o.visible || /teeth|nose|eye|muzzle|claw/i.test(o.material.name)) return;
      const mat=o.material=o.material.clone();
      const grey=mat.color.r+mat.color.g+mat.color.b;
      if(grey<.047) return;
      animal.tints.push({mat,base:mat.color.clone(),emission:mat.emissive?.clone()});
    });
  }
  const shades=["","#d4e5e9","#d99546","#676781"];
  for(const {mat,base,emission} of animal.tints) {
    mat.color.copy(base);
    if(emission) mat.emissive.copy(emission);
    if(variant>0) {
      const pigment=new api.Color(shades[variant]);
      if(mat.vertexColors) {
        mat.color.multiplyScalar(variant===3?.24:.72);
        if(emission) mat.emissive.add(pigment.multiplyScalar(.16));
      } else {
        const scale=Math.min(1,.38+base.r*.66+base.g*.38);
        mat.color.lerp(pigment.multiplyScalar(scale),.83);
      }
    }
  }
}
// Locate a sole vertex in each quadrant of a rig, once per species. The
// onBeforeRender callback runs after Three updates the skeleton transforms.
function footContacts(animal,api) {
  let skin;
  animal.skin.traverse(o=>{if(o.isSkinnedMesh && !skin) skin=o;});
  const shadows=Array.from({length:4},()=>new api.Vec(0,100,-99));
  if(!skin) return {shadows};
  const indices=[-1,-1,-1,-1],bottom=[9,9,9,9];
  animal.root.updateMatrixWorld(true);
  const p=new api.Vec();
  for(let i=0;i<skin.geometry.attributes.position.count;i++) {
    skin.getVertexPosition(i,p).applyMatrix4(skin.matrixWorld);
    const slot=(p.z>0?2:0)+(p.x>0?1:0);
    if(p.y<bottom[slot]) {bottom[slot]=p.y;indices[slot]=i;}
  }
  const width=1/(.093+animal.height*.08)**2;
  return {shadows,update() {
    for(let i=0;i<4;i++) {
      const q=shadows[i];
      if(indices[i]<0 || !animal.root.visible) {q.z=-99;continue;}
      skin.getVertexPosition(indices[i],q).applyMatrix4(skin.matrixWorld);
      if(q.y>.11) q.z=-99;
      q.y=width;
    }
  }};
}
// A single scene shares the camp's GPU context and environment. At most one
// set of landscape batches, one Goblin rig and a bounded cast of seven animals.
export function makeReserve(stage,api) {
  const scene=new api.Scene(),camera=new api.Camera(48,1,.088,73);
  const key=new api.Sun("#ffeac4",2.3),fill=new api.Hemisphere("#d0dbe1","#ada680",1.56);
  scene.add(key,key.target,fill);
  const steps=footfalls(scene,api,stage);
  key.position.set(6,9,5);
  const vector=new api.Vec(),origin=new api.Vec(),focus=new api.Vec();
  let herd=null,night=null,trail=null,zone=-1,build=-1,stamps=null,player=null,animal=null,bird=null;
  const requests=new Map();
  let preparing=0,hound=null,item=null,plume=null,aloft=false;
  const clearFeet=Array.from({length:4},()=>new api.Vec(0,100,-99));
  async function load(name,create) {
    if(!requests.has(name)) requests.set(name,create().catch(error=>{
      requests.delete(name);throw error;
    }));
    return requests.get(name);
  }
  const lengths={boar:2.55,bull:3.26,fox:1.9,wolf:2.27};
  scene.onBeforeRender=()=>animal?.feet?.update?.();
  let posture=0,frame=null,lens=null,pose=null;
  function projection(run,dt,snap) {
    const aspect=stage.hudWidth/Math.max(1,stage.hudHeight);
    if(airborne(run)) {
      posture=0;
      player.root.visible=false;
      const dive=run.phase==="swoop" && run.a.signs===run.def.count;
      animal.root.visible=run.phase==="quarry" || dive;
      bird.root.visible=run.phase!=="quarry" && !(dive && run.phaseTime>1.05);
      stamps.visible=run.phase!=="quarry";
      flyCamera(run,stage,camera,focus,origin,aspect);
      return;
    }
    if(herd) return herd.project(camera,focus,origin,aspect,run,dt,snap,animal,player);
    if(night) return night.project(camera,focus,origin,aspect,run,dt,snap,animal,player);
    const portrait=aspect<1;
    const ratio=clamp((1.1-aspect)*1.5);
    const {hero,target,phase}=run;
    const field=run.def.patrol;
    const final=phase==="framing"||phase==="sight"||phase==="echo"||phase==="snare"||phase==="finish";
    const view=final?1:0;
    const s=snap || run.calm?1:1-Math.exp(-dt*(view>posture?6.4:5));
    posture+=(view-posture)*s;
    const k=smooth(posture);
    const fov=45+ratio*10;
    const aperture=Math.tan(fov*Math.PI/360);
    if(run.def.search) {
      const fit=snap || run.calm || aspect!==camera.aspect?1:1-Math.exp(-dt*8.5);
      if(camera.aspect!==aspect || camera.fov!==fov) {
        camera.aspect=aspect;camera.fov=fov;camera.updateProjectionMatrix();
      }
      player.root.visible=phase!=="fetch";
      // Draw only this fork. Previous sites would cover the boots in
      // the follow shot; distant ones cost triangles and spoil the trail.
      stamps.visible=phase==="range" || phase==="mark" || phase==="cold" || phase==="pursuit" || phase==="nose";
      if(stamps.visible) stamps.geometry.setDrawRange(run.fork.first,run.fork.count);
      return noseCamera(camera,focus,origin,run,aspect,fit,aperture);
    }
    const size=animal.height;
    const width=Math.max(lengths[run.def.kind]||1.46,Math.min(3.2,size*1.66+.36));
    // Preserve space around long snouts and tails on near-square screens.
    const factor=field?Math.pow(1.33,run.scale-run.zoom):1;
    const close=Math.max((size*1.19+.23)/aperture,width*.63/(aperture*aspect))*factor;
    const aimY=size*(portrait?.431:.342);
    const shift=run.calm?0:run.phase==="finish"?-.04:0;
    const reach=clamp((7.65-hero.z)*.115);
    const far=Math.max(7.62,(3.21+.53*reach)/(aperture*aspect)-2.84);
    const angle=.652-reach*.173;
    // Reserve a boot-width margin on both banks, including the lag of
    // the follow camera. A narrower phone needs more sideways travel.
    const room=(far-2.14)*aperture*aspect;
    const follow=clamp(1-(room-.93)/4.21,.265,.81);
    const heroX=hero.x*(follow-.024);
    const heroZ=hero.z-(stage.hudHeight<=520 && !portrait?.56:1.38)-.6*reach;
    const wideX=hero.x*(follow+.161);
    const wideY=.21+far*Math.sin(angle);
    const wideZ=heroZ+far*Math.cos(angle);
    const closeAngle=.187+(.95-clamp(size-1))*.083;
    const eyeX=wideX+(target.x+close*.156-wideX)*k;
    const eyeY=wideY+(aimY+close*Math.sin(closeAngle)-wideY)*k;
    const eyeZ=wideZ+(target.z+close*Math.cos(closeAngle)-wideZ)*k;
    const pan=field?(run.pan-run.bearing)*Math.min(.63,aperture*aspect)*close*.39:0;
    const aimX=heroX+(target.x+pan-heroX)*k;
    const aimZ=heroZ-.61-reach*1.05;
    const centreZ=aimZ+(target.z-aimZ)*k;
    const centreY=.28+(aimY-.28)*k;
    const reset=snap||run.calm||aspect!==camera.aspect;
    const smoothCam=reset?1:1-Math.exp(-dt*(final?13:9));
    if(camera.aspect!==aspect||camera.fov!==fov) {
      camera.aspect=aspect;camera.fov=fov;camera.updateProjectionMatrix();
    }
    if(field) {
      // Jump through the actual lens. A dolly from the Goblin to the
      // animal would clip the ground cover between the two cameras.
      player.root.visible=!final;stamps.visible=!final;
      if(bird) bird.root.visible=!final && phase!=="post";
      lens.visible=phase==="post";
      if(lens.visible) {
        const {x,z}=run.sites[run.a.post].marker;
        lens.position.set(x-.22,.76,z+.29);
      }
      if(!final) {
        siteCamera(camera,focus,origin,run,aspect,smoothCam,aperture);
        return;
      }
    }
    if(phase==="hide") {
      // An over-the-shoulder view from the actual cover, between the
      // walk and the lens. Keep the hunter in the foreground while the
      // animal can cross the frame without dragging the camera around.
      const side=hero.x<0?-1:1;
      const depth=Math.max(6.55,2.49/(aperture*aspect));
      const eye=hero.x?2.32:2.68;
      const centre=hero.x?.837:.563;
      const y=(portrait?3.28:2.67)+.16*(depth-6.55);
      const back=reset?1:1-Math.exp(-dt*11);
      camera.position.lerp(origin.set(side*eye,y,hero.z+depth),back);
      focus.lerp(origin.set(side*centre,portrait?.34:.39,-4.57),back);
    } else {
      camera.position.lerp(origin.set(eyeX,eyeY,eyeZ),smoothCam);
      focus.lerp(origin.set(aimX,centreY+shift,centreZ),smoothCam);
    }
    camera.lookAt(focus);
    camera.updateMatrixWorld();
    player.root.visible=k<.51;
    if(run.dog) hound.root.visible=player.root.visible && run.dog.show;
    if(bird) bird.root.visible=k<.38;
    stamps.visible=!run.def.flight && (phase==="track" || phase==="approach");
  }
  function place(point,height=0,out={}) {
    vector.set(point.x,height,point.z).project(camera);
    out.x=(.5+.5*vector.x)*stage.hudWidth;
    out.y=(.5-.5*vector.y)*stage.hudHeight;
    return out;
  }
  function ground(x,y) {
    vector.set(2*x/stage.hudWidth-1,1-2*y/stage.hudHeight,.5).unproject(camera);
    vector.sub(camera.position);
    if(vector.y>-.0001) return null;
    vector.multiplyScalar(-camera.position.y/vector.y).add(camera.position);
    return {x:vector.x,z:vector.z};
  }
  function capture(run) {
    const source=stage.canvas;
    if(!source.width || !source.height) return;
    const canvas=document.createElement("canvas");
    const width=source.width,height=source.height;
    const cropW=Math.min(width,height*1.46);
    const tall=run.def.watch && width/height<.74;
    const cropH=Math.min(height,tall?Math.max(.67*height,width*1.49):width*.94);
    const top=tall?Math.min(.063*height,(height-cropH)*.5):(height-cropH)*.5;
    const scale=Math.min(2,1180/cropW);
    canvas.width=Math.round(cropW*scale);canvas.height=Math.round(cropH*scale);
    const ctx=canvas.getContext("2d",{alpha:false});
    if(!ctx) return;
    // Copy before WebGL swaps the non-preserved back buffer. No readPixels
    // loop and no full-frame screenshot in the save file.
    ctx.drawImage(source,(width-cropW)*.5,top,cropW,cropH,0,0,canvas.width,canvas.height);
    frame=canvas;
  }
  async function prepare(run) {
    const kind=run.def.kind;
    const request=++preparing;
    const [hunter,prey,...young]=await Promise.all([
      load("hero",api.hero),
      run.def.search?null:load(kind,()=>api.quarry(kind)),
      ...run.def.herd?[0,1].map(i=>load(kind+":calf"+i,()=>api.quarry(kind,true))):[]
    ]);
    if(request!==preparing) return false;
    steps.reset(run);
    player=hunter;
    pose??=fieldPose(scene,api,hunter);
    pose.release();
    animal?.root.removeFromParent();
    animal=prey;
    if(animal) {
      bodyColour(animal,api,run.def.variant);
      animal.feet??=footContacts(animal,api);
    }
    if(item) {
      item.removeFromParent();item.geometry.dispose();item.material.dispose();item=null;
    }
    if(run.dog) {
      hound??=makeLaika(api);
      scene.add(hound.root);
      if(run.def.search) {
        item=makeFind(api,run.def.item);
        hound.jaw.add(item);
      }
    } else hound?.root.removeFromParent();
    const hut=run.hut;
    herd?.dispose();
    herd=run.def.herd?herdScene(scene,api,run,young,stage):null;
    night?.dispose();
    night=run.def.watch?watchScene(scene,api,run,paw,stage):null;
    const plan=herd?-3-run.def.n-12*(run.def.extra?1+Math.floor(run.def.round/8)%2:0):night?-2:hut?hut.sled+4*hut.blind+16*hut.bridge+64*hut.feeder:0;
    if(zone!==run.def.biome || build!==plan || !trail) {
      trail?.dispose();trail=null;
      zone=run.def.biome;
      build=plan;
      trail=growScenery(api,stage,zone,herd?null:hut,!!night,herd?run.def:null);
      const p=night?moonlight(zone):trail.palette;
      fill.intensity=night?.89:1.56;
      scene.background=new api.Color(p.sky);
      scene.fog=new api.Fog(p.fog,p.near,p.far);
      fill.color.set(p.fill);fill.groundColor.set(p.bounce);key.color.set(p.sun);key.intensity=p.power;
      scene.add(trail.root);
    }
    scene.environment=stage.scene.environment;
    scene.environmentIntensity=stage.scene.environmentIntensity*(night?.088:1);
    scene.add(player.root);
    if(animal) scene.add(animal.root);
    if(stamps) {
      stamps.removeFromParent();
      stamps.geometry.dispose();stamps.material.dispose();
    }
    stamps=night||herd?null:signs(api,run);
    if(stamps) scene.add(stamps);
    if(run.def.patrol) {
      lens??=makeCamera(api);
      scene.add(lens);
    } else lens?.removeFromParent();
    if(run.gear.raven && !run.def.search && !night && !herd) {
      if(!bird) bird=makeRaven(api);
      bird.start(run);
      scene.add(bird.root);
    } else bird?.root.removeFromParent();
    player.char.body.rotation.y=run.hero.rot;
    run.hero.max=4.2;
    frame=null;
    aloft=airborne(run);
    if(aloft) {
      plume??=goldFeather(api);
      plume.visible=false;scene.add(plume);
    } else plume?.removeFromParent();
    projection(run,0,true);
    return true;
  }
  function draw(run,dt) {
    const elapsed=Math.min(dt,.24);
    const flying=airborne(run),returning=aloft&&!flying;
    aloft=flying;
    if(returning) {
      // Changing from a bird's eye to the hunter's eyes is a cut.
      bird.start(run);plume.visible=false;
    }
    if(flying) {
      bird.fly(run);
      const p=run.clue?.plume;
      plume.visible=!!p && !run.a.plume && run.phase==="soar";
      if(plume.visible) {
        plume.position.set(p.x,.044,p.z-.51);
        plume.rotation.y=run.calm?0:.132*Math.sin(run.elapsed*2.4);
      }
    }
    steps.display(run);
    trail.update(run,animal?.height||1,animal?.feet.shadows||clearFeet);
    if(run.dog) {
      hound.update(run.dog,run.elapsed,elapsed,run.calm,run.trained===3);
      if(item) item.visible=run.dog.carry;
    }
    if(!flying) {
      pose.release();
      player.update(elapsed,run.hero,run.elapsed);
    }
    if((!flying || run.a.signs===run.def.count) && (!night || run.phase!=="listen" && run.phase!=="advance")) animal?.update(run.target,run.phase==="finish"?0:elapsed,run.calm);
    if(animal) animal.root.visible=run.def.patrol?run.phase==="framing"||run.phase==="finish":
      run.phase!=="track" || run.a.signs===run.footprints.length-1;
    if(!flying && run.gear.raven && !run.def.search && !night && !herd)
      bird?.follow(run,elapsed,run.assist?markPoint(run):null);
    herd?.update(run,elapsed);
    projection(run,elapsed,returning || run.def.patrol && run.phase==="framing" && posture<.99);
    if(!flying) pose.draw(run,elapsed);
    try {
      trail.view.before(camera);
      stage.renderer.render(scene,camera);
    } finally {trail.view.after();}
    if(!frame && !run.def.search && run.phase==="finish" && run.phaseTime>.22 && run.def.task!=="hunt") {
      try {capture(run);} catch {frame=false;}
    }
  }
  return {prepare,draw,place,ground,step:steps.tick,get frame(){return frame||null;},get size(){return animal?.height||.954;}};
}
