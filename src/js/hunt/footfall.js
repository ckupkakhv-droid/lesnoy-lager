// The floor shader samples a repeating 128² red-channel texture. Sample
// those same four texels on contact, never read pixels back from the GPU.
const smooth=t=>t*t*(3-2*t);
function value(bytes,x,z) {
  const a=Math.floor(x),b=Math.floor(z);
  const i=a&127,j=(a+1)&127,u=(b&127)*128,v=((b+1)&127)*128;
  const dx=smooth(x-a),dz=smooth(z-b);
  return ((bytes[u+i]*(1-dx)+bytes[u+j]*dx)*(1-dz)
    +(bytes[v+i]*(1-dx)+bytes[v+j]*dx)*dz)/255;
}
export function bankEdge(noise,x,z,zone) {
  const marsh=Number(zone===1);
  const sun=value(noise,x*.21+.21,z*.21+.21);
  const broken=value(noise,x*.82+sun*.98,z*.82+sun*.98);
  const moss=value(noise,x*2.7+broken,z*2.7+broken);
  const river=Math.abs(x-5.45-.83*Math.sin(z*.59+sun))-(.54+marsh*1.52);
  const pool=.49*Math.abs(x+3.99)+.64*Math.abs(Math.sin(.42*z+1.75))-.286-marsh*.14;
  const far=(Math.abs(z+11.85+.82*Math.sin(x*1.57+sun))-.69-marsh)*.61;
  const rim=Math.min(river,pool,far)+(broken-.5)*.4+(moss-.5)*.15;
  return rim+.44*(1-smooth(Math.max(0,Math.min(1,(Math.abs(x)-2.6)/.94))))*
    smooth(Math.max(0,Math.min(1,(z+2)/2.6)));
}

// Spacing is in ground units. Split long frames into individual steps
// and discard jumps when a checkpoint moves the actor between forks.
export class Walker {
  constructor(dog=false) {
    this.dog=dog;
    this.clear();
  }
  clear() {this.ready=false;this.side=1;this.left=0;}
  follow(p,delta,write) {
    if(!p || p.show===false || !Number.isFinite(p.x) || !Number.isFinite(p.z)) {this.clear();return;}
    const x=p.x,z=p.z;
    const dx=x-this.x,dz=z-this.z;
    let length=Math.hypot(dx,dz);
    const step=this.dog?.414:.583;
    if(!this.ready || length>Math.max(.52,delta*6.3+.12)) {
      this.x=x;this.z=z;this.ready=true;this.left=step*.47;
      return;
    }
    if(length<.002) return;
    const ux=dx/length,uz=dz/length,track=this.dog?.087:.124;
    while(length>=this.left) {
      this.x+=this.left*ux;this.z+=this.left*uz;
      length-=this.left;
      write(this.x+this.side*track*uz,this.z-this.side*track*ux,ux,uz,this.side,this.dog);
      this.side=-this.side;
      this.left=step;
    }
    this.left-=length;
    this.x=x;this.z=z;
  }
}

const vertex=`
  uniform float fieldTime;
  attribute vec2 bed;
  attribute vec3 tread;
  varying vec2 uvStep;
  varying float kind,age,weight;
  void main(){
    kind=tread.x;
    age=max(0.,fieldTime-tread.y);
    weight=abs(tread.z);
    uvStep=bed*vec2(sign(tread.z),1.);
    float limit=kind>1.5?.88:12.;
    if(age>=limit) gl_Position=vec4(0.,0.,-2.,1.);
    else gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`;
const fragment=`
  varying vec2 uvStep;
  varying float kind,age,weight;
  uniform float winter;
  float disk(vec2 p,vec2 size){vec2 d=p/size;return dot(d,d);}
  void main(){
    vec2 p=uvStep;
    if(kind>1.5){
      float a=age/.88;
      float r=length(p);
      float ripple=abs(r-(.12+.79*a));
      float crest=1.-smoothstep(.018,.064,ripple);
      float second=1.-smoothstep(.012,.053,abs(r-(.58*a-.053)));
      float lobes=.79+.21*sin(14.*p.x+20.*p.y);
      gl_FragColor=vec4(.76,.89,.94,(crest+.63*second)*lobes*(1.-a)*weight);
    }else{
      float form;
      float tread=0.;
      if(kind>.5) {
        vec2 pair=vec2(abs(p.x),p.y);
        form=disk(p+vec2(0.,.24),vec2(.52,.39));
        form=min(form,disk(pair-vec2(.18,.399),vec2(.171,.264)));
        form=min(form,disk(pair-vec2(.548,.18),vec2(.166,.212)));
      }else{
        p.x+=.064*p.y;
        float heel=disk(p+vec2(.04,.56),vec2(.558,.345));
        form=min(heel,disk(p-vec2(.034,.271),vec2(.689,.588)));
        tread=step(.66,fract(4.7*p.y+abs(p.x)*.52))*.14;
      }
      float shade=1.-smoothstep(.77,1.16,form);
      float rim=(1.-smoothstep(.046,.45,abs(form-1.22)))*smoothstep(-.8,.6,p.y+.53*p.x);
      vec3 mud=mix(vec3(.251,.161,.095),vec3(.277,.423,.538),winter);
      vec3 c=mix(mud+vec3(tread),mix(vec3(.76,.63,.29),vec3(.957,.988,1.),winter),rim);
      float fade=1.-smoothstep(6.,12.,age);
      gl_FragColor=vec4(c,weight*fade*(shade*.68+rim*.71));
    }
  }
`;
const corners=[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]];

