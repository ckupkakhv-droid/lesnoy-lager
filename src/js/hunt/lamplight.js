// Timber rafts, lit brass joints and patrol lamp. One mutable batch for
// all nine dials. Touch positions are projected from their world centres.
import {atLamp,streamZ,spacing,nightSites} from "./watch.js";
import {lantern} from "./watch-state.js";

const palette=[
  ["#10273d","#214a62","#a4d9ff","#719bd5","#386076"],
  ["#1e2744","#405067","#b4ddff","#8799df","#423e5b"],
  ["#161b38","#394874","#99c7f1","#687fcc","#614c7a"],
  ["#0a2940","#2c5a76","#bfe8ff","#81b5f2","#5f7ab2"]
];
export function moonlight(zone) {
  const [sky,fog,sun,fill,bounce]=palette[zone];
  return {sky,fog,sun,fill,bounce,power:.79,near:12.42,far:38};
}
function simple(b,name,api) {
  const mesh=b.mesh(name);
  mesh.material.dispose();
  mesh.material=new api.flat({vertexColors:true,side:2,fog:false,toneMapped:false});
  mesh.castShadow=mesh.receiveShadow=false;
  return mesh;
}
const metals=["#3f3537","#b9723b","#fdc565"];
function lanternModel(b,x,y,z,scale,api) {
  function drum(alt,h,rad,end,c,sides=8) {
    api.rod(b,[x,y+alt*scale,z],[x,y+(alt+h)*scale,z],rad*scale,end*scale,c,sides);
  }
  drum(0,.096,.153,.18,metals[0]);
  drum(.096,.06,.177,.131,metals[1]);
  drum(.156,.219,.132,.129,"#ffbb52");
  drum(.206,.139,.134,.132,"#fff4b7");
  for(let i=0;i<4;i++) {
    const a=(i+.5)*Math.PI*.5;
    b.box(x+Math.sin(a)*.136*scale,y+.263*scale,z+Math.cos(a)*.136*scale,.018*scale,.264*scale,.018*scale,metals[0]);
  }
  drum(.375,.047,.159,.148,metals[2]);
  drum(.422,.071,.169,.093,metals[0]);
  drum(.493,.034,.069,.071,metals[1]);
  for(const dir of [-1,1]) api.rod(b,[x+dir*.087*scale,y+.465*scale,z],[x,y+.632*scale,z],.014*scale,.011*scale,metals[0],5);
}
function rafts(api,d) {
  const b=new api.Batch();
  const laths=["#6f4730","#906343","#714731","#805139","#865634","#895637"];
  for(let i=0;i<9;i++){
    const {x,z}=atLamp(i);
    if(!d.pieces[i]) continue;
    for(let j=0;j<6;j++) {
      const y=.103+(j%3)*.003;
      b.box(x,y,z+(j-2.5)*.29,1.793-(j%2)*.034,.187,.278,laths[(j+i*5)%6]);
    }
    for(const sign of [-1,1]) {
      b.box(x+sign*.77,.206,z,.093,.051,1.647,"#613729");
      for(const s of [-1,1]){
        const q=x+sign*.77,k=z+s*.734;
        api.rod(b,[q,.227,k],[q,.262,k],.047,.043,"#ddd7ad",6);
      }
    }
  }
  // Shore markers indicate the start, the finish, and the direction the
  // animal travels. Leave room in the centre for hooves and antlers.
  for(const sign of [-1,1]){
    const entry=sign===-1;
    const {x,z}=atLamp(entry?d.start:d.exit);
    b.box(x,.073,z+sign*1.204,1.35,.105,.776,"#73523c");
    for(const s of [-1,1]){
      const k=x+s*.67,g=z+sign*1.201;
      api.rod(b,[k,0,g],[k,.971,g],.108,.082,"#6b4331",7);
      api.rod(b,[k,.75,g],[k,.861,g],.105,.1,"#ba8c61",7);
    }
  }
  const wood=b.mesh("Night · rafts");
  wood.castShadow=wood.receiveShadow=false;
  return wood;
}
const dialVertex=`
  attribute vec2 local;
  attribute vec3 links;
  varying vec2 uvDial;
  varying vec3 sockets;
  void main(){
    uvDial=local;
    sockets=links;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`;
