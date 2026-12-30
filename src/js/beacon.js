// Saltwind range light. Its centre sits outside both the quay and the
// arrival lane. The painter, viewing camera and water use the same bearing.
import {litGlass} from "./districts.js";

export const lightPoint=Object.freeze({x:68.5,z:-12.8,y:9.12});
const tau=Math.PI*2;
const white="#eee2c3",red="#b93220",stone="#797768",copper="#926733",iron="#263d40";
const trim="#fff2cf",rust="#934428",sea="#356059",green="#4a7564",brass="#d3a85e",foam="#ffcc72";
const point=(a,r,h)=>[Math.cos(a)*r,h,Math.sin(a)*r];
const fleck=i=>.5+.25*Math.sin(i*12.708)+.25*Math.cos(i*31.728);

export function setBearing(out,clock,active) {
  // Swing across the entrance when a contract is being repeated.
  // Stop on the centre bearing for a standing signal and reduced motion.
  const heading=-.056+(active?Math.sin(clock*.474)*.914:0);
  return out.set(Math.cos(heading),Math.sin(heading),1,active?1:.33);
}

function lensHouse(b,lamp,rod) {
  const N=20;
  // A common radial profile leaves no gaps along the tapered courses.
  let height=.762,radius=1.927;
  const ring=(y,r,c,k=1)=>{
    for(let i=0;i<N;i++) {
      const a=i*tau/N,d=(i+1)*tau/N;
      b.quad(point(a,radius,height),point(a,r,y),point(d,r,y),point(d,radius,height),c,k*(.938+.103*fleck(i)));
    }
    radius=r;height=y;
  };
  ring(.84,1.93,"#434f49");
  ring(1.05,1.89,stone);
  ring(1.15,1.57,"#aaa48b");
  ring(1.23,1.412,"#c5b88e");
  ring(1.29,1.412,iron);
  ring(3.022,1.251,white);
  ring(4.451,1.118,red);
  ring(5.784,.994,white);
  ring(7.034,.877,red);
  ring(7.51,.833,white,.78);
  ring(7.55,.97,trim);
  ring(7.84,1.253,"#d1bd95");
  ring(7.924,1.394,iron);
  ring(8.086,1.394,sea);
  ring(8.09,.881,"#93a896");
  ring(8.342,.881,white);
  ring(8.436,.91,copper);
  ring(8.494,.91,iron);
  ring(8.57,.707,brass);
  // Keep the glazing in the same lit batch as the port access lights.
  rod(lamp,[0,8.571,0],[0,9.628,0],.658,.658,foam,16);
  for(let i=0;i<8;i++) {
    const a=i*tau/8;
    rod(b,point(a,.715,8.512),point(a,.715,9.7),.051,.045,iron,4);
  }
  for(const [h,r,s,col] of [[9.08,.728,.025,brass],[8.65,1.342,.035,iron],[8.374,1.338,.017,iron]]) {
    for(let i=0;i<16;i++) {
      const a=i*tau/16,d=(i+1)*tau/16;
      // Four facets on the round handrails, with no end caps between spans.
      for(let j=0;j<4;j++) {
        const p=(u,v)=>point(u,r+s*Math.cos(v*tau/4),h+s*Math.sin(v*tau/4));
        b.quad(p(a,j),p(a,j+1),p(d,j+1),p(d,j),col);
      }
    }
  }
  for(let i=0;i<16;i++) {
    const a=i*tau/16;
    rod(b,point(a,1.34,8.076),point(a,1.34,8.68),.027,.023,iron,4);
    if(!(i%2)) rod(b,point(a,.89,7.225),point(a,1.269,7.899),.069,.059,sea,4);
  }
  height=9.626;radius=.704;
  ring(9.651,.948,iron);
  ring(9.732,.956,brass);
  ring(9.779,1.089,rust);
  ring(9.878,.92,red);
  ring(10.211,.56,red);
  ring(10.375,.21,"#cc5632");
  ring(10.383,.094,brass);
  rod(b,[0,10.36,0],[0,11.24,0],.062,.026,iron,7);
  rod(b,[0,10.61,0],[0,10.759,0],.114,.114,brass,8);
  rod(b,[-.39,11.02,0],[.44,11.02,0],.022,.022,iron,5);
  b.face([-.46,11.02,0],[-.186,11.15,0],[-.186,10.88,0],brass);
  b.quad([.24,11.04,0],[.56,11.205,0],[.56,10.85,0],[.24,10.98,0],brass);
}

