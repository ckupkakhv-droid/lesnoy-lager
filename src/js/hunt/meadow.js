// All fixed objects share the verge's bark atlas, light and contact map.
// No extra lights, render targets or meshes per obstacle.
import {placeX,placeZ} from "./herd.js";
import {fallen,finish} from "./riverside.js";

function fireweed(b,x,z,seed,snow) {
  const stem=snow?"#a97546":"#5f8237";
  for(let j=0;j<4;j++) {
    const angle=j*2.4+seed,h=(.61+.17*Math.sin(j*27+seed));
    const u=Math.cos(angle),v=Math.sin(angle);
    const at=(y,k=0,q=0)=>[x+u*(.1+.132*y+k)+q*v,y*h,z+v*(.1+.132*y+k)-u*q];
    b.face(at(0),at(0,.025),at(1.08),stem);
    for(let a=0;a<4;a++) {
      const p=.13+a*.117,sign=a%2?1:-1;
      b.quad(at(p),at(p+.05,.09*sign,.031),at(p+.255,.23*sign),at(p+.04,.087*sign,-.052),a%2?"#488046":"#79a643");
      const y=.59+a*.119,r=.066-a*.008;
      const petal=a<2?"#cf3261":"#ff81ac";
      b.quad(at(y,.031),at(y+.061,.08*sign,r),at(y+.14),at(y+.054,.067*sign,-r),petal);
      b.face(at(y+.051,.1*sign,r),at(y+.19),at(y+.14,-.072*sign,-r),a%2?"#ffe2ac":"#ea467f");
    }
  }
  b.shade.mark(x-.085,z-.083,.6,.52,.57);
}
function stile(b,api,x,z,s,snow) {
  const peg=(a,h)=>{
    const base=b.ps.length/3;
    api.rod(b,[a,-.04,z],[a,h,z],.116,.093,"#905736",8);
    finish(b,base,.1);
    api.rod(b,[a,h,z],[a,h+.066,z],.1,.062,snow?"#fef9f3":"#f1bd75",8);
    for(let i=0;i<3;i++) api.rod(b,[a,h-.33+i*.052,z],[a,h-.29+i*.052,z],.108,.108,i===1?"#fff2bd":"#c77d27",8);
    b.shade.mark(a-.24,z-.17,.86,.23,.86,.62);
  };
  const a=x+1.06*s,c=a+2.35*s;
  peg(a,1.98);peg(c,1.14);
  const prev=b.ps.length/3;
  for(const y of [.36,.8]) b.box((a+c)*.5,y,z+.1,2.53,.156,.089,"#936238",-.056*s);
  finish(b,prev,.1);
  const point=(u,k)=>[a+s*u,1.883-.07*u-k,z+.09*Math.sin(u*6)];
  b.quad(point(.094,0),point(.45,0),point(.45,.466),point(.094,.466),"#f1a72c",1.13);
  b.face(point(.45,0),point(1,.21),point(.45,.466),"#e98112",1.08);
  b.face(point(.1,.18),point(.1,.26),point(.41,.22),"#ffeeb4");
  if(snow) for(const y of [.46,.91]) b.box((a+c)*.5,y,z+.102,2.53,.084,.109,"#e8f4fd",-.056*s);
}
export function funnel(b,api,stone,p,d,z0,low) {
  const snow=d.biome===3;
  for(let row=0;row<d.path.length;row++) {
    const z=placeZ(d,row+1);
    if(z<z0 || z>=z0+7.5) continue;
    for(let lane=0;lane<3;lane++) {
      const x=placeX(lane),v=d.path[row].cells[lane],code=d.n*5+lane+row*3;
      if(v==="#") {
        if((code+d.biome)%3===0) {
          fallen(b,x,z,1.71,.22,.36*Math.sin(code),snow,api);
          stone(b,x-.39,z-.36,.42,.38,.29,p.stone,snow?"#e3f4fe":"#b0a588",snow,6);
        } else {
          stone(b,x-.12,z,.71,.75+.24*Math.sin(code*2.13),.69,p.stone,snow?"#e9f5fc":p.edge,snow);
          stone(b,x+.48,z+.15,.364,.422,.43,p.stone,snow?"#e6f4fd":"#a5997f",snow,6);
          stone(b,x-.54,z+.43,.25,.179,.21,p.stone,snow?"#e5f5fe":p.edge,snow,5);
        }
        if(!low) for(let i=0;i<5;i++) {
          const u=x+.62*Math.sin(i+code),v=z+.62*Math.cos(i+code);
          for(let j=0;j<5;j++) {
            const a=Math.sin(j*3.78+code),h=.16+.15*Math.sin(i+code+2.91*j);
            b.face([u-.035,.01,v],[u+.034,.01,v+.015],[u+.16*a,h,v+.11*Math.cos(j)],p.tuft[j%4]);
          }
        }
      } else if(v==="*") {
        fireweed(b,x-.42,z-.05,code,snow);fireweed(b,x+.37,z+.11,code+.71,snow);
      } else if(row===d.path.length-1) {
        for(const s of [-1,1]) {
          stile(b,api,x,z-.46,s,snow);
          fireweed(b,x+1.4*s,z-.17,code,snow);
        }
      }
    }
  }
}
export function herdScene(scene,api,run,young,stage) {
  const aim=new api.Vec();
  for(const [i,animal] of young.entries()) {
    const scale=(run.def.kind==="moose"?.618:.682)-i*.094;
    animal.root.scale.set(scale,.084+scale,scale*.985);
    animal.root.visible=true;
    // Different gait phases also give both calves independent ear movement.
    animal.update(run.young[i],.213+.37*i,true);
    scene.add(animal.root);
  }
  let photo=false;
  function project(camera,focus,origin,aspect,r,dt,snap,beast,player) {
    const album=r.phase==="meadow"||r.phase==="finish";
    const portrait=aspect<.91;
    const small=stage.hudHeight<=520 && !portrait;
    const half=Math.max(small?2.59:2.04,2.45/aspect);
    const range=5.63;
    const fov=album?360/Math.PI*Math.atan(half/range):portrait?65:51;
    if(camera.fov!==fov || camera.aspect!==aspect) {
      camera.fov=fov;camera.aspect=aspect;camera.updateProjectionMatrix();
    }
    const aperture=Math.tan(fov*Math.PI/360);
    const {z}=r.target;
    if(album) {
      const lane=placeX(r.path.lane);
      const sign=lane>0?-1:1;
      aim.set(lane+sign*.11,.385*beast.height+(small?-.07:.06),z+1.18);
      origin.set(aim.x+sign*range*.29,aim.y+range*.289,aim.z+range*.913);
    } else {
      const pitch=portrait?.984:.824;
      const y=small?7.42:6.51;
      const range=Math.max(y,3.98/aspect)/aperture;
      const shift=portrait?1.79:small?1.47:1.21;
      aim.set(0,.23,z+shift);
      origin.set(0,.23+range*Math.sin(pitch),aim.z+range*Math.cos(pitch));
    }
    const cut=snap||r.calm||photo!==album;
    const factor=cut?1:1-Math.exp(-dt*13);
    photo=album;
    focus.lerp(aim,factor);
    camera.position.lerp(origin,factor);
    camera.lookAt(focus);camera.updateMatrixWorld();
    player.root.visible=!album;
    beast.root.visible=true;
  }
  function update(r,dt) {
    for(let i=0;i<2;i++) young[i].update(r.young[i],r.phase==="finish"?0:dt,r.calm);
  }
  function dispose() {
    for(const animal of young) animal.root.removeFromParent();
  }
  return {project,update,dispose};
}
