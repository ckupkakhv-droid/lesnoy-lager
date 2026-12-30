import {lightPoint} from "./beacon.js";
// A single opaque water pass for the entire crossing. The hull and dock
// reflections are projected in local space, with the existing terrain noise
// distorting their silhouettes. No second camera, render target or readback.
export const tideVertex = `
#include <fog_pars_vertex>
varying vec2 w;
varying vec3 toEye;
void main(){
  w=uv;
  vec4 world=modelMatrix*vec4(position,1.);
  toEye=cameraPosition-world.xyz;
  vec4 mvPosition=viewMatrix*world;
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}`;

export const tideFragment = `
#include <fog_pars_fragment>
varying vec2 w;
varying vec3 toEye;
uniform sampler2D tideNoise;
uniform vec3 deep,surf,sun,horizonColour;
uniform vec4 keel,bearing,tender;
uniform float tideLight,clock160,wharf220,power,distantQuay;

float swell(vec2 p) {
  return texture2D(tideNoise,p/128.).r-.5;
}
float shipMask(vec2 p) {
  // Local width at the waterline, including the fine entry at the bow.
  float z=abs(p.y);
  float tail=max(0.,z-5.86);
  float beam=1.96-tail*(.079+.068*tail)-max(0.,tail-2.59)*.24;
  float stem=p.y>0. ? .101 : .382;
  return max(abs(p.x)-max(stem,beam),z-9.981);
}
float shine(vec2 p,vec2 eye) {
  vec2 rel=p-eye*1.65;
  float u=dot(rel,eye)/(.01+dot(eye,eye));
  vec2 s=rel-eye*u;
  return max(0.,1.-dot(s,s)*2.22)*max(0.,1.-u*u*.297);
}
void main() {
  vec3 ray=normalize(toEye);
  float haze=smoothstep(42.,122.,length(toEye));
  vec2 eye=ray.xz/max(.38,ray.y);
  float t=clock160;
  vec2 stream=w+vec2(-.49,.215)*t;
  float longWave=swell(stream*vec2(.52,1.05));
  float slop=swell(w*vec2(1.37,2.77)+vec2(.13,-.46)*t);
  float fine=swell(w*vec2(4.1,8.35)+vec2(.97,.64)*t+longWave);
  float breaker=sin(dot(w,vec2(1.54,2.83))-t*1.32+longWave*4.+slop*1.27);
  float chop=longWave*.48+slop*.29+fine*.22+breaker*.081;
  vec2 jitter=vec2(slop*.54+fine*.28,longWave*.47+breaker*.068+fine*.21);
  float noon=1.-tideLight;
  float sky=1.-ray.y;
  float boundary=1.5+.91*sin(w.y*.182)+.23*sin(w.y*.395);
  float d=max(0.,w.x-boundary);
  float shallow=1.-smoothstep(.5,16.9,d+chop*1.8);
  float sand=1.-smoothstep(.26,5.1,d);
  float crest=smoothstep(.15,.43,chop);
  vec3 c=mix(deep,surf,clamp(shallow*.86+.045+chop*.24,0.,1.));
  c=mix(c,vec3(.39,.42,.29),sand*(.36+chop*.26));
  c*=.93+chop*.49;
  vec3 skyColour=mix(vec3(.29,.50,.53),vec3(.61,.76,.71),sky);
  c=mix(c,skyColour,clamp(.024+.298*sky*sky+crest*.119+chop*.103,.016,.54));
  float spark=smoothstep(.296,.48,chop+.045*breaker);
  vec3 reflected=vec3(0.);
  float foam=0.;
  float glare=.96;
  if(d<6.) {
    float edge=d-1.42-.26*sin(t*.71+w.y*.24)-.65*chop;
    float pockets=.32+.68*smoothstep(-.64,.46,sin(w.y*.52+t*.35)+slop*.72);
    foam=(1.-smoothstep(.045,.41,abs(edge)))*pockets;
    foam+=.25*(1.-smoothstep(.04,.31,abs(edge-1.13)))*pockets;
  }
  if(wharf220>.5){
    if(w.x<23. && abs(w.y)<11.){
      float rim=max(abs(w.y)-2.825,w.x-16.67);
      float shadow=1.-smoothstep(-.51,1.45,rim);
      c*=1.-shadow*.60;
      glare*=1.-shadow*.92;
      foam*=1.-shadow*.92;
      foam+=.38*(1.-smoothstep(.075,.52,abs(rim-.21-chop)))*smoothstep(-.19,.34,slop+chop);
      vec2 dock=w-eye*(.61+chop*.53)+jitter;
      float mirror=1.-smoothstep(-.22,.23,max(abs(dock.y)-2.86,dock.x-16.6));
      c=mix(c,vec3(.105,.077,.046),mirror*(.45+chop*.45));
      if(tideLight>.025) {
        vec2 p=w+jitter*1.45;
        float glass=shine(p-vec2(4.8,-2.62),eye)+shine(p-vec2(8.7,2.62),eye);
        glass+=shine(p-vec2(13.05,-2.62),eye)+shine(p-vec2(15.13,2.56),eye);
        reflected+=vec3(.73,.24,.046)*glass;
      }
    }
    if(bearing.z>.5) {
      vec2 reef=w-vec2(${(lightPoint.x-59.5).toFixed(3)},${lightPoint.z});
      if(dot(reef,reef)<1225.) {
        float range=length(reef)+chop*.837;
        float shoal=1.-smoothstep(2.738,5.19,range);
        c*=1.-shoal*.48;
        glare*=1.-shoal*.87;
        foam+=.6*(1.-smoothstep(.056,.564,abs(range-3.54+slop)))*smoothstep(-.218,.46,fine+slop);
        // Trace a distorted reflection from the footing to the gallery.
        vec2 wet=reef+jitter*1.602;
        float h=clamp(dot(wet,eye)/(.004+dot(eye,eye)),0.,10.4);
        vec2 axis=wet-eye*h;
        float rim=length(axis)-max(.76,1.66-h*.083);
        float bands=step(3.,h)-step(4.449,h)+step(5.78,h)-step(7.033,h)+step(9.772,h);
        vec3 stripe=mix(vec3(.576,.506,.334),vec3(.412,.059,.02),bands);
        c=mix(c,stripe,(1.-smoothstep(-.27,.33,rim))*(.29+chop*.39));
        if(tideLight>.025) {
          float flicker=shine(wet,eye*5.45);
          vec2 lightCone=wet+jitter*2.46;
          float span=dot(lightCone,bearing.xy);
          float angle=abs(dot(lightCone,vec2(-bearing.y,bearing.x)));
          float lamp=(1.-smoothstep(.19,1.,angle/(.61+.102*max(0.,span))))*
            smoothstep(13.45,25.9,span)*(1.-smoothstep(25.9,28.669,span));
          reflected+=vec3(.942,.476,.103)*(lamp*.923*bearing.w+flicker*1.56);
        }
      }
    }
    // Stonehaven. Only shade the water around the stone wall. Project
    // the crane and the short glass lights through the same wave field.
    vec2 port=w-vec2(99.5,34.64);
    if(distantQuay>.5 && abs(port.x)<38. && port.y>-23. && port.y<30.) {
      vec2 seawall=vec2(abs(port.x)-24.5,-port.y);
      float rim=max(seawall.x,seawall.y);
      vec2 rock=vec2(abs(port.x)-24.52,port.y-14.307)/vec2(8.42,14.01);
      float knoll=(dot(rock,rock)-1.)*4.86;
      float border=min(rim,knoll);
      float shade=1.-smoothstep(-.26,3.98,border+.43*chop);
      c*=1.-shade*.48;
      glare*=1.-shade*.91;
      float surfLine=1.-smoothstep(.059,.496,abs(border-.26-.71*chop));
      foam+=surfLine*smoothstep(-.286,.48,slop+chop)*.63;
      vec2 surface=port+jitter*1.67;
      vec2 moon=surface-eye*(.873+chop*.57);
      float wall=1.-smoothstep(-.075,.083,max(abs(moon.x)-24.5,-moon.y));
      float piling=1.-smoothstep(.059,.127,abs(fract(moon.x/3.06-.25)-.5));
      c=mix(c,mix(vec3(.107,.088,.061),vec3(.024,.037,.038),piling),wall*.55);
      vec2 rail=surface-eye*(8.1+chop*1.36);
      float rimX=abs(rail.x-.71),rimZ=abs(rail.y-1.23);
      float beam=max(abs(rimX-7.44)-.16,rimZ-7.8);
      float span=max(abs(rimZ-7.)-.14,rimX-7.61);
      float amber=1.-smoothstep(-.145,.355,min(beam,span));
      c=mix(c,vec3(.277,.154,.064),amber*(.22+.24*chop));
      if(tideLight>.025) {
        vec2 glow=eye*2.9;
        float signX=sign(surface.x-eye.x*5.45);
        float lights=shine(surface-vec2(10.65*signX,.58),glow)+shine(surface-vec2(19.9*signX,.58),glow);
        lights+=shine(surface-vec2(-7.09,-.62),eye*4.2)*.71;
        lights+=shine(surface-vec2(6.133,-5.93),eye*4.43)*.49;
        lights+=shine(surface-vec2(-6.133,-5.93),eye*4.43)*.49;
        reflected+=vec3(.737,.276,.061)*lights;
      }
    }
    // The pilot launch leaves its own narrow bow wave and short wake.
    // These uniforms are zero until the yard has commissioned the boat.
    vec2 wake=w-tender.xy;
    if(tender.x>1. && dot(wake,wake)<133.) {
      vec2 p=vec2(dot(wake,tender.zw),dot(wake,vec2(-tender.w,tender.z)));
      vec2 glass=vec2(dot(eye,tender.zw),dot(eye,vec2(-tender.w,tender.z)));
      vec2 gloss=p+.847*jitter;
      float cut=max(0.,max(p.y-.7,-p.y-2.));
      float side=max(abs(p.x)-.986+.25*cut*cut,abs(p.y)-2.696);
      float shade=1.-smoothstep(-.5,1.04,side+.13*chop);
      c*=1.-.514*shade;
      glare*=1.-.77*shade;
      vec2 sheen=gloss-glass*(.612+chop*.24);
      float paint=1.-smoothstep(.76,1.02,max(abs(sheen.x),abs(sheen.y)*.376));
      float stripe=1.-smoothstep(.01,.287,abs(abs(sheen.x)-.838+slop*.18));
      c=mix(c,mix(vec3(.029,.073,.091),vec3(.554,.249,.051),stripe),paint*.527);
      vec2 cabin=gloss-glass*(1.85+chop*.62);
      float frame=1.-smoothstep(.671,.978,max(abs(cabin.x),abs(cabin.y)*.75));
      c=mix(c,vec3(.596,.586,.403),frame*(.166+.257*chop));
      if(tideLight>.025) {
        reflected+=vec3(.961,.542,.13)*(shine(gloss-vec2(0.,1.15),glass*1.41)+.29*frame);
        reflected+=vec3(.67,.18,.036)*shine(gloss-vec2(-.615,.672),glass*1.57);
        reflected+=vec3(.11,.64,.34)*shine(gloss-vec2(.615,.672),glass*1.57);
      }
      foam+=smoothstep(-.43,.57,slop+chop)*(.25+.75*power)*(1.-smoothstep(.09,.42,abs(side-.085-fine*.2)));
      if(power>.01 && p.y<2.85) {
        float bow=2.851-p.y;
        float z=max(0.,-2.427-p.y);
        float x=abs(p.x+.21*jitter.x);
        float curl=abs(x-.328-bow*.347+chop*.28);
        float wash=1.-smoothstep(.062,.356+.038*bow,curl);
        float trail=(1.-smoothstep(.229,1.041+z*.206,x))*smoothstep(.022,.853,z);
        float froth=.419+.481*smoothstep(-.71,.644,slop+fine+breaker*.173);
        foam+=min(1.,wash+trail)*power*froth*(1.-smoothstep(5.5,10.,bow));
      }
    }
    vec2 delta=w-keel.xy;
    if(dot(delta,delta)<790.) {
      vec2 p=vec2(dot(delta,keel.zw),dot(delta,vec2(-keel.w,keel.z)));
      vec2 view=vec2(dot(eye,keel.zw),dot(eye,vec2(-keel.w,keel.z)));
      float border=shipMask(p);
      float shade=1.-smoothstep(-.91,2.02,border+.18*slop);
      c*=1.-.52*shade;
      glare*=1.-shade*.85;
      vec2 b=p+jitter*1.24;
      // Paint the bridge and the cargo above the waterline. Scanlines
      // distort in the local wave field while the hull turns in the bend.
      vec2 mirage=b-view*(2.748+chop*.87);
      float glazed=1.-smoothstep(-.08,.43,max(abs(mirage.x)-1.63,abs(mirage.y+6.79)-1.34));
      float panes=1.-smoothstep(.086,.253,abs(fract(mirage.y*1.624)-.5));
      c=mix(c,vec3(.127,.248,.264)+.195*panes,glazed*.477);
      float hull=shipMask(b-view*(1.14+chop*.62));
      float side=1.-smoothstep(-.32,.37,hull);
      float stripe=1.-smoothstep(.065,.24,abs(hull+.20));
      vec3 paint=mix(vec3(.018,.064,.06),vec3(.38,.275,.125),stripe*.47);
      c=mix(c,paint,side*(.39+.42*chop));
      float tint=1.-smoothstep(.04,.56,abs(border+.12-jitter.y));
      c=mix(c,vec3(.23,.079,.04),.57*tint);
      if(tideLight>.025) {
        reflected+=vec3(.558,.196,.064)*glazed*(.186+.814*panes);
        float signal=shine(b-vec2(1.762,-6.21),view*1.72);
        reflected+=vec3(.878,.096,.036)*signal;
        reflected+=vec3(.074,.59,.267)*shine(b-vec2(-1.762,-6.21),view*1.72);
        float glass=shine(b-vec2(1.04,7.36),view)+shine(b-vec2(-1.04,7.36),view);
        glass+=shine(b-vec2(1.9,-4.78),view*1.27)+shine(b-vec2(-1.9,-4.78),view*1.27);
        reflected+=vec3(.84,.34,.062)*glass;
      }
      float contact=1.-smoothstep(.055,.48,abs(border-.18-chop*.63));
      foam+=contact*smoothstep(-.34,.29,slop+chop)*(.23+.53*power);
      if(power>.01 && p.y<10.5) {
        float x=abs(p.x+.34*jitter.x);
        float bow=10.05-p.y;
        float tail=max(0.,-8.76-p.y);
        float wave=x-max(0.,1.72+.191*bow-max(0.,3.86-bow)*.43)+.36*chop;
        float spray=1.-smoothstep(.05,.51+.021*bow,abs(wave+.192*fine));
        float curl=sin(wave*8.-.85*bow+breaker+3.14*slop);
        float ripple=smoothstep(.1,.78,curl)*(1.-smoothstep(.06,1.25+.12*bow,abs(wave-.54)));
        float splash=(spray*.853+ripple*.397)*smoothstep(-.45,.61,bow+.16*chop);
        float trail=(1.-smoothstep(.13,1.24+tail*.112,abs(x+fine*.392)))*smoothstep(.08,1.11,tail);
        float wash=1.-smoothstep(.14,.46+.029*tail,abs(x-.99-tail*.375+.4*chop));
        float r=.36+.64*smoothstep(-.38,.67,slop+.33*breaker+fine+.1);
        foam+=power*r*(splash*(1.-smoothstep(4.,17.,bow))*.76+
          smoothstep(0.,2.6,tail)*(1.-smoothstep(4.5,15.,tail))*(trail*.84+wash*.82));
      }
    }
  }
  c+=sun*glare*(spark*.39+crest*.067)*(1.-haze);
  c=mix(c,vec3(.61,.8,.71),clamp(foam*(.68+fine*.31),0.,.94));
  c=mix(c,vec3(.41,.545,.56),haze*.81);
  c*=mix(vec3(.21,.247,.49),vec3(1.),noon);
  c+=reflected*max(0.,.56+fine+chop*1.7)*tideLight;
  // Soften the horizon into the same daylight as the sky above it.
  c=mix(c,horizonColour,smoothstep(82.,212.,length(toEye))*.956);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // The headland and its reflection need the same view depth, fog tint
  // and colour space. Otherwise a solid pink coast cuts through the sea.
  #ifdef USE_FOG
    float veil=smoothstep(fogNear+5.,fogFar-3.,vFogDepth);
    float distant=smoothstep(fogFar+4.,fogFar+54.,vFogDepth);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,veil*(1.-.12*distant));
  #endif
}`;