function entrance(b,lamp,rod) {
  // Narrow doors and portholes, stepped down to the landing.
  for(const [a,dy] of [[-2.37,0],[-.79,.94],[.78,1.92],[2.358,2.77]]) {
    const h=3.74+dy,r=1.45-(h-1)*.093;
    rod(b,point(a,r-.072,h),point(a,r+.071,h),.273,.273,trim,10);
    rod(b,point(a,r+.07,h),point(a,r+.085,h),.202,.202,iron,10);
    rod(lamp,point(a,r+.086,h),point(a,r+.097,h),.157,.157,"#adc3ad",10);
    rod(b,point(a,r+.119,h-.166),point(a,r+.119,h+.166),.022,.022,iron,4);
    rod(b,point(a-.166/r,r+.122,h),point(a+.166/r,r+.122,h),.022,.022,iron,4);
  }
  b.box(0,2.028,-1.34,1.076,1.645,.312,white);
  b.box(0,1.98,-1.51,.831,1.56,.158,iron);
  b.box(0,1.958,-1.597,.699,1.49,.082,green);
  for(const y of [1.678,2.225]) b.box(0,y,-1.656,.608,.433,.048,sea);
  b.box(.211,1.817,-1.748,.068,.082,.135,brass);
  b.box(0,2.879,-1.498,1.29,.109,.679,iron);
  b.box(0,2.943,-1.498,1.254,.064,.645,green);
  for(let i=0;i<4;i++) b.box(0,1.151-.156*i,-1.751-.271*i,1.326,.154,.306,stone);
  for(const x of [-.657,.657]) {
    rod(b,[x,1.809,-1.737],[x,1.198,-2.802],.038,.037,iron,5);
    for(const z of [-1.766,-2.728]) {
      const y=1.816+.568*(z+1.766);
      rod(b,[x,y-.697,z],[x,y,z],.032,.032,iron,5);
    }
  }
  b.box(.728,2.534,-1.356,.211,.326,.432,iron);
  lamp.box(.731,2.54,-1.578,.164,.197,.082,foam);
}

function rocks(b,rod) {
  const tones=["#565e59","#6e7065","#8b8775","#605f53","#98917b"];
  const slab=(x,z,r,h,seed)=>{
    const p=(i,t)=>{
      const a=i*tau/7+.42*seed,f=fleck(seed+i%7);
      const d=r*(.84+.21*f)*(t?.698:1);
      return [x+Math.cos(a)*d,t?h*(.76+.33*f):-.683,z+Math.sin(a)*d*.866];
    };
    for(let i=0;i<7;i++) {
      const top=p(i,1),next=p(i+1,1);
      b.quad(p(i,0),top,next,p(i+1,0),tones[seed%5],.811+.199*fleck(seed+i));
      b.face(top,[x,h*1.12,z],next,tones[(seed+2)%5],1.008);
    }
  };
  for(let i=0;i<18;i++) {
    const d=i*tau/18,r=i%3===0?2.99:2.368;
    slab(Math.cos(d)*r,Math.sin(d)*r,.556+.56*fleck(i),.174+.608*fleck(i+4),i);
  }
  rod(b,[0,-.624,0],[0,.695,0],2.953,2.238,"#545b54",16);
  rod(b,[0,.671,0],[0,.79,0],2.362,2.353,stone,16);
  for(let i=0;i<8;i++) b.box(0,.582,-2.22-i*.206,2.196,.128,.187,i%2?"#956844":"#855333");
  for(const x of [-.969,.969]) {
    b.box(x,.436,-2.909,.21,.241,1.705,"#614431");
    for(const z of [-2.204,-3.654]) {
      rod(b,[x,-.531,z],[x,1.046,z],.112,.105,"#593d2a",7);
      rod(b,[x,.878,z],[x,1.068,z],.118,.115,"#bfa67a",7);
    }
  }
}


