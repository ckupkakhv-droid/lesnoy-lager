// The foreground is one patch of material, including soft cover shadows,
// forking animal paths, leaf litter and water. No refraction buffers or
// shadow maps. Keep the four seasons on one shader program.
import {hash} from "./field.js";
import {forestMesh,trunk,fallen} from "./riverside.js";
import {growHomestead,joinery} from "./homestead.js";
import {WharfTiles} from "../tide.js";

const colours=[
  {sky:"#b4d7ce",fog:"#a3c8b3",sun:"#fff2c4",fill:"#afccd5",bounce:"#d1be87",power:2.24,near:12,far:41,
    moss:"#91ab51",path:"#c6a066",pool:"#588e89",stone:"#6b7663",edge:"#829750",
    tuft:["#74984b","#a9b651","#519153","#94b855"],leaf:["#3b704a","#345c47","#6e9352"]},
  {sky:"#f9d1a0",fog:"#e9ba8a",sun:"#ffc36e",fill:"#c3cfd5",bounce:"#dcc69d",power:2.15,near:10,far:38,
    moss:"#9c9b57",path:"#bd905d",pool:"#4f8285",stone:"#7b776c",edge:"#b59146",
    tuft:["#767e39","#c29b51","#a2a04c","#ae7b3b"],leaf:["#698345","#49714d","#b79f54"]},
  {sky:"#ffba99",fog:"#b1929c",sun:"#ffb471",fill:"#adc4e2",bounce:"#a18ea5",power:2,near:12,far:48,
    moss:"#777851",path:"#af8a6e",pool:"#497285",stone:"#635e6d",edge:"#858246",
    tuft:["#6d752e","#b3944b","#b86840","#964949"],leaf:["#265552","#455255","#7a6442"]},
  {sky:"#a1cbe4",fog:"#afc8dd",sun:"#ffe5c6",fill:"#b2d8fa",bounce:"#dce4f6",power:1.75,near:10,far:49,
    moss:"#dae8f3",path:"#abc6d9",pool:"#6792ab",stone:"#62717d",edge:"#f3fbff",
    tuft:["#739dac","#b58e61","#718f85","#6c6464"],leaf:["#1f534d","#325c5c","#43877f"]}
];
const floorCode=`
  uniform sampler2D districtNoise, districtInk, districtLitter;
  uniform vec3 carpet, loam, channel, fieldClock, trailHero, trailBeast, trailLight;
  uniform vec3 paws[4];
  uniform vec3 trailDog;
  varying vec2 ridge;
  float wildNoise(vec2 p) {
    vec2 f=fract(p);
    return texture2D(districtNoise,(floor(p)+f*f*(3.-2.*f)+.5)/128.).r;
  }
  float footShadow(vec2 p,vec2 origin,vec2 shape) {
    vec2 q=(p-origin)*shape;
    q.x+=.22-.31*q.y;
    float w=max(0.,1.-dot(q,q));
    return w*w;
  }
  vec3 forestColour(vec2 p) {
    float t=fieldClock.x;
    float winter=fieldClock.z;
    float marsh=fieldClock.y;
    float sun=wildNoise(p*.21+.21);
    float broken=wildNoise(p*.82+sun*.98);
    float moss=wildNoise(p*2.7+broken);
    vec2 bits=texture2D(districtInk,p*.32+.093*broken).rg-.5;
    vec4 leaf=texture2D(districtLitter,p*.51+sun*.16);
    float litter=leaf.r-.5;
    float branches=abs(cos((p.y-3.89)*.455303))*2.35;
    branches=mix(0.,branches,smoothstep(-3.,3.,p.y));
    float path=min(abs(abs(p.x)-branches),abs(p.x)*1.37+.42);
    float trace=path+(.5-moss)*.24+(.5-broken)*.76+bits.x*.16;
    float broad=1.-smoothstep(.17,1.42,trace);
    float track=broad*.57+.25*(1.-smoothstep(.15,.55,trace));
    vec3 surface=mix(carpet,loam,track);
    float sunbeam=sin(p.x*1.72+p.y*.76+sun*2.7+broken*1.5+sin(t*.32)*.18);
    float luster=smoothstep(.15,.92,sunbeam)*smoothstep(.1,.8,broken+litter*.23);
    vec3 shade=mix(vec3(.58,.78,.85),vec3(1.11,1.03,.86),smoothstep(.19,.8,.58*sun+.42*broken));
    surface*=mix(shade,shade*.72+.28,winter);
    surface*=1.+bits.x*.92+bits.y*.52+litter*.26+(leaf.a-.58)*.1+(moss-.5)*.136;
    surface+=surface*vec3(.39,.275,.08)*luster*(1.-winter*.45);
    surface*=1.-leaf.b*(.09+.13*track)*(1.-winter*.79);
    surface=mix(surface,vec3(.63,.35,.08),leaf.g*.51*(1.-winter));
    // Damp margins and puddles are part of the ground, at the same depth.
    float river=abs(p.x-5.45-.83*sin(p.y*.59+sun))-(.54+marsh*1.52);
    float pool=.49*abs(p.x+3.99)+.64*abs(sin(.42*p.y+1.75))-.286-marsh*.14;
    float farPool=(abs(p.y+11.85+.82*sin(p.x*1.57+sun))-.69-marsh)*.61;
    float edge=min(min(river,pool),farPool)+(broken-.5)*.4+(moss-.5)*.15;
    edge+=.44*(1.-smoothstep(2.6,3.54,abs(p.x)))*smoothstep(-2.,.6,p.y);
    #ifdef NIGHT_WATCH
      edge=min(min(river,pool),abs(p.y+7.58)-2.83+(moss-.5)*.34+(broken-.5)*.23);
    #endif
    float hollow=1.-smoothstep(-13.,-8.,p.y);
    float logShade=footShadow(p,vec2(-2.11,-9.96),vec2(.52,1.61));
    float postShade=footShadow(p,vec2(1.91,-9.59),vec2(1.48,1.65));
    float bracken=1.-smoothstep(-.156,.22,broken-.44+(abs(p.x)-4.)*.044);
    float fleck=smoothstep(.04,.44,leaf.g+max(0.,moss-.63));
    surface*=1.-.33*bracken*(1.-track*.74);
    surface+=fleck*vec3(.096,.057,.024)*(1.-winter);
    float pools=1.-smoothstep(.0,.13,max(0.,1.-abs(p.x)*.225));
    surface*=1.-.21*max(hollow,pools)*(.65+.35*sun);
    surface*=1.-.53*max(logShade,postShade);
    surface*=1.-.19*(1.-smoothstep(.0,.3,edge));
    if(edge<.34) {
      vec2 lampMark=p-vec2(-3.82,1.92);
      vec2 warmRock=p-vec2(4.27,12.76);
      vec2 lastLight=p-vec2(-4.86,16.30);
      float nearLight=min(dot(lampMark,lampMark),min(dot(warmRock,warmRock),dot(lastLight,lastLight)));
      surface+=vec3(.161,.074,.009)*(1.-smoothstep(.026,2.46,nearLight));
    }
    if(edge<.07) {
      float glint=wildNoise(vec2(p.x*3.13,p.y*20.-t*1.23)+broken*2.2);
      float ripples=sin(p.y*18.-t*1.5+sun*4.3+glint*3.4);
      float tree=wildNoise(vec2(p.x*1.86+glint*.25,p.y*.19));
      float canopy=smoothstep(.31,1.06,tree+glint*.18+.13*(broken-.5));
      vec3 reflectedSky=mix(vec3(.31,.49,.58),vec3(.48,.64,.72),winter);
      vec3 reflection=mix(channel*.53,reflectedSky,canopy*.81);
      reflection+=smoothstep(.82,.99,ripples)*smoothstep(.41,.9,glint)*vec3(.77,.7,.42);
      reflection+=.29*vec3(1.,.84,.46)*smoothstep(.63,.97,sun)*luster;
      // Project the eye through the horizontal water surface to the
      // mirrored row of lanterns. No second camera or render target.
      vec3 viewDistance=cameraPosition-vec3(p.x,.0,p.y);
      vec3 eye=normalize(viewDistance);
      vec2 ray=eye.xz/max(.06,eye.y);
      vec2 image=p-1.397*ray+vec2((glint-.5)*.22,ripples*.339);
      vec2 lit=vec2(-3.82,1.92);
      if(p.y>9.) lit=p.x>0.?vec2(4.27,12.76):vec2(-4.86,16.30);
      #ifdef NIGHT_WATCH
        if(p.y< -4.) {
          lit=image.y< -7.58?vec2(trailLight.y,-10.65):vec2(trailLight.z,-4.51);
          lit.x+=image.x<lit.x?-.67:.67;
        }
      #else
        if(p.y< -4.) lit=vec2(2.49,-9.6);
      #endif
      vec2 rayDir=normalize(viewDistance.xz+vec2(.001));
      vec2 rayNormal=vec2(rayDir.y,-rayDir.x);
      vec2 delta=image-lit;
      vec2 footprint=vec2(dot(delta,rayDir)*.68,dot(delta,rayNormal)*3.85);
      float core=1.-smoothstep(.035,1.52,dot(footprint,footprint));
      float spec=(.58+.42*ripples)*core*(p.y< -4.?trailLight.x:1.);
      float fence=smoothstep(.012,.15,-edge);
      vec2 pole=(image-lit)*vec2(4.31,1.06);
      float shaft=1.-smoothstep(.02,.64,dot(pole,pole));
      // Looking down shows the channel bed. Looking along it shows the sky.
      float grazed=1.-smoothstep(.33,.94,eye.y);
      reflection=mix(channel*(.87+broken*.44)+surface*.086,reflection,.57+.43*grazed);
      reflection=reflection*(1.-.29*shaft)+spec*vec3(1.58,.82,.19);
      #ifdef NIGHT_WATCH
        float silver=pow(max(.0,ripples),4.)*smoothstep(.38,.87,glint);
        float lane=1.-smoothstep(.21,5.36,abs(p.x+2.86+1.3*(tree-.5)));
        vec3 moon=vec3(.08,.22,.39)*silver*(.46+.88*lane);
        reflection=mix(reflection*vec3(.35,.61,1.16),vec3(.036,.171,.289),.15);
        reflection+=moon+spec*vec3(2.41,.96,.09);
      #endif
      float edgeFoam=(1.-smoothstep(.0,.068,abs(edge+.02)))*smoothstep(.35,.89,glint);
      surface=mix(surface,reflection,1.-smoothstep(-.02,.058,edge));
      surface+=vec3(.29,.32,.29)*edgeFoam;
      surface*=1.-.099*fence;
    }
    float trees=1.-smoothstep(3.55,7.9,abs(p.x)+sun*1.42);
    float shadows=max(footShadow(p,trailHero.xz,vec2(.95,1.56)),footShadow(p,trailBeast.xz,vec2(.98,1.82)/trailBeast.y));
    if(abs(p.y-trailDog.z)<1.05 && abs(p.x-trailDog.x)<1.05) {
      vec2 delta=p-trailDog.xz;
      float c=cos(trailDog.y),s=sin(trailDog.y);
      vec2 local=vec2(delta.x*c-delta.y*s,delta.x*s+delta.y*c);
      vec2 under=local*vec2(2.27,1.19);
      float shade=max(0.,1.-dot(under,under));
      vec2 nearFoot=(abs(local+vec2(0.,.014))-vec2(.091,.244))*vec2(7.18,5.87);
      shadows=max(shadows,.79*shade*shade+.36*max(0.,1.-dot(nearFoot,nearFoot)));
    }
    #ifdef NIGHT_WATCH
    float log=0.;
    #else
    float log=footShadow(vec2(abs(p.x),p.y),vec2(3.02,-2.69),vec2(.56,1.2));
    log=max(log,footShadow(p,vec2(0.,-1.68),vec2(.49,1.56)));
    #endif
    surface*=mix(.53,1.,trees)*(1.-.55*max(log,shadows));
    if(abs(p.y-trailBeast.z)<1.9 && abs(p.x-trailBeast.x)<1.9) {
      // Tight ground contact follows the four moving feet without casting
      // four shadows or adding any new geometry to the clearing.
      float sole=0.;
      for(int i=0;i<4;i++) {
        vec2 delta=p-paws[i].xz;
        float contact=max(0.,1.-dot(delta,delta)*paws[i].y);
        sole=max(sole,contact*contact);
      }
      surface*=1.-sole*.79;
    }
    return max(vec3(.004),surface);
  }
`;

