// The foreground is one patch of material, including soft cover shadows,
// forking animal paths, leaf litter and water. No refraction buffers or
// shadow maps. Keep the four seasons on one shader program.
import {hash} from "./field.js";
import {forestMesh,trunk,fallen,spray,cabinWall,finish} from "./riverside.js";
import {growHomestead,joinery} from "./homestead.js";
import {funnel} from "./meadow.js";
import {makeShade,shadeCode} from "./shade.js";
import {WharfTiles} from "../tiles.js";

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
const floorCode=shadeCode+`
  uniform sampler2D districtNoise, districtInk, districtLitter;
  uniform vec3 carpet, loam, channel, fieldClock, trailHero, trailBeast, trailLight;
  uniform vec3 paws[4];
  uniform vec3 trailDog,flightMark;
  uniform vec3 family[2];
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
    float postShade=footShadow(p,vec2(1.91,-9.59),vec2(1.48,1.65));
    float bracken=1.-smoothstep(-.156,.22,broken-.44+(abs(p.x)-4.)*.044);
    float fleck=smoothstep(.04,.44,leaf.g+max(0.,moss-.63));
    surface*=1.-.33*bracken*(1.-track*.74);
    surface+=fleck*vec3(.096,.057,.024)*(1.-winter);
    float pools=1.-smoothstep(.0,.13,max(0.,1.-abs(p.x)*.225));
    surface*=1.-.21*max(hollow,pools)*(.65+.35*sun);
    surface*=1.-.42*postShade;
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
    if(abs(p.y-family[0].z)<1.67) {
      for(int k=0;k<2;k++) {
        vec2 v=(p-family[k].xz)*vec2(1.93,1.13)/family[k].y;
        float calf=max(0.,1.-dot(v,v));
        shadows=max(shadows,.88*calf*calf);
      }
    }
    if(abs(p.y-trailDog.z)<1.05 && abs(p.x-trailDog.x)<1.05) {
      vec2 delta=p-trailDog.xz;
      float c=cos(trailDog.y),s=sin(trailDog.y);
      vec2 local=vec2(delta.x*c-delta.y*s,delta.x*s+delta.y*c);
      vec2 under=local*vec2(2.27,1.19);
      float shade=max(0.,1.-dot(under,under));
      vec2 nearFoot=(abs(local+vec2(0.,.014))-vec2(.091,.244))*vec2(7.18,5.87);
      shadows=max(shadows,.79*shade*shade+.36*max(0.,1.-dot(nearFoot,nearFoot)));
    }
    if(abs(p.y-flightMark.z)<.94 && abs(p.x-flightMark.x)<1.43) {
      vec2 v=p-flightMark.xz;
      float c=cos(flightMark.y),s=sin(flightMark.y);
      vec2 q=vec2(v.x*c-v.y*s,v.x*s+v.y*c);
      float wing=max(0.,1.-dot(q*vec2(1.,3.38),q*vec2(1.,3.38)));
      vec2 delta=q*vec2(3.61,1.91);
      float body=max(0.,1.-dot(delta,delta));
      shadows=max(shadows,.48*max(body*body,wing));
    }
    float contactField=rootShade(p);
    surface*=mix(.63,1.,trees)*(1.-.67*max(contactField*(.84+.31*sun),shadows));
    if(winter>.5 && p.y< -11.6) {
      vec2 sill=vec2(abs(p.x+2.14)-1.23,p.y+14.18);
      vec2 v=sill*vec2(.93,.54);
      surface+=vec3(.39,.145,.016)*(1.-smoothstep(.04,1.6,dot(v,v)));
    }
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

function carpet(scenery,stage,api,biome,palette,night,shade) {
  const b=new api.Batch();
  b.quad([-40,0,-58],[-40,0,42],[40,0,42],[40,0,-58],"#ffffff");
  const plane=b.mesh("wilds · tracks and creek");
  const uniforms={
    undergrowth:{value:shade.map},
    carpet:{value:new api.Color(palette.moss)},loam:{value:new api.Color(palette.path)},
    channel:{value:new api.Color(palette.pool)},fieldClock:{value:new api.Vec(0,Number(biome===1),Number(biome===3))},
    family:{value:[new api.Vec(0,1,-99),new api.Vec(0,1,-99)]},
    trailDog:{value:new api.Vec(0,0,-99)},
    flightMark:{value:new api.Vec(0,0,-99)},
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
    else uniforms.trailLight.value.set(run.hut?.feeder||run.def.herd?0:1,0,0);
    uniforms.fieldClock.value.x=run.calm?0:run.elapsed;
    uniforms.trailHero.value.set(run.hero.x,0,run.hero.z);
    const seek=night && (run.phase==="listen" || run.phase==="advance");
    if(night && !seek || run.bird) uniforms.trailHero.value.z=-99;
    const flying=run.bird && run.phase!=="quarry";
    if(flying) uniforms.flightMark.value.set(run.bird.x-.24*run.bird.y,run.bird.rot,run.bird.z-.18*run.bird.y);
    else uniforms.flightMark.value.z=-99;
    uniforms.trailBeast.value.set(run.target.x,.51+.47*h,run.def.search||seek||flying && run.a.signs<run.def.count?-99:run.target.z);
    if(run.young) for(let i=0;i<2;i++) {
      const calf=run.young[i];
      uniforms.family.value[i].set(calf.x,.417+h*(i?.196:.243),calf.z);
    }
    const dog=run.dog;
    if(dog?.show) uniforms.trailDog.value.set(dog.x,dog.rot,dog.z);
    else uniforms.trailDog.value.z=-99;
  };
}
const turn=Math.PI*2;
function stone(b,x,z,w,h,d,rock,cap,snow,sides=7) {
  b.shade?.mark(x-.18*w,z-.12*d,1.69*w+.11,1.48*d+.08,.79);
  const start=b.ps.length/3;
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
  if(h>.31 && !snow) finish(b,start,.21);
}

function birch(b,x,z,scale,phase,api,winter) {
  b.shade.tree(x,z,scale*.83);
  const d=.16*scale;
  const h=5.1*scale;
  const lean=(hash(phase,1)-.5)*1.2;
  const point=y=>[x+lean*(y*y),y*h,z+.24*y];
  api.rod(b,point(0),point(.58),d,d*.64,"#e4d7b6",6);
  api.rod(b,point(.58),point(1),d*.64,.034,"#f1deb7",5);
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
    api.rod(b,source,end,.073,.02,"#7a644e",4);
    // Young birch twigs bend back towards the ground in pairs.
    for(let j=0;j<3;j++) {
      const dir=t+(j-1)*1.2;
      const co=Math.cos(dir),si=Math.sin(dir);
      const q=(k,w,h)=>[end[0]+scale*(k*co-w*si),end[1]+h*scale,end[2]+scale*(k*si+w*co)];
      const tip=q(.726,.114,-.39);
      b.face(q(-.047,.032,-.046),q(.412,0,.064),q(.422,0,.121),"#604233");
      b.face(q(.412,0,.064),q(.422,0,.121),tip,"#4e4136");
      if(winter) continue;
      const c=i%2?"#a7bd58":"#81a849";
      spray(b,q(-.28,-.44,.49),q(.918,-.47,.227),q(.78,.47,-.765),q(-.21,.34,-.546),c,1.06);
      spray(b,q(-.27,.41,.53),q(.84,.46,.224),q(.62,-.443,-.67),q(-.24,-.414,-.262),c,.963);
    }
  }
}
// In the fog the silhouette matters more than individual needles.
function pine(b,x,z,size,angle,api,p,winter,far=false) {
  if(!far) return fir(b,x,z,size,angle,api,p,winter,true);
  b.shade.tree(x,z,size);
  const height=size*5.25;
  trunk(b,x,z,.144*size,.5*height,angle,true);
  for(let j=0;j<3;j++) {
    const y=height*(.18+.198*j),r=height*(.223-j*.056),h=height*(.482-j*.033);
    const tip=[x+.05+.12*Math.cos(angle),y+h,z+.062];
    const count=7,base=angle+j*.71;
    const rim=i=>{
      const t=i*turn/count+base;
      const f=r*(.86+.32*hash(i+3,angle+j));
      return [x+Math.cos(t)*f,y+h*.157*Math.sin(5*t),z+Math.sin(t)*f];
    };
    for(let i=0;i<count;i++) {
      const lit=.81+.21*Math.sin(i*turn/count+base);
      const a=rim(i),c=rim((i+1)%count);
      b.face(a,tip,c,p.leaf[(j+1)%3],lit);
      if(winter && j!==0) {
        const cover=q=>[q[0]*.88+tip[0]*.12,q[1]*.88+tip[1]*.12+h*.043,q[2]*.88+tip[2]*.12];
        b.face(cover(a),[tip[0],tip[1]+h*.043,tip[2]],cover(c),"#c9e6ef",lit);
      }
    }
  }
}

// A crown is a succession of staggered whorls. Crossed needle sprays
// keep each bough full at animal height as well as from the walking view.
function fir(b,x,z,size,seed,api,p,snow,side=false) {
  b.shade.tree(x,z,size);
  const H=(side?5.3:4.97)*size;
  trunk(b,x,z,.15*size,H,seed,side);
  const levels=side?5:7,n=side?5:6;
  for(let j=0;j<levels;j++) {
    const age=j/(levels-1);
    const w=(side?1.52:1.79)*size*(1-age*.72);
    for(let i=0;i<n;i++) {
      const t=turn*i/n+1.38*j+seed+.25*hash(j,i),co=Math.cos(t),si=Math.sin(t);
      const len=w*(.74+.42*hash(seed*9+j,i));
      const y=H*(.284+age*.679)+.28*size*(hash(i+seed,j)-.4);
      const point=(k,r,d)=>[x+.045*y/H+len*(k*co-r*si),y+len*d,z+len*(k*si+r*co)];
      const slope=-.34+age*.57+.136*hash(j+seed,i);
      const colour=p.leaf[(j+1)%3],light=.99+.14*Math.cos(t)-.13*hash(i+7,j+11);
      const span=(a,s,h)=>spray(b,
        point(-.058,-s*.51,-h*.54),point(1.107,-s,slope-h),
        point(1.102,s,slope+h),point(-.058,s*.51,h*.54),colour,a,snow && h>0);
      span(light*1.16,.485,.217);
      if(!side || i%2===0) span(light,.388,-.249);
      if(!side) {
        // Raised spine and outer fan break up the narrow strip that a
        // branch otherwise presents to the side of the camera.
        const f=i%2===0?1:-1;
        spray(b,point(.04,.19*f,-.122),point(.78,.62*f,slope-.19),
          point(1.12,.11*f,slope+.16),point(.21,-.23*f,.138),colour,light*1.06,snow);
        b.face(point(-.04,0,.055),point(.936,0,slope),point(-.04,0,-.042),"#53402b",.82);
      }
    }
  }
  for(let i=0;i<3;i++) {
    const a=i*2.399+seed,rx=.25*size*Math.cos(a),rz=.25*size*Math.sin(a);
    const tip=H+size*(.31-.077*i);
    spray(b,[x-rx,H*.866,z-rz],[x-rx*.82,tip,z-rz*.82],
      [x+rx*.82,tip,z+rz*.82],[x+rx,H*.866,z+rz],p.leaf[1],1.12,snow);
  }
}

function fern(b,x,z,size,seed,p,snow) {
  b.shade.mark(x-.2*size,z-.17*size,size*1.34,size*1.21,.87);
  const shade=snow?"#597467":p.tuft[0];
  for(let i=0;i<7;i++) {
    const a=seed+2.385*i;
    const width=size*(.72+.51*hash(i,seed)),h=width*(.64+hash(seed,i)*.59);
    const c=Math.cos(a),s=Math.sin(a);
    const q=(k,v,t)=>[x+width*(k*c-v*s),h*t,z+width*(k*s+v*c)];
    const col=i%3===0?shade:snow?"#907345":p.tuft[i%4];
    const t=.36+.39*hash(seed,i*.54);
    const rise=t+.22+.17*hash(i,seed);
    const frosted=snow && i%3!==0;
    // Springy stem, a pair of leaves and a second fan bent down at the tip.
    const apex=q(.61,0,rise);
    const tip=q(1.07,.06,t);
    b.face(q(0,-.042,-.035),q(0,.042,-.035),apex,shade,.74);
    b.face(q(.553,-.056,rise-.04),q(.59,.051,rise-.013),tip,frosted?"#d6e8ed":col,.87);
    spray(b,q(-.08,-.126,-.046),q(.719,-.25,rise-.074),
      q(.719,.25,rise+.034),q(-.08,.116,.019),col,1.09,frosted);
    spray(b,q(.468,-.188,rise-.04),q(1.16,-.191,t-.136),
      q(1.16,.238,t+.023),q(.481,.182,rise-.08),col,1.16,frosted);
  }
}
function plants(b,x,z,size,seed,p,bulrush) {
  b.shade.mark(x-.26*size,z-.2*size,.19+size*.88,.16+size*.84,.76);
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
  cabinWall(b,x,z);
  for(const s of [-1,1]) {
    box(s*1.17,3.45,0,2.95,.24,4.43,"#574437",s*-.54);
    box(s*1.15,3.55,0,2.95,.15,4.55,winter?"#f4fcff":"#82593c",s*-.54);
    box(s*1.23,1.52,1.81,1.17,1.1,.12,"#4f3328");
    const pane=b.ps.length/3;
    box(s*1.23,1.54,1.894,.93,.87,.07,"#ffbd55");
    finish(b,pane,.16);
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
  b.shade.mark(x,z,.51,.39,.83);
  b.shade.mark(x-.57,z-.47,1.37,.21,.62,.68);
  const metal="#403e36",light="#ffd773";
  const post=b.ps.length/3;
  b.box(x,.97,z,.155,1.91,.145,"#745336");
  b.box(x+.32*side,1.87,z,.95,.135,.17,"#9c7242");
  b.box(x+.26*side,1.67,z,.57,.099,.085,"#493c32",.6*side);
  finish(b,post,.1);
  const a=x+.59*side;
  b.box(a,1.67,z,.04,.32,.036,metal);
  const glass=b.ps.length/3;
  b.box(a,1.4,z,.24,.31,.25,light);
  finish(b,glass,.16);
  for(const dx of [-.117,.117]) b.box(a+dx,1.4,z+.115,.026,.32,.029,metal);
  for(const y of [1.21,1.59]) b.box(a,y,z,.32,.063,.32,metal);
  api.cone(b,a,z,1.61,.12,.23,metal,.1,6);
}
function scatter(api,p,zone,low,root,hut,stage,night,shade,route) {
  const snow=zone===3;
  const wind=zone===2,marsh=zone===1;
  const dry=marsh?"#ba9252":snow?"#f5f8ee":wind?"#998980":"#8e955a";
  const horizon=new api.Batch();
  horizon.shade=shade;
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
    shade.mark(-2.14,-16.3,4.92,4.54,.89);
    shade.mark(-2.14,-13.56,1.66,.86,.63);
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
    else if(snow) stone(horizon,x,z,.81,.51,.62,p.stone,"#d5e6ee",true,5);
    else fern(horizon,x,z,.82,hash(i,3),p,false);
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
      const roof=forestMesh(ledge,"wilds · sandstone arch",api,stage);
      roof.position.y=4.86;root.add(roof);
    }
  }
  root.add(forestMesh(horizon,"wilds · distant hills",api,stage));
  const stands=[];
  // Slice on the path axis. Objects behind the camera are culled by Three.
  for(let slab=0;slab<6;slab++) {
    const b=new api.Batch();b.shade=shade;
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
        else if(i===2 && !wind && !snow && !marsh) {
          shade.tree(x,z,size);
          stands.push({x,z,s:size,rot:hash(n,21)*turn});
        }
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
    if(route) funnel(b,api,stone,p,route,z0,low);
    if(route && slab<2) {
      // No hide, fallen trunk or lamp across the herding lanes.
      if(!slab) for(const s of [-1,1]) {
        birch(b,4.68*s,-11.79,1.24,s*26,api,snow);
        for(let i=0;i<16;i++) fern(b,s*(.66+hash(i,4)*3.82),-11.74+hash(i,14),.3+.32*hash(3,i),i,p,snow);
      }
    } else if(slab<2 && night) {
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
      if(zone!==3) fallen(b,-2.14,-10.03,3,.235,.12,snow,api);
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
      fallen(b,0,-1.77,2.45,.29,.05,snow,api);
      for(let j=0;j<9;j++)
        plants(b,3.15+1.54*(hash(3,j)-.5),-2.66+hash(2,j)*.3,.55+.54*hash(9,j),j,p,marsh);
    } else if(slab===2) {
      lamp(b,-4.41,1.92,api);
      fallen(b,5.13,5.19,2.28,.27,1.75,snow,api);
    } else if(slab===3) {
      fallen(b,-5.47,10.48,2.53,.24,.91,snow,api);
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
  // The chimney uses the same point batch as the falling flakes.
  if(snow) for(let i=0;i<17;i++) points.push(hash(i,9),1+i/17,hash(i,17));
  geometry.setAttribute("position",new api.Attribute(points,3));
  const clock={value:new api.Vec()},gust={value:0};
  const material=new api.Shader({
    depthWrite:false,transparent:true,
    uniforms:{progress:clock,gust,drift:{value:snow?1:0}},
    vertexShader:`
      uniform vec3 progress;
      uniform float gust;
      uniform float drift;
      varying float glow,puff;
      void main(){
        float t=progress.x;
        puff=step(1.,position.y);
        if(puff>.5) {
          float age=fract(position.y+t*.217);
          vec3 smoke=vec3(-3.49,4.59,-16.61);
          smoke.x+=age*(age*1.51+.21*sin(age*7.+t)+.62*(position.x-.5));
          smoke.y+=age*2.68;
          smoke.z+=age*(position.z-.38);
          vec4 eye=modelViewMatrix*vec4(smoke,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp((279.+561.*age)*progress.z/max(1.,-eye.z),1.,83.);
          glow=.17*(1.-age*age)*(1.-smoothstep(16.,35.,-eye.z));
          return;
        }
        vec3 p=position*vec3(15.,4.7,22.);
        p.z+=progress.y-4.;
        if(gust!=0.) p.x=mod(p.x+gust+7.5,15.)-7.5;
        p.x+=sin(p.y*11.+t)*.28+sin(p.z*2.+t*.42)*.12;
        p.y=fract((p.y+.096*sin(p.x*7.+t*.86)-drift*t*(.41+position.y*.25))/4.7)*4.7;
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((8.+12.*position.y)*progress.z/max(1.,-v.z),1.,5.);
        glow=(.52+.22*sin(t*3.1+position.z*260.))*(1.-smoothstep(8.,19.,-v.z));
      }`,
    fragmentShader:`
      uniform float drift;
      varying float glow,puff;
      void main(){
        vec2 q=gl_PointCoord-.5;
        if(puff>.5) {
          float fade=1.-smoothstep(.0,.244,dot(q,q));
          gl_FragColor=vec4(.794,.846,.89,glow*fade*fade);
          return;
        }
        float a=1.-smoothstep(.025,.25,dot(q,q));
        gl_FragColor=vec4(mix(vec3(1.,.89,.48),vec3(.86,.95,1.),drift),a*glow);
      }`
  });
  const flakes=new api.Points(geometry,material);
  flakes.frustumCulled=false;flakes.name="wilds · wind";
  return {flakes,clock,gust};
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
    } else if(node.isMesh && node.geometry.attributes.position.count>90) tiles.track(node,1.13);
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
export function growScenery(api,stage,biome,hut,night=false,route=null) {
  const palette=colours[biome];
  const root=new api.Group();
  const shade=makeShade(api);
  const floor=carpet(root,stage,api,biome,palette,night,shade);
  scatter(api,palette,biome,stage.level==="low"||stage.level==="lite",root,hut,stage,night,shade,route);
  const {flakes,clock,gust}=air(api,biome);
  root.add(flakes);
  root.traverse(node=>{node.castShadow=false;node.receiveShadow=false;});
  const view=pathView(root,api);
  return {root,palette,view,update(run,height,paws) {
    floor(run,height,paws);
    flakes.visible=!run.calm;
    gust.value=run.drift||0;
    clock.value.set(run.elapsed,run.hero.z,Math.min(1.7,stage.canvas.height/600));
  },dispose() {
    view.dispose();shade.dispose();
    root.removeFromParent();
    root.traverse(o=>{
      if(!o.geometry) return;
      if(o.userData.borrowed) {o.dispose();return;}
      o.geometry.dispose();
      o.material.dispose();
    });
  }};
}
