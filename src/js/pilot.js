// Pilot launch "Swift". Port coordinates and yaw share the reference
// frame of BL-04. The launch stays on the open-water side at both quays.

import {pilotLane} from "./sea-route.js";

const tau=Math.PI*2;
const steel="#98a5a2",white="#eee5ca",black="#1c2a30",brass="#d7a353";
const deck="#856849",coal="#192c30",trim="#b2c2b9",navy="#24475b",orange="#e57c28";
const red="#ae3524",green="#237563",glass="#44747c",light="#ffde88",brim="#303a37";
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));

export function activePilot(port,expedition) {
  return port.ship.phase==="moored"?expedition?.kits?.pilot||0:port.ship.pilot||0;
}
export function pilotPose(ship,clock,out={}) {
  pilotLane(ship,out);
  const way=ship.throttle;
  const rocking=clock ? Math.sin(clock*1.67+1.485) : 0;
  out.y=-.119+rocking*(.037+way*.047);
  out.roll=-out.bank*way*.111+rocking*.024;
  out.pitch=-way*.042+rocking*.018;
  out.power=way;
  return out;
}

export function followPilot(shot,target,ship,origin,aspect,clock,pose={}) {
  const boat=pilotPose(ship,clock,pose);
  const widescreen=ease((aspect-.5)/1.188);
  const close=ship.arrival||0;
  const wet=ship.throttle;
  const side=mix(.633,.82,widescreen)+wet*.121;
  const bearing=boat.heading+side;
  shot.centered=true;
  shot.yaw=bearing;
  shot.distP=13.316+close*.617;
  shot.distL=mix(10.591,8.52,widescreen)+wet*.541;
  shot.pitch=mix(30.42,26.8,widescreen)+1.2*close;
  shot.lookY=.902;
  target.x=origin.x+boat.x-.162*Math.cos(boat.heading);
  target.z=origin.z+boat.z+.162*Math.sin(boat.heading);
  return shot;
}

const stations=[[-2.712,.433],[-2.45,.917],[-2.088,1.034],[-1.475,1.079],[-.196,1.082],
  [.939,1.041],[1.787,.824],[2.251,.571],[2.779,.108]];
const belts=[[-.521,.47,"#693632"],[-.136,.821,"#b84c30"],[.013,.893,"#9f3b29"],
  [.091,.92,navy],[.431,.981,"#295561"],[.476,.982,white],[.607,1,orange],
  [.676,1.023,black],[.772,1.024,"#394443"],[.804,1.018,black],[.876,1,white]];
