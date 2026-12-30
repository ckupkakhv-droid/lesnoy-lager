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
    z:mix(z+.26*off,-94.714+(z+95)*.37,inside)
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

// Pigment remains in the rock. Use the cut surface and the same mineral
// tile in the arch and the drift so the stone never slides as you move.
export const rockFace = `
float stained=smoothstep(.03,.14,diffuseColor.r-diffuseColor.b);
vec3 stoneTone=mix(vec3(.637,.74,.886),vec3(1.13,1.08,1.02),.23+.72*fleck188);
diffuseColor.rgb*=mix(stoneTone,vec3(1.03,1.03,.99),stained);
`;
// Footprints, scree, contact shadows under the sleepers, worker and cart.
// A single existing shader for all levels, including devices without shadows.
export const mineFloor = `
vec2 yard=p188.xz;
float wash=groundNoise(yard*.44);
float trailCurve=abs(yard.y+95.+.69*(wash-.47)+.32*(n188-.5)+.23*(fleck188-.5));
float border=1.-smoothstep(1.21,2.24,trailCurve);
vec3 meadow=mix(vec3(.14,.211,.075),vec3(.244,.265,.123),wash);
float pad=max(pad192,emb188*.7);
vec3 trailBase=mix(meadow,mix(diffuseColor.rgb,soil188,.89),max(pad,border));
vec3 clay=pathWatercolour(yard,trailBase,wash,n188);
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
const veinColours = ['#64483e','#885840','#9b6b46','#6e4841','#bd9368'];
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
  // Fallen fragments stay on either side of the clear track.
  for(let i=0;i<38;i++) {
    const d=i%2?1:-1,r=.07+.18*(.5+.5*Math.sin(i*1.23));
    const x=-55.1-(i*.527%5.9);
    const z=-95+d*((d>0?1.18:1.35)+.115*Math.sin(i*3.35));
    mineral(b,x,.012,z,r*1.23,r*.92,r,i,i%5===0);
  }
  for(let i=0;i<12;i++)
    mineral(b,-60.72+.14*Math.cos(i),.031,-96.45+.276*i,.49,.16+.34*(1+Math.cos(i*3.6)),.42,i,i%5===0);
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
      const a=[x+.128-r,.034,z-r],c=[x+.15+r,.034,z],d=[x+.121,.034,z+r],e=[x+.14,r*.73+.043,z-.019];
      const tone=j===0?'#5c5451':'#857969';
      b.face(a,c,e,tone);b.face(d,a,e,tone,.83);b.face(c,d,e,tone,.779);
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
  // The rockfall is deep enough to obscure the operating face. Rest the
  // smaller fragments on a solid wedge so none float in the opening.
  for(let i=0;i<5;i++) {
    const z=-96.22+i*.607;
    mineral(b,-55.127,.017,z,.912,1.23+.57*Math.sin(.84*i),.812,i);
    mineral(b,-55.97,.012,z,1.085,1.85+.975*Math.sin(.79*i),.845,i+7);
    mineral(b,-54.619,.011,z,.504,.72+.18*Math.sin(i),.576,i+3);
  }
  for(const s of [-1,1]) {
    const diagonal=(h,width)=>[-53.817+.167*(s===1),h,-95+s*(h-.97)*1.32+width];
    b.quad(diagonal(.136,-.14),diagonal(.136,.14),diagonal(1.81,.14),diagonal(1.81,-.14),'#b28552');
    for(const y of [.374,1.318]) {
      const [x,h,z]=diagonal(y,0);
      b.box(x+.02,h,z,.064,.057,.063,'#403c38');
    }
  }
  // An enamel warning triangle reads from the road in either language.
  const mark=(x,y,r,c)=>b.face([x,y+r,-95],[x,y-r,-95-r*1.18],[x,y-r,-95+r*1.18],c);
  mark(-53.595,1.01,.471,'#423633');
  mark(-53.588,.989,.363,'#eeb444');
  b.box(-53.563,.996,-95,.067,.273,.077,'#422f29');
  b.box(-53.563,.771,-95,.068,.084,.085,'#422f29');
  return b.mesh("Stone Pass · boarded entrance and survey stakes");
}

// Exchange the pick for a compact air hammer as soon as the first
// shipyard drill kit is bought. Each upgrade adds a visible brass sleeve.
export function passPick(b,rod,level=0) {
  if(level>0) {
    const steel="#496064",bronze="#ca944d",yellow="#c77c29",rubber="#322d2c";
    const turn=(u,v,r,t,col,n=8)=>rod(b,[0,u,0],[0,v,0],r,t,col,n);
    turn(-.146,.146,.039,.037,rubber);
    // Transverse hand grips behind the hot cylinder. These locations
    // are shared with braceHammer below.
    rod(b,[0,0,-.208],[0,0,.208],.024,.024,steel);
    for(const side of [-1,1]) {
      rod(b,[0,0,side*.067],[0,0,side*.215],.038,.036,rubber);
      rod(b,[0,0,side*.21],[0,0,side*.227],.04,.039,bronze);
      rod(b,[0,0,side*.081],[0,.122,side*.06],.02,.024,bronze,5);
    }
    b.box(0,.172,0,.196,.181,.18,yellow);
    b.box(0,.276,0,.134,.04,.143,steel);
    b.box(0,-.153,0,.163,.096,.134,steel);
    for(const s of [-1,1]) {
      b.box(s*.085,.132,.093,.019,.132,.031,bronze);
      rod(b,[s*.066,-.139,0],[s*.17,.142,.006],.017,.024,rubber,5);
    }
    turn(.296,.513,.083,.073,steel);
    for(let i=0;i<level;i++) turn(.315+i*.064,.349+i*.064,.091,.088,bronze);
    turn(.509,.564,.065,.037,"#84887b");
    turn(.564,.745,.03,.004,"#c0c3ab",6);
    b.box(0,.165,-.095,.138,.101,.022,steel);
    for(let i=0;i<3;i++) b.box(0,.13+i*.033,-.112,.105,.015,.013,rubber);
    const tool=b.mesh("Stone Pass · brass-sleeved power hammer "+level);
    tool.castShadow=tool.visible=false;
    return tool;
  }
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

export function fitHammer(b,rod,level) {
  const brass="#d6aa5e",black="#45413a",teal="#375456";
  // A pair of oil accumulators beside the driven ram.
  for(const side of [-1,1]) {
    const dz=.253*side;
    rod(b,[.042,.565,dz],[.042,1.15,dz],.077,.074,teal);
    rod(b,[.042,.536,dz],[.042,.62,dz],.098,.097,brass);
    rod(b,[.042,1.125,dz],[.042,1.224,dz],.083,.076,black);
    rod(b,[.042,1.224,dz],[.042,1.393,0],.025,.023,brass,5);
  }
  rod(b,[0,1.167,0],[0,1.784,0],.137,.11,teal,10);
  rod(b,[0,1.781,0],[0,1.834,0],.164,.144,black);
  b.box(.172,1.021,0,.15,.29,.418,teal);
  for(let i=0;i<level;i++) {
    const a=1.276+i*.155;
    rod(b,[0,a,0],[0,a+.106,0],.156,.159,brass,10);
    b.box(.25,.919+i*.096,0,.032,.049,.289,brass);
  }
}

function forearms(actor,makeArms) {
  const rig=actor.char,arms=makeArms(rig);
  if(!arms) return;
  const links=[arms.right.upper,arms.right.lower,arms.left.upper,arms.left.lower];
  const original=links.map(joint=>joint.quaternion.clone());
  return {
    rig,arms,applied:false,
    release() {
      if(!this.applied) return;
      for(let i=0;i<4;i++) links[i].quaternion.copy(original[i]);
      this.applied=false;
    },
    place(tool,solve) {
      for(let i=0;i<4;i++) original[i].copy(links[i].quaternion);
      tool.updateWorldMatrix(true,false);
      for(let side=-1;side<=1;side+=2) {
        const p=arms.target.set(0,0,.14*side).applyMatrix4(tool.matrixWorld);
        const hand=side===1?arms.left:arms.right;
        solve(arms,hand,p.x,p.y,p.z);
      }
      this.applied=true;
    }
  };
}

function braceHammer(actor,tool,aim,swing,state,t,elapsed,makeArms,solve) {
  if(actor.minerGrip?.rig!==actor.char) actor.minerGrip=forearms(actor,makeArms);
  const grip=actor.minerGrip;
  if(!grip) return;
  const weight=ease(t*5)*ease((1-t)*5);
  const drive=ease((t-.19)/.31)*(1-ease((t-.76)/.21));
  const push=drive*Math.sin(elapsed*93)*.015;
  const angle=mix(actor.char.body.rotation.y,aim,ease(t*3));
  const dist=Math.hypot(swing.x-state.x,swing.z-state.z);
  const extension=Math.max(.19,Math.min(.367,dist-.689));
  const reach=.216*(1-drive)+extension*drive+push;
  const y=.744+.043*drive-.105*(1-weight)+push*.25;
  tool.position.set(state.x+Math.sin(angle)*reach,y,state.z+Math.cos(angle)*reach);
  tool.rotation.set(Math.PI/2+.24*(1-drive)-push,angle,0,"YXZ");
  tool.rotateY(Math.PI/2);
  tool.scale.setScalar(.69+.31*weight);
  tool.visible=weight>.01;
  if(tool.visible) grip.place(tool,solve);
}

export function posePick(view,actor,state,elapsed,quiet,makeArms,solve) {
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
  if(swing.level && makeArms && solve)
    return braceHammer(actor,pick,aim,swing,state,t,elapsed,makeArms,solve);
  const yaw=aim+.35*power-.38*fall;
  const tilt=.49+1.23*power-1.94*fall+.6*tail;
  pick.rotation.set(Math.PI/2-tilt,yaw,0,"YXZ");
  pick.rotateY(Math.PI/2);
  pick.scale.setScalar(Math.min(1,t*8,(1-t)*8));
  pick.visible=true;
}

// The same easing function drives the wagon and its tracking shot.
export function followOreCart(shot,target,travel,aspect) {
  const turn=ease((travel-.39)/.56);
  const dock=ease((travel-.85)/.15);
  shot.centered=true;
  shot.yaw=1.27-.88*turn;
  shot.pitch=18+12*turn;
  shot.distP=3.92+1.36*turn+.77*dock;
  shot.distL=3.24+.64*turn+.66*dock;
  shot.lookY=.589;
  target.x=-57.1+8.6*travel+.32*dock;
  target.z=-95.71-.29*dock;
  // Look slightly down the line at very tall aspect ratios. The lens
  // stays inside the opening even on the way back under the lintel.
  if(aspect<.49) shot.yaw+=(.49-aspect)*.64*(1-turn);
}
export const foundry={x:-46.48,z:-98.45};
export function followCasting(shot,target,fraction,calm,site=foundry) {
  shot.centered=true;
  shot.yaw=.59-(calm?0:.35*ease(fraction));
  shot.pitch=27;
  shot.distP=7.21;
  shot.distL=5.59;
  shot.lookY=.93;
  target.x=site.x+.12;
  target.z=site.z+.17;
}
export function heatPhase(fraction) {
  const rise=ease((fraction-.05)/.23),fall=ease((fraction-.61)/.19);
  const pour=ease((fraction-.2)/.08)*(1-ease((fraction-.58)/.09));
  return {tilt:rise-fall,pour,fill:ease((fraction-.24)/.42),
    heat:ease((fraction-.24)/.04)*(1-ease((fraction-.63)/.32))};
}
