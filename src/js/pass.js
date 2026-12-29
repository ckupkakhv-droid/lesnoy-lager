// Stone Pass runs east to west. Frame the timber arch from its open
// side, then keep the lens *below* the lintels as the player walks in.
// Derive the pose from the actor's position, not frame rate. A second
// time filter here used to leave the lens inside the roof after a sprint.
const ease = t => (t=Math.min(1,Math.max(0,t)), t*t*(3-2*t));
const mix = (a,b,t) => a+(b-a)*t;

export function passCamera(x,z,portrait,aspect,survey,scale) {
  if (x>=-43 || x < -61 || Math.abs(z+95)>=8) return null;
  const lane = ease((8-Math.abs(z+95))/5.8);
  const approach = ease((-x-43)/9)*lane;
  const inside = ease((-x-51.2)/4.3)*lane;
  const turn = ease((-x-46.3)/8.5)*lane;
  const wide = Math.min(1.31, Math.max(1,.51/aspect));
  // The hero walks beside the moving ore car. Keep the tracks in view
  // even when standing against the fence on the left of the drift.
  const side = portrait ? 1.53 : .86;
  const off = (1-inside)*approach*side;
  const zoom = Math.max(.76,Math.min(1.4,scale));
  const span = (portrait ? 15.55*wide : 14.6)*zoom*(1+survey*.17);
  const distance = (portrait ? 6.05*wide : 5.57)*Math.min(1.28,zoom*(1+survey*.18));
  return {
    weight:approach, turn,
    yaw:mix(.72*approach,1.56,turn),
    pitch:mix(50-15*approach,10.8,inside),
    lookY:mix(.63+.18*approach,1,inside),
    distance:mix(span,distance,inside),
    x:x-off-.16*inside,
    z:mix(z+.26*off,-94.89+(z+95)*.4,inside)
  };
}

// Rotate only the user's joystick or keys. Pathfinding already sends
// world-space velocities and must continue to reach the original point.
export function viewInput(input,yaw) {
  if (!yaw || !(input.x || input.y)) return input;
  const c=Math.cos(yaw), s=Math.sin(yaw);
  return {x:c*input.x-s*input.y, y:s*input.x+c*input.y};
}

export function passGround(x,z) {
  return x<-43 && x>-60 && Math.abs(z+95)<2.4 ? .043*ease((-x-43)/2) : 0;
}

// Warm rust-coloured seams are split by cool basalt. Use the same
// deterministic hash as the cut stone, so the colour holds as you move.
export const rockFace = `
vec2 bedding=vec2(p188.x*.88+p188.z,p188.y+.17*p188.x-.08*p188.z);
float greyVein = abs(fract(bedding.y*.74+.48*n188+.16*fleck188)-.5);
float hematite = (1.-smoothstep(.012,.065,greyVein))*smoothstep(.34,.71,n188);
vec3 stoneTone=mix(vec3(.48,.62,.78),vec3(.99,1.,.96),.28+.62*fleck188);
float proximity = (1.-smoothstep(.28,2.4,abs(p188.z+95.))) * (1.-smoothstep(-58.,-53.2,p188.x));
diffuseColor.rgb*=stoneTone;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.41,.146,.044),hematite*(.15+.56*proximity));
diffuseColor.rgb*=1.-.41*proximity;
`;
// Footprints, scree, contact shadows under the sleepers, worker and cart.
// A single existing shader for all levels, including devices without shadows.
export const mineFloor = `
vec2 yard=p188.xz;
float wash=groundNoise(yard*.44);
vec3 clay=pathWatercolour(yard,diffuseColor.rgb,wash,n188);
float nearRail=contact(yard,vec2(-52.80,-95.71),vec2(4.78,.26),.34);
float slat=1.-smoothstep(.023,.16,abs(fract((yard.x+57.4)/.42+.5)-.5)*.42);
float depot=contact(yard,vec2(-47.84,-96.71),vec2(1.86,.42),.46);
float gantry=contact(yard,vec2(-46.85,-91.60),vec2(1.78,1.24),.83);
float mouth=contact(yard,vec2(-54.1,-95.),vec2(.34,1.7),1.02);
float hollow=1.-smoothstep(-55.3,-53.37,yard.x);
float shadow=max(max(depot*.53,nearRail*(.43+.32*slat))*passState.x,gantry*passState.y);
vec2 oreCart=(yard-vec2(passState.z,-95.71))*vec2(1.28,1.93);
shadow=max(shadow,passState.x*max(0.,1.-dot(oreCart,oreCart))*.89);
clay*=mix(vec3(.30,.34,.43), vec3(.91,.97,.94), 1.-hollow);
float warm=1.-smoothstep(.09,1.08,length((yard+vec2(57.6,94.9))*vec2(.33,.77)));
clay+=passState.x*(warm*vec3(.078,.039,.013)+mouth*vec3(.061,.026,.004));
clay*=1.-.14*mouth-.23*nearRail*(1.-n188)*passState.x;
diffuseColor.rgb=clay*(1.-shadow);
`;

