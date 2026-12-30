import assert from "node:assert/strict";
import {test} from "node:test";
import {terraceStart,shoreEdge,roadHeight,padHeight,skidLoops,haulPose,liftTimes,unloadingTime,deliverySide,haulCamera,underTruck,wetTread} from "../src/js/skidway.js";
import {depotBounds} from "../src/js/wharf-map.js";
import {TyreWake} from "../src/js/port-ground.js";
import {wheelPaths,craneMotion,laneSide,boundLogs,loadHeight,centreZ,feedPosition} from "../src/js/forwarder.js";
import {gunzipSync} from "node:zlib";
import {readFileSync} from "node:fs";

const route=(i,t)=>haulPose({phase:t<=1?"out":"haul",elapsed:t>1?(t-1)*(liftTimes[i]-unloadingTime):t*.52*liftTimes[i],cargo:128},i);
const diff=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const separation=(a,b)=>{
  const dx=b.x-a.x,dz=b.z-a.z;
  return Math.max(...[a,b].flatMap(p=>{
    const ang=a.yaw-b.yaw,c=Math.abs(Math.cos(ang)),s=Math.abs(Math.sin(ang));
    const aX=p===a?a:b,bX=p===a?b:a;
    return [
      Math.abs(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw))-aX.w-bX.w*c-bX.d*s,
      Math.abs(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))-aX.d-bX.w*s-bX.d*c
    ];
  }));
};
const car=p=>({...p,w:.991,d:2.65});

test("Every crew drives a continuous route, stops at both ends and waits with its cargo",()=>{
  for(let i=0;i<4;i++) {
    let v=route(i,0);
    for(let k=1;k<=1600;k++) {
      const t=k/800,q=route(i,t);
      assert.ok(diff(v,q)<.057);
      assert.ok(Math.abs(q.yaw-v.yaw)<.023);
      assert.ok(underTruck(q.x,q.z));
      assert.ok(q.drive>v.drive);
      assert.equal(q.load,t>1?128:0);
      assert.ok(Math.abs(q.steering)<=1);
      const [a,b,z,r]=skidLoops[i];
      assert.ok(Math.abs(Math.hypot(Math.max(0,a-q.x,q.x-b),q.z-z)-r)<1e-8);
      v=q;
    }
    const home=route(i,0),woods=haulPose({phase:"cut"},i);
    assert.ok(diff(v,home)<1e-6);
    assert.equal(v.speed,0);
    assert.equal(woods.speed,0);
    assert.equal(woods.load,0);
    assert.ok(diff(woods,route(i,1))<1e-6);
    const wait=haulPose({phase:"wait",cargo:96},i);
    assert.ok(diff(wait,home)<1e-6);
    assert.equal(wait.load,96);
    assert.ok(Math.abs(Math.sin(wait.wheelPhase))<1e-9);
    assert.ok(Math.abs(Math.cos(wait.wheelPhase)-1)<1e-9);
    for(let j=0;j<=10;j++) {
      const elapsed=liftTimes[i]-unloadingTime*(1-j/10);
      const stopped=haulPose({phase:"haul",elapsed,cargo:96},i);
      assert.ok(diff(stopped,wait)<1e-6 && stopped.speed<1e-6);
      assert.ok(Math.abs(stopped.unload-j/10)<1e-6);
      assert.equal(stopped.load,96);
    }
  }
});

test("Turning space for the six-wheel chassis clears timber stacks, groves, sheds and other vehicles",()=>{
  const fixed=[
    ...depotBounds,[29.7,-10.16,.85,1.28],[32.03,-10.18,.85,1.28],
    [28,-33,.85,1.28],[25,33,.85,1.28],[48,24,.85,1.28],
    ...[9,23].flatMap(x=>[-22,22].map(z=>[x,z,1.99,2.11])),
  ].map(([x,z,w,d])=>({x,z,w,d,yaw:0}));
  const loops=skidLoops.map((_,i)=>Array.from({length:260},(_,k)=>car(route(i,k/130))));
  const loads=[];
  for(let i=0;i<4;i++) for(const home of [false,true]) {
    const park=route(i,home?2:1);
    for(let j=0;j<=(home?0:16);j++) {
      const pile=home?{x:craneMotion(0,deliverySide(i)).logX,z:centreZ}:feedPosition(i,j/64);
      const pack={x:park.x+pile.x*Math.cos(park.yaw),z:park.z+pile.z*Math.cos(park.yaw),w:.591,d:1.154,yaw:0};
      for(const box of fixed) assert.ok(separation(pack,box)>.031);
      for(let other=0;other<4;other++) {
        const traffic=other!==i?loops[other]:!home && !j?loops[i].slice(0,130):[car(park)];
        for(const u of traffic) if(Math.abs(u.x-pack.x)<5 && Math.abs(u.z-pack.z)<5)
          assert.ok(separation(u,pack)>.048,JSON.stringify([i,other,j,u,pack]));
      }
      for(const other of loads) if(other.i!==i) assert.ok(separation(other,pack)>.05);
      loads.push({...pack,i});
    }
  }
  for(const [i,loop] of loops.entries()) for(const v of loop) {
    for(const box of fixed) assert.ok(separation(v,box)>.01,JSON.stringify([i,v,box]));
    for(let j=0;j<i;j++) for(const u of loops[j]) {
      if(Math.abs(u.x-v.x)>6 || Math.abs(u.z-v.z)>6) continue;
      assert.ok(separation(u,v)>.05,JSON.stringify([i,j,u,v]));
    }
  }
});