function carpet(scenery,stage,api,biome,palette,night) {
  const b=new api.Batch();
  b.quad([-40,0,-58],[-40,0,42],[40,0,42],[40,0,-58],"#ffffff");
  const plane=b.mesh("wilds · tracks and creek");
  const uniforms={
    carpet:{value:new api.Color(palette.moss)},loam:{value:new api.Color(palette.path)},
    channel:{value:new api.Color(palette.pool)},fieldClock:{value:new api.Vec(0,Number(biome===1),Number(biome===3))},
    trailDog:{value:new api.Vec(0,0,-99)},
    trailLight:{value:new api.Vec(0,0,0)},
    trailHero:{value:new api.Vec()},trailBeast:{value:new api.Vec(0,1,-7.65)},
    paws:{value:Array.from({length:4},()=>new api.Vec(0,100,-99))}
  };
  if(night) plane.material.defines={...plane.material.defines,NIGHT_WATCH:1};
  plane.material.customProgramCacheKey=()=>night?"night-river":"trail-bank-2";
  plane.material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,stage.campGround238.districts,uniforms);
    shader.vertexShader=shader.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 ridge;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\nridge=position.xz;");
    shader.fragmentShader=shader.fragmentShader.replace("#include <common>","#include <common>\n"+floorCode)
      .replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb=forestColour(ridge);");
  };
  scenery.add(plane);
  return (run,h,paws)=>{
    uniforms.paws.value=paws;
    if(night) uniforms.trailLight.value.set(1,(run.def.start-1)*1.84,(run.def.exit-7)*1.84);
    else uniforms.trailLight.value.set(run.hut?.feeder?0:1,0,0);
    uniforms.fieldClock.value.x=run.calm?0:run.elapsed;
    uniforms.trailHero.value.set(run.hero.x,0,run.hero.z);
    const seek=night && (run.phase==="listen" || run.phase==="advance");
    if(night && !seek) uniforms.trailHero.value.z=-99;
    uniforms.trailBeast.value.set(run.target.x,.51+.47*h,run.def.search||seek?-99:run.target.z);
    const dog=run.dog;
    if(dog?.show) uniforms.trailDog.value.set(dog.x,dog.rot,dog.z);
    else uniforms.trailDog.value.z=-99;
  };
}
const turn=Math.PI*2;
function stone(b,x,z,w,h,d,rock,cap,snow,sides=7) {
  const seed=x+z*13;
  let rings=[];
  for(let j=0;j<=2;j++) {
    const row=[];
    for(let i=0;i<sides;i++) {
      const t=turn*i/sides+seed+.16*j;
      const scale=(j===0?1:j===1?.83:.44)*(.81+.3*hash(seed,i));
      row.push([x+w*(scale*Math.cos(t)+j*.086),h*(j===0?-.08:(j===1?.54:1)+.26*(hash(i,j+seed)-.5)),z+d*scale*Math.sin(t)]);
    }
    rings.push(row);
  }
  for(let i=0;i<sides;i++) {
    const k=(i+1)%sides;
    const c=.78+.32*hash(i-.7,seed);
    b.quad(rings[0][i],rings[1][i],rings[1][k],rings[0][k],rock,c*.83);
    b.quad(rings[1][i],rings[2][i],rings[2][k],rings[1][k],snow?cap:rock,c);
    b.face(rings[2][i],[x+.11*w,h*1.11,z],rings[2][k],cap,c*1.09);
  }
}

