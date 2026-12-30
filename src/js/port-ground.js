import {skidLoops,padHeight} from "./skidway.js";

// A short local wake shared by all visible wheels. The four most recent
// splashes suffice even on a bend. No render target or dynamic texture.
export class TyreWake {
  constructor() {
    this.data=new Float32Array(16);
    this.next=0;
    this.active=false;
  }
  advance(dt,quiet=false) {
    if(!this.active) return;
    const marks=this.data;
    this.active=false;
    for(let j=2;j<16;j+=4) {
      if(!marks[j+1]) continue;
      if(quiet || (marks[j]+=Math.max(0,dt||0))>=.79) marks[j+1]=0;
      else this.active=true;
    }
  }
  impact(x,z,speed) {
    if(!(speed>0)) return;
    const i=this.next,marks=this.data;
    marks[i]=x;marks[i+1]=z;marks[i+2]=0;marks[i+3]=Math.min(1,speed);
    this.active=true;
    this.next=(i+4)%16;
  }
}

export function paintSkidways(material,stage,roads,vectors,gravelTile,liftShadow,timber,roots,wake) {
  const tones=stage.campGround238.districts;
  material.customProgramCacheKey=()=>"saltwind-roads-v6";
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,tones,{wetMarks:{value:wake.data},rootShade:{value:roots},liftShadow,timber:{value:timber},skidMap:{value:roads},haulers:{value:vectors},gritTile:gravelTile.tile,gritReady:gravelTile.ready});
    shader.vertexShader="varying vec3 yardPos;\n"+shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      yardPos=position;
    `);
    shader.fragmentShader=`
      varying vec3 yardPos;
      uniform sampler2D skidMap,districtNoise,districtInk,districtLitter;
      uniform vec4 districtLight,haulers[4],timber[4],liftShadow,wetMarks[4];
      uniform sampler2D gritTile,rootShade;
      uniform float gritReady;
      float earth(vec2 p) {
        vec2 f=fract(p);
        return texture2D(districtNoise,(floor(p)+f*f*(3.-2.*f)+.5)/128.).r;
      }
    `+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=yardPos.xz;
      vec2 world=p+vec2(48.,-206.);
      vec2 offset=texture2D(districtInk,p*.173).rg-.5;
      vec4 leaf=texture2D(districtLitter,p*.398+offset*.12);
      float n=earth(p*.48),detail=earth(p*1.93);
      float dusk=districtLight.z;
      vec2 wobble=offset*.24+vec2(n-.5,detail-.5)*.117;
      vec4 roads=texture2D(skidMap,(p+vec2(10.,40.)+wobble)*vec2(.013333333,.0125));
      float gravel=smoothstep(.04,.91,roads.r+offset.x*.35+(detail-.5)*.26);
      float close=1.-smoothstep(.043,.114,length(fwidth(p)));
      float fleck=(texture2D(districtNoise,p*.143).r-.5)*close;
      vec3 stone=texture2D(gritTile,p*.326+wobble*.048).rgb;
      float grain=(dot(stone,vec3(.299,.587,.114))-.505)*gritReady;
      float grit=dot(offset,vec2(.69,.46))+.21*(leaf.r-.45)+fleck*.41+grain*.34;
      float rut=smoothstep(.19,.89,roads.g+grit*.64);
      float wood=smoothstep(-.018,.046,diffuseColor.g-diffuseColor.r);
      vec3 grass=mix(vec3(.091,.133,.042),vec3(.317,.349,.137),n*.52+detail*.29+leaf.r*.19);
      grass*=1.+grit*.56-leaf.b*.31;
      vec3 local=mix(diffuseColor.rgb,grass,wood*.75);
      local=mix(local,vec3(.37,.267,.154)*(.78+detail*.23+n*.19),gravel*.87);
      // Project an alternating chevron into the two actual ruts.
      float ridge=(roads.g-.35)*.61+wobble.y*.29;
      float tread=smoothstep(.23,.72,fract(p.x*3.83+ridge))*(1.-smoothstep(.053,.207,length(fwidth(p))));
      local*=1.-rut*(.227+.16*tread+n*.11);
      float loam=smoothstep(.12,.55,roads.r)*(1.-smoothstep(.63,.87,roads.r));
      local=mix(local,vec3(.267,.169,.073)*(.75+detail*.38+grit),loam*.436);
      local*=.91+grit*.87+n*.16;
      vec2 foot=world-districtLight.xy;
      float shade=roads.a*.58+max(0.,1.-dot(foot,foot)*2.)*.38;
      float canopy=texture2D(rootShade,(p+vec2(0.,40.)+wobble*.36)*vec2(.015625,.0125)).r;
      shade+=canopy*(.61+.21*detail);
      float leaves=smoothstep(.39,.76,.53*n+.33*detail+.14*leaf.a);
      local*=mix(vec3(.72,.82,.83),vec3(1.05,1.,.92),leaves);
      local*=1.+grain*(.824+gravel*.359);
      float wet=roads.b+(grit-.025)*.58+(detail-.5)*.28+(.5-n)*.154;
      local*=1.-.44*smoothstep(.07,.53,wet);
      float pool=smoothstep(.466,.535,wet);
      vec3 reflection=vec3(0.);
      float glint=0.;
      vec2 ray=vec2(0.);
      vec2 flow=vec2(0.);
      float crest=0.;
      if(roads.b>.16) {
        ray=clamp((cameraPosition.xz-world)/max(cameraPosition.y,.1),vec2(-2.),vec2(2.));
        for(int k=0;k<4;k++) {
          vec4 ring=wetMarks[k];
          if(ring.w<=0.) continue;
          vec2 separation=p-ring.xy;
          float dd=dot(separation,separation);
          if(dd>1.152) continue;
          float dist=sqrt(dd+.0001);
          float energy=(1.-smoothstep(.03,.79,ring.z))*ring.w;
          float rim=dist-ring.z*1.18-.102+offset.x*.129+fleck*.033;
          float wave=1.-smoothstep(.001,.068,abs(rim));
          float back=(1.-smoothstep(.001,.053,abs(rim+.158)))*.64;
          float trough=1.-smoothstep(.017,.064,abs(rim+.073));
          flow+=separation/dist*((wave+back-trough)*energy*.19);
          crest+=energy*(wave+back-.245*trough);
        }
        vec2 delta=cameraPosition.xz-world;
        float facing=clamp(cameraPosition.y*inversesqrt(dot(delta,delta)+cameraPosition.y*cameraPosition.y),.1,1.);
        float fresnel=(1.-facing)*(1.-facing);
        glint=smoothstep(.71,.91,detail+offset.y+dusk*.15);
        float ripple=earth(p*vec2(4.5,26.))-.5;
        float pine=smoothstep(.15,.53,earth((p+flow-ray*2.17)*vec2(2.66,.794))+.08*ripple);
        vec3 mirror=mix(vec3(.107,.223,.181),vec3(.241,.377,.411),pine);
        mirror=mix(mirror,vec3(.682,.759,.758),fresnel+.34*glint+.2*ripple);
        reflection=mirror*(.665+.44*glint)*mix(vec3(1.),vec3(.22,.31,.52),dusk);
        local=mix(local,vec3(.065,.067,.033),pool);
        // Damp ochre lip and tiny flashes on the windward side.
        float bank=1.-smoothstep(.008,.048,abs(wet-.518));
        local+=vec3(.344,.303,.193)*bank*smoothstep(.44,.79,n+detail*.24+fleck);
        flow+=offset*.187;
        local+=vec3(.12,.105,.07)*smoothstep(.41,.5,wet)*(1.-pool);
      }
      vec3 beams=vec3(0.);
      if(p.x>26. && p.x<43. && p.y> -5. && p.y<8.) {
        vec2 building=max(abs(p-vec2(36.96,-.864))-vec2(1.784,1.632),vec2(0.));
        float corner=dot(building,building);
        shade+=.68*max(0.,1.-corner*.513);
        vec2 threshold=abs(p-vec2(34.,4.084))-vec2(1.975,.834);
        shade+=.337*(1.-smoothstep(.032,.42,max(threshold.x,threshold.y)));
        vec2 stand=p-vec2(32.091,1.969);
        vec2 lamp=p-vec2(37.308,5.051);
        vec2 eaves=vec2(p.x-34.935,abs(p.y+.864)-1.365);
        float bloom=max(0.,1.-min(dot(stand,stand),dot(lamp,lamp))*.17);
        float door=max(0.,1.-dot(eaves,eaves)*.236);
        beams=vec3(1.,.51,.131)*dusk*(.98*bloom*bloom+.766*door*door);
        if(pool>0.) {
          vec2 dir=(cameraPosition.xz-world)/max(cameraPosition.y,.5);
          vec2 block=abs(p-dir*1.14-vec2(36.96,-.864)+offset*.243);
          float mass=1.-smoothstep(1.446,1.789,max(block.x,block.y));
          reflection=mix(reflection,vec3(.232,.111,.063),mass*.684);
          vec2 glint=stand-dir*1.948+offset*.647;
          float lantern=1.-smoothstep(.11,.678,length(glint));
          beams+=vec3(1.84,.77,.166)*lantern*(.222+dusk);
        }
      }
      if(liftShadow.x>0. && p.x>=52. && abs(p.y)<5.) {
        vec2 st=p-liftShadow.xy;
        vec2 q=vec2(dot(st,vec2(.99468,-.10306)),dot(st,vec2(.10306,.99468)));
        vec2 r=abs(q)-vec2(.94,.64);
        float contact=1.-smoothstep(-.161,.355,max(r.x,r.y));
        vec2 sl=abs(q-vec2(1.71,.003))-vec2(.815,1.13);
        float load=liftShadow.z*(1.-smoothstep(-.13,.389+.4*liftShadow.w,max(sl.x,sl.y)));
        vec2 logs=min(abs(p-vec2(56.,-1.102)),abs(p-vec2(58.5,-1.411)))-vec2(.887,1.17);
        float stored=1.-smoothstep(-.105,.368,max(logs.x,logs.y));
        shade+=max(.45*stored,max(.674*contact,load*.48));
        float fill=(1.-smoothstep(.096,3.8,abs(q.x-1.55)))*
          (1.-smoothstep(.03,1.277,abs(abs(q.y)-.456)))*smoothstep(.341,1.4,q.x);
        beams+=vec3(.99,.623,.333)*dusk*fill;
      }
      if(abs(p.y)>8. && abs(p.y)<34.) {
        for(int i=0;i<4;i++) {
          vec4 cab=haulers[i];
          vec2 off=p-cab.xy;
          vec4 bundle=timber[i];
          // A manual cart has no cab, headlights or long chassis.
          // The unused timber slot flags the smaller footprint.
          if(bundle.w<0.) {
            vec2 u=p-bundle.xy;
            if(dot(u,u)<5.) {
              vec2 q=vec2(dot(u,vec2(cab.w,-cab.z)),dot(u,cab.zw));
              vec2 o=abs(q)-vec2(.439,.575);
              float contact=1.-smoothstep(-.098,.309,max(o.x,o.y));
              vec2 wheel=abs(vec2(abs(q.x)-.529,q.y));
              shade+=max(.681*contact,.86*(1.-smoothstep(.047,.172,max(wheel.x,wheel.y*.55))));
              if(pool>0.) {
                vec2 w=u-ray*.45+flow;
                vec2 r=abs(vec2(dot(w,vec2(cab.w,-cab.z)),dot(w,cab.zw)))-vec2(.446,.689);
                reflection=mix(reflection,vec3(.257,.133,.048),.58*(1.-smoothstep(-.05,.19,max(r.x,r.y))));
              }
            }
            continue;
          }
          if(bundle.w>0.) {
            vec2 d=abs(p-bundle.xy-vec2(-.139,.074)*bundle.z);
            vec2 o=d-vec2(.465,1.034);
            float penumbra=1.-smoothstep(-.135,.212+.252*bundle.z,max(o.x,o.y));
            shade+=.67*penumbra*bundle.w;
          }
          if(dot(off,off)>54.) continue;
          vec2 r=vec2(dot(off,vec2(cab.w,-cab.z)),dot(off,cab.zw));
          vec2 o=max(abs(r-vec2(0.,-.19))-vec2(.642,1.98),vec2(0.));
          shade+=max(0.,1.-dot(o,o)*1.13)*.695;
          vec2 hub=vec2(abs(r.x)-.733,min(abs(r.y-1.451),min(abs(r.y+.94),abs(r.y+1.97))));
          shade+=.44*(1.-smoothstep(.126,.304,max(abs(hub.x),hub.y*.78)));
          if(r.y>1.74 && r.y<6.45 && abs(r.x)<2.9) {
            float near=smoothstep(1.74,2.4,r.y)*(1.-smoothstep(2.71,6.45,r.y));
            float cone=1.-smoothstep(.1,.34+.21*r.y,abs(abs(r.x)-.54));
            beams+=vec3(1.34,.83,.36)*near*cone*dusk;
          }
          if(pool>0.){
            vec2 dir=vec2(dot(ray,vec2(cab.w,-cab.z)),dot(ray,cab.zw));
            vec2 up=vec2(dot(flow,vec2(cab.w,-cab.z)),dot(flow,cab.zw));
            // Separate heights keep the dark tread touching its reflection,
            // below the amber hood, windshield, headlamps and stop lights.
            vec2 rv=r-dir*1.13+up;
            vec2 cabBox=abs(rv-vec2(0.,1.236))-vec2(.825,1.138);
            float cabImage=1.-smoothstep(-.11,.196,max(cabBox.x,cabBox.y));
            reflection=mix(reflection,vec3(.626,.244,.026)*mix(1.,.255,dusk),cabImage*.84);
            vec2 pane=r-dir*1.748+up*1.492;
            vec2 glassBox=abs(pane-vec2(0.,.774))-vec2(.682,.588);
            float glass=1.-smoothstep(-.13,.173,max(glassBox.x,glassBox.y));
            reflection=mix(reflection,(vec3(.075,.163,.182)+.14*glint*vec3(.71,.84,.89))*mix(1.,.38,dusk),glass*.89);
            vec2 wheel=r-dir*.414+up*.57;
            vec2 hubOffset=vec2(abs(wheel.x)-.754,min(abs(wheel.y-1.451),min(abs(wheel.y+.94),abs(wheel.y+1.97))));
            hubOffset.x*=1.41;
            float dist=dot(hubOffset,hubOffset);
            float tyre=1.-smoothstep(.116,.229,dist);
            vec3 enamel=mix(vec3(.026,.032,.036),vec3(.59,.244,.035)*mix(1.,.36,dusk),1.-smoothstep(.016,.049,dist));
            reflection=mix(reflection,enamel,tyre*.95);
            vec2 lens=abs(vec2(abs(rv.x)-.538,rv.y-2.412));
            float head=(1.-smoothstep(.014,.244,max(lens.x,lens.y*.61)))*smoothstep(-.31,.34,dir.y);
            beams+=vec3(1.,.794,.475)*head*(.61+1.95*dusk);
            vec2 stopLamp=r-dir*.727+up;
            vec2 rear=abs(vec2(abs(stopLamp.x)-.756,stopLamp.y+2.627));
            float tail=(1.-smoothstep(.014,.198,max(rear.x,rear.y*.51)))*smoothstep(-.19,.49,-dir.y);
            beams+=vec3(.992,.054,.013)*tail*(.081+.462*dusk);
          }
        }
      }
      reflection=max(vec3(0.),reflection+crest*mix(vec3(.378,.416,.434),vec3(.125,.172,.211),dusk));
      diffuseColor.rgb=local*(1.-min(.82,shade));
    `).replace("#include <opaque_fragment>",`
      outgoingLight+=reflection*pool*(1.-min(.69,shade))*.71+beams*(.34+pool*.44);
      #include <opaque_fragment>
    `);
  };
}


