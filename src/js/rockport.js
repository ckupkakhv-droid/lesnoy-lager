// Stonehaven, the buyer's port. All static lights share one shader and
// the four hoists move together in three instanced draws. The same geometry
// and material are shared with the actual consignment on board BL-04.
import {rockport,liftPose} from "./sea-route.js";
import {deckPlan,receivingSurface} from "./stowage.js";
import {northernFir} from "./northern-fir.js";
import {litGlass} from "./districts.js";

const {x:X,z:Z,edge,landing,floor,roof}=rockport;
const dockBlue="#34605e",mint="#7b998b",black="#263b40",amber="#df9138",sun="#efb95e";
const red="#ad4a34",brick="#a75e3b",copper="#9a6636",brass="#ffda91",cream="#ead9ae";
const metal="#576f70",gravel="#797a6d",shade="#3f514f",stone="#676862";

function seaWall(b,rod) {
  // Breakwater, stone coping, long lines of daylight on the upper edge.
  const length=49;
  b.box(X,.03,edge+14.03,length,1.228,28,"#555f59");
  b.box(X,.606,edge+14.21,length+.14,.237,28.265,"#878478");
  b.box(X,.769,edge+14.62,length-.36,.113,28.06,"#9f906f");
  for(let i=0;i<32;i++) {
    const x=X-length/2+.777+i*1.53;
    b.box(x,.33,edge,1.498,.727,.316,i%3?"#63665a":"#555b53");
    b.box(x,.74,edge+.186,1.514,.173,.763,i%2?"#ab9e7f":"#b9a588");
    b.box(x,.838,edge+.78,1.068,.022,.11,"#efc173");
    if(i%2!==0) continue;
    // Black rubber pads face the sea. Leave a safe corridor for the bow.
    b.box(x,.274,edge-.224,.284,1.084,.247,black);
    b.box(x,.227,edge-.367,.193,1.092,.071,"#3d4742");
    b.box(x,.726,edge-.287,.311,.154,.354,"#bc8f5c");
  }
  for(const a of [-20,-14,-8,8,14,20]) {
    const x=X+a,z=edge+.29;
    rod(b,[x,.815,z],[x,1.11,z],.234,.163,black,8);
    rod(b,[x,1.09,z],[x,1.211,z],.233,.257,amber,8);
  }
  // Two shore tracks with a roller cradle below each load.
  for(const z of [edge+1.204,edge+9.121]) b.box(X+.69,.844,z,19.87,.047,.124,metal);
  for(const sign of [-1,1]) {
    for(let i=0;i<14;i++) b.box(X-6.02+i*1.016,.838,landing+sign*2.08,.657,.014,.078,brass);
  }
  for(let i=0;i<19;i++) b.box(X-5.028+i*.649,.826,landing,.169,.034,3.98,shade);
  for(let i=0;i<18;i++) {
    const x=X-20.15+2.35*i;
    b.box(x,.843,edge+10.06,1.31,.044,.117,cream);
    b.box(x,.844,edge+13.178,1.31,.041,.108,cream);
  }
}

function warehouse(b,glow,x,z,width,tone,roofTone) {
  const lo=.82,h=5.33,d=7.65,t=z-d/2;
  b.box(x,(lo+h)/2,z,width,h-lo,d,tone);
  b.box(x,lo+.21,z,width+.147,.44,d+.142,stone);
  b.box(x,h-.134,z,width+.175,.29,d+.181,cream);
  for(const s of [-1,1]) {
    const u=x+s*(width/2+.144),c=x+s*(width/2-.133);
    b.face([c,h,t],[c,h,z+d/2],[c,h+1.422,z],tone);
    b.face([u,h-.021,t-.20],[u,h-.021,z+d/2+.211],[u,h+1.55,z],tone);
    b.quad([u,h-.027,t-.275],[u,h+1.596,z],[x,h+1.596,z],[x,h-.027,t-.275],roofTone,s>0?.96:1.04);
    b.quad([u,h-.027,z+d/2+.275],[u,h+1.596,z],[x,h+1.596,z],[x,h-.027,z+d/2+.275],roofTone);
  }
  b.box(x,h+1.59,z,width+.46,.096,.239,mint);
  b.box(x,h-.039,t-.258,width+.34,.162,.148,dockBlue);
  for(let i=0;i<width;i++) {
    const u=x-width/2+.49+i;
    b.quad([u,h,t-.275],[u+.064,h,t-.275],[u+.064,h+1.617,z],[u,h+1.617,z],mint);
  }
  const bays=Math.floor(width/3.03);
  for(let i=0;i<bays;i++) {
    const u=x+(i+.5-bays/2)*3.05;
    const door=(i+bays)%3;
    b.box(u-1.418,3.16,t-.088,.208,4.37,.208,"#98462f");
    b.box(u,2.4,t-.08,2.51,3.16,.145,door?dockBlue:black);
    for(const sign of [-1,1]) {
      b.box(u+sign*.689,4.564,t-.065,1.316,.614,.239,black);
      glow.box(u+sign*.689,4.57,t-.21,1.147,.448,.053,"#8ab8ae");
      b.box(u+sign*.683,4.574,t-.248,.044,.53,.053,metal);
      if(door) b.box(u+sign*.578,2.396,t-.181,1.076,2.82,.096,door===1?"#50766a":"#895536");
    }
    b.box(u,3.939,t-.34,2.842,.14,.782,dockBlue);
    b.box(u,3.997,t-.7,2.893,.134,.076,cream);
    if(!door) for(let j=0;j<3;j++) b.box(u+.136*j,1.141+j*.65,t-.157,2.18-.48*j,.638,1.442,j===2?sun:copper);
  }
}