// Model in world units. The material and draw calls are shared by all
// details in a batch and survive camera changes and mine improvements.
const rockColours = ['#41474c','#5b6264','#6c7270','#4d5254','#7d8074'];
const veinColours = ['#6c483e','#9e5e3a','#bc7b46','#7e4941','#e1b172'];
function mineral(b,x,y,z,rx,ry,rz,seed,ore=false) {
  const tones=ore?veinColours:rockColours;
  const bottom=[],top=[];
  for(let i=0;i<6;i++) {
    const t=i*Math.PI/3+seed*3.13;
    const c=Math.cos(t)*rx,s=Math.sin(t)*rz;
    const r=.77+.24*Math.cos((i+seed)*4.21);
    bottom.push([x+r*c,y-ry*.25,z+r*s]);
    top.push([x+.69*r*c+rx*.16,y+ry*(.68+.21*Math.sin(t+seed)),z+.61*r*s]);
  }
  for(let i=0;i<6;i++) {
    const j=(i+1)%6;
    b.quad(bottom[i],bottom[j],top[j],top[i],tones[(seed+i)%5],.72+i*.065);
    b.face(top[i],top[j],[x+.09*rx,y+ry,z+.08*rz],tones[(seed+i+2)%5],1.22);
  }
}

export function seamAndScree(b) {
  // Recesses in front of the drill leave the ram and bit free to move.
  for(let i=0;i<13;i++) {
    const left=i%2 ? -1 : 1, t=i>>1;
    const x=-58.28-(t%4)*.89;
    const z=-95+left*(1.46+(t%4)*.119);
    mineral(b,x,.02+(t>3?.39:0),z,.55,.72+.26*Math.cos(i),.42,i,i%3===0);
    mineral(b,x+.05,1+(t>3?.32:.12),z+left*.17,.46,.54+.21*Math.cos(i*3),.34,i+1,i%4!==0);
  }
  // A low outcrop in the range of the pick, just below the rail braces.
  for(let j=0;j<6;j++) {
    mineral(b,-58.56+.435*(j%3),.15+.41*(j/3|0),-93.61,.39,.66+.14*Math.cos(j),.345,j+4,j>1);
  }
  for(let j=0;j<13;j++) {
    const z=-95+(j%5-2)*.74;
    mineral(b,-61.34-.18*Math.sin(j),-.1+.81*(j/5|0),z,.66,1.02,.68,j,j%6<2);
  }
  for(let i=0;i<28;i++) {
    const k=i*Math.PI*.84;
    const x=-54.28+.08*i+Math.sin(k)*.16;
    const z=-95+(i%2===0?-1:1)*(1.81+Math.abs(Math.cos(k))*1.02);
    const r=.1+.18*(.5+.5*Math.cos(i*2.7));
    mineral(b,x,.03,z,r*1.35,r*.94,r,i,i%8===0);
    for(let j=0;j<5;j++) {
      const t=k+j*2.4;
      const a=x+.32*Math.sin(t),c=z+.26*Math.cos(t);
      b.face([a-.045,.04,c],[a+.026,.04,c+.033],[a+.105*Math.cos(t),.11+.17*r+.09*Math.sin(t),c+.092*Math.sin(t)],
        ['#71814e','#9a9d55','#677e53','#a7ae68','#81955c'][j]);
    }
  }
}

export function railDetails(b,rod) {
  // A low bronze shoe and a bolt at each timber joint, not flat paint.
  for(let row=0; row<3; row++) {
    const x=[-54.1,-56.8,-59.3][row];
    for(const side of [-1,1]) {
      const z=-95+side*(row?1.43:1.53);
      b.box(x+.138,2.53,z,.026,.34,.277,'#41494a');
      b.box(x+.148,2.695,z-side*.11,.044,.202,.43,'#505956');
      for(const y of [2.431,2.68]) rod(b,[x+.162,y,z],[x+.2,y,z],.034,.03,'#d7ad6e',6);
      b.box(x+.14,1.16,z,.032,.105,.27,'#695443');
      if(!row) {
        b.box(x+.148,1.32,z,.043,.19,.272,'#b99552');
        for(let i=0;i<3;i++) {
          const delta=(i-1)*.105;
          b.quad([x+.172,1.228,z+delta-.05],[x+.172,1.228,z+delta+.002],
            [x+.172,1.411,z+delta+.057],[x+.172,1.411,z+delta+.005],'#383832');
        }
      }
    }
    for(const side of [-1,1]) {
      const z=-95+side*1.1;
      rod(b,[x+.14,2.57,z],[x+.14,2.57,z-side*.076],.074,.072,'#333f43',6);
    }
  }
  for(let i=0;i<22;i++) {
    const x=-57.34+i*.418;
    for(const side of [-1,1]) {
      const z=-95.71+side*.252;
      b.box(x,.12,z,.114,.019,.192,'#393c39');
      b.box(x,.139,z+side*.075,.043,.039,.04,'#9b9180');
    }
    for(let j=0;j<3;j++) {
      const r=.026+.037*Math.abs(Math.cos(i*3.4+j));
      const z=-95.71+Math.sin(i*3.43+2.2*j)*.6;
      b.face([x+.092,.048,z-r],[x+.16+r,.048,z],[x+.155,r+.043,z+r],j===0?'#5c5451':'#9e8f7a');
    }
  }
  // Telegraph wire mounted clear of the track under the roof.
  for(let j=0;j<2;j++) {
    const from=j ? -56.8 : -54.1;
    for(let i=0;i<6;i++) {
      const at=t=>[from-2.65*t,2.36-.19*Math.sin(Math.PI*t),-96.29];
      rod(b,at(i/6),at((i+1)/6),.017,.017,'#252f2e',5);
    }
  }
}

