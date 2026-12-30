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

// The player can stand immediately behind the ore depot, a steep roof or
// the bunkhouse. Only fade the part of the building between the lens and
// the player. World shadows, other characters and guided shots are intact.
export function passSight(mat,focus) {
  const previous=mat.onBeforeCompile.bind(mat);
  const key=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+"-pass-sight";
  mat.onBeforeCompile=(s,renderer)=>{
    previous(s,renderer);
    s.uniforms.passFocus=focus;
    s.vertexShader=`varying vec3 passEye;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    passEye=mvPosition.xyz;`);
    s.fragmentShader=`varying vec3 passEye;
      uniform vec4 passFocus;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
    if(passFocus.w>.5 && passEye.z>passFocus.z-.69 && passEye.z<-.001){
      vec2 offset=passEye.xy*(passFocus.z/passEye.z)-passFocus.xy;
      float d=dot(offset*vec2(1.21,1.),offset*vec2(1.21,1.));
      if(d<1.28) {
        float mask=(1.-smoothstep(.52,1.28,d))*smoothstep(-.69,-.478,passEye.z-passFocus.z);
        float stipple=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.5625,.3125))+.03125);
        if(mask>stipple)discard;
      }
    }`);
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

// World-space pigments for the mine floor, river bank, and adjoining grass.
// The edges of these surfaces meet on a slight change of grade. Draw the
// same flecks and wheel ruts on either surface when crossing that line.
export const mineVerge=`
uniform vec4 sidingUse;
float spurLine(vec2 p, vec2 a, vec2 b) {
  vec2 axis=b-a,r=p-a;
  return length(r-axis*clamp(dot(r,axis)/dot(axis,axis),0.,1.));
}
vec3 vergePigment(vec2 p,float broad,float grit,float fleck) {
  vec3 field=mix(vec3(.135,.199,.069),vec3(.241,.266,.117),broad);
  float variation=.54*(broad-.49)+.47*(grit-.5)+.29*(fleck-.5);
  float damp=smoothstep(.43,.73,broad+.25*(grit-.55));
  field=mix(field,vec3(.091,.143,.056),.47*damp);
  vec3 mineral=mix(vec3(.213,.142,.081),vec3(.478,.393,.252),grit);
  float curve=abs(p.y+95.+.23*sin(p.x*.53)+.34*(broad-.5));
  float lane=(1.-smoothstep(.91,2.16,curve+variation))*sidingUse.x;
  float run=spurLine(p,vec2(-32.47,-95.),vec2(-24.8,-92.87));
  run=min(run,spurLine(p,vec2(-24.8,-92.87),vec2(-18.41,-88.43)));
  float branch=(1.-smoothstep(.43,1.46,run+variation))*sidingUse.x;
  float gravel=abs(p.y+102.4);
  float ballast=(1.-smoothstep(.63,1.76,gravel+variation))*sidingUse.y;
  float tow=spurLine(p,vec2(-46.39,-85.64),vec2(-34.13,-85.64));
  tow=min(tow,spurLine(p,vec2(-46.39,-85.64),vec2(-48.73,-88.24)));
  tow=min(tow,spurLine(p,vec2(-48.73,-88.24),vec2(-49.95,-94.89)));
  tow=min(tow,spurLine(p,vec2(-34.13,-85.64),vec2(-34.65,-91.)));
  float walk=(1.-smoothstep(.39,1.42,tow+variation))*sidingUse.x*sidingUse.z;
  float wheels=1.-smoothstep(.035,.23,abs(curve-.521+.09*(grit-.49)));
  float ruts=1.-smoothstep(.035,.191,abs(run-.462+.11*(grit-.53)));
  float worn=max(max(lane,branch),walk*.825);
  // The two handcart lanes continue into the yard pigment. No raised
  // strips or extra draws when the boom is built before the mine.
  float cart=spurLine(p,vec2(-18.10,-88.35),vec2(-25.25,-88.25));
  cart=min(cart,spurLine(p,vec2(-25.25,-88.25),vec2(-36.10,-91.)));
  cart=min(cart,spurLine(p,vec2(-37.4,-63.25),vec2(-44.1,-71.3))*1.25);
  if(p.x< -38.1 && p.y> -76. && p.y< -67.) {
    float route=spurLine(p,vec2(-45.68,-71.23),vec2(-43.96,-71.27));
    route=min(route,spurLine(p,vec2(-43.96,-71.27),vec2(-42.49,-72.52)));
    route=min(route,spurLine(p,vec2(-42.49,-72.52),vec2(-40.28,-72.73)));
    cart=min(cart,route);
  }
  float portage=(1.-smoothstep(.26,1.17,cart+variation))*sidingUse.z;
  worn=max(worn,portage);
  float tire=1.-smoothstep(.042,.137,abs(cart-.382-.116*(fleck-.48)));
  vec3 dust=mix(mineral,vec3(.458,.377,.238),.31);
  dust*=1.-.263*max(portage*tire,max(lane*wheels,branch*ruts));
  vec3 base=mix(field,dust,worn);
  vec3 rock=mix(vec3(.114,.093,.078),vec3(.492,.411,.32),fleck);
  base=mix(base,rock,ballast*.913);
  float silt=smoothstep(.54,.879,grit*.61+.39*fleck);
  base*=.953+.086*fleck+.079*silt;
  return base;
}
vec3 vergeGrass(vec2 p) {
  float a=groundNoise(p*.44),n=groundNoise(p*1.28),f=groundNoise(p*14.5);
  return pathWatercolour(p,vergePigment(p,a,n,f),a,n);
}
`;