function birch(b,x,z,scale,phase,api,winter) {
  const d=.16*scale;
  const h=5.1*scale;
  const lean=(hash(phase,1)-.5)*1.2;
  const point=y=>[x+lean*(y*y),y*h,z+.24*y];
  api.rod(b,point(0),point(.58),d,d*.64,"#e4d7b6",7);
  api.rod(b,point(.58),point(1),d*.64,.034,"#f1deb7",6);
  for(let i=0;i<17;i++) {
    const [u,y,v]=point((i+hash(i,phase))*.048);
    const start=(i%2?.1:2.34)+i*4.7;
    const rad=d*(1-.66*y/h)+.008;
    const mark=(a,h)=>[u+Math.cos(a)*rad,y+h,v+Math.sin(a)*rad];
    b.face(mark(start,0),mark(start+1.65,.018),mark(start+.61,.031+hash(phase,i)*.084),"#584b3d");
  }
  for(let i=0;i<4;i++) {
    const frac=.37+i*.15,source=point(frac),t=phase+i*2.4;
    const end=[source[0]+Math.cos(t)*scale,source[1]+h*.25,source[2]+Math.sin(t)*scale];
    api.rod(b,source,end,.073,.02,"#7a644e",5);
    if(!winter) stoneCrown(b,end[0],end[1],end[2],.91*scale,.69*scale,phase+i,i%2?"#adc659":"#719941");
  }
}
function stoneCrown(b,x,y,z,w,h,ang,c) {
  const points=[];
  for(let i=0;i<7;i++) {
    const a=ang+i*turn/7,v=.8+.24*hash(ang,i);
    points.push([x+w*Math.cos(a)*v,y+h*(v-.85),z+w*Math.sin(a)*v]);
  }
  for(let i=0;i<7;i++) {
    const next=points[(i+1)%7],shade=.83+hash(i,ang)*.29;
    b.face(points[i],[x+.1,y+h,z],next,c,shade);
    b.face(points[i],next,[x,y-h*.78,z],c,shade*.79);
  }
}