// These immutable batches are long, shallow and static. The default sphere
// around the whole coast still touches the frustum from the far shore.
// Hide a batch for just one draw if its padded box misses camera and light.
export class WharfTiles {
  bounds=[];
  held=[];
  track(mesh,cell=11/3) {
    mesh.updateWorldMatrix(true,false);
    const geo=mesh.geometry;
    geo.computeBoundingBox();
    const box=geo.boundingBox.clone().applyMatrix4(mesh.matrixWorld).expandByScalar(.24);
    const entry={mesh,box};
    this.bounds.push(entry);
    // Each batch keeps one draw call and the original face order. Bin its
    // triangles by centroid, then rebuild the visible index prefix only on
    // changes to the set of boxes in view. No raycasts or gameplay depend
    // on the render indices in these static harbor props.
    const pos=geo.attributes.position;
    if(geo.index || pos.count<810) return;
    const width=cell*3;
    const map=new Map(),ids=new Uint16Array(pos.count/3);
    const v=box.min.clone(),bounds=[];
    for(let i=0;i<pos.count;i+=3) {
      const col=Math.floor((pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/width);
      const row=Math.floor((pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/width);
      const key=col*4096+row;
      let id=map.get(key);
      if(id===undefined) {
        id=bounds.length;
        map.set(key,id);
        bounds.push(box.clone().makeEmpty());
      }
      ids[i/3]=id;
      for(let j=0;j<3;j++) bounds[id].expandByPoint(v.fromBufferAttribute(pos,i+j));
    }
    for(const part of bounds) part.applyMatrix4(mesh.matrixWorld).expandByScalar(.16);
    const source=Array.from({length:pos.count},(_,i)=>i);
    geo.setIndex(source);
    const prefix=geo.index;
    prefix.setUsage(35048);
    geo.setIndex(null);
    Object.assign(entry,{prefix,ids,bounds,mask:new Uint8Array(bounds.length).fill(2),size:0});
  }
  before(view,light) {
    if(!view) return;
    for(const bin of this.bounds) {
      const {mesh,box,bounds,mask,prefix,ids}=bin;
      if(!mesh.visible || !mesh.parent.visible || this.growing===mesh.parent) continue;
      const shadow=mesh.castShadow && light;
      if(!view.intersectsBox(box) && !(shadow && shadow.intersectsBox(box))) {
        this.held.push(bin);
        mesh.visible=false;
        continue;
      }
      if(!bounds) continue;
      let changed=false;
      for(let i=0;i<bounds.length;i++) {
        const part=bounds[i];
        const shown=view.intersectsBox(part) || (shadow && shadow.intersectsBox(part))?1:0;
        if(mask[i]!==shown) {
          mask[i]=shown;
          changed=true;
        }
      }
      if(changed) {
        const a=prefix.array;
        let size=0;
        for(let i=0;i<ids.length;i++) if(mask[ids[i]]) {
          a[size++]=i*3;a[size++]=i*3+1;a[size++]=i*3+2;
        }
        bin.size=size;
        prefix.clearUpdateRanges();
        if(size && size<prefix.count) {
          prefix.addUpdateRange(0,size);
          prefix.needsUpdate=true;
        }
      }
      if(bin.size>=prefix.count) continue;
      this.held.push(bin);
      if(bin.size) {
        mesh.geometry.setIndex(prefix);
        mesh.geometry.setDrawRange(0,bin.size);
      } else mesh.visible=false;
    }
  }
  after() {
    for(const {mesh,prefix} of this.held) {
      if(prefix && mesh.visible) {
        mesh.geometry.setIndex(null);
        mesh.geometry.setDrawRange(0,Infinity);
      }
      mesh.visible=true;
    }
    this.held.length=0;
  }
}
