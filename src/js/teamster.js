// The teamster follows the road until the handles stop at the landing.
// Route and time are both projections of the existing crew simulation.
// None of the derived waypoints belong in a save.
import {stanceAt} from "./hardwood.js";
import {roadPose,liftTimes,roadHeight,wetTread,crewSites,crewEndpoint} from "./skidway.js";
import {DriverSight} from "./forwarder.js";
import {boomLog,boomWood} from "./boom.js";

const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const mix=(a,b,t)=>a+(b-a)*t;
const turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;
const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
const heading=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const beside=c=>({x:c.x+1.082*Math.sin(c.yaw),z:c.z+1.082*Math.cos(c.yaw)});

// A short acceleration and brake, with a constant walking pace in between.
function stride(t,r=.09) {
  t=clamp(t);
  return (t<r?.5*t*t/r:t>1-r?1-r-.5*(1-t)**2/r:t-.5*r)/(1-r);
}

// One visibility graph per grove. Leave room around even the cut stumps,
// since any of them can regrow before this crew returns to the road.
function paths(sites,landing,pad) {
  const nodes=[beside(landing)];
  for(const tree of sites) nodes.push({x:tree.x-tree.step.dx,z:tree.z-tree.step.dz});
  const radii=sites.map(p=>.153*p.size+pad);
  function clear(a,b) {
    const x=b.x-a.x,z=b.z-a.z,n=x*x+z*z||1;
    for(let i=0;i<sites.length;i++) {
      const u=sites[i].x-a.x,v=sites[i].z-a.z,t=clamp((x*u+z*v)/n);
      if((u-t*x)**2+(v-t*z)**2<radii[i]**2) return false;
    }
    return true;
  }
  for(let i=0;i<sites.length;i++) {
    const r=radii[i]*1.09;
    for(let j=0;j<8;j++) {
      const p={x:sites[i].x+r*Math.sin(j*Math.PI/4),z:sites[i].z+r*Math.cos(j*Math.PI/4)};
      if(clear(p,p)) nodes.push(p);
    }
  }
  // Reach all the work positions in one search. A small penalty for turns
  // also avoids collecting nearly collinear corners along a straight path.
  const costs=new Float64Array(nodes.length).fill(Infinity),seen=new Uint8Array(nodes.length);
  const prev=new Int16Array(nodes.length).fill(-1);
  costs[0]=0;
  let needed=sites.length;
  while(needed) {
    let best=Infinity,i=-1;
    for(let j=0;j<nodes.length;j++) if(!seen[j] && costs[j]<best) {best=costs[j];i=j;}
    if(i<0) break;
    seen[i]=1;
    if(i>0 && i<=sites.length) needed--;
    for(let j=1;j<nodes.length;j++) if(!seen[j]) {
      const d=distance(nodes[i],nodes[j]),cost=best+d+.038;
      if(cost<costs[j] && clear(nodes[i],nodes[j])) {
        costs[j]=cost;prev[j]=i;
      }
    }
  }
  for(let i=0;i<sites.length;i++) {
    const tree=sites[i];
    if(tree.trip || (prev[i+1]<0 && pad>0)) continue;
    const points=[];
    for(let j=i+1;j>0;j=prev[j]) points.unshift(nodes[j]);
    points.unshift(nodes[0]);
    let length=0;
    const track=[];
    for(let j=1;j<points.length;j++) {
      const a=points[j-1],b=points[j],d=distance(a,b);
      if(d<.0001) continue;
      track.push({a,b,start:length,end:length+d,d,yaw:heading(a,b)});
      length+=d;
    }
    tree.trip={track,length,pad,angle:tree.step.angle,tree};
  }
}

export function groveSites(index,count=crewSites[index].stems,endpoint=crewEndpoint) {
  const {yard}=endpoint(index,0);
  const points=Array.from({length:count},(_,tree)=>{
    const [x,z]=endpoint(index,tree).target;
    const v=Math.sin(x*127.1+z*311.7)*43758.5453,seed=v-Math.floor(v);
    return {x,z,y:roadHeight(x,z)-.008,yaw:seed*6.28,size:(.83+seed*.27)*(index===0||index===3?1.37:1)};
  });
  for(let j=0;j<count;j++) points[j].step=stanceAt(points,j,yard);
  return points;
}