function pine(b,x,z,size,angle,api,p,winter,far=false) {
  const height=size*5.25;
  trunk(b,x,z,.144*size,.48*height,angle,far);
  for(let j=0;j<4;j++) {
    const y=height*(.18+.16*j),r=height*(.225-j*.04),h=height*(.43-j*.017);
    let col=p.leaf[(j+1)%3];
    for(let i=0;i<8;i++) {
      const a=i*turn/8+angle;
      const rim=t=>[x+Math.cos(t)*r,y+h*.085*Math.sin(5*t),z+Math.sin(t)*r];
      const tip=[x+.09,y+h,z+.062];
      const first=rim(a),second=rim(a+turn/8);
      b.face(first,tip,second,col,.83+.17*Math.sin(a));
      if(winter && (!far||j%2)) {
        const cover=q=>[q[0]*.91+tip[0]*.09,q[1]*.91+tip[1]*.09+h*.052,q[2]*.91+tip[2]*.09];
        b.face(cover(first),[tip[0],tip[1]+h*.052,tip[2]],cover(second),"#c9e6ef",.9+Math.sin(a)*.09);
      }
    }
  }
}

function fir(b,x,z,size,seed,api,p,snow) {
  const H=4.8*size;
  api.rod(b,[x,0,z],[x+.038,H,z],size*.15,.051,"#634934",6);
  for(let j=0;j<6;j++) {
    const w=1.6*size*(1-j*.139);
    for(let i=0;i<6;i++) {
      const t=turn*i/6+1.31*j+seed;
      const len=w*(.78+.38*hash(seed*9+j,i));
      const y=H*(.29+j*.127)+.21*hash(i+seed,j);
      const point=(k,r,d)=>[x+len*(k*Math.cos(t)-r*Math.sin(t)),y+len*d,z+len*(k*Math.sin(t)+r*Math.cos(t))];
      const origin=point(.03,0,.12),tip=point(1,0,-.17),left=point(.49,-.33,-.21),right=point(.49,.33,-.21),top=point(.56,0,.056);
      const colour=p.leaf[(j+1)%3],light=.93+.18*Math.cos(t)-.14*hash(i+7,j+11);
      b.face(origin,left,top,colour,light);b.face(left,tip,top,colour,light*.86);
      b.face(origin,top,right,colour,light*1.18);b.face(right,top,tip,colour,light*1.12);
      if(snow) {
        const centre=point(.52,0,.132);
        b.face(origin,point(.56,-.24,-.064),centre,"#d4e5ef",light);
        b.face(origin,centre,point(.56,.24,-.064),"#e2eef7",light);
        b.face(centre,point(.53,-.23,-.063),point(.91,0,-.056),"#c9e6ef",light);
        b.face(centre,point(.93,0,-.061),point(.53,.23,-.06),"#d8edf8",light);
      }
      for(const s of [-1,1]) {
        const k=.48+hash(i*s,j)*.19;
        b.face(point(k,.14*s,-.067),point(k+.29,.48*s,-.22),point(k+.2,.087*s,-.12),colour,light*1.21);
      }
    }
  }
}
function fern(b,x,z,size,seed,p,snow) {
  for(let i=0;i<6;i++) {
    const a=seed+2.385*i;
    const width=size*(.81+.38*hash(i,seed)),h=width*(.68+hash(seed,i)*.47);
    const q=(k,v,t)=>[x+width*(k*Math.cos(a)-v*Math.sin(a)),h*t,z+width*(k*Math.sin(a)+v*Math.cos(a))];
    const c=p.tuft[i%4],peak=q(.58,0,.84),tip=q(1.01,0,.54),base=[x,0,z];
    const side=s=>q(.497,s*.136,.5);
    for(const s of [-1,1]) {
      const edge=side(s);
      b.face(base,edge,peak,c,.72);
      b.face(peak,tip,edge,snow?"#c5dbe2":c,1.11);
      for(let j=0;j<2;j++) {
        const k=.38+j*.25;
        b.face(q(k,s*.051,.57),q(k+.36,s*(.42-j*.11),.46-j*.03),q(k+.16,0,.77),c,.94+j*.22);
      }
    }
  }
}
function deadfall(b,x,z,len,rad,ang,api,winter) {
  fallen(b,x,z,len,rad,ang,winter,api);
}