// One tapered, feathered volume, without a new spotlight shadow map or
// screen pass. Each end lies on a section through the beam. The same axis
// and throw are used in the water shader.
function makeBeam(Q,night,bearing) {
  const b=new Q.Batch();
  const end=(t,i)=>{
    const a=tau*i/12;
    const r=.508+t*2.85;
    return [.73+t*27.3,-.245-9.642*t+Math.cos(a)*r,Math.sin(a)*r];
  };
  for(let i=0;i<12;i++)
    b.quad(end(0,i),end(0,i+1),end(1,i+1),end(1,i),white);
  const mesh=b.mesh("Saltwind · beam in sea mist");
  mesh.castShadow=mesh.receiveShadow=false;
  mesh.material.dispose();
  mesh.material=new Q.Shader({
    uniforms:{night,bearing},depthWrite:false,transparent:true,blending:Q.additive,side:Q.doubleSide,
    vertexShader:`
      varying vec3 vShaft;
      varying vec3 vView;
      void main(){
        float t=clamp((position.x-.73)/27.3,0.,1.);
        vShaft=vec3(t,(position.y+.245+9.642*t)/(.508+t*2.85),position.z/(.508+t*2.85));
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vView=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec4 bearing;
      uniform float night;
      varying vec3 vShaft;
      varying vec3 vView;
      void main(){
        vec3 axis=mat3(viewMatrix)*vec3(bearing.x,-.353,bearing.y);
        vec3 side=mat3(viewMatrix)*vec3(-bearing.y,0.,bearing.x);
        vec3 up=cross(side,axis);
        vec3 view=normalize(vView);
        float edge=abs(dot(view,normalize(up*vShaft.y+side*vShaft.z)));
        float span=1.-vShaft.x;
        float density=(.154+.303*span*span)*night*bearing.w*smoothstep(.03,.78,edge)*span;
        gl_FragColor=vec4(1.,.823,.437,density);
      }`
  });
  mesh.material.forceSinglePass=true;
  mesh.position.y=lightPoint.y;
  return mesh;
}

export function paintBeacon(view,kit,active,clock,Q) {
  const uniforms=view.sea.material.uniforms;
  const bearing=uniforms.bearing.value;
  if(!kit) {
    if(view.beacon) view.beacon.root.visible=false;
    bearing.set(0,0,0,0);
    return;
  }
  setBearing(bearing,clock,active);
  if(!view.beacon) {
    const {Batch,rod}=view.siteArt;
    const root=new Q.Group();
    root.name="Соляная бухта · Створный огонь";
    root.position.set(lightPoint.x,0,lightPoint.z);
    const b=new Batch(),lamp=new Batch();
    rocks(b,rod);
    lensHouse(b,lamp,rod);
    entrance(b,lamp,rod);
    const tower=b.mesh("Saltwind · reef, beacon and gallery");
    weatherLight(tower,view.gravel,uniforms.tideLight);
    const glass=litGlass(lamp.mesh("Saltwind · oil lantern and portholes"),view.light,(i,pos)=>
      pos.getY(i)>8.4?1.69:.756);
    glass.castShadow=false;
    const beam=makeBeam({Batch,...Q},uniforms.tideLight,uniforms.bearing);
    root.add(tower,glass,beam);
    view.pier172.add(root);
    view.tiles.track(tower);
    view.tiles.track(glass);
    view.beacon={root,beam,glass};
  }
  const {root,beam}=view.beacon;
  root.visible=true;
  beam.visible=uniforms.tideLight.value>.04;
  beam.rotation.y=-Math.atan2(bearing.y,bearing.x);
}

