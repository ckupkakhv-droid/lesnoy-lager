import {test} from "node:test";
import assert from "node:assert/strict";
import {
  brook,bank,course,streamSurvey,streamBlocked,resolveStream,crossingY,boomY,clearStreamFence,
  boomLog,boomWood,timberRows,keepYardClear,winchPose,followRaft,updateWakes,millSpray
} from "../src/js/boom.js";

test("Log boom • water sheet and current stay continuous from head to mill",()=>{
  const q=streamSurvey([[-49.25,-68.30],[-50,-65.30],[-51.55,-62.1],[-54.25,-58.75],[-57.55,-56.8]]);
  assert.equal(q.at(0)[2],brook.head);
  for(const side of [-1.53,-1,0,1,1.53]){
    let last=q.at(0,side);
    for(let n=1;n<=1044;n++){
      const next=q.at(q.end*n/1044,side);
      assert.ok(next.every(Number.isFinite));
      assert.ok(Math.hypot(next[2]-last[2],next[0]-last[0])<.193);
      if(n*q.end/1044<=q.source) assert.ok(next[2]>last[2]);
      last=next;
    }
  }
  assert.ok(keepYardClear(-42.2,-91) && keepYardClear(-44,-102.4));
  assert.ok(!keepYardClear(-16.4,-87));
});

test("Log boom • approach and exit stay clear for full loads and uneven splits",()=>{
  const run=course();
  const cache={};
  assert.equal(run.pose(0,0,cache),cache);
  assert.equal(cache.x,bank(cache.z));
  for(const count of [1,8,13,14,24,26,28,39,40,47,48]){
    const {rows,per,length,pitch,spacing}=timberRows(count);
    assert.ok(rows>=1 && rows<=4 && per<=13);
    for(let k=0;k<=380;k++){
      let previous;
      for(let row=0;row<rows;row++){
        const q=run.pose(k/380,(row-(rows-1)*.5)*spacing);
        const n=Math.min(per,count-per*row),s=Math.sin(q.rot),c=Math.cos(q.rot);
        const ends=[];
        for(let j=0;j<n;j++){
          for(const sign of [-1,1]) for(const edge of [-1,1]) {
            const dx=(j-(n-1)*.5)*pitch+.097*edge;
            const dz=.019*Math.sin(j*1.7)+sign*(.5*length+.021*Math.cos(j*2.71)+.011);
            const x=q.x+dx*c+dz*s,z=q.z-dx*s+dz*c;
            assert.ok(z>brook.head);
            assert.ok(bank(z,2)-Math.abs(x-bank(z))>.111);
            if(z<-89.85&&z>-92.58) assert.ok(x< -38.205,"pier");
            if(z< -72&&z> -75.05) assert.ok(x< -47.68,"paddles");
            if(z< -70.24&&z> -72.2) assert.ok(x< -48.423,"intake bed");
            if(z< -92.1&&z> -93.82) assert.ok(Math.abs(x-bank(z))<1.51,"boom guides");
            if(Math.abs(z-brook.z)<1.37) assert.ok(Math.abs(x-brook.x)<2.64,"bridge piers");
            ends.push([x,z]);
          }
        }
        if(previous) {
          const angle=(previous.rot+q.rot)*.5,sn=Math.sin(angle),cs=Math.cos(angle);
          const depth=([x,z])=>x*sn+z*cs;
          assert.ok(Math.min(...ends.map(depth))>Math.max(...previous.ends.map(depth))+.027,"bundles separated at bend");
        }
        previous={rot:q.rot,ends};
      }
    }
  }
});