function plants(b,x,z,size,seed,p,bulrush) {
  for(let i=0;i<(bulrush?11:7);i++) {
    const a=seed+i*2.39;
    const h=size*(.35+.66*hash(seed,i)),w=h*(bulrush?.054:.13);
    const cos=Math.cos(a),sin=Math.sin(a);
    const px=x+cos*.18,pz=z+sin*.18;
    const tip=[px+cos*h*.6,h,pz+sin*h*.6];
    const centre=[px+cos*h*.28,h*.69,pz+sin*h*.28];
    const left=[px-sin*w,0,pz+cos*w],right=[px+sin*w,0,pz-cos*w];
    const tint=p.tuft[i%4];
    b.face(left,right,centre,tint,.75);
    b.face(left,centre,tip,tint,1.16);
    b.face(right,tip,centre,tint,1.06);
  }
  if(bulrush) {
    b.quad([x-.019,0,z],[x+.019,0,z],[x+.08,size*1.22,z],[x+.048,size*1.22,z],"#98873d");
    b.quad([x+.01,size*1.05,z],[x+.113,size*1.05,z],[x+.11,size*1.37,z],[x+.031,size*1.4,z],"#874223");
  } else if(seed%4<1) {
    const h=size*.79;
    for(let i=0;i<5;i++) {
      const ang=i*turn/5,a=x+Math.sin(ang)*.085,c=z+Math.cos(ang)*.085;
      b.face([x,h-.02,z],[a-.032,h+.023,c-.04],[a+.03,h+.016,c+.041],seed%2?"#fff1c1":"#ed8043");
    }
    b.face([x-.036,h,z],[x,h+.051,z-.041],[x+.033,h+.029,z+.033],"#ecad36");
  }
}