function warehouseDetail(b,rod,glow) {
  for(const side of [-1,1]) {
    const x=X+side*15.25,z=landing+.123;
    for(let i=0;i<3;i++) {
      const px=x+side*(.4+i*2.07),high=1.266+(.79+.44*side)*i;
      const paint=side===1?[red,"#526b72","#a36044"]:[dockBlue,"#3e6277","#876339"];
      b.box(px,.81+high*.5,z,1.92,high,4.94,paint[i]);
      b.box(px,.848+high,z,1.919,.108,4.93,shade);
      // Double doors, locking rods and an off-centre freight label.
      for(const sign of [-1,1]) {
        b.box(px+sign*.252,.81+high*.5,z-2.494,.047,high,.055,"#b8ab88");
        b.box(px+sign*.347,1.21,z-2.538,.234,.07,.049,metal);
        b.box(px+sign*.89,.81+high*.5,z-2.484,.086,high,.061,shade);
      }
      b.box(px+.561,.527+high,z-2.489,.341,.195,.046,cream);
      b.box(px,.81+high*.5,z-2.484,.024,high,.041,black);
    }
    // Raised fuel tanks and a ladder on the far apron.
    const back=side===1?edge+22.18:edge+9.11,off=X+side*20.78;
    rod(b,[off,.835,back],[off,7.435,back],1.412,1.412,metal,12);
    for(const y of [1.32,4.67,7.36]) rod(b,[off,y,back],[off,y+.216,back],1.509,1.509,cream,12);
    rod(b,[off,7.58,back],[off,8.35,back],1.54,.369,red,12);
    for(let n=0;n<12;n++) b.box(off,1.33+n*.556,back-1.454,.62,.045,.089,amber);
    for(const k of [-1,1]) b.box(off+k*.308,4.522,back-1.434,.048,6.595,.093,amber);
    for(let q=0;q<2;q++) {
      const px=X+side*(10.65+9.25*q),pz=edge+1.47;
      b.box(px,3.227,pz,.193,4.897,.199,metal);
      b.box(px,5.644,pz-.48,.224,.165,1.21,dockBlue);
      b.box(px,5.612,pz-.893,.622,.14,.495,black);
      glow.box(px,5.451,pz-.892,.493,.182,.349,brass);
    }
  }
}

