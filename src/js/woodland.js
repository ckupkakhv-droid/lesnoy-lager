// The same world-space light drives the ground, sky and particle colours.
// The in-game clock wraps after dawn. Keep the warm ramps continuous there.
export function sunlight(clock) {
  const smooth = x => {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  };
  const dusk = smooth((clock - 130) / 42) * (1 - smooth((clock - 172) / 32));
  const dawn = clock > 240 ? smooth((clock - 246) / 24) : 1 - smooth(clock / 55);
  return Math.max(dusk, dawn * 0.76);
}

export const woodlandFloor = `
  // A soft penumbra broken by shafts of sunlight. Use the existing noise
  // samples, keeping the shader free of additional texture fetches.
  vec2 foot = P - rangerLight.xy;
  float day = 1.0 - rangerLight.z;
  float streak = (P.x + P.y*.43) * 1.38 + n*3.35 + n2*.62 + rangerLight.w;
  float beam = smoothstep(.16, .95, sin(streak)) * smoothstep(.26,.64,n2+.1*stroke);
  float shade = smoothstep(.22,.74,n*.62+n2*.38);
  vec3 canopy = mix(vec3(.64,.81,.89), vec3(1.09,1.08,.97), shade);
  col *= mix(vec3(.83,.94,1.08),canopy,day);
  col += col * vec3(.32,.23,.05) * beam * day * (1.-.6*ao);
  float hearth = max(0.,1.0-dot(P,P)*.122);
  col += vec3(.78,.28,.044)*hearth*hearth*(.09+.91*rangerLight.z);
  vec2 stall = P-vec2(5.03,3.67);
  float candle = max(0.,1.0-dot(stall,stall)*.121);
  col += vec3(.57,.214,.032)*rangerLight.z*candle*candle;
  vec2 shadow = vec2(foot.x-foot.y*.46, foot.y*1.67);
  shadow.x += .24;
  col *= 1.0 - .41*pow(max(0.,1.0-dot(shadow,shadow)),2.);
`;