function shape(v,h,side=1) {
  const [z,w]=v,[y,k]=h;
  const sheer=.207*ease((z-.35)/2.51)+.038*ease((-z-1.6)/1.1);
  return [side*w*k,y+sheer*ease((y+.34)/1.26),z];
}
function launchHull(b,rod) {
  for(let i=0;i<stations.length;i++) {
    const row=stations[i],next=stations[i+1];
    if(next) {
      for(let j=0;j<belts.length-1;j++) {
        const a=belts[j],d=belts[j+1];
        for(const k of [-1,1]) {
          b.quad(shape(row,a,k),shape(next,a,k),shape(next,d,k),shape(row,d,k),a[2],.96+.037*Math.sin(i));
        }
      }
      const top=belts.at(-1),bottom=belts[0];
      b.quad(shape(row,top),shape(next,top),shape(next,top,-1),shape(row,top,-1),i%2?deck:"#937750");
      b.quad(shape(row,bottom,-1),shape(next,bottom,-1),shape(next,bottom),shape(row,bottom),black);
    }
    if(!i || !next) for(let j=0;j<belts.length-1;j++) {
      const a=belts[j],d=belts[j+1];
      b.quad(shape(row,a),shape(row,d),shape(row,d,-1),shape(row,a,-1),a[2]);
    }
    if(i>4) for(const side of [-1,1]) {
      const a=shape(row,belts.at(-1),side);
      a[0]*=.882;
      const tip=[a[0],a[1]+.413,a[2]];
      rod(b,a,tip,.021,.022,trim,5);
      if(next) {
        const end=shape(next,belts.at(-1),side);
        end[0]*=.882;
        end[1]+=.413;
        rod(b,tip,end,.024,.024,white,6);
      }
    }
  }
  // Mooring cleats, teak slats, bow fairlead and transom ladder.
  for(const s of [-1,1]) {
    for(let i=0;i<5;i++) b.box((i+.5)*.177*s,.883,-1.685,.159,.019,1.267,i%2?deck:"#a78051");
    for(const z of [-2.143,1.44]) {
      const x=s*(z<0?.792:.706),h=z<0?.928:1.027;
      b.box(x,h,z,.112,.088,.12,steel);
      b.box(x,h+.061,z,.086,.041,.311,coal);
    }
    b.box(.061*s,1.093,2.127,.084,.173,.108,black);
    rod(b,[s*.211,.174,-2.801],[s*.211,.946,-2.801],.033,.033,trim,6);
    rod(b,[s*.211,.942,-2.801],[s*.211,.942,-2.363],.033,.033,steel,6);
  }
  for(const y of [.244,.419,.594,.769]) b.box(0,y,-2.795,.432,.048,.067,white);
  rod(b,[-.11,1.183,2.128],[.11,1.183,2.128],.063,.063,brass,8);
  b.box(0,.964,1.466,.734,.124,.516,navy);
  b.box(0,1.032,1.464,.676,.043,.481,trim);
  for(let i=0;i<6;i++) b.box(0,1.055,1.31+i*.062,.578,.014,.026,brim);
  // Raised rubbing strip around the fine entry.
  for(const side of [-1,1]) for(let i=3;i<8;i++) {
    const at=v=>shape(v,[.558,.995],side);
    rod(b,at(stations[i]),at(stations[i+1]),.022,.022,brass,4);
  }
}
function buoy(b,x,y,z,r,life) {
  const pt=(i,d,k)=>[x+k*Math.sign(x),y+Math.cos(i*tau/16)*d,z+Math.sin(i*tau/16)*d];
  for(let i=0;i<16;i++) {
    const shade=life?(i%4===0?white:red):i%2?"#26353a":"#222f34";
    const j=i+1;
    b.quad(pt(i,r,.018),pt(i,r,.089),pt(j,r,.089),pt(j,r,.018),shade,.793);
    b.quad(pt(i,r,.089),pt(i,r*.832,.127),pt(j,r*.832,.127),pt(j,r,.089),shade);
    b.quad(pt(i,r*.832,.127),pt(i,r*.595,.121),pt(j,r*.595,.121),pt(j,r*.832,.127),shade,.971);
    b.quad(pt(i,r*.595,.121),pt(i,r*.551,.013),pt(j,r*.551,.013),pt(j,r*.595,.121),shade,.786);
    if(!life) b.quad(pt(i,r*.551,.013),pt(i,r,.018),pt(j,r,.018),pt(j,r*.551,.013),shade,.623);
  }
}