export function plotGrove(sites,index) {
  const landing=roadPose(index,1);
  for(const pad of [.257,.221,.19,.14,0]) {
    paths(sites,landing,pad);
    if(sites.every(p=>p.trip)) break;
  }
}

function walk(trip,d,back) {
  const path=trip.track;
  let i=0;
  while(i+1<path.length && d>path[i].end) i++;
  const {a,b,d:span,start,end,yaw}=path[i];
  const u=clamp((d-start)/span);
  // Start turning a few steps before a corner without rounding the
  // position into the bark. Blend to the axe stance at the last step.
  const prev=path[i-1]?.yaw??yaw,next=path[i+1]?.yaw??yaw;
  const fade=Math.min(.17,span*.5);
  let angle=turn(prev,yaw,.5+.5*ease((d-start)/fade));
  angle=turn(angle,next,.5*ease(1-(end-d)/fade));
  return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),angle:angle+(back?Math.PI:0)};
}

export function handPose(crew,index,trip,fastAxle=false) {
  const seconds=liftTimes[index],t=crew.elapsed||0;
  const back=crew.phase==="haul",atTree=crew.phase==="cut";
  const out=crew.phase==="out",waiting=crew.phase==="wait";
  const length=trip?.length||0;
  const stepTime=Math.max(1.48,Math.min(seconds*.218,(length+.85)/3.12));
  const park=seconds*.52-stepTime;
  // A forged axle speeds up hauling, while tree regrowth and the fall
  // always use unaccelerated field time. Wait for the actual impact.
  const fell=fastAxle?1.5625:1.28,walkTime=length/1.9+.36,load=fell+walkTime,home=load+1.08,finish=seconds-1.28;
  const leg=out?stride(t/park):atTree?1:back?1+stride((t-home)/(finish-home)):waiting?2:0;
  const unload=back && crew.canUnload!==false?ease((t-finish)/1.28):0;
  const cart=roadPose(index,leg,crew.cargo,unload);
  const grip=beside(cart);
  const onFoot=!!trip && (atTree || out && t>=park || back && t<home);
  const pickup=back?ease((t-fell+.23)/.39):waiting?1:0;
  const transfer=back?ease((t-load)/.79):waiting?1:0;
  const carried=back && t>=fell-.23 && t<load+.79;
  const pulling=!onFoot && (out || back);
  let x=grip.x,z=grip.z,angle=cart.yaw,step=0,speed=0;
  if(onFoot) {
    const u=out?(t-park)/stepTime:back?1-(t-fell)/walkTime:1;
    step=length*stride(u);
    const here=walk(trip,step,back);
    x=here.x;z=here.z;
    const focus=back?1-ease((t-.53)/.71):ease((u-.85)/.15);
    angle=turn(here.angle,trip.angle,focus);
    if(out) angle=turn(cart.yaw,angle,ease((t-park)/.33));
    if(back) {
      angle=turn(angle,cart.yaw+Math.PI,ease((t-load+.48)/.44));
      angle=turn(angle,cart.yaw,ease((t-load-.65)/.43));
    }
    if(!atTree) speed=Math.min(1,Math.min(u,1-u)/.09)*length/(.91*(out?stepTime:walkTime));
  } else if(pulling) {
    const u=back?(t-home)/(finish-home):t/park;
    const arc=cart.leg>0?cart.drive/cart.leg:0;
    speed=Math.min(1,Math.min(u,1-u)/.09)*arc/(.91*(out?park:finish-home));
  }
  return {cart,x,z,angle,step,trip,onFoot,pulling,carried,transfer,pickup,
    speed:Math.max(0,speed),atTree,leg,unload,back,falling:back&&t<fell};
}

const axle=.319,track=.529;
const liftArm=t=>.323*Math.sin(t*Math.PI);