test("Log boom • legacy river saves project once, deck rails stop lateral movement",()=>{
  for(const dock of [false,true])for(let x=-50;x<=-35;x+=.107)for(let z=-95.4;z< -78;z+=.095) {
    const p={x,z,vx:1,vz:0};
    if(!streamBlocked(x,z,dock)) continue;
    resolveStream(p,x,z,dock);
    assert.ok(!streamBlocked(p.x,p.z,dock),JSON.stringify({x,z,p,dock}));
    const saved={...p};
    resolveStream(p,p.x,p.z,dock);
    assert.deepEqual(p,saved);
  }
  assert.ok(!streamBlocked(-37.69,-91,true)&&streamBlocked(-37.69,-91,false));
  assert.equal(boomY(-37.59,-91.22),.467);
  assert.ok(boomY(-36.12,-91)>.132 && boomY(-36.12,-91)<.392);
  for(let x=brook.x-5.43;x<brook.x+5.43;x+=.012){
    assert.ok(!streamBlocked(x,brook.z,true,.14));
    assert.ok(Math.abs(crossingY(x,brook.z)-crossingY(x+.012,brook.z))<.06);
  }
  for(const sign of [-1,1]){
    const p={x:brook.x,z:brook.z+sign*.923,vx:0,vz:sign};
    resolveStream(p,p.x,brook.z+sign*.78,true);
    assert.ok(Math.abs(p.z-brook.z)<.79 && !p.vz && crossingY(p.x,p.z)===brook.deck);
  }
});

test("Log boom • fence trimming leaves intact rails on both dry banks",()=>{
  const runs=[[-52,-22]],copy=structuredClone(runs);
  for(const z of [-89,-82,-79,-77.6]){
    const gap=clearStreamFence({vertical:false,line:z},runs);
    assert.equal(gap.length,2);
    assert.equal(gap[0][0],-52);assert.equal(gap[1][1],-22);
    assert.ok(gap[0][1]<bank(z)-bank(z,2) && gap[1][0]>bank(z)+bank(z,2));
  }
  const shortened=clearStreamFence({line:-40,vertical:true},[[-100,-67]]);
  assert.equal(shortened[0][0],-100);assert.equal(shortened.at(-1)[1],-67);
  for(const [a,b] of shortened) assert.ok(b< -94 || a> -86);
  assert.deepEqual(runs,copy);
  assert.equal(clearStreamFence({vertical:false,line:-102.4},runs),runs);
});

test("Log boom • all four species use the forest texture with one face per cut",()=>{
  const b={
    ps:[],face(...args){for(const a of args.slice(0,3)) this.ps.push(...a)},
    quad(a,b,c,d){this.face(a,b,c);this.face(a,c,d)},
    mesh(){return {geometry:{setAttribute(k,v){this[k]=v}},material:{}}}
  };
  for(const [j,k] of ["spruce","birch","pine","oak"].entries()){
    boomLog(b,j*.2,.12,.01,1.36,.097,k,["#654"]);
  }
  b.face([.1,.12,.1],[.2,.12,.1],[.2,.3,.1],"#ffa");
  const mesh=boomWood(b,"bundle","tree",class {constructor(v){this.array=v}});
  assert.ok(b.ps.every(Number.isFinite));
  assert.equal(mesh.material.map,"tree");
  assert.ok(b.ps.length/9<4*41);
  assert.equal(mesh.geometry.uv.array.length,b.ps.length/3*2);
  assert.ok(b.riverUV.every(n=>n>=0&&n<=1));
});

test("Log boom • the bridge rails keep visitors on the dry side when approached from land",()=>{
  for(const x of [brook.x-4.1,brook.x+4.1]) for(const s of [1,-1]) {
    for(const distance of [.92,1,1.135]){
      const h={x,z:brook.z+s*distance,vx:0,vz:s*-3};
      const last=brook.z+s*1.26;
      assert.equal(streamBlocked(x,last,true),false);
      resolveStream(h,x,last,true);
      assert.ok(Math.abs(h.z-brook.z)>1.23&&!h.vz);
      assert.ok(!streamBlocked(h.x,h.z,true));
    }
  }
});

test("Log boom • the raftsman turns at the winch, moves aside and rejoins the handcart",()=>{
  const p={},w={x:-36.16,z:-91,walking:false,rot:2.43},hero={x:-36.1,z:-91};
  for(const hz of [-91,-91.867,-90.484]){
    if(hz!==-91){hero.x=-37.077;hero.z=hz;}
    for(let n=0;n<56;n++){
      const {x,z}=p;
      assert.equal(winchPose(p,w,true,true,hero,.02),p);
      if(x) assert.ok(Math.hypot(p.x-x,p.z-z)<.045);
      assert.ok(boomY(p.x,p.z)>.45&&!streamBlocked(p.x,p.z,true));
      assert.ok(Number.isFinite(p.angle));
    }
    assert.ok(!p.moving&&Math.hypot(hero.x-p.x,hero.z-p.z)>.98);
  }
  w.walking=true;
  for(let n=0;n<96;n++) {
    w.x+=.05;
    const {x,z}=p;
    winchPose(p,w,false,true,hero,.02);
    assert.ok(Math.hypot(p.x-x,p.z-z)<.08&&p.moving);
  }
  assert.ok(Math.abs(w.x-p.x)<.001);
});