function cantilever(b,rod,glow) {
  const gusset=(x,y,z,shade)=>b.box(x,y,z,.537,.266,.441,shade);
  // Deck clearances are measured from the highest tier, with no struts in
  // the swept volume of the load or the ship's navigation lights.
  for(const sign of [-1,1]) {
    const x=X+.71+sign*7.44;
    for(const z of [edge+1.204,edge+9.121]) {
      b.box(x,1.22,z,.79,.566,1.233,black);
      b.box(x,1.53,z,.847,.236,1.428,amber);
      for(const q of [-1,1]) b.box(x+q*.244,4.571,z,.164,6.27,.316,amber);
      for(let i=0;i<5;i++) {
        const y=1.93+i*1.14;
        b.box(x,y+.588,z,.082,1.214,.136,sun,i%2?.389:-.389);
        b.box(x,y,z,.619,.099,.383,copper);
      }
      gusset(x,7.343,z,copper);
      rod(b,[x,6.29,z],[x,7.73,z-1.48],.119,.126,amber,5);
      rod(b,[x,6.29,z],[x,7.73,z+1.41],.121,.124,amber,5);
    }
    b.box(x,roof+.87,36.64,.302,.288,17.3,sun);
    b.box(x,roof+.26,36.64,.45,.243,17.32,copper);
    b.box(x,roof+2.118,edge+2.919,.236,3.853,.334,amber);
    b.box(x,roof+4.032,edge+2.913,.365,.316,.48,red);
    for(const z of [28.58,32.96,41.78,44.82])
      rod(b,[x,roof+3.99,edge+2.91],[x,roof+.923,z],.063,.059,metal,5);
    glow.box(x,roof+4.305,edge+2.918,.167,.246,.197,"#ff9461");
    for(let i=0;i<12;i++)
      rod(b,[x,roof+.29,28.1+i*1.41],[x,roof+.83,29.52+i*1.41],.052,.067,amber,4);
  }
  for(const z of [28.71,35.87,42.59]) {
    b.box(X+.71,roof+.14,z,15.18,.245,.31,amber);
    b.box(X+.71,roof+.49,z,15.15,.079,.095,cream);
    for(let i=0;i<20;i++) b.box(X-6.33+i*.739,roof+.32,z,.043,.461,.061,sun);
    b.box(X+.71,roof+.664,z,15.13,.052,.09,cream);
    for(const s of [-1,1]) glow.box(X+s*6.133,roof+.044,z,.37,.089,.139,brass);
  }
  for(const dx of [-3.62,-.78,2.14,5.04]) for(const i of [-1,1])
    b.box(X+dx+i*.561,roof,36.2,.117,.137,14.771,metal);
  // Operator's cab overlooking the discharge zone.
  b.box(X-7.068,7.564,34.861,1.515,1.373,1.631,sun);
  b.box(X-7.081,8.242,34.852,1.731,.184,1.805,metal);
  for(const s of [-1,1]) {
    glow.box(X-7.088+s*.309,7.71,34.022,.543,.615,.115,"#65969b");
    glow.box(X-7.081+s*.755,7.71,34.68,.138,.615,1.045,"#65969b");
  }
  b.box(X-7.066,7.234,33.928,1.476,.13,.109,red);
}


// Firs and tide-worn rock frame the buildings. Shared vertices along each
// course keep the waterline unbroken, even when seen from behind on return.
function breakwater(b,rod,glow) {
  const rocks=[];
  function skerry(x,z,rx,rz,h,n,seed) {
    const start=b.ps.length/3;
    const crest=[x+.035*rx,h,z+.19*rz];
    const ring=(i,y,size)=>{
      const a=i/n*2*Math.PI;
      const r=size+.047*Math.sin(3*a+seed)+.035*Math.cos(8*a+.32*seed);
      return [x+Math.cos(a)*rx*r,y,z+Math.sin(a)*rz*r];
    };
    for(let i=0;i<n;i++) {
      const above=j=>h*(.718+.2*Math.cos(j/n*12.566+seed));
      const a=ring(i,-.319,1),p=ring(i+1,-.319,1);
      const c=ring(i,above(i),.86),d=ring(i+1,above(i+1),.86);
      const tint=["#777466","#595d58","#797b6f","#77796c"][(i+seed)%4];
      b.quad(a,p,d,c,tint);
      b.face(c,d,crest,i%3?"#596d4f":"#717849");
    }
    rocks.push([start,b.ps.length/3]);
  }
  const pine=(x,z,y,h,i)=>northernFir(b,x,z,h,i,y,true);
  for(const s of [-1,1]) {
    const x=X+s*24.52,z=edge+14.307;
    skerry(x,z,8.42,14.01,2.77,18,s+2);
    for(let j=0;j<22;j++) pine(x+Math.sin(4.39*j)*3.65,z+Math.cos(1.38*j)*8.421,1.76,3.713+1.896*Math.cos(2.28*j),j);
    for(let j=0;j<17;j++) {
      const u=-.821+j*.112;
      skerry(x+7.13*s*Math.cos(u*2.15),z+12.02*Math.sin(u*2.15),
        2.11+.674*Math.sin(7.54*j),2.425,1.8+.79*Math.sin(1.91*j),8,j);
    }
  }
  skerry(X,edge+28.362,28.951,9.3,4.412,29,4);
  for(let i=0;i<58;i++) pine(X-24+.873*i,edge+27.77+2.015*Math.sin(i*1.54),2.46,4.11+2.391*Math.cos(3.54*i),i);
  // A pair of navigation lights marks the outside of the wall.
  for(const side of [-1,1]) {
    const x=X+side*22.71,z=edge+.86;
    rod(b,[x,.73,z],[x,4.12,z],.251,.163,side<0?"#bf4932":dockBlue,8);
    rod(b,[x,4.09,z],[x,4.37,z],.36,.41,metal);
    glow.box(x,4.579,z,.49,.462,.457,"#ffd78d");
    rod(b,[x,4.84,z],[x,5.25,z],.433,.062,red,8);
  }
  return rocks;
}