function carriage({Batch,rod},close) {
  const b=new Batch(),oak="#935c34",edge="#dcad73",iron="#41484a",bolt="#b6b1a1";
  b.box(0,.3,0,1.158,.054,.072,iron);
  for(const z of [-.467,0,.467]) b.box(0,.334,z,.849,.092,.088,"#63442f");
  for(let i=0;i<6;i++) {
    const x=(i-2.5)*.14;
    b.box(x,.396,0,.135,.049,1.284,i%3===0?"#b88453":i%2?oak:"#bc8a55");
    if(close) {
      b.box(x+.062,.421,-.046,.004,.002,1.165,edge);
      for(let j=0;j<4;j++) {
        const u=x-.051+.024*j,z=.36*Math.sin(i*5+j);
        b.face([u,.421,z-.127],[u+.005,.421,z+.125],[u-.003,.421,z+.09],"#79472e",.85);
      }
    }
  }
  for(const q of [-1,1]) {
    const x=.319*q;
    // Continuous ash shafts, leather winding, flared ends.
    b.box(x,.326,-.069,.067,.078,1.209,"#765033");
    rod(b,[x,.33,.463],[x,.446,1.033],.052,.036,oak,6);
    rod(b,[x,.414,.88],[x,.474,1.226],.032,.033,"#4c362a",7);
    rod(b,[x,.474,1.226],[x,.48,1.265],.045,.038,edge,7);
    if(close) for(let k=0;k<5;k++) {
      const z=.974+k*.06,y=.431+.0105*k;
      rod(b,[x,y,z],[x,y+.002,z+.012],.036,.036,k%2?"#9b7247":"#c89764",6);
    }
    b.box(q*.409,.477,0,.045,.111,1.346,"#956339");
    b.box(q*.409,.538,0,.044,.013,1.349,edge);
    for(const z of [-.492,.476]) {
      b.box(q*.413,.532,z,.061,.357,.081,"#714329",-.126*q);
      b.box(q*.432,.692,z,.066,.069,.088,iron,-.126*q);
      b.box(q*.422,.421,z,.054,.198,.083,iron);
      if(close) {
        for(const y of [.37,.467,.69]) {
          const x=q*(y>.6?.471:.455);
          rod(b,[x-.015*q,y,z],[x+.009*q,y,z],.018,.014,bolt,5);
        }
        b.box(q*.434,.477,z*.484,.007,.012,.37,"#74492b");
        b.box(q*.434,.509,z*.592,.006,.005,.228,"#d8a96a");
      }
    }
    if(close) {
      b.box(q*.431,.49,0,.014,.074,.208,"#345653");
      b.box(q*.445,.49,0,.013,.039,.155,"#e9c280");
      b.box(q*.332,.332,0,.089,.095,.147,iron);
      // Tie rail with a turned brass end.
      rod(b,[q*.431,.603,-.487],[q*.431,.603,.504],.026,.026,iron,6);
      rod(b,[q*.43,.603,.49],[q*.43,.603,.526],.032,.034,"#b9884f",7);
    }
  }
  b.box(0,.47,-.618,.803,.088,.051,"#835333");
  b.box(0,.512,-.618,.81,.013,.054,edge);
  const mesh=b.mesh(close?"Ash handcart · strapped frame":"Handcart · distance");
  mesh.castShadow=close;
  return mesh;
}