const vertexShader = `
attribute vec4 tint;
// x: diameter in world units, y: shape, zw: rotation
attribute vec4 sizeKind;
uniform float height;
varying vec4 vTint;
varying vec3 vForm;
void main(){
  vec4 eye = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * eye;
  gl_PointSize = clamp(height * projectionMatrix[1][1] * sizeKind.x / max(1.,-eye.z), 1., 55.);
  vTint = tint;
  vForm = sizeKind.yzw;
}`;
const fragmentShader = `
varying vec4 vTint;
varying vec3 vForm;
void main(){
  vec2 p = gl_PointCoord * 2. - 1.;
  float d = dot(p,p);
  float halo = max(0.,1.-d);
  float a = halo*halo*.43 + 1.-smoothstep(.01,.12,d);
  float kind = vForm.x;
  vec3 colour = vTint.rgb;
  if (kind>2.5) {
    // All silhouettes fit inside the sprite, including on a diagonal.
    vec2 uv = vec2(dot(vForm.yz,p), dot(vec2(-vForm.z,vForm.y),p));
    float x = uv.x, y = uv.y;
    if (kind>5.5) {
      // A brass glint, with a bright core and four pointed rays.
      vec2 q = abs(uv);
      float rim = min(q.x,q.y) + .21*max(q.x,q.y);
      a = max(.6*halo*halo,1.-smoothstep(.13,.21,rim));
      colour += vec3(.55,.65,.42)*halo*halo;
    } else if (kind>4.5) {
      // Folded paper streamer with a clipped end.
      y += .18*x*(1.-abs(x));
      float side = max(abs(y)-.24, abs(x)-.76+.15*y);
      a = 1.-smoothstep(-.075,.075,side);
      colour *= x+y*.6 > .05 ? 1.15 : .62;
    } else {
      // Broad leaves have a curved midrib. Pine and spruce have three
      // distinct pairs of needles connected to the same stem.
      float rib = y-.08*(1.-x*x);
      float width = .44*(1.-x*x*1.35);
      if (kind>3.5) {
        float slant = x-abs(rib)*.8;
        float needle = min(abs(slant+.46),min(abs(slant+.04),abs(slant-.36)));
        width = min(.1-needle,.42-.22*x-abs(rib));
      } else width -= abs(rib);
      float stem = .06-abs(rib);
      a = 1.-smoothstep(-.075,.055,max(abs(x)-.90, -max(stem,width)));
      colour *= rib > 0. ? .62 : 1.12;
      colour += vec3(.26,.17,.025)*(1.-smoothstep(.01,.07,abs(rib)));
    }
  } else if (kind>1.5) {
    a = halo*halo;
  } else if (kind>.5) {
    vec2 q = abs(p);
    a = max(a, (1.-smoothstep(.025,.135,min(q.x,q.y)))*halo);
  }
  gl_FragColor = vec4(colour,min(1.,a)*vTint.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// A fixed pool, one draw call, no texture downloads or postprocessing pass.
const MAX_BURST = 76;
const AMBIENT = { high: 80, medium: 46, lite: 20, low: 0 };
const INTENSITY = { high: 1, medium: 0.8, lite: 0.55, low: 0.33 };
const MAX = MAX_BURST + AMBIENT.high;
// Linear-light tints shared by every particle of a given colour.
const crowns = {
  pine: [[.22,.47,.10],[.56,.74,.12],[.92,.56,.14]],
  spruce: [[.08,.38,.20],[.29,.59,.22],[.69,.75,.19]],
  birch: [[1.14,.58,.09],[.86,.92,.16],[.52,.68,.11]],
  oak: [[.54,.12,.02],[.68,.74,.10],[1,.52,.06]]
};
const splinters=[[1.1,.646,.257],[.834,.365,.112],[1,.862,.517]];
const streamers = [[.14,.8,.54],[1.55,.56,.07],[1.1,.19,.085],[1.15,.88,.36],[.21,.59,.79]];
export class WoodlandFX {
  constructor(stage, motion, {Geometry, Attribute, Shader, Points}) {
    this.stage = stage;
    this.motion = motion;
    this.clock = 0;
    this.cursor = 0;
    this.walk = 0;
    // x, y, z, offset toward the camera, apparent diameter, district.
    this.pathLights=[-4.35,1.42,5.85,.7,1.42,-9.45];
    this.lampSites = [
      3.770,1.566,3.210,.18,.96,3, 6.287,1.566,4.129,.18,.96,3,
      -44.335,1.59,-34.982,.145,.69,0, -42.094,1.59,-35.275,.145,.69,0,
      -54.85,1.518,-27.52,.25,1.05,1,
      -141.09,1.63,-31.96,.28,.84,2, -139.51,1.63,-31.96,.28,.84,2,
      80.091,1.985,-204.031,.163,1.324,8, 85.308,1.985,-200.949,.167,1.37,8,
      82.935,1.667,-208.229,.147,1.034,8, 82.935,1.667,-205.499,.147,1.15,8,
      112.3,1.8,-208.62,.21,1.39,7, 116.2,1.8,-203.38,.21,1.39,7,
      120.55,1.8,-208.62,.21,1.39,7, 122.63,1.8,-203.44,.21,1.39,7,
      -53.83,1.98,-93.47,.15,.86,4, -56.52,1.89,-96.43,.16,.82,4, -59.24,1.946,-94.184,.184,1.07,4,
      -53.83,1.98,-96.53,.15,.84,5, -56.52,1.89,-93.84,.16,.82,5, -59.04,1.91,-96.24,.16,.96,6
    ];
    this.particles = Array.from({length: MAX_BURST}, () => ({life: 0}));
    const geo = new Geometry();
    const attribute = (name, width) => {
      const field = new Attribute(new Float32Array(MAX * width), width);
      field.setUsage(35048); // DynamicDrawUsage
      geo.setAttribute(name, field);
      return field;
    };
    this.xyz = attribute("position", 3);
    this.rgba = attribute("tint", 4);
    this.size = attribute("sizeKind", 4);
    this.height = {value: 1};
    const material = new Shader({
      vertexShader, fragmentShader, transparent: true, depthWrite: false,
      uniforms: {height: this.height}
    });
    this.cloud = new Points(geo, material);
    this.cloud.name = "Woodland · pollen, fireflies and sparks";
    this.cloud.frustumCulled = false;
    geo.setDrawRange(0,0);
    stage.scene.add(this.cloud);
  }

  // Debris travels along the fallen crown, with the first third near
  // the stump so a tree falling behind a roof still reads as an impact.
  fell(tree, species, reach, floor, tipFloor) {
    const {x,z,fallX,fallZ} = tree;
    const {camLook,level} = this.stage;
    if (this.motion?.matches || Math.abs(camLook.x-x)>22 || Math.abs(camLook.z-z)>22) return;
    const count = Math.ceil((tree.by === 0 ? 32 : 12)*INTENSITY[level]);
    const palette = crowns[species] || crowns.pine;
    const needles = species === "pine" || species === "spruce";
    for (let i=0;i<count;i++) {
      const p = this.particles[this.cursor++ % MAX_BURST];
      const u = .15 + (i*.618 % .86);
      const a = i*2.39996 + this.clock, r = Math.random();
      const speed = 1.35+r*2;
      p.x = x+fallX*u*reach;
      p.y = floor + (tipFloor-floor)*u + .33 + r*.32;
      p.z = z+fallZ*u*reach;
      p.vx = Math.cos(a)*speed + fallX*.46;
      p.vz = Math.sin(a)*speed + fallZ*.46;
      p.vy = 1.75 + r*1.64;
      p.span = p.life = .83+r*.52;
      p.size = .26+r*.22;
      p.kind = needles && i%4!==0 ? 4 : 3;
      p.phase = a;
      p.spin = (i%2 ? 1 : -1)*(3+i%6);
      p.tint = palette[i%palette.length];
    }
  }

  chips(x,y,z,dx,dz) {
    if(this.motion?.matches) return;
    const count=Math.ceil(9*INTENSITY[this.stage.level]);
    for(let i=0;i<count;i++) {
      const p=this.particles[this.cursor++%MAX_BURST];
      const speed=.26+.91*Math.random(),side=Math.sin(i*2.4+this.clock)*1.24;
      p.x=x;p.y=y;p.z=z;
      p.vx=-dx*speed+dz*side;p.vz=-dz*speed-dx*side;
      p.vy=.57+1.18*Math.random();
      p.kind=5;
      p.span=p.life=.295+.129*p.vy;
      p.phase=i;p.spin=(i%2?1:-1)*(8+1.06*i);p.tint=splinters[i%3];
      p.size=.069+.076*Math.random();
    }
  }

  splash(x,y,z,dx,dz) {
    if(this.motion?.matches) return;
    const drops=Math.ceil(12*INTENSITY[this.stage.level]);
    for(let i=0;i<drops;i++) {
      const p=this.particles[this.cursor++ % MAX_BURST];
      const speed=.7+Math.random()*1.23,spray=.93*Math.cos(2.4*i);
      p.x=x;p.y=y;p.z=z;
      p.vx=dx*speed+dz*spray;p.vz=dz*speed-dx*spray;
      p.vy=.6+1.93*Math.random();
      p.kind=0;
      p.span=p.life=p.vy*.24;
      p.size=.044+.119*Math.random();
    }
  }

  burst(kind, x, y, z) {
    const {level, camLook} = this.stage;
    if (this.motion?.matches || Math.abs(camLook.x-x)>22 || Math.abs(camLook.z-z)>22) return;
    const dust=kind==="step",stamp=kind==="stamp",sale=kind==="sale",ore=kind==="ore";
    const count = Math.ceil((dust ? 2 : sale ? 10 : ore ? 15 : stamp ? 44 : 26) * INTENSITY[level]);
    for (let i=0; i<count; i++) {
      const p = this.particles[this.cursor++ % MAX_BURST];
      const a = i * 2.4 + this.clock, r = Math.random();
      const speed = dust ? .25 : sale ? .65+r*.8 : stamp ? 1.8+r*2.4 : 1.3+r*2;
      const radius = dust ? 0 : sale ? .18 : stamp ? .35 : .72;
      p.x = x+radius*Math.cos(a); p.y = y; p.z = z+radius*Math.sin(a);
      p.vx = Math.cos(a)*speed; p.vz = Math.sin(a)*speed;
      p.vy = dust ? .5 : sale ? 1.8+r*1.2 : stamp ? 2.3+r*2.7 : 1.8+r*4;
      p.span = p.life = dust ? .46 : sale ? .48+r*.32 : stamp ? 1.04+r*.46 : .68+r*.51;
      p.kind = dust ? 2 : stamp ? (i%3 ? 5 : 6) : 1;
      p.size = dust ? .27 : sale ? .19+r*.12 : stamp ? .23+r*.19 : .23+r*.23;
      p.phase = a;
      p.spin = (i%2 ? 1 : -1)*(3+i%7);
      p.tint = streamers[i%streamers.length];
      if(ore) {
        p.x=x;p.y=y;p.z=z;
        p.kind=i%4?1:6;
        p.vx=.32+r*1.49;p.vz=-1.24*Math.abs(Math.sin(a));
        p.vy=.23+1.79*Math.cos(i*17);
        p.span=p.life=.17+r*.29;
        p.size=.044+.084*r;
      }
    }
  }

  lampOpen(group) {
    if(group===8) return !!this.stage.campPortView160?.root.visible;
    if(group===7) return !!(this.stage.campPortView160?.root.visible && this.stage.campPortView160?.pier172.visible);
    if(group===3) return true;
    if(group>=4) return !!this.stage.mineView184?.mineLamps.group.visible && this.stage.gameRef.mine184.light190>=group-4;
    const d=this.districts;
    if(!d) return false;
    if(group===0) return d.river?.root?.visible && d.river.stations?.visible;
    if(group===1) return d.rail.root?.visible;
    const hall=d.forest.wildlife;
    return hall?.root?.visible && hall.hallDetails?.[2]?.visible;
  }

  lightHero(x,z,night) {
    const lamp=this.stage.hero?.char?.skinMesh?.material?.userData?.lantern?.value;
    if (!lamp) return;
    lamp[3]=0;
    if(night<.001) return;
    // The hearth and the two lanterns at the stall are continuous sources.
    // Aim at the centre of the counter to avoid a snap between its ends.
    let x0=0, y0=.84, z0=0, dist=x*x+z*z;
    const till=(x-5.03)**2+(z-3.67)**2;
    if(till<dist) {x0=5.03; y0=1.58; z0=3.67; dist=till;}
    const poles=this.pathLights;
    for(let i=0;i<poles.length;i+=3) {
      const d=(x-poles[i])**2+(z-poles[i+2])**2;
      if(d<dist) {dist=d;x0=poles[i];y0=poles[i+1];z0=poles[i+2];}
    }
    if((x<-28 || x>76) && this.districts) {
      // Blend the pair of lights on either side of a doorway. Losing
      // the closest source used to flip the shadows across both cheeks.
      let sum=0, xx=0, yy=0, zz=0;
      const a=this.lampSites;
      for(let i=0;i<a.length;i+=6) {
        const d=(x-a[i])**2+(z-a[i+2])**2;
        if(d>=11 || !this.lampOpen(a[i+5])) continue;
        const w=(1-d/11)**2/(.9+d);
        sum+=w;xx+=w*a[i];yy+=w*a[i+1];zz+=w*a[i+2];
        dist=Math.min(dist,d);
      }
      if(sum) {x0=xx/sum;y0=yy/sum;z0=zz/sum;}
    }
    if(dist>=11) return;
    const f=1-dist/11;
    const energy=y0<1 ? 2.5+.127*Math.sin(this.clock*9) : 1.93;
    lamp[0]=x0;lamp[1]=y0;lamp[2]=z0;lamp[3]=night*energy*f*f;
  }

  // Small halos sit just outside the glass, in front of the metal cage.
  // Reserve slots from the pollen budget. Hidden districts use none.
  lamps(night) {
    if (!this.districts || night<.1) return 0;
    const {camLook,camera}=this.stage;
    const count=Math.floor(this.lampSites.length/6);
    let n=0;
    for(let i=0;i<count;i++) {
      const o=i*6;
      const x=this.lampSites[o], z=this.lampSites[o+2];
      if (Math.abs(camLook.x-x)>14 || Math.abs(camLook.z-z)>14) continue;
      if (!this.lampOpen(this.lampSites[o+5])) continue;
      const y=this.lampSites[o+1], r=this.lampSites[o+3], size=this.lampSites[o+4];
      const dx=camera.position.x-x, dy=camera.position.y-y, dz=camera.position.z-z;
      const f=r/Math.max(.001,Math.hypot(dx,dy,dz));
      this.xyz.setXYZ(n,x+dx*f,y+dy*f,z+dz*f);
      this.rgba.setXYZW(n,3.8,1.36,.15,.41*night);
      this.size.setXY(n++,size,2);
    }
    const wharf=this.stage.campPortView160;
    return wharf ? wharf.deckHalos(this,n,wharf,night) : n;
  }

  tick(dt, hero, hidden) {
    const {level, camLook, night190: night, renderer} = this.stage;
    const quiet = this.motion?.matches;
    const time = this.clock += quiet ? 0 : dt;
    this.lightHero(hero.x,hero.z,night);
    const floor = this.stage.campGround238.material.userData.rangerLight.value;
    floor.set(hero.x,hero.z,night,Math.sin(time*.28)*.23);
    if (hidden || quiet) {
      this.cloud.visible = false;
      for (const p of this.particles) p.life = 0;
      return;
    }
    const count = AMBIENT[level];
    if (count && hero.speed > 2.1 && (this.walk += dt*hero.speed) > .91) {
      this.walk %= .91;
      this.burst("step", hero.x, this.stage.hero.root.position.y+.06, hero.z);
    }
    this.height.value = renderer.domElement.height * .5;
    const adit=hero.x<-53 && hero.x>-61 && Math.abs(hero.z+95)<2.3;
    let n=this.lamps(adit ? Math.max(.74,night) : night);
    const vessel=this.stage.gameRef?.seaView;
    const wharf=this.stage.campPortView160;
    if(wharf && vessel?.offshore && vessel.vehicle<0) n=wharf.engineTrail(this,n,wharf,night);
    if(adit && this.stage.mineView184?.mineLamps.group.visible) {
      // Dust hangs in the warm work lights. Use the existing point pool.
      const grains=level==="low"?10:level==="high"?40:24;
      for(let i=0;i<grains;i++) {
        const a=i*5.36+time*.73;
        const x=-59.25+i*1.762%4.36+.14*Math.sin(a);
        const y=.67+1.38*(i*.627%1)+.14*Math.sin(a*.63);
        const z=-96.22+2.35*(i*.382%1)+.17*Math.cos(a);
        const pulse=.5+.5*Math.sin(a*.56+i);
        this.xyz.setXYZ(n,x,y,z);
        this.rgba.setXYZW(n,1.73,1.31,.84,.09+.48*pulse);
        this.size.setXY(n++,.018+.022*pulse,0);
      }
    }
    // A wrapping world grid keeps nearby motes in place while the camera moves.
    for (let i=n; i<count && !adit && !vessel?.offshore; i++) {
      const angle = time*.56+i*1.61;
      const x = i*7.31 + Math.floor((camLook.x-i*7.31+10)/20)*20 + .36*Math.sin(angle);
      const z = i*5.79 + Math.floor((camLook.z-i*5.79+8)/16)*16 + .31*Math.cos(angle*.73);
      const y = .4 + (i*1.231%2.85)*(1-.69*night) + .27*Math.sin(angle*.86);
      const pulse = .5+.5*Math.sin(i*31.7+time*(1.3+(i%5)*.24));
      const edge = Math.min(1, 10-Math.abs(x-camLook.x),8-Math.abs(z-camLook.z));
      if (edge<=0) continue;
      this.xyz.setXYZ(n,x,y,z);
      this.rgba.setXYZW(n,1.8,1.21+night*.22,.44+night*.12,edge*pulse*(.65+.35*night));
      this.size.setXY(n++,.074 + pulse*(.054+.17*night),0);
    }
    for (const p of this.particles) {
      if (p.life<=0 || (p.life-=dt)<=0) continue;
      const t=p.span-p.life, fade=p.life/p.span;
      if (p.kind>=3) {
        const leaf = p.kind<=4, glint = p.kind===6;
        const turn = p.phase+p.spin*t;
        const glide = t*(1-(leaf ? .38 : .27)*(1-fade));
        const wave = Math.sin(2*turn)*(1-fade);
        const h = p.vy*t - (leaf ? 2.58 : 3.48)*t*t;
        this.xyz.setXYZ(n,p.x+p.vx*glide+wave*.18,p.y+h,p.z+p.vz*glide+wave*.12);
        const light = leaf ? (1-.52*night)*(.86+.26*wave) : 1;
        const [red,green,blue] = p.tint;
        const strength = Math.min(1,fade*3);
        if (glint) this.rgba.setXYZW(n,2.2,1.22,.16,strength);
        else this.rgba.setXYZW(n,red*light,green*light,blue*light,strength);
        const size = p.size*strength*(glint ? 1.1 : .86+.16*Math.cos(turn*1.7));
        this.size.setXYZW(n++,size,p.kind,Math.cos(turn),Math.sin(turn));
      } else {
        const dust=p.kind===2;
        const h = p.vy*t - (dust ? .31 : 3.2)*t*t;
        this.xyz.setXYZ(n,p.x+p.vx*t,p.y+h,p.z+p.vz*t);
        if (p.kind===0) this.rgba.setXYZW(n,.54,.79,1.1,fade*(.87-.36*night));
        else if (dust) this.rgba.setXYZW(n,.93,.69,.36,fade*.33);
        else this.rgba.setXYZW(n,2.4,1.1+fade*.36,.11,Math.min(1,fade*2));
        this.size.setXY(n++,p.size*(dust ? 1+t*2 : .5+fade),p.kind);
      }
    }
    this.cloud.visible = n>0;
    if (n) {
      this.cloud.geometry.setDrawRange(0,n);
      this.xyz.needsUpdate = this.rgba.needsUpdate = this.size.needsUpdate = true;
    }
  }
}