// Share the yard aggregate map across both shores. A vertex mask leaves
// the firs and beacon posts untouched. One lookup, no new draw or light.
function stoneFinish(mesh,gravel,ranges) {
  const geo=mesh.geometry,mat=mesh.material;
  const position=geo.attributes.position;
  const mix=new Uint8Array(position.count);
  for(const [a,b] of ranges) mix.fill(1,a,b);
  geo.setAttribute("stonework",new position.constructor(mix,1));
  mat.customProgramCacheKey=()=>"stonehaven-tidal-rock";
  mat.onBeforeCompile=shader=>{
    shader.uniforms.gritTile=gravel.tile;
    shader.uniforms.gritReady=gravel.ready;
    shader.vertexShader="attribute float stonework; varying vec4 vCrag;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
        // Oblique projection keeps steep outcrops from stretching.
        vCrag=vec4((position.xz+position.y*vec2(.49,.78))*.22,position.y,stonework);
      `);
    shader.fragmentShader=`
      uniform sampler2D gritTile;
      uniform float gritReady;
      varying vec4 vCrag;
    `+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 grain=texture2D(gritTile,vCrag.xy).rgb;
      float speck=(dot(grain,vec3(.299,.587,.114))-.505)*gritReady;
      float seaweed=1.-smoothstep(.032,.719,vCrag.z+.64*speck);
      vec3 rock=diffuseColor.rgb*(1.+clamp(speck*1.76,-.52,.71));
      rock*=mix(vec3(1.),vec3(.37,.512,.483),seaweed);
      rock*=.77+.23*smoothstep(.6,2.42,vCrag.z-.46*speck);
      diffuseColor.rgb=mix(diffuseColor.rgb,rock,vCrag.w);
    `);
  };
  return mesh;
}

function hoistParts(Batch,rod,kind) {
  const b=new Batch();
  if(kind==="grip") {
    b.box(0,.134,0,2.568,.243,.761,amber);
    for(const s of [-1,1]) {
      b.box(s*1.159,.176,0,.187,.333,1.676,metal);
      b.box(s*.743,.239,0,.234,.272,.367,black);
      for(const end of [-1,1]) {
        b.box(s*1.153,.094,end*.797,.19,.207,.131,copper);
        b.box(s*1.15,.027,end*.798,.39,.066,.213,black);
      }
    }
    for(let i=0;i<5;i++) b.box(-.813+i*.403,.135,-.392,.103,.25,.036,black,.47);
  } else if(kind==="line") {
    for(const s of [-1,1]) for(const k of [-1,1])
      b.box(s*.741,.5,k*.113,.033,1,.031,black);
  } else {
    b.box(0,.004,0,1.962,.478,.549,dockBlue);
    b.box(0,.233,0,2.101,.125,.578,amber);
    for(const sign of [-1,1]) rod(b,[sign*.745,-.094,-.348],[sign*.745,-.094,.348],.202,.202,copper,8);
  }
  return b.mesh("Stonehaven · "+kind);
}