// One dynamic mesh with fixed storage. Birth time and pressure are
// written only on contact. Fading and water rings use the uniform clock.
export function footfalls(scene,api,stage) {
  const slots=stage.level==="low"||stage.level==="lite"?28:44;
  const count=slots*6;
  const geometry=new api.Geometry();
  const points=new api.Attribute(count*3,3),tread=new api.Attribute(count*3,3);
  const bed=new api.Attribute(count*2,2);
  for(let i=0;i<count;i++) bed.setXY(i,...corners[i%6]);
  geometry.setAttribute("position",points);
  geometry.setAttribute("bed",bed);
  geometry.setAttribute("tread",tread);
  const time={value:0},snow={value:0};
  const material=new api.Shader({
    vertexShader:vertex,fragmentShader:fragment,
    uniforms:{fieldTime:time,winter:snow},depthWrite:false,transparent:true
  });
  const mesh=new api.Mesh(geometry,material);
  mesh.name="Wilds · impressions and shallow water";
  mesh.frustumCulled=false;
  mesh.visible=false;
  mesh.renderOrder=-1;
  scene.add(mesh);
  const hiker=new Walker(),dog=new Walker(true),noise=stage.campGround238.districts.districtNoise.value.image.data;
  let pointer=0,occupied=0,zone=0,latest=-20,run=null,lastAudio=-9,dirty=false;
  function reset(next) {
    run=next;hiker.clear();dog.clear();
    pointer=occupied=0;latest=-20;lastAudio=-9;
    zone=run.def.biome;snow.value=Number(zone===3);
    hiker.follow(run.hero,0,write);dog.follow(run.dog,0,write);
    mesh.visible=false;
    geometry.setDrawRange(0,0);
    if(zone===3) api.audio.library?.want("snow_step");
    if(zone===1) api.audio.library?.want("water_step");
  }
  function write(x,z,ux,uz,side,paw) {
    const water=bankEdge(noise,x,z,zone)<.025;
    const t=run.elapsed;
    if(!paw && t-lastAudio>.205) {
      lastAudio=t;
      const cue=water?"water_step":zone===3?"snow_step":"";
      const sound=api.audio;
      if(cue && !sound.buf.has(cue)) sound.library?.want(cue,true);
      const use=cue && sound.buf.has(cue);
      sound.play(use?cue:side===1?"footstep_grass_1":"footstep_grass_2",{
        pan:.07*side,group:"reserve_step",rate:1+.063*side,
        vol:(run.quiet?.168:.34)*(use?water?1.13:1.17:1)
      });
    }
    if(water && run.calm) return;
    const w=water?(paw?.286:.413):paw?.109:.118;
    const h=water?w:paw?.13:.178;
    const strength=water?(paw?.54:.83):(paw?.72:.95)*(zone===3?1:zone===1?.98:.752);
    for(let j=0;j<6;j++) {
      const i=6*pointer+j,[u,v]=corners[j];
      points.setXYZ(i,x+uz*w*u+ux*h*v,.009,z-ux*w*u+uz*h*v);
      tread.setXYZ(i,water?2:paw?1:0,t,strength*side);
    }
    latest=Math.max(latest,t+(water?.88:12));
    pointer=(pointer+1)%slots;
    occupied=Math.min(slots,occupied+1);
    dirty=true;
  }
  function tick(r,dt) {
    if(run!==r) reset(r);
    hiker.follow(r.hero,dt,write);
    dog.follow(r.dog,dt,write);
  }
  function display(r) {
    time.value=r.elapsed;
    mesh.visible=occupied>0 && latest>r.elapsed;
    if(mesh.visible && dirty) {
      geometry.setDrawRange(0,occupied*6);
      points.needsUpdate=tread.needsUpdate=true;
      dirty=false;
    }
  }
  return {reset,tick,display};
}