function wheelhouse(b,rod) {
  // Cabin sides flare gently under the wraparound windscreen.
  const contour=[[-.633,-1.131],[.633,-1.131],[.746,-.92],[.746,.681],[.573,1.007],
    [-.573,1.007],[-.746,.681],[-.746,-.92]];
  const at=(i,y,scale)=>[contour[i%8][0]*scale,y,contour[i%8][1]*scale];
  const rib=[[.862,1.089,white],[1.13,1.061,orange],[1.298,1.044,white],[1.389,1.031,navy],
    [1.435,1,black],[1.49,.98,glass],[1.97,1.044,black],[2.02,1.053,white],[2.122,1.083,navy],[2.156,1.078,navy]];
  for(let i=0;i<8;i++) {
    for(let j=1;j<rib.length;j++) {
      const [u,a,color]=rib[j-1],[v,d]=rib[j];
      b.quad(at(i,u,a),at(i,v,d),at(i+1,v,d),at(i+1,u,a),color);
    }
    b.face(at(i,2.156,1.078),at(i+1,2.156,1.078),[0,2.156,0],white);
    const count=i===2 || i===6 ? 3 : i===0 || i===4 ? 2 : 1;
    for(let j=0;j<count;j++) {
      const t=j/count;
      const joint=(h,k)=>at(i,h,k).map((v,id)=>mix(v,at(i+1,h,k)[id],t));
      rod(b,joint(1.468,.99),joint(1.994,1.057),.033,.041,cream,6);
    }
  }
  for(const sign of [-1,1]) {
    const x=sign*.801;
    b.box(sign*.312,1.631,1.028,.511,.022,.038,black,.33*sign);
    b.box(sign*.281,1.638,1.018,.027,.311,.031,black,-.695*sign);
    b.box(x,1.215,-.643,.039,.461,.721,white);
    b.box(sign*.825,1.293,-.887,.031,.042,.193,brass);
    b.box(sign*.821,1.399,-.63,.036,.034,.624,navy);
    rod(b,[x,.927,-.237],[x,1.369,-.237],.021,.021,trim,6);
    rod(b,[x,1.355,-.239],[x,1.355,.344],.022,.022,trim,6);
    for(const z of [-1.927,-.651,.63]) {
      const px=sign*(z<-1?1.057:1.104);
      buoy(b,px,.549,z,.278,false);
      rod(b,[px,.781,z],[px*.837,.937,z-.139],.019,.02,deck,5);
      rod(b,[px,.756,z],[px*.859,.931,z+.139],.019,.02,deck,5);
    }
    buoy(b,x,1.263,.491,.294,true);
    // Air horn and navigation light mounts.
    rod(b,[x*.744,2.154,.657],[x*.744,2.26,.657],.054,.054,navy,7);
    b.box(x*.76,2.279,.662,.16,.054,.21,black);
    b.box(x*.76,2.397,.661,.153,.044,.204,black);
    rod(b,[sign*.354,2.238,.326],[sign*.354,2.238,.708],.033,.073,steel,8);
    rod(b,[sign*.354,2.238,.706],[sign*.354,2.238,.786],.072,.128,brass,10);
    rod(b,[sign*.354,2.238,.782],[sign*.354,2.238,.797],.114,.114,coal,10);
  }
  b.box(0,.997,-1.725,1.323,.211,.971,navy);
  b.box(0,1.127,-1.724,1.36,.068,1.038,"#977353");
  for(let i=0;i<6;i++) b.box(0,1.171,-2.072+.137*i,1.117,.05,.077,brim);
  b.box(.357,1.276,-1.794,.412,.171,.437,steel);
  rod(b,[.357,1.259,-1.794],[.357,1.723,-1.794],.112,.104,navy,11);
  rod(b,[.357,1.66,-1.794],[.357,1.798,-2.037],.102,.104,brim,10);
  b.box(-.378,1.238,-1.871,.328,.085,.282,red);
  for(const z of [-1.967,-1.823]) b.box(-.381,1.289,z,.361,.042,.041,black);
  b.box(0,2.224,-.534,.412,.161,.514,navy);
  rod(b,[0,2.232,-.534],[0,2.996,-.534],.064,.037,cream,7);
  rod(b,[0,2.973,-.534],[0,3.027,-.534],.127,.123,steel,8);
  rod(b,[.421,2.142,-.943],[.489,3.229,-1.046],.024,.012,black,5);
  for(const s of [-1,1]) rod(b,[0,2.6,-.533],[s*.347,2.112,-.783],.029,.026,metal,6);
  rod(b,[0,2.177,.973],[0,2.338,.973],.079,.079,navy,7);
  rod(b,[0,2.36,.855],[0,2.36,1.135],.139,.162,brim,10);
}
const cream="#f4e3bf",metal="#809894";

