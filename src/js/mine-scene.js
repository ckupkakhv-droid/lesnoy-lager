// Stone Pass · visual assets only. The simulation and save data stay in main.
import {freightModels, oreReceiver, ballastBins, ballastSurface} from "./shunter.js";
import {railMotion, emptyRun, railBed} from "./freight.js";
import {castingTime, rate as exportRate} from "./voyage.js";
import {ramHead, looseOre, helmetLamp, lampLight, archBlocks, makeFoundry, quarryWall, quarrySide, stoneLight, mountainLight, caveLight, pitWater, underFoot, skipFrame, tramWheel, headgear, orePile} from "./stone.js";
import {weatherIron} from "./metal.js";
import {shoulderArt, loadingDoors, cabinTrim, rockFace, mineFloor, seamAndScree, faceLamp, railDetails, braceGate, passPick, fitHammer} from "./pass-art.js";
import {heatPhase, mineVerge, foundry as oreShop} from "./pass.js";
import {fitMiner} from "./outfit.js";
import {WharfTiles} from "./tiles.js";
import {districtSoil, districtTextures} from "./districts.js";
import {hotShop} from "./ironworks.js";

export function bindMine({
  CAMP_MINE_BUILDINGS189, CampMine184, CampMineHaul185, CampMineYard187, CampTimberBatch, E2, Ee, Ft, Qe,
  Qu, Rb, T, Xe, Zi, Zt, _n, _o, _s, campAngleMix, campCookRod35, campVerge72, ce, estateWords, fc, ke,
  lt, oi, pe, prepareCliff, pt, q2, qi, rt, sightAtPass, te, ui, vt, xn, za, ze
}) {
function campWindowGlow190(parent, x, y, z, w, h) {
  let mat = new _s({ color: "#e3ba75", emissive: "#ffad52", emissiveIntensity: 0.15, transparent: !0, depthWrite: !1, opacity: 0 }), p = new Ft(new Zi(w, h), mat);
  return p.position.set(x, y, z), p.renderOrder = 4, p.visible = !1, p.name = "Crew house · light in glass", parent.add(p), (n) => {
    p.visible = n > 0.025, mat.opacity = n * 0.77, mat.emissiveIntensity = 0.12 + n * 1.13;
  };
}
function campMineLightArt190(stage, root) {
  let group = new rt();
  group.name = "Stone Pass · practical lighting", root.add(group);
  let tiers = Array.from({ length: 3 }, (_, i) => {
    let g = new rt();
    return g.name = "Mine fixtures · tier " + i, group.add(g), g;
  }), cases = tiers.map(() => new CampTimberBatch()), glass = tiers.map(() => new CampTimberBatch());
  function fitted(i, x, z, y, s, style = 0) {
    let body = cases[i], pane = glass[i], box = (b, X, Y, Z, w, h, d, c) => b.box(x + X * s, y + Y * s, z + Z * s, w * s, h * s, d * s, c), metal = style === 2 ? "#606354" : "#4a463b", edge = style === 0 ? "#72604a" : "#8a7656";
    box(body, 0.02, 0, 0, 0.05, 0.31, 0.23, metal), box(body, 0.088, 0.1, 0, 0.127, 0.064, 0.068, edge), box(body, 0.15, 0.11, 0, 0.17, 0.05, 0.239, metal), box(body, 0.153, -0.123, 0, 0.183, 0.041, 0.215, metal), box(pane, 0.155, -7e-3, 0, 0.134, 0.189, 0.164, style === 0 ? "#eac080" : style === 1 ? "#ffd992" : "#ffe5ad");
    for (let X of [0.094, 0.233]) for (let Z of [-0.089, 0.089]) box(body, X, -6e-3, Z, 0.016, 0.217, 0.016, edge);
    for (let Z of [-0.074, 0.074]) box(body, 0.05, 0.133, Z, 0.027, 0.026, 0.025, "#a89670");
    style && box(body, 0.157, 0.144, 0, 0.154, 0.028, 0.268, edge);
    box(body,.237,-.06,0,.014,.015,.193,metal);
    box(body,.237,.066,0,.014,.015,.193,metal);
    box(body,.155,.166,0,.105,.032,.107,edge);
    box(pane,.229,.004,0,.008,.075,.039,"#fff4c4");
  }
  fitted(0, -53.967, -93.47, 1.98, 0.84), fitted(0, -56.665, -96.43, 1.89, 0.75), faceLamp(cases[0],glass[0]), fitted(1, -53.967, -96.53, 1.98, 0.84, 1), fitted(1, -56.665, -93.84, 1.89, 0.75, 1), fitted(2, -59.165, -96.24, 1.91, 0.74, 2), fitted(2, -58.94, -95, 2.49, 0.91, 2);
  let emit = tiers.map((tier, i) => {
    let body = weatherIron(cases[i].mesh("Mine lanterns · mounting plates, caps and guards"),stage), panes = glass[i].mesh("Mine lanterns · amber glass");
    return body.castShadow = !1, panes.castShadow = !1, panes.material.emissive = new lt(i === 2 ? "#ffd89c" : "#ffb36a"), tier.add(body, panes), panes.material;
  }), inner = new Rb("#ffd1a1", 0, 7.35, 2);
  inner.name = "Mine adit · warm pool", inner.position.set(-58.8, 1.94, -95.2);
  let outer = new Rb("#ffcf9e", 0, 6.05, 2);
  outer.name = "Mine portal · warm spill", outer.position.set(-53.13, 2.08, -94.98), group.add(inner, outer);
  let bounce = { value: new te(0, 0) }, mineFill = { value: 0 }, lastTier = -1, lastN = -1;
  function update(state, night = 0) {
    let phase = Number(state?.phase) || 0;
    group.visible = phase >= 1;
    let level = group.visible ? Math.max(0, Math.min(2, Math.floor(Number(state?.light190) || 0))) : -1, n = Math.round(25 * Math.max(0, Math.min(1, Number(night) || 0))) / 25;
    if (!(level === lastTier && n === lastN)) {
      lastTier = level, lastN = n;
      for (let i = 0; i < tiers.length; i++)
        tiers[i].visible = i <= level, emit[i].emissiveIntensity = 0.31 + 0.095 * Math.max(0, level) + 0.15 * n;
      inner.intensity = level < 0 ? 0 : [4.7, 8.1, 10.7][level] * (0.85 + 0.37 * n), outer.intensity = level < 0 ? 0 : [0.55, 2.15, 5.1][level] * (0.24 + 0.89 * n), bounce.value.set(level < 0 ? 0 : [0.145, 0.212, 0.29][level] * (0.9 + 0.1 * n), level < 0 ? 0 : [0.025, 0.071, 0.13][level] * (0.36 + 0.64 * n)), mineFill.value = level < 0 ? 0 : [0.021, 0.034, 0.05][level];
    }
  }
  return update(null), { update, group, inner, outer, bounce, mineFill };
}
function campYardLightArt190(stage, exteriorRoot, trainRoot, frontHouse) {
  let phase = { value: 0 }, trainPower = { value: 0 }, fogColor = { value: new lt("#81948c") }, fogRange = { value: new te(34, 100) }, fogDensity = { value: 0 }, shafts = [], glass = [], lamp = [], pools = [], lensHaze = [];
  function plane(out, c, a, b) {
    let at = (s, t) => [c[0] + a[0] * s + b[0] * t, c[1] + a[1] * s + b[1] * t, c[2] + a[2] * s + b[2] * t];
    out.push([at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)]);
  }
  function patch(parent, planes, name, power, mode, tint) {
    let p = [], uv = [], tex = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (let quad of planes) for (let i of [0, 1, 2, 0, 2, 3])
      p.push(...quad[i]), uv.push(...tex[i]);
    let g = new ke();
    g.setAttribute("position", new ce(p, 3)), g.setAttribute("uv", new ce(uv, 2)), g.computeBoundingSphere();
    let material = new xn({
      uniforms: { power, mode: { value: mode }, tint: { value: new lt(tint) }, fogColor, fogRange, fogDensity },
      vertexShader: `varying vec2 vPane; varying float vDist; void main(){
      vPane=uv; vec4 viewp=modelViewMatrix*vec4(position,1.0);
      vDist=max(-viewp.z,0.0);gl_Position=projectionMatrix*viewp;
   }`,
      fragmentShader: `uniform float power; uniform float mode; uniform vec3 tint;
     uniform vec3 fogColor; uniform vec2 fogRange; uniform float fogDensity;
     varying vec2 vPane; varying float vDist;
     void main(){
      vec2 p=vPane*2.0-1.0;float d=length(p),a=0.0;vec3 c=tint;
      if(mode<.5){
        float edge=1.0-smoothstep(.56,.99,max(abs(p.x),abs(p.y)));
        a=(.19+.44*edge)*power;
        c*=.77+.44*(.5+.5*p.y);
      }else if(mode<1.5){
        a=(1.0-smoothstep(.06,1.0,d))*power;
        a*=a*.62;
      }else if(mode<2.5){
        float bull=1.0-smoothstep(.61,1.0,d);
        float halo=1.0-smoothstep(0.0,.93,d);
        c=mix(c,vec3(1.0,.95,.82),halo*.65);
        a=(.54*bull+.43*halo)*power;
      }else{
        float q=max(0.,1.-length(vec2(p.x,p.y*(1.08+.44*p.x))));
        a=q*q*.68*power;
        c=mix(c,vec3(1.0,.8,.48),.20*q);
      }
      float fog=fogDensity>0.?1.-exp(-fogDensity*fogDensity*vDist*vDist):smoothstep(fogRange.x,fogRange.y,vDist);
      c=mix(c,fogColor,fog*.6);gl_FragColor=vec4(c,a*(1.-fog));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`,
      side: oi,
      transparent: !0,
      depthWrite: !1,
      depthTest: !0
    }), o = new Ft(g, material);
    return o.name = name, o.castShadow = !1, o.receiveShadow = !1, parent.add(o), o;
  }
  let x = -42.6, z = -95.32;
  for (let sign of [-1, 1]) {
    let mid = x + sign * 1.382;
    for (let u of [-1, 1]) for (let v of [-1, 1])
      plane(glass, [mid + u * 0.145, 1.31 + v * 0.114, z + 0.105], [0.119, 0, 0], [0, 0.083, 0]);
    plane(shafts, [mid, 1.31, z + 0.145], [0.478, 0, 0], [0, 0.389, 0]), plane(pools, [mid, 0.051, z + 1.14], [0.7, 0, 0], [0, 0, 1.01]);
  }
  let windows = patch(frontHouse, glass, "Stone Pass · lit warehouse panes", phase, 0, "#ffd28e"), wallHaze = patch(frontHouse, shafts, "Stone Pass · warm reflection around windows", phase, 1, "#f3a850"), yard = patch(frontHouse, pools, "Stone Pass · warehouse light on the apron", phase, 3, "#db9851");
  for (let dz of [-0.31, 0.31])
    plane(lamp, [1.638, 1.255, dz], [0, 0, 0.084], [0, 0.084, 0]), plane(lensHaze, [1.647, 1.255, dz], [0, 0, 0.161], [0, 0.151, 0]);
  let line = [];
  plane(line, [4.17, 0.121, 0], [2.92, 0, 0], [0, 0, 0.91]);
  let lenses = patch(trainRoot, lamp, "Stone Pass · amber locomotive headlamps", trainPower, 2, "#ffe0a0"), lampHaze = patch(trainRoot, lensHaze, "Stone Pass · soft headlamp bloom", trainPower, 1, "#ffc874"), rail = patch(trainRoot, line, "Stone Pass · warm headlamp footprint on rail", trainPower, 3, "#e9ad63");
  yard.renderOrder = rail.renderOrder = 1, wallHaze.renderOrder = lampHaze.renderOrder = 2, windows.renderOrder = lenses.renderOrder = 3;
  let cur = (n) => Math.max(0, Math.min(1, Number(n) || 0));
  function update(state, night) {
    let y = state?.yard, t = y?.train, l = Number(y?.level) || 0, tier = Math.max(0, Math.min(2, Number(y?.light190) || 0)), f = cur(night), on2 = l > 0 && f > 0.015, rolling = t?.phase === "out" || t?.phase === "return";
    phase.value = f * (0.62 + 0.19 * tier), trainPower.value = f * (rolling ? 0.82 : 0.48) * (1 + 0.29 * tier), windows.visible = wallHaze.visible = yard.visible = on2, lenses.visible = lampHaze.visible = rail.visible = on2;
    let fog = stage?.scene?.fog;
    fog?.color && fogColor.value.copy(fog.color), fogRange.value.set(fog?.near ?? 38, fog?.far ?? 102), fogDensity.value = Number(fog?.density) || 0;
  }
  return update(null, 0), { update, windows, wallHaze, yard, lenses, lampHaze, rail };
}
function campMineCurve186(t) {
  return t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t);
}
function campMineRock186(i, now, type) {
  let wait = 0.44 + i * 0.026, t = now - wait;
  if (t < 0 || t > 0.51) return null;
  let u = Math.min(1, t / 0.33), v = Math.max(0, (t - 0.33) / 0.18);
  return {
    x: (type === "coal" ? -.68 : type === "metal" ? .66 : 2) * u + Math.sin(i * 2.39) * (0.06 + 0.13 * u),
    y: .638*(1-u)+.303*u+1.23*u*(1-u) + 0.085 * Math.sin(Math.PI * v) * (1 - v),
    z: -0.22 - 0.79 * u - 0.085 * v,
    a: i * 1.51 + 12 * t,
    size: (.074+i%4*.015) * (1 - 0.26 * v)
  };
}
function campMineFx186(stage, root, drillX, drillZ, unloadX, unloadZ, cut) {
  let q = new pe(), t = new T(), sc2 = new T(), m = new vt(), axis = new T(0.53, 0.82, 0.23).normalize(), color = new lt(), geo = new qi(1, 0), stone = new ze(geo, new _s({ flatShading: !0 }), 18);
  stone.name = "Mine · rolling coal, ore and rock fragments", stone.count = 0, stone.frustumCulled = !1, root.add(stone);
  let dustGeo = new ke(), a = new ce(new Float32Array(48), 3), f = new ce(new Float32Array(32), 2);
  dustGeo.setAttribute("position", a), dustGeo.setAttribute("dust186", f), dustGeo.setDrawRange(0, 0);
  let mat = new xn({
    transparent: !0,
    depthWrite: !1,
    uniforms: { paint: { value: new lt("#b6a08a") }, ratio: { value: 1 } },
    vertexShader: "attribute vec2 dust186; varying float life; uniform float ratio; void main(){vec4 m=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*m;gl_PointSize=clamp(240.0*ratio*dust186.x/max(1.0,-m.z),2.0,66.0);life=dust186.y;}",
    fragmentShader: `varying float life; uniform vec3 paint; void main(){float d=length(gl_PointCoord-.5)*2.0;float a=(1.0-smoothstep(.08,1.0,d));gl_FragColor=vec4(paint,life*a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
  }), dust = new Qu(dustGeo, mat);
  dust.frustumCulled = !1, dust.name = "Mine · settling dust", root.add(dust);
  let quiet = matchMedia("(prefers-reduced-motion: reduce)"), lastCut = null, manual = 1;
  function tick(state, dt, drillPhase, drive) {
    let h = state?.haul, game=stage.gameRef;
    const strike=game.mineSwing;
    if(game.expedition?.kits.drill && game.world.hero.x< -46 && Math.abs(game.world.hero.z+95)<7
       && !pt.buf.has("pass_hammer")) pt.library?.want("pass_hammer",true);
    if (strike && lastCut!==strike.hit && game.time-strike.time>=(quiet.matches ? 0 : .47)) {
      lastCut=strike.hit;
      manual=Math.max(0,game.time-strike.time-(quiet.matches?0:.47));
      if(strike.level && pt.buf.has("pass_hammer"))
        pt.play("pass_hammer",{vol:.96,rate:.966+.036*strike.level});
      else pt.play("pickaxe",{variants:2,rate:.97});
      stage.woodlandFX.burst("ore",lastCut.x,lastCut.y,lastCut.z-.052);
    }
    else manual+=Math.max(0,dt||0);
    let n = 0, k = 0, low = stage.level === "low" || stage.level === "lite", emit = (x, y, z, ax2, size, col) => {
      n >= 18 || (t.set(x, y, z), q.setFromAxisAngle(axis, ax2), sc2.set(size, size * 0.71, size * 0.87), m.compose(t, q, sc2), stone.setMatrixAt(n, m), stone.setColorAt(n, color.set(col)), n++);
    }, plume = (x, y, z, age, power) => {
      if (!(quiet.matches || age < 0 || age > 1.05))
        for (let i = 0; i < (low?3:7) && k < 16; i++) {
          let u = age - i * 0.06;
          if (u <= 0 || u > 0.68) continue;
          let h3 = i * 2.399, dr2 = (0.12 + u * 0.56) * power;
          a.setXYZ(k, x + Math.cos(h3) * dr2, y + u * (0.55 + i * 0.042), z + Math.sin(h3) * dr2), f.setXY(k, 0.28 + u * 0.93, (1 - u / 0.68) * 0.25), k++;
        }
    };
    if(lastCut && manual<2.3 && !quiet.matches) {
      cut.value.set(lastCut.x,lastCut.y,lastCut.z,manual);
    } else cut.value.w=-1;
    if(lastCut && manual<1.5 && !quiet.matches) {
      looseOre(lastCut,manual,low,emit);
      plume(lastCut.x,lastCut.y-.038,lastCut.z-.17,manual,.54);
      if(!low) plume(lastCut.x+.06,.06,lastCut.z-.51,manual-.52,.36);
    }
    if (h?.at === "dock" && h.seconds > 0.42 && !quiet.matches) {
      let ncoal = Math.min(6,h.coal*2), nmetal = Math.min(6,h.metal*2), niron = Math.min(6,h.iron*2);
      for (let [key, count] of [["coal", ncoal], ["metal", nmetal], ["iron", niron]]) for (let i = 0; i < count; i++) {
        let r = campMineRock186(i, h.seconds, key);
        r && emit(unloadX + r.x, r.y, unloadZ + r.z, r.a, r.size, key === "coal" ? "#343330" : key === "iron" ? i%2 ? "#c6824a" : "#814936" : i % 3 ? "#9e875c" : "#d5b665");
      }
      plume(unloadX, 0.27, unloadZ - 0.94, h.seconds - 0.7, 0.67);
    }
    if (drive && !quiet.matches) {
      let age = (drillPhase - 0.43) * 2.4;
      if (age > 0 && age < 0.64)
        for (let i = 0; i < (low ? 3 : 6); i++) {
          let u = age - i * 0.027;
          if (u < 0 || u > 0.51) continue;
          let b = i * 2.399, dr2 = 0.15 + u * (0.45 + i * 0.08), y = 0.43 + Math.max(0, 1.31 * u - 2.77 * u * u);
          emit(drillX + dr2 * Math.cos(b), y, drillZ + dr2 * Math.sin(b), i + u * 9, 0.038 + i % 3 * 0.016, i % 3 ? "#8d8774" : "#c8a96b");
        }
      plume(drillX, 0.47, drillZ, age, 0.9);
    }
    stone.count = n, stone.visible = n > 0, n && (stone.instanceMatrix.clearUpdateRanges(), stone.instanceMatrix.addUpdateRange(0, n * 16), stone.instanceMatrix.needsUpdate = !0, stone.instanceColor && (stone.instanceColor.clearUpdateRanges(), stone.instanceColor.addUpdateRange(0, n * 3), stone.instanceColor.needsUpdate = !0)), dust.visible = k > 0, dustGeo.setDrawRange(0, k), k && (a.needsUpdate = !0, f.needsUpdate = !0, mat.uniforms.ratio.value = stage.campPixelRatio);
  }
  return { tick, stone, dust };
}
var campYardPools192 = `
uniform vec2 yardGlow192;
float yardFade192(vec2 p,vec2 c,vec2 inv){
 return 1.-smoothstep(.15,1.,length((p-c)*inv));
}
vec3 yardLight192(vec3 p,vec3 albedo){
 if((yardGlow192.x+yardGlow192.y)<.003||p.x< -54.5||p.x> -37.3||p.z< -105.||p.z> -92.)return vec3(0.);
 float a=max(yardFade192(p.xz,vec2(-49.08,-94.48),vec2(.30,.50)),
             yardFade192(p.xz,vec2(-43.28,-95.51),vec2(.26,.46)));
 float b=max(yardFade192(p.xz,vec2(-48.56,-98.02),vec2(.39,.40)),
             yardFade192(p.xz,vec2(-48.52,-102.16),vec2(.35,.43)));
 float r=.18+clamp(dot(albedo,vec3(.43,.46,.11))*2.65,0.,.70);
 return (vec3(1.,.58,.245)*a*yardGlow192.x+vec3(1.,.76,.49)*b*yardGlow192.y)*r*(1.-smoothstep(1.6,3.45,p.y));
}
`;
function campYardRoute192(parent, glow) {
  let walk = new rt(), work = new rt();
  walk.name = "Stone Pass · warehouse path lamps", work.name = "Stone Pass · loading bay downlights", parent.add(walk, work);
  let bodies = [new CampTimberBatch(), new CampTimberBatch()], glass = [new CampTimberBatch(), new CampTimberBatch()];
  function lantern(i, x, y, z, s, post = !1) {
    let b = bodies[i], g = glass[i], metal = "#454e49", rim = "#81765e";
    post ? (b.box(x, 0.09, z, 0.31, 0.18, 0.33, "#777469"), b.box(x, 0.93, z, 0.1, 1.7, 0.102, "#5e4837"), b.box(x, 0.32, z, 0.135, 0.28, 0.135, metal), b.box(x + 0.121, 1.77, z, 0.352, 0.069, 0.11, rim)) : (b.box(x, y + 0.181, z, 0.31, 0.063, 0.204, metal), b.box(x, y + 0.109, z, 0.104, 0.154, 0.111, metal));
    let u = x + (post ? 0.2 : 0);
    b.box(u, y + 0.071, z, 0.252 * s, 0.065, 0.235 * s, metal), g.box(u, y, z, 0.194 * s, 0.125, 0.172 * s, i ? "#ffe5b8" : "#edbd76"), b.box(u, y - 0.081, z, 0.239 * s, 0.039, 0.22 * s, rim);
    for (let v of [-1, 1]) for (let w of [-1, 1]) b.box(u + v * 0.105 * s, y - 4e-3, z + w * 0.094 * s, 0.02, 0.146, 0.018, metal);
  }
  lantern(0, -49.28, 1.63, -93.13, 0.95, !0), lantern(0, -43.48, 1.63, -97.03, 0.95, !0), lantern(1, -48.93, 3.22, -97.67, 1.17), lantern(1, -48.06, 3.22, -103.27, 1.17);
  let mats = [walk, work].map((root, i) => {
    let body = bodies[i].mesh("Stone Pass · weathered light fittings"), lens = glass[i].mesh("Stone Pass · lantern lenses");
    return body.castShadow = !1, lens.castShadow = !1, lens.material.emissive = new lt(i ? "#f5c680" : "#ffb75d"), root.add(body, lens), lens.material;
  });
  function update(state, night) {
    let y = state?.yard, l = Number(y?.level) || 0, tier = Math.max(0, Math.min(2, Number(y?.light190) || 0)), n = Math.round(Math.max(0, Math.min(1, Number(night) || 0)) * 32) / 32, active = y?.train?.phase === "load";
    walk.visible = l >= 1 && tier >= 1, work.visible = l >= 2 && tier >= 2, glow.value.set(walk.visible ? n * (tier === 2 ? 0.25 : 0.2) : 0, work.visible ? n * (active ? 0.31 : 0.22) : 0), mats[0].emissiveIntensity = 0.04 + n * 0.89, mats[1].emissiveIntensity = 0.03 + n * (active ? 1.29 : 0.95);
  }
  return update(null, 0), { update, walk, work, glow };
}
function campMineYardArt187(stage, root, glow192) {
  let group = new rt();
  group.name = "Stone Pass · mine freight yard", root.add(group);
  let timber = "#a57a52", dark = "#634e39", trim = "#cba77b", iron = "#506265", rim = "#878a75", safety = "#c79442", roof = ["#526960", "#4c645d", "#60756a", "#586c60"], railZ = railBed.z, lHome = railBed.x, craneX = -48.5, apronZ = -97.2, batch = () => new CampTimberBatch(), mesh = (parent, b, name, shadow = !0) => {
    let m = b.mesh(name);
    return m.castShadow = shadow, parent.add(m), m;
  }, finish = (m, kind) => {
    let settings = { stone: [0.204, 0.11, 0], timber: [0.32, 0.09, 1], roof: [0.19, 0.15, 2], steel: [0.23, 0.12, 2] }[kind];
    m.material.roughness = kind === "steel" ? 0.73 : kind === "roof" ? 0.84 : 0.94, m.material.metalness = kind === "steel" ? 0.21 : kind === "roof" ? 0.09 : 0;
    let route = kind === "stone" || kind === "steel";
    return m.material.customProgramCacheKey = () => route ? "stone-pass-yard-weathering-with-route-192" : "stone-pass-yard-weathering-188", m.material.onBeforeCompile = (q) => {
      q.uniforms.yard188Finish = { value: new T(...settings) }, route && (q.uniforms.yardGlow192 = glow192), q.vertexShader = q.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vYard188;
varying vec3 nYard188;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vYard188=position; nYard188=abs(normal);`), route && (q.vertexShader = q.vertexShader.replace("varying vec3 vYard188;", "varying vec3 realYard192; varying vec3 vYard188;").replace("vYard188=position;", "realYard192=(modelMatrix*vec4(position,1.)).xyz;vYard188=position;")), q.fragmentShader = q.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vYard188;
varying vec3 nYard188;
uniform vec3 yard188Finish;
${route ? "varying vec3 realYard192;" + campYardPools192 : ""}
float yard188Hash(vec2 p){vec3 x=fract(vec3(p.xyx)*.1031);x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}
float yard188Noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(yard188Hash(i),yard188Hash(i+vec2(1,0)),f.x),mix(yard188Hash(i+vec2(0,1)),yard188Hash(i+vec2(1,1)),f.x),f.y);}
`).replace("#include <color_fragment>", `#include <color_fragment>
vec2 y188=(nYard188.y>.65)?vYard188.xz:vec2(nYard188.x>.55?vYard188.z:vYard188.x,vYard188.y);
float pat188=yard188Noise((yard188Finish.z==1.)?y188*vec2(3.5,36.):y188*10.0)-.5;
float large188=yard188Noise(y188*2.7)-.5;
float detail188=1.0-smoothstep(.012,.052,max(length(dFdx(y188)),length(dFdy(y188))));
float wear188 = yard188Finish.x*(.50*large188+detail188*pat188)
              - yard188Finish.y*smoothstep(.16,.47,large188);