const dialFragment=`
  varying vec2 uvDial;
  varying vec3 sockets;
  float socket(vec2 p,vec2 axis,float bit,float on){
    vec2 q=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));
    float segment=max(-q.x,abs(q.y));
    return mix(1.,segment,step(.5,mod(floor(on/bit),2.)));
  }
  float band(float t,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(t));}
  void main(){
    vec2 p=uvDial;
    float r=length(p);
    float f=.012+min(.034,fwidth(p.x)*.53);
    // A constant varying can still interpolate to 4.999999 on a GPU.
    // Decode the flags only after rounding to an exact integer.
    float shape=floor(sockets.x+.5);
    float line=min(min(socket(p,vec2(0.,-1.),1.,shape),socket(p,vec2(1.,0.),2.,shape)),
                   min(socket(p,vec2(0.,1.),4.,shape),socket(p,vec2(-1.,0.),8.,shape)));
    vec3 brass=vec3(.74,.494,.24);
    vec3 gold=mix(vec3(.73,.86,.82),vec3(1.,.82,.327),sockets.y);
    float trace=band(line,.076,f);
    float rim=band(line,.147,f);
    float glow=(1.-smoothstep(.09,.366,line))*sockets.y;
    vec3 col=mix(brass*.27,brass,rim);
    col=mix(col,vec3(.23,.128,.063),band(line,.116,f));
    col=mix(col,gold,trace);
    col+=vec3(.27,.18,.037)*glow;
    float lamp=band(r,.296,f);
    float knob=band(r,.216,f);
    float warm=band(r,.146,f);
    float disc=band(r,.351,f);
    col=mix(col,vec3(.176,.119,.11),disc);
    col=mix(col,brass,lamp);
    col=mix(col,vec3(.205,.116,.087),knob);
    col=mix(col,gold+vec3(.211,.133,.073),warm);
    float flare=(1.-smoothstep(.14,.83,r))*sockets.y;
    col+=vec3(.48,.23,.037)*flare;
    float guide=band(r-.524,.018,f)*sockets.z;
    float hands=step(.38,r)*step(r,.64)*step(abs(p.y),.109)*sockets.z;
    vec2 tip=vec2(abs(p.x)-.525,p.y*sign(p.x));
    hands*=step(abs(tip.x),.097-(tip.y+.099)*.49);
    col=mix(col,vec3(.94,.794,.499),max(guide,hands));
    float a=max(max(rim,disc),max(guide,hands));
    a=max(a,.67*max(glow,flare));
    gl_FragColor=vec4(col,a);
  }
`;
function dials(api,d) {
  const g=new api.Geometry();
  const pos=[],local=[];
  const quad=[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]];
  const cells=[];
  for(let i=0;i<9;i++) if(d.pieces[i]) {
    const {x,z}=atLamp(i);
    for(const [u,v] of quad){
      pos.push(x+u*spacing*.5,.257,z+v*spacing*.5);
      local.push(u,v);
    }
    cells.push(i);
  }
  const links=new api.Attribute(pos.length,3);
  g.setAttribute("position",new api.Attribute(pos,3));
  g.setAttribute("local",new api.Attribute(local,2));
  g.setAttribute("links",links);
  const mesh=new api.Mesh(g,new api.Shader({vertexShader:dialVertex,fragmentShader:dialFragment,
    transparent:true,depthWrite:false}));
  mesh.name="Night · lamp mirrors";
  let version=-1;
  return {mesh,update(r) {
    const key=r.a.bits+262144*Number(r.phase==="lanterns");
    if(version===key) return;
    version=key;
    let idx=0;
    for(const i of cells) {
      const mask=lantern(d,i,r.a.bits);
      const on=Number(!!(r.chain?.lit&1<<i));
      const turn=Number(r.phase==="lanterns" && !(d.fixed&1<<i));
      for(let j=0;j<6;j++) links.setXYZ(idx++,mask,on,turn);
    }
    links.needsUpdate=true;
  }};
}
function guideLights(api,d) {
  const b=new api.Batch();
  for(const sign of [-1,1]){
    const {x,z}=atLamp(sign===-1?d.start:d.exit);
    const k=z+sign*1.23;
    for(const side of [-1,1]) lanternModel(b,x+side*.67,.971,k,.935,api);
    const y=.18,c=sign>0?"#66ffd2":"#ffd891";
    b.face([x-.276,y,k-.157],[x,y,k+.157],[x+.276,y,k-.157],c);
  }
  for(const [x,z] of [[-3.82,1.92],[4.27,12.76],[-4.86,16.30]]){
    b.box(x,1.407,z,.22,.291,.276,"#ffd477");
    b.box(x,1.413,z,.241,.177,.269,"#fff4cb");
  }
  return simple(b,"Night · river lights",api);
}
function spotMarks(api,d,paint) {
  const b=new api.Batch(),pages=[];
  for(let i=0;i<d.stops;i++){
    const start=b.ps.length/3;
    for(const p of nightSites(d,i).sites) {
      for(let j=0;j<3;j++) paint(b,p.x+(j%2?-.098:.089),p.z+(j-1)*.776,p.kind,p.old,p.back,d.biome===3);
    }
    pages.push({start,count:b.ps.length/3-start});
  }
  const mesh=b.mesh("Night · river tracks");
  mesh.castShadow=mesh.receiveShadow=false;
  return {mesh,show(r) {
    const item=pages[r.phase==="advance"?r.a.found-1:r.a.found];
    mesh.visible=!!item;
    if(item) mesh.geometry.setDrawRange(item.start,item.count);
  }};
}
function lampKit(api) {
  const b=new api.Batch();
  lanternModel(b,0,0,0,.79,api);
  return simple(b,"Night · hand lamp",api);
}