export function lampGlint(fx,n,view,night) {
  if(!view.beacon?.root.visible) return n;
  const x=view.origin.x+lightPoint.x,y=lightPoint.y,z=view.origin.z+lightPoint.z;
  const {camLook,camera}=fx.stage;
  if(Math.abs(camLook.x-x)>34 || Math.abs(camLook.z-z)>34) return n;
  const u=camera.position.x-x,v=camera.position.z-z;
  const f=1/Math.max(.1,Math.hypot(u,v));
  const beam=view.sea.material.uniforms.bearing.value;
  const flash=Math.max(0,(u*beam.x+v*beam.y)*f);
  fx.xyz.setXYZ(n,x+u*f*1.086,y+1.086*f*(camera.position.y-y),z+v*f*1.086);
  fx.rgba.setXYZW(n,3.8,1.676,.278,night*Math.min(.97,.56+.42*(flash**18)));
  fx.size.setXY(n++,3.18+beam.w*2.038+flash**12*2.48,2);
  return n;
}

export function followLight(shot,target,origin,aspect) {
  const wide=Math.min(1,Math.max(0,(aspect-.61)/.91));
  shot.centered=true;
  shot.yaw=-2.624+wide*.607;
  shot.pitch=16.5+wide*3.3;
  shot.distP=26.23;
  shot.distL=26.56+wide*.34;
  shot.lookY=5.28;
  target.x=origin.x+lightPoint.x+.663+wide*2.036;
  target.z=origin.z+lightPoint.z+.154-wide*4.68;
}


// Reuse the shore aggregate tile for grain and mineral discolouration.
// It carries two packed gradients, so wet faces do not need a normal map.
function weatherLight(mesh,gravel,night) {
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"saltwind-masonry-v1";
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{aggregate:gravel.tile,aggregateReady:gravel.ready,beaconNight:night});
    s.vertexShader="varying vec3 vHouse;\n"+s.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
      vHouse=position;`);
    s.fragmentShader=`
      varying vec3 vHouse;
      uniform sampler2D aggregate;
      uniform float aggregateReady,beaconNight;
    `+s.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec3 nSea=normal*mat3(viewMatrix);
      vec2 uvRock=vec2(vHouse.z-vHouse.x*.798,vHouse.y+.158*vHouse.x+.117*vHouse.z);
      uvRock=mix(uvRock,vHouse.xz,smoothstep(.59,.86,abs(nSea.y)));
      vec3 tile=texture2D(aggregate,uvRock*.321).rgb;
      float lum=dot(tile,vec3(.299,.587,.114));
      float stain=(lum-.489)*aggregateReady;
      vec2 grit=(tile.rb-lum)*aggregateReady;
      float reef=1.-smoothstep(.796,1.077,vHouse.y);
      float wash=1.-smoothstep(.027,.73,vHouse.y-.151*stain);
      float stripe=step(1.23,vHouse.y)*(1.-step(7.96,vHouse.y));
      float mortar=smoothstep(.6,.993,abs(fract(vHouse.y*3.572+.412*stain)-.5)*2.);
      float join=1.-.132*mortar*stripe;
      vec3 grad=vec3(-.798*grit.x+.158*grit.y,grit.y,grit.x+.117*grit.y);
      nSea=normalize(nSea+(grad-nSea*dot(grad,nSea))*(.711+2.35*reef));
      normal=mat3(viewMatrix)*nSea;
      diffuseColor.rgb*=max(.34,1.+stain*(.828+1.29*reef))*join;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.526,.49),wash);
      float rain=smoothstep(.487,.876,lum)*aggregateReady;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.199,.143,.071),rain*stripe*.28);
      vec2 balcony=vHouse.xz/vec2(1.08,1.31);
      float base=1.-smoothstep(.4,1.017,length(balcony));
      diffuseColor.rgb*=1.-.31*base*reef;
    `).replace("#include <opaque_fragment>",`
      vec3 ray=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      float glitter=smoothstep(.89,.991,dot(ray,normalize(vec3(.48,.54,-.74))));
      outgoingLight+=vec3(.34,.392,.464)*wash*glitter*(1.-.54*beaconNight);
      vec3 stepLight=vHouse-vec3(.721,2.526,-1.706);
      float lamp=1./(1.+6.36*dot(stepLight,stepLight));
      vec3 fresnel=vHouse-vec3(0.,9.12,0.);
      float room=1./(1.+.912*dot(fresnel,fresnel));
      outgoingLight+=vec3(.94,.453,.098)*beaconNight*(.621*lamp+.487*room*room);
      #include <opaque_fragment>
    `);
  };
}
