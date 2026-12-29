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
  vec2 shadow = vec2(foot.x-foot.y*.46, foot.y*1.67);
  shadow.x += .24;
  col *= 1.0 - .41*pow(max(0.,1.0-dot(shadow,shadow)),2.);
`;

const vertexShader = `
attribute vec4 tint;
attribute vec2 sizeKind;
uniform float height;
varying vec4 vTint;
varying float vKind;
void main(){
  vec4 eye = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * eye;
  gl_PointSize = clamp(height * projectionMatrix[1][1] * sizeKind.x / max(1.,-eye.z), 1., 55.);
  vTint = tint;
  vKind = sizeKind.y;
}`;
const fragmentShader = `
varying vec4 vTint;
varying float vKind;
void main(){
  vec2 p = gl_PointCoord * 2. - 1.;
  float d = dot(p,p);
  float halo = max(0.,1.-d);
  float a = halo*halo*.43 + 1.-smoothstep(.01,.12,d);
  if (vKind>1.5) {
    a = halo*halo;
  } else if (vKind>.5) {
    vec2 q = abs(p);
    a = max(a, (1.-smoothstep(.025,.135,min(q.x,q.y)))*halo);
  }
  gl_FragColor = vec4(vTint.rgb,min(1.,a)*vTint.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// A fixed pool, one draw call, no texture downloads or postprocessing pass.
const MAX_BURST = 76;
const AMBIENT = { high: 80, medium: 46, lite: 20, low: 0 };
const INTENSITY = { high: 1, medium: 0.8, lite: 0.55, low: 0.33 };
const MAX = MAX_BURST + AMBIENT.high;
export class WoodlandFX {
  constructor(stage, motion, {Geometry, Attribute, Shader, Points}) {
    this.stage = stage;
    this.motion = motion;
    this.clock = 0;
    this.cursor = 0;
    this.walk = 0;
    this.particles = Array.from({length: MAX_BURST}, () => ({life: 0}));
    const geo = new Geometry();
    const attribute = (name, width) => {
      const field = new Attribute(new Float32Array(MAX * width), width);
      geo.setAttribute(name, field);
      return field;
    };
    this.xyz = attribute("position", 3);
    this.rgba = attribute("tint", 4);
    this.size = attribute("sizeKind", 2);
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

  burst(kind, x, y, z) {
    const {level, camLook} = this.stage;
    if (this.motion?.matches || Math.abs(camLook.x-x)>22 || Math.abs(camLook.z-z)>22) return;
    const dust = kind === "step", leaves = kind === "fell";
    const count = Math.ceil(({step: 2, fell: 14, sale: 12, stamp: 40, build: 32})[kind] * INTENSITY[level]);
    for (let i=0; i<count; i++) {
      const p = this.particles[this.cursor++ % MAX_BURST];
      const a = i * 2.4 + this.clock, r = Math.random();
      const speed = dust ? .25 : leaves ? .65+r : 1.15+r*1.8;
      p.x = x; p.y = y; p.z = z;
      p.vx = Math.cos(a)*speed; p.vz = Math.sin(a)*speed;
      p.vy = dust ? .5 : leaves ? 1+r*1.7 : 2.5+r*2.7;
      p.span = p.life = dust ? .46 : leaves ? 1.15 : .76+r*.47;
      p.kind = dust ? 2 : leaves ? 0 : 1;
      p.size = dust ? .27 : leaves ? .1 : .15+r*.16;
    }
  }

  tick(dt, hero, hidden) {
    const {level, camLook, night190: night, renderer} = this.stage;
    const quiet = this.motion?.matches;
    const time = this.clock += quiet ? 0 : dt;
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
    let n=0;
    // A wrapping world grid keeps nearby motes in place while the camera moves.
    for (let i=0; i<count; i++) {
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
      const t=p.span-p.life, fade=p.life/p.span, dust=p.kind===2;
      const h = p.vy*t - (dust ? .31 : p.kind===0 ? 2.1 : 4.3)*t*t;
      this.xyz.setXYZ(n,p.x+p.vx*t,p.y+h,p.z+p.vz*t);
      if (dust) this.rgba.setXYZW(n,.93,.69,.36,fade*.33);
      else if (!p.kind) this.rgba.setXYZW(n,.71,.88,.18,fade);
      else this.rgba.setXYZW(n,2.4,1.15+fade*.48,.18,Math.min(1,fade*2));
      this.size.setXY(n++,p.size*(dust ? 1+t*2 : .5+fade),p.kind);
    }
    this.cloud.visible = n>0;
    if (n) {
      this.cloud.geometry.setDrawRange(0,n);
      this.xyz.needsUpdate = this.rgba.needsUpdate = this.size.needsUpdate = true;
    }
  }
}