test("Log boom • camera clears the controls around bends, including reduced motion",()=>{
  const run=course(),shot={},target={},point={};
  for(const quiet of [false,true]) for(const aspect of [.342,.411,.462,.49,.58,.657,.73,.88,1,1.008,1.28,1.47,1.76,2.3]){
    const portrait=aspect<=1;
    const f=Math.tan((portrait?20:17)*Math.PI/180);
    for(const count of [1,8,13,14,24,26,27,39,40,44,47,48]){
      const {per,rows,pitch,spacing}=timberRows(count);
      let fixed;
      for(let i=0;i<=140;i++){
        const t=i/140;
        followRaft(shot,target,run,t,count,aspect,quiet);
        const camera=portrait?shot.distP*Math.max(1,.49/aspect):shot.distL;
        const a=shot.pitch*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);
        const co=Math.cos(shot.yaw),sn=Math.sin(shot.yaw);
        if(quiet){
          fixed??=[camera,a,shot.yaw];
          assert.ok(camera===fixed[0]&&a===fixed[1]&&shot.yaw===fixed[2]);
        }
        for(let j=0;j<rows;j++){
          const q=run.pose(t,(j-(rows-1)*.5)*spacing,point),w=Math.min(per,count-per*j)*pitch;
          const P=Math.cos(q.rot),Q=Math.sin(q.rot);
          for(const dx of [-w*.5,w*.5]) for(const dz of [-.73,.73]) for(const top of [.072,.341]){
            const x=q.x+dx*P+dz*Q-target.x,z=q.z+dz*P-dx*Q-target.z;
            const X=x*co-z*sn,Z=x*sn+z*co,Y=top-shot.lookY;
            const D=(camera-Z*ca-Y*sa)*f;
            assert.ok(Math.abs(X)<.937*D*aspect && Math.abs(Y*ca-Z*sa)<.595*D);
          }
        }
      }
    }
  }
});

test("Log boom • the wake follows the angle and width of every row",()=>{
  const run=course();
  const fleet=Array.from({length:4},()=>({userData:{}}));
  const poses=new Float32Array(16),shape=new Float32Array(4);
  for(let count=1;count<=48;count++){
    const {rows,per,spacing,pitch}=timberRows(count);
    for(const quiet of [false,true]) for(const p of [0,.17,.477,.717,.94,1]){
      updateWakes(run,p,count,fleet,poses,shape,quiet);
      assert.equal(shape[3],rows);
      assert.equal(shape[0]>.0001,!quiet&&p>0&&p<1);
      for(let j=0;j<rows;j++){
        const q=run.pose(p,(j-(rows-1)*.5)*spacing);
        const tip=Math.min(per,count-j*per)*pitch*.5;
        assert.ok(Math.abs(shape[j+1===rows?2:1]-tip)<.0031);
        assert.deepEqual(q,fleet[j].userData);
        assert.ok(Math.hypot(q.x-poses[4*j],q.z-poses[4*j+1])<.000015);
        assert.ok(Math.abs(q.rot-Math.atan2(poses[4*j+2],poses[4*j+3]))<.00001);
      }
    }
  }
});

test("Log boom • every delivery ends on the saw and loads only one particle batch per blade",()=>{
  const run=course(),shot={},target={};
  for(const quiet of [true,false])for(const count of [8,24,48])for(const aspect of [.38,.613,.96,1.2,2.18]){
    followRaft(shot,target,run,1,count,aspect,quiet,quiet?.01:2.26);
    assert.ok(Math.hypot(target.x+46.47,target.z+72.74)<1e-5);
    assert.ok(shot.distL>14&&shot.distP>14);
  }
  for(const low of [true,false]){
    let spray=0,dust=0;
    const mill={},fx={spawn(n,x,y,z,b){if(b.shape) dust++;else spray++;}};
    for(let j=0;j<310;j++) millSpray(mill,fx,Math.PI*2*j/310,low,.21);
    assert.equal(spray,low?7:14);
    assert.equal(dust,6);
  }
});