function lodge(b,x,z,api,winter) {
  const box=(dx,y,dz,w,h,d,c,roll=0)=>b.box(x+dx,y,z+dz,w,h,d,c,roll);
  for(let i=0;i<10;i++) box(0,.15+i*.286,0,4.42,.28,3.54,i%2?"#a25e31":"#77472c");
  for(const s of [-1,1]) {
    for(let i=0;i<10;i++)
      box(s*2.08,.14+i*.286,0,.32,.271,3.76,"#bc8550");
    box(s*1.17,3.45,0,2.95,.24,4.43,"#574437",s*-.54);
    box(s*1.15,3.55,0,2.95,.15,4.55,winter?"#f4fcff":"#82593c",s*-.54);
    box(s*1.23,1.52,1.81,1.17,1.1,.12,"#4f3328");
    box(s*1.23,1.54,1.894,.93,.87,.07,"#ffcf61");
    box(s*1.23,1.54,1.94,.07,.87,.06,"#6b482d");
    box(s*1.23,1.54,1.94,.93,.07,.06,"#6b482d");
  }
  for(const dz of [1.71,-1.71]) b.face([x-2.33,2.8,z+dz],[x+2.33,2.8,z+dz],[x,4.17,z+dz],"#654732");
  box(-1.35,3.81,-.31,.57,1.51,.59,"#815244");
  box(-1.35,4.56,-.31,.74,.15,.71,"#443e3e");
  box(0,1.16,1.81,.94,2,.12,"#623f2d");
  box(.29,1.07,1.89,.14,.12,.08,"#eab152");
  box(0,.11,2,1.57,.19,.67,"#5c4c3a");
  for(let i=0;i<8;i++) {
    box(2.7+i*.89,.64,1,.17,1.32,.19,"#80563d",i===3?.38:0);
    if(i!==3) for(let j=0;j<2;j++) box(3.12+i*.89,.48+.49*j,1.09,.92,.17,.12,"#9f7646");
  }
}
function lamp(b,x,z,api,side=1) {
  const metal="#403e36",light="#ffd773";
  b.box(x,.97,z,.155,1.91,.145,"#745336");
  b.box(x+.32*side,1.87,z,.95,.135,.17,"#9c7242");
  b.box(x+.26*side,1.67,z,.57,.099,.085,"#493c32",.6*side);
  const a=x+.59*side;
  b.box(a,1.67,z,.04,.32,.036,metal);
  b.box(a,1.4,z,.24,.31,.25,light);
  for(const dx of [-.117,.117]) b.box(a+dx,1.4,z+.115,.026,.32,.029,metal);
  for(const y of [1.21,1.59]) b.box(a,y,z,.32,.063,.32,metal);
  api.cone(b,a,z,1.61,.12,.23,metal,.1,6);
}
function scatter(api,p,zone,low,root,hut,stage,night) {
  const snow=zone===3;
  const wind=zone===2,marsh=zone===1;
  const dry=marsh?"#ba9252":snow?"#f5f8ee":wind?"#998980":"#8e955a";
  const horizon=new api.Batch();
  for(let i=0;i<23;i++) {
    const x=(i-11)*3.85,z=-24-hash(i,4)*10;
    const h=night?1.26+hash(i,6)*3.17:(wind?11:7)+hash(i,6)*12;
    stone(horizon,x,z,5+hash(i,18)*4,h,4.46,p.stone,snow||wind?"#e2eef2":"#a8ac90",snow||wind,6);
  }
  for(let i=0;i<46;i++) {
    const x=(hash(i,51)-.5)*43,z=-14.3-hash(i,8)*14;
    if(snow && Math.abs(x+2)<3 && z>-19 || Math.abs(x)<6 && z>-19) continue;
    pine(horizon,x,z,night?.4+hash(i,47)*.46:.94+hash(i,47)*1.29,i,api,p,snow,true);
  }
  if(snow) {
    lodge(horizon,-2.14,-16.3,api,true);
    joinery(horizon,-2.14,-16.3,api);
  }
  // A line of near, feathered branches and undergrowth is visible from
  // animal height. Keep the centre clear so antlers always read in silhouette.
  for(let i=0;i<10;i++) {
    const side=i%2===0?1:-1;
    const x=side*(1.16+hash(28,i)*6.54);
    const z=-14.28-hash(111,i)*3.47;
    if(snow && x<1 && x>-5.7) continue;
    if(i===2 || i===3) {
      if(!wind) birch(horizon,x,z,night?.54:1.26,i*49,api,snow);
      continue;
    }
    const size=night?.36+hash(i,28)*.38:.64+hash(i,28)*1.17;
    fir(horizon,x,z,size,i,api,p,snow);
  }
  for(let i=0;i<45;i++) {
    const x=hash(81,i)*18-9,z=-12.94-hash(23,i)*2.34;
    if(snow && x<1 && x>-6) continue;
    if(i%3===0) stone(horizon,x,z,.68,.51+hash(18,i)*.41,.63,p.stone,dry,snow);
    else if(i%3===1) plants(horizon,x,z,.43+hash(i,2)*.49,i,p,marsh);
    else stoneCrown(horizon,x,.31,z,.81,.62,hash(i,3),snow?"#bbcfd4":p.leaf[i%3]);
  }
  if(wind) {
    for(let j=0;j<2;j++) {
      const x=night?-6.68+13.36*j:-5.66+10.06*j;
      stone(horizon,x,-13.7,2.66,6.17,2.41,p.stone,"#8d8278",false,8);
      stone(horizon,x+.64,-12.1,1.96,2.85,1.4,p.stone,"#968577",false,7);
      for(let chip=0;chip<8;chip++) {
        const a=x+(j?-1:1)*(1.61+hash(chip,j)*1.3);
        stone(horizon,a,-12.9+hash(j+chip,5)*1.85,.54,.31+hash(j+chip,27)*.62,.73,p.stone,"#9d9685",false,6);
      }
    }
    if(!night) {
      const ledge=new api.Batch();
      stone(ledge,-.36,-13.66,7.16,2.37,2.41,p.stone,"#ac9178",false,8);
      const roof=ledge.mesh("wilds · sandstone arch");
      roof.position.y=4.86;root.add(roof);
    }
  }
  root.add(forestMesh(horizon,"wilds · distant hills",api,stage));
  const stands=[];
  // Slice on the path axis. Objects behind the camera are culled by Three.
  for(let slab=0;slab<6;slab++) {
    const b=new api.Batch();
    const z0=-14+slab*7.5;
    for(const s of [-1,1]) {
      for(let i=0;i<6;i++) {
        const n=slab*165+i*4+s;
        const x=s*(7.75+hash(n,13)*10.98);
        const z=z0+hash(n,11)*7.5;
        if(wind) stone(b,x,z,2.36+hash(n,6)*2,4.45+hash(n,31)*7,3.65,p.stone,dry,false,6);
        if(!wind || i%3===0) pine(b,x,z,.75+hash(n,21)*1.18,n,api,p,snow,true);
      }
      for(let i=0;i<(marsh && s>0?1:3);i++) {
        const n=slab*55+i*3+s;
        // Keep trunks and the lowest part of each crown outside the
        // banks used for the walk, even looking down a phone screen.
        const x=s*(6.08+hash(n,71)*2.32);
        const z=z0+i*2.41+hash(n,11)*2.31;
        const size=.96+.7*hash(n,51);
        if(!wind && (i===1 || marsh && i===2)) birch(b,x,z,size,n,api,snow);
        else if(i===2 && !wind && !snow && !marsh) stands.push({x,z,s:size,rot:hash(n,21)*turn});
        else pine(b,x,z,size,n,api,p,snow);
        if(i===0) stone(b,x,z,.92,wind?1.31:.68,.91,p.stone,dry,snow);
      }
      for(let i=0;i<(low?14:24);i++) {
        const seed=i*7+s+slab*212;
        const z=z0+hash(seed,56)*7.35;
        const x=s*((marsh && s>0?4.72:3.91)+hash(seed,8)*3.23);
        const rush=marsh && s>0;
        const height=(rush?.75:.18)+hash(seed,5)*(rush?.74:snow?.26:.48);
        plants(b,x,z,height,seed,p,rush);
      }
      for(let i=0;i<12;i++) {
        const n=i*67+s+slab*1745;
        const z=z0+hash(n,872)*7.43,x=s*(.38+hash(n,231)*5.35),size=.04+.142*hash(n,8);
        if(night && Math.abs(x)<3.45 && z< -1) continue;
        if(z<-5.65 && z>-9.15 && Math.abs(x)<1.52) continue;
        if(i%4===0) plants(b,x,z,.2+size,n,p,false);
        else stone(b,x,z,size*1.4,size*.73,size,p.stone,dry,snow,4);
      }
    }
    if(slab<2 && night) {
      // Frame the ferry on both banks with rushes
      // and flood-rounded stones. Keep the three landing slots clear.
      for(const s of [-1,1]) for(let j=0;j<11;j++) {
        const x=s*(3.38+hash(j+slab,52)*3.96);
        const z=(slab?-4.68:-10.55)+hash(j,19+s)-.38;
        const rr=.106+hash(j,9)*.36;
        if(j%3===1) plants(b,x,z,rr*1.57,j,p,true);
        else stone(b,x,z,rr*1.33,.11+rr*.52,rr,p.stone,dry,snow,6);
      }
    } else if(slab===0) {
      // Unobstructed close-up background, with reeds and a gap in the ridge.
      for(let i=0;i<11;i++) {
        const x=(hash(39,i)-.5)*8.6;
        plants(b,x,-10.65-hash(38,i)*1.8,.29+hash(64,i)*.61,i,p,marsh);
      }
      if(zone!==3) deadfall(b,-2.14,-10.03,3,.235,.12,api,snow);
      if(zone===1) for(let i=0;i<8;i++)
        b.box(3.5+i*.44,.29+Math.sin(i*.48)*.06,-10.03,.41,.13,1.45,"#926442",.04*Math.cos(i));
      if(zone===0) birch(b,3.11,-11.83,1.46,26,api,false);
      for(let j=0;j<20;j++) {
        const s=j%2?1:-1,x=s*(.76+hash(32,j)*2.36),z=-9.4+hash(53,j)*3.97;
        if(Math.abs(x)<1.9 && z<-6.05) continue;
        fern(b,x,z,.22+hash(73,j)*.4,j+.13,p,snow);
      }
      for(let j=0;j<12;j++) {
        const x=(hash(66,j)-.5)*4.56,z=-9.46-hash(j,44)*.48;
        plants(b,x,z,.123+hash(5,j)*.24,j*4,p,false);
      }
      if(!hut?.feeder) lamp(b,1.9,-9.6,api);
      growHomestead(b,api,zone,hut);
    } else if(slab===1) {
      stone(b,-3.22,-2.74,1.18,.74,.65,p.stone,dry,snow);
      deadfall(b,0,-1.77,2.45,.29,.05,api,snow);
      for(let j=0;j<9;j++)
        plants(b,3.15+1.54*(hash(3,j)-.5),-2.66+hash(2,j)*.3,.55+.54*hash(9,j),j,p,marsh);
    } else if(slab===2) {
      lamp(b,-4.41,1.92,api);
      deadfall(b,5.13,5.19,2.28,.27,1.75,api,snow);
    } else if(slab===3) {
      deadfall(b,-5.47,10.48,2.53,.24,.91,api,snow);
      lamp(b,4.86,12.76,api,-1);
    } else if(slab===4) {
      lamp(b,-5.45,16.3,api);
    }
    for(let i=0;i<(low?7:13);i++) {
      const x=(i%2===0?-1:1)*(3.02+hash(i,19+slab)*1.88);
      const z=z0+hash(i,11+slab)*7.5;
      fern(b,x,z,.28+.21*hash(slab,i),i+.13,p,snow);
    }
    root.add(forestMesh(b,"wilds · verge "+slab,api,stage));
  }
  if(stands.length) {
    const native=api.stand(stands,"wilds · old pines","pine");
    native.userData.borrowed=true;
    root.add(native);
  }
}
function air(api,zone) {
  const geometry=new api.Geometry(),points=[];
  const snow=zone===3;
  for(let i=0;i<(snow?242:103);i++) points.push(hash(i,18)-.5,hash(i,23),hash(i,41)-.5);
  geometry.setAttribute("position",new api.Attribute(points,3));
  const clock={value:new api.Vec()};
  const material=new api.Shader({
    depthWrite:false,transparent:true,
    uniforms:{progress:clock,drift:{value:snow?1:0}},
    vertexShader:`
      uniform vec3 progress;
      uniform float drift;
      varying float glow;
      void main(){
        float t=progress.x;
        vec3 p=position*vec3(15.,4.7,22.);
        p.z+=progress.y-4.;
        p.x+=sin(p.y*11.+t)*.28+sin(p.z*2.+t*.42)*.12;
        p.y=fract((p.y+.096*sin(p.x*7.+t*.86)-drift*t*(.41+position.y*.25))/4.7)*4.7;
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((8.+12.*position.y)*progress.z/max(1.,-v.z),1.,5.);
        glow=(.52+.22*sin(t*3.1+position.z*260.))*(1.-smoothstep(8.,19.,-v.z));
      }`,
    fragmentShader:`
      uniform float drift;
      varying float glow;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float a=1.-smoothstep(.025,.25,dot(q,q));
        gl_FragColor=vec4(mix(vec3(1.,.89,.48),vec3(.86,.95,1.),drift),a*glow);
      }`
  });
  const flakes=new api.Points(geometry,material);
  flakes.frustumCulled=false;flakes.name="wilds · wind";
  return {flakes,clock};
}
// Reuse the port's visibility bins. The pine tree mesh is shared with the
// valley, so keep its geometry intact and only change this stand's slots.
function pathView(root,api) {
  const tiles=new WharfTiles(),frustum=new api.Frustum(),matrix=new api.Matrix();
  let grove=null;
  for(const node of root.children) {
    if(node.userData.borrowed) {
      const g=node.geometry;
      if(!g.boundingBox) g.computeBoundingBox();
      const bounds=[];
      for(let i=0;i<node.count;i++) {
        node.getMatrixAt(i,matrix);
        bounds.push(g.boundingBox.clone().applyMatrix4(matrix).expandByScalar(.35));
      }
      grove={node,bounds,source:node.instanceMatrix.array.slice(),mask:-1};
    } else if(node.isMesh && node.geometry.attributes.position.count>90) tiles.track(node);
  }
  function before(camera) {
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    tiles.before(frustum);
    if(!grove) return;
    const {node,source,bounds}=grove;
    let mask=0;
    for(let i=0;i<bounds.length;i++) if(frustum.intersectsBox(bounds[i])) mask|=1<<i;
    if(grove.mask===mask) return;
    grove.mask=mask;
    const destination=node.instanceMatrix.array;
    node.count=0;
    for(let i=0;i<bounds.length;i++) if(mask & (1<<i)) {
      for(let j=0;j<16;j++) destination[node.count*16+j]=source[i*16+j];
      node.count++;
    }
    node.instanceMatrix.needsUpdate=true;
    node.visible=node.count>0;
  }
  function after() {
    tiles.after();
    // In this scene the grove has no gameplay IDs. Keep compacted slots
    // resident until either the camera or the stand changes.
  }
  function dispose() {
    // Let Three release the dynamic index along with the owning geometry.
    for(const entry of tiles.bounds) if(entry.prefix) entry.mesh.geometry.setIndex(entry.prefix);
  }
  return {before,after,dispose};
}
export function growScenery(api,stage,biome,hut,night=false) {
  const palette=colours[biome];
  const root=new api.Group();
  const floor=carpet(root,stage,api,biome,palette,night);
  scatter(api,palette,biome,stage.level==="low"||stage.level==="lite",root,hut,stage,night);
  const {flakes,clock}=air(api,biome);
  root.add(flakes);
  root.traverse(node=>{node.castShadow=false;node.receiveShadow=false;});
  const view=pathView(root,api);
  return {root,palette,view,update(run,height,paws) {
    floor(run,height,paws);
    flakes.visible=!run.calm;
    clock.value.set(run.elapsed,run.hero.z,Math.min(1.7,stage.canvas.height/600));
  },dispose() {
    view.dispose();
    root.removeFromParent();
    root.traverse(o=>{
      if(!o.geometry) return;
      if(o.userData.borrowed) {o.dispose();return;}
      o.geometry.dispose();
      o.material.dispose();
    });
  }};
}