function wheel({Batch,rod},close) {
  const b=new Batch(),n=close?24:12;
  const p=(x,r,i)=>[x,r*Math.sin(i*2*Math.PI/n),r*Math.cos(i*2*Math.PI/n)];
  for(let j=0;j<n;j++) {
    const a=p(-.048,axle,j),c=p(.048,axle,j),d=p(.048,axle,j+1),e=p(-.048,axle,j+1);
    b.quad(a,c,d,e,j%5===2?"#514c42":"#353638");
    for(const side of [-1,1]) {
      const x=side*.048;
      b.quad(p(x,axle,j),p(x,axle,j+1),p(x,.257,j+1),p(x,.257,j),j%3?"#525251":"#454748");
      if(close) {
        const u=side*.05;
        b.quad(p(u,.291,j),p(u,.291,j+1),p(u,.25,j+1),p(u,.25,j),
          j%6===1?"#825b36":"#ab7541");
        b.quad(p(u,.307,j),p(u,.307,j+1),p(u,.298,j+1),p(u,.298,j),"#93928a");
        if(j%3===1) b.face(p(u+.003*side,.265,j),p(u+.003*side,.284,j-.12),p(u+.003*side,.284,j+.12),"#d8ba89");
      }
    }
    if(close) b.quad(p(-.049,.25,j),p(-.049,.25,j+1),p(.049,.25,j+1),p(.049,.25,j),"#70452b");
  }
  for(let j=0;j<n;j+=close?3:2)
    rod(b,p(0,.049,j),p(0,.266,j),.029,.017,j%2?"#a6734b":"#bb8756",close?6:4);
  rod(b,[-.083,0,0],[.083,0,0],.079,.079,"#6a4a2c",10);
  rod(b,[-.094,0,0],[.094,0,0],.06,.06,"#858681",10);
  if(close) {
    rod(b,[-.11,0,0],[.11,0,0],.036,.036,"#434747",6);
    for(const side of [-1,1]) rod(b,[.11*side,-.036,.009],[.11*side,.044,-.01],.009,.008,"#d0b686",4);
  }
  const m=b.mesh("Iron tyre · ash spokes");
  m.castShadow=false;
  return m;
}

function bundle({Batch,rod,timber,Attr},index) {
  const kind=["pine","birch","oak","spruce"][index],b=new Batch();
  const bark=["#a55e38","#f8e8ce","#775a42","#855237"][index];
  for(const [x,y,z,d] of [[-.12,.122,-.01,1.193],[.12,.123,.018,1.134],[0,.326,-.026,1.103]])
    boomLog(b,x,y,z,d,.119,kind,[bark]);
  const tie=[[0,.454],[.097,.411],[.229,.194],[.241,.106],[.192,.021],[.136,.004],
    [-.139,.004],[-.196,.023],[-.241,.109],[-.229,.191],[-.097,.412],[0,.454]];
  for(const z of [-.335,.335]) {
    for(let j=1;j<tie.length;j++) {
      rod(b,[...tie[j-1],z],[...tie[j],z],.014,.014,"#c49858",5);
      rod(b,[...tie[j-1],z+.021],[...tie[j],z+.021],.012,.012,"#816340",5);
    }
    b.box(0,.452,z+.011,.069,.03,.068,"#423f3a");
    b.box(0,.466,z+.011,.042,.008,.04,"#c69957");
  }
  return boomWood(b,"Bound billets · "+kind,timber,Attr);
}