// Painted hull, brightwork and reflective glass share the same batch.
// At glancing angles the windows pick up the sky, at night the cabin lamp.
function finish(mesh,lamps,light) {
  const pos=mesh.geometry.attributes.position,color=mesh.geometry.attributes.color;
  const mask=new Float32Array(pos.count);
  for(let i=0;i<pos.count;i++) {
    mask[i]=i>=lamps?2:pos.getY(i)>=1.48 && pos.getY(i)<1.99 &&
      color.getX(i)<.067 && color.getX(i)>.052 && color.getZ(i)>.19?1:0;
  }
  mesh.geometry.setAttribute("helm",new pos.constructor(mask,1));
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"pilot-launch-v1";
  mat.onBeforeCompile=s=>{
    s.uniforms.pilotNight=light;
    s.vertexShader=`attribute float helm;
      varying vec4 vLaunch;
    `+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vLaunch=vec4(position,helm);
    `);
    s.fragmentShader=`uniform vec4 pilotNight;
      varying vec4 vLaunch;
    `+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 iris=normalize(vViewPosition);
      vec3 sky=reflect(-iris,normal)*mat3(viewMatrix);
      float rim=1.-abs(dot(iris,normal));
      float night=pilotNight.z;
      float sun=smoothstep(.957,1.,dot(sky,normalize(vec3(-.72,.5,.715))));
      float band=smoothstep(.21,.777,sky.y);
      if(vLaunch.w>1.5) {
        outgoingLight+=diffuseColor.rgb*(.28+3.1*night);
      } else if(vLaunch.w>.5) {
        float shine=.469+.531*abs(sky.y);
        vec3 gloss=mix(vec3(.037,.133,.178),vec3(.417,.64,.638),band);
        vec3 back=vec3(1.,.51,.163)*(.83+.17*sin(vLaunch.z*21.74));
        outgoingLight=mix(gloss*shine,back,.894*night);
        outgoingLight+=vec3(.6,.563,.47)*rim*rim+.74*sun;
      } else {
        float draft=smoothstep(-.053,.764,vLaunch.y);
        outgoingLight*=.625+draft*.375;
        outgoingLight+=vec3(.263,.332,.367)*(rim*rim*.282+.422*sun+.143*band)*(.96-.63*night);
      }
      #include <opaque_fragment>
    `);
  };
  return mesh;
}
function radarHead(b,rod) {
  b.box(0,0,0,.323,.124,.143,navy);
  b.box(0,.063,0,1.145,.144,.123,"#e8e5ce");
  for(const s of [-1,1]) b.box(.551*s,.061,0,.063,.151,.128,red);
  rod(b,[0,-.091,0],[0,.163,0],.086,.072,cream,8);
}

export function paintPilot(view,port,expedition,clock,Q) {
  const kit=activePilot(port,expedition);
  const water=view.sea.material.uniforms;
  if(!kit) {
    if(view.launch) view.launch.root.visible=false;
    water.tender.value.set(0,0,0,0);
    return;
  }
  const {Batch,rod}=view.siteArt;
  if(!view.launch) {
    const b=new Batch(),root=new Q.Group();
    root.name="Лоцманский катер «Стриж»";
    launchHull(b,rod);
    wheelhouse(b,rod);
    const lamps=b.ps.length/3;
    for(const s of [-1,1]) rod(b,[s*.609,2.293,.66],[s*.609,2.378,.66],.078,.078,s<0?red:green,8);
    rod(b,[0,3.027,-.534],[0,3.159,-.534],.063,.059,light,9);
    rod(b,[0,2.359,1.135],[0,2.359,1.143],.133,.133,light,10);
    const hull=finish(b.mesh("Swift · wheelhouse, fenders and guardrails"),lamps,view.light);
    hull.castShadow=false;
    root.add(hull);
    view.pier172.add(root);
    view.launch={root,hull,pose:{},radar:null};
  }
  const launch=view.launch;
  if(kit>1 && !launch.radar) {
    const b=new Batch();
    radarHead(b,rod);
    const radar=b.mesh("Swift · marine radar");
    radar.position.set(0,2.843,-.534);
    radar.castShadow=false;
    launch.root.add(radar);
    launch.radar=radar;
  }
  if(launch.radar) {
    launch.radar.visible=kit>1;
    launch.radar.rotation.y=clock*2.35;
  }
  const pose=pilotPose(view.portPose169,clock,launch.pose);
  launch.root.visible=true;
  launch.root.position.set(pose.x,pose.y,pose.z);
  launch.root.rotation.set(pose.pitch,pose.heading,pose.roll,"YXZ");
  water.tender.value.set(pose.x-59.5,pose.z,Math.cos(pose.heading),-Math.sin(pose.heading));
}

export function pilotHalo(fx,n,view,night) {
  const launch=view.launch;
  if(!launch?.root.visible) return n;
  const p=launch.pose;
  const x=view.origin.x+p.x,z=view.origin.z+p.z;
  const c=Math.cos(p.heading),s=Math.sin(p.heading);
  fx.xyz.setXYZ(n,x-.552*s,p.y+3.11,z-.552*c);
  fx.rgba.setXYZW(n,3.13,2.7,1.178,.881*night);
  fx.size.setXY(n++,1.163,2);
  fx.xyz.setXYZ(n,x+1.236*s,p.y+2.406,z+1.236*c);
  fx.rgba.setXYZW(n,3.87,2.31,.593,.94*night);
  fx.size.setXY(n++,1.381,2);
  return n;
}