test("Both lanes have wet patches, and the wheel samples the same texel as the road",()=>{
  const map=gunzipSync(readFileSync("src/assets/world/skid-roads-v1.bin"));
  assert.equal(map.length,480*512*4);
  for(let i=0;i<4;i++) {
    let wet=0;
    const lane=[0,0];
    for(let j=0;j<800;j++) {
      const v=route(i,j/400);
      for(const s of [-1,1]) {
        if(wetTread(map,v.x+s*.725*Math.cos(v.yaw),v.z-s*.725*Math.sin(v.yaw))) {
          wet++;lane[j>=400?1:0]++;
        }
      }
    }
    assert.ok(lane.every(count=>count>5),JSON.stringify({i,lane}));
    assert.ok(wet>18 && wet<375,"road "+i+" wet "+wet);
  }
  assert.equal(wetTread(null,16,-13),false);
  assert.equal(wetTread(map,-26,100),false);
});

test("A moving wheel disturbs only four recent contacts and clears them when hidden or still",()=>{
  const wake=new TyreWake(),cells=wake.data;
  wake.impact(12,14,0);
  assert.equal(wake.active,false);
  for(let i=0;i<4;i++) wake.impact(i,2*i,3);
  wake.advance(.39);
  wake.impact(41,-23,.5);
  assert.deepEqual([...cells.slice(0,4)],[41,-23,0,.5]);
  wake.advance(.41);
  assert.ok(wake.active && cells[3]>.4 && !cells[7] && !cells[11] && !cells[15]);
  wake.advance(.4);
  assert.equal(wake.active,false);
  wake.impact(4,5,1);wake.advance(0,true);
  assert.equal(wake.active,false);
  for(let i=3;i<16;i+=4) assert.equal(cells[i],0);
  assert.equal(wake.data,cells);
});

test("Six wheels roll continuously, take different arcs and return to rest without a phase jump",()=>{
  for(let i=0;i<4;i++) {
    const paths=wheelPaths(i);
    const angle=(w,p)=>(p.drive+p.turn*w.delta)*w.spin;
    assert.equal(paths.length,6);
    const [inside,outside]=i<2?[paths[0],paths[1]]:[paths[1],paths[0]];
    assert.ok(inside.lock>outside.lock);
    assert.ok(angle(inside,route(i,.12))<angle(outside,route(i,.12)));
    for(const w of paths) {
      assert.ok(w.lock*w.az>0 && Math.abs(w.lock)<.59);
      let last=0;
      for(let k=1;k<=1600;k++) {
        const a=angle(w,route(i,k/800));
        assert.ok(a>last && a-last<.28);
        last=a;
      }
      assert.ok(Math.abs(Math.cos(last)-1)<1e-10);
      assert.ok(Math.abs(Math.sin(last))<1e-10);
    }
  }
});

test("Camera framing across aspect ratios stays away from the top and bottom controls",()=>{
  for(let i=0;i<4;i++) for(const aspect of [.4,.46,.56,.63,.74,.91,1,1.02,1.32,1.75,2.38]) {
    const shot={};
    for(const quiet of [true,false]) for(let j=0;j<120;j++) {
      const v=route(i,j/60);
      haulCamera(shot,v,i,aspect,quiet);
      const dist=aspect<=1?shot.distP*Math.max(1,.49/aspect):shot.distL;
      const field= Math.tan((aspect<=1?20:17)*Math.PI/180);
      const pitch=shot.pitch*Math.PI/180;
      for(const dx of [-.97,.97]) for(const dz of [-2.57,2.48]) for(const h of [.46,1.15]) {
        const a=v.yaw-shot.yaw;
        const x=dx*Math.cos(a)+dz*Math.sin(a),z=-dx*Math.sin(a)+dz*Math.cos(a);
        const y=h-1.135;
        const depth=dist-z*Math.cos(pitch)-y*Math.sin(pitch);
        assert.ok(Math.abs(x)/(depth*field*aspect)<1,"width "+aspect);
        assert.ok(Math.abs(y*Math.cos(pitch)-z*Math.sin(pitch))/(depth*field)<.86,"height "+aspect);
      }
    }
  }
  assert.ok(craneMotion(.55).carrying);
  assert.ok(craneMotion(.95).placed);
  assert.equal(craneMotion(.35).carrying,false);
});