// Forested ridges behind the railway close the horizon seen between
// the trunks. This is purely scenery, outside the traversable area.
export function ridgeArt(b,hash) {
  const ridge=(x,z,dx,dz,ox,oz,count,seed)=>{
    const point=(i,j)=>{
      const h=hash(i+ox*7,j+oz);
      const n=[0,5,10,19,32][j],hill=[-.33,.32,1.1,2.1,1.4][j];
      const a=i+Math.sin(i*8)*.16;
      return [x+dx*a+n*ox,hill+(h-.4)*.68*j,z+dz*a+n*oz];
    };
    for(let i=0;i<count;i++) for(let j=0;j<4;j++) {
      const col=["#70734f","#697055","#596b4c","#555f4a"][j];
      const a=point(i,j),v=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
      const h=hash(i+seed,j+2),colour=.91+h*.16;
      b.quad(a,v,c,d,col,colour);
      if(j===0 || j===1 && i%4===0) continue;
      for(let k=0;k<2;k++) {
        const s=hash(i*6+k,j*31+seed),t=k*.46+s*.48;
        const x1=d[0]+(c[0]-d[0])*t,z1=d[2]+(c[2]-d[2])*t;
        if(Math.abs(z1)<8.7 || x1>60 || x1< -2 && Math.abs(z1)<13) continue;
        const y=d[1]+(c[1]-d[1])*t-.11,size=2.4+s*4.1;
        const color=s>.58?"#355b4c":"#3f624a";
        for(let l=0;l<2;l++) {
          const width=size*(.325-.092*l);
          const tip=[x1+.13,y+size*(.67+.33*l),z1];
          const ring=m=>[x1+Math.cos(m*1.571+h)*width,y+size*(l*.27-.04),z1+Math.sin(m*1.571+h)*width];
          for(let m=0;m<4;m++) b.face(ring(m+1),ring(m),tip,color,.77+.28*l+.076*(m%2));
        }
      }
    }
  };
  ridge(-.14,-60,0,4.8,-1,0,25,27);
  ridge(-5,37,4.3,0,0,1,16,28);
  ridge(-5,-37,4.3,0,0,-1,16,29);
}

export function skidStones(b,hash) {
  for(const [a,d,z,r] of skidLoops) {
    for(let i=0;i<65;i++) {
      const n=hash(z,i),k=hash(i+41,z),o=hash(i+12,z+4);
      const x=a+(d-a)*k;
      const v=z+(i%2?-1:1)*(r+1.23+n*.93);
      const y=padHeight(x,v)+.004;
      if(o<.47) {
        const size=.04+.105*k;
        const p=j=>[x+Math.cos(1.25663*j+n)*size,y-.03,v+Math.sin(1.25663*j+n)*size*.58];
        for(let j=0;j<5;j++) b.face(p(j+1),p(j),[x+.02,y+.46*size,v],"#938374",.83+.05*j);
      } else {
        for(let j=0;j<4;j++) {
          const t=1.61*j+k*3.67;
          const dx=Math.cos(t),dz=Math.sin(t),s=.13+n*.16;
          const p=[x+dx*.059,y-.045,v+dz*.059],q=[x+dx*.059+dz*.069,y-.018,v+dz*.059-dx*.069];
          b.face(q,p,[x+dx*s,y+.065+o*.119,v+dz*s],j%2?"#7c8946":"#687f43",.77+j*.13);
        }
      }
    }
  }
}