export const northFields=`
  if(p.x< -14.67&&p.y< -62.1){
    float reach=smoothstep(14.67,17.79,-p.x)*smoothstep(62.1,64.38,-p.y);
    reach*=1.-smoothstep(109.7,121.,-p.y);
    vec3 grass=vergeGrass(p);
    float knees=contact(p,vec2(-45.75,-73.72),vec2(1.084,1.096),.594);
    grass*=1.-.46*knees*min(1.,sidingUse.w);
    diffuseColor.rgb=mix(diffuseColor.rgb,grass,reach);
  }
`;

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
    point(tool,solve,x,y,z,blend) {
      for(let i=0;i<4;i++) original[i].copy(links[i].quaternion);
      const {right}=arms,hand=tool.position;
      hand.set(mix(hand.x,x,blend),mix(hand.y,y,blend),mix(hand.z,z,blend));
      solve(arms,right,hand.x,hand.y,hand.z);
      right.fist.getWorldPosition(hand);
      this.applied=true;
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

// Only the rendered stance advances. Keep navigation, the camera and
// save coordinates fixed as the miner steps up to the ore and recoils.
function setStance(actor,state,swing,t) {
  const hit=swing.hit;
  if(!hit) return;
  const step=ease((t-.016)/.374)*ease((1-t)/.304);
  const root=actor.root.position;
  root.x+=step*(hit.x+(swing.level?.54:.584)-state.x);
  root.z+=step*(hit.z-(swing.level?.834:.798)-state.z);
}

function braceHammer(actor,tool,aim,swing,state,t,elapsed,makeArms,solve) {
  if(actor.minerGrip?.rig!==actor.char) actor.minerGrip=forearms(actor,makeArms);
  const grip=actor.minerGrip;
  if(!grip) return;
  const weight=ease(t*5)*ease((1-t)*5);
  const drive=ease((t-.19)/.31)*(1-ease((t-.76)/.21));
  const push=drive*Math.sin((elapsed-.47)*93)*.008;
  const angle=mix(actor.char.body.rotation.y,aim,ease(t*3));
  const hit=swing.hit??swing,body=actor.root.position;
  const dist=Math.hypot(hit.x-body.x,hit.z-body.z);
  const extension=Math.max(.18,Math.min(.333,dist-.745));
  const reach=.216*(1-drive)+extension*drive+push;
  const y=mix(.744,hit.y??.787,drive)-.105*(1-weight)+push*.25;
  tool.position.set(body.x+Math.sin(angle)*reach,y,body.z+Math.cos(angle)*reach);
  tool.rotation.set(Math.PI/2+.24*(1-drive)+push*.25,angle,0,"YXZ");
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
  const t=elapsed/.78;
  setStance(actor,state,swing,t);
  swing.fist.getWorldPosition(pick.position);
  const body=actor.root.position,hit=swing.hit;
  const aim=hit?Math.atan2(hit.x-body.x,hit.z-body.z):Math.atan2(swing.x-state.x,swing.z-state.z);
  const power=ease((t-.05)/.33);
  const fall=ease((t-.38)/.245);
  const tail=ease((t-.63)/.37);
  if(swing.level && makeArms && solve)
    return braceHammer(actor,pick,aim,swing,state,t,elapsed,makeArms,solve);
  let yaw=aim+.35*power-.38*fall;
  let tilt=.49+1.23*power-1.94*fall+.6*tail;
  if(hit && makeArms && solve) {
    // From the socket in the fist to the upper point of the steel blade.
    // Swing high, reach the wall on the sound cue and draw the handle back.
    const contact=ease((elapsed-.257)/.19)*ease((.677-elapsed)/.157);
    if(actor.minerGrip?.rig!==hero) actor.minerGrip=forearms(actor,makeArms);
    if(actor.minerGrip && contact>0) {
      const hand=pick.position;
      const targetYaw=aim+.031;
      const dy=.172,forward=Math.sqrt(.291*.291+.439*.439-dy*dy);
      actor.minerGrip.point(pick,solve,hit.x-forward*Math.sin(targetYaw),hit.y-dy,
        hit.z-forward*Math.cos(targetYaw),contact);
      const x=hit.x-hand.x,y=hit.y-hand.y,z=hit.z-hand.z;
      yaw=mix(yaw,Math.atan2(x,z),contact);
      tilt=mix(tilt,Math.atan2(y,Math.hypot(x,z))-Math.atan2(.291,.439),contact);
    }
  }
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