export function portArrival(view,Q) {
  const {Group,Batch,rod,Matrix,Instances}=Q;
  const group=new Group();
  group.name="Stonehaven · buyer's quay";
  view.root.add(group);
  const stack=view.ship.cargo.mesh;
  const frame=new Batch(),lit=new Batch(),horizon=new Batch(),bracing=new Batch();
  seaWall(frame,rod);
  warehouse(frame,lit,X-6.75,edge+18.326,19.7,brick,dockBlue);
  warehouse(frame,lit,X+11.01,edge+17.183,13.16,"#ad8061",red);
  warehouseDetail(frame,rod,lit);
  cantilever(bracing,rod,lit);
  const rocks=breakwater(horizon,rod,lit);
  const addStatic=(mesh,cell)=>{
    mesh.castShadow=false;
    group.add(mesh);
    view.tiles.track(mesh,cell);
  };
  const apron=frame.mesh("Stonehaven · bonded stores and quay");
  receivingSurface(apron.material,view.ship.cargo,view.gravel);
  addStatic(apron,6.14);
  addStatic(stoneFinish(horizon.mesh("Stonehaven · northern headland"),view.gravel,rocks),7.51);
  const gantry=bracing.mesh("Stonehaven · lattice gantry");
  const enamel=gantry.material;
  enamel.customProgramCacheKey=()=>"stonehaven-glow-v1";
  enamel.onBeforeCompile=shader=>{
    shader.uniforms.workLight=view.light;
    shader.vertexShader="varying float vPool;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
        vec2 dotLamp=vec2(abs(position.x-159.)-6.133,abs(position.z-35.84)-7.03);
        float beam=max(0.,1.-dot(dotLamp,dotLamp)*.05);
        float d=distance(position.xz,vec2(151.94,34.02));
        vPool=(.48*beam*beam+.29*max(0.,1.-.31*d)+.05)*smoothstep(4.5,7.6,position.y);
      `);
    shader.fragmentShader="uniform vec4 workLight; varying float vPool;\n"+shader.fragmentShader.replace(
      "#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(1.37,.871,.45)*vPool*workLight.z;
        #include <opaque_fragment>
      `);
  };
  addStatic(gantry,4.07);
  addStatic(litGlass(lit.mesh("Stonehaven · warm windows and cab lights"),view.light,()=>1.137),6.31);
  const instance=(g,mat,n,name)=>{
    const m=new Instances(g,mat,n);
    m.name=name;
    m.frustumCulled=false;
    m.castShadow=false;
    m.visible=false;
    group.add(m);
    return m;
  };
  const quantity=instance(stack.geometry,stack.material,deckPlan(10000).length,"BL-04 · slung and delivered timber");
  const parts=["grip","line","winch"].map(kind=>{
    const mesh=hoistParts(Batch,rod,kind);
    return instance(mesh.geometry,mesh.material,4,mesh.name);
  });
  const [grip,line,winch]=parts;
  const mat=new Matrix(),lift=Array.from({length:4},()=>({}));
  const home=deckPlan(200);
  const {footprint,height:altitude}=view.ship.cargo;
  let previousQty=-1,previousTransfer=-1,previousMove=-1;
  function paint(pose,order,last) {
    const close=pose.x>93 && pose.z>0 || pose.x>172;
    group.visible=close;
    // The entire hold remains on its original mesh until the lines are
    // tight. From there, transfer every slot in one instance buffer.
    const unloaded=pose.back && last?.qty;
    const qty=unloaded || (order?.state==="sailing"?order.qty:0);
    const u=unloaded?1:pose.transfer;
    const plan=deckPlan(qty);
    const engaged=!!(u>0 && plan.length);
    if(!close) return;
    if(engaged && !unloaded) stack.visible=false;
    const move=pose.back?0:Math.min(1,Math.max(0,(pose.arrival-.68)/.31));
    const count=qty===48?2:4;
    const update=qty!==previousQty || u!==previousTransfer || move!==previousMove;
    if(!update && !engaged) return;
    previousQty=qty;
    previousTransfer=u;
    previousMove=move;
    const height=plan.length?plan.at(-1).y-1.233+plan.at(-1).height:.81;
    const parked=!engaged;
    for(let i=0;i<4;i++) {
      const x=X+home[i].z;
      const p=update?liftPose(parked || i>=count?1:u,i,height,lift[i]):lift[i];
      if(engaged && i<count) {
        const k=i*4,slot=plan[0];
        footprint.value[k]=home[i].z;
        footprint.value[k+1]=p.z-Z;
        footprint.value[k+2]=slot.length*.5;
        footprint.value[k+3]=slot.width*.5+Math.abs(slot.x);
        altitude.value[i]=p.y;
      }
      if(!update) continue;
      if(parked && i<count) p.z=landing+(Z-landing)*move*move*(3-2*move);
      grip.setMatrixAt(i,mat.makeTranslation(x,p.hook,p.z));
      line.setMatrixAt(i,mat.makeScale(1,Math.max(.02,p.cable-.246),1).setPosition(x,p.hook+.271,p.z));
      winch.setMatrixAt(i,mat.makeTranslation(x,roof-.152,p.z));
    }
    if(!update) return;
    for(const part of parts) {
      part.visible=true;
      part.instanceMatrix.needsUpdate=true;
    }
    quantity.visible=engaged;
    quantity.count=engaged?plan.length:0;
    for(let i=0;i<quantity.count;i++) {
      const s=plan[i],p=lift[s.bay];
      // The moored hull is rotated +90° about Y.
      mat.makeRotationY(Math.PI/2);
      const m=mat.elements;
      m[2]=-s.width;m[5]=s.height;m[8]=s.length;
      mat.setPosition(X+s.z,p.y+(s.y-1.233),p.z-s.x);
      quantity.setMatrixAt(i,mat);
    }
    if(engaged) quantity.instanceMatrix.needsUpdate=true;
  }
  return {paint,quantity,group};
}