diffuseColor.rgb*=1.0+wear188;
if(yard188Finish.z==2.) diffuseColor.rgb+=vec3(.105,.047,.018)*detail188*smoothstep(.18,.47,large188)*(pat188+.5);
`), route && (q.fragmentShader = q.fragmentShader.replace("#include <opaque_fragment>", `outgoingLight+=.68*yardLight192(realYard192,diffuseColor.rgb);
#include <opaque_fragment>`));
    }, m;
  }, rand188 = (n) => {
    let a = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
    return a - Math.floor(a);
  }, chip188 = (b, x3, y, z3, r, seed) => {
    let tones = ["#7d7969", "#67665d", "#938779", "#898575", "#686a5d", "#a19682"], a = rand188(seed + 5.7) * 6.283, c = Math.cos(a), s = Math.sin(a), h = r * (0.14 + 0.27 * rand188(seed + 2.1)), pt2 = (u, v, yy) => [x3 + r * (u * c - v * s), y + yy, z3 + r * (u * s + v * c)], p = pt2(-0.9, -0.53, 0), q = pt2(0.71, -0.36, 0), d3 = pt2(0.44, 0.74, 0), e = pt2(-0.63, 0.61, 0), t = pt2(0.08, 0.12, h);
    [p, q, d3, e].forEach((v, i) => b.face(v, [q, d3, e, p][i], t, tones[Math.floor(rand188(seed + 1.32 * i) * tones.length)]));
  }, rod = (b, from, to2, width, tip, color, n = 6) => campCookRod35(b, from, to2, width, tip, color, n), buildRoot = new rt();
  buildRoot.name = "Stone Pass · warehouse and crane assembly", group.add(buildRoot);
  let frontHouse = new rt();
  frontHouse.name = "Stone Pass · warehouse facade 189", buildRoot.add(frontHouse);
  let tracks = batch(), found = batch(), columns = batch(), skin = batch(), cap = batch(), tx2 = (-56.9 - 18.2) * 0.5, tw = 38.7;
  tracks.box(tx2, 0.036, railZ, tw, 0.088, 1.87, "#555552"), tracks.box(tx2, 0.052, railZ, tw, 0.075, 1.51, "#797874");
  for (let i = 0; i < 48; i++) {
    let x3 = -56.93 + i * 0.803, rx2 = x3 + 0.805;
    for (let f of [-1, 1]) {
      let r12 = (1.03 + 0.14 * rand188(i + f * 5.1)) * f, r22 = (1.03 + 0.14 * rand188(i + 1 + f * 5.1)) * f;
      tracks.quad([x3, 0.044, railZ + r12], [rx2, 0.044, railZ + r22], [rx2, 0.089, railZ + 0.75 * f], [x3, 0.089, railZ + 0.75 * f], i % 3 ? "#666660" : "#77736b"), chip188(tracks, x3 + 0.2 + 0.34 * rand188(i + f * 0.73), 0.073, railZ + (0.77 + 0.2 * rand188(i - 0.71 * f)) * f, 0.052 + 0.075 * rand188(i + 3.3 * f), i + f * 0.67);
    }
  }
  for (let i = 0; i < 73; i++) {
    let x3 = -56.87 + i * 0.527;
    if (tracks.box(x3, 0.107, railZ, 0.142, 0.081, 1.38, i % 4 === 2 ? "#987d61" : "#746555"), i % 2 === 0) for (let z3 of [-0.585, 0.585])
      tracks.box(x3, 0.151, railZ + z3, 0.085, 0.028, 0.15, "#4a5050");
  }
  for (let z3 of [-0.56, 0.56])
    tracks.box(tx2, 0.181, railZ + z3, tw, 0.072, 0.094, "#526263"), tracks.box(tx2, 0.22, railZ + z3, tw, 0.017, 0.082, "#9ba997");
  for (let x3 of [-56.6, -18.55]) {
    for (let side of [-1, 1]) rod(tracks, [x3, 0.14, railZ + 0.56 * side], [x3 + 0.38, 0.75, railZ + 0.48 * side], 0.065, 0.06, iron);
    tracks.box(x3 + 0.25, 0.72, railZ, 0.17, 0.16, 1.36, "#a76b39"), tracks.box(x3 + 0.159, 0.74, railZ, 0.017, 0.08, 0.94, "#d8ba73");
  }
  const wideTracks=mesh(group,tracks,"Stone Pass · broad gauge rails",false);
  finish(wideTracks,"stone");
  const stockEnds={value:new te(-200,-200)};
  ballastSurface(wideTracks.material,stockEnds);
  let x = -42.6, z = -96.6, w = 4.04, d = 2.56, front = z + d * 0.5, eaveY = 2.14, peakY = 2.88;
  campMinePlace189(frontHouse, x, z, CAMP_MINE_BUILDINGS189.warehouse);
  let rackSign = new rt();
  frontHouse.add(rackSign), skin.box(x, 2.32, front + 0.089, 2.04, 0.43, 0.144, "#604d39"), skin.box(x, 2.32, front + 0.163, 1.98, 0.39, 0.048, "#986e4a"), campMinePlaque189(rackSign, "Stone Pass · warehouse sign", ["СКЛАД РУДЫ|ПРИЁМ ГРУЗА", "ORE DEPOT|RECEIVING"], x, 2.32, front + 0.189, 1.91, 0.347), found.box(x, 0.079, z, w + 0.44, 0.262, d + 0.34, "#696b5d"), found.box(x, 0.207, z, w + 0.25, 0.073, d + 0.22, "#9a9684"), found.box(x, 0.252, z, w + 0.12, 0.039, d + 0.16, "#aea591");
  for (let side of [-1, 1]) for (let i = 0; i < 13; i++) {
    let t = x - 2.07 + i * 0.346 + (rand188(i + 0.36 * side) - 0.5) * 0.041, dz = z + side * (1.452 + (rand188(i + 0.83) - 0.5) * 0.069), tone = ["#746f5e", "#7d7868", "#888475", "#686a5c"][Math.floor(rand188(i + side) * 4)];
    found.box(t, 0.076 + i % 3 * 0.01, dz, 0.326, 0.119 + i % 3 * 0.015, 0.194, tone), i % 2 === 0 && found.box(t + (i % 3 - 1) * 0.052, 0.166, dz - 0.021 * side, 0.283, 0.075, 0.177, tone), chip188(found, t, 0.042, dz + 0.233 * side, 0.105 + rand188(i + 8) * 0.09, i + 0.619 * side);
  }
  for (let i = 0; i < 15; i++) for (let side of [-1, 1])
    chip188(found, x + side * (2.21 + rand188(i * 0.793) * 0.33), 0.041, z + (rand188(i * 1.47 + side) - 0.5) * 2.91, 0.064 + rand188(i + side * 0.11) * 0.088, i + side * 3.71);
  let walkwayTop = 0.185, walkwayFoot = 0.044;
  for (let i = 0; i < 8; i++) {
    let a = x - 1.448 + i * 0.362, c = a + 0.362;
    found.quad([a, walkwayFoot, front + 0.87], [c, walkwayFoot, front + 0.87], [c, walkwayTop, front + 0.6], [a, walkwayTop, front + 0.6], i % 3 ? "#888067" : "#998b71"), chip188(found, a + rand188(i + 0.67) * 0.29, walkwayFoot, front + 0.9 + rand188(i + 0.78) * 0.19, 0.051 + rand188(i * 2) * 0.043, i + 18);
  }
  for (let dz of [-1.3, 1.3]) for (let i = 0; i < 7; i++) found.box(x - 1.65 + i * 0.55, 0.137, z + dz, 0.51, 0.169, 0.12, i % 2 ? "#858478" : "#777a6c");
  found.box(x - 0.1, 0.124, front + 0.38, 2.61, 0.17, 0.69, "#78674e");
  for (let i = 0; i < 10; i++) found.box(x - 1.28 + i * 0.246, 0.214, front + 0.38, 0.222, 0.045, 0.67, timber);
  for (let xx2 of [-1, 1]) for (let dz of [-1, 1]) {
    let px2 = x + xx2 * (w * 0.5 - 0.11), pz = z + dz * (d * 0.5 - 0.1);
    columns.box(px2, 1.12, pz, 0.19, 1.87, 0.19, dark), columns.box(px2, 0.3, pz, 0.27, 0.18, 0.28, "#77796f"), rod(columns, [px2, 1.63, pz], [px2 - xx2 * 0.46, 2.085, pz], 0.045, 0.039, trim, 5);
  }
  for (let dz of [-1, 1]) columns.box(x, eaveY - 0.06, z + dz * (d * 0.5 - 0.07), w + 0.15, 0.15, 0.16, dark);
  for (let xx2 of [-1, 1]) {
    for (let i = 0; i < 10; i++) skin.box(x + xx2 * w * 0.494, 0.33 + i * 0.169, z, 0.108, 0.146, d + 0.065, i % 3 === 0 ? "#a98260" : timber);
    for (let dz of [-0.66, 0.66]) skin.box(x + xx2 * w * 0.508, 1.19, z + dz, 0.058, 1.7, 0.052, trim);
  }
  for (let i = 0; i < 18; i++) skin.box(x - w * 0.47 + i * 0.222, 1.22, z - d * 0.499, 0.202, 1.79, 0.1, i % 3 === 0 ? "#b68a60" : timber);
  for (let s of [-1, 1]) {
    let mid = x + s * 1.382;
    for (let i = 0; i < 5; i++) skin.box(mid + (i - 2) * 0.226, 1.18, front - 0.022, 0.206, 1.81, 0.115, i % 2 ? "#99734e" : "#ab8054");
    skin.box(mid, 1.31, front + 0.05, 0.75, 0.6, 0.06, trim), skin.box(mid, 1.31, front + 0.087, 0.58, 0.45, 0.025, "#5a7b79"), skin.box(mid, 1.31, front + 0.105, 0.035, 0.45, 0.022, "#c6ac7d"), skin.box(mid, 1.31, front + 0.105, 0.58, 0.033, 0.023, "#c6ac7d");
  }
  for (let i of [-0.825, 0.825]) columns.box(x + i, 1.09, front + 0.026, 0.16, 1.82, 0.19, dark);
  columns.box(x, 2.021, front + 0.034, 1.81, 0.13, 0.19, trim);
  for (let side of [-1, 1]) {
    let j = x + side * 0.838;
    for (let h of [0.48, 1.14, 1.74]) {
      skin.box(j, h, front + 0.132, 0.157, 0.105, 0.022, "#4e5853");
      for (let dx2 of [-0.05, 0.05]) skin.box(j + dx2, h, front + 0.149, 0.024, 0.027, 0.013, "#998e75");
    }
    skin.box(x + side * 1.343, 1.3, front + 0.104, 0.437, 0.031, 0.014, "#9fb2a5");
  }
  skin.box(x, 0.307, z - 0.734, 1.524, 0.137, 0.088, "#8a765d"), skin.box(x, 1.13, z - 0.82, 1.58, 1.73, 0.044, "#554e3c"), skin.box(x, 1.87, front + 0.146, 1.13, 0.25, 0.06, "#363f37");
  for (let i = 0; i < 3; i++) skin.box(x - 0.3 + i * 0.3, 1.87, front + 0.183, 0.14, 0.073, 0.016, i === 1 ? "#c4a65b" : "#98a393");
  for (let xx2 of [x - w * 0.59, x + w * 0.59]) {
    let xr2 = xx2 < x ? xx2 + 0.17 : xx2 - 0.17;
    for (let dz of [-0.76, 0.76])
      cap.box(xr2, 0.487, z + dz, 0.35, 0.62, 0.39, "#7c836c"), cap.box(xr2, 0.816, z + dz, 0.39, 0.045, 0.43, "#99a080");
  }
  for (let s of [-1, 1]) {
    let zz = z + s * d * 0.5;
    skin.face([x - w * 0.49, eaveY - 0.04, zz], [x + w * 0.49, eaveY - 0.04, zz], [x, peakY - 0.06, zz], timber), rod(cap, [x - w * 0.55, eaveY - 0.075, zz + s * 0.14], [x, peakY + 0.032, zz + s * 0.14], 0.061, 0.056, dark, 5), rod(cap, [x + w * 0.55, eaveY - 0.075, zz + s * 0.14], [x, peakY + 0.032, zz + s * 0.14], 0.061, 0.056, dark, 5);
  }
  for (let i = 0; i < 14; i++) {
    let a = z - d * 0.5 - 0.22 + i * (d + 0.44) / 14, b = a + (d + 0.43) / 14;
    for (let side of [-1, 1]) cap.quad([x + side * (w * 0.53 + 0.11), eaveY, a], [x + side * (w * 0.53 + 0.11), eaveY, b], [x, peakY, b], [x, peakY, a], roof[i % 4]);
    if (i % 2 === 0) for (let side of [-1, 1]) rod(cap, [x + side * (w * 0.53 + 0.11), eaveY + 0.018, b], [x, peakY + 0.018, b], 0.019, 0.019, "#789183", 5);
  }
  cap.box(x, peakY + 0.015, z, 0.116, 0.092, d + 0.5, "#42574d");
  loadingDoors(skin,x,z,w,d,rod);
  let extensions = [];
  for (let tier = 0; tier < 2; tier++) {
    let racks = batch(), xc2 = -37.95 + tier * 2.16, zz = -100.1;
    racks.box(xc2 + 0.48, 0.133, zz, 1.98, 0.231, 1.14, "#74796c");
    for (let i = 0; i < 2; i++) {
      let xx2 = xc2 + i * 0.98;
      racks.box(xx2, 0.303, zz, 0.81, 0.35, 0.84, "#8f815f"), racks.box(xx2, 0.496, zz, 0.83, 0.081, 0.86, trim);
      for (let d3 of [-0.34, 0.34]) racks.box(xx2 + d3, 0.615, zz, 0.12, 1.1, 0.88, dark);
      racks.box(xx2, 1.101, zz - 0.36, 0.86, 0.076, 0.15, iron);
      for (let j = 0; j < 5; j++) racks.box(xx2 - 0.37 + j * 0.18, 1.18, zz, 0.179, 0.13, 1.23, tier ? "#546c65" : "#6b796b");
      racks.box(xx2, 0.872, zz + 0.38, 0.32, 0.177, 0.045, tier ? "#bfb07e" : "#74817b");
    }
    extensions.push(mesh(buildRoot, racks, "Stone Pass · warehouse extension " + (tier + 2)));
  }
  let padMesh = finish(mesh(frontHouse, found, "Stone Pass · warehouse foundation", !1), "stone"), frameMesh = finish(mesh(frontHouse, columns, "Stone Pass · warehouse timber structure"), "timber"), wallMesh = finish(mesh(frontHouse, skin, "Stone Pass · plank siding and doors"), "timber"), roofMesh = finish(mesh(frontHouse, cap, "Stone Pass · weathered standing seam roof"), "roof"), trucksDanger = campMineHazardPost189(
    buildRoot,
    -36.1,
    -99.2,
    0.6,
    ["ОСТОРОЖНО|ПОЕЗД", "CAUTION|TRAINS"],
    "Stone Pass · train warning"
  ), gantry = batch(), gy = 3.64;
  for (let xx2 of [craneX - 0.79, craneX + 0.79]) {
    for (let zz of [apronZ - 0.47, railZ - 0.87]) {
      gantry.box(xx2, 0.125, zz, 0.5, 0.22, 0.51, "#77776b"), gantry.box(xx2, 1.845, zz, 0.183, 3.33, 0.186, iron), gantry.box(xx2, 3.313, zz, 0.243, 0.082, 0.243, rim), rod(gantry, [xx2, 2.85, zz], [xx2 + (craneX - xx2) * 0.64, 3.42, zz], 0.052, 0.05, iron, 6);
      let s = zz > railZ ? -1 : 1;
      rod(gantry, [xx2, 2.72, zz], [xx2, 3.416, zz + s * 0.81], 0.06, 0.059, iron, 6);
    }
    gantry.box(xx2, gy, (apronZ + railZ) * 0.5 - 0.43, 0.18, 0.24, railZ * -1 + apronZ + 1.4, iron), gantry.box(xx2, gy + 0.147, (apronZ + railZ) * 0.5 - 0.43, 0.095, 0.054, railZ * -1 + apronZ + 1.42, rim);
    for (let i = 0; i < 14; i++) gantry.box(xx2, gy + 0.018, railZ - 0.91 + i * 0.44, 0.191, 0.097, 0.17, i % 3 === 0 ? safety : "#687779");
  }
  for (let zz of [apronZ - 0.47, railZ - 0.87]) gantry.box(craneX, 3.47, zz, 1.86, 0.175, 0.171, iron);
  for (let xx2 of [craneX - 0.55, craneX + 0.55]) gantry.box(xx2, 3.29, apronZ - 0.47, 0.082, 0.068, 0.11, "#c7a564");
  let craneMesh = finish(mesh(buildRoot, gantry, "Stone Pass · loading gantry"), "steel"), trolley = new rt(), hoist = batch(), rope = new rt(), ropeB = batch(), sled = new rt(), claw = batch();
  buildRoot.add(trolley), trolley.add(rope, sled), hoist.box(0, -0.05, 0, 1.68, 0.15, 0.56, iron), hoist.box(0, 0.091, 0, 0.46, 0.31, 0.42, safety);
  for (let xx2 of [-0.65, 0.65]) hoist.box(xx2, -0.02, 0, 0.15, 0.16, 0.46, rim);
  rod(hoist, [-0.2, 0.09, 0.025], [0.2, 0.09, 0.025], 0.132, 0.132, "#687579", 8), mesh(trolley, hoist, "Stone Pass · crane trolley and motor", !1);
  for (let xx2 of [-0.13, 0.13]) rod(ropeB, [xx2, 0, 0], [xx2, -1, 0], 0.012, 0.012, "#393e40", 5);
  mesh(rope, ropeB, "Stone Pass · pulleys and twin cable", !1), claw.box(0, 0, 0, 0.39, 0.13, 0.17, iron);
  for (let s of [-1, 1])
    rod(claw, [s * 0.13, -0.03, 0], [s * 0.27, -0.225, 0], 0.043, 0.037, safety), rod(claw, [s * 0.27, -0.225, 0], [s * 0.19, -0.318, 0], 0.037, 0.031, iron);
  mesh(sled, claw, "Stone Pass · mechanical lifting grab", !1);
  let stonePile = (b, ox2, oy, oz, metal, scale = 1) => {
    let colors = metal ? ["#947950", "#c1a979", "#625949"] : ["#3f4644", "#656966", "#313938"];
    for (let i = 0; i < 12; i++) {
      let q = i * 2.399, u = (0.15 + i % 4 * 0.071) * scale, px2 = ox2 + Math.sin(q) * 0.39 * scale, pz = oz + Math.cos(q) * 0.29 * scale, a = oy + i % 3 * 0.026 * scale, a02 = [px2 - u, a, pz], a12 = [px2 + u * 0.8, a, pz - u * 0.6], a22 = [px2 + u * 0.56, a, pz + u * 0.64], tip = [px2 + 0.027, a + u * 0.8, pz + 0.02];
      b.face(a02, a12, tip, colors[0]), b.face(a12, a22, tip, colors[1]), b.face(a22, a02, tip, colors[2]), b.face(a22, a12, a02, colors[0]);
    }
  }, granulesA = batch(), granulesB = batch();
  stonePile(granulesA, 0, -0.313, 0, !1, 0.71), stonePile(granulesB, 0, -0.313, 0, !0, 0.71);
  let slingCoal = mesh(sled, granulesA, "Stone Pass · sling coal", !1), slingOre = mesh(sled, granulesB, "Stone Pass · sling ore", !1), person = new rt(), hookStand = batch();
  person.name = "Stone Pass · freight attendant", buildRoot.add(person), person.position.set(craneX + 1.33, 0.04, apronZ - 0.65);
  let gantryMan194 = campMineGantry194(person);
  hookStand.box(craneX + 1.08, 0.337, apronZ - 0.3, 0.2, 0.62, 0.19, iron), hookStand.box(craneX + 1.08, 0.68, apronZ - 0.3, 0.36, 0.142, 0.27, "#778372"), rod(hookStand, [craneX + 1.02, 0.74, apronZ - 0.28], [craneX + 1.05, 0.88, apronZ - 0.2], 0.025, 0.025, iron), hookStand.box(craneX + 1.05, 0.889, apronZ - 0.2, 0.104, 0.063, 0.041, "#aa754a");
  let consoleMesh = mesh(buildRoot, hookStand, "Stone Pass · loaders control stand", !1), trainRoot = new rt();
  trainRoot.name="Stone Pass · mine freight consist";
  group.add(trainRoot);
  let models=null,hoppers=null;
  function deliver() {
    const receiving=batch();
    oreReceiver(receiving,rod);
    ballastBins(receiving);
    hoppers=finish(mesh(group,receiving,"Stone Pass · receiving hoppers and weigh house",false),"steel");
    models=freightModels(trainRoot,{Batch:CampTimberBatch,Group:rt,Instances:ze,Matrix:vt,light:{value:new Zt()},rod,finish,ore:key=>{
      const ore=orePile(batch(),key,5,true);
      for(let i=0;i<ore.ps.length;i+=3) {
        ore.ps[i]*=2.26;
        ore.ps[i+1]*=1.53;
        ore.ps[i+2]*=1.09;
      }
      const load=ore.mesh("Stone Pass · "+key+" in wagons");
      load.castShadow=false;
      return load;
    }});
  }
  let ease = (t) => {
    let f = Math.max(0, Math.min(1, t));
    return f * f * (3 - 2 * f);
  }, segment = (p, a, b) => ease((p - a) / (b - a)), step = (m, p, at, d3, h) => {
    let q = segment(p, at, at + d3), tick = Math.max(0, Math.min(1, (p - at) / d3));
    m.visible = q > 1e-3, m.position.y = (1 - q) * h + Math.max(0, Math.sin((tick - 0.77) * Math.PI / 0.23)) * 0.034 * (tick > 0.77 ? 1 - tick : 0);
  }, run=emptyRun(), light190 = campYardLightArt190(stage, buildRoot, trainRoot, frontHouse), route192 = campYardRoute192(buildRoot, glow192);
  sightAtPass(frontHouse,stage);
  function update(state, night = 0, dt = 0) {
    let yard = state?.yard, t = yard?.train, level = Number(yard?.level) || 0, b = yard?.build, build = level > 0 ? 1 : b?.total ? Math.max(0, Math.min(1, 1 - b.left / b.total)) : 0;
    if (group.visible = !!(level || b), light190.update(state, night), route192.update(state, night), !group.visible) return;
    step(padMesh, build, 0, 0.19, 0.34), step(frameMesh, build, 0.14, 0.3, 0.89), step(wallMesh, build, 0.34, 0.29, 0.71), step(roofMesh, build, 0.57, 0.3, 0.93), rackSign.visible = wallMesh.visible, rackSign.position.y = wallMesh.position.y, step(craneMesh, build, 0.7, 0.27, 1.08), trolley.visible = person.visible = consoleMesh.visible = trucksDanger.visible = build > 0.97;
    for (let i = 0; i < extensions.length; i++) {
      let target = i + 2, extension = extensions[i], grow = level >= target ? 1 : level === target - 1 && b?.total ? ease((1 - b.left / b.total - 0.12) / 0.83) : 0;
      extension.visible = grow > 1e-3, extension.scale.y = Math.max(0.02, grow), extension.position.y = (1 - grow) * 0.035;
    }
    const motion=railMotion(yard,run), {mode,q,p:cycle,slot,sway,travel}=motion;
    trainRoot.visible = level > 0, trainRoot.position.set(lHome + travel, 0, railZ);
    if(level && !models) deliver();
    if(hoppers) hoppers.visible=level>0;
    if(level) {
      stockEnds.value.set(motion.x,motion.x-railBed.first-(motion.count-1)*railBed.pitch);
      models.paint(motion,night);
    } else stockEnds.value.set(-200,-200);
    let active = mode === "load" && level > 0, move = active ? segment(cycle, 0.24, 0.54) - segment(cycle, 0.79, 0.96) : 0, grabDepth = active ? (segment(cycle, 0, 0.12) - segment(cycle, 0.15, 0.27)) * 2.54 : 0, dropDepth = active ? (segment(cycle, 0.56, 0.71) - segment(cycle, 0.76, 0.83)) * 2.34 : 0;
    trolley.position.set(craneX, gy - 0.19, apronZ - 0.44 + (railZ - apronZ + 0.44) * move);
    let len = 0.42 + grabDepth + dropDepth;
    rope.scale.y = len, sled.position.y = -len - 0.078, rope.rotation.x = sway, sled.position.z = -Math.sin(sway) * len, sled.rotation.x = sway * 0.68, sled.rotation.z = active ? Math.sin(cycle * 19) * 0.019 : 0;
    let sling = active && cycle >= 0.13 && cycle < 0.76, packet = motion.sacks[slot];
    slingCoal.visible = sling && packet.coal > 0, slingOre.visible = sling && packet.metal > 0;
    let mix = slingCoal.visible && slingOre.visible;
    slingCoal.scale.x = slingOre.scale.x = mix ? 0.62 : 1, slingCoal.position.x = mix ? -0.115 : 0, slingOre.position.x = mix ? 0.115 : 0, gantryMan194.update(person.visible, active, cycle, Math.max(0, Math.min(0.1, dt)), night), person.rotation.y = active ? Math.sin(q * Math.PI) * -0.46 : 0;
  }
  return update(null), { root: group, update, trainRoot, run, buildRoot, trolley, sled, get wagons(){return models?.wagons;},get freight(){return models;},get hoppers(){return hoppers;},staff: person, gantryMan194, frontHouse, light190, route192, tracks:wideTracks };
}
function campMinePlace189(group, x, z, site) {
  let c = Math.cos(site.yaw), s = Math.sin(site.yaw);
  group.rotation.y = site.yaw, group.position.set(site.x - c * x - s * z, 0, site.z + s * x - c * z), group.userData.site189 = site;
}
function campMinePlaque189(root, name, lines, x, y, z, w, h, warning = !1) {
  let canvas = document.createElement("canvas");
  canvas.width = 384, canvas.height = 128;
  let g = canvas.getContext("2d");
  g.fillStyle = warning ? "#d8a54c" : "#223d32", g.fillRect(0, 0, 384, 128), g.strokeStyle = warning ? "#332d28" : "#bd9859", g.lineWidth = 5, g.strokeRect(7, 7, 370, 114), g.strokeStyle = warning ? "#8d622e" : "#7f704d", g.lineWidth = 2, g.strokeRect(13, 13, 358, 102);
  for (let a of [17, 367]) for (let b of [17, 111])
    g.fillStyle = warning ? "#554535" : "#b3a079", g.beginPath(), g.arc(a, b, 3, 0, 2 * Math.PI), g.fill(), g.fillStyle = "#392f21", g.fillRect(a - 2, b, 4, 1);
  g.fillStyle = warning ? "#292821" : "#f8e9b8", warning && (g.lineWidth = 6, g.strokeStyle = "#292821", g.beginPath(), g.moveTo(56, 31), g.lineTo(30, 83), g.lineTo(82, 83), g.closePath(), g.stroke(), g.fillRect(53, 48, 6, 17), g.fillRect(53, 71, 6, 6));
  let words = () => estateWords(lines[0], lines[1]).split("|");
  (() => {
    let rows = words();
    g.textBaseline = "middle", g.textAlign = "center", g.fillStyle = warning ? "#292821" : "#f8e9b8", g.font = (warning ? "900 37px" : "900 45px") + " Arial, sans-serif", g.fillText(rows[0], warning ? 219 : 192, rows.length > 1 ? 49 : 64, warning ? 251 : 343), rows.length > 1 && (g.font = (warning ? "800 25px" : "bold 20px") + " Arial, sans-serif", g.fillStyle = warning ? "#443326" : "#e0bf7b", g.fillText(rows[1], warning ? 219 : 192, 88, warning ? 248 : 325));
  })();
  let tex = new _o(canvas);
  tex.colorSpace = Qe, tex.anisotropy = 2;
  let sign = new Ft(new Zi(w, h), new _s({ map: tex, emissive: new lt(warning ? "#806638" : "#61705b"), emissiveIntensity: warning?.45:.41 }));
  return sign.name = name, sign.position.set(x, y, z), root.add(sign), sign;
}
function campMineHazardPost189(root, x, z, yaw, lines, name) {
  let t = new rt(), b = new CampTimberBatch();
  t.position.set(x, 0, z), t.rotation.y = yaw, root.add(t);
  for (let p of [-0.337, 0.337])
    b.box(p, 0.15, 0, 0.2, 0.3, 0.2, "#777b69"), b.box(p, 0.69, 0, 0.094, 1.38, 0.101, "#5b5041");
  return b.box(0, 1.18, 0.034, 0.9, 0.38, 0.135, "#483c2e"), t.add(b.mesh(name + " · post")), campMinePlaque189(t, name, lines, 0, 1.18, 0.105, 0.849, 0.328, !0), t;
}
var CampMineCrew193 = (() => {
  let sites = [
    { role: "face", route: [[-55.95, -94.54], [-56.72, -94.55], [-57.5, -94.47], [-58.51, -94.37]], pace: 0.92, hold: 2.8 },
    { role: "portal", route: [[-51.78, -94.32], [-53, -94.4], [-54.3, -94.48], [-55.18, -94.53]], pace: 1.06, hold: 1.9 },
    { role: "sorting", route: [[-48.62, -94.1], [-49.23, -94.3], [-50.35, -94.42], [-51.05, -94.42]], pace: 0.94, hold: 2.1 },
    { role: "dispatch", route: [[-44.02, -94.79], [-45.11, -94.62], [-46.19, -94.48], [-47.52, -94.46]], pace: 1.02, hold: 2 }
  ].map((o) => {
    let len = [0];
    for (let i = 1; i < o.route.length; i++) len.push(len[i - 1] + Math.hypot(o.route[i][0] - o.route[i - 1][0], o.route[i][1] - o.route[i - 1][1]));
    return { ...o, len, total: len.at(-1) };
  }), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), maxCrew = (v) => clamp(Math.floor(Array.isArray(v) ? v.length : Number(v) || 0), 0, 4);
  function pose(i, clock) {
    let { route, len, total, pace, hold } = sites[i], walk = total / pace, cycle = walk * 2 + hold + 0.9, t = (clock % cycle + cycle) % cycle, mode = t < walk ? "walk" : t < walk + hold ? "work" : t < walk * 2 + hold ? "back" : "idle", along = mode === "walk" ? t * pace : mode === "work" ? total : mode === "back" ? (walk * 2 + hold - t) * pace : 0, j = 1;
    for (; j < len.length - 1 && along > len[j]; ) j++;
    let a = route[j - 1], b = route[j], q = clamp((along - len[j - 1]) / (len[j] - len[j - 1]), 0, 1), forward = mode !== "back" && mode !== "idle";
    return { x: a[0] + (b[0] - a[0]) * q, z: a[1] + (b[1] - a[1]) * q, yaw: Math.atan2(b[0] - a[0], b[1] - a[1]) + (forward ? 0 : Math.PI), mode, pace, role: sites[i].role };
  }
  function blocked(s) {
    if (typeof CampMine184 < "u" && typeof CampMine184.working == "function") return !CampMine184.working(s);
    let m = CampMineYard187.mineCapacity(s), limit = CampMineYard187.capacity(s), h = s?.haul, keys = ["coal", "iron", "metal"].filter((k) => Number.isFinite(m[k]) && Number.isFinite(s?.[k]));
    return !!(h?.at === "dock" && keys.some((k) => h[k] > 0 && (h.store?.[k] || 0) + h[k] >= (limit[k] ?? 1 / 0))) || keys.length > 0 && keys.every((k) => s[k] >= m[k]);
  }
  return { pose, blocked, maxCrew, sites };
})();
var campMineLooks194 = [
  ["q:Cowboy_Male", 1.29, "#3d4d54", "#966a40", "#4b4e47", "#c79749", "#d3a07a"],
  ["q:Cowboy_Male", 1.3, "#6e6e57", "#7d6951", "#4d4d43", "#bd864b", "#e0af90"],
  ["q:Cowboy_Male", 1.23, "#65776d", "#8f623c", "#46534e", "#9d793e", "#b98161"],
  ["q:Cowboy_Male", 1.33, "#585b68", "#8c7250", "#494b48", "#b7975c", "#edb897"],
  ["q:Cowboy_Male", 1.28, "#546878", "#b28b46", "#354b49", "#cfa751", "#d9a684"]
];
function campMineHelmet194(ch2, col) {
  let box = ch2.headBox(0.77);
  if (box.isEmpty()) return null;
  let c = box.getCenter(new T()), span = box.getSize(new T()), b = new CampTimberBatch(), p = new CampTimberBatch(), rx2 = span.x * 0.56, rz = span.z * 0.56, y = box.max.y - span.y * 0.25, x = c.x, z = c.z, sides = 16, rings = [
    [-0.08, 1.02, 1.08, "#513f2f"],
    [-0.047, 1.052, 1.1, col],
    [0.054, 0.952, 0.98, col],
    [0.28, 0.861, 0.88, col],
    [0.47, 0.611, 0.65, col],
    [0.55, 0.27, 0.3, col]
  ], point = ([h, a, d], j) => {
    let th2 = j * Math.PI * 2 / sides, front2 = Math.max(0, Math.cos(th2));
    return [x + Math.sin(th2) * rx2 * a, y + h * rx2, z + Math.cos(th2) * rz * d + front2 * front2 * rz * 0.09];
  };
  for (let k = 1; k < rings.length; k++) for (let j = 0; j < sides; j++)
    b.quad(point(rings[k - 1], j), point(rings[k - 1], j + 1), point(rings[k], j + 1), point(rings[k], j), rings[k][3], 0.94 + 0.1 * Math.sin(j * 0.56));
  for (let j = 0; j < sides; j++) b.face(point(rings.at(-1), j), point(rings.at(-1), j + 1), [x, y + rx2 * 0.57, z], col);
  let front = z + rz * 1.034;
  b.box(x, y + rx2 * 0.105, front, 0.57 * rx2, 0.36 * rx2, 0.24 * rz, "#434748"), b.box(x, y + rx2 * 0.105, front + 0.135 * rz, 0.435 * rx2, 0.279 * rx2, 0.08 * rz, "#7b705b"), p.box(x, y + rx2 * 0.105, front + 0.186 * rz, 0.307 * rx2, 0.189 * rx2, 0.039 * rz, "#ffdc91");
  let group = new rt();
  group.name = "Mine · hardhat on head joint";
  let cap = b.mesh("Mine hardhat · shell and lamp housing"), glass = p.mesh("Mine hardhat · lens");
  return cap.castShadow = glass.castShadow = !1, glass.material.emissive = new lt("#ffc26a"), glass.material.emissiveIntensity = 0.16, group.add(cap, glass), ch2.attachToBone("Head", group) ? glass.material : null;
}
function campMineHand194(parent, slot) {
  let [key, height, shirt, vest, pants, hat, skin] = campMineLooks194[slot], v = { key, ch: null, clock: slot * 0.53, load: !1, retry: 0, yaw: null, helmet: null };
  function ensure() {
    v.ch || v.load || performance.now() < v.retry || (v.load = !0, Xe(key).then((model) => {
      let colors = { ...E2.forester.palette, Jacket: shirt, Top: shirt, Pants: pants, Skin: skin, Scarf: vest, Face: "#281911" }, ch2 = new _n(model, colors, height, !1, { hide: ["Hat", "HatBrown", "HatLightBrown", "ClothCap", "Hair"] });
      if (slot !== 2) {
        q2(ch2, null, !0);
        let detail = ch2.model.getObjectByName("forester-details"), tone = ["#513c32", "#76533d", "#563b2f", "#4e3b33", "#514c40"][slot];
        detail?.traverse((o) => {
          o.isMesh && o.name !== "outline" && o.material.color.set(tone);
        });
      }
      v.helmet = campMineHelmet194(ch2, hat);
      fitMiner(ch2,slot,colors,{Batch:CampTimberBatch,Attribute:ce,Short:fc,Geometry:ke,Surface:_s,Color:lt});
      ch2.model.traverse((o) => {
        o.isMesh && (o.castShadow = !1);
      }), v.fist = ch2.skinMesh?.skeleton.bones.find((b) => b.name === "FistR"), ch2.root.visible = !1, ch2.root.name = "Mine · native " + key.slice(2) + " " + (slot + 1), ch2.root.userData.mineNative194 = key, ch2.root.add(ui(0.24, 0.18)), parent.add(ch2.root), v.ch = ch2;
    }).catch(() => {
      v.retry = performance.now() + 4500;
    }).finally(() => {
      v.load = !1;
    }));
  }
  function animate(dt, act, cursor = 0, night = 0, subtle = 1) {
    if (!v.ch) return;
    let ch2 = v.ch, clip = act === "walk" ? ch2.has("Walk") ? "Walk" : "Run" : act === "strike" && ch2.has("SwordSlash") ? "SwordSlash" : act === "reach" && ch2.has("PickUp") ? "PickUp" : "Idle";
    ch2.play(clip, 0.14);
    let a = ch2.actions.get(clip);
    a && (clip === "SwordSlash" || clip === "PickUp" ? (a.enabled = !0, a.paused = !1, a.timeScale = 0, a.time = (clip === "SwordSlash" ? 0.11 + 0.76 * cursor : 0.11 + 0.55 * cursor) * a.getClip().duration) : a.timeScale = clip === "Idle" ? 1 : 0.86), ch2.body.rotation.x = (act === "reach" ? 0.11 : act === "strike" ? 0.07 : 0) * subtle, ch2.mixer.update(dt), v.helmet && (v.helmet.emissiveIntensity = 0.11 + 0.63 * night);
  }
  return Object.assign(v, { ensure, animate });
}
function campMineGantry194(parent) {
  let v = campMineHand194(parent, 4);
  return { v, update(on2, loading, cycle, dt, night) {
    on2 && v.ensure(), v.ch && (v.ch.root.visible = on2, on2 && (v.ch.body.rotation.y = -1.86, v.animate(dt, loading ? "reach" : "idle", 0.5 - 0.5 * Math.cos(cycle * Math.PI * 2), night)));
  } };
}
function campMineCrewArt193(stage, root) {
  let group = new rt();
  group.name = "Stone Pass · hired mine crew", root.add(group);
  let modes = [], models = [], hand = new T(), calm = matchMedia("(prefers-reduced-motion: reduce)"), pickProto = null, pickLoading = !1, pickRetry = 0;
  function loadPick() {
    pickProto || pickLoading || performance.now() < pickRetry || (pickLoading = !0, Xe("q:P_Pickaxe").then((data) => {
      let node = data.scene.clone(!0), box = new Ee().setFromObject(node), size = box.getSize(new T()), k = 0.42 / Math.max(size.x, size.y, size.z);
      node.scale.setScalar(k), node.position.copy(box.getCenter(new T())).multiplyScalar(-k), node.position.y += 0.1, node.traverse((o) => {
        o.isMesh && (o.castShadow = !1);
      }), pickProto = node;
    }).catch(() => {
      pickRetry = performance.now() + 4500;
    }).finally(() => {
      pickLoading = !1;
    }));
  }
  function update(state, dt) {
    let n = Number(state?.phase) > 0 ? CampMineCrew193.maxCrew(state?.miners) : 0, dusk = stage.night190 || 0, step = Math.max(0, Math.min(0.1, Number(dt) || 0)), stop = !n || CampMineCrew193.blocked(state);
    group.visible = n > 0, modes.length = n, n && loadPick();
    for (let i = 0; i < Math.max(n, models.length); i++) {
      let m = models[i] ?? (models[i] = campMineHand194(group, i));
      if (i >= n) {
        m.ch && (m.ch.root.visible = !1), m.pick && (m.pick.visible = !1);
        continue;
      }
      m.ensure();
      let q = CampMineCrew193.pose(i, m.clock), work = !stop && q.mode === "work", walk = !stop && (q.mode === "walk" || q.mode === "back");
      if (modes[i] = stop ? "wait" : q.mode, m.ch) {
        const hero = stage.gameRef.world.hero;
        // Allow the camera and hero to enter the single-file gallery.
        // Leave the worker at the vein visible from the yard.
        if (hero.x<-48 && Math.abs(hero.z+95)<2.3 && ((hero.x<-51 && q.x>hero.x+.38 && q.x<hero.x+7.8) || Math.hypot(q.x-hero.x,q.z-hero.z)<.78)) {
          m.ch.root.visible = false;
          if (m.pick) m.pick.visible = false;
          if (!stop) m.clock+=step;
          continue;
        }
        let ch2 = m.ch, sw = work && i === 0, reach = work && i >= 2, t = m.clock * 1.34 % 1;
        ch2.root.visible = !0, ch2.root.position.set(q.x, 0.04, q.z), m.yaw = m.yaw === null ? q.yaw : campAngleMix(m.yaw, q.yaw, Math.min(1, step * 14)), ch2.body.rotation.y = m.yaw, m.animate(step, walk ? "walk" : sw ? "strike" : reach ? "reach" : "idle", calm.matches ? 0.38 : t, dusk, calm.matches ? 0.55 : 1), i === 0 && m.fist && pickProto && !m.pick && (m.pick = new rt(), m.pick.name = "Mine · native pickaxe", m.pick.add(pickProto.clone(!0)), group.add(m.pick)), m.pick && (m.pick.visible = !stop, m.pick.visible && (m.fist.getWorldPosition(hand), m.pick.position.copy(group.worldToLocal(hand)), m.pick.rotation.set(sw ? -1.15 + Math.sin(t * 6.283) * 0.87 : 1.36, m.yaw + 0.24, -0.24, "YXZ")));
      }
      stop || (m.clock += step);
    }
  }
  return { update, group, modes, models };
}
function campMineArt184(stage, g) {
  let root = new rt();
  root.name = "Ore Ridge · mountain mine";
  const tiles=new WharfTiles();
  let ground = new CampTimberBatch(), stone = new CampTimberBatch(), timber = new CampTimberBatch(), town = new CampTimberBatch(), plant = new CampTimberBatch(), rand = new za(184368), r = () => rand.next(), Y = 0.037, Z = -95, board = "#936740", pale = "#c59a62", iron = "#455854", ochre = "#b68539", rod = (b, a, c, x, y, col, n = 8) => campCookRod35(b, a, c, x, y, col, n), add = (parent, b, name, shadow = !0) => {
    let m = b.mesh(name);
    return m.castShadow = shadow, parent.add(m), m;
  }, grass = ["#84905e", "#75875d", "#828b61", "#777c5b", "#908f6c"], erosion = ["#a49370", "#9b8966", "#8a7b60", "#95856a"], border = (x, z) => {
    let q = Math.min(1, Math.max(0, (-x - 39) / 14)), d = Math.abs(z - Z);
    return Y + q * Math.max(0,Math.min(1,(-x-49.95)/2.5)) * Math.max(0, (d - 2.8) * 0.035) * (0.64 + 0.31 * Math.sin(z * 0.74 + x * 0.47));
  };
  for (let z = -122; z < -78; z += 4) for (let x = -83; x < -31; x += 4) {
    let y = (x3, z3) => -0.22 - 0.67 * Math.max(0, (-x3 - 62) / 18) - 0.28 * Math.max(0, (-z3 - 107) / 14) + 0.035 * Math.sin(x3 * 0.39 + z3 * 0.41);
    ground.quad(
      [x, y(x, z), z],
      [x, y(x, z + 4), z + 4],
      [x + 4, y(x + 4, z + 4), z + 4],
      [x + 4, y(x + 4, z), z],
      ["#7e826a", "#727862", "#7f806d", "#777a65"][(Math.floor((x + 83) / 4) + 2 * Math.floor((z + 122) / 4)) % 4]
    );
  }
  let rows = [];
  for (let j = 0; j <= 13; j++) {
    let a = [];
    for (let i = 0; i <= 15; i++) {
      let x = -61 + i * 1.93 + (i > 0 && i < 15 ? (r() - 0.5) * 0.43 : 0), z = -106 + j * 1.87 + (j > 0 && j < 13 ? (r() - 0.5) * 0.42 : 0);
      a.push([x, border(x, z), z]);
    }
    rows.push(a);
  }
  for (let j = 0; j < 13; j++) for (let i = 0; i < 15; i++) {
    let c = Math.abs((rows[j][i][2] + rows[j + 1][i][2]) * 0.5 - Z) < 1.72 ? erosion : grass, k = (i * 7 + j * 3 + Math.floor(r() * 3)) % c.length;
    ground.quad(rows[j][i], rows[j + 1][i], rows[j + 1][i + 1], rows[j][i + 1], c[k], 0.96 + r() * 0.12);
  }
  let randRock = new za(188410), rr2 = () => randRock.next();
  function massif(x, z, rx2, rz, h, i) {
    let cols = ["#757569", "#73786e", "#858372", "#696f68", "#778176", "#8c8d7b"], rings2 = [], n = h > 3 ? 15 : 10, profile = [[0, 0.96], [0.13, 0.85], [0.156, 0.84], [0.177, 0.75], [0.31, 0.68], [0.335, 0.67], [0.359, 0.58], [0.53, 0.48], [0.554, 0.46], [0.589, 0.43], [0.73, 0.31], [0.756, 0.25], [0.91, 0.17], [1, 0.05]], sides = Array.from({ length: n }, (_, j) => ({ th: (j + i * 0.34 + (rr2() - 0.5) * 0.22) * Math.PI * 2 / n, k: 0.84 + rr2() * 0.16, rise: (rr2() - 0.5) * 0.105 }));
    for (let [row, [height, radius]] of profile.entries()) {
      let a = [];
      for (let [j, { th: th2, k, rise }] of sides.entries()) {
        let q = radius * k * (1 + 0.06 * Math.sin(row * 0.53 + j * 1.82 + i)), xx2 = x + Math.cos(th2) * rx2 * q + 0.35 * height, zz = z + Math.sin(th2) * rz * q + 0.33 * height * Math.sin(i * 1.37), ripple = (Math.cos(th2 - 0.75) * 0.11 + rise) * Math.sin(height * 2.4), yy = row ? h * (height + ripple) : border(xx2, zz) - 0.075;
        a.push([xx2, Math.max(-0.05, yy), zz]);
      }
      rings2.push(a);
    }
    let dark = /* @__PURE__ */ new Set([1, 4, 7, 10]), ledge = /* @__PURE__ */ new Set([2, 5, 8, 11]);
    for (let row = 0; row < rings2.length - 1; row++) for (let j = 0; j < n; j++) {
      let l = (j + 1) % n, a = rings2[row], b = rings2[row + 1], col = cols[(Math.floor(j * 0.61) + i + Math.floor(row / 3)) % cols.length], grain = 0.93 + rr2() * 0.14, shade = dark.has(row) ? 0.84 : ledge.has(row) ? 1.1 : 1;
      stone.face(a[j], a[l], b[l], col, shade * grain), stone.face(a[j], b[l], b[j], col, shade * grain * (0.98 + rr2() * 0.04));
    }
    let top = rings2.at(-1);
    for (let j = 0; j < n; j++) stone.face(top[j], top[(j + 1) % n], [x + 0.37, h * 1.016, z + 0.33 * Math.sin(i * 1.37)], cols[(j + i) % cols.length]);
  }
  for (let [i, p] of [
    [-64.4, -105.5, 6.7, 3.6, 13.8],
    [-58.4, -106.7, 4.9, 2.8, 9.1],
    [-62, -87, 9.8, 6, 13.6],
    [-55.3, -86.4, 5.1, 3.7, 8.1],
    [-68.1, -95, 6.4, 7.2, 16.8],
    [-52.4, -105.1, 1.95, 1.37, 2.23],
    [-51.3, -90.4, 2.16, 1.58, 2.25],
    [-45.5, -107.25, 1.26, 0.882, 0.941],
    [-53.88, -88.9, 1.48, 1.04, 0.96]
  ].entries()) massif(...p, i + 1);
  let cut = [[0, -1.72], [1.42, -1.68], [2.72, -1.34], [3.51, -0.77], [3.75, -0.04], [3.52, 0.76], [2.63, 1.38], [1.38, 1.68], [0, 1.74]], archOuter = [[-0.08, -4.45], [1.97, -4.12], [4.72, -3.86], [6.46, -2.79], [7.65, 0.32], [6.4, 2.83], [4.5, 3.91], [2.3, 4.29], [-0.08, 4.61]].map(([y, z], i) => [-55.95 - 0.8 * Math.sin(i * 0.86), y, Z + z]), lip = cut.map(([y, z], i) => [-54.4 - 0.45 * Math.sin(i * 0.68), y + Y, Z + z]), archColors = ["#6e786e", "#82867a", "#929385", "#656f66", "#7f8274"];
  // Adjacent faces share *both* vertices along the seam. Previously
  // the two different offsets opened cracks that showed the black cave.
  let shoulder = lip.map((point,i) => point.map((v,k)=>(v+archOuter[i][k])*.5 + (k ? 0 : .54+.19*Math.sin(i*3.4))));
  archBlocks(stone,lip,shoulder,archOuter);
  for(let i=0;i<24;i++) r(); // preserve the yard scatter sequence
  let inside = new CampTimberBatch(), rings = [lip];
  const gate=weatherIron(braceGate(new CampTimberBatch()),stage);
  let toolLevel=g.expedition?.kits.drill||0;
  let pick=weatherIron(passPick(new CampTimberBatch(),rod,toolLevel),stage);
  root.add(gate,pick);
  seamAndScree(inside);
  quarryWall(inside);
  const traceOre=quarrySide(inside);
  railDetails(timber,rod);
  for (let [x, k, h] of [[-56.35, 1, 0.02], [-58.6, 1.15, 0.24], [-61.8, 1.24, 0.38]])
    rings.push(cut.map(([y, z], i) => [x - 0.18 * Math.sin(i * 2.3), y * (0.9 + h) + Y, Z + z * k]));
  for (let j = 0; j < 3; j++) {
    let a = rings[j], b = rings[j + 1];
    for (let i = 0; i < a.length - 1; i++) inside.quad(a[i], b[i], b[i + 1], a[i + 1], ["#303a34", "#232c27", "#202824"][j], 0.83 + r() * 0.16);
    // A continuous surface with the yard prevents the platform and
    // soil fighting for the same depth in the tunnel.
  }
  let last = rings.at(-1), back = [-62.15, 1.17, Z];
  for (let i = 0; i < last.length - 1; i++) inside.face(last[i], last[i + 1], back, i % 2 ? "#212322" : "#272924");
  inside.face(last[0], last.at(-1), back, "#272924");
  for(let i=0;i<54;i++) r();
  for (let i = 0; i < 125; i++) {
    let x = -48 + rr2() * -21, side = i % 2 ? -1 : 1, z = Z + side * (2.43 + rr2() * 5.74), sed = 0.057 + Math.pow(rr2(), 2.35) * 0.4;
    if (x > -57.12 && x < -18.1 && Math.abs(z + 102.4) < 1.34 || x > -50.1 && Math.abs(z + 98.8) < 2.15) continue;
    let p = [x + sed * 0.12, border(x, z) + sed * (0.46 + rr2() * 0.32), z - sed * 0.16], n = 5 + i % 3, ring = [];
    for (let j = 0; j < n; j++) {
      let a = (j + i * 0.25) * Math.PI * 2 / n, u = sed * (0.73 + rr2() * 0.34), xx2 = x + Math.cos(a) * u, zz = z + Math.sin(a) * u;
      ring.push([xx2, border(xx2, zz) - 0.038, zz]);
    }
    for (let j = 0; j < n; j++) stone.face(ring[j], ring[(j + 1) % n], p, archColors[(i + j) % 5], 0.82 + rr2() * 0.22);
  }
  let stage1 = new rt(), stage2 = new rt(), stage3 = new rt();
  root.add(stage1, stage2, stage3);
  let phaseArt193 = [stage1, stage2, stage3];
  for (let x of [-54.1, -56.8, -59.3]) {
    let front = x > -55, clr = front ? board : "#7c5d41", wall = front ? 1.53 : 1.43;
    timber.box(x, 1.35, Z - wall, 0.26, 2.61, 0.27, clr, -0.042), timber.box(x, 1.35, Z + wall, 0.26, 2.61, 0.27, clr, 0.043), timber.box(x, 2.71, Z, 0.3, 0.26, wall * 2 + 0.42, clr);
    for (let side of [-1, 1]) {
      let z = Z + side * wall, lower = [[-0.28, -0.16], [0.2, -0.17], [0.23, 0.16], [-0.22, 0.19]], edge = lower.map(([u, v]) => [x + u, -0.025, z + v]), face = lower.map(([u, v], j) => [x + u * 0.79, 0.138 + 0.014 * Math.sin(j + x), z + v * 0.82]);
      for (let j = 0; j < 4; j++) timber.quad(edge[j], edge[(j + 1) % 4], face[(j + 1) % 4], face[j], j % 2 ? "#6f6b5c" : "#777565", 0.94);
      timber.quad(face[0], face[3], face[2], face[1], "#8c8672"), timber.box(x, 0.156, z, 0.312, 0.038, 0.302, "#50544e"), timber.box(x + 0.147, 0.275, z, 0.037, 0.221, 0.278, "#575950");
      for (let h of [0.204, 0.331]) rod(timber, [x + 0.162, h, z], [x + 0.184, h, z], 0.023, 0.023, "#a18c70", 7);
      rod(timber, [x, 2.49, Z + side * (wall - 0.023)], [x, 2.72, Z + side * 0.88], 0.079, 0.078, clr, 6), timber.box(x + 0.173, 2.55, z, 0.04, 0.13, 0.15, pale);
    }
  }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++)
    rod(timber, [-51.4, 0.21 + j * 0.22, -91.9 + i * 0.21], [-49.7, 0.21 + j * 0.22, -91.9 + i * 0.21], 0.091, 0.082, i % 2 ? board : pale, 7);
  function cabin(b, x, z, w, d, seed) {
    cabinTrim(b,x,z,w,d,seed,rod);
    let door = "#4e4538", base = "#615345";
    b.box(x, 0.18, z, w + 0.15, 0.29, d + 0.17, base);
    for (let k = 0; k < 11; k++) {
      let cy = 0.36 + (k + 0.5) * 0.156, cl2 = ["#9c7854", "#b0865d", "#a48058"][k % 3];
      b.box(x - w * 0.5, cy, z, 0.14, 0.14, d, cl2), b.box(x + w * 0.5, cy, z, 0.14, 0.14, d, cl2), b.box(x, cy, z - d * 0.5, w, 0.14, 0.14, cl2), b.box(x, cy, z + d * 0.5, w, 0.14, 0.14, cl2);
    }
    for (let dx3 of [-1, 1]) for (let dz2 of [-1, 1]) b.box(x + dx3 * w * 0.5, 1.19, z + dz2 * d * 0.49, 0.132, 1.94, 0.17, board);
    b.box(x, 1.09, z + d * 0.5 + 0.083, 0.52, 1.52, 0.045, door);
    for (let dx3 of (seed?[-.73,.73]:[-.84,.84]))
      b.box(x + dx3, 1.45, z + d * 0.5 + 0.079, 0.58, 0.55, 0.061, pale), b.box(x + dx3, 1.45, z + d * 0.5 + 0.114, 0.43, 0.4, 0.033, "#4a5951"), b.box(x + dx3, 1.45, z + d * 0.5 + 0.139, 0.029, 0.4, 0.03, board), b.box(x + dx3, 1.45, z + d * 0.5 + 0.14, 0.43, 0.028, 0.03, board);
    for (let j = 0; j < 13; j++) {
      let a = z - d * 0.5 - 0.17 + (d + 0.34) * j / 13, bz2 = z - d * 0.5 - 0.17 + (d + 0.34) * (j + 1) / 13, skirt = w * 0.54 + 0.17, peak = 2.79, lipY = 2.09;
      for (let side of [-1, 1])
        b.quad([x + side * skirt, lipY, a], [x + side * skirt, lipY, bz2], [x, peak, bz2], [x, peak, a], (seed ? ["#516773","#53717a","#496671"] : ["#53665d", "#657465", "#586f63"])[(j + seed) % 3]);
    }
    for (let dz2 of [-1, 1]) b.face([x - w * 0.52, 2.05, z + dz2 * d * 0.5], [x + w * 0.52, 2.05, z + dz2 * d * 0.5], [x, 2.74, z + dz2 * d * 0.5], board);
    b.box(x + w * 0.31, 2.66, z - d * 0.23, 0.37, 1, 0.35, base), b.box(x + w * 0.31, 3.17, z - d * 0.23, 0.44, 0.14, 0.42, "#65574b"), b.box(x, 0.132, z + d * 0.5 + 0.267, 0.69, 0.16, 0.416, base);
  }
  let forehouse = new rt(), crewBoard = new CampTimberBatch();
  forehouse.name = "Stone Pass · crew house facade 189", stage2.add(forehouse);
  let bx2 = -45.45, bz = -99.4;
  cabin(crewBoard, bx2, bz, 3.61, 2.43, 0);
  for (let i = 0; i < 9; i++) crewBoard.box(bx2 - 1.7 + i * 0.422, 0.081, bz + 1.22, 0.4, 0.157, 0.225, i % 2 ? "#777265" : "#898171");
  crewBoard.box(bx2, 2.26, bz + 1.242, 1.78, 0.4, 0.112, "#815c3f"), weatherIron(add(forehouse, crewBoard, "Stone Pass · crew house timber and stone foot"),stage), campMinePlaque189(forehouse, "Stone Pass · crew house sign", ["БРИГАДА|ГОРНЫЙ УЧАСТОК", "CREW HOUSE|MINE WORKERS"], bx2, 2.26, bz + 1.304, 1.72, 0.355), campMinePlace189(forehouse, bx2, bz, CAMP_MINE_BUILDINGS189.crew);
  let crewGlow190 = [-0.84, 0.84].map((x) => campWindowGlow190(forehouse, bx2 + x, 1.45, bz + 1.37, 0.39, 0.353));
  cabin(town, -43.54, -89.92, 2.24, 2.18, 1);
  for(const x of [-.73,.73]) crewGlow190.push(campWindowGlow190(stage2,x-43.54,1.45,-88.673,.411,.377));
  let dx2 = -60.35, dz = -95.05;
  stage3.scale.y = 0.68, plant.box(dx2, 0.22, dz, 3.16, 0.37, 2.56, "#746b59");
  for (let a of [-1, 1]) for (let b of [-1, 1])
    rod(plant, [dx2 + a * 1.1, 0.38, dz + b * 0.86], [dx2 + a * 0.48, 4.14, dz + b * 0.42], 0.129, 0.098, iron, 6), rod(plant, [dx2 + a * 1.08, 1.03, dz + b * 0.86], [dx2 - a * 0.51, 3.91, dz + b * 0.43], 0.055, 0.054, "#657263", 6);
  for (let y of [0.71, 1.73, 2.82, 4.16]) {
    let r3 = 1.16 - y * 0.109, w = 0.94 - y * 0.106;
    for (let side of [-1, 1])
      plant.box(dx2, y, dz + side * w, r3 * 2, 0.089, 0.092, iron), plant.box(dx2 + side * r3, y, dz, 0.092, 0.089, w * 2, iron);
  }
  plant.box(dx2, 3.74, dz, 0.42, 0.76, 0.41, ochre), rod(plant, [dx2, 0.409, dz], [dx2, 0.481, dz], 0.308, 0.308, "#494b45", 12), rod(plant, [dx2, 0.482, dz], [dx2, 0.526, dz], 0.206, 0.211, "#697267", 12);
  let carriage = new rt(), moving = new CampTimberBatch();
  ramHead(moving,rod);
  stage3.add(carriage), rod(moving, [0, 0.26, 0], [0, 2.56, 0], 0.081, 0.062, "#788681", 8), moving.box(0, 0.97, 0, 0.43, 0.31, 0.44, "#b49259"), moving.box(0, 1.14, 0, 0.32, 0.062, 0.34, "#d0aa65"), weatherIron(add(carriage, moving, "Mine drill · travelling ram", !1),stage), plant.box(dx2 + 1.01, 0.57, dz - 0.66, 0.7, 0.5, 0.68, ochre), plant.box(dx2 + 1.02, 0.85, dz - 0.66, 0.49, 0.085, 0.58, "#b3975c"), rod(plant, [dx2 + 0.99, 0.62, dz - 0.64], [dx2 + 0.99, 1.52, dz - 0.64], 0.086, 0.07, iron);
  let cz = -95.71, sx2 = -57.1, ex2 = -48.5, track = new CampTimberBatch(), skip = new CampTimberBatch(), body = new CampTimberBatch(), depot = new CampTimberBatch();
  for (let i = 0; i < 23; i++) track.box(-57.4 + i * 0.42, 0.086, cz, 0.105, 0.065, 0.74, board);
  for (let side of [-1, 1]) track.box(-52.8, 0.144, cz + side * 0.252, 9.53, 0.05, 0.07, iron);
  headgear(plant,rod,dx2,dz);
  skipFrame(body,skip,rod);
  for(const s of [-1,1]) {
    track.box(-52.8,.169,cz+s*.252,9.53,.014,.051,"#a3afad");
    track.box(-52.8,.119,cz+s*.252,9.53,.012,.096,"#4d4a3e");
    const a=cz+s*.214;
    track.box(-57.494,.178,a,.142,.264,.098,"#774936");
    track.box(-48.018,.178,a,.142,.264,.098,"#774936");
  }
  let car = new rt(), hopper = new rt(), wheels = [];
  car.add(hopper), stage1.add(car);
  for (let x of [-0.34, 0.34]) for (let z of [-0.26, 0.26]) {
    let wb2 = new CampTimberBatch();
    tramWheel(wb2,rod,Math.sign(z));
    let wheel=add(car,wb2,"Mine cart wheel",false);
    wheel.position.set(x,.288,z);
    wheels.push(wheel);
  }
  weatherIron(add(car,skip,"Mine cart chassis",false),stage);
  weatherIron(add(hopper,body,"Mine cart tipping bin",false),stage);
  let loads = { coal: [], metal: [], iron: [] };
  for (let key of ["coal", "metal", "iron"]) {
    for (let i=0;i<3;i++) {
      const cargo=orePile(new CampTimberBatch(),key,i);
      const bundle=weatherIron(add(hopper,cargo,"Ore cart cargo "+key,false),stage);
      loads[key].push(bundle);
    }
  }
  let piles = {};
  for (let [i, key] of ["coal", "metal", "iron"].entries()) {
    let x = ex2 - 0.68 + i * 1.34, z = cz - 1;
    depot.box(x, 0.138, z, 1.29, 0.19, 0.92, board), depot.box(x, 0.33, z - 0.48, 1.29, 0.43, 0.13, board);
    for (let e of [-0.62, 0.62]) depot.box(x + e, 0.294, z, 0.135, 0.39, 0.94, iron);
    depot.box(x, 0.38, z - 0.547, 0.36, 0.14, 0.018, key === "coal" ? "#343c37" : key === "iron" ? "#a26047" : "#be9a4d"), piles[key] = weatherIron(add(stage1,orePile(new CampTimberBatch(),key,i,true),"Mine receiving bay "+key,false),stage);
    piles[key].position.set(x,.231,z);
  }
  const tram=weatherIron(add(stage1,track,"Mine tram rails",false),stage);
  const bins=weatherIron(add(stage1,depot,"Coal and precious ore receiving bays",false),stage);
  let rotor = new CampTimberBatch();
  rod(rotor, [0, -0.21, 0], [0, 0.31, 0], 0.157, 0.102, "#6f817b", 10);
  for (let j = 0; j < 15; j++) {
    let a = j * 0.63, x = Math.cos(a), z = Math.sin(a), y = -0.235 + j * 0.042;
    rod(rotor, [x * 0.031, y, z * 0.031], [x * 0.205, y + 0.055, z * 0.205], 0.045, 0.018, j % 2 ? "#9a9e89" : iron, 5);
  }
  let bit = weatherIron(add(carriage, rotor, "Mine drill · spiral bit", !1),stage);
  // Upgrades are permanent. Build only the current tool, without keeping
  // four hidden meshes on the GPU. The crew's moving carriage shares it.
  let motor;
  function showMotor() {
    if(motor) {
      carriage.remove(motor);
      motor.geometry.dispose();
      motor.material.dispose();
      motor=null;
    }
    if(!toolLevel) return;
    const motorKit=new CampTimberBatch();
    fitHammer(motorKit,rod,toolLevel);
    motor=weatherIron(add(carriage,motorKit,"Power drill · reinforced carriage",false),stage);
  }
  function setTool(level) {
    root.remove(pick);
    pick.geometry.dispose();
    pick.material.dispose();
    toolLevel=level;
    pick=weatherIron(passPick(new CampTimberBatch(),rod,level),stage);
    root.add(pick);
    showMotor();
  }
  showMotor();
  bit.position.y = 0.14;
  let placard = new CampTimberBatch();
  placard.box(-53.9, 2.99, -95, 0.18, 0.37, 1.4, "#78563a"), placard.box(-53.79, 2.99, -95, 0.042, 0.24, 1.18, "#a88154");
  for (let y of [2.85, 3.14]) placard.box(-53.77, y, -95, 0.029, 0.038, 1.29, "#c3a270");
  for (let z of [-95.57, -94.43]) placard.box(-53.76, 2.985, z, 0.033, 0.08, 0.08, "#4a4942");
  add(stage1, placard, "Mine entrance · heavy lintel and carved sign");
  let header189 = campMinePlaque189(stage1, "Stone Pass · portal name", ["КАМЕННЫЙ|ПЕРЕВАЛ", "STONE|PASS"], -53.745, 2.99, -95, 1.16, 0.247);
  header189.rotation.y = Math.PI / 2, campMineHazardPost189(stage1, -51.17, -93.71, 1.15, ["ОСТОРОЖНО|ВАГОНЕТКИ", "CAUTION|ORE CARTS"], "Stone Pass · tram warning");
  let mineLamps = campMineLightArt190(stage, root), yardGlow192 = { value: new te(0, 0) };
  const passState = {value:new Zt()},passClock={value:0};
  const lamp=helmetLamp({Batch:CampTimberBatch,rod:campCookRod35,Matrix:vt,Vector:Zt,Point:T});
  const passStone={value:stage.campGround238.districts.districtNoise.value},passReady={value:0};
  prepareCliff().then(tile=>{
    if(tile) {passStone.value=tile;passReady.value=1;}
  });
  function surface(mesh, mode) {
    const fields=campVerge72(stage);
    let mat = mesh.material;
    mat.customProgramCacheKey = () => `ore-cut-${mode}`, mat.onBeforeCompile = (program) => {
      districtTextures(program,stage);
      Object.assign(program.uniforms,{passClock,passState,passStone,passReady,headLight:lamp.source,headAxis:lamp.axis,cutFace:lamp.cut});
      if(mode==="floor") {
        program.uniforms.sidingUse=fields;
        program.uniforms.minerFoot={value:stage.hero.root.position};
      }
      program.uniforms.yardGlow192 = yardGlow192, program.uniforms.mineBounce191 = mineLamps.bounce, program.uniforms.mineFill191 = mineLamps.mineFill, program.vertexShader = program.vertexShader.replace("#include <common>", `#include <common>
varying vec3 oreP188;`).replace("#include <begin_vertex>", `#include <begin_vertex>
oreP188=(modelMatrix*vec4(position,1.0)).xyz;`), program.fragmentShader = program.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 oreP188;
uniform vec2 mineBounce191;uniform float mineFill191;
${districtSoil}
uniform float passReady,passClock;
uniform vec4 headLight,headAxis,cutFace;
uniform sampler2D passStone;
${mode === "floor" ? mineVerge + campYardPools192 + "\nuniform vec4 passState;uniform vec3 minerFoot;" : ""}
`).replace("#include <color_fragment>", `#include <color_fragment>
vec3 p188=oreP188;
vec2 cutPoint=${mode==="floor" ? "p188.xz" : "vec2(p188.x*.83+p188.z,p188.y+p188.z*.13-p188.x*.16)"};
float n188=groundNoise(cutPoint*1.28),fleck188=groundNoise(cutPoint*14.5);
${mode === "floor" ? `
 float lane188=1.-smoothstep(.57,2.18,abs(p188.z+95.+.22*sin(p188.x*1.37)+.37*(n188-.5)));
 float toe188=(1.-smoothstep(-58.0,-50.8,p188.x))*smoothstep(1.25,3.30,abs(p188.z+95.));
 float emb188=1.-smoothstep(.38,1.38,abs(p188.z+102.4)+.18*(n188-.5));
 vec3 soil188=mix(vec3(.23,.175,.104),vec3(.39,.327,.214),n188);
 float weight188=clamp(lane188*.78+toe188*.71+emb188*.29,0.,.9);
 diffuseColor.rgb=mix(diffuseColor.rgb,soil188,weight188);
 diffuseColor.rgb*=.83+.25*n188+.14*fleck188;
 float pad192=(1.-smoothstep(.67,1.24,length((p188.xz-vec2(-47.15,-99.4))*vec2(.131,.288))));
 pad192*=smoothstep(-104.05,-102.05,p188.z);
 vec3 gravel192=mix(vec3(.208,.174,.119),vec3(.326,.275,.189),n188);
 diffuseColor.rgb=mix(diffuseColor.rgb,gravel192*(.88+.20*fleck188),pad192*.79);
 ${mineFloor}
 ${pitWater}
` : `
 float fold188=p188.y+.135*p188.x-.094*p188.z+.84*groundNoise(cutPoint*.51);
 float bed188=fract(fold188*1.34);
 float seam188=smoothstep(.00,.065,bed188)*(1.-smoothstep(.07,.22,bed188));
 float calcite188=smoothstep(.024,.073,abs(bed188-.11));
 float quartz188=(1.-calcite188)*smoothstep(.52,.77,n188);
 float joint188=abs(fract((p188.x*.63-p188.z*.38+p188.y*.22+n188*.58)*1.52)-.50);
 float crevice188=(1.-smoothstep(.016,.061,joint188))*smoothstep(.24,.61,n188);
 diffuseColor.rgb*=.71+.34*n188+.18*fleck188-.19*seam188-.30*crevice188;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.30,1.16,.82),quartz188*.86);
 ${rockFace}
 ${mode === "cliff" ? `
 float moss188=(1.-smoothstep(.06,1.28,p188.y))*smoothstep(.43,.72,n188+.27*fleck188);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.123,.151,.069),moss188*.62);` : `
 float damp188=smoothstep(.34,.74,n188)*(.22+.78*seam188);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.91,1.00),damp188*.61);`}
`}
`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
${mode==="floor"?"":stoneLight(mode==="inside")}
`).replace("#include <opaque_fragment>", `
float p191=0.;
vec3 a191=oreP188;
${mode === "inside" ? `
 vec3 d191=(a191-vec3(-58.05,1.75,-94.92))*vec3(.35,.52,.64);
 vec3 e191=(a191-vec3(-55.55,1.37,-95.00))*vec3(.53,.58,.74);
 float work191=1.-smoothstep(.28,1.16,length(d191));
 float lip191=1.-smoothstep(.27,1.02,length(e191));
 p191=mineBounce191.x*(.88*work191+.42*lip191);
 outgoingLight+=diffuseColor.rgb*vec3(.43,.65,.65)*mineFill191*6.;
` : `
 vec3 e191=(a191-vec3(-53.25,1.49,-95.0))*vec3(.39,.39,.41);
 p191=mineBounce191.y*(1.-smoothstep(.17,1.16,length(e191)));
 ${mode === "floor" ? "p191*=.8+.2*smoothstep(.08,.31,abs(a191.z+95.));" : ""}
`}
 outgoingLight+=vec3(1.,.56,.27)*p191*(.30+clamp(dot(diffuseColor.rgb,vec3(.24,.56,.20))*3.,0.,.69));
 ${mode==="floor"?underFoot:mode==="cliff"?mountainLight:caveLight}
 ${mode==="cliff"?"":lampLight}
 #include <opaque_fragment>
`);
    };
  }
  const verge72=add(root,shoulderArt(new CampTimberBatch()),"Stone Pass · fireweed and trackside scree",false);
  const soil=add(root,ground,"Ore Ridge · connected woodland floor",false);
  const crag=add(root,stone,"Ore Ridge · cliffs, scree and open portal");
  const cave=add(root,inside,"Ore Ridge · hollow tunnel",false);
  surface(soil,"floor");surface(crag,"cliff");surface(cave,"inside");
  const beams=weatherIron(add(stage1,timber,"Mine · timber supports and stores"),stage);
  const houses=weatherIron(add(stage2,town,"Miners’ settlement · bunkhouse and depot"),stage);
  sightAtPass(forehouse,stage);
  sightAtPass(houses,stage);
  const drillFrame=weatherIron(add(stage3,plant,"Mine · derrick and motor"),stage);
  stage.scene.add(root);
  for(const mesh of [soil,crag,cave,beams,houses,drillFrame,tram,bins,verge72]) tiles.track(mesh,1.48);
  let clock = 0, crew193 = campMineCrewArt193(stage, root), yard = campMineYardArt187(stage, root, yardGlow192), fx2 = campMineFx186(stage, root, dx2, dz, ex2, cz,lamp.cut), calm = matchMedia("(prefers-reduced-motion: reduce)");
  tiles.track(yard.tracks,2.1);
  let casting=null,forge=null;
  function update(state, dt = 0) {
    let p = Number(state?.phase || 0), build = state?.building;
    // Growing buildings are not in the same position as their final
    // bounds. Keep them unfiltered until the construction is finished.
    tiles.growing=build?phaseArt193[build.phase-1]:null;
    for (let i = 0; i < phaseArt193.length; i++) {
      let g3 = phaseArt193[i], built = p > i, progress = !built && build?.phase === i + 1 && build.total ? Math.max(0, Math.min(1, 1 - build.left / build.total)) : 0;
      g3.visible = built || progress > 0.1;
      let rise = campMineCurve186((progress - 0.1) / 0.89), height = i === 2 ? 0.68 : 1;
      g3.scale.y = height * (built || calm.matches ? 1 : 0.16 + 0.84 * rise), g3.position.y = built || calm.matches ? 0 : -0.16 * (1 - rise);
    }
    gate.visible = p===0 && (!build || build.left>build.total*.8);
    car.visible = p >= 1;
    let workers = Array.isArray(state?.miners) ? state.miners.length : Number(state?.miners || 0), drive = p >= 3 && workers > 0 && CampMine184.working(state);
    const kitLevel=g.expedition?.kits.drill||0;
    if(kitLevel!==toolLevel) setTool(kitLevel);
    drive && !calm.matches && (clock += Math.max(0, Math.min(.133, Number(dt) || 0))*Math.sqrt(exportRate(g,"drill")));
    let drill = clock % 2.4 / 2.4, stroke = drive && !calm.matches ? 0.44 - (0.44 - 0.083) * campMineCurve186((drill - 0.14) / 0.29) * (1 - campMineCurve186((drill - 0.63) / 0.28)) : 0.44, shiver = drive && !calm.matches && drill > 0.43 && drill < 0.63 ? 8e-3 * Math.sin(clock * 79) : 0;
    carriage.position.set(dx2 + shiver, 0.48 + stroke, dz), bit.rotation.y = clock * 9.1;
    let h = state?.haul ?? CampMineHaul185.fresh(), pr2 = CampMineHaul185.progress(h);
    car.position.set(sx2 + (ex2 - sx2) * pr2, 0, cz);
    passState.value.set(p>=1?1:0,p>=2?1:0,car.position.x,g.expedition?.forge?2:g.expedition?.started && !g.port160?.open?1:0);
    if(!calm.matches) passClock.value+=dt;
    for (let wheel of wheels) wheel.rotation.z=-pr2*(ex2-sx2)/.112;
    let tip = h.at === "dock" ? Math.sin(Math.min(1, h.seconds / 1.05) * Math.PI * 0.55) : h.at === "back" ? Math.max(0, 1 - h.seconds / 0.55) : 0;
    // Rotate around the two journals at the lower back edge of the
    // skip. Its centre rises without the near side clipping the axle.
    hopper.rotation.x=-tip*.985;
    const c=Math.cos(hopper.rotation.x),swing=Math.sin(hopper.rotation.x);
    hopper.position.y=.442*(1-c)-.202*swing;
    hopper.position.z=-.202*(1-c)-.442*swing;
    if(!calm.matches && h.at==="out") hopper.position.y+=.0045*Math.sin(car.position.x*14.96);

    // A six-unit load occupies three cells. Mixes with an odd number
    // of each ore get a fourth, narrower cell. Align the dump particles
    // with the stock in the receiving bay, including the first 3 iron.
    const cells=Math.ceil(h.coal/2)+Math.ceil(h.metal/2)+Math.ceil(h.iron/2);
    let at=0;
    for(const key of ["coal","metal","iron"]) {
      let i=0;
      for(const mesh of loads[key]) {
        mesh.visible=2*i<h[key] && (h.at!=="dock" || h.seconds<.451+i*.053);
        if(2*i<h[key]) {
          const index=at++;
          mesh.position.set(.739*((index+.5)/cells-.5),.461,0);
          mesh.scale.set(1.751/cells,2*i===h[key]-1?.877:1.034,1.373);
        }
        i++;
      }
      const amount=h.store[key];
      piles[key].visible=amount>0;
      if(amount) piles[key].scale.y=.352+Math.min(.768,amount*.039);
    }
    let night = stage.night190 ?? 0;
    yard.update(state, night, dt), crew193.update(state, dt), mineLamps.update(state, night);
    for (let f of crewGlow190) f(night);
    const strike=g.mineSwing;
    if(strike && !strike.hit) {
      const hit=traceOre(strike.x-(strike.level?0:.053));
      strike.hit={...hit,level:strike.level,iron:strike.iron,coal:strike.coal,metal:strike.metal};
    }
    fx2.tick(state, dt, drill, drive);
    if(!casting && g.expedition?.started && (!g.expedition.anchored || !g.port160.open)) {
      casting=makeFoundry(stage,root,{Group:rt,Batch:CampTimberBatch,rod,site:oreShop,heatPhase,duration:castingTime});
      tiles.track(casting.main,1.22);
    }
    casting?.paint(g.expedition,calm.matches,g.time);
    if(!forge && g.expedition?.forge) {
      forge=makeFoundry(stage,root,{Group:rt,Batch:CampTimberBatch,rod,site:hotShop,heatPhase,permanent:true});
      tiles.track(forge.main,1.22);
    }
    forge?.paint(g.expedition,calm.matches,g.time);
  }
  return update({}), {root,update,car,hopper,bit,carriage,lamp,traceOre,fx:fx2,yard,get forge(){return forge;},mineLamps,crew193,get pick(){return pick;},get motor(){return motor;},gate,calm,tiles,passReady,get casting(){return casting;}};
}
return campMineArt184;
}