export function makeCarts(parts) {
  const {Group,Instances,Matrix}=parts;
  const frames=[carriage(parts,false),carriage(parts,true)];
  const rims=[wheel(parts,false),wheel(parts,true)];
  return function create(index) {
    const root=new Group(),carrier=new Group(),grip=new Group();
    const body=frames[1].clone(),wheels=new Instances(rims[1].geometry,rims[1].material,2);
    const temp=new Matrix(),logs=bundle(parts,index),sight=new DriverSight();
    wheels.name="Independent wooden wheels";
    wheels.receiveShadow=true;
    root.name="Handcart · "+(index+1);
    carrier.add(root,logs);
    root.add(body,wheels);
    // Matrix transforms rotate around X. Both rims share this fixed bound.
    wheels.computeBoundingSphere();
    wheels.boundingSphere.center.set(0,axle,0);
    wheels.boundingSphere.radius=.74;
    let step=null,mark=-1;
    function paint(p,worker,quiet,ground,d,fx,origin,map,wake) {
      step=p;
      const c=p.cart,near=d<15?1:0;
      body.geometry=frames[near].geometry;
      body.castShadow=!!near;
      wheels.geometry=rims[near].geometry;
      const sin=Math.sin(c.yaw),cos=Math.cos(c.yaw);
      const a=roadHeight(c.x-track*cos,c.z+track*sin),b=roadHeight(c.x+track*cos,c.z-track*sin);
      const pitch=Math.atan2((a+b)*.5-roadHeight(p.x,p.z),1.082);
      const y=(a+b)*.5+.003;
      root.position.set(c.x,y,c.z);
      root.rotation.set(p.onFoot?0:pitch,c.yaw,Math.atan2(b-a,track*2),"YXZ");
      for(let j=0;j<2;j++) {
        const x=(2*j-1)*track;
        const theta=(c.drive-x*(c.yaw-(index<2?0:Math.PI)))/axle;
        temp.makeRotationX(theta).setPosition(x,axle,0);
        wheels.setMatrixAt(j,temp);
      }
      wheels.instanceMatrix.needsUpdate=true;
      ground.set(c.x,c.z,sin,cos);
      // The skid surface already holds the water mask. Spend particles
      // only when a wheel crosses a wet texel close to the camera.
      const sample=Math.floor(c.drive*2.26);
      if(sample!==mark && p.pulling && near && !quiet && fx && map && p.speed>.61) {
        for(const s of [-1,1]) {
          const u=c.x+s*track*cos,v=c.z-s*track*sin;
          if(wetTread(map,u,v)) {
            fx.splash(origin.x+u,y+.047,origin.z+v,.51*(s*cos-sin),-.51*(s*sin+cos));
            wake?.impact(u,v,.76*p.speed);
          }
        }
      }
      mark=sample;
      const up=p.pickup,slide=p.transfer,drop=c.unload;
      logs.visible=c.load>0 && up>0 && drop<1;
      if(logs.visible) {
        const handX=p.x+Math.sin(p.angle)*.382,handZ=p.z+Math.cos(p.angle)*.382;
        const lift=quiet?0:Math.sin(slide*Math.PI)*.339+Math.sin(drop*Math.PI)*.462;
        const out=(index===1?1:-1)*drop*1.296;
        logs.position.set(mix(handX,c.x,slide)+out*cos,
          mix(roadHeight(p.x,p.z)+.045+.583*up,y+.429-drop*.415,slide)+lift,
          mix(handZ,c.z,slide)-out*sin);
        logs.rotation.set(-.063*(1-slide)*up,turn(p.angle+Math.PI*.5,c.yaw+Math.PI,slide),0,"YXZ");
        logs.scale.setScalar((.68+.32*slide)*(.39+.61*up)*(1-ease((drop-.91)/.09)));
      }
      worker.cartPull62=null;
      if(p.pulling) worker.cartPull62=root;
      else if(p.carried && slide<.7) {
        // The same IK targets as the handles, moved to the underside of
        // the rope loops. The worker's root is in world coordinates.
        grip.position.set(p.x-.734*Math.sin(p.angle),roadHeight(p.x,p.z)+.021+.206*up+liftArm(slide),
          p.z-.734*Math.cos(p.angle));
        grip.rotation.y=p.angle;
        grip.scale.x=.754;
        worker.cartPull62=grip;
      }
    }
    carrier.add(grip);
    const mask={
      blocks(bound,shape) {
        if(step?.onFoot) {
          const tree=step.trip.tree,o=carrier.parent.position;
          if(Math.abs(bound.x-o.x-tree.x)<.05 && Math.abs(bound.z-o.z-tree.z)<.05) return false;
        }
        return sight.blocks(bound,shape);
      }
    };
    function frame(camera,worker) {
      sight.start(camera);
      worker.updateWorldMatrix(true,false);
      sight.include(worker.matrixWorld,-.431,-.04,-.426,.431,1.75,.426);
      root.updateWorldMatrix(true,false);
      if(step?.step<2) sight.include(root.matrixWorld,-.67,0,-.71,.67,1.055,.7);
      if(logs.visible) {
        logs.updateWorldMatrix(false,false);
        sight.include(logs.matrixWorld,-.29,0,-.627,.29,.478,.627);
      }
      return mask;
    }
    return {carrier,root,wheels,logs,frame,paint};
  };
}