test("Seven bound stems clear each stake, supported by closed jaws throughout the lift",()=>{
  assert.equal(boundLogs.length,7);
  for(const [i,[x,y]] of boundLogs.entries()) {
    assert.ok(y-.181>=-loadHeight);
    let closest=1;
    for(const [j,[other,h]] of boundLogs.entries()) if(i!==j)
      closest=Math.min(closest,Math.hypot(x-other,y-h));
    assert.ok(Math.abs(closest-.36)<.001);
  }
  for(const side of [-1,1]) {
    let previous=craneMotion(0,side);
    for(let j=1;j<=1000;j++) {
      const t=craneMotion(j/1000,side);
      assert.ok(t.length>1.26 && t.length<2.804);
      assert.ok(Math.hypot(t.x-previous.x,t.y-previous.y)<.03);
      assert.ok(Math.hypot(t.logX-previous.logX,t.logY-previous.logY)<.022);
      if(t.carrying) {
        assert.equal(t.close,1);
        assert.equal(t.x,t.logX);
        assert.ok(Math.abs(t.y-t.logY-.94)<1e-7);
      }
      if(Math.abs(Math.abs(t.logX)-.8)<.65) assert.ok(t.logY>2.71);
      if(t.placed) assert.equal(t.logX,0);
      previous=t;
    }
  }
});

test("Both landings keep the full crane, tongs and log ends on screen even on narrow phones",()=>{
  const aspects=[.34,.438,.46,.49,.54,.58,.7,.99,1,1.001,1.12,1.25,1.41,1.54,1.64,1.95,2.27];
  for(let i=0;i<4;i++) for(const yard of [true,false]) for(const a of aspects) for(const quiet of [false,true]) {
    const pose=route(i,yard?2:1),shot={};
    haulCamera(shot,pose,i,a,quiet);
    const angle=pose.yaw-shot.yaw,c=Math.cos(angle),s=Math.sin(angle);
    const pitch=shot.pitch*Math.PI/180,cp=Math.cos(pitch),sp=Math.sin(pitch);
    const distance=a<=1?shot.distP*Math.max(1,.49/a):shot.distL;
    const f=Math.tan((a<=1?20:17)*Math.PI/180);
    const shift=shot.shiftX*Math.cos(shot.yaw)-shot.shiftZ*Math.sin(shot.yaw);
    const fit=(x,y,z)=>{
      const h=z*c-x*s,up=y-shot.lookY;
      const size=(distance-h*cp-up*sp)*f;
      const u=(x*c+z*s-shift)/(size*a),v=(up*cp-h*sp)/size;
      if(Math.abs(u)>.97 || Math.abs(v)>.924) assert.fail(JSON.stringify({i,yard,a,quiet,x,y,z,u,v}));
    };
    const side=yard?deliverySide(i):laneSide(i),p={};
    for(let j=0;j<=100;j+=quiet?100:1) {
      craneMotion(j/100,side,p);
      for(const sign of [-1,1]) for(const end of [-1,1]) {
        fit(sign*.98,.187,2.59*end);
        fit(sign*.97,2.226,-2.23);
        for(const top of [-1,1]) fit(p.logX+sign*.594,p.logY+top*.522,p.z+end*1.154);
        if(!quiet) {
          fit(p.x+sign*.269,p.y+.131,p.z+end*.223);
          fit(p.x+sign*(.62+.65*(1-p.close)),p.y-.937,p.z+end*.223);
        }
      }
    }
  }
});

test("Wheel contact follows both triangles of each uneven landing even at a cell boundary",()=>{
  const point=(i,k)=>{
    const z=2*k-38,l=terraceStart(z),x=l+(shoreEdge(z)-l)*i/31;
    return [x,padHeight(x,z),z];
  };
  for(let i=2;i<=24;i++) for(let k=3;k<34;k++) {
    const a=point(i,k),b=point(i+1,k+1);
    for(const c of [point(i,k+1),point(i+1,k)]) {
      for(const [u,v] of [[.2,.1],[.17,.83],[.93,.04],[0,0],[0,.69]]) {
        const [x,y,z]=a.map((p,j)=>p*u+v*b[j]+(1-u-v)*c[j]);
        assert.ok(Math.abs(roadHeight(x,z)-y)<1e-7);
      }
    }
  }
});