export function braceGate(b) {
  // Planks span the future opening and are dismantled during the build.
  for(const z of [-96.23,-93.77]) {
    b.box(-54.05,.82,z,.205,1.63,.18,'#714931');
    b.box(-54.05,1.61,z,.232,.085,.202,'#c79854');
    b.box(-54.05,.19,z,.253,.34,.238,'#3e4d4e');
  }
  for(let i=0;i<3;i++) {
    const y=.38+i*.46;
    b.box(-53.918,y,-95,.121,.254,2.96,i===1?'#8f5b39':'#99663f');
    for(let j=0;j<10;j++) {
      const z=-96.38+j*.28;
      b.quad([-53.853,y-.101,z],[-53.853,y-.101,z+.116],[-53.853,y+.101,z+.239],[-53.853,y+.101,z+.123],
        i===2?'#fcc251':'#705243');
    }
  }
  for(let i=0;i<10;i++) mineral(b,-55.06-(i%3)*.51,.02+(i>5?.53:0),-95+(i%5-2)*.57,.54,.79,.51,i);
  return b.mesh("Stone Pass · boarded entrance and survey stakes");
}

export function hopperMetal(b) {
  for(const z of [-.266,.266]) {
    b.box(0,.538,z,1.038,.052,.043,'#796044');
    for(const x of [-.416,.416]) {
      b.box(x,.631,z,.063,.224,.057,'#394545');
      b.box(x,.661,z*1.123,.042,.044,.03,'#d8a654');
    }
  }
  for(const x of [-.513,.513]) {
    b.box(x,.645,0,.026,.068,.42,'#ead384');
    for(const z of [-.161,.161]) b.box(x*1.016,.645,z,.022,.075,.061,'#564838');
  }
}

export function passPick(b,rod) {
  // Local +Y along the haft. Origin sits in the middle of the right fist.
  rod(b,[0,-.214,0],[0,.572,0],.024,.033,'#b57841',8);
  rod(b,[0,-.135,0],[0,.112,0],.027,.031,'#513a2b',8);
  rod(b,[0,.432,0],[0,.523,0],.036,.039,'#ddb56e',8);
  b.box(0,.543,0,.117,.102,.107,'#455158');
  for(const side of [-1,1]) {
    rod(b,[0,.54,0],[side*.164,.514,0],.064,.042,'#697c83',6);
    rod(b,[side*.164,.514,0],[side*.291,.439,0],.043,.005,'#bdc9c7',6);
  }
  const mesh=b.mesh("Stone Pass · ranger’s iron pick");
  mesh.castShadow=false;
  mesh.visible=false;
  return mesh;
}

export function posePick(view,actor,state,elapsed,quiet) {
  const pick=view.pick;
  pick.visible=false;
  const swing=view.swing;
  if (!swing) return;
  const hero=actor.char;
  if (!hero || elapsed>.78 || state.speed>.72 || state.down) {
    view.swing=null;
    return;
  }
  if (quiet) return;
  if (swing.owner!==hero) {
    swing.owner=hero;
    swing.fist=hero.skinMesh?.skeleton.bones.find(b=>b.name==="FistR");
  }
  if (!swing.fist) return;
  swing.fist.getWorldPosition(pick.position);
  const t=elapsed/.78;
  const aim=Math.atan2(swing.x-state.x,swing.z-state.z);
  const power=ease((t-.05)/.33);
  const fall=ease((t-.38)/.245);
  const tail=ease((t-.63)/.37);
  const yaw=aim+.35*power-.38*fall;
  const tilt=.49+1.23*power-1.94*fall+.6*tail;
  pick.rotation.set(Math.PI/2-tilt,yaw,0,"YXZ");
  pick.rotateY(Math.PI/2);
  pick.scale.setScalar(Math.min(1,t*8,(1-t)*8));
  pick.visible=true;
}