// Soft halos are seven small points, with depth testing to keep light behind
// the animal when it crosses in front of a post. No screen-sized blur pass.
function flares(api,d) {
  const at=[-3.82,1.41,1.92,4.27,1.41,12.76,-4.86,1.41,16.30];
  for(const [k,s] of [[d.start,-1],[d.exit,1]]) {
    const {x,z}=atLamp(k);
    for(const sign of [-1,1]) at.push(x+sign*.67,1.22,z+s*1.23);
  }
  const g=new api.Geometry();
  g.setAttribute("position",new api.Attribute(at,3));
  const scale={value:1};
  const material=new api.Shader({uniforms:{scale},depthWrite:false,transparent:true,vertexShader:`
    uniform float scale;
    void main(){
      vec4 loc=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*loc;
      gl_PointSize=clamp(scale/max(1.,-loc.z),3.,136.);
      gl_Position.z-=.0013;
    }`,fragmentShader:`
    void main(){
      vec2 q=gl_PointCoord-.5;
      float t=1.-smoothstep(.0,.25,dot(q,q));
      gl_FragColor=vec4(1.,.65,.187,.39*t*t*t);
    }`});
  const sparks=new api.Points(g,material);
  sparks.name="Night · lamp halos";
  return {sparks,scale};
}
export function watchScene(scene,api,run,paint,stage) {
  const d=run.def,root=new api.Group();
  const torch=new api.spot("#ffe19a",69,9,.318,.69,1.55);
  const fill=new api.light("#ffce86",6,6.5,1.86);
  const marks=spotMarks(api,d,paint);
  const mirror=dials(api,d),halo=flares(api,d);
  const kit=lampKit(api),sky=nightSky(api,d,stage);
  root.add(rafts(api,d),guideLights(api,d),mirror.mesh,marks.mesh,kit,halo.sparks,
    torch,torch.target,fill,sky);
  scene.add(root);
  let hand,mode="";
  const aim=new api.Vec();
  function project(cam,focus,origin,aspect,r,dt,snap,beast,player) {
    const {phase,hero,target}=r;
    const scanning=phase==="listen"||phase==="advance";
    const grid=phase==="lanterns",moving=phase==="cross";
    const photo=!grid && !moving && !scanning;
    const fov=grid?38:photo?39:47;
    const cut=snap || r.calm || !dt || cam.aspect!==aspect || mode!==phase && !moving;
    if(cam.aspect!==aspect || cam.fov!==fov) {
      cam.fov=fov;cam.aspect=aspect;cam.updateProjectionMatrix();
    }
    mode=phase;
    sky.visible=photo;
    if(photo) {
      const top=stage.hudHeight<=520;
      const moon=sky.material.uniforms.lunar.value;
      moon.x=(d.exit===8?1:-1)*(top?.965:aspect<.74?Math.min(.239,.55*aspect):.526);
      moon.y=top?.52:aspect<.74?.685:.618;
      moon.z=Math.min(.084,aspect*.131);
    }
    const aperture=Math.tan(fov*Math.PI/360);
    const fit=(halfH,halfW)=>Math.max(halfH,halfW/aspect)/aperture;
    const settle=cut?1:1-Math.exp(-dt*(moving?4.6:12));
    beast.root.visible=!scanning;
    beast.root.position.y=.003+.202*Math.min(1,Math.max(0,(3.42-Math.abs(target.z-streamZ))/.74));
    player.root.visible=kit.visible=scanning;
    marks.show(r);
    mirror.update(r);
    halo.scale.value=stage.canvas.height*1.13/aperture;
    // Fixed light count across all phases keeps a single set of programs.
    if(scanning) {
      const p=r.bank.sites[r.lamp+1],walk=phase==="advance";
      hand??=player.char.skinMesh.skeleton.bones.find(b=>b.name==="FistR");
      hand.getWorldPosition(kit.position);
      kit.position.y-=.484;
      if(!r.calm) kit.rotation.z=.086*Math.sin(r.elapsed*(walk?9:2));
      torch.position.set(hero.x,1.79,hero.z+.03);
      const z=walk?Math.min(p.z,hero.z-2.91):p.z;
      torch.target.position.lerp(aim.set(walk && z<p.z?0:p.x,0,z),cut?1:1-Math.exp(-dt*14));
      torch.intensity=d.biome===3?47:80;
      fill.intensity=4.28;
      fill.position.copy(kit.position);fill.position.y+=.56;
      const distance=fit(4.06,3.26);
      const k=aspect>1.38?.604:.664;
      const mid=hero.z-(aspect>1.38?1.63:2.61);
      origin.set(0,.22+distance*Math.sin(k),mid+distance*Math.cos(k));
      aim.set(0,.22,mid);
    } else {
      const h=beast.height;
      torch.intensity=grid?46:photo?28:34;
      torch.position.set(grid?0:target.x+1.6,grid?5.8:3.91,grid?streamZ+.78:target.z+2.9);
      torch.angle=grid?.89:.64;
      torch.target.position.set(grid?0:target.x,.26,grid?streamZ:target.z);
      fill.position.set(target.x-.84,Math.max(h+.42,1.59),target.z+.93);
      fill.intensity=grid?4.01:2.9;
      if(grid) {
        const distance=fit(5.32,3.11);
        origin.set(0,.25+distance,streamZ+.146);
        aim.set(0,.25,streamZ);
      } else if(moving) {
        const distance=fit(3.52,2.83);
        origin.set(target.x*.72,distance*.77+.64,target.z+distance*.638);
        aim.set(target.x*.72,.48,target.z+.66);
      } else {
        const low=stage.hudHeight<=520;
        const margin=low?1.18:stage.hudHeight<760?1.055:1;
        const distance=fit(Math.max(1.65,h*.94)*margin,h>2?2.07:1.65);
        const side=d.exit===8?-1:1;
        const x=target.x+.106*side;
        aim.set(x,(low?.52:.535)*h,target.z);
        origin.set(x+distance*.176*side,.273*h+.18,target.z+distance*.985);
      }
    }
    focus.lerp(aim,settle);
    cam.position.lerp(origin,settle);
    cam.lookAt(focus);cam.updateMatrixWorld();
  }
  return {project,dispose(){
    root.removeFromParent();
    root.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
    fill.dispose?.();torch.dispose?.();
  }};
}

// Distant sky only in the portrait. Draw the far plane last among the
// opaque objects so the depth buffer discards hidden fragments early.
function nightSky(api,d,stage) {
  const geometry=new api.Geometry();
  geometry.setAttribute("position",new api.Attribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const shader=new api.Shader({depthWrite:false,uniforms:{
    districtNoise:stage.campGround238.districts.districtNoise,
    lunar:{value:new api.Vec()},
    polar:{value:d.biome===3?1:.28}
  },vertexShader:`
    varying vec2 sky;
    void main(){
      sky=position.xy;
      sky.x*=projectionMatrix[1][1]/projectionMatrix[0][0];
      gl_Position=vec4(position.xy,.999999,1.);
    }`,fragmentShader:`
    varying vec2 sky;
    uniform float polar;
    uniform vec3 lunar;
    uniform sampler2D districtNoise;
    void main(){
      float y=sky.y;
      vec3 upper=vec3(.036,.093,.19);
      vec3 color=mix(vec3(.18,.349,.48),upper,smoothstep(.09,.99,y));
      vec2 dust=sky*vec2(18.,14.);
      float seed=texture2D(districtNoise,(floor(dust)+.5)/128.).r;
      vec2 star=fract(dust)-(.138+.724*fract(seed*vec2(45.91,14.18)+floor(dust.yx)*vec2(.291,.881)));
      float dots=(1.-smoothstep(.001,.068,length(star)))*step(.781,seed);
      color+=vec3(.88,.978,1.)*dots*(.3+.64*fract(seed*13.));
      float wave=.62+.082*sin(sky.x*4.6+.26)+.06*sin(sky.x*1.45+1.04);
      float h=y-wave;
      float bands=texture2D(districtNoise,vec2((sky.x-h*.28)*.38,.77)).r;
      float glow=smoothstep(-.071,.019,h)*(1.-smoothstep(.04,.41,h));
      color+=vec3(.043,.438,.283)*glow*(.31+.69*bands)*polar;
      vec2 p=sky-lunar.xy;
      float r=length(p);
      float a=max(.0014,fwidth(r));
      float disk=1.-smoothstep(lunar.z-a,lunar.z+a,r);
      float veil=texture2D(districtNoise,vec2(p.x*.5+p.y*.15,p.y*1.16)).r;
      color+=vec3(.41,.46,.35)*(.011/(.017+r*r));
      vec3 moon=vec3(1.,.97,.786)-.085*veil;
      gl_FragColor=vec4(mix(color,moon,disk),1.);
    }`});
  const mesh=new api.Mesh(geometry,shader);
  mesh.name="Night · northern sky";
  mesh.frustumCulled=false;mesh.renderOrder=11;
  return mesh;
}
