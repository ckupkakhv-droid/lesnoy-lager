// @camp-part
var llCorridorGround200 = `uniform sampler2D corridorMap200;
float llCordonGrain200(vec2 q){
 vec3 h=fract(vec3(q.xyx)*.1031);h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
}
vec3 llCordonGround200(vec2 p,vec3 soil,float haul,float detail,float mask){
 if(mask<.01 || p.x< -61.||p.x>4.||p.y< -49.||p.y> -6.)return soil;
 vec4 m=texture2D(corridorMap200,(p-vec2(-61.,-49.))/vec2(65.,43.));
 if(m.a<.004&&m.g<.008)return soil;
 float soilMask=m.a*mask;
 float bank=smoothstep(.10,.56,m.b)*(1.-m.g);
 vec3 moss=mix(vec3(.143,.202,.101),vec3(.278,.345,.139),m.r);
 vec3 bare=mix(vec3(.208,.152,.077),vec3(.395,.300,.144),m.r);
 float clear=smoothstep(.40,.84,m.r+.15*(detail-.5));
 vec3 skirts=mix(moss,bare,clear);
 skirts=mix(skirts,vec3(.124,.182,.110),bank*.67);
 vec2 chipUV=p*14.;
 vec2 fracChip=fract(chipUV)-.5;float shape=1.-smoothstep(.040,.175,dot(fracChip,fracChip));
 float grain=llCordonGrain200(floor(chipUV));
 float fine=1.-smoothstep(.35,1.10,length(fwidth(chipUV)));
 skirts*=1.+(grain-.50)*shape*fine*.24;
 vec3 col=mix(soil,skirts,soilMask*.66);
 vec3 gravel=mix(vec3(.330,.246,.145),vec3(.508,.412,.266),m.r);
 gravel*=.90+.18*detail;
 gravel*=1.-m.b*m.g*.23;
 float chips=shape*fine*smoothstep(.59,.89,grain);
 gravel=mix(gravel,vec3(.55,.48,.34),chips*(.45-.23*m.b));
 gravel*=1.-.18*shape*fine*(1.-smoothstep(.10,.38,grain));
 return mix(col,gravel,m.g*haul);
}
`, campCordonTexture200 = null;
function campCordonMap200() {
  if (campCordonTexture200) return campCordonTexture200;
  const texture = countryData
    ? new Nu(new Uint8Array(countryData, 0, 196608), 256, 192, vi, gn)
    : new Nu(new Uint8Array([128, 0, 0, 0]), 1, 1, vi, gn);
  return texture.name = "Cordon route · material field 200", texture.magFilter = bi, texture.minFilter = un, texture.generateMipmaps = !0, texture.needsUpdate = !0, campCordonTexture200 = texture;
}
var CAMP_START_FLOOR_238 = (() => {
  let heights = new Float32Array(2805), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (a, b, x) => {
    let h = clamp((x - a) / (b - a));
    return h * h * (3 - 2 * h);
  }, inside = (x, z) => x > -14 && x < 13 && z > -14 && z < 11, edge = (x, z) => Math.min(x - -14, 13 - x, z - -14, 11 - z), distance = (x, z, points) => {
    let best = 1e4;
    for (let [a, b, c, e] of points) {
      let dx2 = c - a, dz = e - b, u = clamp(((x - a) * dx2 + (z - b) * dz) / Math.max(1e-3, dx2 * dx2 + dz * dz));
      best = Math.min(best, Math.hypot(x - a - u * dx2, z - b - u * dz));
    }
    return best;
  }, protect = [
    [0, 0, 2],
    [-4.6, -4.4, 2.75],
    [-1.2, -4, 1.43],
    [5.2, 3.2, 2.23],
    [8.2, -5.4, 1.7],
    [-4.8, 2.6, 1.62],
    [1.8, -4.2, 1.26],
    [-6.6, 6.2, 2.38],
    [2.4, 6.8, 2.2],
    [-4.2, 6.5, 1.9],
    [-7.5, -3.1, 1.17],
    [-1.85, -2.65, 0.76],
    [4.6, -4.2, 1.4],
    [11.4, -6.65, 1.72],
    [7, 1.2, 1.12]
  ], approach = [...gt.paths, [9.3, -5.8, 14, -8], [5, 3.8, 7, 1.2], [0, 0, -4.2, 6.5]], room = (x, z) => Math.min(...protect.map(([a, b, r]) => Math.hypot(x - a, z - b) - r)), track = (x, z) => distance(x, z, approach), lump = (x, z, a, b, rx2, rz) => Math.exp(-(((x - a) / rx2) ** 2 + ((z - b) / rz) ** 2));
  function value(x, z) {
    let safety = smooth(0, 0.95, room(x, z)) * smooth(0.82, 1.88, track(x, z)) * smooth(0, 1.65, edge(x, z));
    if (safety === 0) return 0;
    let rise = 0.66 * lump(x, z, -9.7, -4.8, 3.1, 3.7) + 0.52 * lump(x, z, -5.4, -9.3, 3.1, 2.25) + 0.53 * lump(x, z, 5.35, -9.4, 3.05, 2.8) + 0.43 * lump(x, z, -9.4, 3.2, 2.36, 3.25) + 0.34 * lump(x, z, 6.32, 6.8, 2.5, 2.2), hollow = 0.27 * lump(x, z, -8.2, -0.6, 1.58, 2.7) + 0.23 * lump(x, z, 3.5, -4.7, 2.58, 2) + 0.2 * lump(x, z, 2.5, -9.4, 1.7, 3.7), bedding = 0;
    for (let pine of ws) {
      let dx2 = x - pine.x, dz = z - pine.z;
      if (dx2 * dx2 + dz * dz < 1.19) {
        let skew = Math.hypot(dx2 + 0.1 * dz, dz * 1.1);
        bedding = Math.max(bedding, 0.13 * (1 - smooth(0.16, 1.02, skew)));
      }
    }
    return safety * clamp(rise - hollow + 0.044 * Math.sin(x * 0.79 + z * 1.14) + 0.035 * Math.cos(z * 1.67 - x * 0.53) + bedding, -0.22, 0.8);
  }
  for (let j = 0; j <= 50; j++) for (let i = 0; i <= 54; i++) heights[j * 55 + i] = value(-14 + i * 0.5, -14 + j * 0.5);
  function offsetAt(x, z) {
    if (!inside(x, z)) return 0;
    let u = (x - -14) / 0.5, v = (z - -14) / 0.5, i = u | 0, j = v | 0, k = j * 55 + i, f = u - i, g = v - j, a = heights[k], b = heights[k + 1], c = heights[k + 55], e = heights[k + 55 + 1];
    return f >= g ? a + (b - a) * f + (e - b) * g : a + (e - c) * f + (c - a) * g;
  }
  return { x0: -14, z0: -14, x1: 13, z1: 11, nx: 54, nz: 50, d: 0.5, inside, offsetAt, heightAt: offsetAt, track, room, edge, smooth, clamp };
})(), CAMP_SPRUCE_BASE_IDS215 = /* @__PURE__ */ new Set(["s3", "s4", "s5", "s10", "s11", "s12"]), CAMP_SPRUCE_BASES215 = wA.filter((t) => CAMP_SPRUCE_BASE_IDS215.has(t.id)), campBaseS215 = (a, b, x) => {
  let q = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return q * q * (3 - 2 * q);
};
function campSpruceBase215(x, z) {
  let rise = 0, humus = 0, contact = 0;
  if (x < -26.2 || x > -17.7 || z < -11.3 || z > -2.1) return [0, 0, 0];
  for (let i = 0; i < CAMP_SPRUCE_BASES215.length; i++) {
    let t = CAMP_SPRUCE_BASES215[i], dx2 = x - t.x, dz = z - t.z, ang = i * 0.92 + 0.34, co2 = Math.cos(ang), si2 = Math.sin(ang), u = dx2 * co2 + dz * si2, v = dz * co2 - dx2 * si2, q = Math.hypot(u, v * 1.22), a = Math.atan2(v, u), edge = 1.16 + 0.11 * Math.sin(a * 3 + i) + 0.07 * Math.cos(a * 5 - i), mound = 1 - campBaseS215(0.035, edge, q), side = 1 - campBaseS215(0.1, 0.68, Math.hypot(u - 0.37, (v + 0.15) * 1.65)), toe = (1 - campBaseS215(0.38, 1.39, q)) * (0.76 + 0.24 * Math.sin(x * 4.4 + z * 3.7));
    rise = Math.max(rise, 0.156 * mound + 0.033 * side - 0.013 * toe * (1 - mound)), humus = Math.max(humus, (1 - campBaseS215(0.23, edge * 1.1, q)) * 0.88), contact = Math.max(contact, 1 - campBaseS215(0.07, 0.67, q));
  }
  let clear = campBaseS215(2, 2.75, -z) * campBaseS215(-17.6, -18.08, x) * campBaseS215(-11.5, -11.1, z);
  return [Math.max(0, rise) * clear, humus * clear, contact * clear];
}
var campRootBarkCache216;
function campRootBark216() {
  if (campRootBarkCache216) return campRootBarkCache216;
  let mat = campRootBarkCache216 = new _s({ vertexColors: !0, side: oi });
  return mat.onBeforeCompile = (s) => {
    s.uniforms.rootGrain216 = { value: campForestTileFetch189() }, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute vec4 rootForm216;varying vec4 vRoot216;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vRoot216=rootForm216;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
uniform sampler2D rootGrain216;varying vec4 vRoot216;`).replace("#include <color_fragment>", `#include <color_fragment>
    if(vRoot216.w>.50){
      vec2 q=vec2(vRoot216.x*1.72,vRoot216.y*3.65+vRoot216.z);
      vec4 bark=texture2D(rootGrain216,q);
      float groove=smoothstep(.56,.83,bark.r)*.55+smoothstep(.56,.83,bark.g)*.45;
      float flecks=smoothstep(.41,.72,bark.b);
      diffuseColor.rgb*=.73+.44*groove+.24*flecks;
      float moss=smoothstep(.45,.73,bark.a*.67+bark.r*.33)*smoothstep(.14,.86,vRoot216.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.132,.157,.062)*(.82+flecks*.35),moss*.56);
    }`);
  }, mat.customProgramCacheKey = () => "shared-spruce-root-grain-216", mat;
}
function campSpruceRoots215(stage, g) {
  let root = new rt();
  root.name = "eastern-spruce-footing215";
  let b = new CampTimberBatch(), wood = ["#534336", "#604b3c", "#564638", "#675341"], ids = /* @__PURE__ */ new Set(), ends = [], forks = [], rootVertices = [], forms = [], p = (x, z, y) => [x, campTerrainOffset187(g, x, z) + y, z];
  function rootStrip(center, a, L, w, H, curve, phase, key, primary, burial) {
    let dx2 = Math.cos(a), dz = Math.sin(a), points = [], coords = [], normals = [], rings = primary ? 9 : 6;
    for (let j = 0; j <= rings; j++) {
      let t = j / rings, bend = curve * t * t + 0.037 * Math.sin(t * 5.5 + phase) * Math.sin(t * 2.2), bendD = 2 * curve * t + 0.037 * (5.5 * Math.cos(t * 5.5 + phase) * Math.sin(t * 2.2) + 2.2 * Math.sin(t * 5.5 + phase) * Math.cos(t * 2.2)), [x, z] = [center[0] + dx2 * L * t - dz * bend, center[1] + dz * L * t + dx2 * bend], lateral = new T(-dz * L - dx2 * bendD, 0, dx2 * L - dz * bendD).normalize(), width = w * (0.24 + 0.76 * (1 - t) ** 1.13) * (0.9 + 0.14 * Math.sin(8 * t + phase)), swell = H * (1 - t) ** 1.95 + 0.022 * Math.sin(t * 10 + phase) * Math.sin(Math.PI * t), depth = 0.042 * campBaseS215(burial - 0.13, 1, t) + 0.068 * campBaseS215(0.8, 1, t);
      points.push([-1, -0.63, -0.23, 0.22, 0.62, 1].map((k) => p(x + lateral.x * width * k, z + lateral.z * width * k, (1 - k * k) ** 1.18 * (swell + 0.01) - 0.023 * Math.abs(k) ** 3 - depth))), coords.push([-1, -0.63, -0.23, 0.22, 0.62, 1].map((k) => [t, k * 0.5 + 0.5, (phase + key * 0.17) % 1, 1]));
    }
    for (let j = 0; j <= rings; j++) {
      let v = [];
      for (let k = 0; k < 6; k++) {
        let A = points[Math.max(0, j - 1)][k], B3 = points[Math.min(rings, j + 1)][k], C = points[j][Math.max(0, k - 1)], D = points[j][Math.min(5, k + 1)], n = new T(...B3).sub(new T(...A)).cross(new T(...D).sub(new T(...C)));
        n.y < 0 && n.negate(), v.push(n.normalize());
      }
      normals.push(v);
    }
    for (let j = 1; j <= rings; j++) for (let k = 0; k < 5; k++) {
      let A = points[j - 1], C = points[j], offset = b.ps.length / 3;
      b.quad(A[k], A[k + 1], C[k + 1], C[k], wood[key % wood.length], 0.9 + 0.12 * Math.sin(j / rings * 2.9 + phase)), [[j - 1, k], [j - 1, k + 1], [j, k + 1], [j - 1, k], [j, k + 1], [j, k]].forEach(([u, v], n) => {
        rootVertices.push([offset + n, normals[u][v]]), forms.push([offset + n, coords[u][v]]);
      });
    }
    return { end: points.at(-1)[3], side: points[Math.floor(rings * 0.35)][curve > 0 ? 4 : 1] };
  }
  for (let seed of CAMP_SPRUCE_BASES215) {
    if (!g.trees.some((t) => t.id === seed.id)) continue;
    let { x, z } = seed, r = campFloorSeed175("east-spruce-root:" + seed.id), spin = r() * 6.283;
    ids.add(seed.id);
    for (let i = 0; i < 5; i++) {
      let a = spin + i * 1.256 + (r() - 0.5) * 0.44, L = 0.36 + r() * 0.44, w = 0.053 + r() * 0.035, H = 0.11 + r() * 0.047, bend = (r() < 0.5 ? -1 : 1) * (0.07 + r() * 0.13), dx2 = Math.cos(a), dz = Math.sin(a), phase = r() * 6.283, q = rootStrip([x + dx2 * 6e-3, z + dz * 6e-3], a, L, w, H, bend, phase, i, !0, 0.51 + r() * 0.23), E = q.end;
      if (ends.push([seed.id, ...E, E[1] - campTerrainOffset187(g, E[0], E[2])]), i === 1 || i === 3) {
        let C = q.side, spin2 = a + (bend > 0 ? 0.63 : -0.66), F = rootStrip([C[0], C[2]], spin2, 0.19 + r() * 0.19, w * 0.48, H * 0.3, bend * 0.28, phase + 1, i + 1, !1, 0.58).end;
        forks.push([seed.id, ...F, F[1] - campTerrainOffset187(g, F[0], F[2])]);
      }
    }
    for (let j = 0; j < 22; j++) {
      let a = r() * 6.283, rad = 0.24 + r() * 0.94, ax2 = x + Math.cos(a) * rad, az = z + Math.sin(a) * rad, [h, humus] = campSpruceBase215(ax2, az);
      if (!(humus < 0.14))
        if (j % 7 === 1) {
          let S = 0.055 + r() * 0.06, center = p(ax2 + 0.018, az - 0.013, S * 0.32);
          for (let k = 0; k < 6; k++) {
            let v = a + k * 1.047, u = v + 1.047;
            b.face(p(ax2 + Math.cos(v) * S, az + Math.sin(v) * S * 0.72, -0.017), center, p(ax2 + Math.cos(u) * S, az + Math.sin(u) * S * 0.72, -0.017), ["#777467", "#838578", "#807969"][k % 3]);
          }
        } else
          for (let k = 0; k < 3; k++) {
            let v = a + k * 0.39, l = 0.027 + r() * 0.045, dx2 = Math.cos(v) * l, dz = Math.sin(v) * l, RX = ax2 + (r() - 0.5) * 0.06, RZ = az + (r() - 0.5) * 0.052, E = p(RX + dx2, RZ + dz, 0.01), A = p(RX - dx2, RZ - dz, 4e-3);
            b.face(A, p(RX - dz * 0.09, RZ + dx2 * 0.09, 0.018), E, ["#947858", "#866b45", "#a48e5c"][k]);
          }
    }
  }
  if (b.ps.length) {
    let mesh = b.mesh("spruce-root-batch215"), attr = mesh.geometry.attributes.normal;
    for (let [i, n] of rootVertices) attr.setXYZ(i, n.x, n.y, n.z);
    let form = new Float32Array(b.ps.length / 3 * 4);
    for (let [i, v] of forms) form.set(v, i * 4);
    mesh.geometry.setAttribute("rootForm216", new ce(form, 4)), mesh.castShadow = !1, mesh.material.dispose(), mesh.material = campRootBark216(), root.add(mesh);
  }
  return root.userData.footings215 = { ids: [...ids], ends, forks }, root.visible = g.isBuilt("gate_spruce"), stage.scene.add(root), root;
}
var CAMP_SPRUCE_RECT201 = Object.freeze({ x0: -41, x1: -17.5, z0: -11.5, z1: -1.5, step: 0.5 }), campSpruceIn201 = (x, z) => x >= -41 && x <= -17.5 && z >= -11.5 && z <= -1.5, campSpruceMap201 = null;
function campSpruceBuild201() {
  let { x0: x02, x1: x12, z0: z02, z1: z12, step } = CAMP_SPRUCE_RECT201, nx2 = (x12 - x02) / step, nz = (z12 - z02) / step, width = nx2 + 1, field = new Float32Array(width * (nz + 1)), rim = (t) => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t)), lines = campRailFenceSamples171(7).filter((t) => t.x1 >= x02 - 4 && t.x0 <= x12 + 4 && t.z1 >= z02 - 4 && t.z0 <= z12 + 4), paths = [...gt.paths, [x02, 0, x12, 0], [-30.05, -10.7, -28, -11.35]], ledges = [
    [-26.08, -5.91, 2.43, 2.2, 0.51, 0.23],
    [-31.65, -7.71, 2.63, 1.75, 0.59, -0.49],
    [-36.88, -7.26, 2.3, 1.91, 0.51, 0.47],
    [-35.13, -2.97, 2.46, 1.23, 0.42, 0.18]
  ], pads = TA.map((a) => [a.x, a.z, a.r + 1.65]);
  pads.push([-30, -10, 1.14], [-35, -10.85, 1.08]);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx2; i++) {
    let x = x02 + i * step, z = z02 + j * step, rootLift215 = campSpruceBase215(x, z)[0];
    field[j * width + i] = rootLift215;
    let mask = rim(Math.min(x - x02, -20.5 - x, z - z02, z12 - z) / 1.26);
    if (!mask) continue;
    let safe = 1 / 0;
    for (let [a, b, c, d] of paths) {
      let dx2 = c - a, dz = d - b, t = Math.min(1, Math.max(0, ((x - a) * dx2 + (z - b) * dz) / (dx2 * dx2 + dz * dz || 1)));
      safe = Math.min(safe, Math.hypot(x - a - dx2 * t, z - b - dz * t) - 1.42);
    }
    for (let [a, b, r] of pads) safe = Math.min(safe, Math.hypot(x - a, z - b) - r);
    for (let line of lines)
      x < line.x0 - 3.8 || x > line.x1 + 3.8 || z < line.z0 - 3.8 || z > line.z1 + 3.8 || (safe = Math.min(safe, campFenceDistance171(x, z, [line]).m - 2.05));
    if (mask *= rim(safe / 1.16), !mask) continue;
    let y = 0;
    for (let [a, b, rx2, rz, h, turn] of ledges) {
      let dx2 = x - a, dz = z - b, c = Math.cos(turn), s = Math.sin(turn), u = (dx2 * c - dz * s) / rx2, v = (dx2 * s + dz * c) / rz, k = Math.max(0, 1 - u * u - v * v);
      y += h * k * k * (0.93 + 0.07 * Math.sin(x * 2 + z * 1.2));
    }
    field[j * width + i] = Math.min(0.58, y * mask * 1.57) + rootLift215;
  }
  return { nx: nx2, nz, width, field };
}
function campSpruceY201(x, z) {
  if (!campSpruceIn201(x, z)) return 0;
  let { x0: x02, z0: z02, step } = CAMP_SPRUCE_RECT201, m = campSpruceMap201 ??= campSpruceBuild201(), u = (x - x02) / step, v = (z - z02) / step, i = Math.min(m.nx - 1, Math.floor(u)), j = Math.min(m.nz - 1, Math.floor(v)), f = u - i, q = v - j, k = j * m.width + i, a = m.field[k], b = m.field[k + 1], c = m.field[k + m.width], d = m.field[k + m.width + 1];
  return f >= q ? a + (b - a) * f + (d - b) * q : a + (d - c) * f + (c - a) * q;
}
var CAMP_SPRUCE_FALL201 = { inside: campSpruceIn201, offsetAt: campSpruceY201 }, CAMP_BIRCH_RECT202 = Object.freeze({ x0: 16.5, x1: 27, z0: -14, z1: -2, step: 0.5 }), campBirchIn202 = (x, z) => x >= 16.5 && x <= 27 && z >= -14 && z <= -2, campBirchMap202 = null;
function campBirchGrid202() {
  let { x0: x02, x1: x12, z0: z02, z1: z12, step } = CAMP_BIRCH_RECT202, nx2 = (x12 - x02) / step, nz = (z12 - z02) / step, width = nx2 + 1, field = new Float32Array(width * (nz + 1)), ease = (t) => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t)), curves = [
    [19.32, -11.8, 2.3, 1.56, 0.38, -0.37],
    [22.36, -12.08, 2.39, 1.61, 0.44, 0.23],
    [25.12, -10.98, 1.69, 1.19, 0.25, -0.3],
    [19, -4.65, 1.8, 1.55, 0.3, 0.31],
    [23.67, -4.48, 2.48, 1.51, 0.38, -0.3]
  ];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx2; i++) {
    let x = x02 + i * step, z = z02 + j * step, edge = ease(Math.min(x - x02, x12 - x, z - z02, z12 - z) / 1.2), safe = Math.abs(z + 8) - 1.56;
    for (let a of CA) safe = Math.min(safe, Math.hypot(x - a.x, z - a.z) - 1.13);
    let mask = edge * ease(safe / 1.18);
    if (!mask) continue;
    let h = 0;
    for (let [a, b, rx2, rz, y, angle] of curves) {
      let dx2 = x - a, dz = z - b, c = Math.cos(angle), s = Math.sin(angle), u = (dx2 * c - dz * s) / rx2, v = (dx2 * s + dz * c) / rz, q = Math.max(0, 1 - u * u - v * v);
      h += y * q * q;
    }
    let texture = 0.92 + 0.08 * Math.sin(x * 1.32 + z * 1.55);
    field[j * width + i] = Math.min(0.49, mask * h * texture + campBirchBump206(x, z));
  }
  return { nx: nx2, nz, width, field };
}
function campBirchY202(x, z) {
  if (!campBirchIn202(x, z)) return 0;
  let { x0: x02, z0: z02, step } = CAMP_BIRCH_RECT202, m = campBirchMap202 ??= campBirchGrid202(), u = (x - x02) / step, v = (z - z02) / step, i = Math.min(m.nx - 1, Math.floor(u)), j = Math.min(m.nz - 1, Math.floor(v)), f = u - i, q = v - j, k = j * m.width + i, a = m.field[k], b = m.field[k + 1], c = m.field[k + m.width], d = m.field[k + m.width + 1];
  return f >= q ? a + (b - a) * f + (d - b) * q : a + (d - c) * f + (c - a) * q;
}
var CAMP_BIRCH_FALL202 = { inside: campBirchIn202, offsetAt: campBirchY202 };
function campWoodlandY202(x, z) {
  return x > 16 ? campBirchY202(x, z) : campSpruceY201(x, z);
}
function campStarterGroundGeo238() {
  let field = CAMP_START_FLOOR_238, xs2 = [-89], zs2 = [-89], spruce = CAMP_SPRUCE_RECT201;
  for (let x = spruce.x0; x <= spruce.x1; x += spruce.step) xs2.push(x);
  for (let i = 0; i <= field.nx; i++) xs2.push(field.x0 + i * field.d);
  for (let j = 0; j <= field.nz; j++) zs2.push(field.z0 + j * field.d);
  let birch = CAMP_BIRCH_RECT202;
  for (let x = birch.x0; x <= birch.x1; x += birch.step) xs2.push(x);
  xs2.push(61), zs2.push(61);
  let pos = [], soil = [], indices = [], row = xs2.length;
  for (let j = 0; j < zs2.length; j++) for (let i = 0; i < xs2.length; i++) {
    let x = xs2[i], z = zs2[j], h = field.offsetAt(x, z) + campWoodlandY202(x, z);
    if (pos.push(x, h, z), !field.inside(x, z)) {
      let [, h3, c] = campSpruceBase215(x, z);
      soil.push(h3, c, 0, 0);
      continue;
    }
    let nearest = 1e4;
    for (let t of ws) nearest = Math.min(nearest, Math.hypot(t.x - x, t.z - z));
    let rim = field.smooth(0, 2, field.edge(x, z)), path = field.smooth(0.6, 1.4, field.track(x, z)), canopy = (1 - field.smooth(1.05, 3.55, nearest)) * path, beds = (0.33 + 0.67 * canopy) * rim, damp = field.clamp(0.52 - h * 0.89 + 0.23 * Math.sin(x * 0.48 + z * 0.61));
    soil.push(beds, damp, canopy, rim);
  }
  for (let j = 0; j < zs2.length - 1; j++) for (let i = 0; i < row - 1; i++) {
    let a = j * row + i, b = a + 1, c = a + row, e = c + 1;
    indices.push(a, c, e, a, e, b);
  }
  let g = new ke();
  return g.setIndex(indices), g.setAttribute("position", new ce(pos, 3)), g.setAttribute("campSoil238", new ce(soil, 4)), g.computeVertexNormals(), g.computeBoundingSphere(), { geometry: g, columns: row };
}
var campStarterSoilShader238 = `
vec3 llStarterGround238(vec3 baseCol,vec2 p,float n,float n2,float stroke,vec2 ink){
 if(vSoil238.w<.014)return baseCol;
 vec4 speck=texture2D(forestTile238,p*.60+vec2((n-.5)*.09,(n2-.5)*.07));
 float turf=smoothstep(.26,.78,.38*n+.38*n2+.24*speck.a);
 float drip=smoothstep(.38,.80,vSoil238.y*.56+n2*.44);
 float light=smoothstep(.56,.78,.48*n+.34*n2+.18*stroke+
                .10*sin(p.x*.94+p.y*.59)*sin(p.x*.66-p.y*.31));
 vec3 dry=mix(vec3(.164,.113,.059),vec3(.290,.215,.110),speck.r);
 vec3 wet=mix(vec3(.094,.070,.051),vec3(.175,.140,.082),speck.r);
 vec3 litter=mix(dry,wet,drip*.82);
 vec3 moss=mix(vec3(.101,.157,.066),vec3(.279,.334,.135),turf);
 vec3 ground=mix(litter,moss,smoothstep(.26,.65,turf+.23*drip-(vSoil238.z*.27)));
 float floorFold218=smoothstep(.27,.75,.70*n+.30*stroke);
 float fleece218=smoothstep(.35,.70,.46*speck.a+.34*turf+.20*floorFold218);
 float bed218=(1.-smoothstep(.19,.62,turf))*smoothstep(.29,.77,.55*n2+.45*floorFold218);
 ground=mix(ground,vec3(.307,.205,.101),bed218*.52);
 ground=mix(ground,vec3(.229,.281,.107),fleece218*(.24+.17*drip));
 ground=mix(ground,vec3(.465,.293,.123),speck.g*(.43+.32*light+.18*bed218));
 ground=mix(ground,vec3(.327,.301,.234),speck.b*(.28+.18*bed218));
 ground*=.93+.13*floorFold218;
 ground*=.88+speck.r*.14+light*.24+ink.r*.43;
 ground=mix(ground,ground*vec3(1.16,1.11,.97),light*.5);
 return mix(baseCol,ground,.88*vSoil238.x);
}
`;
function campPineRootPlans241() {
  let f = CAMP_START_FLOOR_238;
  return ws.map((tree, i) => {
    let key = (k) => {
      let n = Math.sin((i + 1) * 41.473 + k * 73.17) * 15731.743;
      return n - Math.floor(n);
    }, baseScale = 1 + i * 7 % 5 * 0.04, fingers = [];
    for (let j = 0; j < 5; j++) {
      let az = i * 1.3 + j * 2.399 + (key(j + 5) - 0.5) * 0.63, len = (j === 0 ? 0.67 : 0.39) + key(13 + j) * 0.23, width = (0.109 + 0.048 * key(22 + j)) * baseScale, droop = 0.104 + 0.056 * key(30 + j), startR = 0.127 * baseScale, bend = (key(48 + j) - 0.5) * 0.28, dx2 = Math.cos(az), dz = Math.sin(az), at = (t) => [tree.x + dx2 * (startR + len * t) - dz * bend * t * t, tree.z + dz * (startR + len * t) + dx2 * bend * t * t], stop = 1;
      for (let k = 2; k <= 10; k++) {
        let t = k * 0.1, [x, z] = at(t);
        if (f.track(x, z) < 0.77 || f.room(x, z) < -0.04) {
          stop = Math.max(0.15, t - 0.13);
          break;
        }
      }
      if (fingers.push({ at, stop, width, droop, segmentCount: 6, thin: !1 }), j < 2 && stop > 0.7) {
        let [ax2, az0] = at(0.42), b = az + (key(j + 53) < 0.5 ? 1 : -1) * (0.4 + key(j + 54) * 0.35), br2 = 0.3 + 0.16 * key(65 + j), ux2 = Math.cos(b), uz = Math.sin(b), fork = (t) => [ax2 + ux2 * br2 * t, az0 + uz * br2 * t], [x, z] = fork(1);
        f.track(x, z) > 0.82 && f.room(x, z) > 0 && fingers.push({ at: fork, stop: 1, width: width * 0.49, droop: 0.066, segmentCount: 4, thin: !0 });
      }
    }
    return { tree, fingers, baseScale };
  });
}
function campPineRoots241(batch) {
  let f = CAMP_START_FLOOR_238, plans = campPineRootPlans241(), samples = [], sides = [-1, -0.57, 0, 0.59, 1], profile = [-0.025, 0.54, 1, 0.51, -0.023], shade = ["#51402e", "#775941", "#896347", "#604833"];
  for (let { tree, fingers } of plans) for (let r of fingers) {
    let rings = [];
    for (let k = 0; k <= r.segmentCount; k++) {
      let t = k / r.segmentCount, u = t * r.stop, [x, z] = r.at(u), [aa2, bb2] = r.at(u + 4e-3), l = Math.max(1e-5, Math.hypot(aa2 - x, bb2 - z)), dx2 = -(bb2 - z) / l, dz = (aa2 - x) / l, w = r.width * (0.088 + 0.912 * (1 - t) ** 1.25), h = r.droop * (1 - t) ** 1.83 + 8e-3 * Math.sin(t * 9) - 0.027 * t * t;
      rings.push(sides.map((n, j) => {
        let px2 = x + dx2 * n * w, pz = z + dz * n * w, up2 = j === 0 || j === 4 ? profile[j] : h * profile[j];
        return [px2, f.offsetAt(px2, pz) + up2, pz];
      })), (k === 0 || k === r.segmentCount) && samples.push({ id: tree.id, first: k === 0, thin: r.thin, x, z, height: h });
    }
    for (let k = 0; k < rings.length - 1; k++) for (let s = 0; s < 4; s++) {
      let a = rings[k], b = rings[k + 1];
      batch.quad(a[s], a[s + 1], b[s + 1], b[s], shade[s], (k > 2 ? 0.84 : 1) * (r.thin ? 0.9 : 1));
    }
  }
  return samples;
}
var campRootContactCache241 = null;
function campRootContact241() {
  if (campRootContactCache241) return campRootContactCache241;
  let dim = 256, pixels = new Uint8Array(dim * dim * 4), scale = dim / 28, plans = campPineRootPlans241(), f = CAMP_START_FLOOR_238, sat = (v) => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => {
    let v = sat((x - a) / (b - a));
    return v * v * (3 - 2 * v);
  };
  for (let { tree, fingers, baseScale } of plans) {
    let x02 = Math.max(0, Math.floor((tree.x + 14 - 1.47) * scale)), z02 = Math.max(0, Math.floor((tree.z + 14 - 1.47) * scale)), x12 = Math.min(dim - 1, Math.ceil((tree.x + 14 + 1.47) * scale)), z12 = Math.min(dim - 1, Math.ceil((tree.z + 14 + 1.47) * scale)), segments = fingers.flatMap((r) => Array.from({ length: 4 }, (_, i) => [...r.at(i * r.stop / 4), ...r.at((i + 1) * r.stop / 4), r.width * (1 - i * 0.22)]));
    for (let j = z02; j <= z12; j++) for (let i = x02; i <= x12; i++) {
      let x = (i + 0.5) / scale - 14, z = (j + 0.5) / scale - 14, px2 = x - tree.x, pz = z - tree.z, d = Math.hypot(px2, pz), a = Math.atan2(pz, px2), edge = 0.91 + 0.17 * Math.sin(a * 3 + tree.x) + 0.11 * Math.cos(a * 5 + tree.z), grain = 0.55 + 0.18 * Math.sin(x * 33 + z * 53) + 0.2 * Math.cos(x * 47 - z * 31), protectedPath = smooth(0.59, 0.95, f.track(x, z)), hum = (1 - smooth(0.13, edge, d)) * mix(0.63, 1, grain) * protectedPath, wash = (1 - smooth(0.145 * baseScale, 0.44 * baseScale, d)) * 0.8;
      for (let [ax2, az, bx2, bz, w] of segments) {
        let u = bx2 - ax2, v = bz - az, t = sat(((x - ax2) * u + (z - az) * v) / Math.max(1e-3, u * u + v * v)), gap = Math.hypot(x - ax2 - u * t, z - az - v * t);
        wash = Math.max(wash, (1 - smooth(w * 0.48, w + 0.12, gap)) * 0.53);
      }
      let k = (j * dim + i) * 4;
      pixels[k] = Math.max(pixels[k], Math.round(255 * protectedPath * wash)), pixels[k + 1] = Math.max(pixels[k + 1], Math.round(255 * hum)), pixels[k + 2] = Math.max(pixels[k + 2], Math.round(255 * hum * smooth(0.62, 0.99, grain)));
    }
  }
  let tex = campRootContactCache241 = new Nu(pixels, dim, dim, vi, gn);
  return tex.name = "Pines · ground contact (data)", tex.magFilter = 1006, tex.minFilter = 1008, tex.generateMipmaps = !0, tex.needsUpdate = !0, tex;
}
function campStarterUnderstory243(b) {
  let f = CAMP_START_FLOOR_238, record = [], tau = Math.PI * 2, gardens = [
    [-8.05, -4.08, 0.82],
    [-9.35, -5.88, 0.85],
    [-7.81, -6.38, 0.71],
    [-6.98, -9.57, 0.9],
    [-4.76, -9.73, 1.01],
    [-3.29, -10.13, 0.73],
    [-2.6, -6.52, 0.69],
    [-6.42, -2.67, 0.72],
    [-8.9, -0.17, 0.84],
    [-9.65, 2.54, 1.03],
    [-8.55, 2.32, 0.87],
    [-10.4, 4.88, 0.86],
    [3.54, -8.21, 0.76],
    [5, -8.67, 1.01],
    [6.12, -10.64, 0.72]
  ], fernPlots = [[-10.35, -4.26], [-8.8, -7.28], [-7, -10.13], [-3.78, -10.8], [-8.94, -0.24], [-10.3, 2.81], [-7.12, 1.9], [4.18, -9.09], [6.43, -7.88], [3.34, -5.89], [-2.97, -5.78], [3.22, 1]], seed = 926738, r = () => (seed = 1664525 * seed + 1013904223 >>> 0) / 4294967296, point = (x, z, y) => [x, f.offsetAt(x, z) + y, z], pale = ["#739b55", "#7e9e63", "#698b4b", "#9daa68"], shade = ["#4d713d", "#5e7d46", "#536d3e", "#657d4b"], stem = "#716247", moss = ["#626e3f", "#76834d", "#8e925c", "#999970"], mix = (a, b3, t) => a + (b3 - a) * t;
  function clear(x, z, spread = 0.25, tree = 0.48) {
    return f.inside(x, z) && f.room(x, z) > 0.16 + spread && f.track(x, z) > 0.91 + spread && ws.every((t) => Math.hypot(x - t.x, z - t.z) > tree) && fernPlots.every(([a, c]) => Math.hypot(x - a, z - c) > 0.33);
  }
  function twig(a, c, w) {
    let dx2 = c[0] - a[0], dz = c[2] - a[2], n = Math.hypot(dx2, dz) || 1, x = dz / n * w, z = -dx2 / n * w, V = [a[0] + x, a[1], a[2] + z], W = [a[0] - x, a[1], a[2] - z], J = [c[0] + x * 0.42, c[1], c[2] + z * 0.42], K = [c[0] - x * 0.42, c[1], c[2] - z * 0.42];
    b.quad(V, W, K, J, stem, 0.92), w >= 0.011 && b.quad(a, [a[0], a[1] + w, a[2]], c, [c[0], c[1] - w * 0.22, c[2]], stem, 1.06);
  }
  function leaf(a, a02, len, wide, lift, kind) {
    let dx2 = Math.cos(a02), dz = Math.sin(a02), tip = [a[0] + dx2 * len, a[1] + lift, a[2] + dz * len], v = (lenT, side, up2) => [a[0] + dx2 * len * lenT - dz * wide * side, a[1] + up2 + lift * lenT, a[2] + dz * len * lenT + dx2 * wide * side], p = v(0.43, 0.79, -wide * 0.08), q = v(0.49, -0.77, -wide * 0.14), crest = v(0.53, 0, wide * 0.28);
    b.face(a, p, crest, pale[kind], 0.93), b.face(p, tip, crest, pale[kind], 1.03), b.face(a, crest, q, shade[kind], 1.09), b.face(q, crest, tip, shade[kind], 1.15);
  }
  function berry(a, sz) {
    let [x, y, z] = a, p = [x, y + sz * 0.71, z], q = [x, y - sz * 0.47, z], N = 5;
    for (let i = 0; i < N; i++) {
      let t = i / N * tau, u = (i + 1) / N * tau, l = [x + Math.cos(t) * sz, y, z + Math.sin(t) * sz], h = [x + Math.cos(u) * sz, y, z + Math.sin(u) * sz];
      b.face(l, p, h, i < 2 ? "#687da0" : "#41536d"), b.face(l, h, q, "#303b54");
    }
  }
  function bilberry(x, z, scale, accent) {
    let floor = point(x, z, -0.025);
    for (let j = 0; j < 5; j++) {
      let ang = j * 2.399 + r() * 0.7, dx2 = Math.cos(ang), dz = Math.sin(ang), h = (0.16 + r() * 0.16) * scale, reach = (0.11 + r() * 0.13) * scale, mid = [x + dx2 * reach * 0.48, floor[1] + h * 0.53, z + dz * reach * 0.48], tip = [x + dx2 * reach, floor[1] + h, z + dz * reach];
      twig(floor, mid, 0.01 * scale), twig(mid, tip, 65e-4 * scale);
      for (let k = 0; k < 5; k++) {
        let t = (k + 2) / 7, pos = [x + dx2 * reach * t, floor[1] + h * t, z + dz * reach * t];
        leaf(pos, ang + (k % 2 === 0 ? -1 : 1) * (0.85 + r() * 0.5), (0.077 + r() * 0.036) * scale, 0.043 * scale, (-0.034 + r() * 0.067) * scale, (j + k + accent) % 4);
      }
      leaf(tip, ang - 0.17, 0.108 * scale, 0.045 * scale, 0.025 * scale, (j + accent) % 4), (j === 1 || j === 3 && accent === 2) && berry([tip[0] + dx2 * 0.033, tip[1] - 0.025, tip[2] + dz * 0.033], 0.024 * scale);
    }
  }
  function sapling(x, z, scale, variant) {
    let [cx2, y, cz] = point(x, z, -0.025), h = 0.6 * scale, ang = r() * tau, mid = [cx2 + 0.032, y + h * 0.48, cz], top = [cx2 + 0.085, y + h, cz + 0.025];
    twig([cx2, y, cz], mid, 0.015), twig(mid, top, 0.012);
    for (let j = 0; j < 6; j++) {
      let a = ang + j * 2.399, t = 0.35 + j * 0.102, w = (0.19 + (1 - t) * 0.2) * scale, dx2 = Math.cos(a), dz = Math.sin(a), root = [mix(cx2, top[0], t), y + h * t, cz + 0.015 * t], end = [root[0] + dx2 * w, root[1] + 0.11 * scale, root[2] + dz * w];
      twig(root, end, 9e-3);
      for (let k = 0; k < 5; k++) for (let s of [-1, 1]) {
        let f3 = (k + 1) / 6;
        leaf([mix(root[0], end[0], f3), mix(root[1], end[1], f3), mix(root[2], end[2], f3)], a + s * (0.63 + 0.19 * r()), (0.095 - f3 * 0.026) * scale, 0.038 * scale, 0.018 - scale * 0.013 * f3, (k + j + variant) % 4);
      }
      leaf(end, a, 0.103 * scale, 0.038 * scale, 0.026, variant);
    }
  }
  function mossBank(x, z, w, soft) {
    let a02 = r() * tau, inner = [], outer = [], mid = point(x, z, 0.065 * soft);
    for (let k = 0; k < 7; k++) {
      let a = a02 + k * tau / 7, dx2 = Math.cos(a), dz = Math.sin(a), rr2 = w * (0.68 + 0.36 * r());
      outer.push(point(x + dx2 * rr2, z + dz * rr2 * 0.72, -6e-3 + r() * 0.018)), inner.push(point(x + dx2 * rr2 * 0.5, z + dz * rr2 * 0.45, 0.041 * soft + 0.021 * r()));
    }
    for (let k = 0; k < 7; k++) {
      let q = (k + 1) % 7;
      b.quad(outer[k], outer[q], inner[q], inner[k], moss[k % 4], 0.93), b.face(inner[k], inner[q], mid, moss[(k + 1) % 4], 1.02);
    }
  }
  for (let [i, [cx2, cz, s]] of gardens.entries()) {
    let stage = i % 4;
    for (let j = 0; j < 3; j++) {
      let a = i * 0.97 + j * 2.399, z = cz + Math.sin(a) * (0.24 + j * 0.16), x = cx2 + Math.cos(a) * (0.22 + j * 0.17);
      clear(x, z, 0.28) && (bilberry(x, z, s * (0.81 + 0.3 * r()), stage), record.push({ x, z, kind: "bilberry", plot: i }));
    }
    i % 3 !== 0 && clear(cx2 + 0.28, cz + 0.12, 0.43, 0.64) && (sapling(cx2 + 0.28, cz + 0.12, s, stage), record.push({ x: cx2 + 0.28, z: cz + 0.12, kind: "sapling", plot: i }));
    for (let j = 0; j < 5; j++) {
      let a = i + 2.15 * j, rr2 = 0.11 + j * 0.12, x = cx2 + Math.cos(a) * rr2, z = cz + Math.sin(a) * rr2;
      if (!clear(x, z, 0.21, 0.37)) continue;
      let w = 0.12 + 0.17 * r();
      mossBank(x, z, w, 0.66 + 0.5 * r()), record.push({ x, z, kind: "moss", plot: i });
    }
  }
  return record;
}
var campShrubProfile213, campSpruceProfile213, campPineProfile213, campNeedleMat213;
function campPlant213(b, height, amount) {
  let g = new ke(), sway = new Float32Array(b.ps.length / 3);
  for (let i = 0; i < sway.length; i++) sway[i] = Math.pow(Math.max(0, Math.min(1, b.ps[3 * i + 1] / height)), 1.42) * amount;
  return g.setAttribute("position", new ce(b.ps, 3)), g.setAttribute("color", new ce(b.cs, 3)), g.setAttribute("aSway", new ce(sway, 1)), g.computeVertexNormals(), g.computeBoundingSphere(), g.boundingSphere.radius += 0.12, g;
}
function campShrub213() {
  if (campShrubProfile213) return campShrubProfile213;
  let b = new CampTimberBatch(), r = campFloorSeed175("hazel hedges 213"), leaf = ["#587848", "#6b9250", "#537747", "#739359", "#416a45"];
  for (let j = 0; j < 9; j++) {
    let a = j * 2.399963 + (r() - 0.5) * 0.38, dx2 = Math.cos(a), dz = Math.sin(a), R = (j < 2 ? 0.36 : 0.47) + r() * 0.2, H = 0.44 + r() * 0.4, branch = (t, s = 0, lift = 0) => [dx2 * R * t - dz * s * 0.15, H * t + lift, dz * R * t + dx2 * s * 0.15];
    campCookRod35(b, branch(-0.04), branch(0.89), 0.017, 4e-3, j % 2 ? "#766044" : "#564e35", 4);
    for (let k = 0; k < 7; k++) for (let side of [-1, 1]) {
      let t = 0.33 + k * 0.098 + (side > 0 ? 0.023 : 0), L = (0.135 + r() * 0.095) * (1 - 0.26 * t), w = L * (0.32 + r() * 0.11), l = a + side * (0.7 + 0.65 * r()), ux2 = Math.cos(l), uz = Math.sin(l), A = branch(t), at = (d, v, y) => [A[0] + ux2 * d - uz * v, A[1] + y, A[2] + uz * d + ux2 * v], p = at(L * 0.47, w, L * 0.1), q = at(L * 0.51, -w, L * 0.07), X = at(L, 0, (r() - 0.38) * L * 0.66), m = at(L * 0.5, 0, L * 0.25), c = leaf[(j + k + (side < 0 ? 1 : 0)) % leaf.length];
      k % 3 === 0 ? (b.face(A, p, m, c, 0.9), b.face(A, m, q, c, 1.02), b.face(p, X, m, c, 1.09), b.face(q, m, X, c, 0.94)) : (b.face(A, p, X, c, 0.94), b.face(A, X, q, c, 1.08));
    }
  }
  return campShrubProfile213 = campPlant213(b, 0.97, 0.86);
}
function campDecorConifer213(pine) {
  let prev = pine ? campPineProfile213 : campSpruceProfile213;
  if (prev) return prev;
  let b = new CampTimberBatch(), uv = [], r = campFloorSeed175(pine ? "wind-shaped shore pines213" : "drooping camp spruce213"), H = pine ? 4.08 : 4.53, P = pine ? ["#547b55", "#689366", "#789e72"] : ["#456953", "#547b59", "#679067"], bend = pine ? 0.16 : 0.052, middle = pine ? 1.92 : 1.88;
  campCookRod35(b, [0, -0.055, 0], [bend * 0.35, middle, -0.04], 0.134, 0.075, pine ? "#906241" : "#645743", 7), campCookRod35(b, [bend * 0.35, middle, -0.04], [bend, H, -0.092], 0.075, 8e-3, pine ? "#a2704b" : "#6d5b46", 6);
  for (let k = 0; k < b.ps.length / 3; k++) uv.push(0.045, 0.91);
  function fan(a, d, c, e, tone) {
    b.face(a, d, c, tone), b.face(a, c, e, tone, 1.06), uv.push(0.116, 4e-3, 0.997, 4e-3, 0.997, 0.997, 0.116, 4e-3, 0.997, 0.997, 0.116, 0.997);
  }
  let tiers = pine ? 6 : 9;
  for (let i = 0; i < tiers; i++) {
    let t = i / (tiers - 1), y = pine ? 1.89 + t * 1.93 : 0.7 + t * 3.56, radius = pine ? 1.27 * Math.sin(Math.PI * (0.29 + 0.65 * t)) + 0.12 : 1.4 * (1 - t * 0.89), n = pine ? 5 : i < 5 ? 7 : 5;
    for (let j = 0; j < n; j++) {
      let a = j * 6.283185 / n + i * 1.992 + (r() - 0.5) * 0.34, dx2 = Math.cos(a), dz = Math.sin(a), L = radius * (0.82 + 0.36 * r()), w = L * (0.26 + 0.095 * r()), py = y + (r() - 0.5) * 0.12, ox2 = bend * y / H, oz = -0.08 * y / H, sign = j % 2 ? -1 : 1;
      for (let roll of [sign * 0.32, 1.18 + sign * 0.19]) {
        let root = (s) => [ox2 - dz * s * w * Math.cos(roll), py + s * w * Math.sin(roll), oz + dx2 * s * w * Math.cos(roll)], end = (s) => [ox2 + dx2 * L - dz * s * w * Math.cos(roll), py + L * (pine ? 0.24 : -0.16) + s * w * Math.sin(roll), oz + dz * L + dx2 * s * w * Math.cos(roll)];
        fan(root(-1), end(-1), end(1), root(1), P[(i + j) % P.length]);
      }
      if (!pine && i < 4 && j % 2 === 0) {
        let fx2 = ox2 + dx2 * L * 0.36, fz = oz + dz * L * 0.36, fy = py - 0.075, tip = (s) => [fx2 + dx2 * L * 0.57 - dz * s * 0.22 * L, fy - 0.22 * L + s * 0.09 * L, fz + dz * L * 0.57 + dx2 * s * 0.22 * L];
        fan([fx2 + dz * 0.2 * L, fy - 0.045, fz - dx2 * 0.2 * L], tip(-1), tip(1), [fx2 - dz * 0.2 * L, fy + 0.045, fz + dx2 * 0.2 * L], P[0]);
      }
    }
  }
  let profile = campPlant213(b, H, 1);
  for (let i=1; i<uv.length; i+=2) uv[i]=needleV(uv[i]);
  return profile.setAttribute("uv", new ce(uv, 2)), pine ? campPineProfile213 = profile : campSpruceProfile213 = profile, profile;
}
function campDecorNeedles213() {
  return campNeedleMat213 ??= fi({ vertexColors: !0, map: campScotsMap240(), alphaTest: 0.3, side: oi }, 0.052, "conifer-leaf-213");
}
function campPaintMoss213(spots) {
  let atlas = campRootContact241(), { data, width: n } = atlas.image, f = CAMP_START_FLOOR_238, k = n / 28;
  for (let i = 3; i < data.length; i += 4) data[i] = 0;
  let smooth = (a, b, v) => {
    let h = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return h * h * (3 - 2 * h);
  };
  for (let { x, z, s, rot } of spots) {
    let w = s * 1.37, dx2 = Math.cos(rot), dz = Math.sin(rot), a = Math.max(0, Math.floor((x + 14 - w) * k)), b = Math.min(n - 1, Math.ceil((x + 14 + w) * k)), c = Math.max(0, Math.floor((z + 14 - w) * k)), d = Math.min(n - 1, Math.ceil((z + 14 + w) * k));
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) {
      let u = (i + 0.5) / k - 14, v = (j + 0.5) / k - 14, U = u - x, V = v - z, X = (dx2 * U + dz * V) / s, Z = (dx2 * V - dz * U) / (s * 0.76), detail = 0.11 * Math.sin(u * 9.8 + v * 6.1) + 0.09 * Math.cos(v * 14.2 - u * 2.2) + 0.08 * Math.sin(u * 3 + v * 6.3), wear = smooth(0.68, 1.21, f.track(u, v)) * smooth(0.04, 0.53, f.room(u, v)), fade = (1 - smooth(0.15, 0.99, Math.hypot(X, Z) + detail)) * wear, p = (j * n + i) * 4 + 3;
      data[p] = Math.max(data[p], Math.round(218 * fade));
    }
  }
  atlas.needsUpdate = !0, atlas.userData.campMoss213 = spots.length;
}
function campStarterShrubs243(spots) {
  let mesh = vc(spots), retired = mesh.geometry, retiredMat = mesh.material, terrain = CAMP_START_FLOOR_238, pose = new vt(), look = new T(), muted = new lt();
  mesh.geometry = campShrub213(), mesh.material = fi({ vertexColors: !0, side: oi }, 0.03, "camp-leaf-213"), mesh.name = "starter-bramble-213", retired.dispose(), retiredMat.dispose(), mesh.userData.spots213 = spots.map(({ x, z }) => [x, z]);
  for (let i = 0; i < spots.length; i++) {
    let { x, z } = spots[i];
    mesh.getMatrixAt(i, pose), pose.elements[13] = terrain.offsetAt(x, z) + campWoodlandY202(x, z) - 0.034, pose.scale(look.set(1, 0.88, 1)), mesh.setMatrixAt(i, pose);
    let k = 0.94 + 0.06 * Math.sin(x * 2.6 - z * 1.9);
    mesh.setColorAt(i, muted.setRGB(k * 0.89, k * 0.94, k * 0.86));
  }
  return mesh.instanceMatrix.needsUpdate = !0, mesh.instanceColor && (mesh.instanceColor.needsUpdate = !0), mesh.computeBoundingSphere(), mesh;
}
function campTerrainTiles181(source, size) {
  let geo = source.geometry, a = geo.attributes, xyz = a.position.array;
  if (geo.index || geo.groups.length || Object.keys(geo.morphAttributes).length || source.material.transparent || source.castShadow || xyz.length < 5400) return source;
  let bins = /* @__PURE__ */ new Map();
  for (let off = 0; off < xyz.length; off += 9) {
    let x = (xyz[off] + xyz[off + 3] + xyz[off + 6]) / 3, z = (xyz[off + 2] + xyz[off + 5] + xyz[off + 8]) / 3, key = Math.floor(x / size) + "," + Math.floor(z / size), b = bins.get(key);
    b || bins.set(key, b = []), b.push(off / 3);
  }
  if (bins.size < 2) return source;
  let root = new rt();
  root.name = source.name, root.userData = source.userData, root.visible = source.visible, root.position.copy(source.position), root.quaternion.copy(source.quaternion), root.scale.copy(source.scale);
  for (let [key, list] of bins) {
    let b = new ke();
    for (let [name, attr] of Object.entries(a)) {
      let n = attr.itemSize, bytes = attr.array, data = new bytes.constructor(list.length * 3 * n);
      for (let i = 0; i < list.length; i++) {
        let start = list[i] * n, end = start + 3 * n, out = i * 3 * n;
        for (let j = start; j < end; j++) data[out + j - start] = bytes[j];
      }
      b.setAttribute(name, new re(data, n, attr.normalized));
    }
    b.computeBoundingSphere();
    let m = new Ft(b, source.material);
    m.name = source.name + " · " + key, m.receiveShadow = source.receiveShadow, m.renderOrder = source.renderOrder, m.layers.mask = source.layers.mask, root.add(m);
  }
  return geo.dispose(), root;
}
function campStarterLitter238(glade) {
  let b = new CampTimberBatch(), f = CAMP_START_FLOOR_238, seed = 1953066338, rng = () => ((seed = Math.imul(seed, 1664525) + 1013904223 | 0) >>> 0) / 4294967296, point = (x, z, up2) => [x, f.offsetAt(x, z) + up2, z], rootSamples241 = campPineRoots241(b);
  for (let i = 0; i < ws.length * 12; i++) rng();
  for (let i = 0; i < 390; i++) {
    let x = -12 + rng() * 23, z = -12 + rng() * 19;
    if (f.room(x, z) < 0.32 || f.track(x, z) < 0.86 || Math.min(...ws.map((t) => Math.hypot(x - t.x, z - t.z))) > 2.7) continue;
    let a = rng() * 6.283, dx2 = Math.cos(a), dz = Math.sin(a), p = 0.06 + rng() * 0.1, w = p * 0.42;
    if (i % 8 === 0) {
      let r = p * (0.7 + rng() * 0.8), ap2 = [x + r * 0.22, f.offsetAt(x, z) + r * 0.43, z - r * 0.18];
      for (let j = 0; j < 6; j++) {
        let a02 = a + j * Math.PI / 3, a12 = a02 + Math.PI / 3;
        b.face(point(x + Math.cos(a02) * r, z + Math.sin(a02) * r, 8e-3), ap2, point(x + Math.cos(a12) * r, z + Math.sin(a12) * r, 8e-3), ["#8d8667", "#aaa18a", "#6c7155"][i % 3], 0.82 + j * 0.065);
      }
    } else {
      let hs2 = [-0.012, 0.024, 0.01, 0.035], q = [[dx2 * p, dz * p], [-dz * w, dx2 * w], [-dx2 * p, -dz * p], [dz * w, -dx2 * w]].map(([u, v], i3) => point(x + u, z + v, 0.03 + hs2[i3]));
      b.quad(...q, ["#a57944", "#79522e", "#ca9f60", "#8c944f", "#d6aa57"][i % 5], 0.84 + 0.2 * rng());
    }
  }
  let ferns = [
    [-10.35, -4.26, 1.78],
    [-8.8, -7.28, 1.92],
    [-7, -10.13, 1.58],
    [-3.78, -10.8, 1.63],
    [-8.94, -0.24, 1.68],
    [-10.3, 2.81, 1.61],
    [-7.12, 1.9, 1.56],
    [4.18, -9.09, 1.87],
    [6.43, -7.88, 1.42],
    [3.34, -5.89, 1.39],
    [-2.97, -5.78, 1.24],
    [3.22, 1, 1.15]
  ];
  for (let [x, z, size] of ferns) {
    if (f.room(x, z) < 0.18 || f.track(x, z) < 0.95) continue;
    let start = b.ps.length;
    campFloorFern175(b, x, z, rng, size);
    let y = f.offsetAt(x, z);
    for (let i = start + 1; i < b.ps.length; i += 3) b.ps[i] += y - 0.034;
  }
  const lightLeaves = paintGlade(b, f, glade);
  let understory243 = campStarterUnderstory243(b), mesh = b.mesh("Starter forest · litter, roots and stone");
  lightLeaves(mesh.geometry.attributes.normal);
  return mesh.castShadow = !1, mesh.userData.rootSamples241 = rootSamples241, mesh.userData.understory243 = understory243, campTerrainTiles181(mesh, 9);
}
function campLightFronds242() {
  let points = [], half = null;
  return campScotsCrown240((a, b, c) => {
    if (a.uv[1] < needleV(0)) return;
    if (!half) {
      half = [a.p, b.p, c.p];
      return;
    }
    let vs2 = [...half, b.p];
    half = null;
    let center = vs2.reduce((out, p) => (out[0] += p[0] * 0.25, out[1] += p[1] * 0.25, out[2] += p[2] * 0.25, out), [0, 0, 0]), width = 0.16 + 0.78 * Math.max(...vs2.map((p) => Math.hypot(p[0] - center[0], p[2] - center[2])));
    points.push({ center, width });
  }), points;
}
var CampGroveLight242 = class {
  constructor(game) {
    this.canvas = document.createElement("canvas"), this.canvas.width = this.canvas.height = 256, this.ctx = this.canvas.getContext("2d"), this.tex = new _o(this.canvas), this.tex.name = "Starter pines · sun penumbra", this.tex.flipY = !1, this.tex.generateMipmaps = !0, this.tex.minFilter = 1008, this.tex.magFilter = 1006, this.fronds = campLightFronds242(), this.values = new Int8Array(ws.length), this.values.fill(-1), this.trees = ws.map((p) => game?.trees.find((t) => t.id === p.id) || p), this.clock = 0, this.rebuilds = 0, this.tiles = this.makeTiles(), this.tick(0.25);
  }
  tick(dt) {
    if (this.clock += Math.max(0, dt), this.clock < 0.22) return;
    this.clock = 0;
    let changed = !1;
    for (let i = 0; i < this.trees.length; i++) {
      let t = this.trees[i], q = 8;
      t.state === "stump" ? q = 0 : t.state === "falling" ? q = Math.round(8 * Math.max(0, 1 - t.t / nt.trees.pine.fallSec)) : t.state === "growing" && (q = Math.round(8 * Math.min(1, t.t / nt.trees.pine.regrow) ** 1.4)), q !== this.values[i] && (this.values[i] = q, changed = !0);
    }
    changed && this.paint();
  }
  makeTiles() {
    let tiles = [], stamp = (c, ox2, oz, x, z, rx2, rz, a, angle) => {
      c.save(), c.translate((x + 18) * 8 - ox2, (z + 16) * 8 - oz), c.rotate(angle), c.scale(rx2 * 8, rz * 8);
      let g = c.createRadialGradient(0, 0, 0.03, 0, 0, 1);
      g.addColorStop(0, "rgba(0,0,0," + a + ")"), g.addColorStop(0.52, "rgba(0,0,0," + a * 0.56 + ")"), g.addColorStop(1, "rgba(0,0,0,0)"), c.fillStyle = g, c.fillRect(-1, -1, 2, 2), c.restore();
    };
    for (let i = 0; i < this.trees.length; i++) {
      let { x, z } = this.trees[i], size = 1 + i * 7 % 5 * 0.04, ox2 = Math.floor((x + 18) * 8) - 56, oz = Math.floor((z + 16) * 8) - 42, tile = document.createElement("canvas");
      tile.width = 80, tile.height = 66;
      let ctx = tile.getContext("2d");
      tiles.push({ tile, ox: ox2, oz });
      let add = (...args) => stamp(ctx, ox2, oz, ...args), az = i * 1.3, cs2 = Math.cos(az), sn2 = Math.sin(az), base = CAMP_START_FLOOR_238.offsetAt(x, z);
      add(x - 0.45, z - 0.19, 1.64 * size, 1.28 * size, 0.44, 0.38), add(x - 1.9, z - 0.77, 1.73 * size, 1.05 * size, 0.31, 0.38);
      for (let { center: [px2, py, pz], width } of this.fronds) {
        let xx2 = x + (px2 * cs2 + pz * sn2) * size, zz = z + (-px2 * sn2 + pz * cs2) * size, h = py * size + base - CAMP_START_FLOOR_238.offsetAt(xx2 - py * 0.74, zz - py * 0.3);
        add(xx2 - h * 0.73, zz - h * 0.292, (width + 0.22) * size, (width + 0.1) * size, 0.21, 0.38);
      }
    }
    return tiles;
  }
  paint() {
    let c = this.ctx;
    this.rebuilds++, c.clearRect(0, 0, 256, 256);
    for (let i = 0; i < this.tiles.length; i++) {
      if (this.values[i] <= 0) continue;
      let { tile, ox: ox2, oz } = this.tiles[i];
      c.globalAlpha = this.values[i] / 8, c.drawImage(tile, ox2, oz);
    }
    c.globalAlpha = 1, this.tex.needsUpdate = !0;
  }
};
function $b(a, g, glade, soil) {
  const noise = terrainNoise(Nu, rc, gn, bi, Ps);
  const field = campField(gt, a, noise.image.data, Nu, vi, gn, bi, glade);
  let groveLight242 = new CampGroveLight242(g);
  let o = new _s({ color: 16777215 }), r = { terrainNoiseMap: { value: noise }, campFieldMap: { value: field }, rangerLight: { value: new Zt() }, uCampGroundInk: { value: campGroundInk60() }, forestTile238: { value: campForestTileFetch189() }, rootContact241: { value: campRootContact241() }, birchContact206: { value: campBirchContactTex206() }, fenceSoil211: { value: campFenceGround211().tex }, groveLight242: { value: groveLight242.tex }, spinningGround222: { value: g?.isBuilt("spinning") ? 1 : 0 }, footStore246: { value: 1 }, footContact246: { value: Array.from({ length: 12 }, () => new Zt(900, 900, 0.37, 0)) }, corridorMap200: { value: campCordonMap200() }, uMeadowOpen: { value: 0 }, uOakRoad: { value: 0 }, uBirchOpen: { value: 0 }, uGateOpen182: { value: 0 }, uSpruceFloor193: { value: 0 }, uRailApron182: { value: 0 }, uGrass: { value: new lt("#84ae62") }, uGrassHi: { value: new lt("#c5d776") }, uGrassLo: { value: new lt("#50816b") }, uForest: { value: new lt("#54844f") }, uNeedle: { value: new lt("#a68b59") }, uPath: { value: new lt("#e2bf86") }, uPlotC: { value: new lt("#b8c989") }, uZoneA: { value: a ? new Zt(-15, -45, 15, -16.6) : new Zt(999, 999, 999, 999) }, uZoneB: { value: a ? new Zt(-46, -15, -16.6, 15) : new Zt(999, 999, 999, 999) } };
  r.gladeSoil = { value: null };
  o.onBeforeCompile = (h) => {
    Object.assign(h.uniforms, r), h.vertexShader = h.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vGW; attribute vec4 campSoil238; varying vec4 vSoil238;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vSoil238=campSoil238;vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`), h.fragmentShader = h.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 vGW;
        uniform sampler2D gladeSoil; uniform sampler2D uCampGroundInk; uniform sampler2D terrainNoiseMap;
        uniform sampler2D forestTile238; uniform sampler2D rootContact241; uniform sampler2D birchContact206; uniform sampler2D fenceSoil211;
vec3 fenceCells211(sampler2D atlas,vec2 p){
  if(p.x>-48.&&p.x<32.&&p.y>-47.&&p.y<45.){
    vec2 q=clamp((p+vec2(48.,47.))/vec2(80.,92.),vec2(.002),vec2(.998));
    return texture2D(atlas,vec2(q.x*.5,q.y)).rgb;
  }
  if(p.x>-77.&&p.x<-48.&&p.y>-28.&&p.y<4.){
    vec2 q=clamp((p+vec2(77.,28.))/vec2(29.,32.),vec2(.003),vec2(.997));
    return texture2D(atlas,vec2(.5+q.x*.25,q.y*.5)).rgb;
  }
  if(p.x>-126.&&p.x<-96.&&p.y>-24.&&p.y<6.){
    vec2 q=clamp((p+vec2(126.,24.))/vec2(30.,30.),vec2(.003),vec2(.997));
    return texture2D(atlas,vec2(.5+q.x*.25,.5+q.y*.5)).rgb;
  }
  return vec3(0.);
}
 uniform vec4 rangerLight; uniform sampler2D groveLight242; uniform vec4 footContact246[12];uniform float footStore246,spinningGround222; varying vec4 vSoil238;
        ${campStarterSoilShader238}
vec3 llGroveFloor199(vec3 soil,vec2 p,float mediumN,float smallN,float stroke,float kind){
  vec2 uv=(p+vec2(mediumN*.34,smallN*.28))*vec2(.77,.68);
  vec4 flake=texture2D(forestTile238,uv);
  float detail=1.-smoothstep(.22,.68,length(fwidth(uv)));
  float sand=1.-step(.5,kind),oak=step(.5,kind)*(1.-step(1.5,kind)),wet=step(1.5,kind);
  vec2 slope=vec2(.73,.49);
  float sheet=dot(p,slope)+mediumN*.91+smallN*.38;
  float seam=smoothstep(.51,.86,.5+.5*sin(sheet*1.46));
  float basin=smoothstep(.28,.73,.33*mediumN+.30*smallN+.37*flake.a);
  float trace=smoothstep(.42,.82,flake.g)*detail;
  float grit=smoothstep(.50,.84,flake.b)*detail;
  vec3 base;
  if(sand>.5){
    base=mix(vec3(.273,.324,.128),vec3(.396,.321,.189),seam*(.34+.47*basin));
    base=mix(base,vec3(.275,.251,.118),trace*.19);
    base=mix(base,vec3(.539,.469,.336),grit*.30);
  }else if(oak>.5){
    base=mix(vec3(.125,.101,.055),vec3(.284,.194,.101),basin*.62+seam*.28);
    base=mix(base,vec3(.337,.199,.081),trace*(.39+.17*seam));
    base=mix(base,vec3(.233,.215,.160),grit*.25);
  }else{
    base=mix(vec3(.083,.115,.071),vec3(.169,.242,.109),basin*.74+seam*.13);
    base=mix(base,vec3(.228,.164,.077),trace*(.37+.11*(1.-basin)));
    base=mix(base,vec3(.198,.218,.158),grit*.24);
  }
  float crest=cos(sheet*1.46)*.085+(flake.r-.52)*(.11+.13*detail);
  base *= 1.+crest+stroke*.095;
  return mix(soil,base,mix(.63,.74,oak+wet));
}

        uniform float uMeadowOpen; uniform float uOakRoad; uniform float uBirchOpen;
        uniform float uGateOpen182; uniform float uRailApron182; uniform float uSpruceFloor193;
        ${llCorridorGround200}
        uniform sampler2D campFieldMap;
        uniform vec4 uZoneA; uniform vec4 uZoneB;
        float sdRect(vec2 p, vec4 r){ vec2 c = (r.xy + r.zw) * 0.5; vec2 h = abs(r.zw - r.xy) * 0.5; vec2 q = abs(p - c) - h; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
        uniform vec3 uGrass; uniform vec3 uGrassHi; uniform vec3 uGrassLo; uniform vec3 uForest; uniform vec3 uNeedle; uniform vec3 uPath; uniform vec3 uPlotC;
        float gh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float gn(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return texture2D(terrainNoiseMap, (i+u+.5)/128.).r; }
        float gfbm(vec2 p){ return gn(p)*0.55 + gn(p*2.1+3.7)*0.3 + gn(p*4.3-1.3)*0.15; }
        float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-5),0.0,1.0); return length(pa-ba*h); }
        vec3 llStarterTread244(vec3 ground,vec3 trail,vec2 p,float d,float wob,float n,float n2,float stroke,vec2 ink){
          vec2 tileUV=p*.92+vec2(.24,.31)+vec2(n2,n)*.09;
          vec4 bits=texture2D(forestTile238,tileUV);
          float wide=.08*sin(p.x*1.63+p.y*1.25)+.12*(n2-.48)+.10*(stroke-.49);
          float rough=(bits.r-.52)*.095;
          float rr=d-wide+wob*.28+rough;
          float compact=1.-smoothstep(.27,.65,rr);
          float rag218=.16*(bits.a-.5)+.14*(stroke-.5);
          float edge=1.-smoothstep(.45,1.10,rr+rag218);
          float pollen=clamp(.46*stroke+.31*n2+.23*bits.a,0.,1.);
          float fineDetail=1.-smoothstep(.16,.63,length(fwidth(tileUV)));
          float damp=smoothstep(.48,.77,n2*.62+(1.-bits.r)*.38);
          vec3 dust=mix(vec3(.278,.201,.120),vec3(.436,.329,.211),smoothstep(.23,.76,.64*n2+.36*bits.r));
          vec3 tread=mix(dust,trail*vec3(.86,.83,.78),.30);
          tread*=vec3(1.-.15*damp,1.-.13*damp,1.-.10*damp);
          float stones=smoothstep(.38,.83,bits.b)*fineDetail;
          float chips=smoothstep(.37,.82,bits.g)*fineDetail;
          tread=mix(tread,vec3(.480,.427,.325),stones*(.17+.12*n));
          tread=mix(tread,vec3(.211,.146,.079),chips*.23);
          tread*=1.+ink.r*.41+ink.g*.29;
          vec3 loam=mix(ground,vec3(.251,.177,.088),.58+.18*damp);
          loam=mix(loam,vec3(.392,.285,.144),smoothstep(.45,.79,pollen)*.46+chips*.13);
          float ingress=smoothstep(.37,.73,.60*pollen+.40*bits.a);
          float green218=smoothstep(.40,.72,.54*bits.a+.26*n+.20*stroke);
          float fringe218=(1.-compact)*edge;
          loam=mix(loam,vec3(.205,.260,.093),green218*.57);
          loam=mix(loam,vec3(.391,.247,.101),chips*fringe218*.37);
          vec3 shoulder=mix(loam,ground,ingress*.79);
          vec3 merged=mix(ground,shoulder,edge*(.68+.21*green218));
          float pale218=smoothstep(.35,.73,.60*stroke+.40*bits.r);
          tread=mix(tread,vec3(.44,.345,.216),pale218*.24);
          return mix(merged,tread,compact*.92+(.075*edge)*(1.-compact));
        }
        vec3 llBirchTread208(vec3 ground,vec2 p,float d,float largeN,float smallN,float stroke) {
          vec2 grainUV=vec2(.82*p.x+.48*p.y,-.48*p.x+.82*p.y)
             + vec2(.17,-.21)*(smallN-.5);
          vec4 grit=texture2D(forestTile238,grainUV*.82);
          float extent=(largeN-.5)*.29+(smallN-.5)*.22+(stroke-.5)*.12;
          float edge=d+extent;
          float packed=1.-smoothstep(.27,.74,edge);
          float frayed=1.-smoothstep(.54,1.48,edge);
          float moisture=smoothstep(.26,.80,smallN*.60+grit.a*.26+largeN*.14);
          float walkPatches=smoothstep(.37,.73,stroke*.21+grit.r*.35+smallN*.44);
          vec3 clay=mix(vec3(.274,.195,.113),vec3(.477,.359,.210),moisture);
          vec3 chalk=mix(clay,vec3(.554,.449,.298),walkPatches*.44);
          vec3 turf=mix(ground,vec3(.157,.250,.106),smoothstep(.49,.72,largeN*.26+grit.a*.41+smallN*.33)*.29);
          vec3 verge=mix(turf,clay,frayed*(.50+walkPatches*.18));
          float relief=1.-smoothstep(.12,.68,length(fwidth(grainUV)));
          float flecks=smoothstep(.49,.82,grit.b)*relief;
          float leaves=smoothstep(.42,.80,grit.g)*relief;
          verge=mix(verge,vec3(.367,.248,.115),leaves*frayed*(1.-packed)*.52);
          vec3 tread=mix(chalk,vec3(.621,.526,.386),flecks*.30);
          return mix(verge,tread,packed*(.74+.17*walkPatches));
        }
        vec3 llTrailFloor221(vec3 ground,vec3 path,float wear,float d,float edge0,float edge1,float n,float n2,float stroke,vec2 ink,float warm){
          float r=d+(stroke-.50)*.21+ink.r*.28;
          float apron=(1.-smoothstep(edge0,edge1,r))*(1.-wear);
          float litter=smoothstep(.32,.76,n2*.58+stroke*.42+ink.r*.84);
          vec3 lo=mix(vec3(.238,.166,.096),vec3(.279,.207,.112),warm);
          vec3 hi=mix(vec3(.341,.281,.147),vec3(.429,.335,.165),warm);
          vec3 soil=mix(lo,hi,litter)*(1.+ink.g*.47);
          vec3 rim=mix(soil,ground,.23+(1.-litter)*.27);
          float speck=smoothstep(.07,.20,ink.g*.78+(stroke-.50)*.25);
          vec3 tread=path*vec3(.90,.87,.82)*(.94+.19*n2);
          tread=mix(tread,soil,.20+.23*smoothstep(.31,.73,litter));
          tread=mix(tread,path*vec3(.99,.97,.89),speck*.33+.12*n);
          return mix(mix(ground,rim,.65*apron),tread,wear);
        }
        `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `vec2 P = vGW.xz;
        vec4 field = texture2D(campFieldMap, P/48.+.5);
        float n = max(abs(P.x),abs(P.y))<23.9 ? field.a : gfbm(P*.28);
        float n2 = gfbm(P * 1.25 + 7.0);
        float stroke = gn(vec2(P.x*3.9+P.y*1.55, P.y*1.62-P.x*.32)+vec2(n*2.1,n2*.45));
        float pd = field.r*2.;
        #ifdef GLADE_INK
        // Stored in square-root space. Fine flecks, shade, the hearth,
        // footings and new buildings are still evaluated on live inputs.
        vec3 col = texture2D(gladeSoil,P/32.+.5).rgb;
        col *= col;
        vec2 details=texture2D(uCampGroundInk,(P+vec2(n2*.28,n*.32))*.15625).rg-vec2(128./255.);
        col *= 1.+(details.r+details.g*.4)*.43;
        #else
        vec3 col = mix(uGrassLo, uGrass, smoothstep(0.3, 0.62, n));
        col = mix(col, uGrassHi, smoothstep(0.6, 0.85, n) * 0.8);
        col *= 0.95 + n2 * 0.1;
        col = mix(col,uGrassHi,smoothstep(.54,.89,stroke)*(.035+.085*n));
        vec2 q = abs(P) - vec2(9.6);
        float box = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
        float edge = smoothstep(-0.6, 2.2, box + (n - 0.5) * 3.0);
        vec3 forest = mix(uForest * 0.86, uForest * 1.1, n2);
        if(edge>0.) forest = mix(forest, uNeedle, smoothstep(0.62, 0.85, gfbm(P * 0.9 + 3.0)) * 0.55);
        col = mix(col, forest, edge);
        {
          vec3 g0 = mix(uGrassLo, uGrass, smoothstep(0.3, 0.62, n)) * (0.95 + n2 * 0.1);
          float za = 1.0 - smoothstep(-1.2, 1.4, sdRect(P, uZoneA) + (n - 0.5) * 3.0);
          float zb = 1.0 - smoothstep(-1.2, 1.4, sdRect(P, uZoneB) + (n - 0.5) * 3.0);
          col = mix(col, g0 * vec3(1.04, 1.0, 0.86), za);
          if (zb>0.) {
            vec3 gs = mix(g0 * vec3(0.86, 0.98, 0.95), uNeedle, smoothstep(0.6, 0.85, gfbm(P * 0.7 + 1.0)) * 0.35);
            col = mix(col, gs, zb);
          }
        }
        float plotEdge = field.g*1.5 + (n-.5)*.12;
        col = mix(col, uPlotC * (.96 + n2*.08), (1.-smoothstep(.85,1.05,plotEdge))*.45);
        float wob = (gn(P * 1.4) - 0.5) * 0.22;
        vec2 inkUV=(P+vec2(n2*.28,n*.32))*.15625;
        vec2 ink=texture2D(uCampGroundInk,inkUV).rg-vec2(128./255.);
        col*=1.+ink.r*1.56;
        col=llStarterGround238(col,P,n,n2,stroke,ink);
        if(abs(P.x)<13.95&&abs(P.y)<13.95){
          vec4 pine=texture2D(rootContact241,(P+14.)/28.);
          bool pines=P.x>-13.5&&P.x<7.5&&P.y>-13.&&P.y<6.5;
          if(pines||pine.a>.002){
            vec4 litter=texture2D(forestTile238,P*.86+vec2(.16,.27));
            float moss213=pine.a*(.55+.34*litter.a+.11*stroke);
            vec3 mossCol213=mix(vec3(.117,.155,.071),vec3(.259,.297,.119),.49*stroke+.51*litter.r);
            col=mix(col,mossCol213,moss213*.86);
            if(pines){
              vec3 humus=mix(vec3(.132,.091,.045),vec3(.274,.191,.095),litter.r);
              humus=mix(humus,vec3(.364,.239,.106),litter.g*.59);
              col=mix(col,humus,pine.g*(.65+.20*litter.a));
              col*=1.-pine.r*(.37+.09*n2);
              col+=vec3(.10,.071,.032)*pine.b*litter.g;
            }
          }
        }
        float pathM = 1.0 - smoothstep(0.5 + wob, 0.68 + wob, pd);
        vec3 pc = uPath * (0.94 + n2 * 0.1);
        pc = mix(pc, uPath * 0.84, smoothstep(0.32 + wob, 0.62 + wob, pd) * 0.6);
        col=mix(col,mix(uGrassLo,uNeedle,.35),.14*(1.-smoothstep(.58,1.04,pd))*(1.-pathM));
        pc*=(.95+.065*smoothstep(.3,.73,stroke))*(1.+ink.g*.94);
        float gateLane182=0.;
        float gateEdge182=0.;
        float gateWear182=0.;
        if(uGateOpen182>.5 && P.y< -6.8 && P.y> -22.4 && P.x> -2. && P.x<4.2){
          float z182=-P.y;
          float span182=smoothstep(7.,10.4,z182)*(1.-smoothstep(20.3,22.2,z182));
          float curve182=-.30*sin(3.14159*clamp((z182-8.)/13.5,0.,1.))+.16*smoothstep(14.8,20.5,z182);
          float broad182=smoothstep(10.2,13.8,z182)*(1.-smoothstep(16.9,19.5,z182));
          float d182=abs(P.x-curve182);
          float rough182=.13*(n2-.5)+.055*(stroke-.55);
          float core182=.67+.22*broad182;
          float trail182=1.-smoothstep(core182-.22+rough182,core182+.48+rough182,d182);
          float apron182=0.;
          if(uRailApron182>.5){
            float j182=sdSeg(P,vec2(.38,-12.92),vec2(2.62,-14.62));
            j182=min(j182,sdSeg(P,vec2(2.62,-14.62),vec2(2.53,-16.93)));
            j182=min(j182,sdSeg(P,vec2(2.53,-16.93),vec2(.03,-19.35)));
            apron182=(1.-smoothstep(.31+rough182,.82+rough182,j182))*.88;
          }
          gateLane182=max(trail182,apron182)*span182;
          gateWear182=(1.-smoothstep(.12,.43,d182))*span182*(.42+.58*broad182);
          gateEdge182=(1.-smoothstep(core182,core182+.72,d182))*span182*(1.-gateLane182);
          float replace182=span182*(1.-smoothstep(.96,1.52,abs(P.x)));
          pathM=mix(pathM,0.,replace182);
        }
        if(pd<1.39){
          float local244=smoothstep(-6.6,-4.7,P.x)*(1.-smoothstep(8.,10.5,P.x))
            *smoothstep(-12.8,-10.2,P.y)*(1.-smoothstep(6.2,8.3,P.y));
          vec3 legacy244=llTrailFloor221(col,pc,pathM*.92,pd+wob*.4,.72,1.23,n,n2,stroke,ink,.28);
          if(local244>.001){
            vec3 natural244=llStarterTread244(col,pc,P,pd,wob,n,n2,stroke,ink);
            col=mix(legacy244,natural244,local244);
          }else col=legacy244;
        }
        if(gateLane182>.001||gateEdge182>.001){
          vec3 packed182=mix(uPath*vec3(.86,.82,.74),uPath*vec3(1.05,1.01,.92),.31+.46*n2);
          packed182=mix(packed182,uPath*vec3(1.11,1.06,.99),gateWear182*.30);
          vec2 chipUV182=P*21.0;
          float fadeFine182=1.-smoothstep(.24,1.07,length(fwidth(chipUV182)));
          float chip182=gh(floor(chipUV182));
          float shape182=1.-smoothstep(.13,.41,length(fract(chipUV182)-.5));
          float fleck182=fadeFine182*shape182*smoothstep(.70,.94,chip182);
          packed182*=.94+ink.g*.69+.10*n2;
          packed182=mix(packed182,vec3(.52,.46,.35),fleck182*(.15+.28*(1.-gateWear182)));
          col=mix(col,uNeedle*.93,gateEdge182*.37);
          col=mix(col,packed182,gateLane182*.97);
        }

        if(uOakRoad>.5)col=llCordonGround200(P,col,1.,n2,1.);
        if(uSpruceFloor193>.5 && P.x>-41.6 && P.x<-16.60 && P.y>-14.65 && P.y<14.72){
          vec2 rim227=vec2(min(P.x+41.6,-16.60-P.x),min(P.y+14.65,14.72-P.y));
          float brush227=(n-.51)*.83+(stroke-.5)*.24;
          float edge227=smoothstep(.02,2.25,min(rim227.x,rim227.y)+brush227);
          float depth227=smoothstep(1.1,11.8,-16.60-P.x+(n2-.5)*2.8);
          float tread227=smoothstep(.68,1.66,pd);
          float wet227=smoothstep(.30,.71,n*.52+n2*.36+stroke*.12);
          vec3 lit227=mix(vec3(.298,.232,.111),vec3(.392,.387,.169),wet227);
          vec3 duff227=mix(vec3(.119,.099,.052),vec3(.195,.158,.080),n2);
          vec3 moss227=mix(vec3(.086,.151,.112),vec3(.189,.266,.148),n*.56+n2*.44);
          vec3 shade227=mix(duff227,moss227,wet227);
          float dapple227=smoothstep(.59,.79,n*.48+n2*.35+stroke*.17+.10*sin(P.x*.69+P.y*.47));
          vec3 ground227=mix(lit227,shade227,depth227);
          if(edge227*tread227>.02)ground227=llGroveFloor199(ground227,P,n,n2,stroke,2.);
          ground227=mix(ground227,lit227*vec3(1.10,1.07,1.0),dapple227*(.25+.45*depth227));
          ground227*=.92+stroke*.11+ink.r*.51+ink.g*.31;
          float crest201=smoothstep(.09,.49,vGW.y);
          ground227=mix(ground227,ground227*vec3(1.16,1.13,1.02)+vec3(.019,.015,.005),crest201*(.64+.26*stroke));
          col=mix(col,ground227,edge227*tread227*.94);
        }
        if(uGateOpen182>.5 && P.x>4.9 && P.x<15.1 && P.y>-43.7 && P.y<-22.8){
          vec2 edge192=vec2(min(P.x-4.9,15.1-P.x),min(P.y+43.7,-22.8-P.y));
          float rim192=smoothstep(.10,1.48,min(edge192.x,edge192.y)+(n-.52)*.34);
          float d192=min(sdSeg(P,vec2(2.35,-42.3),vec2(3.0,-34.0)),sdSeg(P,vec2(3.0,-34.0),vec2(4.0,-26.4)));
          d192=min(d192,sdSeg(P,vec2(4.0,-26.4),vec2(2.35,-22.8)));
          float dry192=smoothstep(.24,.82,n*.60+n2*.31+stroke*.09);
          vec3 dark192=mix(vec3(.103,.129,.065),vec3(.209,.180,.089),dry192);
          dark192=mix(dark192,vec3(.253,.186,.081),smoothstep(.55,.86,n)*(.35+ink.r*.26));
          if(rim192>.02&&d192>1.37)dark192=llGroveFloor199(dark192,P,n,n2,stroke,1.);
          dark192*=.89+stroke*.15+ink.g*.20;
          col=mix(col,dark192,rim192*.77*smoothstep(1.34,2.40,d192));
        }
        if(uBirchOpen>.5 && P.x>16.9 && P.x<27.2 && P.y>-15.1 && P.y<-2.2){
          vec2 edge191=vec2(min(P.x-16.9,27.2-P.x),min(P.y+15.1,-2.2-P.y));
          float rim191=smoothstep(.05,1.56,min(edge191.x,edge191.y)+(n-.5)*.40);
          float sun191=smoothstep(.31,.72,n*.64+n2*.29+stroke*.07);
          vec3 grass191=mix(vec3(.251,.320,.124),vec3(.401,.458,.196),sun191);
          vec3 sandy191=vec3(.456,.382,.246)*(.92+n2*.17);
          float dust191=smoothstep(.65,.90,(.5+.5*sin(P.x*1.09+P.y*.39))*.48+n*.38+n2*.14);
          grass191=mix(grass191,sandy191,dust191*.37);
          grass191*=.91+.115*stroke+ink.r*.34;
          float preserve191=smoothstep(1.05,1.69,sdSeg(P,vec2(14.,-8.),vec2(23.25,-8.)));
          if(rim191*preserve191>.02)grass191=llGroveFloor199(grass191,P,n,n2,stroke,0.);
          float birchCrest202=smoothstep(.045,.39,vGW.y);
          grass191=mix(grass191,grass191*vec3(1.13,1.10,1.011)+vec3(.017,.012,.004),birchCrest202*.66);
          col=mix(col,grass191,rim191*.89*preserve191);
          if(P.x>16.5 && P.x<27. && P.y>-14. && P.y<-2. && abs(P.y+8.)>1.26){
            vec3 rootSoil206=texture2D(birchContact206,(P-vec2(16.5,-14.))/vec2(10.5,12.)).rgb;
            vec4 crumb206=texture2D(forestTile238,P*1.01);
            vec3 earth206=mix(vec3(.114,.081,.049),vec3(.268,.205,.112),.68*crumb206.r+.25*n2);
            earth206=mix(earth206,vec3(.324,.236,.126),crumb206.g*.37);
            col=mix(col,earth206,rootSoil206.g*(.70+.15*crumb206.a));
            col*=1.-rootSoil206.r*(.35+.08*n);
            col+=vec3(.061,.048,.024)*rootSoil206.b*crumb206.g;
          }
        }
        if (P.x>8. && P.x<26. && abs(P.y+8.)<6.) {
          float endX=mix(14.,23.,uBirchOpen);
          float east=sdSeg(P,vec2(9.3,-5.8),vec2(14.,-8.));
          east=min(east,sdSeg(P,vec2(14.,-8.),vec2(endX,-8.)));
          if(east<1.76){
            vec3 oldTrail=llTrailFloor221(col,pc,(1.-smoothstep(.45,1.12,east+.18*(n2-.5)))*.91,east,.98,1.58,n,n2,stroke,ink,.82);
            float birchTrail=uBirchOpen*smoothstep(15.3,17.8,P.x)*(1.-smoothstep(23.1,24.85,P.x))
             *(1.-smoothstep(1.32,1.76,east));
            col=birchTrail>.001?mix(oldTrail,llBirchTread208(col,P,east,n,n2,stroke),birchTrail):oldTrail;
          }
        }
        if(uMeadowOpen>.5 && P.y>12.5 && P.y<45. && P.x> -16. && P.x<18.){
          vec2 b=abs(P-vec2(1.,30.))-vec2(12.3,10.6);
          float rim=length(max(b,0.))+min(max(b.x,b.y),0.)+(n-.5)*1.8;
          vec3 grass=mix(uGrassLo*vec3(.92,1.,.90),uGrassHi*vec3(.98,1.,.84),smoothstep(.24,.81,n*.66+n2*.34));
          grass*=(.96+.09*stroke)*(1.+ink.r*.82);
          col=mix(col,grass,1.-smoothstep(-.6,2.,rim));
          float lane=min(sdSeg(P,vec2(6.,13.7),vec2(6.,19.9)),sdSeg(P,vec2(6.,19.9),vec2(-8.8,20.3)));
          if(lane<1.84)col=llTrailFloor221(col,pc,(1.-smoothstep(.48,1.25,lane+(n2-.5)*.38))*.84,lane,1.12,1.66,n,n2,stroke,ink,.47);
        }
        #endif
        float ao = min(1.,field.b * 2.65625);
        col *= 1.0 - field.b * .584375;
        if(spinningGround222>.5&&abs(P.x-10.2)<2.05&&abs(P.y-.42)<1.72){
          vec2 pos222=P-vec2(10.2,.35);
          vec4 grit222=texture2D(forestTile238,P*vec2(1.7,1.19));
          float d222=length(max(abs(pos222)-vec2(.96,.62),0.));
          float near222=1.-smoothstep(.11,.67,d222+(grit222.a-.5)*.24);
          float seam222=1.-smoothstep(.035,.23,d222+(n2-.5)*.12);
          vec3 earth222=mix(vec3(.24,.173,.103),vec3(.39,.313,.208),smoothstep(.25,.78,grit222.r));
          earth222=mix(earth222,vec3(.48,.436,.30),grit222.b*.32);
          col=mix(col,earth222,near222*.81);col*=1.-seam222*.24;
        }
        float groundFootAA217=1.-smoothstep(.22,.70,length(fwidth(P*vec2(1.39,1.16))));
        if((abs(P.x-5.2)<2.2&&abs(P.y-3.2)<1.9)||
           (footStore246>.5&&abs(P.x+4.6)<2.7&&abs(P.y+4.4)<2.9)){
          float tight=0.,skirt=0.;
          vec2 uv217=P*vec2(1.39,1.16);
          vec4 grit217=texture2D(forestTile238,uv217);
          float fine217=groundFootAA217;
          float warp217=(n2-.5)*.126+(grit217.r-.5)*.085*fine217;
          for(int a=0;a<12;a++){
            vec4 v=footContact246[a];
            float live=step(-1.,v.x)+footStore246*(1.-step(-1.,v.x));
            vec2 q=P-v.xy;
            float d=length(vec2(q.x+q.y*.18,q.y*.87));
            tight=max(tight,live*v.w*(1.-smoothstep(.09,v.z*.82,d+warp217*.28)));
            skirt=max(skirt,live*v.w*(1.-smoothstep(v.z*.52,v.z*1.73,d+warp217)));
          }
          float trail217=smoothstep(.20,.77,pd);
          float salt217=smoothstep(.56,.84,grit217.b)*fine217;
          vec3 packed217=mix(vec3(.19,.145,.090),vec3(.36,.279,.175),.34*n+.38*grit217.a+.23*salt217);
          col=mix(col,packed217,skirt*(.47+.40*trail217));
          col*=1.-tight*vec3(.55,.52,.48);
        }
        float grove242=smoothstep(-15.7,-12.4,P.x)*(1.-smoothstep(2.8,6.6,P.x))
            *smoothstep(-14.6,-11.8,P.y)*(1.-smoothstep(3.2,6.8,P.y));
        if(grove242>.001){
          float shade242=texture2D(groveLight242,(P+vec2(18.,16.))/32.).a;
          float dapple242=smoothstep(.20,.65,shade242)*(.86+.14*n2);
          float sun242=(1.-smoothstep(.075,.37,shade242))*smoothstep(.42,.66,.60*n+.40*n2);
          float edge242=smoothstep(.14,.25,shade242)*(1.-smoothstep(.30,.54,shade242));
          vec3 cool242=col*vec3(.59,.73,.73);
          vec3 warm242=col*vec3(1.29,1.19,1.02)+vec3(.020,.013,.003);
          vec3 mood242=mix(col,cool242,dapple242);
          mood242=mix(mood242,warm242,min(.83,sun242*.79+edge242*.13));
          col=mix(col,mood242,grove242*(1.-ao*.59));
        }
        if(uSpruceFloor193>.5&&P.x>-26.5&&P.x<-17.55&&P.y>-11.55&&P.y<-2.0&&vSoil238.x>.005){
          vec4 grains215=texture2D(forestTile238,P*1.32);
          float coarse216=.68*grains215.a+.32*n2;
          float mulch215=smoothstep(.018,.71,vSoil238.x*(.58+.60*coarse216));
          vec3 needles215=mix(vec3(.104,.072,.035),vec3(.296,.215,.119),.61*grains215.r+.25*n2+.14*stroke);
          float moss215=smoothstep(.42,.73,coarse216)*(1.-vSoil238.y*.61);
          needles215=mix(needles215,mix(vec3(.104,.141,.055),vec3(.243,.279,.112),grains215.g),moss215*.79);
          needles215+=vec3(.077,.059,.027)*smoothstep(.53,.89,grains215.b);
          col=mix(col,needles215,mulch215*.86);
          col*=1.-vSoil238.y*(.32+.055*grains215.r);
        }
        {
          vec3 postSoil211=fenceCells211(fenceSoil211,P);
          if(postSoil211.r+postSoil211.g>.004){
            vec2 grainP212=mat2(.83,-.55,.55,.83)*P;
            vec4 fines212=texture2D(forestTile238,grainP212*1.69);
            vec4 scuff211=texture2D(forestTile238,grainP212*.73);
            float lobe212=.58*scuff211.a+.42*n2;
            float fade212=smoothstep(.012,.55,postSoil211.g)*(.64+.36*smoothstep(.27,.71,lobe212));
            float grit212=smoothstep(.44,.81,.62*fines212.b+.38*fines212.r);
            vec3 dust211=mix(vec3(.123,.086,.049),vec3(.339,.237,.115),.56*scuff211.r+.38*fines212.r);
            dust211=mix(dust211,vec3(.375,.351,.264),grit212*.52);
            float moss212=smoothstep(.42,.79,lobe212)*smoothstep(.055,.28,postSoil211.b)*(1.-smoothstep(.30,.75,postSoil211.g));
            dust211=mix(dust211,vec3(.155,.211,.080),moss212*.78);
            col=mix(col,dust211,fade212*(.67+.22*lobe212));
            col*=1.-postSoil211.r*(.43+.14*fines212.r);
          }
        }
        ${woodlandFloor}
        vec4 diffuseColor = vec4( col, opacity );`).replace("#include <shadowmap_pars_fragment>", `#include <shadowmap_pars_fragment>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
vec4 campSoilCubic207(float f){
  float q=1.0-f,ff=f*f,fff=ff*f;
  return vec4(q*q*q, 4.0-6.0*ff+3.0*fff, 1.0+3.0*f+3.0*ff-3.0*fff, fff)/6.0;
}
float campSoilShadow207(sampler2D map, vec2 size, float intensity, float bias, float radius, vec4 coord){
  vec2 p=vGW.xz;
  float bank=smoothstep(14.2,16.0,p.x)*(1.0-smoothstep(26.7,28.6,p.x))
    *smoothstep(-15.8,-14.0,p.y)*(1.0-smoothstep(-2.1,-0.4,p.y));
  float meadow=smoothstep(-13.5,-11.6,p.x)*(1.0-smoothstep(13.6,15.3,p.x))
     *smoothstep(18.0,19.6,p.y)*(1.0-smoothstep(40.6,42.4,p.y));
  float ranger=smoothstep(-76.,-74.,p.x)*(1.0-smoothstep(-51.,-49.5,p.x))
     *smoothstep(-20.4,-18.8,p.y)*(1.0-smoothstep(1.,2.8,p.y));
  float nuts=smoothstep(-126.,-123.6,p.x)*(1.0-smoothstep(-100.,-98.4,p.x))
     *smoothstep(-19.,-17.0,p.y)*(1.0-smoothstep(3.0,4.8,p.y));
  bank=max(max(bank,meadow),max(ranger,nuts));
  float shop217=1.-smoothstep(2.05,3.12,length((p-vec2(5.2,3.2))*vec2(1.,.92)));
  float shed217=1.-smoothstep(2.65,3.82,length((p-vec2(-4.6,-4.4))*vec2(1.,.87)));
  bank=max(bank,max(shop217,shed217));
  if(bank<0.001)return getShadow(map,size,intensity,bias,radius,coord);
  vec3 at=coord.xyz/coord.w;
  if(at.x<0.0||at.y<0.0||at.x>1.0||at.y>1.0||at.z>1.0)return 1.0;
  vec2 px=at.xy*size-0.5;
  vec2 f=fract(px),t=1.0/size,base=(floor(px)-0.5)*t;
  vec4 w=campSoilCubic207(f.x),v=campSoilCubic207(f.y);
  float z=at.z+bias;
  vec4 sum=vec4(0.0);
  for(int j=0;j<4;j++){
    vec2 uv=base+vec2(0.0,float(j)*t.y);
    vec4 row=vec4(
      texture2DCompare(map,uv,z),
      texture2DCompare(map,uv+vec2(t.x,0.0),z),
      texture2DCompare(map,uv+vec2(2.0*t.x,0.0),z),
      texture2DCompare(map,uv+vec2(3.0*t.x,0.0),z));
    sum[j]=dot(row,w);
  }
  float smoothed=mix(1.0,dot(sum,v),intensity);
  if(bank>.999)return smoothed;
  return mix(getShadow(map,size,intensity,bias,radius,coord),smoothed,bank);
}
#endif
`).replace("#include <lights_fragment_begin>", jt.lights_fragment_begin.replace("getShadow( directionalShadowMap", "campSoilShadow207( directionalShadowMap"));
  }, o.userData.rangerLight = r.rangerLight, o.userData.oakRoad = r.uOakRoad, o.userData.meadowOpen = r.uMeadowOpen, o.userData.birchOpen = r.uBirchOpen, o.userData.gateOpen182 = r.uGateOpen182, o.userData.spruceFloor193 = r.uSpruceFloor193, o.userData.railApron182 = r.uRailApron182, o.userData.footContact246 = r.footContact246, o.userData.spinningGround222 = r.spinningGround222, o.userData.footStore246 = r.footStore246;
  const {geometry, columns} = campStarterGroundGeo238();
  const c = new Ft(geometry, o), pick = new ke();
  for (const [key, attribute] of Object.entries(geometry.attributes)) pick.setAttribute(key, attribute);
  pick.setIndex(geometry.index.clone());
  pick.boundingSphere = geometry.boundingSphere;
  c.districts = {districtNoise:r.terrainNoiseMap, districtInk:r.uCampGroundInk, districtLitter:r.forestTile238, districtLight:r.rangerLight};
  c.fullSurface = new Ft(pick, o);
  c.patches = new GroundPatches(geometry, columns, Ee, T);
  // This child shares the entire vertex buffer. Its separate index contains
  // only cached tiles, so the two draws never overlap or modify raycasts.
  if (a) {
    const patch = new ke(), ink = new _s({ color: 16777215 });
    ink.defines = { GLADE_INK: 1 };
    ink.onBeforeCompile = o.onBeforeCompile;
    for (const [key, attr] of Object.entries(geometry.attributes)) patch.setAttribute(key, attr);
    patch.setIndex(geometry.index.clone());
    patch.boundingSphere = geometry.boundingSphere;
    patch.setDrawRange(0,0);
    const child = new Ft(patch, ink);
    child.name = "Glade · soil";
    child.visible = false;
    child.onBeforeRender = (...args) => c.onBeforeRender(...args);
    c.add(child);
    c.patches.glade = child;
    soil?.then(texture => r.gladeSoil.value = texture);
  }
  c.useGroundLevel = level => {
    if (level === "low" && !soil && a) {
      soil = loadCampSoil();
      soil.then(texture => r.gladeSoil.value = texture);
    }
    const cached = level === "low" && !!r.gladeSoil.value;
    c.patches.mode = !cached ? 0 : r.uGateOpen182.value || r.uOakRoad.value ? 2 : 1;
  };
  return c.receiveShadow = !0, c.name = "ground", c.userData.groveLight242 = groveLight242, c.userData.fenceGround211 = campFenceGround211(), c;
}
function tM(a, t) {
  let e = [], i = [], n = [];
  for (let r = 0; r < 5; r++) {
    let l = r / 5 * Math.PI * 2 + r * 0.4, c = 0.1 + r % 2 * 0.06, h = 0.22 + r % 3 * 0.06, d = 0.05, u = Math.cos(l) * 0.035, A = Math.sin(l) * 0.035, p = Math.cos(l + Math.PI / 2) * d, g = Math.sin(l + Math.PI / 2) * d, m = u + Math.cos(l) * c, f = A + Math.sin(l) * c;
    e.push(u - p, 0, A - g, u + p, 0, A + g, m, h, f, u + p, 0, A + g, u - p, 0, A - g, m, h, f);
    for (let x = 0; x < 2; x++) i.push(a.r, a.g, a.b, a.r, a.g, a.b, t.r, t.g, t.b);
    n.push(0, 0, 1, 0, 0, 1);
  }
  let s = new ke();
  s.setAttribute("position", new ce(e, 3)), s.setAttribute("color", new ce(i, 3)), s.setAttribute("aSway", new ce(n, 1));
  let o = new Float32Array(e.length);
  for (let r = 1; r < o.length; r += 3) o[r] = 1;
  return s.setAttribute("normal", new re(o, 3)), s;
}
var ju = { value: 0 }, campCanopyZone173 = { value: new T(0, 0, 1) }, campCanopyQuiet173 = matchMedia("(prefers-reduced-motion: reduce)");
function fi(a, t, e) {
  let i = new _s(a), tree = /^(pine|spruce|oak|birch|gold)(?:[-_]|$)/.test(e);
  return i.onBeforeCompile = (n) => {
    n.uniforms.uWind = ju, n.uniforms.uCanopyZone = campCanopyZone173, n.vertexShader = n.vertexShader.replace("#include <common>", `#include <common>
attribute float aSway; uniform float uWind; uniform vec3 uCanopyZone;`).replace("#include <begin_vertex>", `#include <begin_vertex>
        {
          vec3 ip = vec3(0.0);
          #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
          #endif
          float ph = ip.x * 0.37 + ip.z * 0.29;
          float gust = 0.7 + 0.3 * sin(uWind * 0.45 + ip.x * 0.05);
          float s = aSway * gust * ${t.toFixed(3)};
          ${tree ? `vec2 localWind = (modelMatrix * vec4(ip,1.0)).xz - uCanopyZone.xy;
          float nearWind = 1.0 - smoothstep(144.0, 529.0, dot(localWind, localWind));
          s *= nearWind * uCanopyZone.z * 2.5;` : ""}
          transformed.x += (sin(uWind * 1.8 + ph) + 0.3 * sin(uWind * 4.1 + ph * 2.3)) * s;
          transformed.z += cos(uWind * 1.4 + ph * 1.1) * 0.7 * s;
        }`);
  }, /leave|leaf|needle|blob|^pine$|^spruce$|^oak$/i.test(e) && (i.onBeforeCompile = /* @__PURE__ */ ((old) => (n) => {
    old(n), n.vertexShader = n.vertexShader.replace("#include <common>", `#include <common>
varying vec3 campLeaf173;`).replace("#include <begin_vertex>", `#include <begin_vertex>
campLeaf173=position;`), n.fragmentShader = n.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 campLeaf173;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 k=campLeaf173*5.7;
    vec3 w=fwidth(k);
    float sharp=1.0-smoothstep(.22,.75,max(max(w.x,w.y),w.z));
    float flecks=sin(k.x+k.z*1.1)*sin(k.y-k.z)*.027+sin(k.z*1.8-k.y*.8)*.040;
    diffuseColor.rgb*=1.0+flecks*sharp;
  `);
  })(i.onBeforeCompile)), i.customProgramCacheKey = () => "sway-" + e, tree ? campPilotFoliage190(i, e) : i;
}
function eM(a, t) {
  let e = tM(new lt("#637f59"), new lt("#b8c58b")), i = fi({ vertexColors: !0 }, 0.06, "grass"), n = new ze(e, i, Math.max(1, a)), s = new vt(), o = new pe(), r = new T(), l = new T(), c = 11, h = () => (c = c * 16807 % 2147483647) / 2147483647, d = 0, u = 0;
  for (; d < a && u < a * 6; ) {
    u++;
    let A = (h() - 0.5) * 34, p = (h() - 0.5) * 34, g = !1;
    for (let x of t) (A - x.x) ** 2 + (p - x.z) ** 2 < x.r * x.r && (g = !0);
    if (g || meadowReserveForest(A, p)) continue;
    let m = 99;
    for (let x of gt.paths) {
      let [M, b, V, S] = x, w = V - M, C = S - b, E = Math.max(0, Math.min(1, ((A - M) * w + (p - b) * C) / (w * w + C * C)));
      m = Math.min(m, Math.hypot(A - M - w * E, p - b - C * E));
    }
    if (m < 0.75) continue;
    let f = 0.6 + h() * 0.5;
    l.set(A, CAMP_START_FLOOR_238.offsetAt(A, p), p), o.setFromAxisAngle(Xt.DEFAULT_UP, h() * Math.PI * 2), r.set(f, f * (0.8 + h() * 0.5), f), s.compose(l, o, r), n.setMatrixAt(d++, s);
  }
  return n.count = d, n.visible = d > 0, n.receiveShadow = !0, n.name = "grass", n;
}
function Pe(a, t = !1) {
  let e = a[0].index !== null, i = new Set(Object.keys(a[0].attributes)), n = new Set(Object.keys(a[0].morphAttributes)), s = {}, o = {}, r = a[0].morphTargetsRelative, l = new ke(), c = 0;
  for (let h = 0; h < a.length; ++h) {
    let d = a[h], u = 0;
    if (e !== (d.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (let A in d.attributes) {
      if (!i.has(A)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have compatible attributes; make sure "' + A + '" attribute exists among all geometries, or in none of them.'), null;
      s[A] === void 0 && (s[A] = []), s[A].push(d.attributes[A]), u++;
    }
    if (u !== i.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of attributes."), null;
    if (r !== d.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (let A in d.morphAttributes) {
      if (!n.has(A)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ".  .morphAttributes must be consistent throughout all geometries."), null;
      o[A] === void 0 && (o[A] = []), o[A].push(d.morphAttributes[A]);
    }
    if (t) {
      let A;
      if (e) A = d.index.count;
      else if (d.attributes.position !== void 0) A = d.attributes.position.count;
      else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, A, h), c += A;
    }
  }
  if (e) {
    let h = 0, d = [];
    for (let u = 0; u < a.length; ++u) {
      let A = a[u].index;
      for (let p = 0; p < A.count; ++p) d.push(A.getX(p) + h);
      h += a[u].attributes.position.count;
    }
    l.setIndex(d);
  }
  for (let h in s) {
    let d = Ad(s[h]);
    if (!d) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null;
    l.setAttribute(h, d);
  }
  for (let h in o) {
    let d = o[h][0].length;
    if (d === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[h] = [];
    for (let u = 0; u < d; ++u) {
      let A = [];
      for (let g = 0; g < o[h].length; ++g) A.push(o[h][g][u]);
      let p = Ad(A);
      if (!p) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."), null;
      l.morphAttributes[h].push(p);
    }
  }
  return l;
}
function Ad(a) {
  let t, e, i, n = -1, s = 0;
  for (let c = 0; c < a.length; ++c) {
    let h = a[c];
    if (t === void 0 && (t = h.array.constructor), t !== h.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (e === void 0 && (e = h.itemSize), e !== h.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (i === void 0 && (i = h.normalized), i !== h.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (n === -1 && (n = h.gpuType), n !== h.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    s += h.count * e;
  }
  let o = new t(s), r = new re(o, e, i), l = 0;
  for (let c = 0; c < a.length; ++c) {
    let h = a[c];
    if (h.isInterleavedBufferAttribute) {
      let d = l / e;
      for (let u = 0, A = h.count; u < A; u++) for (let p = 0; p < e; p++) {
        let g = h.getComponent(u, p);
        r.setComponent(u + d, p, g);
      }
    } else o.set(h.array, l);
    l += h.count * e;
  }
  return n !== void 0 && (r.gpuType = n), r;
}
function fd(a, t) {
  if (t === Ef) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), a;
  if (t === zl || t === Eu) {
    let e = a.getIndex();
    if (e === null) {
      let o = [], r = a.getAttribute("position");
      if (r !== void 0) {
        for (let l = 0; l < r.count; l++) o.push(l);
        a.setIndex(o), e = a.getIndex();
      } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), a;
    }
    let i = e.count - 2, n = [];
    if (t === zl) for (let o = 1; o <= i; o++) n.push(e.getX(0)), n.push(e.getX(o)), n.push(e.getX(o + 1));
    else for (let o = 0; o < i; o++) o % 2 === 0 ? (n.push(e.getX(o)), n.push(e.getX(o + 1)), n.push(e.getX(o + 2))) : (n.push(e.getX(o + 2)), n.push(e.getX(o + 1)), n.push(e.getX(o)));
    n.length / 3 !== i && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
    let s = a.clone();
    return s.setIndex(n), s.clearGroups(), s;
  } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), a;
}
var xi = (a) => new lt(a);
function js(a, t, e) {
  a = a.index ? a.toNonIndexed() : a;
  let i = a.getAttribute("position"), n = new Float32Array(i.count * 3), s = new Float32Array(i.count), o = new lt();
  for (let r = 0; r < i.count; r++) {
    let l = i.getX(r), c = i.getY(r), h = i.getZ(r);
    t(l, c, h, o), n.set([o.r, o.g, o.b], r * 3), s[r] = e(c);
  }
  a.setAttribute("color", new re(n, 3)), a.setAttribute("aSway", new re(s, 1));
  for (let r of Object.keys(a.attributes)) ["position", "normal", "color", "aSway"].includes(r) || a.deleteAttribute(r);
  return a;
}
function Ju() {
  let a = [], t = new Ve(0.13, 0.2, 1.3, 8, 1).translate(0, 0.65, 0), e = xi("#9a4f24"), i = xi("#d27a3c");
  a.push(js(t, (h, d, u, A) => A.copy(e).lerp(i, Math.min(1, d / 1.3) * 0.8 + (h > 0 ? 0.15 : 0)), () => 0));
  let n = [{ y: 0.85, h: 1.55, r: 1.25 }, { y: 1.75, h: 1.35, r: 0.98 }, { y: 2.55, h: 1.25, r: 0.7 }], s = xi("#1f6b3c"), o = xi("#2f8f4a"), r = xi("#6cc35a"), l = 14;
  n.forEach((h, d) => {
    let u = new Oi(h.r, h.h, l, 3, !1), A = u.getAttribute("position");
    for (let M = 0; M < A.count; M++) {
      let b = A.getX(M), V = A.getY(M), S = A.getZ(M), w = Math.atan2(S, b), C = (V + h.h / 2) / h.h, E = 1 + 0.13 * Math.max(0, Math.sin(w * 7 + d * 1.3)) * (1 - C), q = 1 + 0.18 * Math.sin(C * Math.PI);
      A.setXYZ(M, b * E * q, V - (1 - C) * (1 - C) * 0.12 * Math.max(0, Math.sin(w * 7 + d * 1.3)), S * E * q);
    }
    u.translate(0, h.y + h.h / 2, 0), u.computeVertexNormals();
    let p = u.getAttribute("normal"), g = h.y + h.h * 0.35, m = new T(), f = new T();
    for (let M = 0; M < p.count; M++) m.set(p.getX(M), p.getY(M), p.getZ(M)), f.set(A.getX(M), A.getY(M) - g, A.getZ(M)).normalize(), m.lerp(f, 0.55).normalize(), p.setXYZ(M, m.x, m.y, m.z);
    let x = n[2].y + n[2].h;
    a.push(js(u, (M, b, V, S) => {
      let w = Ti.clamp((b - h.y) / h.h, 0, 1);
      S.copy(s).lerp(o, Math.min(1, w * 1.6)), S.lerp(r, Math.max(0, w - 0.55) * 0.9 + (M + V > 0.4 ? 0.06 : 0));
    }, (M) => Math.min(1, Math.max(0, (M - 0.6) / x)) ** 1.5));
  });
  let c = Pe(a, !1);
  return c.computeBoundingSphere(), c;
}
function iM() {
  let a = [], t = [[0, 0.35, 0, 0.5], [0.42, 0.28, 0.1, 0.38], [-0.4, 0.27, 0.05, 0.36], [0.05, 0.3, 0.36, 0.34], [0.1, 0.62, -0.05, 0.32]], e = xi("#2f8a3e"), i = xi("#8fd65a");
  for (let [n, s, o, r] of t) {
    let l = new qi(r, 1).scale(1, 0.85, 1).translate(n, s, o);
    a.push(js(l, (c, h, d, u) => u.copy(e).lerp(i, Ti.clamp(h / 0.9, 0, 1)), (c) => Math.min(1, c / 0.9) * 0.6));
  }
  return Pe(a, !1);
}
function nM(a, t) {
  let e = Ju(), i = fi({ vertexColors: !0 }, 0.07, "pine"), n = new ze(e, i, Math.max(1, a.length)), s = new vt(), o = new pe(), r = new T(), l = new T(), c = new lt();
  return a.forEach((h, d) => {
    l.set(h.x, 0, h.z), o.setFromAxisAngle(Xt.DEFAULT_UP, h.rot), r.set(h.s, h.s * (0.92 + d * 37 % 10 * 0.02), h.s), s.compose(l, o, r), n.setMatrixAt(d, s);
    let u = h.hue ?? 0;
    n.setColorAt(d, c.setRGB(1 + u * 0.06, 1 + u * 0.04, 1 - u * 0.05));
  }), n.count = a.length, n.castShadow = !0, n.receiveShadow = !0, n.name = t, n.computeBoundingSphere(), n;
}
function vc(a) {
  let t = new ze(iM(), fi({ vertexColors: !0 }, 0.03, "bush"), Math.max(1, a.length)), e = new vt(), i = new pe(), n = new T(), s = new T();
  return a.forEach((o, r) => {
    s.set(o.x, campWoodlandY202(o.x, o.z), o.z), i.setFromAxisAngle(Xt.DEFAULT_UP, o.rot), n.setScalar(o.s), t.setMatrixAt(r, e.compose(s, i, n));
  }), t.count = a.length, t.castShadow = !0, t.receiveShadow = !0, t.name = "bushes", t.computeBoundingSphere(), t;
}
function sM(a, t) {
  let e = 3, i = () => (e = e * 16807 % 2147483647) / 2147483647, n = [], s = 0;
  for (; n.length < a && s < a * 40; ) {
    s++;
    let o = (i() - 0.5) * 64, r = (i() - 0.5) * 60 - 4, l = Math.max(Math.abs(o), Math.abs(r));
    if (l < 10.1 + i() * 1.2 || Math.abs(o) < 3.2 && r < -11 || r > 7.5 && Math.abs(o) < 11 && r < 13.2 + i() * 1.5 || o > 6 && r > 4 && Math.abs((o - 6.4) * 0.6 - (r - 4) * 0.62) < 2.6 || t.some((h) => (o - h.x) ** 2 + (r - h.z) ** 2 < h.r * h.r)) continue;
    let c = 1.95;
    n.some((h) => (h.x - o) ** 2 + (h.z - r) ** 2 < c * c) || n.push({ x: o, z: r, s: 0.95 + i() * 0.6 + Math.min(0.5, (l - 12) * 0.03), rot: i() * 6.28, hue: i() * 2 - 1 });
  }
  return n;
}
function aM() {
  let a = [], t = new Ve(0.1, 0.16, 0.9, 7, 1).translate(0, 0.45, 0), e = xi("#6a3a1e");
  a.push(js(t, (l, c, h, d) => d.copy(e), () => 0));
  let i = xi("#123f26"), n = xi("#1d5a34"), s = xi("#3c8346"), o = 5;
  for (let l = 0; l < o; l++) {
    let c = l / o, h = 1.05 * (1 - c * 0.78), d = 1.25 - c * 0.25, u = 0.55 + l * 0.78, A = new Oi(h, d, 10, 2, !1), p = A.getAttribute("position");
    for (let m = 0; m < p.count; m++) {
      let f = p.getX(m), x = p.getY(m), M = p.getZ(m), b = Math.atan2(M, f), V = (x + d / 2) / d, S = 1 + 0.16 * Math.max(0, Math.sin(b * 5 + l * 2.1)) * (1 - V);
      p.setXYZ(m, f * S, x - (1 - V) * 0.1 * Math.max(0, Math.sin(b * 5 + l * 2.1)), M * S);
    }
    A.translate(0, u + d / 2, 0), A.computeVertexNormals();
    let g = 0.55 + o * 0.78 + 1;
    a.push(js(A, (m, f, x, M) => {
      let b = Ti.clamp((f - u) / d, 0, 1);
      M.copy(i).lerp(n, Math.min(1, b * 1.4)).lerp(s, Math.max(0, b - 0.6) * 0.8 + (m + x > 0.3 ? 0.05 : 0));
    }, (m) => Math.min(1, Math.max(0, (m - 0.5) / g)) ** 1.5));
  }
  let r = Pe(a, !1);
  return r.computeBoundingSphere(), r;
}
function Zu(a, t) {
  let e = new ze(aM(), fi({ vertexColors: !0 }, 0.05, "spruce"), Math.max(1, a.length)), i = new vt(), n = new pe(), s = new T(), o = new T();
  return a.forEach((r, l) => {
    o.set(r.x, campSpruceY201(r.x, r.z), r.z), n.setFromAxisAngle(Xt.DEFAULT_UP, r.rot), s.set(r.s, r.s * (1 + l * 53 % 10 * 0.03), r.s), e.setMatrixAt(l, i.compose(o, n, s));
  }), e.count = a.length, e.castShadow = !0, e.receiveShadow = !0, e.name = t, e.computeBoundingSphere(), e;
}
function oM() {
  let a = [], t = xi("#2c6a2e"), e = xi("#7cbf4a"), i = 7;
  for (let n = 0; n < i; n++) {
    let s = n / i * Math.PI * 2 + n % 2 * 0.3, o = 0.55 + n % 3 * 0.08, r = new Zi(0.16, o, 1, 5), l = r.getAttribute("position");
    for (let c = 0; c < l.count; c++) {
      let h = l.getX(c), d = l.getY(c) + o / 2, u = d / o, A = Math.sin(Math.PI * Math.min(1, u * 1.15)) * (1 - u * 0.3), p = d * 0.85, g = Math.sin(u * Math.PI * 0.75) * o * 0.55;
      l.setXYZ(c, h * A, g, p);
    }
    r.rotateY(s), r.computeVertexNormals(), a.push(js(r, (c, h, d, u) => u.copy(t).lerp(e, Ti.clamp(h / 0.35, 0, 1)), (c) => Math.min(1, c / 0.35) * 0.7));
  }
  return Pe(a, !1);
}
function Xu(a) {
  let t = fi({ vertexColors: !0, side: oi }, 0.05, "fern"), e = new ze(oM(), t, Math.max(1, a.length)), i = new vt(), n = new pe(), s = new T(), o = new T();
  return a.forEach((r, l) => e.setMatrixAt(l, i.compose(o.set(r.x, campWoodlandY202(r.x, r.z), r.z), n.setFromAxisAngle(Xt.DEFAULT_UP, r.rot), s.setScalar(r.s)))), e.count = a.length, e.receiveShadow = !0, e.castShadow = !1, e.name = "ferns", e.computeBoundingSphere(), e;
}
var Aa = new T();
function Vi(a, t, e, i, n, s) {
  let o = 2 * Math.PI * n / 4, r = Math.max(s - 2 * n, 0), l = Math.PI / 4;
  Aa.copy(t), Aa[i] = 0, Aa.normalize();
  let c = 0.5 * o / (o + r), h = 1 - Aa.angleTo(a) / l;
  return Math.sign(Aa[e]) === 1 ? h * c : r / (o + r) + c + c * (1 - h);
}
var lM = class extends Mi {
  constructor(t = 1, e = 1, i = 1, n = 2, s = 0.1) {
    if (n = n * 2 + 1, s = Math.min(t / 2, e / 2, i / 2, s), super(1, 1, 1, n, n, n), n === 1) return;
    let o = this.toNonIndexed();
    this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
    let r = new T(), l = new T(), c = new T(t, e, i).divideScalar(2).subScalar(s), h = this.attributes.position.array, d = this.attributes.normal.array, u = this.attributes.uv.array, A = h.length / 6, p = new T(), g = 0.5 / n;
    for (let m = 0, f = 0; m < h.length; m += 3, f += 2) switch (r.fromArray(h, m), l.copy(r), l.x -= Math.sign(l.x) * g, l.y -= Math.sign(l.y) * g, l.z -= Math.sign(l.z) * g, l.normalize(), h[m + 0] = c.x * Math.sign(r.x) + l.x * s, h[m + 1] = c.y * Math.sign(r.y) + l.y * s, h[m + 2] = c.z * Math.sign(r.z) + l.z * s, d[m + 0] = l.x, d[m + 1] = l.y, d[m + 2] = l.z, Math.floor(m / A)) {
      case 0:
        p.set(1, 0, 0), u[f + 0] = Vi(p, l, "z", "y", s, i), u[f + 1] = 1 - Vi(p, l, "y", "z", s, e);
        break;
      case 1:
        p.set(-1, 0, 0), u[f + 0] = 1 - Vi(p, l, "z", "y", s, i), u[f + 1] = 1 - Vi(p, l, "y", "z", s, e);
        break;
      case 2:
        p.set(0, 1, 0), u[f + 0] = 1 - Vi(p, l, "x", "z", s, t), u[f + 1] = Vi(p, l, "z", "x", s, i);
        break;
      case 3:
        p.set(0, -1, 0), u[f + 0] = 1 - Vi(p, l, "x", "z", s, t), u[f + 1] = 1 - Vi(p, l, "z", "x", s, i);
        break;
      case 4:
        p.set(0, 0, 1), u[f + 0] = 1 - Vi(p, l, "x", "y", s, t), u[f + 1] = 1 - Vi(p, l, "y", "x", s, e);
        break;
      case 5:
        p.set(0, 0, -1), u[f + 0] = Vi(p, l, "x", "y", s, t), u[f + 1] = 1 - Vi(p, l, "y", "x", s, e);
        break;
    }
  }
}, cM = class extends ea {
  constructor(t) {
    super(t), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
      return new fM(e);
    }), this.register(function(e) {
      return new pM(e);
    }), this.register(function(e) {
      return new VM(e);
    }), this.register(function(e) {
      return new yM(e);
    }), this.register(function(e) {
      return new wM(e);
    }), this.register(function(e) {
      return new gM(e);
    }), this.register(function(e) {
      return new xM(e);
    }), this.register(function(e) {
      return new bM(e);
    }), this.register(function(e) {
      return new MM(e);
    }), this.register(function(e) {
      return new AM(e);
    }), this.register(function(e) {
      return new qM(e);
    }), this.register(function(e) {
      return new mM(e);
    }), this.register(function(e) {
      return new SM(e);
    }), this.register(function(e) {
      return new EM(e);
    }), this.register(function(e) {
      return new dM(e);
    }), this.register(function(e) {
      return new vM(e);
    }), this.register(function(e) {
      return new TM(e);
    });
  }
  load(t, e, i, n) {
    let s = this, o;
    if (this.resourcePath !== "") o = this.resourcePath;
    else if (this.path !== "") {
      let c = ya.extractUrlBase(t);
      o = ya.resolveURL(c, this.path);
    } else o = ya.extractUrlBase(t);
    this.manager.itemStart(t);
    let r = function(c) {
      n ? n(c) : console.error(c), s.manager.itemError(t), s.manager.itemEnd(t);
    }, l = new Wu(this.manager);
    l.setPath(this.path), l.setResponseType("arraybuffer"), l.setRequestHeader(this.requestHeader), l.setWithCredentials(this.withCredentials), l.load(t, function(c) {
      try {
        s.parse(c, o, function(h) {
          e(h), s.manager.itemEnd(t);
        }, r);
      } catch (h) {
        r(h);
      }
    }, i, r);
  }
  setDRACOLoader(t) {
    return this.dracoLoader = t, this;
  }
  setKTX2Loader(t) {
    return this.ktx2Loader = t, this;
  }
  setMeshoptDecoder(t) {
    return this.meshoptDecoder = t, this;
  }
  register(t) {
    return this.pluginCallbacks.indexOf(t) === -1 && this.pluginCallbacks.push(t), this;
  }
  unregister(t) {
    return this.pluginCallbacks.indexOf(t) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t), 1), this;
  }
  parse(t, e, i, n) {
    let s, o = {}, r = {}, l = new TextDecoder();
    if (typeof t == "string") s = JSON.parse(t);
    else if (t instanceof ArrayBuffer) if (l.decode(new Uint8Array(t, 0, 4)) === _u) {
      try {
        o[ae.KHR_BINARY_GLTF] = new CM(t);
      } catch (d) {
        n && n(d);
        return;
      }
      s = JSON.parse(o[ae.KHR_BINARY_GLTF].content);
    } else s = JSON.parse(l.decode(t));
    else s = t;
    if (s.asset === void 0 || s.asset.version[0] < 2) {
      n && n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    let c = new GM(s, { path: e || this.resourcePath || "", crossOrigin: this.crossOrigin, requestHeader: this.requestHeader, manager: this.manager, ktx2Loader: this.ktx2Loader, meshoptDecoder: this.meshoptDecoder });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let h = 0; h < this.pluginCallbacks.length; h++) {
      let d = this.pluginCallbacks[h](c);
      d.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), r[d.name] = d, o[d.name] = !0;
    }
    if (s.extensionsUsed) for (let h = 0; h < s.extensionsUsed.length; ++h) {
      let d = s.extensionsUsed[h], u = s.extensionsRequired || [];
      switch (d) {
        case ae.KHR_MATERIALS_UNLIT:
          o[d] = new uM();
          break;
        case ae.KHR_DRACO_MESH_COMPRESSION:
          o[d] = new kM(s, this.dracoLoader);
          break;
        case ae.KHR_TEXTURE_TRANSFORM:
          o[d] = new RM();
          break;
        case ae.KHR_MESH_QUANTIZATION:
          o[d] = new BM();
          break;
        default:
          u.indexOf(d) >= 0 && r[d] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + d + '".');
      }
    }
    c.setExtensions(o), c.setPlugins(r), c.parse(i, n);
  }
  parseAsync(t, e) {
    let i = this;
    return new Promise(function(n, s) {
      i.parse(t, e, n, s);
    });
  }
};
function hM() {
  let a = {};
  return { get: function(t) {
    return a[t];
  }, add: function(t, e) {
    a[t] = e;
  }, remove: function(t) {
    delete a[t];
  }, removeAll: function() {
    a = {};
  } };
}
var ae = { KHR_BINARY_GLTF: "KHR_binary_glTF", KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression", KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual", KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat", KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion", KHR_MATERIALS_IOR: "KHR_materials_ior", KHR_MATERIALS_SHEEN: "KHR_materials_sheen", KHR_MATERIALS_SPECULAR: "KHR_materials_specular", KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission", KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence", KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy", KHR_MATERIALS_UNLIT: "KHR_materials_unlit", KHR_MATERIALS_VOLUME: "KHR_materials_volume", KHR_TEXTURE_BASISU: "KHR_texture_basisu", KHR_TEXTURE_TRANSFORM: "KHR_texture_transform", KHR_MESH_QUANTIZATION: "KHR_mesh_quantization", KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength", EXT_MATERIALS_BUMP: "EXT_materials_bump", EXT_TEXTURE_WEBP: "EXT_texture_webp", EXT_TEXTURE_AVIF: "EXT_texture_avif", EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression", EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing" }, dM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    let t = this.parser, e = this.parser.json.nodes || [];
    for (let i = 0, n = e.length; i < n; i++) {
      let s = e[i];
      s.extensions && s.extensions[this.name] && s.extensions[this.name].light !== void 0 && t._addNodeRef(this.cache, s.extensions[this.name].light);
    }
  }
  _loadLight(t) {
    let e = this.parser, i = "light:" + t, n = e.cache.get(i);
    if (n) return n;
    let s = e.json, l = ((s.extensions && s.extensions[this.name] || {}).lights || [])[t], c, h = new lt(16777215);
    l.color !== void 0 && h.setRGB(l.color[0], l.color[1], l.color[2], li);
    let d = l.range !== void 0 ? l.range : 0;
    switch (l.type) {
      case "directional":
        c = new Ku(h), c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      case "point":
        c = new Rb(h), c.distance = d;
        break;
      case "spot":
        c = new Cb(h), c.distance = d, l.spot = l.spot || {}, l.spot.innerConeAngle = l.spot.innerConeAngle !== void 0 ? l.spot.innerConeAngle : 0, l.spot.outerConeAngle = l.spot.outerConeAngle !== void 0 ? l.spot.outerConeAngle : Math.PI / 4, c.angle = l.spot.outerConeAngle, c.penumbra = 1 - l.spot.innerConeAngle / l.spot.outerConeAngle, c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + l.type);
    }
    return c.position.set(0, 0, 0), c.decay = 2, dn(c, l), l.intensity !== void 0 && (c.intensity = l.intensity), c.name = e.createUniqueName(l.name || "light_" + t), n = Promise.resolve(c), e.cache.add(i, n), n;
  }
  getDependency(t, e) {
    if (t === "light") return this._loadLight(e);
  }
  createNodeAttachment(t) {
    let e = this, i = this.parser, s = i.json.nodes[t], r = (s.extensions && s.extensions[this.name] || {}).light;
    return r === void 0 ? null : this._loadLight(r).then(function(l) {
      return i._getNodeRef(e.cache, r, l);
    });
  }
}, uM = class {
  constructor() {
    this.name = ae.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return we;
  }
  extendParams(t, e, i) {
    let n = [];
    t.color = new lt(1, 1, 1), t.opacity = 1;
    let s = e.pbrMetallicRoughness;
    if (s) {
      if (Array.isArray(s.baseColorFactor)) {
        let o = s.baseColorFactor;
        t.color.setRGB(o[0], o[1], o[2], li), t.opacity = o[3];
      }
      s.baseColorTexture !== void 0 && n.push(i.assignTexture(t, "map", s.baseColorTexture, Qe));
    }
    return Promise.all(n);
  }
}, AM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(t, e) {
    let n = this.parser.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = n.extensions[this.name].emissiveStrength;
    return s !== void 0 && (e.emissiveIntensity = s), Promise.resolve();
  }
}, fM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    if (o.clearcoatFactor !== void 0 && (e.clearcoat = o.clearcoatFactor), o.clearcoatTexture !== void 0 && s.push(i.assignTexture(e, "clearcoatMap", o.clearcoatTexture)), o.clearcoatRoughnessFactor !== void 0 && (e.clearcoatRoughness = o.clearcoatRoughnessFactor), o.clearcoatRoughnessTexture !== void 0 && s.push(i.assignTexture(e, "clearcoatRoughnessMap", o.clearcoatRoughnessTexture)), o.clearcoatNormalTexture !== void 0 && (s.push(i.assignTexture(e, "clearcoatNormalMap", o.clearcoatNormalTexture)), o.clearcoatNormalTexture.scale !== void 0)) {
      let r = o.clearcoatNormalTexture.scale;
      e.clearcoatNormalScale = new te(r, r);
    }
    return Promise.all(s);
  }
}, pM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let n = this.parser.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = n.extensions[this.name];
    return e.dispersion = s.dispersion !== void 0 ? s.dispersion : 0, Promise.resolve();
  }
}, mM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    return o.iridescenceFactor !== void 0 && (e.iridescence = o.iridescenceFactor), o.iridescenceTexture !== void 0 && s.push(i.assignTexture(e, "iridescenceMap", o.iridescenceTexture)), o.iridescenceIor !== void 0 && (e.iridescenceIOR = o.iridescenceIor), e.iridescenceThicknessRange === void 0 && (e.iridescenceThicknessRange = [100, 400]), o.iridescenceThicknessMinimum !== void 0 && (e.iridescenceThicknessRange[0] = o.iridescenceThicknessMinimum), o.iridescenceThicknessMaximum !== void 0 && (e.iridescenceThicknessRange[1] = o.iridescenceThicknessMaximum), o.iridescenceThicknessTexture !== void 0 && s.push(i.assignTexture(e, "iridescenceThicknessMap", o.iridescenceThicknessTexture)), Promise.all(s);
  }
}, gM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [];
    e.sheenColor = new lt(0, 0, 0), e.sheenRoughness = 0, e.sheen = 1;
    let o = n.extensions[this.name];
    if (o.sheenColorFactor !== void 0) {
      let r = o.sheenColorFactor;
      e.sheenColor.setRGB(r[0], r[1], r[2], li);
    }
    return o.sheenRoughnessFactor !== void 0 && (e.sheenRoughness = o.sheenRoughnessFactor), o.sheenColorTexture !== void 0 && s.push(i.assignTexture(e, "sheenColorMap", o.sheenColorTexture, Qe)), o.sheenRoughnessTexture !== void 0 && s.push(i.assignTexture(e, "sheenRoughnessMap", o.sheenRoughnessTexture)), Promise.all(s);
  }
}, xM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    return o.transmissionFactor !== void 0 && (e.transmission = o.transmissionFactor), o.transmissionTexture !== void 0 && s.push(i.assignTexture(e, "transmissionMap", o.transmissionTexture)), Promise.all(s);
  }
}, bM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    e.thickness = o.thicknessFactor !== void 0 ? o.thicknessFactor : 0, o.thicknessTexture !== void 0 && s.push(i.assignTexture(e, "thicknessMap", o.thicknessTexture)), e.attenuationDistance = o.attenuationDistance || 1 / 0;
    let r = o.attenuationColor || [1, 1, 1];
    return e.attenuationColor = new lt().setRGB(r[0], r[1], r[2], li), Promise.all(s);
  }
}, MM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_IOR;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let n = this.parser.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = n.extensions[this.name];
    return e.ior = s.ior !== void 0 ? s.ior : 1.5, Promise.resolve();
  }
}, qM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    e.specularIntensity = o.specularFactor !== void 0 ? o.specularFactor : 1, o.specularTexture !== void 0 && s.push(i.assignTexture(e, "specularIntensityMap", o.specularTexture));
    let r = o.specularColorFactor || [1, 1, 1];
    return e.specularColor = new lt().setRGB(r[0], r[1], r[2], li), o.specularColorTexture !== void 0 && s.push(i.assignTexture(e, "specularColorMap", o.specularColorTexture, Qe)), Promise.all(s);
  }
}, EM = class {
  constructor(t) {
    this.parser = t, this.name = ae.EXT_MATERIALS_BUMP;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    return e.bumpScale = o.bumpFactor !== void 0 ? o.bumpFactor : 1, o.bumpTexture !== void 0 && s.push(i.assignTexture(e, "bumpMap", o.bumpTexture)), Promise.all(s);
  }
}, SM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(t) {
    let i = this.parser.json.materials[t];
    return !i.extensions || !i.extensions[this.name] ? null : Xi;
  }
  extendMaterialParams(t, e) {
    let i = this.parser, n = i.json.materials[t];
    if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
    let s = [], o = n.extensions[this.name];
    return o.anisotropyStrength !== void 0 && (e.anisotropy = o.anisotropyStrength), o.anisotropyRotation !== void 0 && (e.anisotropyRotation = o.anisotropyRotation), o.anisotropyTexture !== void 0 && s.push(i.assignTexture(e, "anisotropyMap", o.anisotropyTexture)), Promise.all(s);
  }
}, VM = class {
  constructor(t) {
    this.parser = t, this.name = ae.KHR_TEXTURE_BASISU;
  }
  loadTexture(t) {
    let e = this.parser, i = e.json, n = i.textures[t];
    if (!n.extensions || !n.extensions[this.name]) return null;
    let s = n.extensions[this.name], o = e.options.ktx2Loader;
    if (!o) {
      if (i.extensionsRequired && i.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return e.loadTextureImage(t, s.source, o);
  }
}, yM = class {
  constructor(t) {
    this.parser = t, this.name = ae.EXT_TEXTURE_WEBP, this.isSupported = null;
  }
  loadTexture(t) {
    let e = this.name, i = this.parser, n = i.json, s = n.textures[t];
    if (!s.extensions || !s.extensions[e]) return null;
    let o = s.extensions[e], r = n.images[o.source], l = i.textureLoader;
    if (r.uri) {
      let c = i.options.manager.getHandler(r.uri);
      c !== null && (l = c);
    }
    return this.detectSupport().then(function(c) {
      if (c) return i.loadTextureImage(t, o.source, l);
      if (n.extensionsRequired && n.extensionsRequired.indexOf(e) >= 0) throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
      return i.loadTexture(t);
    });
  }
  detectSupport() {
    return this.isSupported || (this.isSupported = new Promise(function(t) {
      let e = new Image();
      e.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", e.onload = e.onerror = function() {
        t(e.height === 1);
      };
    })), this.isSupported;
  }
}, wM = class {
  constructor(t) {
    this.parser = t, this.name = ae.EXT_TEXTURE_AVIF, this.isSupported = null;
  }
  loadTexture(t) {
    let e = this.name, i = this.parser, n = i.json, s = n.textures[t];
    if (!s.extensions || !s.extensions[e]) return null;
    let o = s.extensions[e], r = n.images[o.source], l = i.textureLoader;
    if (r.uri) {
      let c = i.options.manager.getHandler(r.uri);
      c !== null && (l = c);
    }
    return this.detectSupport().then(function(c) {
      if (c) return i.loadTextureImage(t, o.source, l);
      if (n.extensionsRequired && n.extensionsRequired.indexOf(e) >= 0) throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
      return i.loadTexture(t);
    });
  }
  detectSupport() {
    return this.isSupported || (this.isSupported = new Promise(function(t) {
      let e = new Image();
      e.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=", e.onload = e.onerror = function() {
        t(e.height === 1);
      };
    })), this.isSupported;
  }
}, vM = class {
  constructor(t) {
    this.name = ae.EXT_MESHOPT_COMPRESSION, this.parser = t;
  }
  loadBufferView(t) {
    let e = this.parser.json, i = e.bufferViews[t];
    if (i.extensions && i.extensions[this.name]) {
      let n = i.extensions[this.name], s = this.parser.getDependency("buffer", n.buffer), o = this.parser.options.meshoptDecoder;
      if (!o || !o.supported) {
        if (e.extensionsRequired && e.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return s.then(function(r) {
        let l = n.byteOffset || 0, c = n.byteLength || 0, h = n.count, d = n.byteStride, u = new Uint8Array(r, l, c);
        return o.decodeGltfBufferAsync ? o.decodeGltfBufferAsync(h, d, u, n.mode, n.filter).then(function(A) {
          return A.buffer;
        }) : o.ready.then(function() {
          let A = new ArrayBuffer(h * d);
          return o.decodeGltfBuffer(new Uint8Array(A), h, d, u, n.mode, n.filter), A;
        });
      });
    } else return null;
  }
}, TM = class {
  constructor(t) {
    this.name = ae.EXT_MESH_GPU_INSTANCING, this.parser = t;
  }
  createNodeMesh(t) {
    let e = this.parser.json, i = e.nodes[t];
    if (!i.extensions || !i.extensions[this.name] || i.mesh === void 0) return null;
    let n = e.meshes[i.mesh];
    for (let c of n.primitives) if (c.mode !== wi.TRIANGLES && c.mode !== wi.TRIANGLE_STRIP && c.mode !== wi.TRIANGLE_FAN && c.mode !== void 0) return null;
    let o = i.extensions[this.name].attributes, r = [], l = {};
    for (let c in o) r.push(this.parser.getDependency("accessor", o[c]).then((h) => (l[c] = h, l[c])));
    return r.length < 1 ? null : (r.push(this.parser.createNodeMesh(t)), Promise.all(r).then((c) => {
      let h = c.pop(), d = h.isGroup ? h.children : [h], u = c[0].count, A = [];
      for (let p of d) {
        let g = new vt(), m = new T(), f = new pe(), x = new T(1, 1, 1), M = new ze(p.geometry, p.material, u);
        for (let b = 0; b < u; b++) l.TRANSLATION && m.fromBufferAttribute(l.TRANSLATION, b), l.ROTATION && f.fromBufferAttribute(l.ROTATION, b), l.SCALE && x.fromBufferAttribute(l.SCALE, b), M.setMatrixAt(b, g.compose(m, f, x));
        for (let b in l) if (b === "_COLOR_0") {
          let V = l[b];
          M.instanceColor = new Ql(V.array, V.itemSize, V.normalized);
        } else b !== "TRANSLATION" && b !== "ROTATION" && b !== "SCALE" && p.geometry.setAttribute(b, l[b]);
        Xt.prototype.copy.call(M, p), this.parser.assignFinalMaterial(M), A.push(M);
      }
      return h.isGroup ? (h.clear(), h.add(...A), h) : A[0];
    }));
  }
}, _u = "glTF", fa = 12, pd = { JSON: 1313821514, BIN: 5130562 }, CM = class {
  constructor(t) {
    this.name = ae.KHR_BINARY_GLTF, this.content = null, this.body = null;
    let e = new DataView(t, 0, fa), i = new TextDecoder();
    if (this.header = { magic: i.decode(new Uint8Array(t.slice(0, 4))), version: e.getUint32(4, !0), length: e.getUint32(8, !0) }, this.header.magic !== _u) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    let n = this.header.length - fa, s = new DataView(t, fa), o = 0;
    for (; o < n; ) {
      let r = s.getUint32(o, !0);
      o += 4;
      let l = s.getUint32(o, !0);
      if (o += 4, l === pd.JSON) {
        let c = new Uint8Array(t, fa + o, r);
        this.content = i.decode(c);
      } else if (l === pd.BIN) {
        let c = fa + o;
        this.body = t.slice(c, c + r);
      }
      o += r;
    }
    if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}, kM = class {
  constructor(t, e) {
    if (!e) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = ae.KHR_DRACO_MESH_COMPRESSION, this.json = t, this.dracoLoader = e, this.dracoLoader.preload();
  }
  decodePrimitive(t, e) {
    let i = this.json, n = this.dracoLoader, s = t.extensions[this.name].bufferView, o = t.extensions[this.name].attributes, r = {}, l = {}, c = {};
    for (let h in o) {
      let d = Yl[h] || h.toLowerCase();
      r[d] = o[h];
    }
    for (let h in t.attributes) {
      let d = Yl[h] || h.toLowerCase();
      if (o[h] !== void 0) {
        let u = i.accessors[t.attributes[h]], A = Us[u.componentType];
        c[d] = A.name, l[d] = u.normalized === !0;
      }
    }
    return e.getDependency("bufferView", s).then(function(h) {
      return new Promise(function(d, u) {
        n.decodeDracoFile(h, function(A) {
          for (let p in A.attributes) {
            let g = A.attributes[p], m = l[p];
            m !== void 0 && (g.normalized = m);
          }
          d(A);
        }, r, c, li, u);
      });
    });
  }
}, RM = class {
  constructor() {
    this.name = ae.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(t, e) {
    return (e.texCoord === void 0 || e.texCoord === t.channel) && e.offset === void 0 && e.rotation === void 0 && e.scale === void 0 || (t = t.clone(), e.texCoord !== void 0 && (t.channel = e.texCoord), e.offset !== void 0 && t.offset.fromArray(e.offset), e.rotation !== void 0 && (t.rotation = e.rotation), e.scale !== void 0 && t.repeat.fromArray(e.scale), t.needsUpdate = !0), t;
  }
}, BM = class {
  constructor() {
    this.name = ae.KHR_MESH_QUANTIZATION;
  }
}, $u = class extends Da {
  constructor(t, e, i, n) {
    super(t, e, i, n);
  }
  copySampleValue_(t) {
    let e = this.resultBuffer, i = this.sampleValues, n = this.valueSize, s = t * n * 3 + n;
    for (let o = 0; o !== n; o++) e[o] = i[s + o];
    return e;
  }
  interpolate_(t, e, i, n) {
    let s = this.resultBuffer, o = this.sampleValues, r = this.valueSize, l = r * 2, c = r * 3, h = n - e, d = (i - e) / h, u = d * d, A = u * d, p = t * c, g = p - c, m = -2 * A + 3 * u, f = A - u, x = 1 - m, M = f - u + d;
    for (let b = 0; b !== r; b++) {
      let V = o[g + b + r], S = o[g + b + l] * h, w = o[p + b + r], C = o[p + b] * h;
      s[b] = x * V + M * S + m * w + f * C;
    }
    return s;
  }
}, IM = new pe(), DM = class extends $u {
  interpolate_(t, e, i, n) {
    let s = super.interpolate_(t, e, i, n);
    return IM.fromArray(s).normalize().toArray(s), s;
  }
}, wi = { POINTS: 0, LINES: 1, LINE_LOOP: 2, LINE_STRIP: 3, TRIANGLES: 4, TRIANGLE_STRIP: 5, TRIANGLE_FAN: 6 }, Us = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, md = { 9728: ri, 9729: bi, 9984: du, 9985: To, 9986: ma, 9987: un }, gd = { 33071: kn, 33648: No, 10497: Ps }, Qr = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 }, Yl = { POSITION: "position", NORMAL: "normal", TANGENT: "tangent", TEXCOORD_0: "uv", TEXCOORD_1: "uv1", TEXCOORD_2: "uv2", TEXCOORD_3: "uv3", COLOR_0: "color", WEIGHTS_0: "skinWeight", JOINTS_0: "skinIndex" }, vn = { scale: "scale", translation: "position", rotation: "quaternion", weights: "morphTargetInfluences" }, UM = { CUBICSPLINE: void 0, LINEAR: Ca, STEP: Ta }, Gr = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
function LM(a) {
  return a.DefaultMaterial === void 0 && (a.DefaultMaterial = new Ue({ color: 16777215, emissive: 0, metalness: 1, roughness: 1, transparent: !1, depthTest: !0, side: mn })), a.DefaultMaterial;
}
function Qn(a, t, e) {
  for (let i in e.extensions) a[i] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[i] = e.extensions[i]);
}
function dn(a, t) {
  t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(a.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function FM(a, t, e) {
  let i = !1, n = !1, s = !1;
  for (let c = 0, h = t.length; c < h; c++) {
    let d = t[c];
    if (d.POSITION !== void 0 && (i = !0), d.NORMAL !== void 0 && (n = !0), d.COLOR_0 !== void 0 && (s = !0), i && n && s) break;
  }
  if (!i && !n && !s) return Promise.resolve(a);
  let o = [], r = [], l = [];
  for (let c = 0, h = t.length; c < h; c++) {
    let d = t[c];
    if (i) {
      let u = d.POSITION !== void 0 ? e.getDependency("accessor", d.POSITION) : a.attributes.position;
      o.push(u);
    }
    if (n) {
      let u = d.NORMAL !== void 0 ? e.getDependency("accessor", d.NORMAL) : a.attributes.normal;
      r.push(u);
    }
    if (s) {
      let u = d.COLOR_0 !== void 0 ? e.getDependency("accessor", d.COLOR_0) : a.attributes.color;
      l.push(u);
    }
  }
  return Promise.all([Promise.all(o), Promise.all(r), Promise.all(l)]).then(function(c) {
    let h = c[0], d = c[1], u = c[2];
    return i && (a.morphAttributes.position = h), n && (a.morphAttributes.normal = d), s && (a.morphAttributes.color = u), a.morphTargetsRelative = !0, a;
  });
}
function zM(a, t) {
  if (a.updateMorphTargets(), t.weights !== void 0) for (let e = 0, i = t.weights.length; e < i; e++) a.morphTargetInfluences[e] = t.weights[e];
  if (t.extras && Array.isArray(t.extras.targetNames)) {
    let e = t.extras.targetNames;
    if (a.morphTargetInfluences.length === e.length) {
      a.morphTargetDictionary = {};
      for (let i = 0, n = e.length; i < n; i++) a.morphTargetDictionary[e[i]] = i;
    } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function NM(a) {
  let t, e = a.extensions && a.extensions[ae.KHR_DRACO_MESH_COMPRESSION];
  if (e ? t = "draco:" + e.bufferView + ":" + e.indices + ":" + Or(e.attributes) : t = a.indices + ":" + Or(a.attributes) + ":" + a.mode, a.targets !== void 0) for (let i = 0, n = a.targets.length; i < n; i++) t += ":" + Or(a.targets[i]);
  return t;
}
function Or(a) {
  let t = "", e = Object.keys(a).sort();
  for (let i = 0, n = e.length; i < n; i++) t += e[i] + ":" + a[e[i]] + ";";
  return t;
}
function Wl(a) {
  switch (a) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function PM(a) {
  return a.search(/\.jpe?g($|\?)/i) > 0 || a.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : a.search(/\.webp($|\?)/i) > 0 || a.search(/^data\:image\/webp/) === 0 ? "image/webp" : a.search(/\.ktx2($|\?)/i) > 0 || a.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
var QM = new vt(), GM = class {
  constructor(t = {}, e = {}) {
    this.json = t, this.extensions = {}, this.plugins = {}, this.options = e, this.cache = new hM(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let i = !1, n = -1, s = !1, o = -1;
    if (typeof navigator < "u") {
      let r = navigator.userAgent;
      i = /^((?!chrome|android).)*safari/i.test(r) === !0;
      let l = r.match(/Version\/(\d+)/);
      n = i && l ? parseInt(l[1], 10) : -1, s = r.indexOf("Firefox") > -1, o = s ? r.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    typeof createImageBitmap > "u" || i && n < 17 || s && o < 98 ? this.textureLoader = new wb(this.options.manager) : this.textureLoader = new Ib(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new Wu(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
  }
  setExtensions(t) {
    this.extensions = t;
  }
  setPlugins(t) {
    this.plugins = t;
  }
  parse(t, e) {
    let i = this, n = this.json, s = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(o) {
      return o._markDefs && o._markDefs();
    }), Promise.all(this._invokeAll(function(o) {
      return o.beforeRoot && o.beforeRoot();
    })).then(function() {
      return Promise.all([i.getDependencies("scene"), i.getDependencies("animation"), i.getDependencies("camera")]);
    }).then(function(o) {
      let r = { scene: o[0][n.scene || 0], scenes: o[0], animations: o[1], cameras: o[2], asset: n.asset, parser: i, userData: {} };
      return Qn(s, r, n), dn(r, n), Promise.all(i._invokeAll(function(l) {
        return l.afterRoot && l.afterRoot(r);
      })).then(function() {
        for (let l of r.scenes) l.updateMatrixWorld();
        t(r);
      });
    }).catch(e);
  }
  _markDefs() {
    let t = this.json.nodes || [], e = this.json.skins || [], i = this.json.meshes || [];
    for (let n = 0, s = e.length; n < s; n++) {
      let o = e[n].joints;
      for (let r = 0, l = o.length; r < l; r++) t[o[r]].isBone = !0;
    }
    for (let n = 0, s = t.length; n < s; n++) {
      let o = t[n];
      o.mesh !== void 0 && (this._addNodeRef(this.meshCache, o.mesh), o.skin !== void 0 && (i[o.mesh].isSkinnedMesh = !0)), o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera);
    }
  }
  _addNodeRef(t, e) {
    e !== void 0 && (t.refs[e] === void 0 && (t.refs[e] = t.uses[e] = 0), t.refs[e]++);
  }
  _getNodeRef(t, e, i) {
    if (t.refs[e] <= 1) return i;
    let n = i.clone(), s = (o, r) => {
      let l = this.associations.get(o);
      l != null && this.associations.set(r, l);
      for (let [c, h] of o.children.entries()) s(h, r.children[c]);
    };
    return s(i, n), n.name += "_instance_" + t.uses[e]++, n;
  }
  _invokeOne(t) {
    let e = Object.values(this.plugins);
    e.push(this);
    for (let i = 0; i < e.length; i++) {
      let n = t(e[i]);
      if (n) return n;
    }
    return null;
  }
  _invokeAll(t) {
    let e = Object.values(this.plugins);
    e.unshift(this);
    let i = [];
    for (let n = 0; n < e.length; n++) {
      let s = t(e[n]);
      s && i.push(s);
    }
    return i;
  }
  getDependency(t, e) {
    let i = t + ":" + e, n = this.cache.get(i);
    if (!n) {
      switch (t) {
        case "scene":
          n = this.loadScene(e);
          break;
        case "node":
          n = this._invokeOne(function(s) {
            return s.loadNode && s.loadNode(e);
          });
          break;
        case "mesh":
          n = this._invokeOne(function(s) {
            return s.loadMesh && s.loadMesh(e);
          });
          break;
        case "accessor":
          n = this.loadAccessor(e);
          break;
        case "bufferView":
          n = this._invokeOne(function(s) {
            return s.loadBufferView && s.loadBufferView(e);
          });
          break;
        case "buffer":
          n = this.loadBuffer(e);
          break;
        case "material":
          n = this._invokeOne(function(s) {
            return s.loadMaterial && s.loadMaterial(e);
          });
          break;
        case "texture":
          n = this._invokeOne(function(s) {
            return s.loadTexture && s.loadTexture(e);
          });
          break;
        case "skin":
          n = this.loadSkin(e);
          break;
        case "animation":
          n = this._invokeOne(function(s) {
            return s.loadAnimation && s.loadAnimation(e);
          });
          break;
        case "camera":
          n = this.loadCamera(e);
          break;
        default:
          if (n = this._invokeOne(function(s) {
            return s != this && s.getDependency && s.getDependency(t, e);
          }), !n) throw new Error("Unknown type: " + t);
          break;
      }
      this.cache.add(i, n);
    }
    return n;
  }
  getDependencies(t) {
    let e = this.cache.get(t);
    if (!e) {
      let i = this, n = this.json[t + (t === "mesh" ? "es" : "s")] || [];
      e = Promise.all(n.map(function(s, o) {
        return i.getDependency(t, o);
      })), this.cache.add(t, e);
    }
    return e;
  }
  loadBuffer(t) {
    let e = this.json.buffers[t], i = this.fileLoader;
    if (e.type && e.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + e.type + " buffer type is not supported.");
    if (e.uri === void 0 && t === 0) return Promise.resolve(this.extensions[ae.KHR_BINARY_GLTF].body);
    let n = this.options;
    return new Promise(function(s, o) {
      i.load(ya.resolveURL(e.uri, n.path), s, void 0, function() {
        o(new Error('THREE.GLTFLoader: Failed to load buffer "' + e.uri + '".'));
      });
    });
  }
  loadBufferView(t) {
    let e = this.json.bufferViews[t];
    return this.getDependency("buffer", e.buffer).then(function(i) {
      let n = e.byteLength || 0, s = e.byteOffset || 0;
      return i.slice(s, s + n);
    });
  }
  loadAccessor(t) {
    let e = this, i = this.json, n = this.json.accessors[t];
    if (n.bufferView === void 0 && n.sparse === void 0) {
      let o = Qr[n.type], r = Us[n.componentType], l = n.normalized === !0, c = new r(n.count * o);
      return Promise.resolve(new re(c, o, l));
    }
    let s = [];
    return n.bufferView !== void 0 ? s.push(this.getDependency("bufferView", n.bufferView)) : s.push(null), n.sparse !== void 0 && (s.push(this.getDependency("bufferView", n.sparse.indices.bufferView)), s.push(this.getDependency("bufferView", n.sparse.values.bufferView))), Promise.all(s).then(function(o) {
      let r = o[0], l = Qr[n.type], c = Us[n.componentType], h = c.BYTES_PER_ELEMENT, d = h * l, u = n.byteOffset || 0, A = n.bufferView !== void 0 ? i.bufferViews[n.bufferView].byteStride : void 0, p = n.normalized === !0, g, m;
      if (A && A !== d) {
        let f = Math.floor(u / A), x = "InterleavedBuffer:" + n.bufferView + ":" + n.componentType + ":" + f + ":" + n.count, M = e.cache.get(x);
        M || (g = new c(r, f * A, n.count * A / h), M = new cb(g, A / h), e.cache.add(x, M)), m = new bc(M, l, u % A / h, p);
      } else r === null ? g = new c(n.count * l) : g = new c(r, u, n.count * l), m = new re(g, l, p);
      if (n.sparse !== void 0) {
        let f = Qr.SCALAR, x = Us[n.sparse.indices.componentType], M = n.sparse.indices.byteOffset || 0, b = n.sparse.values.byteOffset || 0, V = new x(o[1], M, n.sparse.count * f), S = new c(o[2], b, n.sparse.count * l);
        r !== null && (m = new re(m.array.slice(), m.itemSize, m.normalized)), m.normalized = !1;
        for (let w = 0, C = V.length; w < C; w++) {
          let E = V[w];
          if (m.setX(E, S[w * l]), l >= 2 && m.setY(E, S[w * l + 1]), l >= 3 && m.setZ(E, S[w * l + 2]), l >= 4 && m.setW(E, S[w * l + 3]), l >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        m.normalized = p;
      }
      return m;
    });
  }
  loadTexture(t) {
    let e = this.json, i = this.options, s = e.textures[t].source, o = e.images[s], r = this.textureLoader;
    if (o.uri) {
      let l = i.manager.getHandler(o.uri);
      l !== null && (r = l);
    }
    return this.loadTextureImage(t, s, r);
  }
  loadTextureImage(t, e, i) {
    let n = this, s = this.json, o = s.textures[t], r = s.images[e], l = (r.uri || r.bufferView) + ":" + o.sampler;
    if (this.textureCache[l]) return this.textureCache[l];
    let c = this.loadImageSource(e, i).then(function(h) {
      h.flipY = !1, h.name = o.name || r.name || "", h.name === "" && typeof r.uri == "string" && r.uri.startsWith("data:image/") === !1 && (h.name = r.uri);
      let u = (s.samplers || {})[o.sampler] || {};
      return h.magFilter = md[u.magFilter] || bi, h.minFilter = md[u.minFilter] || un, h.wrapS = gd[u.wrapS] || Ps, h.wrapT = gd[u.wrapT] || Ps, h.generateMipmaps = !h.isCompressedTexture && h.minFilter !== ri && h.minFilter !== bi, n.associations.set(h, { textures: t }), h;
    }).catch(function() {
      return null;
    });
    return this.textureCache[l] = c, c;
  }
  loadImageSource(t, e) {
    let i = this, n = this.json, s = this.options;
    if (this.sourceCache[t] !== void 0) return this.sourceCache[t].then((d) => d.clone());
    let o = n.images[t], r = self.URL || self.webkitURL, l = o.uri || "", c = !1;
    if (o.bufferView !== void 0) l = i.getDependency("bufferView", o.bufferView).then(function(d) {
      c = !0;
      let u = new Blob([d], { type: o.mimeType });
      return l = r.createObjectURL(u), l;
    });
    else if (o.uri === void 0) throw new Error("THREE.GLTFLoader: Image " + t + " is missing URI and bufferView");
    let h = Promise.resolve(l).then(function(d) {
      return new Promise(function(u, A) {
        let p = u;
        e.isImageBitmapLoader === !0 && (p = function(g) {
          let m = new We(g);
          m.needsUpdate = !0, u(m);
        }), e.load(ya.resolveURL(d, s.path), p, void 0, A);
      });
    }).then(function(d) {
      return c === !0 && r.revokeObjectURL(l), dn(d, o), d.userData.mimeType = o.mimeType || PM(o.uri), d;
    }).catch(function(d) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", l), d;
    });
    return this.sourceCache[t] = h, h;
  }
  assignTexture(t, e, i, n) {
    let s = this;
    return this.getDependency("texture", i.index).then(function(o) {
      if (!o) return null;
      if (i.texCoord !== void 0 && i.texCoord > 0 && (o = o.clone(), o.channel = i.texCoord), s.extensions[ae.KHR_TEXTURE_TRANSFORM]) {
        let r = i.extensions !== void 0 ? i.extensions[ae.KHR_TEXTURE_TRANSFORM] : void 0;
        if (r) {
          let l = s.associations.get(o);
          o = s.extensions[ae.KHR_TEXTURE_TRANSFORM].extendTexture(o, r), s.associations.set(o, l);
        }
      }
      return n !== void 0 && (o.colorSpace = n), t[e] = o, o;
    });
  }
  assignFinalMaterial(t) {
    let e = t.geometry, i = t.material, n = e.attributes.tangent === void 0, s = e.attributes.color !== void 0, o = e.attributes.normal === void 0;
    if (t.isPoints) {
      let r = "PointsMaterial:" + i.uuid, l = this.cache.get(r);
      l || (l = new Sc(), Ci.prototype.copy.call(l, i), l.color.copy(i.color), l.map = i.map, l.sizeAttenuation = !1, this.cache.add(r, l)), i = l;
    } else if (t.isLine) {
      let r = "LineBasicMaterial:" + i.uuid, l = this.cache.get(r);
      l || (l = new Pu(), Ci.prototype.copy.call(l, i), l.color.copy(i.color), l.map = i.map, this.cache.add(r, l)), i = l;
    }
    if (n || s || o) {
      let r = "ClonedMaterial:" + i.uuid + ":";
      n && (r += "derivative-tangents:"), s && (r += "vertex-colors:"), o && (r += "flat-shading:");
      let l = this.cache.get(r);
      l || (l = i.clone(), s && (l.vertexColors = !0), o && (l.flatShading = !0), n && (l.normalScale && (l.normalScale.y *= -1), l.clearcoatNormalScale && (l.clearcoatNormalScale.y *= -1)), this.cache.add(r, l), this.associations.set(l, this.associations.get(i))), i = l;
    }
    t.material = i;
  }
  getMaterialType() {
    return Ue;
  }
  loadMaterial(t) {
    let e = this, i = this.json, n = this.extensions, s = i.materials[t], o, r = {}, l = s.extensions || {}, c = [];
    if (l[ae.KHR_MATERIALS_UNLIT]) {
      let d = n[ae.KHR_MATERIALS_UNLIT];
      o = d.getMaterialType(), c.push(d.extendParams(r, s, e));
    } else {
      let d = s.pbrMetallicRoughness || {};
      if (r.color = new lt(1, 1, 1), r.opacity = 1, Array.isArray(d.baseColorFactor)) {
        let u = d.baseColorFactor;
        r.color.setRGB(u[0], u[1], u[2], li), r.opacity = u[3];
      }
      d.baseColorTexture !== void 0 && c.push(e.assignTexture(r, "map", d.baseColorTexture, Qe)), r.metalness = d.metallicFactor !== void 0 ? d.metallicFactor : 1, r.roughness = d.roughnessFactor !== void 0 ? d.roughnessFactor : 1, d.metallicRoughnessTexture !== void 0 && (c.push(e.assignTexture(r, "metalnessMap", d.metallicRoughnessTexture)), c.push(e.assignTexture(r, "roughnessMap", d.metallicRoughnessTexture))), o = this._invokeOne(function(u) {
        return u.getMaterialType && u.getMaterialType(t);
      }), c.push(Promise.all(this._invokeAll(function(u) {
        return u.extendMaterialParams && u.extendMaterialParams(t, r);
      })));
    }
    s.doubleSided === !0 && (r.side = oi);
    let h = s.alphaMode || Gr.OPAQUE;
    if (h === Gr.BLEND ? (r.transparent = !0, r.depthWrite = !1) : (r.transparent = !1, h === Gr.MASK && (r.alphaTest = s.alphaCutoff !== void 0 ? s.alphaCutoff : 0.5)), s.normalTexture !== void 0 && o !== we && (c.push(e.assignTexture(r, "normalMap", s.normalTexture)), r.normalScale = new te(1, 1), s.normalTexture.scale !== void 0)) {
      let d = s.normalTexture.scale;
      r.normalScale.set(d, d);
    }
    if (s.occlusionTexture !== void 0 && o !== we && (c.push(e.assignTexture(r, "aoMap", s.occlusionTexture)), s.occlusionTexture.strength !== void 0 && (r.aoMapIntensity = s.occlusionTexture.strength)), s.emissiveFactor !== void 0 && o !== we) {
      let d = s.emissiveFactor;
      r.emissive = new lt().setRGB(d[0], d[1], d[2], li);
    }
    return s.emissiveTexture !== void 0 && o !== we && c.push(e.assignTexture(r, "emissiveMap", s.emissiveTexture, Qe)), Promise.all(c).then(function() {
      let d = new o(r);
      return s.name && (d.name = s.name), dn(d, s), e.associations.set(d, { materials: t }), s.extensions && Qn(n, d, s), d;
    });
  }
  createUniqueName(t) {
    let e = be.sanitizeNodeName(t || "");
    return e in this.nodeNamesUsed ? e + "_" + ++this.nodeNamesUsed[e] : (this.nodeNamesUsed[e] = 0, e);
  }
  loadGeometries(t) {
    let e = this, i = this.extensions, n = this.primitiveCache;
    function s(r) {
      return i[ae.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r, e).then(function(l) {
        return xd(l, r, e);
      });
    }
    let o = [];
    for (let r = 0, l = t.length; r < l; r++) {
      let c = t[r], h = NM(c), d = n[h];
      if (d) o.push(d.promise);
      else {
        let u;
        c.extensions && c.extensions[ae.KHR_DRACO_MESH_COMPRESSION] ? u = s(c) : u = xd(new ke(), c, e), n[h] = { primitive: c, promise: u }, o.push(u);
      }
    }
    return Promise.all(o);
  }
  loadMesh(t) {
    let e = this, i = this.json, n = this.extensions, s = i.meshes[t], o = s.primitives, r = [];
    for (let l = 0, c = o.length; l < c; l++) {
      let h = o[l].material === void 0 ? LM(this.cache) : this.getDependency("material", o[l].material);
      r.push(h);
    }
    return r.push(e.loadGeometries(o)), Promise.all(r).then(function(l) {
      let c = l.slice(0, l.length - 1), h = l[l.length - 1], d = [];
      for (let A = 0, p = h.length; A < p; A++) {
        let g = h[A], m = o[A], f, x = c[A];
        if (m.mode === wi.TRIANGLES || m.mode === wi.TRIANGLE_STRIP || m.mode === wi.TRIANGLE_FAN || m.mode === void 0) f = s.isSkinnedMesh === !0 ? new Mc(g, x) : new Ft(g, x), f.isSkinnedMesh === !0 && f.normalizeSkinWeights(), m.mode === wi.TRIANGLE_STRIP ? f.geometry = fd(f.geometry, Eu) : m.mode === wi.TRIANGLE_FAN && (f.geometry = fd(f.geometry, zl));
        else if (m.mode === wi.LINES) f = new Ab(g, x);
        else if (m.mode === wi.LINE_STRIP) f = new Ec(g, x);
        else if (m.mode === wi.LINE_LOOP) f = new fb(g, x);
        else if (m.mode === wi.POINTS) f = new Qu(g, x);
        else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + m.mode);
        Object.keys(f.geometry.morphAttributes).length > 0 && zM(f, s), f.name = e.createUniqueName(s.name || "mesh_" + t), dn(f, s), m.extensions && Qn(n, f, m), e.assignFinalMaterial(f), d.push(f);
      }
      for (let A = 0, p = d.length; A < p; A++) e.associations.set(d[A], { meshes: t, primitives: A });
      if (d.length === 1) return s.extensions && Qn(n, d[0], s), d[0];
      let u = new rt();
      s.extensions && Qn(n, u, s), e.associations.set(u, { meshes: t });
      for (let A = 0, p = d.length; A < p; A++) u.add(d[A]);
      return u;
    });
  }
  loadCamera(t) {
    let e, i = this.json.cameras[t], n = i[i.type];
    if (!n) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return i.type === "perspective" ? e = new ai(Ti.radToDeg(n.yfov), n.aspectRatio || 1, n.znear || 1, n.zfar || 2e6) : i.type === "orthographic" && (e = new mc(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)), i.name && (e.name = this.createUniqueName(i.name)), dn(e, i), Promise.resolve(e);
  }
  loadSkin(t) {
    let e = this.json.skins[t], i = [];
    for (let n = 0, s = e.joints.length; n < s; n++) i.push(this._loadNodeShallow(e.joints[n]));
    return e.inverseBindMatrices !== void 0 ? i.push(this.getDependency("accessor", e.inverseBindMatrices)) : i.push(null), Promise.all(i).then(function(n) {
      let s = n.pop(), o = n, r = [], l = [];
      for (let c = 0, h = o.length; c < h; c++) {
        let d = o[c];
        if (d) {
          r.push(d);
          let u = new vt();
          s !== null && u.fromArray(s.array, c * 16), l.push(u);
        } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', e.joints[c]);
      }
      return new qc(r, l);
    });
  }
  loadAnimation(t) {
    let e = this.json, i = this, n = e.animations[t], s = n.name ? n.name : "animation_" + t, o = [], r = [], l = [], c = [], h = [];
    for (let d = 0, u = n.channels.length; d < u; d++) {
      let A = n.channels[d], p = n.samplers[A.sampler], g = A.target, m = g.node, f = n.parameters !== void 0 ? n.parameters[p.input] : p.input, x = n.parameters !== void 0 ? n.parameters[p.output] : p.output;
      g.node !== void 0 && (o.push(this.getDependency("node", m)), r.push(this.getDependency("accessor", f)), l.push(this.getDependency("accessor", x)), c.push(p), h.push(g));
    }
    return Promise.all([Promise.all(o), Promise.all(r), Promise.all(l), Promise.all(c), Promise.all(h)]).then(function(d) {
      let u = d[0], A = d[1], p = d[2], g = d[3], m = d[4], f = [];
      for (let x = 0, M = u.length; x < M; x++) {
        let b = u[x], V = A[x], S = p[x], w = g[x], C = m[x];
        if (b === void 0) continue;
        b.updateMatrix && b.updateMatrix();
        let E = i._createAnimationTracks(b, V, S, w, C);
        if (E) for (let q = 0; q < E.length; q++) f.push(E[q]);
      }
      return new Ol(s, void 0, f);
    });
  }
  createNodeMesh(t) {
    let e = this.json, i = this, n = e.nodes[t];
    return n.mesh === void 0 ? null : i.getDependency("mesh", n.mesh).then(function(s) {
      let o = i._getNodeRef(i.meshCache, n.mesh, s);
      return n.weights !== void 0 && o.traverse(function(r) {
        if (r.isMesh) for (let l = 0, c = n.weights.length; l < c; l++) r.morphTargetInfluences[l] = n.weights[l];
      }), o;
    });
  }
  loadNode(t) {
    let e = this.json, i = this, n = e.nodes[t], s = i._loadNodeShallow(t), o = [], r = n.children || [];
    for (let c = 0, h = r.length; c < h; c++) o.push(i.getDependency("node", r[c]));
    let l = n.skin === void 0 ? Promise.resolve(null) : i.getDependency("skin", n.skin);
    return Promise.all([s, Promise.all(o), l]).then(function(c) {
      let h = c[0], d = c[1], u = c[2];
      u !== null && h.traverse(function(A) {
        A.isSkinnedMesh && A.bind(u, QM);
      });
      for (let A = 0, p = d.length; A < p; A++) h.add(d[A]);
      return h;
    });
  }
  _loadNodeShallow(t) {
    let e = this.json, i = this.extensions, n = this;
    if (this.nodeCache[t] !== void 0) return this.nodeCache[t];
    let s = e.nodes[t], o = s.name ? n.createUniqueName(s.name) : "", r = [], l = n._invokeOne(function(c) {
      return c.createNodeMesh && c.createNodeMesh(t);
    });
    return l && r.push(l), s.camera !== void 0 && r.push(n.getDependency("camera", s.camera).then(function(c) {
      return n._getNodeRef(n.cameraCache, s.camera, c);
    })), n._invokeAll(function(c) {
      return c.createNodeAttachment && c.createNodeAttachment(t);
    }).forEach(function(c) {
      r.push(c);
    }), this.nodeCache[t] = Promise.all(r).then(function(c) {
      let h;
      if (s.isBone === !0 ? h = new zu() : c.length > 1 ? h = new rt() : c.length === 1 ? h = c[0] : h = new Xt(), h !== c[0]) for (let d = 0, u = c.length; d < u; d++) h.add(c[d]);
      if (s.name && (h.userData.name = s.name, h.name = o), dn(h, s), s.extensions && Qn(i, h, s), s.matrix !== void 0) {
        let d = new vt();
        d.fromArray(s.matrix), h.applyMatrix4(d);
      } else s.translation !== void 0 && h.position.fromArray(s.translation), s.rotation !== void 0 && h.quaternion.fromArray(s.rotation), s.scale !== void 0 && h.scale.fromArray(s.scale);
      return n.associations.has(h) || n.associations.set(h, {}), n.associations.get(h).nodes = t, h;
    }), this.nodeCache[t];
  }
  loadScene(t) {
    let e = this.extensions, i = this.json.scenes[t], n = this, s = new rt();
    i.name && (s.name = n.createUniqueName(i.name)), dn(s, i), i.extensions && Qn(e, s, i);
    let o = i.nodes || [], r = [];
    for (let l = 0, c = o.length; l < c; l++) r.push(n.getDependency("node", o[l]));
    return Promise.all(r).then(function(l) {
      for (let h = 0, d = l.length; h < d; h++) s.add(l[h]);
      let c = (h) => {
        let d = /* @__PURE__ */ new Map();
        for (let [u, A] of n.associations) (u instanceof Ci || u instanceof We) && d.set(u, A);
        return h.traverse((u) => {
          let A = n.associations.get(u);
          A != null && d.set(u, A);
        }), d;
      };
      return n.associations = c(s), s;
    });
  }
  _createAnimationTracks(t, e, i, n, s) {
    let o = [], r = t.name ? t.name : t.uuid, l = [];
    vn[s.path] === vn.weights ? t.traverse(function(u) {
      u.morphTargetInfluences && l.push(u.name ? u.name : u.uuid);
    }) : l.push(r);
    let c;
    switch (vn[s.path]) {
      case vn.weights:
        c = Ws;
        break;
      case vn.rotation:
        c = Ks;
        break;
      case vn.position:
      case vn.scale:
        c = Hs;
        break;
      default:
        switch (i.itemSize) {
          case 1:
            c = Ws;
            break;
          case 2:
          case 3:
          default:
            c = Hs;
            break;
        }
        break;
    }
    let h = n.interpolation !== void 0 ? UM[n.interpolation] : Ca, d = this._getArrayFromAccessor(i);
    for (let u = 0, A = l.length; u < A; u++) {
      let p = new c(l[u] + "." + vn[s.path], e.array, d, h);
      n.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(p), o.push(p);
    }
    return o;
  }
  _getArrayFromAccessor(t) {
    let e = t.array;
    if (t.normalized) {
      let i = Wl(e.constructor), n = new Float32Array(e.length);
      for (let s = 0, o = e.length; s < o; s++) n[s] = e[s] * i;
      e = n;
    }
    return e;
  }
  _createCubicSplineTrackInterpolant(t) {
    t.createInterpolant = function(i) {
      let n = this instanceof Ks ? DM : $u;
      return new n(this.times, this.values, this.getValueSize() / 3, i);
    }, t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
  }
};
function OM(a, t, e) {
  let i = t.attributes, n = new Ee();
  if (i.POSITION !== void 0) {
    let r = e.json.accessors[i.POSITION], l = r.min, c = r.max;
    if (l !== void 0 && c !== void 0) {
      if (n.set(new T(l[0], l[1], l[2]), new T(c[0], c[1], c[2])), r.normalized) {
        let h = Wl(Us[r.componentType]);
        n.min.multiplyScalar(h), n.max.multiplyScalar(h);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else return;
  let s = t.targets;
  if (s !== void 0) {
    let r = new T(), l = new T();
    for (let c = 0, h = s.length; c < h; c++) {
      let d = s[c];
      if (d.POSITION !== void 0) {
        let u = e.json.accessors[d.POSITION], A = u.min, p = u.max;
        if (A !== void 0 && p !== void 0) {
          if (l.setX(Math.max(Math.abs(A[0]), Math.abs(p[0]))), l.setY(Math.max(Math.abs(A[1]), Math.abs(p[1]))), l.setZ(Math.max(Math.abs(A[2]), Math.abs(p[2]))), u.normalized) {
            let g = Wl(Us[u.componentType]);
            l.multiplyScalar(g);
          }
          r.max(l);
        } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    n.expandByVector(r);
  }
  a.boundingBox = n;
  let o = new Ri();
  n.getCenter(o.center), o.radius = n.min.distanceTo(n.max) / 2, a.boundingSphere = o;
}
function xd(a, t, e) {
  let i = t.attributes, n = [];
  function s(o, r) {
    return e.getDependency("accessor", o).then(function(l) {
      a.setAttribute(r, l);
    });
  }
  for (let o in i) {
    let r = Yl[o] || o.toLowerCase();
    r in a.attributes || n.push(s(i[o], r));
  }
  if (t.indices !== void 0 && !a.index) {
    let o = e.getDependency("accessor", t.indices).then(function(r) {
      a.setIndex(r);
    });
    n.push(o);
  }
  return le.workingColorSpace !== li && "COLOR_0" in i && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${le.workingColorSpace}" not supported.`), dn(a, t), OM(a, t, e), Promise.all(n).then(function() {
    return t.targets !== void 0 ? FM(a, t.targets, e) : a;
  });
}
var YM = (function() {
  var a = "b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb", t = "b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb", e = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 3, 2, 0, 0, 5, 3, 1, 0, 1, 12, 1, 0, 10, 22, 2, 12, 0, 65, 0, 65, 0, 65, 0, 252, 10, 0, 0, 11, 7, 0, 65, 0, 253, 15, 26, 11]), i = new Uint8Array([32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16, 19, 54, 20, 9, 27, 255, 113, 17, 42, 67, 24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21, 25, 63, 75, 136, 108, 28, 118, 29, 73, 115]);
  if (typeof WebAssembly != "object") return { supported: !1 };
  var n = WebAssembly.validate(e) ? t : a, s, o = WebAssembly.instantiate(r(n), {}).then(function(f) {
    s = f.instance, s.exports.__wasm_call_ctors();
  });
  function r(f) {
    for (var x = new Uint8Array(f.length), M = 0; M < f.length; ++M) {
      var b = f.charCodeAt(M);
      x[M] = b > 96 ? b - 97 : b > 64 ? b - 39 : b + 4;
    }
    for (var V = 0, M = 0; M < f.length; ++M) x[V++] = x[M] < 60 ? i[x[M]] : (x[M] - 60) * 64 + x[++M];
    return x.buffer.slice(0, V);
  }
  function l(f, x, M, b, V, S) {
    var w = s.exports.sbrk, C = M + 3 & -4, E = w(C * b), q = w(V.length), R = new Uint8Array(s.exports.memory.buffer);
    R.set(V, q);
    var F = f(E, M, b, q, V.length);
    if (F == 0 && S && S(E, C, b), x.set(R.subarray(E, E + M * b)), w(E - w(0)), F != 0) throw new Error("Malformed buffer data: " + F);
  }
  var c = { NONE: "", OCTAHEDRAL: "meshopt_decodeFilterOct", QUATERNION: "meshopt_decodeFilterQuat", EXPONENTIAL: "meshopt_decodeFilterExp" }, h = { ATTRIBUTES: "meshopt_decodeVertexBuffer", TRIANGLES: "meshopt_decodeIndexBuffer", INDICES: "meshopt_decodeIndexSequence" }, d = [], u = 0;
  function A(f) {
    var x = { object: new Worker(f), pending: 0, requests: {} };
    return x.object.onmessage = function(M) {
      var b = M.data;
      x.pending -= b.count, x.requests[b.id][b.action](b.value), delete x.requests[b.id];
    }, x;
  }
  function p(f) {
    for (var x = "var instance; var ready = WebAssembly.instantiate(new Uint8Array([" + new Uint8Array(r(n)) + "]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;" + l.toString() + m.toString(), M = new Blob([x], { type: "text/javascript" }), b = URL.createObjectURL(M), V = 0; V < f; ++V) d[V] = A(b);
    URL.revokeObjectURL(b);
  }
  function g(f, x, M, b, V) {
    for (var S = d[0], w = 1; w < d.length; ++w) d[w].pending < S.pending && (S = d[w]);
    return new Promise(function(C, E) {
      var q = new Uint8Array(M), R = u++;
      S.pending += f, S.requests[R] = { resolve: C, reject: E }, S.object.postMessage({ id: R, count: f, size: x, source: q, mode: b, filter: V }, [q.buffer]);
    });
  }
  function m(f) {
    o.then(function() {
      var x = f.data;
      try {
        var M = new Uint8Array(x.count * x.size);
        l(s.exports[x.mode], M, x.count, x.size, x.source, s.exports[x.filter]), self.postMessage({ id: x.id, count: x.count, action: "resolve", value: M }, [M.buffer]);
      } catch (b) {
        self.postMessage({ id: x.id, count: x.count, action: "reject", value: b });
      }
    });
  }
  return { ready: o, supported: !0, useWorkers: function(f) {
    p(f);
  }, decodeVertexBuffer: function(f, x, M, b, V) {
    l(s.exports.meshopt_decodeVertexBuffer, f, x, M, b, s.exports[c[V]]);
  }, decodeIndexBuffer: function(f, x, M, b) {
    l(s.exports.meshopt_decodeIndexBuffer, f, x, M, b);
  }, decodeIndexSequence: function(f, x, M, b) {
    l(s.exports.meshopt_decodeIndexSequence, f, x, M, b);
  }, decodeGltfBuffer: function(f, x, M, b, V, S) {
    l(s.exports[h[V]], f, x, M, b, s.exports[c[S]]);
  }, decodeGltfBufferAsync: function(f, x, M, b, V) {
    return d.length > 0 ? g(f, x, M, h[b], c[V]) : o.then(function() {
      var S = new Uint8Array(f * x);
      return l(s.exports[h[b]], S, f, x, M, s.exports[c[V]]), S;
    });
  } };
})(), go = null, Yr = (a) => `characters/${a.replace(/^q:/, "")}.glb`;
async function campInflateBlock(packed) {
  if (packed = packed instanceof Uint8Array ? packed : new Uint8Array(packed), typeof DecompressionStream == "function" && typeof Blob.prototype.stream == "function") {
    let stream = new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).arrayBuffer();
  }
  let plain = (await campLoadPako()).ungzip(packed);
  return plain.byteLength === plain.buffer.byteLength ? plain.buffer : plain.slice().buffer;
}
var campPakoPromise = null;
function campLoadPako() {
  return window.pako ? Promise.resolve(window.pako) : campPakoPromise ??= new Promise((resolve, reject) => {
    let s = document.createElement("script");
    s.src = "vendor/pako.min.js", s.onload = () => window.pako ? resolve(window.pako) : reject(new Error("Decompressor unavailable")), s.onerror = () => {
      campPakoPromise = null, reject(new Error("Decompressor unavailable"));
    }, document.head.appendChild(s);
  });
}
async function campFetchBytes(url) {
  let response = await (window.campEntry?.take(url) ?? fetch(url));
  if (!response.ok) throw new Error("Failed to load " + url + " (" + response.status + ")");
  return response.arrayBuffer();
}
function campSceneArt(id2) {
  return "assets/images/scenes/" + id2 + (id2.includes("panorama") ? ".jpg" : ".webp");
}
function campPackedAsset(pack, key) {
  let { index, data } = pack;
  if (!index.files) {
    let span = index[key];
    if (span) return data.slice(span[0], span[0] + span[1]);
  }
  let record = index.files?.[key];
  if (!record) throw Error("Missing embedded asset " + key);
  let output = new Uint8Array(record[0]), source = new Uint8Array(data), cursor = 0;
  for (let i = 1; i < record.length; i++) {
    let id2 = record[i], start = id2 ? index.ends[id2 - 1] : 0, end = index.ends[id2];
    output.set(source.subarray(start, end), cursor), cursor += end - start;
  }
  if (cursor !== output.length) throw Error("Incomplete embedded asset " + key);
  return output.buffer;
}
function WM() {
  return go || (go = (async () => {
    let [a, t] = await Promise.all([campFetchBytes("assets/models/characters.bin"), campFetchBytes("assets/models/characters.json")]);
    return { index: JSON.parse(new TextDecoder().decode(t)), data: await campInflateBlock(a) };
  })().catch((error) => {
    throw go = null, error;
  }), go);
}
var xo = null;
function bd() {
  return xo || (xo = new cM(), xo.setMeshoptDecoder(YM)), xo;
}
function KM(a) {
  let t = /* @__PURE__ */ new Set();
  a.traverse((e) => {
    let i = e.geometry;
    if (!i || !e.isMesh || t.has(i) || i.userData.rhq === void 0) return;
    t.add(i);
    let n = i.userData.rhq;
    delete i.userData.rhq;
    for (let s of Object.keys(i.attributes)) {
      if (s === "skinIndex") continue;
      let o = i.getAttribute(s);
      if (!o || !o.isInterleavedBufferAttribute && o.array instanceof Float32Array && !(s === "position" && n)) continue;
      let r = o.count, l = o.itemSize, c = new Float32Array(r * l), h = s === "position" && n ? n : null;
      for (let d = 0; d < r; d++) for (let u = 0; u < l; u++) {
        let A = u === 0 ? o.getX(d) : u === 1 ? o.getY(d) : u === 2 ? o.getZ(d) : o.getW(d);
        c[d * l + u] = h ? A * h[3] + h[u] : A;
      }
      if (s === "normal") for (let d = 0; d < r * 3; d += 3) {
        let u = Math.hypot(c[d], c[d + 1], c[d + 2]) || 1;
        c[d] /= u, c[d + 1] /= u, c[d + 2] /= u;
      }
      i.setAttribute(s, new re(c, l));
    }
    i.computeBoundingBox(), i.computeBoundingSphere();
  });
}
var Md = /* @__PURE__ */ new Map();
function Xe(a) {
  let t = Md.get(a);
  return t || (t = (async () => {
    if (["q:RiverMill", "q:OakTable", "q:Bunkhouse", "q:HuntOutpost", "q:BirchBench", "q:PaddedChair", "q:RiverBarge", "q:TimberLocomotive", "q:LogWagon", "q:RailDepot", "q:CedarTree", "q:CedarLodge", "q:FurnitureWorks", "q:CedarBuffet", "q:WritingDesk", "q:FurnitureVan", "q:ForestNursery", "q:WalnutTree", "q:WalnutSecretary"].includes(a)) return loadRiverAsset(a);
    let e = await WM(), n = await bd().parseAsync(campPackedAsset(e, Yr(a)), "");
    return KM(n.scene), n;
  })().catch((error) => {
    throw Md.delete(a), error;
  }), Md.set(a, t)), t;
}
var tA = /* @__PURE__ */ new Map();
async function qd(a) {
  let t = await Promise.all(a.map((e) => Xe(e)));
  a.forEach((e, i) => tA.set(e, t[i]));
}
function Js(a) {
  return tA.get(a) ?? null;
}
var Ne = { woodDark: "#5b3d27", wood: "#7a5434", woodLight: "#a07a50", roofDark: "#4a3828", moss: "#5f7d36", mossLight: "#7d9a43" }, Ed = /* @__PURE__ */ new Map();
function HM(a, t, e = 9) {
  let i = a + ":" + t + ":" + e.toFixed(2), n = Ed.get(i);
  if (n) return n;
  if (n = new Ue({ color: a, roughness: 0.85, metalness: 0 }), t !== null) {
    let s = { value: new lt(Ne.moss) }, o = { value: new lt(Ne.mossLight) };
    n.onBeforeCompile = (r) => {
      r.uniforms.uMoss = s, r.uniforms.uMossL = o, r.uniforms.uMossScale209 = { value: Number(e.toFixed(3)) }, r.uniforms.uMossLine209 = { value: Number(t.toFixed(4)) }, r.vertexShader = r.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vMP; varying float vUp;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vMP = position; vUp = normalize(mat3(modelMatrix) * objectNormal).y;`), r.fragmentShader = r.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vMP; varying float vUp; uniform vec3 uMoss; uniform vec3 uMossL; uniform float uMossScale209; uniform float uMossLine209;`).replace("#include <color_fragment>", `#include <color_fragment>
          vec3 q = vMP * uMossScale209;
          float n = sin(q.x + sin(q.z * 0.8)) * sin(q.z * 0.95 + q.y * 0.55) * 0.5 + 0.5;
          float mk = smoothstep(0.3, 0.75, vUp) * step(uMossLine209, vMP.y) * smoothstep(0.3, 0.55, n);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(uMoss, uMossL, n), mk * 0.9);`);
    }, n.customProgramCacheKey = () => "taiga-moss-uniform209";
  }
  return Ed.set(i, n), n;
}
function Yi(a, t, e, i = 0.45, n) {
  let s = Js(a), o = new rt();
  if (!s) return o;
  let r = s.scene.clone(!0), l = new Ee().setFromObject(r), c = l.getSize(new T()), h = t / Math.max(c.x, c.z);
  if (n) {
    let u = new Ee();
    r.updateMatrixWorld(!0), r.traverse((A) => {
      let p = A;
      p.isMesh && p.material.name === n.mat && u.expandByObject(p);
    }), u.isEmpty() || (h = n.topY / (u.max.y - l.min.y));
  }
  r.traverse((u) => {
    let A = u;
    if (!A.isMesh) return;
    let p = A.material;
    A.geometry.computeBoundingBox();
    let g = A.geometry.boundingBox, m = i === null ? null : +(g.min.y + (g.max.y - g.min.y) * i).toFixed(4), f = Math.PI * 2 / Math.max(1e-3, 0.9 / (h * A.getWorldScale(new T()).y || h));
    A.userData.mat = p.name, A.material = HM(e[p.name] ?? "#" + p.color.getHexString(), m, Math.min(200, f)), A.castShadow = !0, A.receiveShadow = !0;
  }), r.scale.setScalar(h);
  let d = l.getCenter(new T());
  return r.position.set(-d.x * h, -l.min.y * h, -d.z * h), o.add(r), o.userData.height = c.y * h, a === "q:P_MerchantCart" && estatePrepCart(o), o;
}
var Sd = /* @__PURE__ */ new Map();
function pn(a, t = 0.8) {
  let e = a + t, i = Sd.get(e);
  return i || (i = new Ue({ color: a, roughness: t, metalness: 0 }), Sd.set(e, i)), i;
}
var ne = { wood: "#c98a4b", woodLight: "#e2a862", woodDark: "#8a5530", roof: "#d8483a", stone: "#b9b3a6", stoneDark: "#8f8a80", rope: "#e9d39c", pink: "#ff9db0" };
function se(a, t, e, i, n = 0.06, s = 0.8) {
  let o = new Ft(new lM(a, t, e, 2, Math.min(n, a / 2.01, t / 2.01, e / 2.01)), pn(i, s));
  return o.castShadow = !0, o.receiveShadow = !0, o;
}
function Ke(a, t, e, i, n = 10) {
  let s = new Ft(new Ve(a, t, e, n), pn(i));
  return s.castShadow = !0, s.receiveShadow = !0, s;
}
function Dt(a, t, e, i, n = 0, s = 0, o = 0) {
  return a.position.set(t, e, i), a.rotation.set(s, n, o), a;
}
function Ua(kind, h = 1.5, size = 0.75) {
  let wall = h < 0.1;
  return campTimberSign40(kind, wall ? size * 0.28 : h * 0.83, size * 1.43, null, wall);
}
var JM = Math.PI / 2, ZM = Math.PI;
function campRoofSkin245(group, kind) {
  let look = kind === "store" ? { top: "roof_mat", ridge: "ridge_mat", style: 1, topColor: "#8a785d", ridgeColor: "#9d7d55" } : { top: "canopy_mat", ridge: "canopyRidge_mat", style: 0, topColor: "#a48861", ridgeColor: "#a38457" }, tint = new lt();
  group.traverse((o) => {
    if (!o.isMesh) return;
    let tag = o.userData.mat;
    if (tag !== look.top && tag !== look.ridge) return;
    let source = o.material, mat = source.clone(), edge = tag === look.ridge ? 1 : 0, mode = look.style;
    mat.color.copy(tint.set(edge ? look.ridgeColor : look.topColor)), mat.roughness = 0.88, mat.metalness = 0, o.userData.roofSkin245 = kind + ":" + (edge ? "ridge" : "slope"), mat.name = "camp_roof221_" + kind + "_" + edge, mat.customProgramCacheKey = () => mat.name, mat.onBeforeCompile = (s) => {
      s.uniforms.roofKind245 = { value: mode }, s.uniforms.roofTrim245 = { value: edge }, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 roofLocal245;varying float roofFace221;`).replace("#include <begin_vertex>", `#include <begin_vertex>
roofLocal245=position;roofFace221=normal.y;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 roofLocal245;varying float roofFace221;
      uniform float roofKind245;uniform float roofTrim245;
      float llRoofHash245(vec2 p){ p=fract(p*vec2(.1031,.11369));p+=dot(p,p+19.19);return fract(p.x*p.y); }`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 q=roofLocal245;
      vec2 uv=mix(vec2(q.x*4.85,abs(q.z)*5.35),vec2(q.z*7.15,abs(q.x)*5.57),roofKind245);
      vec2 footprint=fwidth(uv);
      float detail=1.-smoothstep(.19,.62,footprint.x+footprint.y);
      float row=floor(uv.y);
      float across=uv.x+mod(row,2.)*.49;
      float cell=floor(across);
      float seed=llRoofHash245(vec2(cell,row))+0.0001;
      float t=fract(across),u=fract(uv.y);
      float split=min(t,1.-t);
      float notch=.013+(seed-.5)*.115*(1.-abs(t-.46));
      float drip=u+notch;
      float lap=1.-smoothstep(.024,.121,drip);
      float lip=smoothstep(.745,.91,drip)*(1.-smoothstep(.984,1.02,drip));
      float seam=1.-smoothstep(.018,.064+min(.09,footprint.x*.44),split);
      float falloff=smoothstep(.02,.33,u);
      float belly=smoothstep(.08,.46,t)*(1.-smoothstep(.54,.94,t));
      float fibre=sin((t+.022*sin(uv.y*8.2+seed*3.1))*41.+seed*5.7);
      float wear=sin(uv.x*.28+uv.y*.37)*sin(uv.y*.33-uv.x*.12)*.5+.5;
      float eave=smoothstep(1.43,3.8,uv.y);
      float sap=smoothstep(.42,.80,wear+.21*(seed-.5))*eave;
      vec3 base=diffuseColor.rgb;
      vec3 cedar=base*mix(vec3(.81,.80,.77),vec3(1.23,1.17,1.09),seed);
      cedar=mix(cedar,base*vec3(.62,.72,.47),sap*.62);
      cedar*=.98+.065*falloff+.045*belly+(fibre*.034-.37*lap-.25*seam+.22*lip)*detail;
      float ridgeRun=mix(q.x*3.32,q.z*5.12,roofKind245);
      float ridgeFoot=fwidth(ridgeRun);
      float join=min(fract(ridgeRun),1.-fract(ridgeRun));
      float ridgeJoint=(1.-smoothstep(.024,.082,join))*(1.-smoothstep(.20,.75,ridgeFoot));
      float face=smoothstep(.12,.76,abs(roofFace221));
      cedar*=mix(vec3(.68,.62,.56),vec3(1.),face);
      float roofBump221=(.018*lip-.012*lap-.008*seam+.006*belly)*detail*face*(1.-roofTrim245);
      vec3 ridge=base*(.79+.18*face+.082*wear-.36*ridgeJoint);
      diffuseColor.rgb=mix(cedar,ridge,roofTrim245);
    `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      vec3 roofDx221=dFdx(-vViewPosition),roofDy221=dFdy(-vViewPosition);
      vec3 roofR221=cross(roofDy221,normal),roofS221=cross(normal,roofDx221);
      float roofDet221=dot(roofDx221,roofR221)*faceDirection;
      vec3 roofGrad221=sign(roofDet221)*(dFdx(roofBump221)*roofR221+dFdy(roofBump221)*roofS221);
      normal=normalize(max(abs(roofDet221),.0000001)*normal-roofGrad221);
    `).replace("#include <opaque_fragment>", `if(roofTrim245>.5){
     float glint221=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
     outgoingLight*=min(1.,.51/max(.001,glint221));
    }
    #include <opaque_fragment>`);
    }, o.material = mat;
  });
}
function campFoundation217(root, store, supports) {
  let stall = root.children.find((m) => m.userData.cashDesk51), shared = new _s({ vertexColors: !0, side: oi });
  shared.onBeforeCompile = () => {
  };
  let groups = [];
  for (let [label, parent] of [["stall", stall]]) {
    let rock2 = function(x, z, rx2, rz, angle, top, tones) {
      let lo2 = [], mid = [], hi2 = [], gy = f.offsetAt(x, z), c = Math.cos(angle), s = Math.sin(angle), pos = (dx2, dz, y) => [x + dx2 * c - dz * s, y, z + dx2 * s + dz * c];
      for (let k = 0; k < 7; k++) {
        let a = (k + 0.26) / 7 * Math.PI * 2, b = 0.88 + rand() * 0.2, dx2 = Math.cos(a) * rx2 * b, dz = Math.sin(a) * rz * b, bx2 = x + dx2 * c - dz * s, bz = z + dx2 * s + dz * c, base = f.offsetAt(bx2, bz);
        lo2.push(pos(dx2 * 0.91, dz * 0.91, base - 0.032)), mid.push(pos(dx2, dz, gy + top * (0.37 + rand() * 0.14))), hi2.push(pos(dx2 * 0.72 - 0.013, dz * 0.73 + 9e-3, gy + top * (0.88 + rand() * 0.16)));
      }
      let apex = pos(-rx2 * 0.16, rz * 0.12, gy + top * 1.01);
      for (let k = 0; k < 7; k++) {
        let q = (k + 1) % 7, color = tones[(k + Math.floor(rand() * tones.length)) % tones.length];
        batch.quad(lo2[k], lo2[q], mid[q], mid[k], color, 0.69), batch.quad(mid[k], mid[q], hi2[q], hi2[k], color, 0.88), batch.face(hi2[q], hi2[k], apex, tones[(k + 1) % tones.length], 1.02);
      }
    };
    var rock = rock2;
    if (!parent) continue;
    let batch = new CampTimberBatch(), pts = supports.filter((p) => p[0] < 0 == (label === "warehouse")), f = CAMP_START_FLOOR_238, palette = ["#777363", "#888577", "#656457", "#949180", "#736d5d", "#827966"], chip = ["#6b695b", "#817766", "#77765c", "#978c73", "#665b49"], seed = label === "warehouse" ? 97102 : 50319, rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296, point = new T();
    parent.updateWorldMatrix(!0, !1);
    for (let i = 0; i < pts.length; i++) {
      let [x, z] = pts[i], angle = parent.rotation.y + rand() * 0.39, warehouse = label === "warehouse";
      rock2(x, z, (warehouse ? 0.23 : 0.16) + rand() * 0.032, (warehouse ? 0.22 : 0.15) + rand() * 0.034, angle, (warehouse ? 0.092 : 0.061) + rand() * 0.019, palette);
      for (let k = 0; k < 3; k++) {
        let a = angle + k * 2.16 + rand() * 0.41, r = (warehouse ? 0.255 : 0.186) + rand() * 0.095, px2 = x + r * Math.cos(a), pz = z + r * Math.sin(a);
        if (f.track(px2, pz) < 0.32) continue;
        let size = 0.034 + rand() * 0.038;
        rock2(px2, pz, size * 1.16, size, a + rand(), 0.018 + rand() * 0.021, chip);
      }
    }
    if (!batch.ps.length) continue;
    let inv = parent.matrixWorld.clone().invert();
    for (let i = 0; i < batch.ps.length; i += 3)
      point.fromArray(batch.ps, i), point.applyMatrix4(inv), point.toArray(batch.ps, i);
    let mesh = batch.mesh("camp-foundation217-" + label);
    mesh.material.dispose(), mesh.material = shared, mesh.castShadow = !1, mesh.userData.noBatch = !0, parent.add(mesh), groups.push({ label, supports: pts.length, triangles: batch.ps.length / 9 });
  }
  root.userData.footing217 = groups;
}
function campTimberFootings246(root, ground) {
  let uniform = ground?.material?.userData?.footContact246;
  if (!uniform) return;
  root.updateMatrixWorld(!0);
  let hit = [], p = new T();
  root.traverse((o) => {
    if (!o.isMesh || !["logs_mat", "ends_mat", "stilts_mat"].includes(o.userData.timberFinish246)) return;
    let a = o.geometry.attributes.position, lowest = 1 / 0;
    for (let i = 0; i < a.count; i++) lowest = Math.min(lowest, p.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).y);
    for (let i = 0; i < a.count; i++) {
      if (p.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld), p.y > Math.max(0.13, lowest + 0.065)) continue;
      let near = hit.find((q) => Math.hypot(p.x - q.x / q.n, p.z - q.z / q.n) < 0.3);
      near ? (near.x += p.x, near.z += p.z, near.n++) : hit.push({ x: p.x, z: p.z, n: 1 });
    }
  });
  let result = hit.filter((q) => q.n >= 2).sort((a, b) => b.n - a.n).slice(0, 12).map((q) => [q.x / q.n, q.z / q.n]);
  uniform.value.forEach((v, i) => i < result.length ? v.set(...result[i], 0.37, 0.52) : v.set(900, 900, 0.37, 0)), root.userData.footContact246 = result;
  let store = root.children.find((m) => m.userData.swap === "warehouse2");
  campFoundation217(root, store, result);
  let visibility = ground.material.userData.footStore246, old = ground.onBeforeRender;
  ground.onBeforeRender = function(...args) {
    old.apply(this, args), visibility.value = store?.visible === !1 ? 0 : 1;
  };
}
function campStoreShell225(shell, upgraded) {
  let drop = upgraded ? 0 : 1.0739999999999998;
  shell.updateMatrixWorld(!0);
  let p = new T(), point = new T();
  shell.traverse((m) => {
    if (!m.isMesh || !m.geometry) return;
    let tag = m.userData.mat || "", name = m.name || "";
    if (!upgraded && name === "stiltMoss") {
      m.visible = !1;
      return;
    }
    if (drop && new Ee().setFromObject(m).min.y < 1.285 - 1e-3) {
      let g = m.geometry.clone(), a = g.getAttribute("position"), w = m.matrixWorld, inv = w.clone().invert();
      for (let i = 0; i < a.count; i++)
        p.fromBufferAttribute(a, i).applyMatrix4(w), p.y < 1.285 && (p.y = drop + p.y * 0.211 / 1.285, p.applyMatrix4(inv), a.setXYZ(i, p.x, p.y, p.z));
      a.needsUpdate = !0, g.computeVertexNormals(), g.computeBoundingBox(), g.computeBoundingSphere(), m.geometry = g;
    }
    if (m.userData.roofSkin245 || /^(roof|ridge)(_|$)/i.test(name) || /roof|ridge/i.test(tag)) return;
    if (upgraded && name === "moss") {
      m.visible = !1;
      return;
    }
    let metal = /hinge|hook/i.test(name);
    if (/glass/i.test(name)) return;
    let horizontal = /deck|floor/.test(name), vertical = !horizontal && (!upgraded || /door/i.test(name)), warm = metal ? "#51594f" : upgraded ? /front|left/i.test(name) ? "#9c7959" : "#ae8358" : /stilts/i.test(name) ? "#926944" : "#a8784f", mat = new Ue({ color: warm, roughness: metal ? 0.67 : 0.93, metalness: 0, side: upgraded ? m.material.side : oi, emissive: "#302317", emissiveIntensity: metal ? 0.015 : 0.065 });
    mat.customProgramCacheKey = () => "camp-store-hull225-" + Number(vertical) + "-" + Number(horizontal) + "-" + Number(metal) + "-" + Number(upgraded), mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vStoreHull225; varying float vStoreY225;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vStoreHull225=position;vStoreY225=(modelMatrix*vec4(position,1.)).y;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vStoreHull225;varying float vStoreY225;`).replace(
        "#include <color_fragment>",
        `#include <color_fragment>
    vec3 wb225=vStoreHull225;
    vec2 wood225=${horizontal ? "vec2(wb225.z,wb225.x)" : vertical ? "vec2(wb225.x + wb225.z*.74, wb225.y)" : "vec2(wb225.y+wb225.z*.54,wb225.x)"};
    float warp225=sin(wood225.y*4.1+wood225.x*8.);
    float f225=wood225.x*72.+warp225*.83;
    float grain225=sin(f225)+.50*sin(f225*1.79+wood225.y*5.2);
    float weather225=sin(wood225.x*12.+sin(wood225.y*7.)*.72);
    float fade225=1.-smoothstep(.72,2.1,fwidth(f225));
    diffuseColor.rgb*=1.+grain225*fade225*${metal ? ".022" : ".082"}+weather225*.054- (1.-smoothstep(.049,.44,vStoreY225))*.17;
    `
      ), upgraded && !metal && (s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `outgoingLight=outgoingLight/(1.+max(0.,max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b))-.50)*.43);
   #include <opaque_fragment>`));
    }, m.material = mat;
  }), drop && (shell.position.y -= drop);
}
function campStoreTrim225(upgraded) {
  let g = new rt();
  g.name = "Warehouse · native loading clearance";
  let b = new CampTimberBatch(), finish = [], orig = b.face, tag = [0, 0, 0, 0], seed = upgraded ? 81291 : 31971, rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  b.face = function(pa,pb,pc,rgb,dye) {
    orig.call(this,pa,pb,pc,rgb,dye);
    for (let i = 0; i < 3; i++) finish.push(tag[0],tag[1],tag[2],tag[3]);
  };
  let mark = (kind, axis) => tag = [kind, axis, rand() * 8, rand() * 8], { x: ox2, z: oz } = gt.warehouse, h = (x, z) => CAMP_START_FLOOR_238.offsetAt(x + ox2, z + oz), P = (x, Y, z) => [x, Y, z], front = upgraded ? 1.62 : 1.628, th2 = upgraded ? 0.095 : 0.204, baseTop = upgraded ? 0.075 : 0.157, span = upgraded ? 1.65 : 1.49, depth = upgraded ? 2.16 : 1.96, ground = (x, z) => h(x, z) - 0.024, slate = ["#777563", "#817c69", "#878373", "#706f63", "#968c78", "#7d7969"], oak = ["#a77c51", "#b88e62", "#aa8059", "#98714d"];
  function stone(x, z, rx2, rz, H, index) {
    mark(1, 0);
    let N = 8, L = [], M = [], U = [], yaw = rand() * 6.28;
    for (let i = 0; i < N; i++) {
      let a = i * 6.283185307 / N + yaw, r = 0.91 + rand() * 0.16, dx2 = Math.cos(a) * rx2 * r, dz = Math.sin(a) * rz * r;
      L.push(P(x + dx2, ground(x + dx2, z + dz), z + dz)), M.push(P(x + dx2, h(x + dx2, z + dz) + H * 0.46, z + dz)), U.push(P(x + dx2 * 0.75, h(x, z) + H * (0.85 + rand() * 0.15), z + dz * 0.75));
    }
    for (let i = 0; i < N; i++) {
      let j = (i + 1) % N, c = slate[(i + index) % 6];
      b.quad(L[i], L[j], M[j], M[i], c, 0.79), b.quad(M[i], M[j], U[j], U[i], c), b.face([x, h(x, z) + H * 0.98, z], U[j], U[i], c, 1.08);
    }
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 9; i++) stone(-span + 2 * span / 8 * i, s * depth, 0.26, 0.175, baseTop * 0.92, i);
    for (let i = 0; i < 9; i++) stone(-span, -depth + 2 * depth / 8 * i, 0.19, 0.28, baseTop * 0.85, i + 1);
  }
  for (let i = 0; i < 11; i++) {
    let z = -depth + 2 * depth * i / 10;
    Math.abs(z) < 0.59 || stone(span, z, 0.195, 0.255, baseTop * 0.98, i + 2);
  }
  mark(0, 2), b.box(front + 0.011, th2 + 0.018, -0.028, 0.168, 0.088, 1.116, "#8e623e");
  for (let i = 0; i < 4; i++) {
    let z = -0.476 + i * 0.288, Z = z + 0.28, a = front + 0.067, bX = front + 0.27 + rand() * 0.055;
    mark(1, 0);
    let y = th2 * 0.7 + 0.017;
    b.quad(P(a, y, z), P(bX, y * 0.6, z + 0.018), P(bX, y * 0.6, Z - 0.014), P(a, y, Z), slate[(i + 3) % 6], 1.13), b.quad(P(bX, y * 0.6, z + 0.018), P(bX, ground(bX, z), z + 0.018), P(bX, ground(bX, Z), Z - 0.014), P(bX, y * 0.6, Z - 0.014), slate[i], 0.82);
  }
  if (upgraded) {
    mark(0, 1);
    for (let z of [-1.325, 1.3]) b.box(0.58, 1.27, z, 0.075, 2.52, 1.5, "#594531");
    b.box(0.58, 2.53, -0.01, 0.075, 0.22, 4.1, "#614a36"), b.box(0.58, 1.56, -0.01, 0.075, 0.145, 1.18, "#674b34");
  }
  let lintel = upgraded ? 1.66 : 1.49;
  if (!upgraded) {
    mark(0, 2), b.box(front, lintel, -0.041, 0.095, 0.135, 1.272, "#735234");
    for (let z of [-0.655, 0.569])
      mark(0, 1), b.box(front, th2 + 0.035 + (lintel - th2) * 0.49, z, 0.073, lintel - th2, 0.11, "#aa7c52");
  }
  let lampZ = 1.3, lampY = upgraded ? 1.67 : 1.55, lampX = front + 0.15;
  mark(3, 0), b.box(front + 0.047, lampY + 0.12, lampZ, 0.12, 0.17, 0.103, "#4e4b40"), b.box(lampX - 0.035, lampY + 0.16, lampZ, 0.217, 0.041, 0.048, "#514b3d"), b.box(lampX, lampY + 0.096, lampZ, 0.15, 0.043, 0.15, "#605342"), b.box(lampX, lampY - 0.108, lampZ, 0.143, 0.055, 0.142, "#5b4f3d"), mark(0, 1), b.box(lampX, lampY - 7e-3, lampZ, 0.092, 0.146, 0.094, "#d7ad62");
  for (let u of [-0.055, 0.055]) for (let v of [-0.055, 0.055])
    mark(3, 1), b.box(lampX + u, lampY - 8e-3, lampZ + v, 0.018, 0.185, 0.018, "#594e3c");
  if (!upgraded) {
    let doorX = front + 0.051;
    mark(3, 0), b.box(doorX, th2 + 0.52, 0.333, 0.032, 0.17, 0.061, "#444a41"), mark(3, 0), b.box(doorX + 0.023, th2 + 0.493, 0.333, 0.031, 0.038, 0.168, "#6c7060");
    for (let z of [-0.51, 0.445])
      mark(3, 0), b.box(doorX, lintel - 0.013, z, 0.023, 0.041, 0.045, "#6c6d59");
  }
  for (let i = 0; i < 14; i++) {
    let s = i < 7 ? -1 : 1, x = -1.52 + rand() * 2.9, z = s * (depth + 0.1 + rand() * 0.14), Y = h(x, z) + 0.016;
    if (!(CAMP_START_FLOOR_238.track(ox2 + x, oz + z) < 0.33)) {
      for (let j = 0; j < 4; j++) {
        let a = rand() * 6.28, dx2 = Math.cos(a) * 0.091, dz = Math.sin(a) * 0.091;
        mark(0, 1), b.face([x + dz * 0.23, Y, z - dx2 * 0.23], [x - dz * 0.24, Y, z + dx2 * 0.24], [x + dx2, Y + 0.066 + rand() * 0.13, z + dz], ["#647743", "#77894c", "#788447"][j % 3], 0.9);
      }
      if (i === 2 || i === 6 || i === 10) {
        let p = [x, Y + 0.143, z];
        mark(0, 1), b.face([x - 9e-3, Y, z], [x + 0.01, Y, z], p, "#647948");
        for (let j = 0; j < 5; j++) {
          let a = j * 6.2831853 / 5;
          b.face(p, [x + Math.cos(a + 0.24) * 0.044, p[1] + 0.012, z + Math.sin(a + 0.24) * 0.044], [x + Math.cos(a - 0.24) * 0.044, p[1] + 0.013, z + Math.sin(a - 0.24) * 0.044], "#e7dcb6");
        }
      }
    }
  }
  let m = b.mesh("Warehouse · door trim, fieldstone and grasses");
  return m.geometry.setAttribute("depotFinish223", new ce(finish, 4)), campDepotFinish223(m.material), m.userData.noBatch = !0, g.add(m, campStoreSoil225(h, front, depth)), g;
}
function campStoreSoil225(h, front, d) {
  let g = new ke(), p = [], a = [], idx = [], N = 28, rings = [0.015, 0.47, 0.77, 1];
  for (let k = 0; k < rings.length; k++) for (let i = 0; i < N; i++) {
    let ang = i * 6.283185307 / N, r = rings[k] * (1 + 0.045 * Math.sin(i * 1.23) + 0.032 * Math.cos(i * 0.83)), x = 0.33 + (front + 0.67) * Math.cos(ang) * r, z = d * 1.22 * Math.sin(ang) * r, mound = 0.067 * Math.exp(-(Math.pow((x + 0.73) / 0.9, 2) + Math.pow((Math.abs(z) - d) / 0.33, 2)));
    if (p.push(x, h(x, z) + 0.017 + mound, z), a.push([0.67, 0.68, 0.38, 0][k]), k) {
      let u = (k - 1) * N + i, v = (k - 1) * N + (i + 1) % N;
      idx.push(u, u + N, v, v, u + N, v + N);
    }
  }
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("storeMask225", new ce(a, 1)), g.setIndex(idx), g.computeVertexNormals();
  let mat = new _s({ color: "#877151", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-store-gravel225", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float storeMask225;varying float vStoreMask225;varying vec2 vStoreXZ225;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vStoreMask225=storeMask225;vStoreXZ225=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vStoreMask225;varying vec2 vStoreXZ225;`).replace("#include <color_fragment>", `#include <color_fragment>
     vec2 gv225=vStoreXZ225;
     float land225=sin(gv225.x*5.+sin(gv225.y*8.)*.68)*sin(gv225.y*7.+sin(gv225.x*3.1)*.84);
     float stone225=sin(gv225.x*33.+sin(gv225.y*37.)*3.)*sin(gv225.y*41.+sin(gv225.x*26.)*2.);
     float shadow225=(1.-smoothstep(.0,.63,length(max(abs(gv225)-vec2(1.47,1.91),0.))))*.25;
     float approach225=smoothstep(.70,1.86,gv225.x)*(1.-smoothstep(.18,.95,abs(gv225.y+.08)));
     diffuseColor.rgb*=(1.+land225*.155+stone225*.085*(1.-smoothstep(.6,1.6,length(fwidth(gv225*32.))))-shadow225)*(1.+approach225*.14);
     diffuseColor.a*=vStoreMask225*(.83+land225*.14);
    `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Warehouse · compacted apron", mesh.receiveShadow = !0, mesh.castShadow = !1, mesh;
}
function XM() {
  let a = new rt(), t = Yi("q:T_Warehouse", 4.4, {}, 0.72);
  return t.rotation.y = JM, a.add(t), campRoofSkin245(t, "store"), campStoreShell225(t, !1), a.add(campStoreTrim225(!1)), a.userData.occluder = !0, a.userData.swap = "warehouse2", a;
}
var CampTimberBatch = class {
  constructor() {
    this.ps = [], this.cs = [], this.tint = new lt(), this.shades = /* @__PURE__ */ new Map();
  }
  face(a, b, c, color, value = 1) {
    let col = this.shades.get(color);
    col || (this.tint.set(color), col = [this.tint.r, this.tint.g, this.tint.b], this.shades.set(color, col));
    this.ps.push(a[0],a[1],a[2], b[0],b[1],b[2], c[0],c[1],c[2]);
    const r=col[0]*value, g=col[1]*value, blue=col[2]*value;
    this.cs.push(r,g,blue, r,g,blue, r,g,blue);
  }
  quad(a, b, c, d, col, k = 1) {
    this.face(a, b, c, col, k), this.face(a, c, d, col, k);
  }
  box(x, y, z, w, h, d, col, roll = 0) {
    const co2=Math.cos(roll), si2=Math.sin(roll);
    const pts=this.corners ??= Array.from({length:8},()=>[0,0,0]);
    for(let i=0;i<8;i++) {
      const row=i&3;
      const halfW=(row===0 || row===3 ? -w : w)*.5, halfH=(row<2 ? -h : h)*.5;
      const point=pts[i];
      point[0]=x+halfW*co2-halfH*si2;
      point[1]=y+halfW*si2+halfH*co2;
      point[2]=z+(i<4 ? -d : d)*.5;
    }
    this.quad(pts[3],pts[7],pts[6],pts[2],col,1.08);
    this.quad(pts[4],pts[5],pts[6],pts[7],col,1);
    this.quad(pts[1],pts[2],pts[6],pts[5],col,.93);
    this.quad(pts[0],pts[3],pts[2],pts[1],col,.94);
    this.quad(pts[0],pts[4],pts[7],pts[3],col,.9);
    this.quad(pts[0],pts[1],pts[5],pts[4],col,.78);
  }
  mesh(name) {
    let g = new ke();
    g.setAttribute("position", new ce(this.ps, 3)), g.setAttribute("color", new ce(this.cs, 3)), g.computeVertexNormals(), g.computeBoundingSphere();
    let mesh = new Ft(g, new _s({ vertexColors: !0, side: oi }));
    return mesh.name = name, mesh.castShadow = !0, mesh.receiveShadow = !0, mesh;
  }
};
function campGroundDepot223(spruce) {
  let root = new rt(), b = new CampTimberBatch(), finish = [];
  root.name = spruce ? "Spruce depot · grounded shed" : "Oak depot · grounded shed", spruce && (root.rotation.y = Math.PI / 2);
  let kind = 0, axis = 0, ox2 = 0, oy = 0, face = b.face;
  b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let n = 0; n < 3; n++) finish.push(kind, axis, ox2, oy);
  };
  let seed = spruce ? 9712 : 7418, rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  function part(k, ax2) {
    kind = k, axis = ax2, ox2 = rand() * 11, oy = rand() * 11;
  }
  let logs = spruce ? ["#79543a", "#90684a", "#9a7151", "#855c41"] : ["#8f603d", "#a6744a", "#946543", "#865e42"], posts = spruce ? "#63503b" : "#765235", ends = "#b68656", shadow = "#4b392a", shingles = spruce ? ["#5d6150", "#626757", "#565d51", "#727464", "#605d50"] : ["#6f6356", "#78675a", "#645b50", "#856f5e", "#6b6054"], stones = ["#777868", "#888273", "#686a5f", "#969180", "#837f6e", "#746b60"], at = Oe[spruce ? "fwd_spruce" : "fwd_oak"], h = (x, z) => {
    let X = at.x + (spruce ? z : x), Z = at.z + (spruce ? -x : z);
    return CAMP_START_FLOOR_238.offsetAt(X, Z) + campWoodlandY202(X, Z) + CAMP_TERRAIN_187.offsetAt(X, Z);
  }, y = Math.max(h(0, 0), h(-1.22, -0.92), h(1.22, -0.92), h(-1.22, 0.84), h(1.22, 0.84)), box = (x, Y, z, w, H, d, c, k = 0, a = 1) => {
    part(k, a), b.box(x, Y + y, z, w, H, d, c);
  }, pt2 = (x, Y, z) => [x, Y + y, z], quad = (p, q, r, s, c, f = 1) => b.quad(pt2(...p), pt2(...q), pt2(...r), pt2(...s), c, f);
  function rock(x, z, rx2, rz, top2, c) {
    part(1, 0);
    let N = 8, p = [], q = [], base2 = h(x, z) - y, phase = rand() * 3;
    for (let i = 0; i < N; i++) {
      let a = i * 6.2831853 / N + phase, r = 0.87 + rand() * 0.16, u = Math.cos(a) * rx2 * r, v = Math.sin(a) * rz * r;
      p.push([x + u, Math.min(base2, h(x + u, z + v) - y) - 0.027, z + v]), q.push([x + 0.77 * u, top2 + rand() * 0.017, z + 0.79 * v]);
    }
    for (let i = 0; i < N; i++) {
      let k = (i + 1) % N;
      quad(p[i], q[i], q[k], p[k], c, 0.9 + rand() * 0.13), b.face(pt2(x, top2 + 0.018, z), pt2(...q[k]), pt2(...q[i]), c, 1.08);
    }
  }
  for (let side of [-1, 1]) {
    for (let i = 0; i < 6; i++) rock(side * 1.14, -1.03 + i * 0.341, 0.18, 0.214, 0.135, stones[(i + 2 + side + 6) % 6]);
    rock(side * 1.15, 0.82, 0.238, 0.245, 0.173, stones[side === 1 ? 2 : 1]);
  }
  for (let i = 0; i < 7; i++) rock(-1.07 + i * 0.355, -1.1, 0.22, 0.186, 0.126, stones[(i + 3) % 6]);
  for (let i = 0; i < 5; i++) {
    let side = i < 3 ? -1 : 1;
    rock(side * (1.025 + i % 3 * 0.1), 0.94 + i * 0.073, 0.11 + rand() * 0.046, 0.115, h(side * 1.11, 1.11) - y + 0.028, stones[i]);
  }
  box(0, 0.176, -1.06, 2.5, 0.16, 0.17, posts, 0, 0);
  for (let side of [-1, 1]) {
    box(side * 1.13, 0.185, -0.11, 0.16, 0.15, 1.99, posts, 0, 2);
    for (let z of [-1.03, 0.82])
      box(side * 1.16, 1.067, z, 0.165, 1.9, 0.17, posts), box(side * 1.16, 1.82, z + 4e-3, 0.202, 0.16, 0.205, ends);
    for (let j = 0; j < 7; j++) {
      let Y = 0.325 + j * 0.212;
      box(side * 1.14, Y, -0.25, 0.134, 0.199, 1.51, logs[(j + 1 + (side > 0 ? 1 : 0)) % 4], 0, 2);
    }
    box(side * 1.14, 1.829, -0.11, 0.19, 0.175, 2.28, posts, 0, 2);
  }
  for (let j = 0; j < 7; j++) {
    let Y = 0.325 + j * 0.212;
    box(0, Y, -1.08, 2.29, 0.201, 0.15, logs[j % 4], 0, 0);
  }
  box(0, 1.955, 0.86, 2.51, 0.18, 0.16, posts, 0, 0), box(0, 1.925, -1.06, 2.52, 0.19, 0.15, posts, 0, 0);
  for (let side of [-1, 1])
    part(0, 1), b.box(side * 0.978, y + 1.733, 0.86, 0.113, 0.52, 0.153, ends, side * -0.77);
  let half = 1.387, base = 2.055, rise = 0.716, front = 1.08, back = -1.38, top = (x) => base + rise * (1 - Math.abs(x) / half);
  for (let z of [front - 0.17, back + 0.16]) for (let i = 0; i < 13; i++) {
    let x = -1.24 + i * 0.207, x02 = x - 0.101, x12 = x + 0.101;
    if (Math.max(...[x02, x12].map((X) => Math.abs(X))) >= half) continue;
    let L = top(x02) - 0.025, R = top(x12) - 0.025;
    part(0, 1), quad([x02, 2.021, z], [x12, 2.021, z], [x12, R, z], [x02, L, z], logs[i % 4], 0.94);
  }
  for (let s of [-1, 1]) {
    part(2, 2), quad([0, top(0) - 0.025, back], [s * half, base - 0.035, back], [s * half, base - 0.035, front], [0, top(0) - 0.025, front], shadow);
    for (let row = 0; row < 8; row++) {
      let x02 = s * Math.max(0, half * (row / 8 - 0.027)), x12 = s * (half * (row + 1) / 8 + 0.013), N = 8, step = (front - back) / N, shift = row % 2 ? step * 0.45 : 0;
      for (let j = -1; j < N; j++) {
        let z02 = Math.max(back, back + j * step + shift + 8e-3), z12 = Math.min(front, back + (j + 1) * step + shift - 9e-3);
        if (z12 - z02 < 0.035) continue;
        let c = shingles[(row * 7 + (j + 1) * 3 + (s > 0 ? 2 : 0)) % shingles.length], p = 0.047 + (rand() - 0.5) * 0.011;
        part(2, 0), quad([x02, top(x02) + p, z02], [x12, top(x12) + p, z02], [x12, top(x12) + p, z12], [x02, top(x02) + p, z12], c, 1 + rand() * 0.1), quad([x12, top(x12) + p, z02], [x12, top(x12) + p - 0.033, z02], [x12, top(x12) + p - 0.033, z12], [x12, top(x12) + p, z12], c, 0.69);
      }
    }
    for (let z of [front + 8e-3, back - 8e-3])
      part(0, 0), quad([0, top(0) + 0.064, z], [s * 1.42, base + 0.027, z], [s * 1.42, base - 0.103, z], [0, top(0) - 0.073, z], posts);
  }
  for (let i = 0; i < 9; i++) {
    let z = back + (i + 0.5) * (front - back) / 9, c = shingles[(i + 2) % 5];
    part(2, 2);
    for (let side of [-1, 1]) {
      let x = side * 0.128;
      quad([0, top(0) + 0.092, z - 0.146], [x, top(x) + 0.082, z - 0.146], [x, top(x) + 0.082, z + 0.146], [0, top(0) + 0.092, z + 0.146], c, 1.08), quad([x, top(x) + 0.082, z - 0.146], [x, top(x) + 0.047, z - 0.146], [x, top(x) + 0.047, z + 0.146], [x, top(x) + 0.082, z + 0.146], c, 0.76);
    }
  }
  box(0, 1.925, 0.961, 0.65, 0.225, 0.043, "#4e6250", 0, 0);
  for (let x of [-0.235, 0.235]) box(x, 1.925, 0.987, 0.042, 0.044, 0.014, "#a29473", 3, 0);
  for (let i = 0; i < 3; i++) box((i - 1) * 0.112, 1.925, 0.988, 0.086, 0.057, 0.02, i === 1 ? "#e1ba7d" : "#bb9260", 0, 0);
  let m = b.mesh("Depot · timber, fieldstone and split cedar");
  return m.geometry.setAttribute("depotFinish223", new ce(finish, 4)), m.material.roughness = 0.91, campDepotFinish223(m.material), root.add(m, campDepotFloor223(h)), root;
}
function campDepotFloor223(h) {
  let p = [], a = [], index = [], ring = [0, 0.48, 0.8, 1];
  for (let k = 0; k < ring.length; k++) for (let i = 0; i < 24; i++) {
    let t = i * Math.PI * 2 / 24, R = ring[k] * (1 + 0.045 * Math.sin(i * 1.43) + 0.044 * Math.cos(i * 0.77)), x = 1.38 * Math.cos(t) * R, z = 0.025 + 1.4 * Math.sin(t) * R;
    if (p.push(x, h(x, z) + 0.027, z), a.push([0.73, 0.65, 0.25, 0][k]), k) {
      let u = (k - 1) * 24 + i, v = (k - 1) * 24 + (i + 1) % 24;
      index.push(u, u + 24, v, v, u + 24, v + 24);
    }
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(p, 3)), geo.setAttribute("contact223", new ce(a, 1)), geo.setIndex(index), geo.computeVertexNormals();
  let mat = new _s({ color: "#827251", transparent: !0, depthWrite: !1, side: oi, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-depot-gravel-contact223", mat.onBeforeCompile = (sh2) => {
    sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
attribute float contact223; varying float depotA223; varying vec2 depotXZ223;`).replace("#include <begin_vertex>", `#include <begin_vertex>
depotA223=contact223; depotXZ223=position.xz;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
varying float depotA223; varying vec2 depotXZ223;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 p=depotXZ223;
    float dirt=sin(p.x*19.+sin(p.y*8.)*.9)*sin(p.y*14.+sin(p.x*11.)*.7);
    float fleck=sin(p.x*66.+p.y*47.)*sin(p.y*57.-p.x*41.);
    float shade=1.-.28*(1.-smoothstep(.02,.40,abs(abs(p.x)-1.12)))*(1.-smoothstep(.80,1.21,p.y));
    diffuseColor.rgb*=shade*(1.+dirt*.15+fleck*.15*(1.-smoothstep(.7,1.8,fwidth(p.x*62.))));
    diffuseColor.a*=depotA223*(.80+.20*dirt);
   `);
  };
  let mesh = new Ft(geo, mat);
  return mesh.name = "Depot · compacted forest floor", mesh.userData.depotFloor223 = !0, mesh.castShadow = !1, mesh.receiveShadow = !0, mesh;
}
function campDepotFinish223(material) {
  material.customProgramCacheKey = () => "camp-depot-material223", material.onBeforeCompile = (sh2) => {
    sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
attribute vec4 depotFinish223; varying vec4 vDepotFinish223; varying vec3 vDepotP223;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vDepotFinish223=depotFinish223; vDepotP223=position;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
varying vec4 vDepotFinish223; varying vec3 vDepotP223;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 dp223=vDepotP223;
    vec4 dm223=vDepotFinish223;
    vec3 g223=dm223.y<.5?dp223.zyx:dm223.y<1.5?dp223.xzy:dp223.xyz;
    vec2 uv223=vec2(g223.x+g223.y*.62,g223.z);
    float dFade223=1.-smoothstep(.75,2.1,fwidth(uv223.x*58.));
    float knot223=sin(uv223.y*6.2+dm223.z)*sin(uv223.x*18.+dm223.w);
    float fiber223=sin(uv223.x*62.+knot223*1.07+dm223.z)
                   +.48*sin(uv223.x*125.+sin(uv223.y*12.+dm223.w)*.60);
    float split223=sin(uv223.x*21.+dm223.z+sin(uv223.y*6.)*.56);
    float grit223=sin(dp223.x*43.+dp223.z*31.+dm223.z)*sin(dp223.y*52.+dp223.z*36.+dm223.w);
    float block223=sin(dp223.x*19.+dp223.z*14.)*sin(dp223.y*13.+dp223.z*8.);
    float isStone223=1.-step(.4,abs(dm223.x-1.));
    float isMetal223=step(2.5,dm223.x);
    float pattern223=mix(.063*split223+.10*fiber223*dFade223,.117*block223+.092*grit223*dFade223,isStone223);
    float damp223=(1.-smoothstep(.07,.43,dp223.y))*(.12+isStone223*.12);
    diffuseColor.rgb*=1.+pattern223*(1.-isMetal223*.66)-damp223;
   `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor-pattern223*.08,.61,isMetal223);`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
    vec3 surfX223=dFdx(-vViewPosition),surfY223=dFdy(-vViewPosition);
    vec3 gradX223=cross(surfY223,normal),gradY223=cross(normal,surfX223);
    float det223=dot(surfX223,gradX223);
    vec3 relief223=sign(det223)*(dFdx(pattern223)*gradX223+dFdy(pattern223)*gradY223);
    if(abs(det223)>1e-8) normal=normalize(abs(det223)*normal-relief223*.024);
   `);
  };
}
var campTrailPaint40 = /* @__PURE__ */ new Map();
function campSignPaint40(kind, svg) {
  let key = svg || kind;
  if (campTrailPaint40.has(key)) return campTrailPaint40.get(key);
  let canvas = document.createElement("canvas");
  canvas.width = 256, canvas.height = 256;
  let c = canvas.getContext("2d"), map = new _o(canvas);
  map.colorSpace = Qe, map.anisotropy = 2;
  let paintColor = { yard: "#884a39", meal: "#854b36", house: "#4c6056", train: "#395956", cart: "#395956", coin: "#784e34", meat: "#884b3c", lock: "#52615b" }[kind] || "#37594e", ivory = paintColor, ochre = "#795236", dark = "#d7b384", line = (pts, width, col) => {
    c.beginPath(), pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)), c.strokeStyle = col, c.lineWidth = width, c.stroke();
  }, fill = (pts, col) => {
    c.beginPath(), pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)), c.closePath(), c.fillStyle = col, c.fill();
  }, circle = (x, y, r, col) => {
    c.beginPath(), c.arc(x, y, r, 0, Math.PI * 2), c.fillStyle = col, c.fill();
  };
  function paint(img) {
    c.fillStyle = "#fff", c.fillRect(0, 0, 256, 256), c.save(), c.translate(0, 11), c.fillStyle = "#b48353", c.fillRect(0, 0, 256, 154), c.fillStyle = "#c79a65", c.fillRect(0, 0, 256, 49), c.fillStyle = "#be8e59", c.fillRect(0, 101, 256, 51);
    let grain = ["#e1b680", "#aa7851", "#be9060", "#bd9061"];
    for (let row = 0; row < 31; row++) {
      let x = (row * 79 + 27) % 130 - 15, y = 5 + row * 4.9, len = 23 + row * 29 % 109;
      line([[x, y], [x + len * 0.3, y - 0.9], [x + len * 0.67, y + 0.45], [x + len, y - 0.2]], row % 3 ? 0.85 : 1.55, grain[row % 4]);
    }
    let timber = ["#e2c694", "#d8b586", "#d7b182"];
    for (let k = 0; k < 3; k++) {
      let y = 12 + k * 44;
      c.fillStyle = timber[k], c.fillRect(9, y, 238, 44);
      for (let j = 0; j < 4; j++) {
        let sx2 = 13 + (j * 61 + k * 19) % 155, gy = y + 8 + j * 9;
        line([[sx2, gy], [sx2 + 17, gy - 1.2], [sx2 + 42, gy], [sx2 + 55, gy - 0.6]], 1.55, ["#c69b6b", "#ebce9c"][j % 2]);
      }
    }
    if (fill([[9, 10], [245, 10], [245, 18], [9, 19]], paintColor), fill([[11, 135], [242, 134], [242, 138], [12, 139]], "#b89262"), line([[19, 96], [31, 92], [39, 92], [46, 95], [37, 97], [28, 96]], 1.65, "#be9566"), line([[43, 34], [69, 35], [84, 34]], 1.7, "#bf9668"), c.lineCap = "round", c.lineJoin = "round", img)
      "filter" in c && (c.filter = "saturate(.64)"), c.drawImage(img, 76, 23, 105, 105), "filter" in c && (c.filter = "none");
    else if (kind === "log" || kind === "logs")
      for (let [x, y] of [[109, 83], [143, 83], [127, 58]])
        fill([[x - 24, y + 6], [x - 3, y - 9], [x + 15, y - 9], [x + 16, y + 12], [x - 8, y + 24], [x - 24, y + 19]], ochre), circle(x - 13, y + 15, 13, ivory), circle(x - 13, y + 15, 5, dark);
    else if (kind === "boards" || kind === "plank")
      for (let [x, y] of [[-7, 22], [6, 9], [0, -6]])
        fill([[62 + x, 79 + y], [165 + x, 52 + y], [191 + x, 58 + y], [90 + x, 87 + y]], ivory), fill([[90 + x, 89 + y], [191 + x, 60 + y], [191 + x, 68 + y], [90 + x, 97 + y]], ochre);
    else if (kind === "meal") {
      fill([[69, 76], [179, 76], [170, 97], [152, 110], [106, 110], [85, 101]], ivory), line([[102, 115], [152, 115]], 5, ochre), line([[86, 74], [79, 68], [66, 69]], 5, ochre), line([[177, 74], [184, 68], [193, 68]], 5, ochre);
      for (let x of [106, 126, 146]) line([[x, 64], [x + 4, 56], [x - 1, 49], [x + 3, 41]], 4.5, ivory);
    } else if (kind === "yard")
      fill([[75, 37], [90, 38], [90, 58], [87, 67], [82, 70], [80, 112], [72, 112], [74, 70], [68, 65], [66, 58], [67, 38], [71, 38], [71, 55], [75, 55]], ivory), circle(134, 76, 39, ivory), circle(134, 76, 29, dark), circle(134, 76, 24, ochre), fill([[187, 38], [189, 38], [188, 111], [180, 111], [180, 78], [174, 76], [177, 53]], ivory);
    else if (kind === "innBed44")
      line([[63, 109], [63, 59]], 9, ivory), line([[64, 93], [173, 93], [173, 108]], 9, ivory), fill([[70, 85], [70, 74], [89, 74], [95, 81], [98, 85]], ochre), fill([[98, 83], [98, 64], [154, 64], [173, 73], [173, 86]], ivory), circle(162, 44, 12, ochre), circle(167, 40, 10, dark), line([[80, 111], [152, 111]], 3, ochre);
    else if (kind === "boom43") {
      for (let i = 0; i < 4; i++) {
        let dz = i * 10;
        line([[60, 72 + dz], [154, 49 + dz]], 10, dark), line([[62, 70 + dz], [154, 47 + dz]], 6, ochre), circle(62, 71 + dz, 3, ivory);
      }
      for (let x of [84, 133]) line([[x, 64 - (x - 84) * 0.25], [x + 3, 99 - (x - 84) * 0.25]], 4, ivory);
      line([[102, 119], [119, 114], [139, 119], [161, 112], [175, 112]], 3, ivory);
    } else if (kind === "waterwheel43") {
      circle(107, 78, 33, ochre), circle(107, 78, 25, dark);
      for (let i = 0; i < 8; i++) {
        let a = i * Math.PI / 4;
        line([[107, 78], [107 + Math.sin(a) * 25, 78 + Math.cos(a) * 25]], 4, ivory);
      }
      circle(107, 78, 6, ochre), line([[141, 63], [160, 48], [185, 62]], 6, ivory), line([[146, 63], [146, 91], [179, 91], [179, 63]], 4, ochre), line([[66, 119], [81, 114], [96, 120], [111, 114], [126, 120], [142, 114], [158, 120]], 3, ivory);
    } else if (kind === "rye42") {
      fill([[58, 92], [68, 75], [86, 65], [114, 60], [137, 61], [159, 70], [174, 87], [173, 96], [151, 104], [92, 109], [66, 104]], ochre), fill([[65, 99], [87, 102], [149, 96], [172, 88], [173, 99], [155, 106], [92, 113], [69, 108]], ivory);
      for (let x of [82, 101, 120]) line([[x, 78], [x + 7, 74], [x + 14, 71]], 4.5, dark);
      line([[149, 74], [166, 48], [182, 29]], 4.5, ivory);
      for (let [x, y] of [[162, 54], [168, 46], [174, 38]])
        fill([[x, y], [x - 7, y - 1], [x - 9, y - 12], [x - 3, y - 8]], ivory), fill([[x + 4, y - 2], [x + 15, y - 4], [x + 19, y - 12], [x + 9, y - 9]], ochre);
    } else if (kind === "join41")
      fill([[58, 72], [177, 63], [199, 74], [81, 87]], ivory), fill([[63, 72], [62, 47], [67, 45], [72, 68], [170, 59], [171, 39], [178, 38], [184, 65], [178, 69]], ivory), fill([[66, 48], [171, 39], [171, 51], [69, 61]], ochre), fill([[75, 86], [85, 86], [84, 109], [76, 110]], ivory), fill([[177, 78], [187, 75], [185, 99], [177, 101]], ivory), line([[84, 99], [178, 88]], 4, ochre);
    else if (kind === "chair")
      fill([[96, 36], [107, 36], [113, 69], [160, 69], [165, 84], [158, 88], [155, 117], [146, 117], [145, 89], [116, 91], [114, 115], [105, 115], [103, 89], [97, 81]], ivory), fill([[104, 37], [144, 34], [149, 54], [109, 59]], ochre);
    else if (kind === "train" || kind === "cart") {
      if (kind === "train")
        fill([[68, 85], [68, 53], [64, 53], [64, 45], [119, 45], [119, 52], [113, 53], [113, 72], [152, 72], [152, 58], [149, 51], [170, 51], [166, 58], [165, 75], [176, 78], [180, 88], [186, 92], [185, 97], [66, 97]], ivory), c.fillStyle = dark, c.fillRect(80, 54, 20, 17);
      else {
        fill([[63, 65], [183, 65], [172, 89], [77, 89]], ivory), line([[64, 95], [183, 95]], 5, ochre);
        for (let x of [93, 125, 157])
          circle(x, 60, 13, ochre), circle(x, 60, 5, dark);
      }
      for (let x of [89, 123, 157])
        circle(x, 101, 12, ochre), circle(x, 101, 5, dark);
    } else if (kind === "house")
      fill([[65, 73], [119, 36], [168, 70], [157, 74], [119, 50], [78, 78]], ochre), fill([[84, 76], [120, 53], [155, 76], [155, 110], [129, 110], [129, 88], [111, 88], [111, 110], [84, 110]], ivory), fill([[154, 51], [162, 43], [191, 66], [183, 71]], ochre), fill([[161, 73], [169, 64], [181, 74], [181, 99], [161, 99]], ivory);
    else if (kind === "sapling48")
      line([[91, 110], [127, 107], [162, 110]], 5, ochre), line([[126, 104], [125, 84], [132, 66]], 6, ivory), fill([[127, 85], [109, 84], [88, 67], [82, 52], [103, 56], [122, 66]], ivory), fill([[129, 73], [133, 54], [151, 43], [175, 40], [168, 55], [152, 68]], "#4c7652"), line([[100, 64], [125, 83]], 2.2, "#aac087"), line([[134, 68], [161, 49]], 2.3, "#b4c58d");
    else if (kind === "coin")
      for (let [x, y] of [[104, 83], [130, 72], [145, 94]])
        circle(x, y, 24, ochre), circle(x, y, 18, dark), circle(x, y, 14, ivory);
    else kind === "lock" ? (c.strokeStyle = ivory, c.lineWidth = 11, c.beginPath(), c.arc(128, 65, 25, Math.PI, Math.PI * 2), c.stroke(), fill([[95, 63], [160, 63], [160, 109], [95, 109]], ochre), circle(128, 81, 7, dark), line([[128, 84], [128, 94]], 5, dark)) : kind === "meat" && (fill([[79, 80], [89, 57], [113, 47], [143, 56], [166, 77], [144, 98], [118, 106], [92, 101]], ivory), fill([[90, 79], [100, 63], [114, 58], [139, 65], [154, 77], [139, 88], [114, 97], [98, 93]], "#b9694d"), circle(111, 77, 8, ivory));
    c.lineWidth = 1, c.lineCap = "butt", c.globalAlpha = 0.5;
    for (let y of [55, 99])
      line([[3, y], [126, y + 0.4], [251, y + 0.65]], 1.8, "#805d3e"), line([[3, y + 1.9], [122, y + 2.3], [251, y + 2.5]], 1.2, "#efd7a6");
    c.globalAlpha = 1;
    for (let x of [29, 227])
      circle(x, 77.5, 4.2, "#253c37"), circle(x - 0.7, 76.5, 2.4, "#c1b69a");
    c.restore(), map.needsUpdate = !0;
  }
  if (paint(), svg) {
    let im2 = new Image();
    im2.onload = () => paint(im2), im2.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  return campTrailPaint40.set(key, map), map;
}
function campTimberSign40(kind, center = 1.02, width = 1.3, svg = null, wall = !1) {
  let b = new CampTimberBatch(), h = width * 0.58, depth = width * 0.09, tilt = 0.43, cs2 = Math.cos(tilt), sn2 = Math.sin(tilt), toXYZ = (u, v, d) => [u * width, center + v * h * cs2 + d * sn2, -v * h * sn2 + d * cs2];
  if (!wall) {
    let side = width * 0.2;
    for (let x of [-side, side])
      b.box(x, center * 0.5, -0.075, 0.085 * width, center + 0.06, 0.105 * width, "#71543d"), b.box(x, 0.085, -0.075, 0.099 * width, 0.17, 0.119 * width, "#716754");
    b.box(0, center - h * 0.1, -0.16, width * 0.69, 0.11, 0.1, "#85623f");
  }
  let ring = [[-0.445, -0.5], [0.44, -0.5], [0.5, -0.38], [0.5, 0.375], [0.445, 0.5], [-0.443, 0.5], [-0.5, 0.384], [-0.5, -0.39]], verts = (pt2, d) => toXYZ(pt2[0], pt2[1], d);
  for (let j = 0; j < ring.length; j++) {
    let a = ring[j], n = ring[(j + 1) % ring.length];
    b.quad(verts(a, 0), verts(a, depth), verts(n, depth), verts(n, 0), "#9b7049"), b.face(toXYZ(0, 0, 0), verts(n, 0), verts(a, 0), "#996b47");
  }
  let texcoords = Array(b.ps.length / 3 * 2).fill(0);
  for (let k = 0; k < texcoords.length; k += 2)
    texcoords[k] = 0.9, texcoords[k + 1] = 0.09;
  for (let j = 0; j < ring.length; j++) {
    let a = ring[j], n = ring[(j + 1) % ring.length];
    b.face(toXYZ(0, 0, depth), verts(a, depth), verts(n, depth), "#ffffff");
    for (let [u, v] of [[0, 0], a, n]) texcoords.push(0.5 + 0.966 * u, 1 - (88 - v * 151) / 256);
  }
  let mesh = b.mesh("painted timber · " + kind);
  return mesh.geometry.setAttribute("uv", new ce(texcoords, 2)), mesh.material.map = campSignPaint40(kind, svg), mesh.material.side = 0, mesh.material.roughness = 0.92, mesh.castShadow = !1, mesh.userData.signCenter40 = center + depth * sn2, mesh.userData.signZ40 = depth * cs2, mesh.userData.signWidth40 = width, mesh.userData.signHeight40 = h * cs2, mesh;
}
function campSurveyBoundary(radius) {
  let b = new CampTimberBatch(), r = radius * 0.707;
  for (let x of [-r, r]) for (let z of [-r, r]) {
    let tilt = 0.055 * Math.sin((x + 1.3) * z);
    b.box(x, 0.195, z, 0.085, 0.39, 0.085, "#896440", tilt), b.box(x, 0.358, z, 0.091, 0.064, 0.093, "#ceb789", tilt), b.box(x, 0.397, z, 0.08, 0.019, 0.082, "#78583d", tilt), b.box(x, 0.253, z, 0.095, 0.03, 0.097, "#a28058");
  }
  let ropes = [[[-r, -r], [r, -r]], [[-r, -r], [-r, r]], [[r, -r], [r, r]]];
  for (let [a, e] of ropes) {
    let point = (t) => [a[0] + (e[0] - a[0]) * t, 0.26 - 0.21 * t * (1 - t), a[1] + (e[1] - a[1]) * t];
    for (let i = 0; i < 4; i++) {
      let p = point(i / 4), q = point((i + 1) / 4), dx2 = q[0] - p[0], dz = q[2] - p[2], len = Math.hypot(dx2, dz), ox2 = 0.01 * dz / len, oz = -0.01 * dx2 / len;
      b.quad([p[0] + ox2, p[1], p[2] + oz], [p[0] - ox2, p[1], p[2] - oz], [q[0] - ox2, q[1], q[2] - oz], [q[0] + ox2, q[1], q[2] + oz], "#d4c39b"), b.quad([p[0], p[1] - 0.011, p[2]], [q[0], q[1] - 0.011, q[2]], [q[0], q[1] + 0.011, q[2]], [p[0], p[1] + 0.011, p[2]], "#bdab81");
    }
  }
  return b.mesh("field-survey-boundary");
}
function campGoodsDeck(size, type, store = !1) {
  let g = new rt(), b = new CampTimberBatch(), half = size / 2, rows = store ? 6 : 5, timber = ["#b18559", "#a87c50", "#ba9162", "#ad8052", "#c09564", "#b0875b"];
  for (let x of [-0.3, 0.3]) b.box(x * size, 0.07, 0, 0.14, 0.14, size, "#634934");
  for (let i = 0; i < rows; i++) {
    let z = -half + size * (i + 0.5) / rows, grain = i * 2.399, sz = size * (0.966 + 0.012 * Math.sin(grain));
    b.box(0, 0.145, z, sz, 0.095, size / rows - 0.018, timber[i]);
    for (let side of [-1, 1]) b.box(side * size * 0.35, 0.195, z, 0.035, 0.011, 0.035, "#514b3e");
    let x = size * 0.15 * Math.sin(grain);
    b.quad([x - 0.19, 0.194, z + 0.028], [x - 0.025, 0.194, z + 0.017], [x + 0.22, 0.194, z + 0.021], [x + 0.025, 0.194, z + 0.031], "#805c42");
  }
  for (let side of [-1, 1])
    b.box(side * (half - 0.046), 0.17, 0, 0.073, 0.07, size, "#71553a"), b.box(side * (half - 0.046), 0.207, -half + 0.1, 0.078, 0.012, 0.15, "#bca774");
  for (let x of [-0.29, 0.29]) {
    let z = half - 0.15, dir = type === "plank" ? -1 : 1;
    b.quad([x - 0.105, 0.197, z - dir * 0.08], [x - 0.035, 0.197, z - dir * 0.08], [x + 0.08, 0.197, z + dir * 0.025], [x, 0.197, z + dir * 0.06], "#efdb9d"), b.quad([x - 0.105, 0.197, z + dir * 0.16], [x - 0.035, 0.197, z + dir * 0.16], [x + 0.08, 0.197, z + dir * 0.025], [x, 0.197, z - dir * 5e-3], "#efdb9d");
  }
  if (store)
    for (let x of [-half + 0.115, half - 0.115])
      for (let z of [-half + 0.18, half - 0.25]) {
        let left = x - 0.042, right = x + 0.042, front = z + 0.1, back = z - 0.1;
        b.quad([left, 0.194, front], [right, 0.194, front], [right, 0.34, back], [left, 0.34, back], "#b08754"), b.face([left, 0.194, front], [left, 0.34, back], [left, 0.194, back], "#775638"), b.face([right, 0.194, front], [right, 0.194, back], [right, 0.34, back], "#775638"), b.box(x, 0.201, front, 0.114, 0.018, 0.062, "#63675a"), b.box(x, 0.215, front, 0.032, 0.017, 0.03, "#b5a681");
      }
  if (g.add(b.mesh("timber-loading-deck")), !store && type !== "plank") {
    let sign = Ua(type, 0.89, 0.64);
    sign.position.set(half - 0.05, 0, -half - 0.04), g.add(sign);
  }
  return g;
}
function campMillGroundSample229(x, z) {
  let p = Oe.sawmill;
  return CAMP_START_FLOOR_238.offsetAt(p.x + z, p.z - x);
}
function campMillFieldstone229(b, x, z) {
  let h = campMillGroundSample229, gy = h(x, z), pal = ["#777568", "#908878", "#7f7b6e", "#6b6d60", "#a19884"];
  function row(rx2, rz, top, c) {
    let L = [], M = [], U = [], o = x * 0.97 + z * 0.87;
    for (let i = 0; i < 8; i++) {
      let a = i * 6.283185307 / 8 + o, r = 1 + 0.103 * Math.sin(i * 2.7 + x + z), dx2 = Math.cos(a) * rx2 * r, dz = Math.sin(a) * rz * r;
      L.push([x + dx2 * 0.92, top > 0.18 ? 0.094 : h(x + dx2, z + dz) - 0.024, z + dz * 0.93]), M.push([x + dx2, gy + top * 0.7 + 0.017 * Math.sin(i * 2.03), z + dz]), U.push([x + dx2 * 0.79, gy + top * (1 + 0.053 * Math.sin(i * 1.97)), z + dz * 0.78]);
    }
    for (let i = 0; i < 8; i++) {
      let j = (i + 1) % 8, k = pal[(i + c) % 5];
      b.quad(L[i], M[i], M[j], L[j], k, 0.83), b.quad(M[i], U[i], U[j], M[j], k, 0.99), b.face([x, gy + top, z], U[j], U[i], k, 1.1);
    }
  }
  if (row(0.248, 0.229, 0.147, 1), row(0.165, 0.157, 0.242, 3), z > 0 && x > 0) return;
  let tones = ["#5f743d", "#738348", "#879253"];
  for (let i = 0; i < 5; i++) {
    let X = x + Math.sign(x) * (0.22 + 0.054 * Math.sin(i * 2.35)), Z = z + 0.178 * Math.sin(i * 2.41 + x);
    if (CAMP_START_FLOOR_238.track(Oe.sawmill.x + Z, Oe.sawmill.z - X) < 0.4) continue;
    let Y = h(X, Z) + 0.01;
    for (let j = 0; j < 3; j++) {
      let a = i * 1.6 + j * 2.09, dx2 = Math.cos(a) * 0.08, dz = Math.sin(a) * 0.08;
      b.face([X + dz * 0.23, Y, Z - dx2 * 0.23], [X - dz * 0.24, Y, Z + dx2 * 0.24], [X + dx2, Y + 0.071 + 0.029 * j, Z + dz], tones[(i + j) % 3], 0.93);
    }
  }
}
function campMillStockyard229() {
  let h = campMillGroundSample229, N = 28, R = [0.015, 0.53, 0.8, 1], p = [], a = [], idx = [];
  for (let k = 0; k < R.length; k++) for (let i = 0; i < N; i++) {
    let t = i * 6.2831853 / N, r = R[k] * (1 + 0.045 * Math.sin(i * 1.71) + 0.025 * Math.cos(i * 0.83)), x = 1.86 * Math.cos(t) * r, z = 0.21 + 2.35 * Math.sin(t) * r, mound = 0.067 * Math.exp(-(Math.pow((Math.abs(x) - 1.34) / 0.28, 2) + Math.pow((Math.abs(z) - 1.49) / 0.38, 2)));
    if (p.push(x, h(x, z) + 0.017 + mound, z), a.push([0.77, 0.73, 0.4, 0][k]), k) {
      let u = (k - 1) * N + i, v = (k - 1) * N + (i + 1) % N;
      idx.push(u, u + N, v, v, u + N, v + N);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("millCover229", new ce(a, 1)), g.setIndex(idx), g.computeVertexNormals();
  let mat = new _s({ color: "#937754", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-mill-apron229", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float millCover229;varying float vMillCover229;varying vec2 vMillXZ229;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vMillCover229=millCover229;vMillXZ229=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vMillCover229;varying vec2 vMillXZ229;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 p229=vMillXZ229;
    float q229=sin(p229.x*9.+sin(p229.y*6.)*1.2)*cos(p229.y*12.+p229.x*5.);
    float grit229=sin(p229.x*65.+cos(p229.y*29.)*2.)*sin(p229.y*54.-p229.x*12.);
    float cover229=(1.-smoothstep(.0,.58,length(max(abs(p229)-vec2(1.05,1.34),0.))))*.20;
    float leg229=(1.-smoothstep(.065,.30,length(abs(p229)-vec2(1.16,1.42))))*.21;
    float sawdust229=(1.-smoothstep(.10,.82,length((p229-vec2(.02,1.69))*vec2(.84,1.45))))*(.20+q229*.11);
    diffuseColor.rgb*=1.+q229*.118+grit229*.089*(1.-smoothstep(.65,1.9,length(fwidth(p229*60.))))-cover229-leg229+sawdust229;
    diffuseColor.a*=vMillCover229*(.87+.13*q229);
   `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Sawmill · slope, sawdust and contact shadows", mesh.receiveShadow = !0, mesh.userData.siteArt224 = !0, mesh;
}
function campMillTimber229(mesh, roof) {
  let m = mesh.material;
  return m.customProgramCacheKey = () => roof ? "camp-mill-roof229" : "camp-mill-wood229", m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vSawmill229;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vSawmill229=position;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vSawmill229;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 mill229=vSawmill229;
    float phase229=${roof ? "mill229.x*70.+sin(mill229.z*6.)" : "(mill229.x*.69+mill229.z*.82)*62.+sin(mill229.y*6.)"};
    float fade229=1.-smoothstep(.66,2.,fwidth(phase229));
    float flow229=sin(phase229)+.53*cos(phase229*1.63+mill229.y*4.8);
    float wear229=sin(mill229.z*13.+mill229.x*6.)*sin(mill229.y*19.-mill229.x*5.);
    float wet229=${roof ? "smoothstep(.65,1.83,abs(mill229.z))*.11" : "(1.-smoothstep(.11,.47,mill229.y))*.18"};
    diffuseColor.rgb*=1.+flow229*fade229*.092+wear229*.068-wet229*(.73+.27*wear229);
   `);
  }, mesh;
}
function campMillRoof() {
  let b = new CampTimberBatch(), tiles = ["#985b39", "#b5764c", "#a86943", "#b88053", "#af6c44", "#986346", "#ba8059"], eave = 1.83, width = 1.435, slope = 0.557, row = 0.4;
  for (let side of [-1, 1]) {
    for (let course = 0; course < 5; course++) {
      let edge = eave - course * row, peak = Math.max(0.025, edge - 0.54), step = 0.335, offset = course % 2 * step / 2;
      for (let j = 0; j < 10; j++) {
        let left = Math.max(-width, -width - offset + j * step), right = Math.min(width, -width - offset + (j + 1) * step);
        if (right - left < 0.045) continue;
        let seed = course * 16 + j + (side > 0 ? 11 : 1), outer = edge + 0.021 * Math.sin(seed * 7), inner = peak, lip = 0.038, pt2 = (x, z, h = 0) => [x, 3.31 - Math.abs(z) * slope + 0.057 + course * 9e-3 + h, side * z], p = pt2(left + 8e-3, outer), q = pt2(right - 9e-3, outer + 9e-3 * Math.sin(seed)), r = pt2(right - 9e-3, inner), s = pt2(left + 8e-3, inner), color = tiles[seed * 17 % tiles.length];
        if (b.quad(p, q, r, s, color), b.quad(p, pt2(left + 8e-3, outer, -lip), pt2(right - 9e-3, outer, -lip), q, "#795039"), b.quad(p, s, pt2(left + 8e-3, inner, -lip), pt2(left + 8e-3, outer, -lip), "#88583a"), right - left > 0.17) {
          let x = left + (right - left) * (0.3 + 0.19 * Math.sin(seed));
          b.face(pt2(x, outer - 0.015, 1e-3), pt2(x + 0.012, outer - 0.012, 1e-3), pt2(x + 0.028, outer - 0.18, 1e-3), "#875835");
        }
      }
    }
    for (let x of [-1.435, 1.435]) {
      let a = [x, 3.365, 0], c = [x, 2.33, side * 1.875];
      b.quad(a, [x, 3.255, 0], [x, 2.2, side * 1.875], c, "#985c38"), b.quad([x, 3.272, 0], [x, 3.24, 0], [x, 2.21, side * 1.875], [x, 2.244, side * 1.875], "#dab178");
    }
    b.box(0, 2.27, side * 1.78, 2.91, 0.095, 0.15, "#835538");
  }
  b.box(0, 3.39, 0, 2.95, 0.115, 0.15, "#764d34");
  for (let x of [-1.32, 0, 1.32]) b.box(x, 3.399, 0, 0.05, 0.119, 0.16, "#a39370");
  return campMillTimber229(b.mesh("shingled-sawmill-roof"), !0);
}
function campMillBlade() {
  let b = new CampTimberBatch(), num = 26, pt2 = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z];
  for (let i = 0; i < num; i++) {
    let a = i / num * Math.PI * 2, n = (i + 1) / num * Math.PI * 2, p = pt2(0.346, a, 0.023), q = pt2(0.346, n, 0.023);
    b.face([0, 0, 0.023], p, q, i % 5 ? "#a5b3b0" : "#bdc5b7");
    let tip = pt2(0.4, a + 0.022, 0.02);
    b.face(p, tip, pt2(0.346, a + 0.159, 0.023), "#e1e3c9"), b.quad(p, pt2(0.35, a, -0.012), pt2(0.4, a + 0.022, -0.012), tip, "#586a66"), b.face([0, 0, -0.014], pt2(0.346, n, -0.014), pt2(0.346, a, -0.014), "#899c99"), b.face([0, 0, 0.029], pt2(0.093, a, 0.029), pt2(0.093, n, 0.029), "#5f6455"), b.face([0, 0, 0.037], pt2(0.04, a, 0.037), pt2(0.04, n, 0.037), "#deb568");
  }
  for (let i = 0; i < 4; i++) {
    let a = i * Math.PI / 2;
    b.quad(pt2(0.16, a, 0.026), pt2(0.24, a + 0.09, 0.026), pt2(0.252, a + 0.26, 0.026), pt2(0.18, a + 0.18, 0.026), "#596e69");
  }
  return b.mesh("cutting-wheel");
}
var campFeedGeometries = /* @__PURE__ */ new Map();
function campBillet(kind) {
  if (campFeedGeometries.has(kind)) return campFeedGeometries.get(kind);
  let g = campLogGeometry(0.147, 1, {billet:true}), c = g.getAttribute("color"), n = g.getAttribute("normal"), col = new lt();
  if (kind !== "log_pine")
    for (let i = 0; i < c.count; i += 3) {
      if (Math.abs(n.getY(i)) > 0.97) continue;
      let shade = i / 3 % 5;
      col.set(kind === "log_birch" ? ["#d8c5a2", "#ede0bf", "#b6aa95", "#dacfb9", "#bcb8a4"][shade] : kind === "log_oak" ? ["#684737", "#78533b", "#806049", "#634530", "#876044"][shade] : ["#784c37", "#916047", "#81563d", "#654634", "#855e3c"][shade]);
      if (g.attributes.uv.getX(i)!==Math.fround(.04)) col.multiplyScalar(timberLight);
      for (let j = 0; j < 3; j++) c.setXYZ(i + j, col.r, col.g, col.b);
    }
  return g.rotateZ(Math.PI / 2), campFeedGeometries.set(kind, g), g;
}
function campMillFrame() {
  let b = new CampTimberBatch();
  for (let x of [-1.16, 1.16]) for (let z of [-1.42, 1.42]) {
    campMillFieldstone229(b, x, z), b.box(x, 1.26, z, 0.19, 2.14, 0.19, "#9b714c"), b.box(x + 0.029, 1.26, z + 0.096, 0.021, 1.8, 5e-3, "#b4885c");
    for (let y of [0.37, 2.03]) b.box(x, y, z, 0.203, 0.06, 0.203, "#665d4e");
    b.box(x - Math.sign(x) * 0.15, 1.94, z, 0.51, 0.092, 0.105, "#af8052", Math.sign(x) * 0.76);
  }
  for (let x of [-1.16, 1.16]) {
    b.box(x, 2.22, 0, 0.21, 0.22, 3.16, "#986b45");
    let front = x < 0 ? -0.108 : 0.108;
    b.face([x + front, 2.31, -1.61], [x + front, 2.31, 1.61], [x + front, 3.24, 0], "#62755c");
    for (let i = -4; i <= 4; i++) {
      let z = i * 0.3, y = 3.22 - Math.abs(z) * 0.57;
      b.box(x + front, 2.32 + (y - 2.32) * 0.5, z, 0.047, y - 2.32, 0.018, "#889279");
    }
    b.box(x + front, 2.29, 0, 0.096, 0.09, 3.24, "#cf9a64");
  }
  for (let z of [-1.42, 1.42]) b.box(0, 2.16, z, 2.68, 0.19, 0.21, "#af8152");
  for (let i = 0; i < 16; i++) {
    let a = i * Math.PI / 8, c = (i + 1) * Math.PI / 8, r = 0.25, point = (angle, size, depth) => [-1.315 - depth, 2.7 + size * Math.sin(angle), size * Math.cos(angle)];
    b.face(point(a, 0, 0), point(c, r, 0), point(a, r, 0), "#394e45"), b.face(point(a, r, 0), point(c, r, 0), point(a + 0.08, r + 0.047, 0), "#d6bc7f"), b.face(point(a, 0, 3e-3), point(c, 0.153, 3e-3), point(a, 0.153, 3e-3), "#bda36e");
  }
  for (let x of [-0.81, 0.77]) for (let z of [-0.74, -0.26]) b.box(x, 0.39, z, 0.14, 0.78, 0.14, "#856044");
  for (let i = 0; i < 4; i++) b.box(-0.02, 0.83, -0.78 + i * 0.18, 1.91, 0.13, 0.166, i % 2 ? "#bd935e" : "#cb9e6c");
  b.box(0.59, 0.91, -0.33, 0.21, 0.11, 0.24, "#6f796f"), b.box(0.72, 0.94, -0.33, 0.085, 0.18, 0.245, "#87958a"), b.box(-0.45, 0.912, -0.5, 0.42, 0.037, 0.053, "#996d42"), b.box(-0.64, 0.928, -0.5, 0.084, 0.11, 0.18, "#686e60");
  for (let i = 0; i < 4; i++) b.box(0.49, 0.47 + i * 0.26, -1.42, 1.37, 0.225, 0.1, i % 2 ? "#99734d" : "#a17f58");
  return campMillTimber229(b.mesh("timber-frame-and-gable"), !1);
}
function campMillRollers230(parent) {
  let b = new CampTimberBatch(), n = 14, R = 0.052, Z = 0.245, h = (a, r, z) => [Math.cos(a) * r, Math.sin(a) * r, z];
  for (let i = 0; i < n; i++) {
    let t = i * 6.283185307 / n, u = (i + 1) * 6.283185307 / n, color = i === 0 ? "#b8c5b7" : i % 3 === 0 ? "#667d79" : "#758d88";
    b.quad(h(t, R, -Z), h(u, R, -Z), h(u, R, Z), h(t, R, Z), color);
    for (let s of [-1, 1])
      b.quad(h(t, R, Z * s), h(u, R, Z * s), h(u, 0.039, (Z + 0.015) * s), h(t, 0.039, (Z + 0.015) * s), "#465650"), b.face(h(t, 0.039, (Z + 0.015) * s), h(u, 0.039, (Z + 0.015) * s), [0, 0, (Z + 0.015) * s], i === 0 ? "#c3a46c" : "#58675f"), b.quad(h(t, 0.023, (Z + 0.015) * s), h(u, 0.023, (Z + 0.015) * s), h(u, 0.022, (Z + 0.04) * s), h(t, 0.022, (Z + 0.04) * s), "#a2a796");
  }
  let body = b.mesh("roller geometry"), xs2 = [-1.15, -0.86, -0.58, -0.29, 0.3, 0.6, 0.89, 1.09], rollers = new ze(body.geometry, body.material, xs2.length), axis = new Xt();
  rollers.name = "Sawmill · eight turning steel rollers", rollers.receiveShadow = !0, rollers.castShadow = !1, rollers.frustumCulled = !1;
  let last = 1 / 0;
  function pose(angle) {
    if (!(Math.abs(angle - last) < 0.012)) {
      last = angle;
      for (let i = 0; i < xs2.length; i++)
        axis.position.set(xs2[i], 0.69, 0), axis.rotation.set(0, 0, angle + i % 3 * 1.2), axis.updateMatrix(), rollers.setMatrixAt(i, axis.matrix);
      rollers.instanceMatrix.needsUpdate = !0;
    }
  }
  return pose(0), parent.add(rollers), pose;
}
function campMillHardware230(b) {
  let dark = "#485952", iron = "#62716a", rust = "#90724e";
  for (let x of [-1.15, -0.86, -0.58, -0.29, 0.3, 0.6, 0.89, 1.09])
    for (let z of [-0.277, 0.277]) {
      b.box(x, 0.674, z, 0.095, 0.102, 0.056, dark), b.box(x, 0.719, z, 0.102, 0.04, 0.075, iron);
      for (let u of [-0.035, 0.035]) b.box(x + u, 0.747, z, 0.019, 0.016, 0.018, "#b3b19c");
    }
  const frameCount=b.ps.length/3;
  let pt2 = (a, r, z) => [r * Math.cos(a), 0.756 + r * Math.sin(a), z], n = 13;
  for (let i = 0; i < n; i++) {
    let a = 0.31 + i * 2.52 / n, c = 0.31 + (i + 1) * 2.52 / n, z = -0.1;
    b.quad(pt2(a, 0.421, z), pt2(c, 0.421, z), pt2(c, 0.462, z), pt2(a, 0.462, z), i % 4 ? iron : "#6b7c73"), b.quad(pt2(a, 0.462, z), pt2(c, 0.462, z), pt2(c, 0.462, -0.066), pt2(a, 0.462, -0.066), dark);
  }
  b.box(-0.05, 0.805, -0.296, 0.42, 0.13, 0.115, "#54635a"), b.box(-0.045, 0.837, -0.364, 0.44, 0.1, 0.043, "#69776c");
  for (let i = 0; i < 5; i++) b.box(-0.181 + i * 0.065, 0.836, -0.39, 0.025, 0.054, 0.012, "#3f5048");
  b.box(-0.23, 0.829, -0.396, 0.042, 0.053, 0.019, rust);
  return frameCount;
}
function campMillCutFX230(m, cut, dt, play) {
  if (!play?.vfx || dt <= 0 || campPlanMotion60.matches || (m.dust -= dt, m.dust > 0)) return;
  let first = !m.contact230;
  m.contact230 = !0, m.dust = first ? 0.1 : 0.135 + (cut > 0.85 ? 0.041 : 0), m.cutPoint.set(0, 0.957, 0.027), m.rig.localToWorld(m.cutPoint), m.boardPoint.set(-1, 0.957, 0.16), m.rig.localToWorld(m.boardPoint);
  let c = m.cutPoint, d = m.boardPoint, heading = Math.atan2(d.z - c.z, d.x - c.x);
  play.vfx.spawn(first ? 5 : 3, c.x, c.y, c.z, {
    col: ["#d9b078", "#f0d7a2", "#bc8b62"],
    speed: first ? 1.66 : 1.26,
    up: first ? 1.5 : 1.07,
    life: 0.52,
    size: first ? 0.85 : 0.76,
    heading,
    arc: 1.01,
    shape: 1,
    g: 6.3,
    drag: 1.42,
    spread: 0.072,
    bounce: 0.13
  }), (first || cut > 0.25 && cut < 0.81 && m.rpm55 > 10) && play.vfx.spawn(first ? 2 : 1, c.x, c.y - 0.05, c.z + 0.023, {
    col: ["#ecd5ae", "#c8a47a", "#f7e3bb"],
    speed: 0.7,
    up: 0.39,
    life: 0.66,
    size: 0.81,
    heading,
    arc: 1.26,
    shape: 3,
    g: 1.09,
    drag: 1.17,
    grow: 0.62,
    spread: 0.064
  });
}
function campMillMachine() {
  let root = new rt(), shed = Yi("q:T_Sawmill", 3.6, {}, null);
  shed.rotation.y = iq, shed.scale.y = 1.45, shed.traverse((node) => {
    if (!node.isMesh) return;
    let key = node.userData.mat;
    ["roof_mat", "ridge_mat", "blade_mat", "hub_mat", "posts_mat", "beams_mat", "table_mat"].includes(key) && (node.visible = !1);
  }), root.add(shed, campMillFrame(), campMillRoof(), campMillStockyard229());
  const m=campSawRig();
  root.add(m.rig);
  root.userData.workshop=m;
  return root;
}
function campSawRig() {
  let rig = new rt();
  rig.name = "live-saw-feed", rig.rotation.y = 0.43, rig.position.set(-0.02, 0, 1.68);
  let bench = new CampTimberBatch();
  for (let x of [-1.04, 0.94]) for (let z of [-0.24, 0.24])
    bench.box(x, 0.35, z, 0.12, 0.7, 0.12, "#765838"), bench.box(x, 0.08, z, 0.18, 0.14, 0.18, "#8b8a73"), bench.box(x, 0.6, z, 0.125, 0.08, 0.125, "#666957");
  for (let z of [-0.24, 0.24])
    bench.box(-0.08, 0.61, z, 2.62, 0.15, 0.1, "#92623f"), bench.box(-0.08, 0.687, z, 2.6, 0.026, 0.106, "#be9157");
  for (let x of [-1.04, 0, 0.94]) bench.box(x, 0.53, 0, 0.12, 0.11, 0.57, "#73533c");
  const frameCount=campMillHardware230(bench);
  bench.box(0.21, 0.8, -0.21, 0.13, 0.2, 0.13, "#66736a"), bench.box(0.04, 0.94, -0.085, 0.52, 0.085, 0.09, "#a77e42"), bench.box(0.28, 0.98, -0.07, 0.06, 0.11, 0.1, "#bc9e65"), rig.add(bench.mesh("saw-carriage"));
  const carriage=rig.children[0];
  let rollerPose = campMillRollers230(rig), wheel = campMillBlade();
  wheel.position.set(0, 0.756, 0), rig.add(wheel);
  let log = new Ft(campBillet("log_pine"), campWoodMaterial());
  log.name = "in-cut-log", log.castShadow = !0, rig.add(log);
  let plank = se(1, 0.085, 0.252, "#ddad70", 0.012);
  plank.name = "emerging-plank", rig.add(plank);
  let strips = new CampTimberBatch();
  for (let z of [-0.082, 0.037]) strips.box(0, 0.044, z, 0.96, 3e-3, 8e-3, "#bb8a57");
  plank.add(strips.mesh("plank-grain"));log.visible=plank.visible=false;
  return {rig,wheel,log,plank,rollerPose,bench:carriage,frameCount,lastFeed230:0,index:-1,dust:0,cutPoint:new T(),boardPoint:new T(),kind:""};
}
function campUpdateMill(owner, dt, play) {
  let g = owner.game, building = owner.real.get("sawmill"), m = building?.userData.workshop;
  if (!m) return;
  if (m.index = -1, !building.visible) {
    m.log.visible = m.plank.visible = !1, m.rpm55 = 0;
    return;
  }
  campLocalSaw(g,m,dt,play,play.stage);
}
const sawParts={Batch:CampTimberBatch,Group:rt,rod:campCookRod35};
function campLocalSaw(g,m,dt,play,stage) {
  attachBandMill(m,g.expedition?.kits.mill||0,stage,sawParts);
  let input = g.pads.get("saw_in"), out = g.pads.get("saw_out"), managed = estateMillManaged(g), choice = managed ? null : g.sawPick(), index = managed ? input.stock.lastIndexOf(g.estateMill?.log) : choice.i, log = input.stock[index], progress = log && g.sawT > 0 ? Math.min(1, g.sawT / g.sawSecFor(log)) : 0, hasRoom = progress > 0 && (out.stock.length < out.cap || out.stock.length < out.cap + B.sawmill.needOver && (managed ? estateMillCut(g).priority : choice.need));
  campMillPose75(m,dt,progress,log,hasRoom,play,index);
  turnBand(m);
}
function campMillPose75(m, dt, progress, log, hasRoom, play, index = -1) {
  let speed = hasRoom ? drumSpeed(m.band?.level || 0) : 0;
  if (dt > 0) {
    let before = m.rpm55 || 0;
    m.rpm55 = speed + (before - speed) * Math.exp(-dt * (speed ? 6 : 3.6)), m.rpm55 < 0.035 && (m.rpm55 = 0), m.wheel.rotation.z = (m.wheel.rotation.z - dt * (before + m.rpm55) * 0.5) % (Math.PI * 2);
  }
  if (!progress) {
    m.log.visible = m.plank.visible = !1, m.dust = 0, m.contact230 = !1, m.lastFeed230 = 0;
    return;
  }
  let cut = Math.max(0, Math.min(1, (progress - 0.12) / 0.77)), length = 1.18;
  progress + 0.05 < m.lastFeed230 && (m.contact230 = !1, m.dust = 0), m.lastFeed230 = progress;
  let arrival = (1 - Math.min(1, progress / 0.12)) * 0.24, release = Math.max(0, Math.min(1, (progress - 0.89) / 0.11)), slid = release * release * (3 - 2 * release) * 0.34;
  m.rollerPose((-length * cut + arrival - slid) / 0.052), m.index = index, log !== m.kind && (m.kind = log, m.log.geometry = campBillet(log), m.plank.material = pn(log === "log_birch" ? "#e7c590" : log === "log_oak" ? "#ad794b" : log === "log_spruce" ? "#d0a16f" : "#ddad70"));
  let uncut = length * (1 - cut);
  m.log.visible = uncut > 0.012, m.log.scale.x = Math.max(5e-3, uncut), m.log.position.set(uncut / 2 + arrival, 0.887, 0.031), m.plank.visible = cut > 0.014, m.plank.scale.x = Math.max(5e-3, length * cut), m.plank.position.set(-length * cut * 0.5 - slid, 0.787, -0.062 * Math.min(1, cut * 4)), !(!hasRoom || dt <= 0 || cut <= 0 || cut >= 1) && campMillCutFX230(m, cut, dt, play);
}
var campAssemblySites = /* @__PURE__ */ new Set(["workbench", "sawmill", "hut"]), campPlanTextures = /* @__PURE__ */ new Map();
function campPlanTexture(id2) {
  if (campPlanTextures.has(id2)) return campPlanTextures.get(id2);
  let c = document.createElement("canvas");
  c.width = c.height = 256;
  let ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);
  let footprint = [[44, 31], [205, 36], [224, 68], [217, 208], [174, 224], [46, 217], [28, 177], [33, 63]];
  ctx.beginPath(), footprint.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)), ctx.closePath(), ctx.fillStyle = "rgba(80,76,51,.54)", ctx.fill(), ctx.lineWidth = 3, ctx.strokeStyle = "rgba(230,218,161,.92)", ctx.setLineDash([10, 6]), ctx.strokeRect(53, 57, 150, 139), ctx.setLineDash([]), ctx.lineCap = "round", ctx.lineJoin = "round";
  let line = (pts) => {
    ctx.beginPath(), pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)), ctx.stroke();
  };
  if (ctx.lineWidth = 4, id2 === "workbench") {
    line([[73, 117], [115, 92], [181, 105], [139, 132], [73, 117], [73, 125], [139, 140], [181, 112], [181, 105]]);
    for (let [x, y] of [[79, 126], [136, 140], [172, 118]]) line([[x, y], [x, y + 25]]);
    line([[94, 150], [132, 159], [162, 142]]);
  } else if (id2 === "sawmill") {
    for (let x of [78, 173]) line([[x, 149], [x, 171]]);
    line([[70, 147], [186, 147]]), ctx.beginPath(), ctx.arc(128, 141, 29, Math.PI, Math.PI * 2), ctx.stroke();
    for (let j = 0; j < 7; j++) {
      let a = Math.PI + j * Math.PI / 6;
      line([[128 + 30 * Math.cos(a), 141 + 30 * Math.sin(a)], [128 + 35 * Math.cos(a + 0.075), 141 + 35 * Math.sin(a + 0.075)]]);
    }
    line([[86, 130], [101, 130]]);
  } else
    line([[72, 125], [127, 87], [182, 125], [174, 125], [174, 164], [84, 164], [84, 125], [72, 125]]), line([[117, 164], [117, 135], [137, 135], [137, 164]]);
  for (let [x, y] of [[53, 57], [203, 57], [53, 196], [203, 196]])
    line([[x - 6, y], [x + 6, y]]), line([[x, y - 6], [x, y + 6]]);
  let tex = new _o(c);
  return tex.colorSpace = Qe, tex.anisotropy = 2, campPlanTextures.set(id2, tex), tex;
}
function campAssemblyKit(id2, r, model) {
  let rig = new rt(), fixed = new CampTimberBatch(), piles = [];
  rig.name = "survey-and-materials";
  for (let x of [-0.76, 0.76]) for (let z of [-0.75, 0.75]) {
    let px2 = x * r, pz = z * r;
    fixed.box(px2, 0.19, pz, 0.087, 0.38, 0.087, "#885e41"), fixed.box(px2, 0.331, pz, 0.091, 0.07, 0.091, "#dbc581");
  }
  for (let x of [-0.76, 0.76]) fixed.box(x * r, 0.205, 0, 0.014, 0.017, r * 1.49, "#d2bf83");
  fixed.box(0, 0.205, -0.75 * r, 1.52 * r, 0.017, 0.014, "#d2bf83"), fixed.box(0.52 * r, 0.063, 0.57 * r, 0.34, 0.043, 0.052, "#b78d5a", 0.08), fixed.box(0.68 * r, 0.069, 0.57 * r, 0.088, 0.085, 0.152, "#705343"), rig.add(fixed.mesh("survey-stakes"));
  for (let i = 0; i < 3; i++) {
    let load = new CampTimberBatch();
    for (let j = 0; j < 2; j++) load.box(-0.51 * r, 0.1 + i * 0.085, -0.57 * r + j * 0.13, 0.66 + 0.08 * j, 0.076, 0.102, ["#bf9666", "#bd8a58", "#a67b55"][i]);
    let pile = load.mesh("paid-material-bundle");
    pile.visible = !1, piles.push(pile), rig.add(pile);
  }
  let parts = [];
  return model.updateMatrixWorld(!0), model.traverse((mesh) => {
    if (!mesh.isMesh) return;
    if (mesh.userData.siteArt224) {
      mesh.visible = !1;
      return;
    }
    for (let parent = mesh; parent; parent = parent.parent) if (!parent.visible) return;
    mesh.geometry.computeBoundingBox();
    let box = mesh.geometry.boundingBox?.clone().applyMatrix4(mesh.matrixWorld);
    box && !box.isEmpty() && parts.push({ mesh, y: mesh.position.y, order: (box.min.y < 0.12 ? -0.25 : 0) + box.max.y * 0.38 + box.min.y * 0.62 });
  }), parts.sort((a, b) => a.order - b.order), { rig, piles, parts, id: id2 };
}
function campDrawAssembly(site, building) {
  let kit = site.assembly, progress = Math.max(0, Math.min(1, site.lastK));
  site.ghost.visible = building, site.scaffold.visible = !1;
  for (let i = 0; i < kit.piles.length; i++) kit.piles[i].visible = building ? progress < 1 - (i + 0.55) / 3 : progress > (i + 0.35) / 3;
  if (!building) return;
  let all = kit.parts.length;
  for (let i = 0; i < all; i++) {
    let part = kit.parts[i], start = 0.025 + 0.8 * (i / all), phase = Math.max(0, Math.min(1, (progress - start) / 0.14));
    part.mesh.visible = phase > 0, phase > 0 && (part.mesh.position.y = part.y + 0.11 * (1 - phase) * (1 - phase));
  }
}
function _M() {
  return campGoodsDeck(1.9, "log", !0);
}
function campHearthHeat59(mesh, strength) {
  let geometry = mesh.geometry, points = geometry.attributes.position, normals = geometry.attributes.normal, warmth = new Float32Array(points.count);
  for (let i = 0; i < points.count; i++) {
    let dx2 = 0.01 - points.getX(i), dy = 0.32 - points.getY(i), dz = -0.025 - points.getZ(i), d22 = dx2 * dx2 + dy * dy + dz * dz, incidence = (dx2 * normals.getX(i) + dy * normals.getY(i) + dz * normals.getZ(i)) / Math.max(1e-3, Math.sqrt(d22));
    warmth[i] = Math.max(0, 1 - d22 / 1.7) * (0.16 + 0.84 * Math.max(0, incidence)) / (1 + 2.8 * d22);
  }
  geometry.setAttribute("aFirelight59", new ce(warmth, 1));
  let m = mesh.material;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uHearth59 = strength, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute float aFirelight59; varying float vFirelight59;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vFirelight59=aFirelight59;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
uniform float uHearth59; varying float vFirelight59;`).replace("#include <opaque_fragment>", `outgoingLight+=vec3(.54,.123,.019)*vFirelight59*uHearth59;
#include <opaque_fragment>`);
  }, m.customProgramCacheKey = () => "camp-kettle-firelight59";
}
function campHearthViewAngle59(hero) {
  return hero.x >= gt.campfire.x + 0.08 ? -0.72 : 0.72;
}
function campHearthGround227() {
  let g = new Zi(3.66, 3.66, 24, 24).rotateX(-Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x), phase = 1 + 0.095 * Math.sin(a * 7 + 0.65) + 0.05 * Math.cos(a * 11), collar = Math.exp(-Math.pow((r / phase - 1.1) / 0.28, 2)), route = CAMP_START_FLOOR_238.track(x, z), local = (0.045 + 0.015 * Math.sin(a * 3 + 0.54)) * collar * Math.max(0.1, Math.min(1, route * 3.1));
    p.setY(i, CAMP_START_FLOOR_238.offsetAt(x, z) + 0.017 + local);
  }
  return p.needsUpdate = !0, g.computeVertexNormals(), g.computeBoundingSphere(), g;
}
function campHearthKitchenSeats227(b) {
  let tones = ["#827c71", "#756c5b", "#908677", "#6b685d"];
  for (let [x, z, r, h] of [[-0.75, -0.147, 0.119, 0.054], [1.13, -0.147, 0.13, 0.063], [1.049, 0.397, 0.183, 0.043]]) {
    let L = [], U = [], gy = CAMP_START_FLOOR_238.offsetAt(x, z);
    for (let i = 0; i < 7; i++) {
      let a = i * 6.283185307 / 7 + x * 0.89, w = r * (1 + 0.125 * Math.sin(i * 1.77 + x)), dx2 = Math.cos(a) * w, dz = Math.sin(a) * w;
      L.push([x + dx2, CAMP_START_FLOOR_238.offsetAt(x + dx2, z + dz) - 0.019, z + dz]), U.push([x + dx2 * 0.79, gy + h * (0.89 + 0.1 * Math.sin(i * 2.35)), z + dz * 0.81]);
    }
    for (let i = 0; i < 7; i++) {
      let j = (i + 1) % 7, c = tones[(i + 2) % 4];
      b.quad(L[i], U[i], U[j], L[j], c, 0.9), b.face([x, gy + h, z], U[j], U[i], c, 1.08);
    }
  }
}
function campHearthIronFinish227(mesh) {
  let mat = mesh.material, heat = mat.onBeforeCompile;
  mat.customProgramCacheKey = () => "camp-hearth-iron-and-wood227", mat.onBeforeCompile = (sh2) => {
    heat(sh2), sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vHearthIron227;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vHearthIron227=position;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vHearthIron227;`).replace("#include <color_fragment>", `#include <color_fragment>
     vec3 oven227=vHearthIron227;
     vec2 pot227=oven227.xz-vec2(.19,-.16);
     float iron227=(1.-smoothstep(.415,.43,length(pot227)))*smoothstep(.65,.725,oven227.y)*(1.-smoothstep(1.11,1.15,oven227.y));
     float grit227=sin(oven227.x*89.+oven227.z*63.)*sin(oven227.y*119.-oven227.x*53.);
     float dither227=1.-smoothstep(.7,1.95,length(fwidth(oven227*75.)));
     float hotSoot227=(1.-smoothstep(.75,1.08,oven227.y))*(.71+.29*sin(oven227.x*15.+oven227.z*12.));
     float firing227=sin(oven227.y*26.+sin(oven227.z*17.)*1.6);
     vec3 oxide227=diffuseColor.rgb*(.82+.10*firing227+.12*grit227*dither227-.28*hotSoot227);
     oxide227+=vec3(.024,.017,.011)*hotSoot227;
     float grain227=sin((oven227.x*.85+oven227.z*.97)*58.+sin(oven227.y*5.)*.85);
     diffuseColor.rgb=mix(diffuseColor.rgb*(1.+grain227*.14*dither227),oxide227,iron227);
    `);
  };
}
function campHearthBed34(clock = { value: 0 }) {
  let positions = [], colors = [], shade = new lt(), heat = [];
  function face(a, b, c, color, hot = 0) {
    shade.set(color);
    for (let p of [a, b, c])
      positions.push(...p), colors.push(shade.r, shade.g, shade.b), heat.push(hot);
  }
  function quad(a, b, c, d, color, hot = 0) {
    face(a, b, c, color, hot), face(a, c, d, color, hot);
  }
  function stone(x, z, rx2, rz, h, seed, coal) {
    let n = coal ? 7 : 9, rings = [[], [], []], cycle = 2 * Math.PI, floor = coal ? 7e-3 : CAMP_START_FLOOR_238.offsetAt(x, z);
    for (let i = 0; i < n; i++) {
      let angle = i * cycle / n + seed * 0.71, uneven = 1 + 0.11 * Math.sin(i * 3.8 + seed * 2.3), dx2 = Math.cos(angle) * rx2 * uneven, dz = Math.sin(angle) * rz * uneven;
      rings[0].push([x + 0.78 * dx2, coal ? 0.018 : Math.min(floor - 0.017, CAMP_START_FLOOR_238.offsetAt(x + 0.78 * dx2, z + 0.79 * dz) - 0.024), z + 0.79 * dz]), rings[1].push([x + dx2, floor + h * (0.39 + 0.163 * Math.sin(i + seed)), z + dz]), rings[2].push([x + dx2 * (0.62 + 0.095 * Math.sin(i + seed)), floor + h * (0.78 + 0.115 * Math.cos(1.7 * i + seed)), z + dz * (0.64 + 0.09 * Math.cos(0.91 * i + seed))]);
    }
    let basalt = ["#6c685d", "#77766a", "#918778", "#7d8074"], char = ["#362923", "#51413a", "#3e3230", "#654234"];
    for (let i = 0; i < n; i++) {
      let k = (i + 1) % n, sh2 = (i + seed) % 4, rock = coal ? char[sh2] : basalt[sh2], inner = -x * (rings[1][i][0] - x) - z * (rings[1][i][2] - z) > 0;
      quad(rings[0][i], rings[1][i], rings[1][k], rings[0][k], rock, inner ? 0.08 : 0), quad(rings[1][i], rings[2][i], rings[2][k], rings[1][k], coal && sh2 === 2 ? "#9d4530" : rock, coal && sh2 === 2 ? 0.42 : inner ? 0.18 : 0), face(rings[2][i], [x + 0.024 * Math.sin(seed), floor + h, z + 0.024 * Math.cos(seed)], rings[2][k], coal && sh2 === 0 ? "#c64b1b" : coal ? "#433d38" : inner ? "#88796c" : "#a39888", coal && sh2 === 0 ? 0.76 : inner ? 0.15 : 0);
    }
  }
  for (let i = 0; i < 10; i++) {
    let a = i * 2 * Math.PI / 10 + 0.026 * Math.sin(i * 3), r = 0.71 + 0.035 * Math.sin(4 * i);
    stone(r * Math.cos(a), r * Math.sin(a), 0.19 + 0.022 * (i % 3), 0.168 + 0.026 * ((i + 1) % 3), 0.171 + 0.033 * (i * 3 % 5), i, !1);
  }
  for (let i = 0; i < 9; i++) {
    let a = i * 2.39996 + 0.11, r = 1.04 + 0.19 * Math.sin(i * 2.7), x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (CAMP_START_FLOOR_238.track(x, z) < 0.31) continue;
    let s = 0.038 + 0.021 * (i % 3);
    stone(x, z, s * 1.18, s, 0.041 + i % 3 * 9e-3, 27 + i, !1);
  }
  for (let i = 0; i < 24; i++) {
    let a = i * 2.39996, r = 0.48 * Math.sqrt((i + 0.4) / 24);
    stone(r * Math.cos(a), r * Math.sin(a), 0.076 + 0.02 * (i % 4), 0.084 + 0.014 * (i % 3), 0.075 + 0.014 * (i % 5), i + 10, !0);
  }
  function splitLog(cx2, cz, base, yaw, len, rad, roll, slope, seed) {
    let dx2 = Math.cos(yaw), dz = Math.sin(yaw), cs2 = Math.cos(roll), sn2 = Math.sin(roll), ring = [[-0.19, -0.22], [0.86, -0.53], [1, 0.05], [0.79, 0.67], [0.25, 0.97], [-0.43, 0.84], [-0.87, 0.42]];
    function at(u, y, t) {
      let side = rad * (u * cs2 - y * sn2);
      return [cx2 + dx2 * (t - 0.5) * len - dz * side, base + rad * (y * cs2 + u * sn2) + slope * (t - 0.5), cz + dz * (t - 0.5) * len + dx2 * side];
    }
    let ts2 = [0, 0.17, 0.38, 0.61, 0.81, 1], char = ["#44332c", "#4d3830", "#48352c"], bark = ["#6c4932", "#7b543a", "#895f40"], split = ["#bb8853", "#c99960", "#d4aa71"];
    for (let i = 0; i < ring.length; i++) {
      let j = (i + 1) % ring.length, v = ring[i], w = ring[j], cut = i === 0 || j === 0;
      for (let k = 1; k < ts2.length; k++) {
        let t02 = ts2[k - 1], t12 = ts2[k], center = k === 2 || k === 3 || k === 4, hot = center && (i + seed) % 3 === 0 ? 0.105 : 0, c = center ? k === 3 ? "#292321" : char[(i + k) % 3] : (cut ? split : bark)[(i + seed) % 3];
        if (quad(at(...v, t02), at(...v, t12), at(...w, t12), at(...w, t02), c, hot), center && i > 1 && i < 6 && (i + 2 * k + seed) % 3 === 0) {
          let chip = (u, t) => at((v[0] * (1 - u) + w[0] * u) * 1.035, (v[1] * (1 - u) + w[1] * u) * 1.035, t);
          quad(chip(0.12, t02 + 0.02), chip(0.29, t12 - 0.032), chip(0.58, t12 - 0.045), chip(0.49, t02 + 0.044), "#776d61", 0.034), face(chip(0.54, t02 + 0.04), chip(0.59, t12 - 0.031), chip(0.68, t12 - 0.059), "#dbc4a5", 0.045);
        }
        if (center && (seed + i + k) % 3 === 0) {
          let a = [v[0] * 0.45 + w[0] * 0.55, v[1] * 0.45 + w[1] * 0.55], b = [v[0] * 0.51 + w[0] * 0.49, v[1] * 0.51 + w[1] * 0.49], raised = (p, t) => at(p[0] * 1.025, p[1] * 1.025, t);
          quad(raised(a, t02 + 0.015), raised(a, t12 - 0.012), raised(b, t12 - 0.02), raised(b, t02 + 0.02), "#e15621", 1.05);
        }
      }
      for (let t of [0, 1]) {
        let hub = at(0.03, 0.27, t), edge = at(...v, t), end = at(...w, t), scale = (p, r) => hub.map((s, k) => s + (p[k] - s) * r), near = scale(edge, 0.81), far = scale(end, 0.81), lo2 = scale(edge, 0.59), hi2 = scale(end, 0.59);
        quad(edge, end, far, near, cut ? "#b08358" : "#74513a"), quad(near, far, hi2, lo2, "#c79b6d"), face(lo2, hi2, hub, "#a27b54");
      }
    }
  }
  splitLog(0.02, -0.17, 0.14, 0.68, 0.99, 0.131, -0.37, 0.033, 1), splitLog(0.02, 0.17, 0.15, 0.64, 1.12, 0.138, 0.14, -0.052, 2), splitLog(-0.21, 0.02, 0.24, -0.94, 0.93, 0.103, 0.73, 0.07, 3), splitLog(0.21, -0.01, 0.245, -0.91, 1.01, 0.123, -0.48, -0.09, 4), splitLog(-0.11, 0.12, 0.27, 0.33, 0.61, 0.067, 0.56, 0.058, 5);
  let geometry = new ke();
  geometry.setAttribute("position", new ce(positions, 3)), geometry.setAttribute("color", new ce(colors, 3)), geometry.setAttribute("aHeat", new ce(heat, 1)), geometry.computeVertexNormals(), geometry.computeBoundingSphere();
  let strength = { value: 1 }, material = new _s({ vertexColors: !0, side: oi });
  material.onBeforeCompile = (s) => {
    s.uniforms.uCoal = strength, s.uniforms.uAshClock59 = clock, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aHeat;uniform float uAshClock59;varying float hearthHeat;varying vec3 vHearthLocal227;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vHearthLocal227=position;float emberPhase=dot(position.xz,vec2(8.1,-6.7));hearthHeat=aHeat*(.79+.16*sin(uAshClock59*1.9+emberPhase)+.12*cos(uAshClock59*2.77-emberPhase*.8));`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float hearthHeat;uniform float uCoal;varying vec3 vHearthLocal227;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 stone227=vHearthLocal227;
      float c227=sin(stone227.x*47.+stone227.z*33.+sin(stone227.y*54.)*1.6)*sin(stone227.z*53.-stone227.y*41.);
      float bulge227=sin(stone227.x*21.+stone227.z*16.)*sin(stone227.y*18.-stone227.z*13.);
      float edge227=1.-smoothstep(.72,2.1,length(fwidth(stone227*48.)));
      float dark227=(1.-smoothstep(.55,.79,length(stone227.xz)))*(1.-smoothstep(.08,.27,stone227.y));
      diffuseColor.rgb*=1.+c227*.124*edge227+bulge227*.111-dark227*.19;
      `).replace("#include <opaque_fragment>", `outgoingLight+=vec3(.76,.143,.019)*hearthHeat*uCoal;
#include <opaque_fragment>`);
  }, material.customProgramCacheKey = () => "camp-hearth-coals227";
  let mesh = new Ft(geometry, material);
  return mesh.receiveShadow = mesh.castShadow = !0, { mesh, strength };
}
function campHearthFlames34(clock, pot, burst, kettle = !1) {
  let positions = [], profile = [], roots = [], phases = [], indices = [], tongues = [[-0.145, -0.085, 0.8, 0.165, 0.85], [0.115, 0.065, 0.69, 0.136, 3.23], [0.02, -0.13, 1.01, 0.128, 5.77], [-0.27, 0.1, 0.46, 0.092, 2.03], [0.27, -0.06, 0.48, 0.092, 4.8], [-0.061, 0.14, 0.47, 0.104, 0.21], [0.13, -0.16, 0.59, 0.074, 6.8]];
  kettle && tongues.push([-0.19, 0.16, 0.79, 0.102, 2.54], [0.405, 0.012, 0.75, 0.105, 5.34], [0.22, 0.23, 0.58, 0.088, 0.45]);
  for (let f = 0; f < tongues.length; f++) {
    let [x, z, h, r, p] = tongues[f], n = 10, start = positions.length / 3;
    for (let j = 0; j < 10; j++) for (let i = 0; i <= n; i++) {
      let t = [0, 0.078, 0.16, 0.255, 0.37, 0.5, 0.63, 0.755, 0.877, 1][j], a = i / n * Math.PI * 2 + p;
      if (positions.push(Math.cos(a), t, Math.sin(a)), profile.push(h, r, p), roots.push(x, z), phases.push(f / 6), j && i) {
        let k = start + j * (n + 1) + i;
        indices.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
      }
    }
  }
  let g = new ke();
  return g.setAttribute("position", new ce(positions, 3)), g.setAttribute("aProfile", new ce(profile, 3)), g.setAttribute("aRoot", new ce(roots, 2)), g.setAttribute("aSeed", new ce(phases, 1)), g.setIndex(indices), g.computeBoundingSphere(), g.boundingSphere.radius = 2.1, new Ft(g, new xn({ uniforms: { uTime: clock, uPot: pot, uBurst: burst }, side: 0, transparent: !0, depthWrite: !1, toneMapped: !1, vertexShader: `
    uniform float uTime,uPot,uBurst;attribute vec3 aProfile;attribute vec2 aRoot;attribute float aSeed;
    varying float vLevel;varying float vLight;varying float vSeed;varying vec3 vFace,vEye;
    void main(){
      float f=aProfile.z,t=position.y,k=uTime,soft=sin(k*3.6+f)*.52+sin(k*6.15-f)*.23+sin(k*1.89+f*4.)*.25;
      float pulse=.5+.5*sin(k*2.52+f+sin(k*1.28-f));
      float rise=aProfile.x*(.82+.15*soft+.22*pulse*pulse);
      float belly=(.67+.43*sin(min(1.,t/.32)*1.5708))*pow(max(.0001,1.-t),.74);
      float r=aProfile.y*belly*(1.+.13*sin(k*3.5-7.*t+f)+.09*position.z*sin(6.*t-f+k*2.));
      vec2 drift=vec2(.073*t+.087*sin(k*2.1-5.3*t+f),.042*cos(k*2.6-5.9*t+f));
      drift*=t*t;drift.x+=.065*t*t*t;
      float travel=sin(11.5*t-5.2*k+f+.65*sin(3.7*t-1.9*k));
      float curl=sin(7.0*t-3.1*k+f*.72);
      float neck=1.-.29*smoothstep(.05,.7,t)*(.5+.5*travel);
      float draft=.52*sin(.86*k)+.34*sin(1.7*k+.92)+.14*cos(2.3*k-f);
      vec2 flow=vec2(draft*.115+curl*.059,travel*.049)*t*t;
      vec2 side=vec2(position.x*(.91+.18*curl),position.z*(.78+.12*travel));
      vec2 xz=aRoot+side*r*neck+drift+flow;
      float lift=uBurst<0.?0.:sin(3.14159*uBurst)*(1.-uBurst);float height=.187+t*rise*(.87+.19*curl*(t*t)+.09*pulse+.49*lift);
      vec2 potDelta=xz-vec2(.19,-.16);
      float contact=uPot*smoothstep(.59,.84,height)*(1.-smoothstep(.16,.48,length(potDelta)));
      xz+=normalize(potDelta+vec2(.005,-.004))*contact*(.12+.14*t);
      height-=contact*.18;
      vec3 at=vec3(xz.x,height,xz.y);
      vFace=normalMatrix*vec3(position.x,.32+t*.75,position.z);vEye=-(modelViewMatrix*vec4(at,1.)).xyz;
      vLevel=t;vLight=.5+.5*dot(normalize(position.xz),vec2(.65,.76));vSeed=aSeed;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
    }`, fragmentShader: `
    uniform float uTime;varying float vLevel;varying float vLight;varying float vSeed;varying vec3 vFace,vEye;
    void main(){
      float l=vLevel,vein=.5+.5*sin(vSeed*17.+vLight*4.-l*9.+uTime*4.2);
      float core=pow(clamp(dot(normalize(vFace),normalize(vEye)),0.,1.),.57);
      float curl=.5+.5*sin(7.3*vLight+2.3*sin(5.8*l-uTime*2.6+vSeed)-l*7.-uTime*.9);
      float hot=clamp((1.-l)*.74+.43*core+.17*vein+.07*curl-.21,0.,1.);
      vec3 gold=mix(vec3(1.,.105,.009),vec3(1.,.43,.025),smoothstep(.06,.48,hot));
      gold=mix(gold,vec3(1.,.86,.27),smoothstep(.39,.86,hot));
      gold=mix(gold,vec3(1.,.97,.62),smoothstep(.83,1.,hot));
      float advected=.5+.5*sin(13.2*l-uTime*5.1+vSeed*23.+2.2*sin(l*6.9-uTime*2.85+vLight*5.));
      float rim=smoothstep(.03,.51,core+.17*advected);
      float front=.5+.5*sin(12.*l-uTime*4.5+vSeed*21.+3.1*vLight+1.6*curl);
      float fold=smoothstep(.29,.78,front+.19*core-.15*l);
      gold=mix(vec3(.95,.079,.003),gold,(.16+.84*rim)*(.62+.38*fold));
      float opacity=(.11+.86*rim)*(.68+.28*core)*(.86+.14*vein);
      opacity*=mix(1.,.55+.45*fold,smoothstep(.28,.9,l));
      opacity*=1.-smoothstep(.56+.21*advected,1.01,l)*.92;
      gl_FragColor=vec4(gold,opacity);
      #include <colorspace_fragment>
    }` }));
}
function campHearthAir34(clock, motion, burst, pot) {
  let pos = [], tags = [], idx = [];
  for (let i = 0; i < 21; i++) {
    let start = pos.length / 3;
    for (let [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]])
      pos.push(x, y, 0), tags.push(i, i < 10 ? 0 : i < 16 ? 1 : 2);
    idx.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
  let g = new ke();
  return g.setAttribute("position", new ce(pos, 3)), g.setAttribute("aTag", new ce(tags, 2)), g.setIndex(idx), g.computeBoundingSphere(), g.boundingSphere.radius = 3.4, new Ft(g, new xn({ uniforms: { uTime: clock, uMotion: motion, uBurst: burst, uPot: pot }, transparent: !0, depthWrite: !1, toneMapped: !1, vertexShader: `
    uniform float uTime,uMotion,uBurst,uPot;attribute vec2 aTag;varying vec2 vUV;varying float vAge,vSmoke,vRandom;
    void main(){
      float seed=aTag.x*2.39996,smoke=aTag.y==1.?1.:0.,age=fract(uTime*mix(.48,.33,smoke)+seed*.618);
      if(aTag.y>1.5)age=clamp((uBurst-.055*mod(aTag.x,5.))*1.35,0.,1.);float up=age*(1.39+.24*sin(seed));
      vec3 at=vec3(.12*sin(seed)+age*age*(.25+.12*sin(seed))+.065*age*sin(seed+age*7.),
        mix(.50,.78,smoke)+up,.10*cos(seed)+.08*age*sin(seed+age*5.));
      float current=.55*sin(.86*uTime-age*2.)+.31*sin(1.7*uTime-age*3.+.92);
      at.x+=age*age*(.21+.22*current);at.z+=age*age*.09*cos(seed+age*3.);
      at.y+=.07*age*sin(seed*1.8+age*4.);if(aTag.y>1.5){at.xz+=vec2(cos(seed),sin(seed))*(.12+.21*age);at.y+=.24*sin(age*3.14159);}
      vec2 away=at.xz-vec2(.19,-.16);float edge=length(away);
      float bypass=uPot*smoothstep(.58,.73,at.y)*(1.-smoothstep(1.17,1.6,at.y));
      at.xz+=away/max(.015,edge)*max(0.,.46-edge)*bypass;
      float width=mix(.007+.004*cos(seed),.072+.215*age,smoke);
      float height=mix(.018+.007*age,.15+.14*age,smoke);
      vec4 view=modelViewMatrix*vec4(at,1.);
      vec2 uv=position.xy;view.xy+=vec2(uv.x*width+uv.y*.025*age*smoke,uv.y*height);
      gl_Position=projectionMatrix*view;vUV=uv;vAge=age;vSmoke=smoke;vRandom=seed;
    }`, fragmentShader: `
    uniform float uMotion;varying vec2 vUV;varying float vAge,vSmoke,vRandom;
    void main(){
      float age=vAge;float fade=smoothstep(0.,.13,age)*(1.-smoothstep(.63,1.,age));
      vec2 uv=vUV;uv.x+=.20*sin(3.8*uv.y+age*4.+vRandom)*vSmoke;
      float shape=1.-smoothstep(.24,1.,length(uv));
      float ribbon=1.-smoothstep(.03,.87,abs(uv.x+uv.y*.18));
      float broken=.64+.36*sin(uv.y*3.8+vRandom+age*5.2)*sin(uv.x*4.1-age*4.3+vRandom*.8);
      float alpha=mix(.91*shape,.18*shape*ribbon*broken,vSmoke)*fade*uMotion;
      if(alpha<.009)discard;
      gl_FragColor=vec4(mix(vec3(1.,.50,.075),mix(vec3(.27,.205,.158),vec3(.43,.405,.366),age),vSmoke),alpha);
      #include <colorspace_fragment>
    }` }));
}
function campCookRod35(b, a, c, r, s, color, edges = 8) {
  let axis = new T(...c).sub(new T(...a)).normalize(), side = new T().crossVectors(axis, Math.abs(axis.y) > 0.9 ? new T(0, 0, 1) : new T(0, 1, 0)).normalize(), up2 = new T().crossVectors(axis, side);
  function ring(at, rad, i) {
    let angle = i * Math.PI * 2 / edges, u = Math.cos(angle) * rad, v = Math.sin(angle) * rad;
    return [at[0] + side.x * u + up2.x * v, at[1] + side.y * u + up2.y * v, at[2] + side.z * u + up2.z * v];
  }
  for (let i = 0; i < edges; i++) {
    let l = ring(a, r, i), m = ring(c, s, i), n = ring(c, s, i + 1), o = ring(a, r, i + 1);
    b.quad(l, o, n, m, color), b.face(a, o, l, color, 0.83), b.face(c, m, n, color, 1.03);
  }
}
function campCookVessel35(b, cx2, cz, sections, facets = 22) {
  let radial = (r, y, i) => [cx2 + r * Math.cos(i * 2 * Math.PI / facets), y, cz + r * Math.sin(i * 2 * Math.PI / facets)];
  for (let j = 1; j < sections.length; j++) {
    let [r02, y02] = sections[j - 1], [r, y, col] = sections[j];
    for (let i = 0; i < facets; i++) {
      let a = radial(r02, y02, i), c = radial(r, y, i), d = radial(r, y, i + 1), e = radial(r02, y02, i + 1);
      b.quad(a, c, d, e, col, 1 + 0.027 * Math.cos(i * 0.9));
    }
  }
}
function campKitchenIron35() {
  let b = new CampTimberBatch(), x = 0.19, z = -0.16;
  campCookVessel35(b, x, z, [[1e-3, 0.695], [0.19, 0.695, "#282723"], [0.29, 0.758, "#38302b"], [0.365, 0.866, "#374747"], [0.401, 1.005, "#465b56"], [0.375, 1.065, "#435650"], [0.388, 1.079, "#73817a"], [0.388, 1.101, "#83918a"], [0.358, 1.105, "#abb1a2"], [0.35, 1.079, "#414641"], [0.31, 0.902, "#323a37"], [0.22, 0.775, "#403b34"], [1e-3, 0.763, "#41392e"]]);
  for (let side of [-1, 1]) {
    let fx2 = x + side * 0.94, top = x + side * 0.79, wood = side < 0 ? "#776044" : "#8a6747";
    campCookRod35(b, [fx2, 0.025, z + 0.013], [top, 1.58, z - 0.09], 0.059, 0.048, wood, 7), campCookRod35(b, [top + side * 9e-3, 1.39, z - 0.065], [top - side * 0.024, 1.66, z - 0.178], 0.047, 0.026, wood, 7), campCookRod35(b, [top + side * 7e-3, 1.43, z - 0.09], [top + side * 0.043, 1.665, z + 0.033], 0.046, 0.027, wood, 7);
    for (let k = 0; k < 3; k++) campCookRod35(b, [top, 1.43 + k * 0.021, z - 0.086], [top, 1.445 + k * 0.021, z - 0.087], 0.052, 0.052, "#be9667", 8);
  }
  campCookRod35(b, [x - 1, 1.563, z - 0.075], [x + 1, 1.576, z - 0.075], 0.034, 0.033, "#3e4239");
  for (let side of [-1, 1]) {
    let ex2 = x + side * 0.385;
    campCookRod35(b, [x + side * 0.36, 1.03, z], [ex2 + side * 0.026, 1.035, z], 0.055, 0.044, "#ab8054"), campCookRod35(b, [ex2, 1.03, z], [x + side * 0.31, 1.267, z - 0.032], 0.014, 0.015, "#414a44"), campCookRod35(b, [x + side * 0.31, 1.267, z - 0.032], [x + side * 0.13, 1.409, z - 0.052], 0.015, 0.016, "#576057"), campCookRod35(b, [x + side * 0.13, 1.409, z - 0.052], [x, 1.436, z - 0.069], 0.016, 0.016, "#67716a");
  }
  let hook = [[x + 0.04, 1.59, z - 0.075], [x - 0.025, 1.59, z - 0.075], [x - 0.032, 1.473, z - 0.075], [x - 2e-3, 1.426, z - 0.075], [x + 0.046, 1.451, z - 0.075]];
  for (let i = 1; i < hook.length; i++) campCookRod35(b, hook[i - 1], hook[i], 0.016, 0.016, "#5b5142", 6);
  return campCookVessel35(b, 1.04, 0.39, [[0.21, 0.015], [0.238, 0.07, "#76503a"], [0.185, 0.228, "#916849"], [0.201, 0.249, "#c39157"], [1e-3, 0.252, "#cba773"]], 11), campCookVessel35(b, 1.04, 0.39, [[5e-3, 0.256], [0.091, 0.256, "#815736"], [0.149, 0.29, "#b4844d"], [0.205, 0.345, "#c99a60"], [0.18, 0.351, "#dfb67c"], [0.079, 0.278, "#a1784d"], [1e-3, 0.278, "#996e41"]], 14), campHearthKitchenSeats227(b), b.mesh("iron-camp-kettle");
}
function campCookSteak35(b, x, y, z, rx2, rz, angle) {
  let cs2 = Math.cos(angle), sn2 = Math.sin(angle), pt2 = (u, h, v) => [x + rx2 * u * cs2 - rz * v * sn2, y + h, z + rx2 * u * sn2 + rz * v * cs2], shape = [[-0.98, -0.15], [-0.8, -0.73], [-0.29, -1], [0.2, -0.88], [0.54, -0.52], [0.95, -0.36], [1, 0.12], [0.7, 0.73], [0.19, 0.94], [-0.36, 0.78], [-0.82, 0.53]];
  for (let i = 0; i < shape.length; i++) {
    let [u, v] = shape[i], [w, q] = shape[(i + 1) % shape.length], h = 0.034 + 9e-3 * Math.sin(i * 0.84);
    b.quad(pt2(u * 0.9, -0.036, v * 0.9), pt2(u, 6e-3, v), pt2(w, 6e-3, q), pt2(w * 0.9, -0.036, q), "#81432b"), b.quad(pt2(u, 6e-3, v), pt2(u * 0.87, h, v * 0.87), pt2(w * 0.87, 0.036 + 7e-3 * Math.sin((i + 1) * 0.84), q * 0.87), pt2(w, 6e-3, q), i > 7 ? "#db9b61" : "#ad6744"), b.face(pt2(u * 0.87, h, v * 0.87), pt2(-0.18, 0.047, 0.14), pt2(w * 0.87, 0.036 + 7e-3 * Math.sin((i + 1) * 0.84), q * 0.87), i % 3 ? "#b85e37" : "#ce7446");
  }
  for (let [xx2, lo2, hi2] of [[-0.58, -0.39, 0.35], [-0.23, -0.6, 0.59], [0.13, -0.56, 0.61], [0.46, -0.32, 0.39]])
    b.quad(pt2(xx2 - 0.045, 0.048, lo2), pt2(xx2 + 0.035, 0.049, lo2 + 0.025), pt2(xx2 + 0.095, 0.048, hi2), pt2(xx2 + 0.028, 0.048, hi2 - 0.044), "#623c2d");
}
function campCookBerry35(b, x, y, z, r, c) {
  let top = [x, y + r * 0.83, z], bottom = [x, y - r * 0.75, z], ring = [];
  for (let i = 0; i < 7; i++) {
    let a = i * 2 * Math.PI / 7;
    ring.push([x + Math.cos(a) * r, y + r * 0.08, z + Math.sin(a) * r]);
  }
  for (let i = 0; i < 7; i++) {
    let a = ring[i], d = ring[(i + 1) % 7];
    b.face(a, top, d, c), b.face(a, d, bottom, c, 0.72);
  }
}
function campCookLeaf35(b, x, y, z, ang, len, color) {
  let dx2 = Math.cos(ang) * len, dz = Math.sin(ang) * len, base = [x, y, z], tip = [x + dx2, y + 0.018, z + dz], m = [x + dx2 * 0.45, y + 0.023, z + dz * 0.45], l = [m[0] - dz * 0.2, m[1] - 0.014, m[2] + dx2 * 0.2], r = [m[0] + dz * 0.2, m[1] - 0.014, m[2] - dx2 * 0.2];
  b.face(base, m, l, color), b.face(l, m, tip, color), b.face(base, r, m, color, 0.76), b.face(m, r, tip, color, 0.76);
}
function campCookFood35(recipe) {
  let b = new CampTimberBatch(), soup = recipe === "stew", berry = recipe === "berry", surface = soup ? "#c3872f" : berry ? "#7b342a" : "#50433a";
  campCookVessel35(b, 0, 0, [[1e-3, -0.01], [0.335, -2e-3, surface], [0.322, 4e-3, surface], [1e-3, 4e-3, surface]], 24);
  let surfaceVertices = b.ps?.length / 3;
  if (soup) {
    let pieces = [[-0.17, 0.13, 0.081, -0.4], [0.08, -0.18, 0.065, 0.7], [0.17, 0.09, 0.079, 1.1], [-0.08, -0.06, 0.055, 0.27]];
    for (let [x, z, r, a] of pieces) campCookSteak35(b, x, 8e-3, z, r, r * 0.73, a);
    for (let [x, z, r] of [[-0.19, -0.11, 0.028], [0.059, 0.125, 0.029], [0.15, -0.067, 0.026]]) campCookBerry35(b, x, 0.012, z, r, "#e29e4b");
    for (let [x, z] of [[-0.065, 0.18], [0.112, 6e-3], [-0.12, -0.18]])
      campCookLeaf35(b, x, 0.024, z, 0.57, 0.076, "#72904e"), campCookLeaf35(b, x, 0.024, z, 2.3, 0.061, "#87a257");
  } else if (berry ? (campCookSteak35(b, 7e-3, 3e-3, -0.122, 0.2, 0.107, -0.48), campCookSteak35(b, -0.023, 0.028, -0.028, 0.199, 0.104, -0.48), campCookSteak35(b, -0.047, 0.051, 0.065, 0.193, 0.1, -0.48)) : (campCookSteak35(b, 0.092, -1e-3, 0.08, 0.167, 0.119, -0.46), campCookSteak35(b, -0.098, 1e-3, -0.097, 0.177, 0.102, -0.47)), campCookLeaf35(b, -0.21, 0.025, 0.09, 1.56, 0.11, "#597646"), campCookLeaf35(b, -0.21, 0.025, 0.09, 0.32, 0.1, "#859749"), berry)
    for (let [x, z, r] of [[0.175, -0.149, 0.037], [0.124, -0.178, 0.04], [0.098, -0.118, 0.031], [-0.162, 0.159, 0.039], [-0.208, 0.137, 0.031], [0.188, -0.098, 0.03]]) campCookBerry35(b, x, 0.035, z, r, "#ab3444");
  let mesh = b.mesh("hearth-meal-" + recipe);
  if (mesh.geometry) {
    let flags = new Float32Array(mesh.geometry.getAttribute("position").count);
    flags.fill(1, surfaceVertices), mesh.geometry.setAttribute("aGarnish", new ce(flags, 1));
    let move = { value: 0 }, heat = { value: 0 }, soup2 = { value: recipe === "stew" ? 1 : 0 };
    mesh.userData.cook = { move, heat }, mesh.material.onBeforeCompile = (shader) => {
      shader.uniforms.uToss = move, shader.uniforms.uRoast = heat, shader.uniforms.uStew = soup2, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute float aGarnish;uniform float uToss;uniform float uStew;varying float vGarnish;`).replace("#include <begin_vertex>", `#include <begin_vertex>
          vGarnish=aGarnish;float angle=uToss*aGarnish*mix(.17,.53,uStew);
          mat2 swirl=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));transformed.xz=swirl*transformed.xz;
          transformed.y+=aGarnish*uToss*mix(.072,.012,uStew);`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
uniform float uRoast;varying float vGarnish;`).replace("#include <color_fragment>", `#include <color_fragment>
          diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.12,.93,.94),vec3(.83,.79,.70),uRoast),vGarnish);`);
    }, mesh.material.customProgramCacheKey = () => "camp-cooking-food35";
  }
  return mesh;
}
function campKitchenBreath35() {
  let pos = [], tags = [], idx = [];
  for (let strand = 0; strand < 5; strand++) {
    let start = pos.length / 3;
    for (let row = 0; row < 9; row++) for (let side = 0; side < 2; side++) {
      pos.push(side ? 1 : -1, row / 8, 0), tags.push(strand, 0);
      let i = start + row * 2 + side;
      row && side && idx.push(i - 3, i - 2, i, i - 3, i, i - 1);
    }
  }
  for (let bubble = 0; bubble < 9; bubble++) {
    let start = pos.length / 3;
    for (let [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]])
      pos.push(x, y, 0), tags.push(bubble, 1);
    idx.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(pos, 3)), geo.setAttribute("aCookTag", new ce(tags, 2)), geo.setIndex(idx), geo.computeBoundingSphere(), geo.boundingSphere.radius = 2;
  let uniforms = { uClock: { value: 0 }, uQuiet: { value: 1 }, uSteam: { value: 1 } }, m = new xn({ uniforms, transparent: !0, depthWrite: !1, side: oi, toneMapped: !1, vertexShader: `
    attribute vec2 aCookTag;uniform float uClock,uSteam;
    varying vec2 vUv2;varying float vFade,vBub;
    void main(){
      float seed=aCookTag.x*2.399,kind=aCookTag.y;
      vUv2=position.xy;vBub=kind;
      float time=uClock*.6+seed;vec3 at=vec3(.18*cos(seed),0.,.17*sin(seed));
      vec4 point;
      if(kind<.5){
        float y=position.y;
        at.x+=(.048*sin(y*7.8-time*1.9+seed)+.036*sin(y*3.3-time+2.4))*y+.055*y*y;
        at.z+=.044*sin(y*5.-time+seed)*y;
        at.y=.018+y*(.46+.16*sin(seed+1.2));
        point=modelViewMatrix*vec4(at,1.);
        point.x+=position.x*(.009+.040*y)*(1.+.2*sin(2.*y+seed+time));
        vFade=(.68+.32*sin(y*8.1-time*3.+seed))*smoothstep(0.,.12,y)*(1.-smoothstep(.45,1.,y));
      }else{
        float age=fract(time*.72);float radius=(.011+.014*age)*smoothstep(0.,.18,age);
        at.x+=position.x*radius;at.z+=position.y*radius;
        at.y=.016+.011*sin(age*3.14159);
        point=modelViewMatrix*vec4(at,1.);vFade=1.-smoothstep(.57,1.,age);
      }
      gl_Position=projectionMatrix*point;
    }`, fragmentShader: `
    varying vec2 vUv2;varying float vFade,vBub;uniform float uSteam,uQuiet;
    void main(){
      float shape=vBub<.5?1.-smoothstep(.30,1.,abs(vUv2.x)):smoothstep(.42,.75,length(vUv2))*(1.-smoothstep(.78,1.,length(vUv2)));
      float opacity=shape*vFade*uSteam*uQuiet*(vBub<.5?.37:.58);
      if(opacity<.008)discard;
      gl_FragColor=vec4(mix(vec3(.84,.87,.80),vec3(1.,.85,.54),vBub),opacity);
      #include <colorspace_fragment>
    }` }), mesh = new Ft(geo, m);
  return mesh.name = "kettle-steam-and-simmer", mesh.renderOrder = 4, mesh;
}
var CampCookIron35 = class {
  constructor(fire) {
    this.root = new rt(), this.root.name = "camp-fire-kitchen";
    let iron = campKitchenIron35();
    campHearthHeat59(iron, fire.strength), campHearthIronFinish227(iron), this.root.add(iron), this.pot = new rt(), this.pot.position.set(0.19, 1.065, -0.16), this.root.add(this.pot), this.meals = {}, this.serving = null, this.lastServed = null, this.lastRecipe = null, this.breath = campKitchenBreath35(), this.pot.add(this.breath);
    let ladle = new CampTimberBatch();
    campCookRod35(ladle, [0, 0.025, 0], [0, 0.42, 0.09], 0.019, 0.024, "#a66e3c"), campCookRod35(ladle, [0, 0.31, 0.064], [0, 0.38, 0.08], 0.027, 0.027, "#d9a96a"), campCookVessel35(ladle, 0, 0, [[1e-3, -0.023], [0.048, -0.016, "#4e5145"], [0.077, 0.018, "#929487"], [0.075, 0.032, "#aba794"], [0.061, 0.029, "#c0b89e"], [0.038, -4e-3, "#686b5b"], [1e-3, -0.01, "#727766"]], 12), this.ladle = ladle.mesh("camp-cooking-ladle"), this.pot.add(this.ladle), this.root.visible = !1, fire.group.add(this.root);
  }
  food(recipe) {
    if (!this.meals[recipe]) {
      let mesh = campCookFood35(recipe);
      this.meals[recipe] = mesh, this.pot.add(mesh);
    }
    return this.meals[recipe];
  }
  update(g, t, quiet) {
    let k = g?.campKitchen, show = !!k && g.isBuilt("workbench");
    if (this.root.visible = show, !show) return;
    let job = k.job, recipe = job?.recipe;
    this.lastServed !== null && k.served > this.lastServed && this.lastRecipe && (this.serving = { recipe: this.lastRecipe, at: t }), this.lastServed = k.served, job && job.started !== this.started ? (this.started = job.started, this.turned = job.turned, this.gestureAt = -1 / 0) : job?.turned && !this.turned && (this.turned = !0, this.gestureAt = t), job || (this.started = null), this.serving && (t - this.serving.at >= 3.2 || t < this.serving.at || job) && (this.serving = null);
    for (let key in this.meals) this.meals[key].visible = !1;
    if (recipe) {
      let meal2 = this.food(recipe);
      meal2.visible = !0, meal2.scale.setScalar(1), meal2.position.set(0, 0, 0), this.lastRecipe = recipe;
    } else if (this.serving) {
      let meal2 = this.food(this.serving.recipe), age2 = t - this.serving.at;
      meal2.visible = !0, meal2.scale.setScalar(0.49), meal2.position.set(0.85, 0.335 - 1.065 + (quiet ? 0 : Math.max(0, 0.16 - age2) * 0.18), 0.55);
    }
    if (this.ladle.visible = !!recipe, this.breath.visible = !!recipe, !recipe) return;
    let phase = campKitchenPhase(g), p = campKitchenProgress(g), u = this.breath.material.uniforms;
    u.uClock.value = t * (quiet ? 0.26 : 1), u.uQuiet.value = quiet ? 0.53 : 1, u.uSteam.value = phase === "ready" ? 0.35 : (0.38 + 0.62 * p) * (recipe === "stew" ? 1 : 0.74);
    let meal = this.food(recipe), age = t - this.gestureAt, pulse = age >= 0 && age < 0.9 ? Math.sin(Math.PI * age / 0.9) : 0, sweep = quiet ? 0 : pulse, theta = sweep === 0 ? 0 : Math.PI * 2 * Math.min(1, age / 0.9);
    this.ladle.position.set(0.29 + sweep * (-0.22 + 0.09 * Math.cos(theta)), 0.025 + 0.14 * sweep, 0.12 - 0.15 * sweep + 0.11 * sweep * Math.sin(theta)), this.ladle.rotation.set(0.17 + Math.sin(theta) * sweep * 0.32, 0, -0.69 + sweep * (0.64 + 0.32 * Math.cos(theta))), meal.userData.cook.move.value = quiet ? 0 : pulse, meal.userData.cook.heat.value = p, u.uSteam.value += pulse * 0.47, meal.position.y = quiet ? 0 : 5e-3 * Math.sin(t * 4.7) * p;
  }
}, $M = class {
  constructor() {
    this.group = new rt(), this.clock = { value: 0 }, this.motion = { value: 1 }, this.pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    let bed = campHearthBed34(this.clock);
    this.bed = bed.mesh, this.strength = bed.strength;
    let glowMat = new xn({ uniforms: { uCoal: this.strength }, transparent: !0, depthWrite: !1, toneMapped: !1, vertexShader: `
      varying vec2 vSoil;void main(){vSoil=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `, fragmentShader: `
      uniform float uCoal;varying vec2 vSoil;void main(){
        float a=atan(vSoil.y,vSoil.x),r=length(vSoil);
        float wave=.021*sin(a*7.+.7)+.013*sin(a*13.)+.025*cos(a*3.);
        vec2 q=vSoil*vec2(1.,.98);
        float stoneDust=sin(q.x*59.+sin(q.y*32.)*2.4)*sin(q.y*71.-q.x*22.);
        float largeDust=sin(q.y*23.+q.x*18.)*cos(q.x*15.-q.y*18.);
        float core=1.-smoothstep(.25,.50,r+wave+.028*largeDust);
        float scorched=1.-smoothstep(.47,.86,r+wave*.85+.040*largeDust);
        float band=(1.-smoothstep(.02,.21,abs(r-.451+wave)))*.46;
        float warmth=(1.-smoothstep(.34,.91,r))*(.85+.15*sin(3.*a+.6))*uCoal;
        vec3 ash=mix(vec3(.068,.063,.056),vec3(.17,.145,.122),.45+.16*largeDust+.13*stoneDust);
        vec3 dirt=mix(vec3(.105,.078,.050),vec3(.222,.170,.111),.54+.15*stoneDust+.18*largeDust);
        vec3 soil=mix(dirt,ash,max(core*.96,band));soil+=vec3(.15,.040,.006)*warmth*.47;
        float opacity=max(max(core*.89,scorched*.66),warmth*.13);
        if(opacity<.006)discard;gl_FragColor=vec4(soil,opacity);
        #include <colorspace_fragment>
      }` });
    this.glow = new Ft(campHearthGround227(), glowMat), this.glow.renderOrder = 1, this.potAir39 = { value: 0 }, this.burst45 = { value: -1 }, this.tongues = campHearthFlames34(this.clock, this.potAir39, this.burst45), this.tongues.renderOrder = 2, this.air = campHearthAir34(this.clock, this.motion, this.burst45, this.potAir39), this.air.renderOrder = 3, this.group.add(this.bed, this.glow, this.tongues, this.air), this.cookIron = new CampCookIron35(this);
  }
  update(t) {
    let quiet = this.pref.matches;
    this.potAir39.value = this.cookIron.root.visible ? 1 : 0, this.clock.value = t * (quiet ? 0.18 : 1);
    let u = this.clock.value, flare = 0.52 * Math.sin(u * 3.6) + 0.23 * Math.sin(u * 6.15) + 0.25 * Math.sin(u * 1.89), age = (t - this.cookIron.gestureAt) / 1.15;
    this.burst45.value = !quiet && this.cookIron.started && this.cookIron.lastRecipe !== "stew" && age >= 0 && age < 1 ? age : -1;
    let flash = this.burst45.value >= 0 ? Math.sin(age * Math.PI) * (1 - age) : 0;
    this.strength.value = 1 + (quiet ? 0.045 : 0.16) * flare + 0.47 * flash, this.motion.value = quiet ? 0.22 : 1;
  }
};
function campCounter51() {
  let root = new rt(), fixed = new CampTimberBatch(), drawer = new CampTimberBatch();
  root.name = "Лагерная касса";
  let ink = "#34584e", edge = "#365044", wood = "#94633d", rim = "#b98a58", gold = "#d3aa61", light = "#ead294", mx2 = -0.76, mz = -0.245, top = 1.062, block = (x, y, z, w, h, d, col) => fixed.box(mx2 + x, top + y, mz + z, w, h, d, col), cheeks = [[-0.214, 0.033], [-0.218, 0.126], [-0.115, 0.17], [8e-3, 0.214], [0.064, 0.306], [0.113, 0.332], [0.195, 0.321], [0.207, 0.032]];
  function profile(x, s) {
    for (let i = 1; i < cheeks.length - 1; i++) {
      let P = (n) => [mx2 + x, top + cheeks[n][1], mz + cheeks[n][0]];
      fixed.face(P(0), P(i), P(i + 1), s);
    }
  }
  profile(-0.236, edge), profile(0.236, ink);
  for (let i = 0; i < cheeks.length; i++) {
    let [z, y] = cheeks[i], [v, h] = cheeks[(i + 1) % cheeks.length];
    fixed.quad([mx2 - 0.236, top + y, mz + z], [mx2 + 0.236, top + y, mz + z], [mx2 + 0.236, top + h, mz + v], [mx2 - 0.236, top + h, mz + v], i === 3 ? "#a7824c" : ink);
  }
  block(0, 0.025, 0, 0.52, 0.05, 0.456, wood), block(0, 0.051, 0, 0.51, 0.017, 0.451, rim), block(0, 0.276, 0.106, 0.492, 0.106, 0.095, edge), block(0, 0.333, 0.109, 0.495, 0.017, 0.109, gold);
  for (let n = 0; n < 3; n++) {
    let x = (n - 1) * 0.092;
    block(x, 0.282, 0.05, 0.066, 0.059, 0.013, "#e0ca96"), block(x + 5e-3, 0.276, 0.042, 0.033, 8e-3, 4e-3, "#665139");
  }
  for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) {
    let x = mx2 + (col - 2) * 0.079, z = mz - 0.176 + row * 0.071, y = top + 0.141 + row * 0.029;
    fixed.box(x,y+.008,z,.052,.025,.048,row===2 ? "#d39f49" : "#f4db9d");
  }
  drawer.box(0, 0.016, 0, 0.431, 0.031, 0.213, "#694934");
  for (let x of [-0.21, 0.21]) drawer.box(x, 0.046, 0, 0.014, 0.067, 0.213, wood);
  drawer.box(0, 0.051, -0.106, 0.459, 0.086, 0.021, rim), drawer.box(0, 0.05, -0.122, 0.115, 0.024, 0.018, gold), drawer.box(0.015, 0.041, 8e-3, 0.012, 0.036, 0.17, "#956d49");
  for (let [x, z] of [[-0.091, -0.036], [-0.06, 0.023], [0.072, -0.033], [0.133, 0.018]]) campCookVessel35(drawer, x, z, [[1e-3, 0.031], [0.026, 0.031, gold], [0.026, 0.04, gold], [0.018, 0.043, light], [1e-3, 0.043, gold]], 9);
  let slide = drawer.mesh("Выдвижной денежный ящик");
  slide.userData.tillMoving51 = !0, slide.position.set(mx2, top + 0.045, mz - 0.106);
  for (let i = 0; i < 3; i++) {
    let cy = 0.665 + i * 0.082, w = [0.427, 0.481, 0.465][i];
    fixed.box(0.24, cy, 0.59, w, 0.079, 0.031, i === 1 ? "#52705d" : "#486954");
  }
  for (let x of [0.051, 0.425]) for (let y of [0.677, 0.815]) campCookRod35(fixed, [x, y, 0.607], [x, y, 0.614], 9e-3, 8e-3, "#dcc89e", 7);
  for (let [x, y, r] of [[0.188, 0.736, 0.06], [0.258, 0.749, 0.068], [0.304, 0.798, 0.049]])
    campCookRod35(fixed, [x, y, 0.612], [x, y, 0.625], r, r, "#b58b47", 13), campCookRod35(fixed, [x, y, 0.625], [x, y, 0.631], r * 0.78, r * 0.77, gold, 13);
  for (let n = -4; n <= 4; n++) {
    let w = 1.16 - 0.019 * n * n, z = -1.25 + n * 0.106;
    fixed.box(0, 0.028, z, w, 0.049, 0.101, n % 2 ? "#9e805a" : "#a68a65");
  }
  for (let x of [-0.3, 0.3]) for (let z of [-1.51, -1]) campCookVessel35(fixed, x, z, [[1e-3, 0.053], [0.014, 0.053, "#695e48"], [0.012, 0.057, "#bba372"], [1e-3, 0.057, "#bba372"]], 7);
  for (let [x, z] of [[-0.054, -1.262], [0.043, -1.254], [3e-3, -1.192]])
    campCookVessel35(fixed, x, z, [[1e-3, 0.055], [0.063, 0.055, "#766647"], [0.06, 0.058, "#c7b07b"], [0.046, 0.059, "#8a7653"], [0.041, 0.06, "#d6c292"], [1e-3, 0.06, "#d6c292"]], 15);
  let body = fixed.mesh("Счётная касса и дощатый настил");
  return root.add(body, slide), root.userData.cashDesk51 = { slide, shut: slide.position.z, clock: 1 }, root;
}
function campClerkStool51() {
  let base = new CampTimberBatch(), riser = new CampTimberBatch();
  for (let x of [-0.265, 0.265]) {
    base.box(x, 0.064, 0, 0.097, 0.121, 0.405, "#876346");
    for (let z of [-0.157, 0.138]) riser.box(x, 0.242, z, 0.067, 0.205, 0.068, "#8b694b");
  }
  riser.box(0, 0.208, 0.14, 0.566, 0.05, 0.031, "#ad855b");
  for (let [b, y] of [[base, 0.137], [riser, 0.36]]) {
    for (let i = -2; i <= 2; i++) b.box(i * 0.132, y, 0, 0.128, 0.036, 0.44, i % 2 ? "#b58b61" : "#bd976d");
    for (let x of [-0.265, 0.265]) for (let z of [-0.15, 0.15]) campCookVessel35(b, x, z, [[1e-3, y + 0.018], [8e-3, y + 0.018, "#715840"], [7e-3, y + 0.02, "#977a55"], [1e-3, y + 0.02, "#977a55"]], 6);
  }
  let frame = base.mesh("Подставка приказчика"), extra = riser.mesh("Верхняя ступень приказчика");
  return frame.add(extra), frame.userData.smallClerk51 = extra, frame;
}
function campCounterMotion51(play, dt) {
  let till = play.stage.camp.cashDesk51;
  if (!till || till.clock >= 1) return;
  till.clock = Math.min(1, till.clock + dt / 0.92);
  let t = till.clock, open = t < 0.26 ? campJoineryMix41(t / 0.26) : t < 0.53 ? 1 : 1 - campJoineryMix41((t - 0.53) / 0.47);
  till.slide.position.z = till.shut - 0.139 * open;
}
function campCountKeys51(team, ch2, buyer) {
  let stage = team.tillStage51, k = stage?.joineryView41?.solver, station = stage?.camp?.cashDesk51;
  if (!k || !station || !buyer) return;
  let progress = team.game.serveProgress, swing = Math.sin(Math.PI * progress), wrist = k.target.set(-0.815 + 0.092 * swing, 1.218 + 0.062 * Math.abs(Math.sin(2 * Math.PI * progress)), -0.437 + 0.033 * swing);
  station.slide.parent.localToWorld(wrist), ch2.root.updateWorldMatrix(!0, !0), campJoineryArm41(ch2, "R", wrist, k);
}
function campPaymentHand51(play, buyer) {
  let ch2 = play.customers.views.get(buyer.id)?.ch, pos = play.tableBase;
  if (ch2) {
    let hand = ch2.paymentHand51 ??= ch2.model.getObjectByName("FistR");
    if (hand)
      return hand.getWorldPosition(pos), pos.y += 0.065, pos;
  }
  return play.customers.handPos(buyer, 0, pos);
}
var campWickerTemplate51;
function campShoppingBasket51() {
  if (!campWickerTemplate51) {
    let b = new CampTimberBatch(), side = (i) => i * 2 * Math.PI / 16, p = (i, r, y) => [Math.cos(side(i)) * r * 1.32, y, Math.sin(side(i)) * r];
    for (let i = 0; i < 16; i++) {
      b.face([0, 0, 0], p(i, 0.115, 0), p(i + 1, 0.115, 0), "#876e4c"), b.quad(p(i, 0.115, 0), p(i + 1, 0.115, 0), p(i + 1, 0.18, 0.113), p(i, 0.18, 0.113), "#a9875c"), b.quad(p(i - 0.16, 0.119, 0), p(i + 0.16, 0.119, 0), p(i + 0.1, 0.183, 0.119), p(i - 0.1, 0.183, 0.119), "#c3a276");
      for (let j = 1; j <= 4; j++) {
        let r = 0.116 + 0.0164 * j, y = j * 0.027;
        b.quad(p(i, r, y - 35e-4), p(i + 1, r, y - 35e-4), p(i + 1, r + 2e-3, y + 4e-3), p(i, r + 2e-3, y + 4e-3), j % 2 ? "#bb9669" : "#d1b082");
      }
    }
    for (let x of [-0.188, 0.188])
      for (let j = 0; j < 6; j++) {
        let pt2 = (n) => [x, 0.105 + 0.058 * Math.sin(n * Math.PI / 6), 0.077 * Math.cos(n * Math.PI / 6)];
        campCookRod35(b, pt2(j), pt2(j + 1), 9e-3, 9e-3, "#b28c5d", 6);
      }
    campWickerTemplate51 = b.mesh("Покупательская корзинка");
  }
  return campWickerTemplate51.clone(!1);
}
function campDrawPurchase51(view, person, c, goods, count, items, near) {
  let ch2 = person.ch, food = Ls[c.want]?.cat === "food", basket = food && count > 0;
  if (!person.wicker51 && !count || (!person.wicker51 && basket && (person.wicker51 = campShoppingBasket51(), ch2.root.add(person.wicker51)), person.wicker51 && (person.wicker51.visible = basket), !count)) return;
  let grip = person.grip51;
  grip || (grip = person.grip51 = { center: new T(), other: new T(), left: ch2.model.getObjectByName("FistL"), right: ch2.model.getObjectByName("FistR") });
  let yaw = ch2.body.rotation.y, cos = Math.cos(yaw), sin = Math.sin(yaw), anchor = grip.center;
  if (near && grip.left && grip.right ? (grip.left.getWorldPosition(anchor), grip.right.getWorldPosition(grip.other), anchor.lerp(grip.other, 0.5), anchor.x += 0.036 * sin, anchor.z += 0.036 * cos) : anchor.set(c.x + 0.3 * sin, 0.626, c.z + 0.3 * cos), basket) {
    let b = person.wicker51;
    b.position.set(anchor.x - c.x, anchor.y - 0.075, anchor.z - c.z), b.rotation.y = yaw;
  }
  view.q.setFromAxisAngle(Xt.DEFAULT_UP, yaw + Math.PI / 2);
  let scale = food ? 0.51 : 0.9;
  for (let i = 0; i < count; i++) {
    let lateral = food ? count === 1 ? 0 : i % 2 ? -0.085 : 0.085 : 0, h = food ? -0.022 + 0.092 * Math.floor(i / 2) : 0.025 + Ls[goods[i]].h * scale * i, front = food && (i === 2 || i === 3) ? 0.029 : 0;
    view.p.set(anchor.x + lateral * cos + front * sin, anchor.y + h, anchor.z - lateral * sin + front * cos), items.add(goods[i], view.p, view.q, scale);
  }
}
function campStallJoinery226(light) {
  const awning = new CampTimberBatch();
  let root = new rt(), b = new CampTimberBatch(), finish = [], orig = b.face, phase = [0, 0, 0, 0], seed = 16927, rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  function mark(k, a) {
    phase = [k, a, rand() * 8, rand() * 8];
  }
  b.face = function(pa,pb,pc,rgb,dye) {
    orig.call(this,pa,pb,pc,rgb,dye);
    for (let n = 0; n < 3; n++) finish.push(phase[0],phase[1],phase[2],phase[3]);
  };
  let B3 = (x, y3, z, w, h, d, c, k = 0, a = 0, roll = 0) => {
    mark(k, a);
    if (y3 > 1.53) awning.box(x,y3,z,w,h,d,c,roll);
    else b.box(x,y3,z,w,h,d,c,roll);
  }, { x: ox2, z: oz, rot } = gt.cashier, cs2 = Math.cos(rot), sn2 = Math.sin(rot), gx2 = (x, z) => ox2 + cs2 * x + sn2 * z, gz = (x, z) => oz - sn2 * x + cs2 * z, y = (x, z) => CAMP_START_FLOOR_238.offsetAt(gx2(x, z), gz(x, z)), wood = ["#ad8256", "#bd9467", "#a2754b", "#b78a5b", "#9e7148", "#b38b5f"], legs = "#765237", beams = "#865d3b", edge = "#ad7c50", sill = "#70543b", green = ["#54715f", "#526c5a", "#5a7864", "#59705f", "#506c58", "#627863"], iron = "#55594e", grit = ["#777667", "#8e8a77", "#6e6c5e", "#8b8b7b", "#7c806d"];
  function rock(x, z, rx2, rz, H, s) {
    mark(1, 0);
    let N = 8, L = [], M = [], U = [], yaw = rand() * 6.28;
    for (let i = 0; i < N; i++) {
      let a = i * 6.283185307 / N + yaw, r = 0.88 + rand() * 0.21, dx2 = Math.cos(a) * rx2 * r, dz = Math.sin(a) * rz * r;
      L.push([x + dx2, y(x + dx2, z + dz) - 0.026, z + dz]), M.push([x + dx2, y(x + dx2, z + dz) + H * 0.51, z + dz]), U.push([x + dx2 * 0.74, y(x, z) + H * (0.86 + rand() * 0.16), z + dz * 0.73]);
    }
    for (let i = 0; i < N; i++) {
      let j = (i + 1) % N, c = grit[(i + s) % 5];
      b.quad(L[i], L[j], M[j], M[i], c, 0.77), b.quad(M[i], M[j], U[j], U[i], c), b.face([x, y(x, z) + H, z], U[j], U[i], c, 1.08);
    }
  }
  for (let x of [-1.34, 1.34]) for (let z of [-0.5, 0.5]) {
    let ground = y(x, z), lo2 = ground + 0.065, top = 1.38;
    const post = z>0 ? 1.807 : 1.38;
    awning.box(x,(2.39+post)*.5,z,.15,2.39-post,.148,legs);
    b.box(x,1.344,z,.165,.062,.165,"#714431");
    b.box(x,1.379,z,.178,.028,.178,"#d4a554");
    rock(x, z, 0.168, 0.17, 0.114, x < 0 ? 1 : 3), B3(x, (top + lo2) * 0.5, z, 0.15, top - lo2, 0.148, legs, 0, 1), B3(x, ground + 0.165, z, 0.158, 0.061, 0.16, sill, 0, 1), B3(x, 2.284, z, 0.19, 0.104, 0.176, edge, 0, 1), z < 0 && B3(x, 1.764, z, 0.168, 0.044, 0.162, edge, 0, 1);
  }
  for (let z of [-0.5, 0.5]) {
    B3(0, 2.302, z, 2.91, 0.121, 0.133, beams);
    for (let s of [-1, 1]) B3(s * 1.168, 2.108, z, 0.111, 0.43, 0.115, edge, 0, 1, s * -0.58);
    B3(0, 0.19, z, 2.69, 0.13, 0.094, sill), B3(0, 0.918, z, 2.73, 0.101, 0.109, beams);
  }
  for (let i = 0; i < 16; i++) {
    let x = -1.263 + i * 0.168, hi2 = 0.894, lo2 = 0.225 + rand() * 0.025;
    B3(x, (hi2 + lo2) / 2, 0.484 + (rand() - 0.5) * 4e-3, 0.161, hi2 - lo2, 0.077, green[i % 6], 0, 1);
  }
  for (let side of [-1, 1]) for (let i = 0; i < 5; i++)
    B3(side * 1.295, 0.54, -0.342 + i * 0.165, 0.092, 0.652, 0.155, wood[(i + 2) % 6], 0, 1);
  for (let i = 0; i < 7; i++) {
    let z = -0.52 + i * 0.174;
    B3(0, 1.013, z, 2.985 - 0.017 * (i % 3), 0.092, 0.166, wood[i % 6], 0, 0);
    for (let x of [-1.246, 1.246]) B3(x, 1.064, z, 0.027, 9e-3, 0.025, iron, 3);
  }
  B3(0, 1.016, 0.583, 2.99, 0.081, 0.083, edge, 0, 0), B3(0, 0.985, 0.627, 2.87, 0.023, 0.013, "#96774d", 3);
  for (let x of [-1.12, -0.51, 0.51, 1.13]) B3(x, 0.99, 0.636, 0.023, 0.026, 8e-3, "#d7ad72", 3);
  for (let x of [-1.369, 1.369]) for (let z of [-0.36, 0.34])
    for (let Y of [0.26, 0.84]) B3(x, Y, z, 0.014, 0.029, 0.035, iron, 3);
  B3(0.94, 1.074, 0.12, 0.246, 0.029, 0.248, "#755c40");
  for (let i = 0; i < 3; i++) B3(0.944 + 3e-3 * i, 1.09 + 8e-3 * i, 0.124, 0.206, 0.01, 0.19, "#d7c6a4");
  for (let i = 0; i < 4; i++) B3(0.951, 1.115, 0.067 + i * 0.029, 0.117 - 0.015 * i, 2e-3, 6e-3, "#8e836b");
  for (let i = 0; i < 15; i++) {
    let s = i < 7 ? -1 : 1, x = s * (1.46 + rand() * 0.19), z = -0.46 + rand() * 0.96, Y = y(x, z);
    if (!(CAMP_START_FLOOR_238.track(gx2(x, z), gz(x, z)) < 0.42)) {
      i % 3 === 0 && rock(x, z, 0.055 + rand() * 0.051, 0.06 + rand() * 0.047, 0.031 + rand() * 0.019, i);
      for (let j = 0; j < 4; j++) {
        let a = rand() * 6.28, dx2 = Math.cos(a) * 0.08, dz = Math.sin(a) * 0.08;
        mark(0, 1), b.face([x + dz * 0.27, Y + 0.012, z - dx2 * 0.27], [x - dz * 0.26, Y + 0.012, z + dx2 * 0.26], [x + dx2, Y + 0.066 + rand() * 0.114, z + dz], ["#78864b", "#738147", "#5f713e"][j % 3], 0.92);
      }
      if (i === 2 || i === 6 || i === 12) {
        let f = [x, Y + 0.153, z];
        mark(0, 1), b.face([x - 8e-3, Y, z], [x + 0.013, Y, z], f, "#68774b");
        for (let j = 0; j < 5; j++) {
          let t = j * 6.2831853 / 5;
          b.face(f, [x + Math.cos(t + 0.43) * 0.047, f[1] + 0.014, z + Math.sin(t + 0.43) * 0.047], [x + Math.cos(t - 0.41) * 0.048, f[1] + 0.016, z + Math.sin(t - 0.41) * 0.048], "#e9dfbc");
        }
      }
    }
  }
  // Mark the till with the same coin motif in both languages. The two
  // lanterns stay on the counter after the canopy has cleared the camera.
  const metal="#314b48", brass="#d1a353", rim="#664126";
  for (const x of [-1.34,1.34]) {
    const z=.5;
    B3(x,1.415,z,.215,.055,.215,metal,3);
    B3(x,1.45,z,.198,.026,.198,brass,3);
    B3(x,1.703,z,.23,.055,.23,metal,3);
    B3(x,1.75,z,.151,.054,.151,rim,3);
    B3(x,1.79,z,.068,.042,.068,brass,3);
    for(const a of [-.082,.082]) for(const u of [-.082,.082])
      B3(x+a,1.57,z+u,.019,.225,.019,metal,3);
  }
  // Ledger, cloth bookmark and brass pen.
  B3(.896,1.118,.22,.031,.009,.118,"#b4462b");
  B3(.762,1.078,.119,.024,.026,.24,"#354733",3);
  B3(.762,1.081,.018,.026,.029,.048,brass,3);
  const glass=b.ps.length/3;
  for (const x of [-1.34,1.34]) B3(x,1.566,.5,.159,.217,.159,"#ffcf6a",3);
  const shell = b.mesh("Checkout · oak, painted wood and fieldstone");
  shell.geometry.setAttribute("depotFinish223", new ce(finish, 4));
  campDepotFinish223(shell.material);
  litGlass(shell,light,(i,p)=>{
    if (i>=glass) return 1.2;
    const x=Math.abs(p.getX(i)), y=p.getY(i), z=p.getZ(i);
    if (y>1.36) return 0;
    const falloff=Math.max(0,1-(1.34-x)**2-(y-1.566)**2-(z-.5)**2);
    return .24*falloff*falloff;
  });
  root.add(shell, campStallBadge226(awning), campStallApron226(y));
  return root;
}
function campStallBadge226(b) {
  // Coloured, scalloped valance of the trading post. No extra mesh.
  const deep="#27634e", cream="#ffe2a1";
  for (let i=-5;i<=5;i++) {
    const x=i*.282, col=i%2 ? deep : cream;
    const left=[x-.141,2.143,.982], right=[x+.141,2.143,.982];
    b.quad([x-.141,2.379,.964],[x+.141,2.379,.964],right,left,col);
    b.face(left,right,[x,2.061,.984],col,.96);
    b.quad([x-.141,2.379,.964],[x-.141,2.404,.59],[x+.141,2.404,.59],[x+.141,2.379,.964],col);
  }
  // A tilted enamel plaque hung in front of the valance. One side faces
  // the visitor, whose view is pitched down towards the roof.
  const first=b.ps.length;
  for (const x of [-.436,.436]) b.box(x,2.193,.92,.037,.39,.042,"#674229");
  b.box(0,2.055,.95,1.165,.392,.071,"#925327");
  b.box(0,2.055,.992,1.119,.341,.036,"#194b40");
  for (const sign of [-1,1]) {
    b.box(.365*sign,2.055,1.015,.264,.031,.015,cream);
    b.box(.327*sign,1.987,1.015,.158,.018,.013,"#de9841");
    b.box(.327*sign,2.123,1.015,.158,.018,.013,"#de9841");
  }
  for(const [r,z,c] of [[.227,1.021,"#955622"],[.205,1.036,"#ffdf76"],[.156,1.05,"#ed8e22"]])
    for(let i=0;i<16;i++) {
      const pt=j=>[r*Math.cos(j*Math.PI/8),2.055+r*Math.sin(j*Math.PI/8),z];
      b.face([0,2.055,z],pt(i),pt(i+1),c);
    }
  b.quad([0,2.17,1.06],[.088,2.055,1.06],[0,1.94,1.06],[-.088,2.055,1.06],cream);
  const tilt=.49, co=Math.cos(tilt), si=Math.sin(tilt);
  for(let i=first;i<b.ps.length;i+=3) {
    const y=b.ps[i+1]-2.055, z=b.ps[i+2]-.95;
    b.ps[i+1]=2.055+y*co+z*si;
    b.ps[i+2]=1.06+z*co-y*si;
  }
  let mesh = b.mesh("Checkout · awning and gilded sign");
  mesh.material.emissive.set("#30281b");
  mesh.userData.fade=true;
  mesh.material.transparent=true;
  mesh.material.forceSinglePass=true;
  return mesh;
}
function campStallApron226(y) {
  let p = [], m = [], indices = [], ring = [0.014, 0.5, 0.78, 1];
  for (let k = 0; k < ring.length; k++) for (let i = 0; i < 28; i++) {
    let a = i * 6.283185307 / 28, R = ring[k] * (1 + 0.046 * Math.sin(i * 1.44) + 0.023 * Math.cos(i * 0.83)), x = 1.84 * Math.cos(a) * R, z = 0.034 + 1.31 * Math.sin(a) * R, mound = 0.047 * Math.exp(-(Math.pow((Math.abs(x) - 1.48) / 0.25, 2) + Math.pow(z / 0.64, 2)));
    if (p.push(x, y(x, z) + 0.018 + mound, z), m.push([0.76, 0.78, 0.42, 0][k]), k) {
      let u = (k - 1) * 28 + i, v = (k - 1) * 28 + (i + 1) % 28;
      indices.push(u, u + 28, v, v, u + 28, v + 28);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("tillGround226", new ce(m, 1)), g.setIndex(indices), g.computeVertexNormals();
  let mat = new _s({ color: "#947e5b", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-till-gravel226", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float tillGround226;varying float vTillGround226;varying vec2 vTillSoil226;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vTillGround226=tillGround226;vTillSoil226=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vTillGround226;varying vec2 vTillSoil226;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 ss226=vTillSoil226;
    float noise226=sin(ss226.x*11.+sin(ss226.y*6.)*1.37)*sin(ss226.y*14.-ss226.x*4.);
    float grit226=sin(ss226.x*52.+sin(ss226.y*23.)*2.)*cos(ss226.y*51.+ss226.x*13.);
    float soft226=(1.-smoothstep(.0,.48,length(max(abs(ss226)-vec2(1.31,.45),0.))))*.27;
    float foot226=(1.-smoothstep(.04,.25,length(abs(ss226)-vec2(1.34,.50))))*.19;
    diffuseColor.rgb*=1.+noise226*.129+grit226*.091*(1.-smoothstep(.55,1.9,length(fwidth(ss226*50.))))-soft226-foot226;
    diffuseColor.a*=vTillGround226*(.87+.13*noise226);
   `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Checkout · packed soil, shallow banks and contact", mesh.receiveShadow = !0, mesh;
}
function t2(light) {
  let a = new rt(), t = Yi("q:T_Till", 2.2, {}, null, { mat: "top_mat", topY: 1.06 });
  t.rotation.y = ZM, a.add(t), t.traverse((o) => {
    if (o.isMesh) {
      if (!/^canopy/.test(o.name)) {
        o.visible = !1;
        return;
      }
      o.material = o.material.clone(), o.material.transparent = !0, o.userData.fade = !0;
    }
  }), campRoofSkin245(t, "stall"), a.add(campStallJoinery226(light));
  let counter = campCounter51();
  return a.add(counter), a.userData.cashDesk51 = counter.userData.cashDesk51, a;
}
function e2(a) {
  return campSurveyBoundary(a);
}
function i2(a = !1) {
  let t = new rt();
  for (let i of [-1, 1]) {
    if (a || t.add(Dt(se(0.4, 3, 0.4, ne.woodDark, 0.08), i * 1.6, 1.5, 0)), a) continue;
    t.add(Dt(se(1.38, 2, 0.12, ne.wood, 0.05), i * 0.72, 1.1, 0));
    let n = se(0.1, 2.2, 0.06, ne.woodDark, 0.03);
    n.rotation.z = i * 0.6, t.add(Dt(n, i * 0.72, 1.1, 0.08));
  }
  if (a) return t;
  t.add(Dt(se(3.8, 0.4, 0.45, ne.woodDark, 0.08), 0, 3.05, 0)), t.add(Dt(se(3.2, 0.25, 0.5, ne.roof, 0.06), 0, 3.35, 0));
  let e = Ua("lock", 0.01, 0.9);
  return e.position.set(0, 1, 0.2), t.add(e), t;
}
function n2(a = !1, light) {
  let t = new rt();
  t.name = "camp";
  let e = (l, c, h = 0) => {
    if (l.position.set(c.x, 0, c.z), l.rotation.y = c.rot ?? 0, t.add(l), h) {
      let d = ui(h, 0.3);
      d.position.set(c.x, 0.03, c.z), t.add(d);
    }
    return l;
  };
  e(XM(), gt.warehouse), e(_M(), gt.woodPad);
  let stall51 = e(t2(light), gt.cashier);
  for (let l of gt.plots) {
    let marker = e(e2(l.r * 0.95), l);
    l.id === "plot_hut" && (marker.userData.hutSurvey231 = !0, t.userData.hutSurvey231 = marker);
  }
  e(i2(a), gt.gate);
  let i = Ua("coin", 1.3, 0.6);
  i.position.set(9.2, 0, 7.6), t.add(i);
  let n = new $M();
  n.group.position.set(gt.campfire.x, 0, gt.campfire.z), t.add(n.group);
  const timber=campWoodMaterial();
  const block=new Ft(campLogGeometry(.37,.45),timber);
  block.position.set(gt.warehouse.x+2.75,.21,gt.warehouse.z+1.75);
  block.castShadow=block.receiveShadow=true;
  t.add(block);
  for (const {x,z,yaw,radius,length} of hearthLogs) {
    const h = new Ft(campLogGeometry(radius,length), timber);
    h.castShadow = h.receiveShadow = true;
    h.rotation.set(0, -yaw, Math.PI / 2);
    h.position.set(x, CAMP_START_FLOOR_238.offsetAt(x,z) + radius - .015, z);
    t.add(h);
  }
  let s = [], o = /* @__PURE__ */ new Map(), r = [];
  return t.traverse((l) => {
    l.userData.fade && r.push(l), l.userData.billboard && s.push(l), l.userData.swap && o.set(l.userData.swap, l);
  }), { root: t, fire: n, billboards: s, swaps: o, fades: r, cashDesk51: stall51.userData.cashDesk51 };
}
var Kl = Ci.prototype.onBeforeCompile, yd = /* @__PURE__ */ new Map(), wd = /* @__PURE__ */ new WeakMap(), s2 = { value: 0 };
function a2(a, t) {
  if (t?.has(a)) return !1;
  let e = a;
  return !(!(e.type === "MeshStandardMaterial" || e.type === "MeshLambertMaterial") || e.map || e.normalMap || e.roughnessMap || e.metalnessMap || e.emissiveMap || e.aoMap || e.alphaMap || e.lightMap || e.bumpMap || e.envMap || e.transparent || e.opacity < 1 || e.alphaTest > 0 || e.wireframe || e.onBeforeCompile !== Kl || e.emissive && e.emissiveIntensity > 0 && e.emissive.r + e.emissive.g + e.emissive.b > 3e-3 || !e.visible || e.depthWrite === !1 || e.depthTest === !1);
}
function o2(a, t = "") {
  let e = a.type === "MeshStandardMaterial", i = e ? Math.round(a.roughness * 5) / 5 : 0, n = e ? Math.round(a.metalness * 2) / 2 : 0, s = `${t}|${a.type}|${i}|${n}|${a.side}|${a.flatShading ? 1 : 0}|${a.fog ? 1 : 0}`, o = yd.get(s);
  return o || (o = e ? new Ue({ vertexColors: !0, roughness: i, metalness: n, side: a.side, flatShading: a.flatShading, fog: a.fog }) : new _s({ vertexColors: !0, side: a.side, flatShading: a.flatShading, fog: a.fog }), o.name = `batch-vc:${s}`, yd.set(s, o)), o;
}
function r2(a) {
  let t = wd.get(a);
  if (t) return t;
  let e = a.clone();
  e.name = `${a.name}|sway`;
  let i = a.onBeforeCompile;
  e.onBeforeCompile = (s, o) => {
    i !== Kl && i.call(e, s, o), s.uniforms.uWind = s2, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aSway; uniform float uWind;`).replace("#include <begin_vertex>", `#include <begin_vertex>
        {
          vec4 wp = modelMatrix * vec4(transformed, 1.0);
          float ph = wp.x * 0.37 + wp.z * 0.29;
          float gust = 0.65 + 0.35 * sin(uWind * 0.43 + wp.x * 0.05);
          float s = aSway * gust;
          transformed.x += (sin(uWind * 1.7 + ph) * 0.055 + sin(uWind * 3.9 + ph * 2.3) * 0.016) * s;
          transformed.z += (cos(uWind * 1.3 + ph * 1.1) * 0.04) * s;
        }`);
  };
  let n = `sway|${i !== Kl ? i.toString() : ""}`;
  return e.customProgramCacheKey = () => n, wd.set(a, e), e;
}
var ba = new vt(), Wr = new vt(), vd = new Jt(), ln = new T();
function l2(a, t, e, i, n) {
  let s = a.mesh.geometry, o = s.getAttribute("position"), r = s.getAttribute("normal");
  r || (s.computeVertexNormals(), r = s.getAttribute("normal"));
  let l = a.srcVC ? s.getAttribute("color") : null, c = e ? s.getAttribute("uv") : null;
  ba.multiplyMatrices(t, a.mesh.matrixWorld), vd.getNormalMatrix(ba);
  let h = ba.determinant() < 0, d = i.pos.length / 3;
  for (let p = 0; p < o.count; p++) {
    if (ln.fromBufferAttribute(o, p).applyMatrix4(ba), i.pos.push(ln.x, ln.y, ln.z), i.sway) {
      let g = n ? Ti.clamp((ln.y - n.y0) / Math.max(1e-3, n.y1 - n.y0), 0, 1) : 0;
      i.sway.push(a.sway * g * g);
    }
    if (ln.fromBufferAttribute(r, p).applyMatrix3(vd).normalize(), i.nrm.push(ln.x, ln.y, ln.z), i.col) {
      let g = a.vc;
      g && l ? i.col.push(l.getX(p) * g.r, l.getY(p) * g.g, l.getZ(p) * g.b) : g ? i.col.push(g.r, g.g, g.b) : l ? i.col.push(l.getX(p), l.getY(p), l.getZ(p)) : i.col.push(1, 1, 1);
    }
    i.uv && i.uv.push(c ? c.getX(p) : 0, c ? c.getY(p) : 0);
  }
  let u = s.getIndex(), A = u ? u.count : o.count;
  for (let p = 0; p + 2 < A; p += 3) {
    let g = u ? u.getX(p) : p, m = u ? u.getX(p + 1) : p + 1, f = u ? u.getX(p + 2) : p + 2;
    h ? i.idx.push(d + g, d + f, d + m) : i.idx.push(d + g, d + m, d + f);
  }
}
function Kr(a, t = {}) {
  a.updateMatrixWorld(!0), a.traverse((r) => {
    let l = r;
    l.isMesh && !Array.isArray(l.material) && l.geometry?.groups.length > 1 && l.geometry.clearGroups();
  });
  let e = t.palette !== !1, i = /* @__PURE__ */ new Map(), n = (r) => {
    if (r !== a && (t.skip?.(r) || r.userData.rollingAxle || !r.visible)) return;
    let l = r;
    if (l.isMesh && !l.isSkinnedMesh && !l.isInstancedMesh && !l.userData.outline && !l.userData.batch) {
      let c = l.material, h = l.geometry;
      if (!Array.isArray(l.material) && c && h?.getAttribute("position") && !Object.keys(h.morphAttributes).length && (!h.groups.length || h.groups.length === 1) && !l.children.some((u) => u.userData.outline) && l.renderOrder === 0 && l.frustumCulled) {
        let u = e && a2(c, t.keepMats), A = t.sway ? t.sway(l) : 0, p = u ? o2(c, t.ns) : c, g = `${p.uuid}|${l.castShadow ? 1 : 0}${l.receiveShadow ? 1 : 0}|${A > 0 ? "w" : ""}|${t.cell ? t.cell(l) : 0}`, m = i.get(g);
        m || i.set(g, m = []), m.push({ mesh: l, mat: p, vc: u ? c.color.clone() : null, sway: A, srcVC: !!c.vertexColors });
      }
    }
    for (let c of r.children) n(c);
  };
  n(a), Wr.copy(a.matrixWorld).invert();
  let s = 0, o = t.minGroup ?? 2;
  for (let r of i.values()) {
    let l = r[0].sway > 0;
    if (r.length < o && !(l && r.length >= 1 && r[0].vc)) continue;
    let c = r[0].mat, h = !!r[0].vc || c.vertexColors, d = (!h || !!c.map) && r.every((m) => !!m.mesh.geometry.getAttribute("uv")), u = { pos: [], nrm: [], col: h ? [] : null, uv: d ? [] : null, sway: l ? [] : null, idx: [] };
    for (let m of r) {
      let f = null;
      if (l) {
        let x = m.mesh.geometry;
        x.boundingBox || x.computeBoundingBox();
        let M = x.boundingBox.clone().applyMatrix4(ba.multiplyMatrices(Wr, m.mesh.matrixWorld));
        f = m.mesh.userData.swayY ?? { y0: M.min.y, y1: M.max.y };
      }
      l2(m, Wr, d, u, f);
    }
    let A = new ke();
    A.setAttribute("position", new ce(u.pos, 3)), A.setAttribute("normal", new ce(u.nrm, 3)), u.col && A.setAttribute("color", new ce(u.col, 3)), u.uv && A.setAttribute("uv", new ce(u.uv, 2)), u.sway && A.setAttribute("aSway", new ce(u.sway, 1));
    let p = u.pos.length / 3;
    A.setIndex(p > 65535 ? new pc(u.idx, 1) : new fc(u.idx, 1)), A.computeBoundingSphere(), A.computeBoundingBox();
    let g = new Ft(A, l ? r2(c) : c);
    g.name = "batch", g.userData.batch = !0, g.castShadow = r[0].mesh.castShadow, g.receiveShadow = r[0].mesh.receiveShadow, a.add(g);
    for (let m of r) m.mesh.removeFromParent(), t.disposeSources && m.mesh.geometry.dispose();
    s += r.length - 1;
  }
  return s;
}
var c2 = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  // Centre on the eye, including destinations outside the original
  // 200-metre sky sphere. Translation must not alter the horizon.
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`, h2 = `
uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uSunV; uniform float uDay190;
varying vec3 vDir;
void main() {
  float h = vDir.y;
  vec3 c = mix(uHor, uMid, smoothstep(-0.02, 0.22, h));
  c = mix(c, uTop, smoothstep(0.22, 0.75, h));
  float s = max(dot(normalize(vDir), uSunV), 0.0);
  c += uDay190 * vec3(1.0, 0.86, 0.6) * (pow(s, 24.0) * 0.45 + pow(s, 4.0) * 0.12);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function d2() {
  let a = new xn({ uniforms: { uTop: { value: new lt("#3aa6ec") }, uMid: { value: new lt("#93dcfb") }, uHor: { value: new lt("#fff0cf") }, uSunV: { value: new T(0.5, 0.45, -0.6).normalize() } }, vertexShader: c2, fragmentShader: h2, side: Ye, depthWrite: !1, fog: !1 }), t = new Ft(new ki(200, 24, 12), a);
  return t.frustumCulled = !1, t.renderOrder = -10, { mesh: t, mat: a };
}
var u2 = class {
  mesh;
  puffs = [];
  cloudPos = [];
  clearance39 = [];
  cloudR = [];
  speed = [];
  m = new vt();
  q = new pe();
  v = new T();
  sv = new T();
  constructor(t = 9) {
    let e = new _s({ color: 16777215, emissive: new lt("#e6f2ff"), emissiveIntensity: 0.5 }), i = new qi(1, 2), n = 7, s = () => (n = n * 16807 % 2147483647) / 2147483647;
    for (let o = 0; o < t; o++) {
      let r = 4 + o % 3, l = o / t * Math.PI * 2 + s() * 0.5, c = 22 + s() * 18;
      this.cloudPos.push(new T(Math.cos(l) * c, 13 + s() * 5, Math.sin(l) * c - 6)), this.cloudR.push(r * 1.2), this.speed.push(0.25 + s() * 0.25);
      for (let h = 0; h < r; h++) {
        let d = h === Math.floor(r / 2) ? 1.7 : 1 + s() * 0.5;
        this.puffs.push({ cloud: o, ox: (h - (r - 1) / 2) * 1.35, oy: h === Math.floor(r / 2) ? 0.6 : s() * 0.3, oz: (s() - 0.5) * 0.9, s: new T(d * 1.2, d * 0.85, d) });
      }
    }
    this.mesh = new ze(i, e, this.puffs.length), i.computeBoundingSphere(), this.mesh.boundingSphere = new Ri(), this.update(0);
  }
  puffBounds = new Ri();
  update(dt, camera, hero, frustum) {
    let eye = camera?.position, dx2 = eye && hero ? hero.x - eye.x : 0, dy = eye && hero ? 0.9 - eye.y : 0, dz = eye && hero ? hero.z - eye.z : 0, lengthSquared = dx2 * dx2 + dy * dy + dz * dz;
    for (let index = 0; index < this.cloudPos.length; index++) {
      let center = this.cloudPos[index];
      center.x += this.speed[index] * dt, center.x > 48 && (center.x -= 96);
      let visibility = 1;
      if (lengthSquared > 0.01) {
        let x = center.x - eye.x, y = center.y - eye.y, z = center.z - eye.z, along = Math.max(0, Math.min(1, (x * dx2 + y * dy + z * dz) / lengthSquared)), distance = Math.hypot(x - along * dx2, y - along * dy, z - along * dz), clearRadius = this.cloudR[index] * 1.25 + 3, f = Math.max(0, Math.min(1, (distance - clearRadius) / 4));
        visibility = f * f * (3 - 2 * f);
      }
      this.clearance39[index] = visibility;
    }
    let count = 0, minX = 1 / 0, minY = 1 / 0, minZ = 1 / 0, maxX = -1 / 0, maxY = -1 / 0, maxZ = -1 / 0, radius = this.mesh.geometry.boundingSphere.radius;
    for (let p of this.puffs) {
      let n = this.cloudPos[p.cloud], scale = 1.6 * this.clearance39[p.cloud];
      if (scale < 1e-3) continue;
      let x = n.x + p.ox * scale, y = n.y + p.oy * scale, z = n.z + p.oz * scale;
      this.v.set(x, y, z), this.sv.copy(p.s).multiplyScalar(scale);
      let r = radius * Math.max(this.sv.x, this.sv.y, this.sv.z) + 2e-3;
      if (frustum && !frustum.intersectsSphere(this.puffBounds.set(this.v, r))) continue;
      this.m.compose(this.v, this.q, this.sv), campForestMat203(this.mesh, count++, this.m);
      minX = Math.min(minX, x - r), maxX = Math.max(maxX, x + r), minY = Math.min(minY, y - r), maxY = Math.max(maxY, y + r), minZ = Math.min(minZ, z - r), maxZ = Math.max(maxZ, z + r);
    }
    let sphere = this.mesh.boundingSphere;
    count ? (sphere.center.set((minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5), sphere.radius = 0.5 * Math.hypot(maxX - minX, maxY - minY, maxZ - minZ)) : (sphere.center.set(0, 0, 0), sphere.radius = 0), this.mesh.count = count, this.mesh.visible = count > 0, campForestFlush203(this.mesh.instanceMatrix);
  }
};
function A2(a) {
  // glTF splits one skinned body by material. Remap each original skeleton
  // once per actor so the shirt, face and hair share a single bone texture.
  const source = new Map(), copy = new Map(), skeletons = new Map();
  const model = a.clone();
  eA(a, model, (from, to) => { source.set(to, from); copy.set(from, to); });
  model.traverse(node => {
    if (!node.isSkinnedMesh) return;
    const mesh = source.get(node), old = mesh.skeleton;
    let rig = skeletons.get(old);
    if (!rig) {
      rig = old.clone();
      rig.bones = old.bones.map(bone => copy.get(bone));
      skeletons.set(old, rig);
    }
    node.bind(rig, mesh.bindMatrix);
  });
  return model;
}
function eA(a, t, e) {
  e(a, t);
  for (let i = 0; i < a.children.length; i++) eA(a.children[i], t.children[i], e);
}
var Td = /* @__PURE__ */ new Map();
function f2(a, t) {
  let e = new lt(t), i = a + e.getHexString(), n = Td.get(i);
  return n || (n = new Ue({ color: e, roughness: 0.62, metalness: 0 }), n.name = a, Td.set(i, n)), n;
}
var Cd = /* @__PURE__ */ new Map();
function p2(a) {
  let t = a.toFixed(4), e = Cd.get(t);
  if (e) return e;
  e = new we({ color: "#3a2414", side: Ye, fog: !0 });
  let i = { value: a };
  return e.onBeforeCompile = (n) => {
    n.uniforms.uThick = i, n.vertexShader = n.vertexShader.replace("#include <common>", `#include <common>
uniform float uThick;`).replace("#include <begin_vertex>", `#include <begin_vertex>
transformed += normalize(objectNormal) * uThick;`);
  }, e.customProgramCacheKey = () => "char-outline", Cd.set(t, e), e;
}
var kd = /* @__PURE__ */ new Map();
function m2(a, t, e, i) {
  let n = a + t + e + i, s = kd.get(n);
  if (s) return s;
  s = new Ue({ color: "#ffffff", roughness: 0.75, metalness: 0 }), s.name = a;
  let o = { value: new lt(t) }, r = { value: new lt(e) };
  return s.onBeforeCompile = (l) => {
    l.uniforms.uPA = o, l.uniforms.uPB = r, l.vertexShader = l.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vBindP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vBindP = position;`), l.fragmentShader = l.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vBindP; uniform vec3 uPA; uniform vec3 uPB;`).replace("#include <color_fragment>", `#include <color_fragment>
        float px = step(0.5, fract((vBindP.x + vBindP.z * 0.7) * ${i.toFixed(2)}));
        float py = step(0.5, fract(vBindP.y * ${i.toFixed(2)}));
        float thin = step(0.92, fract((vBindP.x + vBindP.z * 0.7) * ${(i * 2).toFixed(2)})) + step(0.92, fract(vBindP.y * ${(i * 2).toFixed(2)}));
        vec3 pc = px * py > 0.5 ? uPB : (px + py > 0.5 ? mix(uPA, uPB, 0.55) : uPA);
        pc = mix(pc, uPB, clamp(thin, 0.0, 1.0) * 0.35);
        diffuseColor.rgb = pc;`);
  }, s.customProgramCacheKey = () => "plaid" + i, kd.set(n, s), s;
}
var Rd = /* @__PURE__ */ new Map();
function g2(a, t, e) {
  let i = new lt(t), n = a + i.getHexString() + e, s = Rd.get(n);
  return s || (s = new Ue({ color: i, roughness: 0.62, metalness: 0 }), s.name = a, s.onBeforeCompile = (o) => {
    o.vertexShader = o.vertexShader.replace("#include <common>", `#include <common>
varying float vBindY;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vBindY = position.y;`), o.fragmentShader = o.fragmentShader.replace("#include <common>", `#include <common>
varying float vBindY;`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
if (vBindY > ${e.toFixed(3)}) discard;`);
  }, s.customProgramCacheKey = () => "clip" + e, Rd.set(n, s), s);
}
var EstateSceneGroup = class extends rt {
  updateMatrixWorld(force) {
    if (!this.visible) {
      this.matrixWorldNeedsUpdate = !0;
      return;
    }
    super.updateMatrixWorld(force);
  }
}, Hl = /* @__PURE__ */ new Set(), Bd = new Zo(), x2 = new vt(), Id = new Ri(), Dd = new T();
function b2(a) {
  a.updateMatrixWorld(), Bd.setFromProjectionMatrix(x2.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse));
  for (let t of Hl) {
    if (!t.root.parent) {
      ++t.detached > 600 && Hl.delete(t);
      continue;
    }
    t.detached = 0;
    let branch = t.root;
    for (; branch && branch.visible; ) branch = branch.parent;
    branch || (t.root.getWorldPosition(Dd), Id.set(Dd, 2.5), t.body.visible = Bd.intersectsSphere(Id));
  }
}
// Clip data belongs to the asset. Interpolants and property bindings must
// stay on the individual skeleton, and only exist for motions it actually uses.
const campRigClips = new WeakMap();
class CampRigActions {
  constructor(mixer, clips) {
    this.mixer = mixer;
    this.loaded = new Map();
    this.clips = campRigClips.get(clips);
    if (!this.clips) {
      this.clips = new Map(clips.map(clip => [clip.name.split("|").pop(), clip]));
      campRigClips.set(clips, this.clips);
    }
  }
  has(name) { return this.clips.has(name); }
  get(name) {
    let action = this.loaded.get(name);
    if (action) return action;
    const clip = this.clips.get(name);
    if (!clip) return;
    action = this.mixer.clipAction(clip);
    action.enabled = true;
    action.setEffectiveWeight(name === "Idle" ? 1 : 0);
    if (name === "Victory" || name === "PickUp" || name === "Jump" || name === "Punch" || name === "SwordSlash") {
      action.setLoop(qu, 1);
      action.clampWhenFinished = false;
    }
    this.loaded.set(name, action);
    return action;
  }
}
var _n = class {
  detached = 0;
  root = new EstateSceneGroup();
  body = new EstateSceneGroup();
  model;
  mixer;
  actions;
  finish = null;
  cur = "Idle";
  outline = [];
  scale = 1;
  skinMesh = null;
  constructor(t, e, i, n = !1, s = {}) {
    Hl.add(this), this.model = A2(t.scene);
    let o = new Ee().setFromObject(this.model), r = i / (o.max.y - o.min.y);
    this.scale = r, this.model.scale.setScalar(r), this.body.rotation.order = "YXZ";
    let l = [];
    this.model.traverse((c) => {
      let h = c;
      if (!h.isMesh) return;
      h.castShadow = !0, h.receiveShadow = !0, h.frustumCulled = !1;
      let d = h.material, u = s.plaid?.[d.name], A = s.clipAbove?.[d.name];
      if (h.material = u ? m2(d.name, u.a, u.b, u.freq) : A !== void 0 ? g2(d.name, e[d.name] ?? d.color, A) : f2(d.name, e[d.name] ?? d.color), h.geometry.userData.estateCoat && (h.material = estateCoatMaterial(h.material)), d.name === "Skin" && h.isSkinnedMesh && (this.skinMesh = h), s.hide?.includes(d.name)) {
        h.visible = !1;
        return;
      }
      if (n && h.isSkinnedMesh && d.name !== "Face" && d.name !== "Teeth" && A === void 0) {
        let p = new Mc(h.geometry, p2(0.022 / r));
        p.bind(h.skeleton, h.bindMatrix), p.frustumCulled = !1, p.castShadow = !1, p.name = "outline", l.push([h.parent ?? this.model, p]);
      }
    });
    for (let [c, h] of l) c.add(h), this.outline.push(h);
    this.body.add(this.model), this.root.add(this.body), this.mixer = new Kb(this.model);
    this.actions = new CampRigActions(this.mixer,t.animations);
    this.actions.get("Idle")?.play();
  }
  attachToBone(t, e) {
    let i = this.skinMesh;
    if (!i) return !1;
    let n = i.skeleton.bones.find((r) => r.name === t);
    if (!n) return !1;
    i.skeleton.pose(), this.model.updateMatrixWorld(!0);
    let s = new vt().copy(i.matrixWorld).multiply(i.bindMatrix), o = new vt().copy(n.matrixWorld).invert().multiply(s);
    return e.applyMatrix4(o), n.add(e), !0;
  }
  headBox(t = 0.66) {
    let e = this.skinMesh?.geometry, i = new Ee();
    if (!e) return i;
    e.computeBoundingBox();
    let n = e.boundingBox, s = n.min.y + (n.max.y - n.min.y) * t, o = e.getAttribute("position"), r = new T();
    for (let l = 0; l < o.count; l++) r.fromBufferAttribute(o, l), r.y > s && Math.abs(r.x) < (n.max.x - n.min.x) * 0.2 && i.expandByPoint(r);
    return i;
  }
  has(t) {
    return this.actions.has(t);
  }
  play(t, e = 0.18) {
    if (t === this.cur || !this.actions.has(t)) return;
    this.cancelFinish();
    let i = this.actions.get(this.cur), n = this.actions.get(t);
    n.reset().setEffectiveWeight(1).play(), i && i.crossFadeTo(n, e, !1), this.cur = t;
  }
  cancelFinish() {
    if (this.finish) {
      this.mixer.removeEventListener("finished", this.finish);
      this.finish = null;
    }
  }
  once(t, e, i = 0.15) {
    const action = this.actions.get(t);
    if (!action) return;
    this.cancelFinish();
    this.play(t, i);
    this.finish = event => {
      if (event.action !== action) return;
      this.cancelFinish();
      if (this.cur === t) this.play(e, 0.2);
    };
    this.mixer.addEventListener("finished", this.finish);
  }
  setOutline(t) {
    for (let e of this.outline) e.visible = t;
  }
  dispose() {
    this.cancelFinish(), Hl.delete(this), this.root.removeFromParent(), this.mixer.stopAllAction();
  }
}, M2 = { fur: "#9a7450", leather: "#5a3a22", beard: "#7a3e1e" };
function pa(a) {
  return new Ue({ color: a, roughness: 0.85, metalness: 0, flatShading: !0 });
}
function q2(a, t, e = !1) {
  let i = a.headBox();
  if (i.isEmpty()) return;
  let n = i.getCenter(new T()), s = i.getSize(new T()), o = s.x / 2, r = i.max.y, l = i.max.z, c = M2, h = new rt();
  h.name = "forester-details";
  let d = new rt(), u = new Ft(new ki(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), pa(c.leather));
  u.scale.set(o * 1.1, s.y * 0.4, s.z / 2 * 1.12), u.position.set(n.x, r - s.y * 0.16, n.z - s.z * 0.02), d.add(u);
  let A = new Ft(new Ve(1, 1, 1, 16, 1), pa(c.fur));
  A.scale.set(o * 1.18, s.y * 0.17, s.z / 2 * 1.2), A.position.set(n.x, r - s.y * 0.16, n.z - s.z * 0.02), d.add(A);
  let p = new Ft(new Mi(1, 1, 1), pa(c.fur));
  p.scale.set(o * 1.7, s.y * 0.22, s.z * 0.12), p.position.set(n.x, r + s.y * 0, l - s.z * 0.02), p.rotation.x = -0.4, d.add(p);
  for (let b of [-1, 1]) {
    let V = new Ft(new Mi(1, 1, 1), pa(c.fur));
    V.scale.set(s.x * 0.12, s.y * 0.42, s.z * 0.5), V.position.set(n.x + b * o * 1.13, r - s.y * 0.42, n.z - s.z * 0.06), V.rotation.z = b * 0.12, d.add(V);
  }
  e || h.add(d);
  let g = [], m = i.min.y + s.y * 0.28;
  for (let b = 0; b <= 6; b++) {
    let V = -1.05 + b / 6 * 2.1, S = new qi(1, 1), w = 1 - Math.abs(V) * 0.35;
    S.scale(s.x * 0.16 * w, s.y * 0.2 * w + s.y * 0.05, s.z * 0.13), S.translate(n.x + Math.sin(V) * o * 0.86, m - Math.cos(V) * s.y * 0.1, n.z + Math.cos(V) * (s.z / 2) * 0.88), g.push(S);
  }
  let f = new Oi(s.x * 0.2, s.y * 0.32, 6);
  f.rotateX(Math.PI), f.translate(n.x, m - s.y * 0.2, l - s.z * 0.04), g.push(f);
  let x = Pe(g.map((b) => b.index ? b.toNonIndexed() : b), !1);
  x.computeVertexNormals();
  let M = new Ft(x, pa(c.beard));
  h.add(M), h.traverse((b) => {
    let V = b;
    V.isMesh && (V.castShadow = !0, V.userData.look = !0);
  });
  {
    let b = new we({ color: "#3a2414", side: Ye, fog: !1 }), V = [];
    h.traverse((S) => {
      let w = S;
      if (!w.isMesh) return;
      let C = new Ft(w.geometry, b);
      C.position.copy(w.position), C.rotation.copy(w.rotation), C.scale.copy(w.scale).multiplyScalar(1.06), C.name = "outline", V.push(C);
    });
    for (let S of V) h.add(S), a.outline.push(S);
  }
  a.attachToBone("Head", h);
}
var E2 = { forester: { key: "q:Cowboy_Male", palette: { Skin: "#f1b48a", Face: "#2a1a10", Top: "#4a3220", Scarf: "#e9d8b8", Pants: "#3c4a5c", HatBrown: "#3a2414", Hair: "#7a3e1e" }, height: 1.36, look: { plaid: { Jacket: { a: "#c8322a", b: "#24140e", freq: 3.2 } }, hide: ["HatLightBrown"], clipAbove: { HatBrown: 2.4 } }, details: !0 }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#7cc24a", Face: "#2a1a10", Pants: "#9a6a3a", Teeth: "#fff6e0" }, height: 1.22 } }, iA = class {
  root = new rt();
  char = null;
  kind = "forester";
  shadow = ui(0.5, 0.42);
  lean = 0;
  prevSpeed = 0;
  settle = 0;
  outlineOn = !0;
  twist = 0;
  ready = !1;
  constructor(player = false) {
    this.player = player;
    this.root.add(this.shadow), this.root.name = "hero";
  }
  async load(t) {
    let ticket = this.loadTicket = (this.loadTicket || 0) + 1, e = E2[t], i = await Xe(e.key);
    if (ticket !== this.loadTicket) return;
    if (this.char) {
      Hl.delete(this.char);
      this.char.skinMesh?.skeleton.dispose();
      this.char.dispose();
    }
    this.kind = t;
    const rig = this.char = new _n(i, e.palette, e.height, false, this.player ? {} : e.look);
    const guide = this.player && fitHero(rig, t, {
      Batch: CampTimberBatch, Attribute: ce, Short: fc, Geometry: ke, Surface: _s,
      Color: lt, Skin: Mc, outline: p2
    });
    if (guide) {
      this.addSilhouette(rig.skinMesh, guide);
    } else if (t === "goblin") campDressCrew(rig,t,"lumberjack");
    else if (e.details) q2(rig, true, e.details === "beard");
    rig.setOutline(this.outlineOn);
    this.root.add(rig.root);
    this.ready = true;
  }
  addSilhouette(skin, guide) {
    // Opaque queue with explicit alpha blending. Read scene depth BEFORE
    // drawing the hero, so only scenery can hide them, never their own coat.
    const material = iA.behind ??= new we({
      color: "#ffc166", blending: WA, blendSrc: il, blendDst: nl,
      blendSrcAlpha: XA, blendDstAlpha: nl, opacity: .36,
      depthFunc: zo, depthWrite: false, fog: false, toneMapped: false
    });
    const pass = new Mc(guide,material);
    pass.raycast = () => {};
    pass.bind(skin.skeleton,skin.bindMatrix);
    pass.name = "silhouette";
    this.guide=pass;
    pass.renderOrder = 1;
    pass.frustumCulled = pass.castShadow = false;
    skin.parent.add(pass);
  }
  setOutline(t) {
    this.outlineOn = t, this.char?.setOutline(t);
  }
  cheer() {
    this.char?.once("Victory", "Idle");
  }
  downK = 0;
  update(t, e, i) {
    this.minerGrip?.release();
    campCartReleaseArms62(this);
    let n = this.char;
    if (this.root.position.set(e.x, 0, e.z), !n) return;
    let s = n.cur === "Victory" && e.speed < 0.3, o = e.speed < 0.15 ? "Idle" : e.speed < e.max * 0.62 ? "Walk" : "Run", cutting = campSetWorkPose(this, e);
    if (!cutting && n.cur === "SwordSlash" && (n.actions.get("SwordSlash").timeScale = 1), !cutting && !s) {
      let load = e.joineryCarry41 && (o === "Run" && n.has("Run_Carry") ? "Run_Carry" : n.has("Walk_Carry") ? "Walk_Carry" : "");
      n.play(load || o), load && (n.actions.get(load).timeScale = o === "Idle" ? 0 : 1);
    }
    let r = n.actions.get("Run"), l = n.actions.get("Walk");
    r && (r.timeScale = Ti.clamp(e.speed / nt.hero.runSpeed, 0.75, 1.3) * (e.tired ? 0.9 : 1.05)), l && (l.timeScale = Ti.clamp(e.speed / (e.max * 0.45), 0.6, 1.4)), n.mixer.update(t);
    let c = (e.speed - this.prevSpeed) / Math.max(t, 1e-3);
    this.prevSpeed = e.speed;
    let h = e.speed / Math.max(1, e.max) * 0.12 + Ti.clamp(c * 0.01, -0.08, 0.08) + (e.tired ? 0.16 : 0);
    this.lean += (h - this.lean) * Math.min(1, t * 10), c < -12 && e.speed < 1 && (this.settle = 1), this.settle = Math.max(0, this.settle - t * 2.2);
    let d = Math.sin((1 - this.settle) * Math.PI * 3) * this.settle * 0.06;
    n.body.rotation.x = this.lean - d;
    let u = e.chop ? Math.sin(e.axeAngle) * 0.22 : 0;
    if (this.twist += (u - this.twist) * Math.min(1, t * 14), n.body.rotation.y = campAngleMix(n.body.rotation.y, cutting ? Math.atan2(e.workTree.x - e.x, e.workTree.z - e.z) : e.rot + this.twist, Math.min(1, t * (cutting ? 24 : 18))), cutting) {
      let q = e.workPhase, impact = e.timberImpact232 || 0;
      n.body.rotation.x += e.timberMotion232 ? campSwingCurve(q, [0.2, 0.02, -0.14, -0.24, -0.06, 0.2]) + 0.45 * impact : 0.07 * Math.cos(q * Math.PI * 2), e.timberMotion232 && (n.body.rotation.z = campSwingCurve(q, [-0.15, -0.03, 0.13, 0.19, 0.13, -0.15]));
    } else n.body.rotation.z = 0;
    let A = e.speed < 0.15 ? Math.sin(i * 2.4) * 0.012 : 0, set233 = !cutting && !e.down && e.speed < 0.6 && e.unload233 ? Math.sin(Math.min(1, e.unload233 / 0.19) * Math.PI) * 0.095 : 0;
    if (n.body.rotation.x += set233 * 1.65, n.body.scale.set(1 - A * 0.5 + set233 * 0.4, 1 + A - set233 * 0.48, 1 - A * 0.5 + set233 * 0.35), cutting && e.timberMotion232) {
      let k = Ti.clamp((e.timberImpact232 || 0) * 0.5, 0, 0.075);
      n.body.scale.x += k * 0.65, n.body.scale.y -= k, n.body.scale.z += k * 0.52;
    }
    let p = e.down === "sit" ? 1 : e.down === "carry" ? 2 : 0;
    this.downK += ((p ? 1 : 0) - this.downK) * Math.min(1, t * 8), p === 1 ? (n.play("Idle"), n.body.rotation.x = -0.35, n.body.position.y = -0.25 * this.downK, n.body.scale.set(1.05, 0.82, 1.05)) : p === 2 ? (n.play("Idle"), n.body.rotation.x = -Math.PI / 2, n.body.position.set(0, 0.62, 0)) : (this.downK > 0.01 || n.body.position.y !== 0) && (n.body.position.set(0, n.body.position.y * (1 - Math.min(1, t * 8)), 0), Math.abs(n.body.position.y) < 5e-3 && (n.body.position.y = 0)), this.shadow.scale.setScalar(0.5 + Math.min(0.08, e.speed * 0.01)), this.cartPull62 && !cutting && !p && !e.chop && campCartGrip62(this);
  }
}, yi = (a) => a, S2 = { lodge: "lodge", hunting_lodge: "lodge", hunt_lodge: "lodge", spinning: "spinning", spinning_wheel: "spinning", spinner: "spinning", pad_wool: "pad_wool", wool_pad: "pad_wool", pad_yarn: "pad_yarn", pad_fur: "pad_fur", warehouse2: "warehouse2", warehouse_l2: "warehouse2", storage2: "warehouse2", path_birch: "path_birch", birch_path: "path_birch", trail_birch: "path_birch", cashier_hire: "cashier_hire", porter_hire: "porter_hire", lumberjack2_hire: "lumberjack2_hire", sawmill2: "sawmill2", lodge2: "lodge2", spinning2: "spinning2", hut2: "hut2", gate_oak: "gate_oak", gate_spruce: "gate_spruce", tannery: "tannery", jam: "jam", cookhouse: "jam", charcoal: "charcoal", smelter: "smelter", fwd_oak: "fwd_oak", fwd_spruce: "fwd_spruce", sawmill3: "sawmill3", sawmill4: "sawmill4", lodge3: "lodge3", warehouse3: "warehouse3", hut3: "hut3", hut4: "hut4", picker_hire: "picker_hire", hunter_hire: "hunter_hire", miner_hire: "miner_hire", lumberjack3_hire: "lumberjack3_hire", tannery2: "tannery2", tannery3: "tannery3", jam2: "jam2", jam3: "jam3", charcoal2: "charcoal2", smelter2: "smelter2", sign: "sign", sign2: "sign2", sign3: "sign3", sign4: "sign4", sign5: "sign5" }, Gt = { treeKind(a) {
  let t = a.kind ?? a.species;
  return t === "birch" || t === "oak" || t === "spruce" ? t : t === "pine" ? "pine" : a.id.startsWith("b") ? "birch" : a.id.startsWith("o") ? "oak" : a.id.startsWith("s") ? "spruce" : "pine";
}, mouflons(a) {
  let t = yi(a).mouflons?.list;
  return Array.isArray(t) ? t : [];
}, mouflonOf(a) {
  return { id: a.id ?? 0, x: a.x ?? 0, z: a.z ?? 0, rot: a.rot ?? 0, speed: a.speed ?? 0, wool: a.wool ?? !0, shear: a.shear ?? 0, grow: a.grow ?? 0, alive: a.alive ?? !0 };
}, workerKind(a) {
  let t = a.kind;
  return t === "cashier" || t === "porter" || t === "hunter" || t === "miner" || t === "picker" ? t : "lumberjack";
}, weapon(a) {
  let t = yi(a).weapon;
  if (typeof t == "function") {
    let e = String(t.call(a));
    return e === "pick" ? "pick" : e === "axe" ? "axe" : "club";
  }
  return t === "club" || t === "axe" ? t : Gt.hasClub(a) && a.axe.hare ? "club" : "axe";
}, hasClub(a) {
  let t = yi(a).up;
  return (t?.hunt ?? 0) > 0 || (t?.club ?? 0) > 0;
}, quests(a) {
  let t = yi(a).quests?.list;
  return Array.isArray(t) ? t.map((e, i) => ({ id: e.id ?? String(i), icon: e.icon ?? "star", textKey: e.textKey ?? "quest.generic", need: e.need ?? 1, have: Math.min(e.have ?? 0, e.need ?? 1), reward: e.reward ?? 0, done: e.done ?? (e.have ?? 0) >= (e.need ?? 1), claimed: e.claimed ?? !1 })) : [];
}, questChest(a) {
  let t = yi(a).quests;
  return !t || t.chest === void 0 ? null : { state: t.chest, coins: yi(a).chestCoins?.call(a) ?? 0 };
}, setDay(a) {
  let t = yi(a).setDay;
  if (!t) return;
  let e = /* @__PURE__ */ new Date(), i = `${e.getFullYear()}-${e.getMonth() + 1}-${e.getDate()}`, n = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 1).getTime();
  t.call(a, i, n);
}, hutOffers(a) {
  return yi(a).workerOffers?.call(a) ?? [];
}, hutBuy(a, t, e) {
  return yi(a).workerBuy?.call(a, t, e) ?? !1;
}, working(a, t) {
  if (!a.isBuilt(t)) return !1;
  let e = yi(a);
  if (t === "lodge" && e.lodgeWorking) return e.lodgeWorking.call(a);
  if (t === "spinning" && e.spinWorking) return e.spinWorking.call(a);
  let i = !1;
  for (let n of a.pads.values()) if (!(n.spot.build !== t || n.spot.sale || !n.built) && (i = !0, !n.stock.length)) return !1;
  return i;
}, questsResetAt(a) {
  return yi(a).quests?.resetAt ?? null;
}, claimQuest(a, t) {
  let e = yi(a);
  return e.quests?.claim ? e.quests.claim.call(e.quests, t) : e.claimQuest ? e.claimQuest.call(a, t) : !1;
}, upgradeKinds(a) {
  let t = a.upgradeKinds;
  if (t) return t.call(a);
  let e = "hunt" in a.up ? ["axe", "bag", "boots", "hunt"] : ["axe", "bag", "boots"];
  for (let i of ["pick", "armor"]) i in a.up && e.push(i);
  return e;
}, buildModel(a) {
  return S2[a] ?? a;
}, m2Event(a) {
  let t = a.type;
  return V2.has(t) ? a : null;
} }, V2 = /* @__PURE__ */ new Set(["beastSpawn", "beastWarn", "beastHit", "wHitBeast", "beastDown", "wolfFlee", "heroHit", "uf", "ufEnd", "heart", "dropPick", "travoisPickup", "dropGone", "berry", "rockHit", "rockBroken", "rockBack", "craft", "trapCatch", "goldenSpawn", "goldenGone", "goldenFell", "merchantArrive", "toMerchant", "merchantDone", "merchantLeave", "shearStart", "sheared", "woolGrown", "mouflonSpawn", "questDone", "questClaim", "chestReady", "newDay", "clubHit", "smoke", "spin", "areaOpen", "openHut", "workerUp", "wTake"]), Tc = { sawmill2: "sawmill", lodge2: "lodge", spinning2: "spinning", hut2: "hut", warehouse2: "warehouse", sawmill3: "sawmill", sawmill4: "sawmill", lodge3: "lodge", warehouse3: "warehouse", hut3: "hut", hut4: "hut", tannery2: "tannery", tannery3: "tannery", jam2: "jam", jam3: "jam", charcoal2: "charcoal", smelter2: "smelter", sign2: "sign", sign3: "sign", sign4: "sign", sign5: "sign" }, Fi = (a) => a, Ce = { has(a) {
  return !!Fi(a).beasts || a.trees.some((t) => {
    let e = Gt.treeKind(t);
    return e === "oak" || e === "spruce";
  });
}, beasts(a) {
  let t = Fi(a).beasts?.list;
  return Array.isArray(t) ? t.map((e) => ({ id: e.id ?? 0, kind: e.kind ?? "boar", x: e.x ?? 0, z: e.z ?? 0, rot: e.rot ?? 0, speed: e.speed ?? 0, hp: e.hp ?? 1, maxHp: e.maxHp ?? 1, alive: e.alive ?? !1, state: e.state ?? "idle", t: e.t ?? 0, cx: e.cx ?? 0, cz: e.cz ?? 1, sx: e.sx ?? e.x ?? 0, sz: e.sz ?? e.z ?? 0, aggro: e.aggro ?? !1, hitT: e.hitT ?? 0 })) : [];
}, rocks(a) {
  let t = Fi(a).rocks;
  return Array.isArray(t) ? t.map((e) => ({ id: e.id, x: e.x, z: e.z, hp: e.hp, maxHp: e.maxHp, full: e.state !== "empty", hitT: e.hitT ?? 0 })) : [];
}, bushes(a) {
  let t = Fi(a).bushes;
  return Array.isArray(t) ? t : [];
}, drops(a) {
  let t = Fi(a).drops;
  return Array.isArray(t) ? t : [];
}, hearts(a) {
  let t = Fi(a);
  return typeof t.hearts != "number" ? null : { n: t.hearts, max: typeof t.maxHearts == "number" ? t.maxHearts : 3 };
}, uf(a) {
  return Fi(a).uf ?? null;
}, merchant(a) {
  let t = Fi(a).merchant;
  return t && t.state === "wait" ? t : null;
}, merchantDecline(a) {
  Fi(a).merchantDecline?.call(a);
}, goldenId(a) {
  return Fi(a).golden?.id ?? null;
}, gems(a) {
  return Fi(a).gems ?? 0;
} }, Ma = { slots(a) {
  let t = a;
  if (!t.lumberFavOptions) return [];
  let e = a.workers.list.filter((i) => Gt.workerKind(i) === "lumberjack").length;
  return Array.from({ length: e }, (i, n) => t.lumberFav?.[n] ?? null);
}, options(a) {
  return a.lumberFavOptions?.() ?? [];
}, set(a, t, e) {
  return a.setLumberFav?.(t, e) ?? !1;
}, ofWorker(a, t) {
  let e = a;
  if (!e.lumberFav) return null;
  let n = a.workers.list.filter((s) => Gt.workerKind(s) === "lumberjack").findIndex((s) => s.id === t.id);
  return n >= 0 ? e.lumberFav[n] ?? null : null;
} };
var campBirchMeshes204 = /* @__PURE__ */ new Map(), campBirchMaps204;
function campBirchRand204(seed) {
  return () => (seed = Math.imul(seed, 1664525) + 1013904223 | 0, (seed >>> 0) / 4294967296);
}
function campBirchArt204() {
  if (campBirchMaps204) return campBirchMaps204;
  function paint(w, h, draw) {
    let c = document.createElement("canvas");
    c.width = w, c.height = h, draw(c.getContext("2d"));
    let map = new _o(c);
    return map.colorSpace = Qe, map.anisotropy = 2, map;
  }
  return campBirchMaps204 = { bark: paint(256, 512, (c) => {
    let r = campBirchRand204(15723), g = c.createLinearGradient(0, 0, 0, 512);
    for (let [y, col] of [[0, "#d9d7c8"], [0.27, "#e9e4d6"], [0.68, "#d4d0c0"], [0.91, "#cbc3b0"], [1, "#a09781"]]) g.addColorStop(y, col);
    c.fillStyle = g, c.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 2250; i++) {
      let y = r() * 512, x = r() * 256, k = i % 3;
      c.fillStyle = k === 0 ? "rgba(100,93,75,.10)" : k === 1 ? "rgba(249,243,225,.29)" : "rgba(146,133,112,.095)", c.fillRect(x, y, 1 + r() * 11, 0.45 + r() * 2.9);
    }
    for (let i = 0; i < 124; i++) {
      let x = r() * 256, y = 9 + r() * 496, w = 3.2 + r() ** 2 * 27 + (y > 400 ? 5 : 0), h = 0.55 + r() ** 2 * 5 + (y > 429 ? 2.4 : 0);
      c.fillStyle = i % 5 === 0 ? "#686354" : i % 3 === 0 ? "#96907f" : "#4e4b41";
      for (let off of [-256, 0, 256]) {
        let a = x + off;
        c.beginPath(), c.moveTo(a, y), c.lineTo(a + w * 0.24, y - h * 0.59), c.lineTo(a + w * 0.72, y - h), c.lineTo(a + w, y - 0.2), c.lineTo(a + w * 0.69, y + h * 0.54), c.lineTo(a + w * 0.33, y + h * 0.18), c.closePath(), c.fill();
      }
    }
    for (let i = 0; i < 10; i++) {
      let x = r() * 256, y = 414 + r() * 96, w = 4 + r() * 16, h = 5 + r() * 27;
      c.fillStyle = i % 3 === 0 ? "#6a6355" : "#948674", c.beginPath(), c.moveTo(x, y - h), c.lineTo(x + w * 0.48, y - h * 0.44), c.lineTo(x + w * 0.3, y - h * 0.1), c.lineTo(x + w, y + 2), c.lineTo(x + w * 0.8, y + 11), c.lineTo(x - w * 0.31, y + 15), c.lineTo(x - w * 0.13, y - h * 0.49), c.closePath(), c.fill();
    }
  }) };
}
function campBirchModel204(detail) {
  if (campBirchMeshes204.has(detail)) return campBirchMeshes204.get(detail);
  let pos = [], norm = [], uv = [], sway = [], colors = [], rng = campBirchRand204(827), out = (p, n, t, k) => {
    pos.push(...p), norm.push(...n), uv.push(...t), sway.push((Math.max(0, p[1]) / 4.85) ** 2), Array.isArray(k) ? colors.push(...k) : colors.push(k, k, k);
  }, tube = (knots, sides, stem = !1) => {
    let rings = knots.map(([x, y, z, r], i) => {
      let prev = knots[Math.max(0, i - 1)], next = knots[Math.min(knots.length - 1, i + 1)], d = new T(next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]).normalize(), u = new T().crossVectors(d, new T(0, 0, 1)).normalize(), v3 = new T().crossVectors(d, u);
      return Array.from({ length: sides + 1 }, (_, k) => {
        let a = k % sides / sides * Math.PI * 2, n = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v3, Math.sin(a)), rad = r * (1 + 0.075 * Math.sin(a * 3 + i * 0.28) + (stem && i < 2 ? (i === 0 ? 0.15 : 0.067) * Math.cos(a * 5 + 0.5) : 0));
        return [[x + n.x * rad, y + n.y * rad, z + n.z * rad], n.toArray(), [k / sides, stem ? Math.max(0, y) / 4.85 : 0.29 + 0.38 * i / (knots.length - 1)], stem ? 1 : 0.57 + i * 0.041];
      });
    });
    for (let i = 1; i < rings.length; i++) for (let k = 0; k < sides; k++) {
      let a = rings[i - 1][k], b = rings[i - 1][k + 1], c = rings[i][k + 1], d = rings[i][k];
      out(...a), out(...b), out(...c), out(...a), out(...c), out(...d);
    }
  }, spine = [[0, -0.085, 0, 0.215], [0, 0.09, 0, 0.154], [0, 0.32, 0, 0.131], [-0.014, 0.88, 0.03, 0.11], [-0.075, 1.56, 0.055, 0.088], [-0.09, 2.27, 0.024, 0.069], [-0.036, 2.91, -0.025, 0.05], [0.047, 3.61, -0.073, 0.034], [0.155, 4.25, -0.095, 0.019], [0.2, 4.78, -0.055, 5e-3]];
  tube(spine, detail === 0 ? 7 : 9, !0);
  let sprigs = [];
  function branch(knots, light = !0) {
    tube(knots, detail === 0 ? 4 : 5), light && sprigs.push({ p: knots.at(-1), prev: knots.at(-2), length: 1 });
  }
  for (let i = 0; i < 9; i++) {
    let [x, y, z] = spine[i < 3 ? 4 : i < 5 ? 5 : i < 7 ? 6 : i === 7 ? 7 : 8], a = i * 2.399 + 0.52 + (rng() - 0.5) * 0.55, c = Math.cos(a), s = Math.sin(a), L = (i < 6 ? 1.1 : 0.79) + rng() * 0.27, dy = (i < 7 ? 0.8 : 0.37) + rng() * 0.33, tip = (j, r = 0, d = 0) => [x + c * L * j - s * r, y + dy * Math.sin(j * 1.63) + d, z + s * L * j + c * r], lift = i === 1 ? 0.29 : i === 5 ? -0.2 : i === 7 ? 0.19 : 0, p = tip(0.57, 0, lift * 0.5), end = tip(1, 0, lift);
    branch([[x, y - (i === 0 ? 0.19 : 0), z, i < 4 ? 0.042 : 0.029], [...tip(0.33, 0, lift * 0.22), 0.03], [...p, 0.018], [...tip(0.82, 0.05, lift), 0.011], [...end, 35e-4]]);
    for (let [j, side] of [[0.54, i % 2 ? 1 : -1], [0.75, i % 2 ? -1 : 1]]) {
      let start = tip(j, 0, lift * 0.65), mid = tip(j + 0.13, side * 0.21, lift + 0.1), t = tip(j + 0.2, side * (0.38 + rng() * 0.16), lift + 0.04 + rng() * 0.18);
      branch([[...start, 0.017], [...mid, 9e-3], [...t, 28e-4]]), detail > 0 && (detail === 2 || i % 2 === 0) && sprigs.push({ p: mid, prev: start, length: 0.87 }), detail > 1 && i % 2 === 0 && sprigs.push({ p: tip(0.84, side * 0.13, lift + 0.095), prev: p, length: 0.8 });
    }
  }
  for (let i = 0; i < 6; i++) {
    let a = i * 2.399, y = 4.09 + i % 3 * 0.18, x = 0.125 + Math.cos(a) * 0.23, z = -0.08 + Math.sin(a) * 0.22;
    sprigs.push({ p: [x, y + 0.29, z], prev: [0.128, y, -0.09], length: 0.75 });
  }
  let timber = pos.length / 3, tones = ["#567536", "#67843c", "#769446", "#7c9b4d", "#8ca856", "#879c49", "#98a957"].map((x) => new lt(x)), twig = new lt("#86734f"), v = (p) => new T(p[0], p[1], p[2]), sideOf = (p, q) => new T().crossVectors(p, q).normalize();
  function tri(x, y, z, k) {
    let n = new T().crossVectors(y.clone().sub(x), z.clone().sub(x)).normalize().toArray();
    for (let p of [x, y, z]) out(p.toArray(), n, [0, 0], k);
  }
  function leaf(base, dir, length, width, roll, shade, compact) {
    let cross = sideOf(dir, new T(Math.sin(roll), 0.43, Math.cos(roll))), normal = sideOf(dir, cross), mid = base.clone().addScaledVector(dir, length * 0.35), end = base.clone().addScaledVector(dir, length), L = mid.clone().addScaledVector(cross, width * 0.5), R = mid.clone().addScaledVector(cross, -width * 0.49), A = base.clone().addScaledVector(dir, length * 0.62).addScaledVector(cross, width * 0.36), B3 = base.clone().addScaledVector(dir, length * 0.61).addScaledVector(cross, -width * 0.34), edge = shade.map((u) => u * 0.83), ridge = mid.clone().addScaledVector(normal, length * 0.11).addScaledVector(dir, length * 0.15);
    if (compact) {
      tri(base, L, A, shade), tri(base, A, R, edge), tri(A, end, R, shade);
      return;
    }
    tri(base, L, ridge, shade), tri(L, A, ridge, shade), tri(A, end, ridge, shade), tri(base, ridge, R, edge), tri(R, ridge, B3, edge), tri(B3, ridge, end, edge);
  }
  for (let j = 0; j < sprigs.length; j++) {
    let sp2 = sprigs[j], origin = v(sp2.p), old = v(sp2.prev), d = origin.clone().sub(old).normalize(), angle = j * 2.399 + rng() * 0.8, W = new T(Math.cos(angle), 0, Math.sin(angle)), twist = new T(-W.z, 0, W.x), length = (0.34 + rng() * 0.26) * sp2.length, ends = 2 + (j % 3 === 0 ? 1 : 0);
    for (let q = 0; q < ends; q++) {
      let az = q * 2.399 + angle + (0.2 - rng() * 0.4), bend = new T(Math.cos(az), 0, Math.sin(az)), A = origin.clone().lerp(old, 0.26 + rng() * 0.21), B3 = origin.clone().addScaledVector(d, length * 0.36).addScaledVector(bend, length * 0.43), C = B3.clone().addScaledVector(bend, 0.1 + rng() * 0.12).addScaledVector(d, 0.14).add(new T(0, -0.26 - rng() * 0.18, 0)), point = (t) => A.clone().multiplyScalar((1 - t) ** 2).addScaledVector(B3, 2 * t * (1 - t)).addScaledVector(C, t * t), side = sideOf(C.clone().sub(A).normalize(), new T(0.1, 0.45, 0.92)).multiplyScalar(57e-4), tw = [twig.r, twig.g, twig.b];
      tri(A.clone().add(side), A.clone().sub(side), B3, tw), tri(B3.clone().addScaledVector(side, 0.65), B3.clone().addScaledVector(side, -0.65), C, tw);
      let upper = origin.y > 3.09, count = upper ? detail === 2 ? 9 : 8 : 6, bladeRand = campBirchRand204(2051 + j * 5317 + q * 719);
      for (let k = 0; k < count; k++) {
        let t = (k + 1) / (count + 1), n = k % 2 === 0 ? -1 : 1, at = point(t), axis = point(t + 0.023).sub(at).normalize(), blade = axis.multiplyScalar(0.32 + bladeRand() * 0.58).addScaledVector(W, n * (0.35 + bladeRand() * 0.34)).addScaledVector(twist, (bladeRand() - 0.5) * 0.9).add(new T(0, 0.13 + bladeRand() * 0.45, 0)).normalize(), leafLen = (0.11 + bladeRand() * 0.093) * (1 - t * 0.14) * (upper ? 1.24 : 1.035) * (detail === 0 ? 1.065 : 1), c = tones[Math.floor(bladeRand() * tones.length)], light = (upper ? 0.93 : 0.87) + bladeRand() * 0.23, compact = detail === 0 || upper && k % 2 === 0;
        leaf(at, blade, leafLen, leafLen * (0.68 + bladeRand() * 0.17), bladeRand() * 6.28, [c.r * light, c.g * light, c.b * light], compact);
      }
    }
  }
  let geo = new ke();
  for (let [name, arr, n] of [["position", pos, 3], ["normal", norm, 3], ["uv", uv, 2], ["aSway", sway, 1], ["color", colors, 3]]) geo.setAttribute(name, new re(new Float32Array(arr), n));
  geo.addGroup(0, timber, 0), geo.addGroup(timber, pos.length / 3 - timber, 1), geo.computeBoundingBox(), geo.computeBoundingSphere();
  let { bark } = campBirchArt204(), materials = campBirchMeshes204.values().next().value?.mats ?? [
    fi({ map: bark, vertexColors: !0 }, 0.065, "birch-wood-bark-204"),
    fi({ vertexColors: !0, side: oi, shadowSide: oi, emissive: "#6b8640", emissiveIntensity: 0.18 }, 0.065, "birch-folded-leaf-204")
  ], result = { geo, mats: materials };
  return campBirchMeshes204.set(detail, result), result;
}
function nA() {
  return campBirchModel204(0);
}
function y2() {
  return campBirchModel204(1);
}
function Cc() {
  return campBirchModel204(2);
}
var campBirchSites206 = null, campBirchContact206 = null, campBirchEase206 = (a, b, x) => {
  let t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}, CAMP_BIRCH_LANE206 = [[14, -8], [26.95, -8]];
function campBirchSoilMask206(x, z) {
  let b = CAMP_BIRCH_RECT202;
  return campBirchEase206(0, 0.64, Math.min(x - b.x0, b.x1 - x, z - b.z0, b.z1 - z)) * campBirchEase206(1.26, 1.82, campFloorLine175(x, z, CAMP_BIRCH_LANE206));
}
function campBirchSitesFor206() {
  return campBirchSites206 || (campBirchSites206 = VA.map((tree, i) => {
    let rand = campBirchRand204(206769 + 8731 * i), radius = 0.67 + rand() * 0.28, rise = 0.076 + rand() * 0.068, seed = rand() * 6.283, roots = [];
    for (let k = 0; k < 5; k++) {
      if (k === 4 && i % 3 === 0) continue;
      let a = seed + k * 2.39996 + (rand() - 0.5) * 0.5, L = (k === 0 ? 0.73 : 0.44) + rand() * 0.21, bend = (rand() - 0.5) * 0.4, w = (k === 0 ? 0.077 : 0.053) + rand() * 0.022, up2 = 0.093 + rand() * 0.061, dx2 = Math.cos(a), dz = Math.sin(a), on2 = (f) => [tree.x + dx2 * (0.099 + L * f) - dz * bend * f * f, tree.z + dz * (0.099 + L * f) + dx2 * bend * f * f], stop = 1;
      for (let j = 1; j <= 12; j++) {
        let f = j / 12, [x, z] = on2(f);
        if (campFloorLine175(x, z, CAMP_BIRCH_LANE206) < 1.34 || !campBirchIn202(x, z)) {
          stop = Math.max(0, f - 0.13);
          break;
        }
      }
      stop <= 0.19 || roots.push({ on: on2, stop, w, up: up2, seed: rand() * 6.28 });
    }
    return { tree, i, radius, rise, seed, roots };
  }));
}
function campBirchBump206(x, z) {
  let sum = 0;
  for (let { tree: t, radius, rise, seed } of campBirchSitesFor206()) {
    let dx2 = x - t.x, dz = z - t.z;
    if (Math.abs(dx2) > 1.12 || Math.abs(dz) > 1.12) continue;
    let a = Math.atan2(dz, dx2), r = Math.hypot(dx2, dz), rim = radius * (1 + 0.19 * Math.sin(a * 3 + seed) + 0.12 * Math.cos(a * 2 - seed));
    sum += rise * (1 - campBirchEase206(0.12, rim, r));
  }
  return Math.min(0.148, sum) * campBirchSoilMask206(x, z);
}
function campBirchContactTex206() {
  if (campBirchContact206) return campBirchContact206;
  let n = 128, pix = new Uint8Array(n * n * 4), plans = campBirchSitesFor206().map((p) => ({ ...p, k: p.roots.flatMap((r) => Array.from({ length: 5 }, (_, i) => [...r.on(i * r.stop / 5), ...r.on((i + 1) * r.stop / 5), r.w * (1 - i * 0.16)])) }));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let x = 16.5 + (i + 0.5) * 10.5 / n, z = -14 + (j + 0.5) * 12 / n, mask = campBirchSoilMask206(x, z);
    if (mask < 1e-3) continue;
    let contact = 0, bed = 0, flakes = 0;
    for (let { tree: t, seed, k, radius } of plans) {
      let dx2 = x - t.x, dz = z - t.z, d = Math.hypot(dx2, dz);
      if (d > 1.26) continue;
      let a = Math.atan2(dz, dx2), rim = radius * (1.2 + 0.12 * Math.sin(a * 4 + seed) + 0.16 * Math.sin(a * 3 - seed)), mottling = 0.68 + 0.18 * Math.sin(x * 31 + z * 33 + seed) + 0.14 * Math.cos(z * 42 - x * 19), brown = 1 - campBirchEase206(0.19, rim, d), ao2 = 0.84 * (1 - campBirchEase206(0.142, 0.33, d));
      for (let [ax2, az, bx2, bz, w] of k) {
        let u = bx2 - ax2, v = bz - az, f = Math.max(0, Math.min(1, ((x - ax2) * u + (z - az) * v) / Math.max(1e-5, u * u + v * v))), gap = Math.hypot(x - ax2 - f * u, z - az - f * v);
        ao2 = Math.max(ao2, (1 - campBirchEase206(w * 0.7, w + 0.102, gap)) * 0.49);
      }
      contact = Math.max(contact, ao2), bed = Math.max(bed, brown * (0.66 + 0.34 * mottling)), flakes = Math.max(flakes, brown * campBirchEase206(0.45, 0.94, mottling));
    }
    let at = (j * n + i) * 4;
    pix[at] = Math.round(255 * contact * mask), pix[at + 1] = Math.round(255 * bed * mask), pix[at + 2] = Math.round(255 * flakes * mask), pix[at + 3] = 255;
  }
  let tex = campBirchContact206 = new Nu(pix, n, n, vi, gn);
  return tex.name = "Birch roots · native soil blend", tex.magFilter = 1006, tex.minFilter = 1008, tex.generateMipmaps = !0, tex.needsUpdate = !0, tex;
}
function campBirchRoots206(b, trees) {
  let samples = [], tones = ["#776c56", "#85795f", "#958568", "#887b60", "#71664f"], active = new Set(trees.filter((t) => t.kind === "birch").map((t) => t.id));
  for (let { tree, i, seed, radius, roots } of campBirchSitesFor206()) {
    if (!active.has(tree.id)) continue;
    for (let r of roots) {
      let rings = [];
      for (let j = 0; j <= 7; j++) {
        let f = j / 7, t = f * r.stop, [x, z] = r.on(t), [X, Z] = r.on(t + 2e-3), norm = Math.max(1e-5, Math.hypot(X - x, Z - z)), dx2 = -(Z - z) / norm, dz = (X - x) / norm, w = r.w * (1 - 0.84 * f) + 6e-3 * (1 - f) * Math.sin(f * 13 + r.seed), h = r.up * (1 - f) ** 1.2 + 0.014 * (1 - f) * Math.sin(8.6 * f + r.seed) - 0.047 * f ** 3;
        rings.push([-1, -0.6, 0, 0.6, 1].map((v, k) => [x + dx2 * w * v, k === 0 || k === 4 ? -0.033 : h * (k === 2 ? 1 : 0.59) - 0.015 * f, z + dz * w * v]));
      }
      let vertexStart = b.ps.length / 3;
      for (let j = 1; j < rings.length; j++) for (let k = 0; k < 4; k++) {
        let A = rings[j - 1], B3 = rings[j];
        b.quad(A[k], A[k + 1], B3[k + 1], B3[k], tones[k], 0.96 - 0.037 * j);
      }
      samples.push({ id: tree.id, rings: rings.length, tip: rings.at(-1)[2], start: rings[0][2], vertexStart, vertexEnd: b.ps.length / 3 });
    }
    let rand = campBirchRand204(i * 6391 + 3827);
    for (let k = 0; k < 12; k++) {
      let a = rand() * 6.283, r = 0.29 + rand() * (radius * 0.92), x = tree.x + Math.cos(a) * r, z = tree.z + Math.sin(a) * r;
      if (campBirchSoilMask206(x, z) < 0.4) continue;
      let w = 0.021 + rand() * 0.034, h = 0.034 + rand() * 0.062, c = Math.cos(a + seed), s = Math.sin(a + seed), at = (u, v, y) => [x + c * u - s * v, y, z + s * u + c * v], L = at(-w, 0, 0.011), R = at(w * 0.84, -0.011, 0.014), A = at(0, -h * 0.63, 0.01), C = at(0, h, 0.01), M = at(5e-3, 7e-3, 0.026), color = ["#9e853e", "#a28a4d", "#a89562", "#806539", "#b59e59", "#827458"][k % 6];
      b.face(A, L, M, color, 0.94), b.face(L, C, M, color, 0.91), b.face(C, R, M, color, 1), b.face(R, A, M, color, 1.06);
    }
  }
  return samples;
}
function campBirchRootNormals206(geo, roots) {
  let n = geo.getAttribute("normal"), p = geo.getAttribute("position");
  for (let r of roots) {
    let normal = /* @__PURE__ */ new Map(), keys = [];
    for (let i = r.vertexStart; i < r.vertexEnd; i++) {
      let key = [p.getX(i), p.getY(i), p.getZ(i)].join(","), v = normal.get(key);
      v || normal.set(key, v = [0, 0, 0]), v[0] += n.getX(i), v[1] += n.getY(i), v[2] += n.getZ(i), keys.push(v);
    }
    for (let i = r.vertexStart; i < r.vertexEnd; i++) {
      let v = keys[i - r.vertexStart], l = Math.max(1e-6, Math.hypot(...v));
      n.setXYZ(i, v[0] / l, v[1] / l, v[2] / l);
    }
  }
}
function campBirchStand204(matrix, q, scale, p, Y, i) {
  let h = i * 137 % 19 / 18, j = i * 59 % 17 / 16;
  return q.setFromAxisAngle(Xt.DEFAULT_UP, p.rot), q.premultiply(new pe().setFromAxisAngle(new T(0.65, 0, 0.76), (h - 0.5) * 0.092)), scale.set(p.s * (0.88 + h * 0.23), p.s * (0.84 + j * 0.26), p.s * (0.88 + h * 0.23)), matrix.compose(Y, q, scale);
}
var Wo = { oak: { key: "q:N_Oak", h: 5.4, xz: 0.95, amp: 0.06, leafK: 1.9 }, spruce: { key: "q:N_Spruce", h: 5, xz: 0.62, amp: 0.05, leafK: 2.1 } }, Ld = /* @__PURE__ */ new Map();
function sA(a) {
  let t = Ld.get(a);
  if (t) return t;
  let e = Wo[a], i = Js(e.key);
  if (!i) return null;
  let n = [];
  if (i.scene.updateMatrixWorld(!0), i.scene.traverse((p) => p.isMesh ? n.push(p) : 0), !n.length) return null;
  let s = /* @__PURE__ */ new Map();
  for (let p of n) {
    let g = p.geometry.clone().applyMatrix4(p.matrixWorld);
    for (let x of Object.keys(g.attributes)) ["position", "normal", "uv"].includes(x) || g.deleteAttribute(x);
    g.getAttribute("uv") || g.setAttribute("uv", new re(new Float32Array(g.getAttribute("position").count * 2), 2)), g.getAttribute("normal") || g.computeVertexNormals();
    let m = p.material, f = s.get(m.name) ?? { sm: m, parts: [] };
    f.parts.push(g.index ? g.toNonIndexed() : g), s.set(m.name, f);
  }
  let o = [...s.values()], r = Pe(o.map((p) => p.parts.length > 1 ? Pe(p.parts) : p.parts[0]), !0);
  r.computeBoundingBox();
  let l = r.boundingBox, c = e.h / (l.max.y - l.min.y);
  r.translate(-(l.min.x + l.max.x) / 2, -l.min.y, -(l.min.z + l.max.z) / 2).scale(c * e.xz, c, c * e.xz);
  let h = r.getAttribute("position"), d = new Float32Array(h.count);
  for (let p = 0; p < h.count; p++) d[p] = Math.pow(Math.max(0, h.getY(p) / e.h), 2);
  r.setAttribute("aSway", new re(d, 1)), r.computeBoundingSphere();
  let u = o.map(({ sm: p }) => {
    let g = /leave|leaf|pine/i.test(p.name), m = /bark/i.test(p.name), f = { map: p.map, color: p.color };
    return g ? Object.assign(f, { alphaTest: 0.35, side: oi, color: p.color.clone().multiplyScalar(e.leafK) }) : m && (f.color = new lt("#ffffff")), fi(f, e.amp, `${a}-${p.name}`);
  }), A = { geo: r, mats: u };
  return Ld.set(a, A), A;
}
var Fd = /* @__PURE__ */ new Map();
function zd(a) {
  let t = Fd.get(a);
  if (t) return t;
  let e = sA(a);
  if (!e) return null;
  let i = Wo[a], n = e.geo, s = (S) => (e.mats[S.materialIndex ?? 0].alphaTest ?? 0) > 0, o = (S) => {
    let w = new ke();
    for (let C of Object.keys(n.attributes)) {
      let E = n.getAttribute(C), q = S.map((z) => E.array.slice(z.start * E.itemSize, (z.start + z.count) * E.itemSize)), R = new Float32Array(q.reduce((z, H) => z + H.length, 0)), F = 0;
      for (let z of q) R.set(z, F), F += z.length;
      w.setAttribute(C, new re(R, E.itemSize));
    }
    return w;
  }, r = n.groups.filter((S) => !s(S)), l = n.groups.filter((S) => s(S)), c = [...new Set(r.map((S) => S.materialIndex ?? 0))], h = o(l);
  h.computeBoundingBox();
  let d = h.boundingBox, u = d.getCenter(new T()), A = d.getSize(new T()), p = [];
  if (a === "oak") for (let [S, w, C, E] of [[0, 0.1, 0, 0.46], [-0.3, -0.1, 0.12, 0.36], [0.3, -0.06, -0.12, 0.38], [0.05, 0.3, 0.05, 0.32], [-0.08, -0.25, -0.25, 0.32], [0.18, -0.2, 0.26, 0.3]]) {
    let q = new qi(1, 1);
    q.scale(A.x * E, A.y * E * 0.9, A.z * E).translate(u.x + S * A.x, u.y + w * A.y, u.z + C * A.z), p.push(q);
  }
  else for (let S = 0; S < 4; S++) {
    let w = S / 4, C = A.y * 0.36, E = (A.x + A.z) * 0.25 * (1 - w * 0.72), q = new Oi(E, C, 8, 1).toNonIndexed();
    q.translate(u.x, d.min.y + C / 2 + w * A.y * 0.68, u.z), p.push(q);
  }
  for (let S of p) S.setAttribute("uv", new re(new Float32Array(S.getAttribute("position").count * 2), 2));
  let g = Pe(p), m = g.getAttribute("position"), f = new Float32Array(m.count);
  for (let S = 0; S < m.count; S++) f[S] = Math.pow(Math.max(0, m.getY(S) / i.h), 2);
  g.setAttribute("aSway", new re(f, 1));
  let x = [], M = [];
  for (let S of c) {
    let w = o(r.filter((C) => (C.materialIndex ?? 0) === S));
    for (let C of Object.keys(w.attributes)) g.getAttribute(C) || w.deleteAttribute(C);
    x.push(w), M.push(e.mats[S]);
  }
  for (let S of Object.keys(g.attributes)) x[0] && !x[0].getAttribute(S) && g.deleteAttribute(S);
  x.push(g), M.push(fi({ color: a === "oak" ? "#7fae48" : "#3f7a58", flatShading: !0 }, i.amp, `${a}-blob`));
  let b = Pe(x, !0);
  b.computeBoundingSphere();
  let V = { geo: b, mats: M };
  return Fd.set(a, V), V;
}
function w2(a) {
  let t = fi({ color: "#c98a2a", emissive: "#5a3a08" }, 0.05, "gold-bark"), e = fi({ color: "#ffd24a", emissive: "#a8700c", flatShading: !0 }, 0.05, "gold-leaf");
  return Array.from({ length: a }, (i, n) => n === a - 1 ? e : t);
}
var campScotsAtlas240 = null;
function campScotsMap240() {
  if (campScotsAtlas240) return campScotsAtlas240;
  let canvas = document.createElement("canvas");
  canvas.width = 256, canvas.height = atlasHeight;
  let g = canvas.getContext("2d"), rv = (n) => {
    let x = Math.sin(n * 39.181) * 43758.545;
    return x - Math.floor(x);
  };
  g.lineCap = "round", g.fillStyle = "#fff", g.fillRect(2, 2, 18, 18);
  let line = (x, y, u, v, width, color, bend = 0) => {
    g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo((x + u) * 0.5 + bend, (y + v) * 0.5, u, v), g.strokeStyle = color, g.lineWidth = width, g.stroke();
  }, pale = ["#c6d8c8", "#eef6e4", "#a7c6bd", "#dce8c2", "#c5d6a5", "#f5f5db"];
  line(30, 71, 238, 58, 3, "#697762");
  for (let k = 0; k < 15; k++) {
    let t = k / 14, x = 53 + t * 163, y = 69 - t * 9 + Math.sin(k * 1.8) * 4, size = 24 + 23 * Math.sin(Math.PI * t * 0.88), offset = 4 + 17 * rv(k + 65);
    for (let s of [-1, 1]) {
      let x22 = x + offset + size * 0.23, y22 = y + s * size * (0.6 + rv(k * 5 + s) * 0.44);
      line(x, y, x22, y22, 1.5, "#8d9b79", 3);
      for (let n = 0; n < 12; n++) {
        let key = k * 73 + 22 * s + n, rr2 = (n + rv(key + 2)) * 0.083, xx2 = x + (x22 - x) * rr2, yy = y + (y22 - y) * rr2, reach = (0.5 + rv(key) * 0.55) * (12 + 11 * Math.sin(rr2 * 2 + 1.1)), angle = s * (0.62 + rv(key + 14) * 1.2) + (rv(key + 9) - 0.5) * 0.62;
        for (let pair = 0; pair < 2; pair++) {
          let a = angle + (pair - 0.5) * 0.21;
          line(xx2, yy, xx2 + Math.cos(a) * reach, yy + Math.sin(a) * reach, 0.99 + rv(key + 38) * 1.45, pale[Math.floor(rv(key + 8 + pair) * 6)], -3 + rv(key + 5) * 5);
        }
      }
    }
  }
  let tex = new _o(canvas);
  tex.userData.barkReady = finishTimber(tex);
  return tex.colorSpace = "srgb", tex.anisotropy = 2, campScotsAtlas240 = tex;
}
function campScotsCrown240(emit) {
  let rnd = (n) => {
    let q = Math.sin(n * 27.149) * 9837.461;
    return q - Math.floor(q);
  }, c = (hex, k = 1) => {
    let a = new lt(hex);
    return [a.r * k, a.g * k, a.b * k];
  }, wood = [c("#82583f",timberLight), c("#996749",timberLight), c("#9e6b4b",timberLight), c("#8c6044",timberLight)], needle = [c("#49705a"), c("#668868"), c("#5c7f58"), c("#688d7b"), c("#84a67d")], solid = [0.04, 0.91];
  function v(p, col, wind, uv = solid) {
    return { p, col, wind, uv: [uv[0],needleV(uv[1])] };
  }
  let tri = (a, b, c3) => emit(a, b, c3), quad = (a, b, c3, d) => {
    tri(a, b, d), tri(b, c3, d);
  };
  function pipe(points, radii, sides, palette) {
    let rings = points.map((p, j) => {
      let dir = new T(...points[Math.min(points.length - 1, j + 1)]).sub(new T(...points[Math.max(0, j - 1)])).normalize(), cross = new T().crossVectors(dir, Math.abs(dir.y) > 0.93 ? new T(0, 0, 1) : new T(0, 1, 0)).normalize(), second = new T().crossVectors(cross, dir).normalize();
      return Array.from({ length: sides + 1 }, (_, i) => {
        let a = i * Math.PI * 2 / sides, k = radii[j] * (0.94 + 0.09 * rnd(i%sides + 1)), n = new T().copy(cross).multiplyScalar(Math.cos(a) * k).addScaledVector(second, Math.sin(a) * k);
        const stem = sides===8, wt = i/sides;
        const bark = barkUV(stem ? wt : wt*.38, j/(points.length-1));
        return {p:[p[0]+n.x,p[1]+n.y,p[2]+n.z], col:palette[(i%sides+Math.floor(j/2))%palette.length],wind:.12*Math.max(0,p[1]-1.7),uv:bark};
      });
    });
    for (let j = 1; j < rings.length; j++) for (let i = 0; i < sides; i++) {
      let k = i + 1, a = rings[j - 1], b = rings[j];
      quad(a[i], a[k], b[k], b[i]);
    }
  }
  function tips(p, a, yaw, length, breadth, rise, key) {
    let A = new T(Math.cos(a), rise, Math.sin(a)).normalize(), C = new T(-Math.sin(a), 0, Math.cos(a)), D = new T().crossVectors(C, A).normalize(), dark = needle[key % needle.length], lit = needle[(key + 1) % needle.length];
    for (let roll of [yaw, yaw + 1.64]) {
      let B3 = C.clone().multiplyScalar(Math.cos(roll)).addScaledVector(D, Math.sin(roll)), pt2 = (u, t, uu2, vv) => {
        let xyz = new T(...p).addScaledVector(A, length * u).addScaledVector(B3, breadth * t);
        return v(xyz.toArray(), u > 0.5 ? lit : dark, 0.38 + (xyz.y - 2) * 0.18, [uu2, vv]);
      };
      quad(pt2(0, -0.5, 0.116, 0), pt2(1, -0.5, 0.996, 0), pt2(1, 0.5, 0.996, 0.998), pt2(0, 0.5, 0.116, 0.998));
    }
  }
  pipe(
    [[0, 1.85, 0], [0.018, 2.47, -0.012], [0.06, 3.14, -0.014], [0.04, 3.77, 0.024], [0.12, 4.39, 0.043]],
    [0.158, 0.131, 0.091, 0.061, 0.014],
    8,
    wood
  );
  let spec = [
    [0.41, 2.09, 0.82, 0.52],
    [2.47, 2.31, 0.88, 0.61],
    [4.26, 2.5, 1.06, 0.53],
    [5.45, 2.83, 0.98, 0.63],
    [1.48, 2.89, 0.84, 0.67],
    [3.25, 3.11, 1.02, 0.55],
    [0.38, 3.42, 0.76, 0.78],
    [4.87, 3.52, 0.73, 0.8],
    [2.54, 3.66, 0.7, 0.73]
  ];
  for (let i = 0; i < spec.length; i++) {
    let [a, y, l, up2] = spec[i], dir = (rad, h, bend = 0) => [0.04 + Math.cos(a + bend) * rad, y + h, Math.sin(a + bend) * rad], root = dir(0.025, 0), mid = dir(l * 0.5, 0.095, -0.05), fork = dir(l * 0.79, up2 * 0.4), tail = dir(l, up2 * 0.65, 0.06);
    pipe([root, mid, fork, tail], [0.061, 0.047, 0.027, 0.011], 5, wood);
    for (let j = 0; j < 3; j++) {
      let f = j === 0 ? mid : j === 1 ? fork : tail, b = a + (j === 0 ? -0.64 : j === 1 ? 0.59 : 0.04) + (rnd(i * 7 + j) - 0.5) * 0.36, len = 0.4 + rnd(i * 11 + j + 8) * 0.28 + nudge(y), end = [f[0] + Math.cos(b) * len * 0.56, f[1] + 0.1 + rnd(i * 3 + j) * 0.11, f[2] + Math.sin(b) * len * 0.56];
      pipe([f, end], [0.022, 5e-3], 4, wood), tips([f[0] + Math.cos(b) * 0.1, f[1] + 0.035, f[2] + Math.sin(b) * 0.1], b, 0.21 * Math.sin(i * 2 + j), len, 0.64 + rnd(i * 8 + j) * 0.19, 0.17 + (j === 2 ? 0.17 : 0), i * 3 + j), j > 0 && tips(end, b + (j === 2 ? -0.52 : 0.65), 0.37, len * 0.65, 0.46, 0.29, i * 3 + j + 2);
    }
  }
  function nudge(y) {
    return y < 2.65 ? 0.1 : 0;
  }
  for (let i = 0; i < 4; i++) {
    let a = 1.67 + i * 2.399, rr2 = i === 3 ? 0.13 : 0.32;
    tips([0.06, 3.92 + i * 0.1, 0.02], a, 0.17, 0.47 - i * 0.062, 0.51 - i * 0.046, 0.42 + i * 0.16, 55 + i);
  }
}
function campWoodGeometry(stump = !1) {
  let positions = [], colors = [], wind = [], uv = [], palette = /* @__PURE__ */ new Map();
  function tint(hex, value = 1) {
    palette.has(hex) || palette.set(hex, new lt(hex));
    let c = palette.get(hex);
    return [c.r * value, c.g * value, c.b * value];
  }
  function face(a, b, c, shade, weight = 0) {
    for (let p of [a, b, c])
      positions.push(...p), colors.push(...shade), uv.push(0.04, needleV(0.91)), wind.push(weight * Math.max(0, p[1] - 0.55) / 3.6);
  }
  let trunkSides = 12, top = stump ? 0.29 : 1.88, rings = [];
  for (let [y, r] of [[0, 0.245], [0.12, 0.202], [top * 0.76, 0.166], [top, 0.162]])
    rings.push(Array.from({ length: trunkSides }, (_, i) => {
      let a = i * 2 * Math.PI / trunkSides, k = 1 + 0.08 * Math.cos(i * 4.1);
      return [Math.cos(a) * r * k, y, Math.sin(a) * r * k];
    }));
  for (let i = 0; i < trunkSides; i++) {
    let j = (i + 1) % trunkSides;
    for (let k = 1; k < rings.length; k++) {
      let lo2 = rings[k - 1], hi2 = rings[k], shade = tint(["#785341", "#835b40", "#976544", "#87593d"][i % 4], timberLight * (0.84 + k * 0.06));
      face(lo2[i], hi2[i], lo2[j], shade), face(hi2[i], hi2[j], lo2[j], shade);
      const slope=(stump ? campCutHeight/top : 1)/1.88;
      barkStrip(uv,i,trunkSides,lo2[i][1]*slope,hi2[i][1]*slope);
    }
  }
  if (stump) {
    for(let i=0; i<trunkSides; i++) {
      face(rings[3][i], [0,top,0], rings[3][(i+1)%trunkSides], tint("#f5cf99"));
      endGrain(uv,i,trunkSides);
    }
  } else
    campScotsCrown240((...vs2) => {
      for (let v of vs2)
        positions.push(...v.p), colors.push(...v.col), wind.push(v.wind), uv.push(...v.uv);
    });
  let g = new ke();
  return g.setAttribute("position", new ce(positions, 3)), g.setAttribute("color", new ce(colors, 3)), g.setAttribute("aSway", new ce(wind, 1)), g.computeVertexNormals(), g.setAttribute("uv", new ce(uv, 2)), g.computeBoundingSphere(), g;
}
function campWildflowerBanks() {
  let anchors = [[-2.55, 1.2], [-1.44, 3.4], [1.65, 2.65], [3.1, -2.55], [-2.6, -1.3], [-1.65, -5.74], [-5.42, -0.55], [-1.87, 7.2], [5.7, -2.25], [7.1, 1.76], [-8.7, 1.8], [2.63, -6.7]], geometry = meadowSpray(), mesh = new ze(geometry, new _s({ vertexColors: !0, side: oi }), anchors.length * 2), v = new T(), q = new pe(), scale = new T(), m = new vt(), count = 0;
  for (let i = 0; i < anchors.length; i++)
    for (let j = 0; j < 2; j++) {
      let [x, z] = anchors[i], a = i * 2.399 + j * 2.74, k = 0.45 + 0.2 * (1 + Math.cos(i + j * 2.7));
      mesh.setMatrixAt(count++, m.compose(v.set(x + j * 0.39 * Math.cos(a), CAMP_START_FLOOR_238.offsetAt(x + j * 0.39 * Math.cos(a), z + j * 0.39 * Math.sin(a)), z + j * 0.39 * Math.sin(a)), q.setFromAxisAngle(Xt.DEFAULT_UP, a), scale.setScalar(k)));
    }
  return mesh.name = "camp-wildflower-banks", mesh.count = count, mesh.receiveShadow = !0, mesh.computeBoundingSphere(), mesh;
}
function campLogGeometry(radius, length, palette) {
  let small = radius < 0.14, pos = [], colors = [], uv = [], sides = small ? 8 : 12, shade = new lt(), point = (y, r, i, offset = 0) => {
    let a = i * 2 * Math.PI / sides + 0.02 * Math.sin(i * 3.7), w = r * (1 + 0.042 * Math.sin(i * 2.6));
    return [Math.cos(a) * w + offset, y, Math.sin(a) * w - offset * 0.4];
  }, tri = (a, b, c, tint, k = 1) => {
    shade.set(tint).multiplyScalar(k);
    for (let p of [a, b, c])
      pos.push(...p), colors.push(shade.r, shade.g, shade.b), uv.push(.04,needleV(.91));
  }, y02 = -length / 2, y12 = length / 2;
  for (let i = 0; i < sides; i++) {
    let j = (i + 1) % sides, k02 = 0.95 + 0.07 * Math.sin(i * 1.9), side = (palette?.bark || ["#714630", "#8b5739", "#a16d49", "#825036"])[i % 4], a = point(y02, radius, i), b = point(y02, radius, j), c = point(y12, radius * 0.94, i), d = point(y12, radius * 0.94, j);
    tri(a, c, b, side, k02*timberLight), tri(c, d, b, side, k02*timberLight*1.035);
    barkStrip(uv,i,sides,0,Math.min(1,length / (Math.PI*2*radius)));
    if (radius >= .19 || palette?.billet) barkScars(a,b,c,d,i,tri);
    const cut = palette?.cut || "#f3ce95";
    tri(c,[0,y12,0],d,cut), endGrain(uv,i,sides);
    tri(a,b,[0,y02,0],cut), endGrain(uv,i,sides,true);
  }
  let g = new ke();
  return g.setAttribute("position", new ce(pos, 3)), g.setAttribute("uv", new ce(uv, 2)), g.setAttribute("color", new ce(colors, 3)), g.computeVertexNormals(), g.computeBoundingSphere(), g;
}
function campWoodMaterial() {
  return new _s({ vertexColors:true, map:campScotsMap240() });
}
var campPilotSight190 = { value: new Zt(0, 0, -100, 0) }, campPilotSightPoint190 = new T();
function campPilotSightStage190(stage, hero) {
  let g = stage.gameRef, field = CAMP_TERRAIN_187, u = campPilotSight190.value;
  if (!stage.terrainPilot187 || !field.inside(hero.x, hero.z) || stage.selectCam || stage.lookAt || g?.passenger39?.aboard || g?.campTrainCamera?.active || stage.quarrySightRadius > 0) {
    u.w = 0;
    return;
  }
  let dist = Math.min(
    hero.x - field.x0,
    field.x0 + field.nx * field.step - hero.x,
    hero.z - field.z0,
    field.z0 + field.nz * field.step - hero.z
  ), a = Math.min(1, Math.max(0, dist / 0.65)), p = campPilotSightPoint190;
  p.set(hero.x, field.heightAt(hero.x, hero.z) + 0.57, hero.z).applyMatrix4(stage.camera.matrixWorldInverse), u.set(p.x, p.y, p.z, a * a * (3 - 2 * a));
}
function campPilotFoliage190(mat, kind) {
  if (/bark|trunk|wood|stem/i.test(kind)) return mat;
  let leaves = /leaf|leave|blob|needle/i.test(kind), old = mat.onBeforeCompile.bind(mat), key = mat.customProgramCacheKey();
  return mat.onBeforeCompile = (shader, renderer) => {
    old(shader, renderer), shader.uniforms.uPilotSight190 = campPilotSight190, shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
varying vec3 vPilotView190;varying float vPilotCover190;`
    ).replace("#include <project_vertex>", `#include <project_vertex>
    vPilotView190=mvPosition.xyz;
    vPilotCover190=${leaves ? "1." : "smoothstep(1.26,1.82,position.y)*smoothstep(.28,.48,length(position.xz))"};
   `), shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `#include <common>
varying vec3 vPilotView190;varying float vPilotCover190;uniform vec4 uPilotSight190;`
    ).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
    float ahead=vPilotView190.z-uPilotSight190.z;
    if(uPilotSight190.w>0.01&&vPilotCover190>.015&&ahead>.15&&vPilotView190.z<-.15){
      vec2 atHero=vPilotView190.xy*(uPilotSight190.z/vPilotView190.z)-uPilotSight190.xy;
      float oval=length(atHero*vec2(.59,.64));
      float reveal=(1.-smoothstep(.77,1.09,oval))*smoothstep(.15,.34,ahead)*vPilotCover190*uPilotSight190.w;
      vec2 cell=floor(gl_FragCoord.xy);
      float ordered=fract(52.9829189*fract(dot(cell,vec2(.06711056,.00583715))));
      if(reveal>ordered)discard;
    }
   `);
  }, mat.customProgramCacheKey = () => key + "-pilot-forester190", mat.userData.pilotFoliage190 = !0, mat;
}
var campForesterInView = { value: new Zt(0, 0, -100, 0) }, campForesterPoint = new T(), campHuntSightPoint = { value: new Zt(0, 0, -100, 0) }, campHuntSightWorld = new T();
function campHuntSightSubject(stage) {
  let g = stage.gameRef, r = g?.rifleHunt;
  if (g?.bookLook37 && !stage.selectCam && !stage.lookAt && !g.rifleBlocked) return g.bookSubject37 || null;
  if (!r?.enabled || !r.level || g.peaceful || stage.selectCam || stage.lookAt || g.rifleBlocked) return null;
  let h = g.world.hero, focus = g.journeyWalk?.quarry || g.huntFocus, a = g.axe.rifleTarget;
  if (!a && focus && campGameQuarry[focus]) {
    let closest = 12;
    for (let wild of campWildTargets(g, focus)) {
      let d = Math.hypot(wild.x - h.x, wild.z - h.z);
      d < closest && (a = wild, closest = d);
    }
  }
  return a;
}
function campHuntSightFrame(stage, hero, dt) {
  let a = campHuntSightSubject(stage), k = stage.snapNext ? 1 : 1 - Math.exp(-Math.max(0, dt) * 5), x = 0, z = 0, extra = 0;
  if (a) {
    let dx2 = a.x - hero.x, dz = a.z - hero.z, dist = Math.hypot(dx2, dz), near = 1 - Math.min(1, Math.max(0, (dist - 7) / 5)), lead = stage.gameRef?.bookLook37 ? stage.portrait ? 0.74 : 0.6 : 0.43;
    x = dx2 * lead * near, z = dz * lead * near, extra = Math.min(0.36, Math.max(0, (dist - 1.8) * 0.075)) * (stage.portrait ? 1 : 0.42) * near;
    let g = stage.gameRef, kind = a.kind || g.journeyWalk?.quarry || g.huntFocus || "hare", moose = kind === "moose", bull = kind === "bull", large = moose || bull || kind === "deer" || kind === "boar" || kind === "wolf";
    campHuntSightWorld.set(a.x, moose ? 1.22 : bull ? 0.84 : large ? 0.68 : kind === "fox" ? 0.41 : 0.28, a.z), stage.quarrySightRadius = moose ? 2.21 : bull ? 1.85 : large ? 1.42 : kind === "fox" ? 0.97 : 0.78;
  } else
    stage.quarrySightRadius = 0;
  stage.quarryFrameX = (stage.quarryFrameX || 0) + (x - (stage.quarryFrameX || 0)) * k, stage.quarryFrameZ = (stage.quarryFrameZ || 0) + (z - (stage.quarryFrameZ || 0)) * k, stage.quarryFrameZoom = (stage.quarryFrameZoom || 0) + (extra - (stage.quarryFrameZoom || 0)) * k;
}
function campHuntSightMaterials(stage) {
  let names = /* @__PURE__ */ new Set(["oak_chop", "spruce_chop", "pines_chop", "birch_chop", "oak_gold", "spruce_gold", "oaks_beyond_gate", "oak_edge", "spruce_edge", "birch_grove", "pines_forest", "spruces_forest", "spruce-near-canopy194"]), seen = /* @__PURE__ */ new Set();
  stage.scene.traverse((mesh) => {
    if (!(!mesh.isMesh || !names.has(mesh.name)))
      for (let mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        if (seen.has(mat) || mat.userData.quarrySight34) continue;
        seen.add(mat), mat.userData.quarrySight34 = !0;
        let before = mat.onBeforeCompile.bind(mat), key = mat.customProgramCacheKey();
        mat.customProgramCacheKey = () => key + "-quarry-sight34", mat.onBeforeCompile = (shader, renderer) => {
          before(shader, renderer), shader.uniforms.uHuntHero = campForesterInView, shader.uniforms.uHuntAnimal = campHuntSightPoint, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vHuntSightView;`).replace("#include <project_vertex>", `#include <project_vertex>
vHuntSightView=mvPosition.xyz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
            varying vec3 vHuntSightView;uniform vec4 uHuntAnimal;uniform vec4 uHuntHero;
            float huntWindow(vec3 subject,vec2 radius){
              if(vHuntSightView.z<=subject.z+.06)return 0.;
              vec2 delta=vHuntSightView.xy*(subject.z/vHuntSightView.z)-subject.xy;
              float edge=length(delta/radius);
              return (1.-smoothstep(.91,1.43,edge))*smoothstep(.06,.28,vHuntSightView.z-subject.z);
            }`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
            if(uHuntAnimal.w>.01 && uHuntHero.w>.01){
              float aperture=max(huntWindow(uHuntAnimal.xyz,vec2(1.,.87)*uHuntAnimal.w),huntWindow(uHuntHero.xyz,vec2(1.18,1.15)));
              vec2 cell=mod(floor(gl_FragCoord.xy),4.);
              if(aperture>fract(dot(cell,vec2(.5625,.3125))+.03125))discard;
            }`);
        }, mat.needsUpdate = !0;
      }
  });
}
function campNeedleMaterial() {
  let mat = fi({ vertexColors: !0, map: campScotsMap240(), alphaTest: 0.32, side: oi }, 0.093, "pine"), wind = mat.onBeforeCompile.bind(mat);
  return mat.onBeforeCompile = (shader) => {
    wind(shader), shader.uniforms.uForester = campForesterInView, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vNeedleView;`).replace("#include <project_vertex>", `#include <project_vertex>
vNeedleView=mvPosition.xyz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vNeedleView;uniform vec4 uForester;`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
        if(uForester.w>.01 && vNeedleView.z>uForester.z+.08){
          vec2 atHero=vNeedleView.xy*(uForester.z/vNeedleView.z)-uForester.xy;
          float core=1.-smoothstep(.73,.81,length(atHero*vec2(1.08,.97)));
          float fade=core*smoothstep(.08,.14,vNeedleView.z-uForester.z)*uForester.w;
          vec2 cell=mod(floor(gl_FragCoord.xy),4.);
          float stipple=fract(dot(cell,vec2(.5625,.3125))+.03125);
          if(fade>stipple)discard;
        }`);
  }, mat.customProgramCacheKey = () => "camp-scots-pine240", mat;
}
var campCutHeight = 0.54, campCutSlope = 0.68;
function campTrunkSection(geometry) {
  let a = geometry.getAttribute("position"), index = geometry.index, hits = [], count = index ? index.count : a.count;
  for (let t = 0; t < count; t += 3)
    for (let e = 0; e < 3; e++) {
      let u = index ? index.getX(t + e) : t + e, v = index ? index.getX(t + (e + 1) % 3) : t + (e + 1) % 3, y = a.getY(u), end = a.getY(v);
      if (y > campCutHeight == end > campCutHeight) continue;
      let f = (campCutHeight - y) / (end - y);
      hits.push([a.getX(u) + (a.getX(v) - a.getX(u)) * f, a.getZ(u) + (a.getZ(v) - a.getZ(u)) * f]);
    }
  hits.sort((a3, b) => a3[0] - b[0] || a3[1] - b[1]);
  let side = (points) => {
    let chain = [];
    for (let q of points) {
      for (; chain.length >= 2; ) {
        let a3 = chain[chain.length - 2], b = chain[chain.length - 1];
        if ((b[0] - a3[0]) * (q[1] - a3[1]) - (b[1] - a3[1]) * (q[0] - a3[0]) > 1e-6) break;
        chain.pop();
      }
      chain.push(q);
    }
    return chain.pop(), chain;
  }, ring = side(hits).concat(side(hits.reverse()));
  if (ring.length < 3) return null;
  let mid = ring.reduce((p, v) => [p[0] + v[0] / ring.length, p[1] + v[1] / ring.length], [0, 0]);
  return { ring, mid, radius: Math.max(...ring.map((v) => Math.hypot(v[0] - mid[0], v[1] - mid[1]))) };
}
function campCutGeometry(source) {
  let geo = new ke();
  geo.index = source.index;
  for (let [key, value] of Object.entries(source.attributes)) geo.setAttribute(key, value);
  for (let g of source.groups) geo.addGroup(g.start, g.count, g.materialIndex);
  return geo.boundingBox = source.boundingBox, geo.boundingSphere = source.boundingSphere, geo;
}
function campCutMaterial(source) {
  let mat = source.clone(), before = source.onBeforeCompile.bind(source);
  return mat.customProgramCacheKey = () => source.customProgramCacheKey() + "-cut34", mat.onBeforeCompile = (shader, renderer) => {
    before(shader, renderer), shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute vec4 aWoodCut;varying vec4 vWoodCut;varying vec3 vStemPoint;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vWoodCut=aWoodCut;vStemPoint=position;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying vec4 vWoodCut;varying vec3 vStemPoint;`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
        if(vWoodCut.w>0.5){
          float distanceFromHinge=dot(vStemPoint.xz,vWoodCut.xy)-vWoodCut.z;
          if(vWoodCut.w>1.5?vStemPoint.y<${campCutHeight}:abs(vStemPoint.y-${campCutHeight})<distanceFromHinge*${campCutSlope})discard;
        }`);
  }, mat;
}
function campCutFaces(section, max) {
  const positions=[],normals=[],uv=[],center=section.mid;
  function push(point,sign) {
    const x=point[0]-center[0],z=point[1]-center[1];
    const d=Math.hypot(x,z)||1;
    positions.push(center[0]+x*1.006,sign,center[1]+z*1.006);
    normals.push(0,-sign,0);
    uv.push((64+x*56/d)/256,(64+z*56/d)/atlasHeight);
  }
  for (const sign of [-1,1]) for(let i=0; i<section.ring.length;i++) {
    const a=section.ring[i],b=section.ring[(i+1)%section.ring.length];
    push(center,sign);
    push(sign===1?a:b,sign);
    push(sign===1?b:a,sign);
  }
  const geo = new ke();
  geo.setAttribute("position",new ce(positions,3));
  geo.setAttribute("normal",new ce(normals,3));
  geo.setAttribute("uv",new ce(uv,2));
  geo.setAttribute("aWoodCut",new Ql(new Float32Array(max*4),4));
  const mat = new _s({ color:"#ffdb9d", side:oi, map:campScotsMap240() });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute vec4 aWoodCut;varying float vCutDistance;`).replace("#include <begin_vertex>", `#include <begin_vertex>
        float edge=dot(position.xz,aWoodCut.xy)-aWoodCut.z;
        vCutDistance=aWoodCut.w>1.5?position.y:edge;
        transformed.y=${campCutHeight}+(aWoodCut.w>1.5?0.0:position.y*edge*${campCutSlope});`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vCutDistance;`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
if(vCutDistance<0.)discard;`);
  };
  let mesh = new ze(geo, mat, max);
  return mesh.name = "Exposed sapwood", mesh.frustumCulled = !1, mesh.count = 0, mesh.visible = !1, mesh;
}
var CAMP_OAK_NEAR174 = Object.freeze({ cap: 3, enter: 10.8, exit: 13, refresh: 0.23 });
function campOakNearChoose174(candidates, previous, x, z, golden) {
  let q = CAMP_OAK_NEAR174, inside = q.enter * q.enter, outer = q.exit * q.exit, ranks = [];
  for (let t of candidates) {
    if (t.id === golden || t.state !== "grown" && t.state !== "falling") continue;
    let existing = previous.has(t.id), d = (x - t.x) ** 2 + (z - t.z) ** 2;
    d > (existing ? outer : inside) || t.state === "falling" && !existing || ranks.push({ id: t.id, score: t.state === "falling" ? -1 : d - (existing ? 14 : 0) });
  }
  return ranks.sort((a, b) => a.score - b.score || a.id.localeCompare(b.id)), new Set(ranks.slice(0, q.cap).map((t) => t.id));
}
function campOakNearMesh174(treeView, g, reduced) {
  if (!reduced || !treeView.oak) return;
  let detailed = sA("oak");
  if (!detailed) return;
  let mesh = new ze(detailed.geo, detailed.mats, CAMP_OAK_NEAR174.cap);
  mesh.name = "oak-near-leaves174", mesh.count = 0, mesh.visible = !1, mesh.castShadow = !1, mesh.receiveShadow = treeView.oak.receiveShadow, mesh.boundingSphere = treeView.oak.boundingSphere?.clone() ?? null, mesh.frustumCulled = !!mesh.boundingSphere, treeView.oakNear174 = mesh, treeView.oakCandidates174 = g.trees.filter((tree, i) => treeView.kind[i] === "oak"), treeView.oakSelected174 = /* @__PURE__ */ new Set(), treeView.oakActual174 = [], treeView.oakNext174 = -1;
}
function campOakNearTick174(view, gold) {
  if (!view.oakNear174) return;
  let g = view.game, h = g.world.hero;
  g.time < view.oakNext174 && Math.hypot(h.x - view.oakX174, h.z - view.oakZ174) < 1.65 && gold === view.oakGold174 || (view.oakX174 = h.x, view.oakZ174 = h.z, view.oakGold174 = gold, view.oakNext174 = g.time + CAMP_OAK_NEAR174.refresh, view.oakSelected174 = campOakNearChoose174(view.oakCandidates174, view.oakSelected174, h.x, h.z, gold));
}
var campHarvestSpruceCache214 = null;
function campHarvestSpruce214(legacy) {
  if (campHarvestSpruceCache214) return campHarvestSpruceCache214;
  let geo = legacy.geo, groups = geo.groups, source = campDecorConifer213(!1), uv0 = source.getAttribute("uv"), xyz0 = source.getAttribute("position"), start = 0;
  for (; start < uv0.count && uv0.getX(start) < 0.1; ) start++;
  let boughs = new ke(), trunk = [];
  for (let i = 0; i < groups.length - 1; i++) {
    let row = groups[i], part = new ke();
    for (let key of ["position", "normal", "uv", "aSway"]) {
      let a3 = geo.getAttribute(key), s = row.start * a3.itemSize, e = (row.start + row.count) * a3.itemSize;
      part.setAttribute(key, new ce(a3.array.slice(s, e), a3.itemSize));
    }
    let white = new Float32Array(row.count * 3);
    white.fill(1), part.setAttribute("color", new ce(white, 3)), trunk.push(part);
  }
  for (let key of ["position", "normal", "uv", "aSway", "color"]) {
    let a3 = source.getAttribute(key);
    boughs.setAttribute(key, new ce(a3.array.slice(start * a3.itemSize), a3.itemSize));
  }
  let n = boughs.getAttribute("position"), ref = sA("spruce").geo, canopy = ref.groups.filter((g) => (sA("spruce").mats[g.materialIndex].alphaTest ?? 0) > 0), bounds = new Ee(), v = new T(), a = ref.attributes.position;
  for (let g of canopy) for (let i = g.start; i < g.start + g.count; i++) bounds.expandByPoint(v.fromBufferAttribute(a, i));
  boughs.computeBoundingBox();
  let box = boughs.boundingBox.clone(), sz = box.getSize(new T()), native = bounds.getSize(new T());
  if (start >= xyz0.count || !sz.x || !sz.y || !sz.z || !native.x || !native.y || !native.z) return legacy;
  boughs.translate(-box.min.x, -box.min.y, -box.min.z), boughs.scale(native.x / sz.x, native.y / sz.y, native.z / sz.z), boughs.translate(bounds.min.x, bounds.min.y, bounds.min.z);
  let final = Pe([...trunk, boughs], !0);
  final.computeBoundingSphere();
  let mat = fi({ vertexColors: !0, map: campScotsMap240(), alphaTest: 0.32, side: oi }, 0.05, "spruce-harvest-far214");
  return campHarvestSpruceCache214 = { geo: final, mats: [...groups.slice(0, -1).map((g) => legacy.mats[g.materialIndex]), mat] };
}
function campSpruceMesh194(view, g, reduced) {
  if (!reduced || !view.spruce) return;
  let src = sA("spruce");
  if (!src) return;
  let triangles = (src.geo.index?.count ?? src.geo.attributes.position.count) / 3, cap = Math.min(3, Math.floor(5400 / triangles));
  if (cap < 1) return;
  let m = new ze(src.geo, src.mats, cap);
  m.name = "spruce-near-canopy194", m.count = 0, m.visible = !1, m.castShadow = !1, m.receiveShadow = !0, m.boundingSphere = view.spruce.boundingSphere?.clone() ?? null, m.frustumCulled = !!m.boundingSphere, view.spruceNear194 = m, view.spruceActual194 = [], view.spruceSelected194 = /* @__PURE__ */ new Set(), view.spruceCandidates194 = g.trees.filter((t) => (t.zone === "spruce" || t.id === "nr38-0-45") && Gt.treeKind(t) === "spruce"), view.spruceNext194 = -1, view.spruceMark194 = { x: 999, z: 999, gold: null, open: -1 };
}
function campSpruceTick194(view, gold) {
  if (!view.spruceNear194) return;
  let g = view.game, h = g.world.hero, last = view.spruceMark194, spruceOpen = g.isBuilt("gate_spruce"), sidingOpen = g.isBuilt("gate_oak");
  if (!spruceOpen && !sidingOpen) {
    view.spruceSelected194.clear();
    return;
  }
  let visible = (spruceOpen ? 1 : 0) | (sidingOpen ? 2 : 0);
  if (g.time < view.spruceNext194 && last.gold === gold && last.open === visible && Math.hypot(last.x - h.x, last.z - h.z) < 1.15) return;
  last.x = h.x, last.z = h.z, last.gold = gold, last.open = visible, view.spruceNext194 = g.time + 0.23;
  let ranked = [], prior = view.spruceSelected194, p = view.spruceCamera198?.position, cx2 = (p?.x ?? h.x) - h.x, cz = (p?.z ?? h.z) - h.z, len = Math.hypot(cx2, cz) || 1;
  for (let t of view.spruceCandidates194) {
    if (t.id === "nr38-0-45" ? !sidingOpen : !spruceOpen) continue;
    let active = prior.has(t.id);
    if (t.id === gold || t.state !== "grown" && !(active && t.state === "falling")) continue;
    let d = (t.x - h.x) ** 2 + (t.z - h.z) ** 2, reach = active ? 9.15 : 7.5;
    if (d > reach * reach && t.state !== "falling") continue;
    let depth = ((t.x - h.x) * cx2 + (t.z - h.z) * cz) / len, foreground = Math.min(21, Math.max(0, depth) * 5.4);
    ranked.push([t.id, t.state === "falling" ? -1e3 : d - (active ? 9 : 0) - foreground]);
  }
  ranked.sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)), view.spruceSelected194 = new Set(ranked.slice(0, view.spruceNear194.instanceMatrix.count).map((p3) => p3[0]));
}
function campSpruceUse194(view, t) {
  return !!(view.spruceNear194 && view.spruceSelected194.has(t.id) && (t.state === "grown" || t.state === "falling") && !t.golden);
}
var campForestDirty203 = /* @__PURE__ */ new WeakMap(), campForestSlots203 = /* @__PURE__ */ new WeakMap();
function campForestMark203(attr, offset, count) {
  let r = campForestDirty203.get(attr);
  r || (r = { lo: 1 / 0, hi: 0 }, campForestDirty203.set(attr, r)), offset < r.lo && (r.lo = offset), offset + count > r.hi && (r.hi = offset + count);
}
function campForestFlush203(attr) {
  if (!attr) return;
  let r = campForestDirty203.get(attr);
  if (!r || !Number.isFinite(r.lo)) return;
  let lo2 = r.lo, hi2 = r.hi;
  for (let q of attr.updateRanges)
    lo2 = Math.min(lo2, q.start), hi2 = Math.max(hi2, q.start + q.count);
  attr.clearUpdateRanges(), attr.addUpdateRange(lo2, hi2 - lo2), attr.needsUpdate = !0, r.lo = 1 / 0, r.hi = 0;
}
function campForestMat203(mesh, slot, pose, stable = !1) {
  let attr = mesh.instanceMatrix, to2 = attr.array, at = slot * 16, src = pose.elements, tokens = campForestSlots203.get(attr);
  if (tokens || (tokens = [], campForestSlots203.set(attr, tokens)), stable && tokens[slot] === pose) return;
  tokens[slot] = stable ? pose : null;
  let k = 0;
  for (; k < 16 && Object.is(to2[at + k], Math.fround(src[k])); k++) ;
  k !== 16 && (mesh.setMatrixAt(slot, pose), campForestMark203(attr, at, 16));
}
function campForestCut203(a, j, x, y, z, w) {
  let at = j * 4, d = a.array;
  Object.is(d[at], Math.fround(x)) && Object.is(d[at + 1], Math.fround(y)) && Object.is(d[at + 2], Math.fround(z)) && Object.is(d[at + 3], Math.fround(w)) || (a.setXYZW(j, x, y, z, w), campForestMark203(a, at, 4));
}
function campForestPose203(owner, tree, x, y, z, scale, yaw) {
  let memo = owner.steadyForest203 ??= /* @__PURE__ */ new WeakMap(), r = memo.get(tree);
  if (r && r.x === x && r.y === y && r.z === z && r.scale === scale && r.yaw === yaw) return r.pose;
  let pose = new vt().compose(new T(x, y, z), new pe().setFromAxisAngle(Xt.DEFAULT_UP, yaw), new T(scale, scale, scale));
  return memo.set(tree, { x, y, z, scale, yaw, pose }), pose;
}
var CampTimberCuts = class {
  constructor(trees) {
    this.sources = /* @__PURE__ */ new Map(), this.group = new rt(), this.group.name = "Tool marks", this.quiet = matchMedia("(prefers-reduced-motion: reduce)");
    for (let model of [trees.mesh, trees.birch, trees.oak, trees.oakNear174, trees.spruce, trees.spruceNear194, trees.gold.oak, trees.gold.spruce]) {
      if (!model) continue;
      let section = campTrunkSection(model.geometry);
      if (!section) continue;
      let n = model.instanceMatrix.count, geo = campCutGeometry(model.geometry), attr = new Ql(new Float32Array(n * 4), 4);
      geo.setAttribute("aWoodCut", attr), model.geometry = geo, model.material = Array.isArray(model.material) ? model.material.map(campCutMaterial) : campCutMaterial(model.material);
      let faces = campCutFaces(section, n);
      model.boundingSphere && (faces.boundingSphere = model.boundingSphere, faces.frustumCulled = model.frustumCulled), this.group.add(faces), this.sources.set(model, { attr, section, faces, capped: 0 });
    }
  }
  start() {
    for (let s of this.sources.values()) s.capped = 0;
  }
  apply(model, slot, tree, angle, matrix) {
    let s = this.sources.get(model);
    if (!s) return;
    let attr = s.attr, fall = tree.state === "falling";
    if (!(fall || tree.state === "grown" && tree.hp < tree.maxHp)) {
      attr.getW(slot) !== 0 && (attr.setW(slot, 0), campForestMark203(attr, slot * 4, 4));
      return;
    }
    let yaw = (Number.isFinite(tree.kerfYaw) ? tree.kerfYaw : angle) - angle, dx2 = Math.sin(yaw), dz = Math.cos(yaw);
    if (s.tree !== tree || s.hp !== tree.hp || s.yaw !== yaw) {
      let near = -1 / 0, far = 1 / 0;
      for (let [x, z] of s.section.ring) {
        let d = x * dx2 + z * dz;
        near = Math.max(near, d), far = Math.min(far, d);
      }
      s.hinge = near - (near - far) * Math.min(0.82, 0.055 + 0.77 * (1 - tree.hp / tree.maxHp)), s.tree = tree, s.hp = tree.hp, s.yaw = yaw;
    }
    let w = fall ? 2 : 1, hinge = s.hinge;
    (attr.getW(slot) !== w || Math.abs(attr.getZ(slot) - hinge) > 1e-5 || Math.abs(attr.getX(slot) - dx2) > 1e-4 || Math.abs(attr.getY(slot) - dz) > 1e-4) && (attr.setXYZW(slot, dx2, dz, hinge, w), campForestMark203(attr, slot * 4, 4));
    let j = s.capped++;
    campForestMat203(s.faces, j, matrix), campForestCut203(s.faces.geometry.attributes.aWoodCut, j, dx2, dz, hinge, w);
  }
  finish() {
    for (let s of this.sources.values())
      s.faces.visible = s.capped > 0, s.faces.count = s.capped, campForestFlush203(s.attr), campForestFlush203(s.faces.instanceMatrix), campForestFlush203(s.faces.geometry.attributes.aWoodCut);
  }
}, campFallProfiles188 = /* @__PURE__ */ new WeakMap(), campFallReach188 = { pine: 4.32, birch: 3, oak: 3.15, spruce: 2.92 };
function campSlopeFall188(tree, scale, radius = 0.18) {
  let floor = CAMP_TERRAIN_187.inside(tree.x, tree.z) ? CAMP_TERRAIN_187 : campSpruceIn201(tree.x, tree.z) ? CAMP_SPRUCE_FALL201 : campBirchIn202(tree.x, tree.z) ? CAMP_BIRCH_FALL202 : CAMP_START_FLOOR_238;
  if (!floor.inside(tree.x, tree.z) || floor === CAMP_START_FLOOR_238 && Math.abs(floor.offsetAt(tree.x, tree.z)) < 6e-3) return null;
  let dx2 = tree.fallX, dz = tree.fallZ, len = Math.hypot(dx2, dz);
  if (len < 0.1) return null;
  let old = campFallProfiles188.get(tree);
  if (old && old.dx === dx2 && old.dz === dz && old.scale === scale && old.radius === radius) return old;
  let ux2 = dx2 / len, uz = dz / len, hinge = campCutHeight * scale + floor.offsetAt(tree.x, tree.z), length = (campFallReach188[tree.kind] || 2.6) * scale, clearance = (angle2) => {
    let sn2 = Math.sin(angle2), cs2 = Math.cos(angle2), delta = 1 / 0, reach = length;
    for (let i = 1; i <= 9; i++) {
      let fraction = i / 9, at = length * fraction, r = radius * scale * (1 - 0.68 * fraction), run = at * sn2 + r * cs2, yy = hinge + at * cs2 - r * sn2, x = tree.x + ux2 * run, z = tree.z + uz * run, gap = yy - floor.offsetAt(x, z) - 0.026;
      gap < delta && (delta = gap, reach = run);
    }
    return { delta, reach };
  }, high = 1.74, low = 0;
  for (let i = 1; i <= 36; i++) {
    let a = 1.74 * i / 36;
    if (clearance(a).delta <= 0) {
      high = a;
      break;
    }
    low = a;
  }
  if (low < high) for (let i = 0; i < 12; i++) {
    let m = (low + high) * 0.5;
    clearance(m).delta > 0 ? low = m : high = m;
  }
  let angle = low, contact = clearance(angle), result = { angle, reach: contact.reach, gap: contact.delta, dx: dx2, dz, scale, radius };
  return campFallProfiles188.set(tree, result), result;
}
function campSlopeAngle188(profile, t, quiet) {
  let q = Math.max(0, Math.min(1, t));
  if (quiet) return q * profile.angle;
  if (q <= 0.84) return profile.angle * (q / 0.84) ** 2.14;
  let b = (q - 0.84) / 0.16;
  return profile.angle - 0.061 * Math.sin(Math.PI * b) * (1 - b);
}
function campSlopeRadius188(grove, tree) {
  return CAMP_TERRAIN_187.inside(tree.x, tree.z) && grove.cuts.sources.get(grove[grove.kind[tree.idx]] || grove.mesh)?.section.radius || 0.18;
}
var v2 = class {
  constructor(t, e = !1) {
    this.game = t;
    let i = t.trees.length;
    this.mesh = new ze(campWoodGeometry(), campNeedleMaterial(), i), this.mesh.castShadow = !0, this.mesh.receiveShadow = !0, this.mesh.name = "pines_chop", this.mesh.frustumCulled = !1;
    let n = campWoodGeometry(!0);
    this.stumps = new ze(n, campWoodMaterial(), i), this.stumps.castShadow = !0, this.stumps.receiveShadow = !0, this.stumps.name = "stumps", this.stumps.frustumCulled = !1;
    let s = t.trees.filter((l) => Gt.treeKind(l) === "birch").length, o = s ? e ? nA() : Cc() : null;
    o && (this.birch = new ze(o.geo, o.mats, s), this.birch.castShadow = !0, this.birch.receiveShadow = !0, this.birch.name = "birch_chop", this.birch.frustumCulled = !1);
    for (let l of ["oak", "spruce"]) {
      let c = t.trees.filter((p) => Gt.treeKind(p) === l).length;
      if (!c) continue;
      let d = zd(l), h = e ? l === "spruce" && d ? campHarvestSpruce214(d) : d : sA(l);
      if (!h || !d) continue;
      let u = new ze(h.geo, h.mats, c);
      u.castShadow = !e, u.receiveShadow = !0, u.name = l + "_chop", u.frustumCulled = !1, this[l] = u;
      let A = new ze(d.geo, w2(d.mats.length), 1);
      A.count = 0, A.castShadow = !0, A.name = l + "_gold", A.frustumCulled = !1, this.gold[l] = A;
    }
    let r = (l, c, h) => {
      if (!l) return;
      let d = t.trees.filter((u) => Gt.treeKind(u) === c).map((u) => new T(u.x, h / 2, u.z));
      d.length && (l.boundingSphere = new Ri().setFromPoints(d), l.boundingSphere.radius += h, l.frustumCulled = !0);
    };
    if (t.trees.length) {
      let all = t.trees.map((tree) => new T(tree.x, 1, tree.z));
      this.mesh.boundingSphere = new Ri().setFromPoints(all), this.mesh.boundingSphere.radius += 8, this.stumps.boundingSphere = this.mesh.boundingSphere.clone(), this.mesh.frustumCulled = this.stumps.frustumCulled = !0, r(this.gold.oak, "oak", Wo.oak.h), r(this.gold.spruce, "spruce", Wo.spruce.h);
    }
    r(this.birch, "birch", 6), r(this.oak, "oak", Wo.oak.h), r(this.spruce, "spruce", Wo.spruce.h), t.trees.forEach((l, c) => {
      let h = Gt.treeKind(l);
      this.kind[c] = this.birch && h === "birch" ? "birch" : h === "oak" && this.oak || h === "spruce" && this.spruce ? h : "pine", this.pop[c] = 0, this.stage[c] = 3, this.rot[c] = c * 1.3, this.size[c] = (1 + c * 7 % 5 * 0.04) * (l.zone === "concession40" ? campForestSize40(l) : 1);
    }), campOakNearMesh174(this, t, e), campSpruceMesh194(this, t, e), this.cuts = new CampTimberCuts(this), this.hingePoint = new T();
    this.shapes = {
      pine:trunkEnvelope(this.mesh),
      birch:trunkEnvelope(this.birch),
      oak:trunkEnvelope(this.oak,this.oakNear174),
      spruce:trunkEnvelope(this.spruce,this.spruceNear194)
    };
    // Match the scale and eccentricity of each species' cut section.
    // Instances used solely by the shadow pass follow the visible prefix.
    // In particular a tree behind the player cannot be picked by raycast.
    this.shadowTrees=[];
    this.mixed=[this.mesh,this.birch,this.oak,this.spruce,this.stumps].filter(Boolean);
    for(const model of this.mixed) {
      model.onBeforeShadow=()=>{model.count=model.sunCount;};
      model.onAfterShadow=()=>{model.count=model.cameraCount;};
    }
    const small=trunkEnvelope(this.stumps);
    this.stumpsByKind={};
    for(const kind of Object.keys(this.shapes)) {
      const model=this[kind]||this.mesh;
      const cut=this.cuts.sources.get(model)?.section;
      const width=Math.max(.67,Math.min(2.55,(cut?.radius||.18)/.165));
      const offset=cut?Math.hypot(...cut.mid):0;
      const stump=this.stumpsByKind[kind]={low:small.low,high:small.high*campCutHeight/.29,radius:small.radius*width+offset};
      const shape=this.shapes[kind];
      shape.bands.push(stump);
      shape.radius=Math.max(shape.radius,stump.radius);
      shape.low=Math.min(shape.low,stump.low);
      shape.high=Math.max(shape.high,stump.high);
    }
  }
  mesh;
  birch = null;
  kind = [];
  oak = null;
  spruce = null;
  gold = { oak: null, spruce: null };
  goldPos = null;
  stumps;
  m = new vt();
  q = new pe();
  q2 = new pe();
  v = new T();
  s = new T();
  axis = new T();
  pop = [];
  stage = [];
  rot = [];
  size = [];
  bump(t) {
    this.pop[t.idx] = 1;
  }
  treeFrustum = new Zo();
  treeProjection = new vt();
  update(t, camera, shadows) {
    if (camera) this.treeFrustum.setFromProjectionMatrix(this.treeProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const view=camera && trunkPlanes(this.treeFrustum,!!shadows);
    const light=shadows && (shadows===true?true:trunkPlanes(shadows,false));
    if(view) for(const p in this.shapes) {
      trunkSupport(this.shapes[p],view,light);
      trunkSupport(this.stumpsByKind[p],view,light);
    }
    let e = nt.trees;
    this.cuts.start();
    let i = 0, n = 0, s = 0, o = { oak: 0, spruce: 0 }, r = { oak: 0, spruce: 0 }, l = Ce.goldenId(this.game);
    this.goldPos = null, campOakNearTick174(this, l), campSpruceTick194(this, l);
    let nearCount = 0, spruceCount194 = 0;
    this.spruceNear194 && (this.spruceActual194.length = 0), this.oakActual174 && (this.oakActual174.length = 0);
    const trainLens=this.game.seaView?.freightCamera ? this.game.seaView : null;
    const list=this.game.trees, queue=this.shadowTrees;
    const split=list.length;
    let inShade=0;
    for(let index=0;index<=split+inShade;index++) {
      if(index===split) {
        this.mesh.cameraCount=n;this.stumps.cameraCount=i;
        if(this.birch) this.birch.cameraCount=s;
        if(this.oak) this.oak.cameraCount=o.oak;
        if(this.spruce) this.spruce.cameraCount=o.spruce;
        continue;
      }
      const shade=index>split;
      const c=shade?queue[index-split-1]:list[index];
      if(trainLens && trainLens.occludesCab(c)) continue;
      if ((c.zone === "north38" || c.zone === "ridge38" || c.zone === "concession40") && (c.x - this.game.world.hero.x) ** 2 + (c.z - this.game.world.hero.z) ** 2 >= 529) continue;
      let h = c.idx, d = e[this.kind[h]] ?? nt.trees.pine;
      if(!shade) this.pop[h] = Math.max(0, this.pop[h] - t * 3);
      let ground187 = campTerrainOffset187(this.game, c.x, c.z);
      const p=this.kind[h], stump=c.state==="stump";
      if(view && !shade && c.id!==l && c.state!=="falling" && !(c.hitT>0)) {
        const scale=this.size[h]*(this.pop[h]>0||this.stage[h]!==3?1.25:1);
        const shape=stump?this.stumpsByKind[p]:this.shapes[p];
        // A sapling rises out of the stump while the latter stays put.
        let pass=trunkPass(shape,c.x,ground187,c.z,scale,view,light);
        if(pass<2 && c.state==="growing") pass=Math.max(pass,trunkPass(shape,c.x,ground187+.2,c.z,scale,view,light));
        if(pass<2) {
          if(pass && (c.state!=="grown" || (this[p]||this.mesh).castShadow)) queue[inShade++]=c;
          continue;
        }
      }
      let model=this[p]||this.mesh,slot;
      if (!stump) {
        let calm203 = c.state === "grown" && this.stage[h] === 3 && this.pop[h] === 0 && (!(c.hitT > 0) || this.cuts.quiet.matches), pose203 = calm203 ? campForestPose203(this, c, c.x, ground187, c.z, this.size[h], this.rot[h]) : null;
        if (!pose203) {
          let u = 1 + Math.sin(this.pop[h] * Math.PI) * 0.25, A = this.size[h];
          if (this.q.setFromAxisAngle(Xt.DEFAULT_UP, this.rot[h]), c.state === "grown") {
            if (this.stage[h] !== 3 && (this.stage[h] = 3, this.pop[h] = 1), c.hitT > 0 && !this.cuts.quiet.matches) {
              let g = c.hitT / 0.18, m = this.game.world.hero, f = c.impactDX ?? c.x - m.x, x = c.impactDZ ?? c.z - m.z, M = Math.hypot(f, x) || 1;
              this.axis.set(x / M, 0, -f / M), this.q2.setFromAxisAngle(this.axis, Math.sin((1 - g) * Math.PI * 2.3) * 0.147 * g * g), this.q.premultiply(this.q2);
            }
            A *= u;
          } else if (c.state === "falling") {
            let g = Math.min(1, c.t / d.fallSec), profile = campSlopeFall188(c, A, campSlopeRadius188(this, c)), angle = profile ? campSlopeAngle188(profile, g, this.cuts.quiet.matches) : this.cuts.quiet.matches ? g * 1.47 : g < 0.86 ? 1.48 * Math.pow(g / 0.86, 2.15) : 1.48 - 0.095 * Math.sin((g - 0.86) / 0.14 * Math.PI);
            this.axis.set(c.fallZ, 0, -c.fallX), this.q2.setFromAxisAngle(this.axis, angle), this.q.premultiply(this.q2);
          } else {
            let g = Math.min(1, c.t / d.regrow);
            this.stage[h] = 3, A *= 0.1 + 0.9 * g * g * (3 - 2 * g);
          }
          if (this.v.set(c.x, ground187 + (c.state === "growing" ? 0.2 : 0), c.z), c.state === "falling") {
            let height = campCutHeight * A;
            this.hingePoint.set(0, height, 0).applyQuaternion(this.q), this.v.sub(this.hingePoint), this.v.y += height;
          }
          this.s.setScalar(A), pose203 = this.m.compose(this.v, this.q, this.s);
        }
        const standing=c.state==="grown"||c.state==="falling";
        if((p==="oak"||p==="spruce") && l===c.id && standing) {
          model=this.gold[p];slot=r[p]++;
          this.goldPos=this.v.setFromMatrixPosition(pose203).clone();
        } else if(p==="oak" && this.oakNear174 && this.oakSelected174.has(c.id) && standing) {
          model=this.oakNear174;slot=nearCount++;this.oakActual174.push(c.id);
        } else if(p==="spruce" && campSpruceUse194(this,c)) {
          model=this.spruceNear194;slot=spruceCount194++;this.spruceActual194.push(c.id);
        } else if(p==="oak" || p==="spruce") slot=o[p]++;
        else if(p==="birch") slot=s++;
        else slot=n++;
        campForestMat203(model,slot,pose203,calm203);
        if(!shade) this.cuts.apply(model,slot,c,this.rot[h],pose203);
      }
      if (c.state !== "grown") {
        let size = this.size[h], section = this.cuts.sources.get(model)?.section, yaw = this.rot[h], width = Math.max(0.67, Math.min(2.55, (section?.radius || 0.18) / 0.165)), cx2 = (section?.mid[0] || 0) * size, cz = (section?.mid[1] || 0) * size;
        this.v.set(c.x + cx2 * Math.cos(yaw) + cz * Math.sin(yaw), ground187, c.z - cx2 * Math.sin(yaw) + cz * Math.cos(yaw)), this.s.set(width * size, campCutHeight / 0.29 * size, width * size), campForestMat203(this.stumps, i++, this.m.compose(this.v, this.q.setFromAxisAngle(Xt.DEFAULT_UP, yaw), this.s)), c.state !== "falling" && delete c.kerfYaw;
      }
    }
    queue.length=inShade;
    this.mesh.count = n, this.birch && (this.birch.count = s);
    for (let key of ["oak", "spruce"]) {
      let main = this[key], gold = this.gold[key];
      main && (main.count = o[key]), gold && (gold.count = r[key], gold.visible = r[key] > 0);
    }
    this.oakNear174 && (this.oakNear174.count = nearCount, this.oakNear174.visible = nearCount > 0), this.spruceNear194 && (this.spruceNear194.count = spruceCount194, this.spruceNear194.visible = spruceCount194 > 0), this.stumps.count = i;
    for(const model of this.mixed) {
      model.sunCount=model.count;
      model.count=model.cameraCount;
    }
    for (let model of [this.mesh, this.birch, this.oak, this.spruce, this.gold.oak, this.gold.spruce, this.oakNear174, this.spruceNear194, this.stumps])
      model && campForestFlush203(model.instanceMatrix);
    this.cuts.finish();
  }
}, T2 = { x0: 16, x1: 27, z0: -15, z1: -2 }, Eo = { x0: 13.4, x1: 16.8, z0: -9.8, z1: -6.2 }, C2 = [[15.3, -9.4], [15.6, -8.4], [15.2, -7.4], [15.5, -6.5]];
function Jl(a) {
  return a.trees.some((t) => Gt.treeKind(t) === "birch") || [...a.builds.keys()].some((t) => Gt.buildModel(t) === "path_birch");
}
function k2(a) {
  let t = [];
  if (a) {
    for (let e = 15; e <= 29; e += 2.4) for (let i = -16.5; i <= 2.2; i += 2.4) t.push({ x: e, z: i, r: 1.9 });
    for (let e = 12.6; e <= 16; e += 1.4) t.push({ x: e, z: -8, r: 2.2 });
  }
  for (let e = -7; e <= 7; e += 3.5) t.push({ x: e, z: -21, r: 4.2 });
  return t;
}
var bs = (a) => new lt(a);
function aA() {
  let a = [], t = (i, n, s, o) => {
    i = i.index ? i.toNonIndexed() : i;
    let r = i.getAttribute("position"), l = i.getAttribute("normal"), c = new Float32Array(r.count * 3), h = new Float32Array(r.count), d = new lt();
    for (let u = 0; u < r.count; u++) d.copy(n).lerp(s, Math.max(0, l.getY(u)) * 0.7 + Math.max(0, l.getX(u)) * 0.2), c.set([d.r, d.g, d.b], u * 3), h[u] = o * Math.max(0, r.getY(u) / 6);
    return i.setAttribute("color", new re(c, 3)), i.setAttribute("aSway", new re(h, 1)), i.deleteAttribute("uv"), i;
  };
  a.push(t(new Ve(0.45, 0.75, 3.2, 8).translate(0, 1.6, 0), bs("#4a3222"), bs("#6b4a30"), 0));
  for (let [i, n, s] of [[0.9, 0.2, 0.8], [-0.8, -0.3, -0.7], [0.1, 0.8, 0.3]]) a.push(t(new Ve(0.16, 0.26, 1.8, 6).rotateZ(s).translate(i, 3.4, n), bs("#4a3222"), bs("#6b4a30"), 0.3));
  let e = [[0, 4.9, 0, 2.2], [1.6, 4.3, 0.4, 1.6], [-1.6, 4.4, -0.3, 1.7], [0.4, 4.6, 1.5, 1.5], [-0.3, 4.5, -1.5, 1.5], [0.2, 6, 0.1, 1.5]];
  for (let [i, n, s, o] of e) a.push(t(new qi(o, 1).translate(i, n, s), bs("#2f5a24"), bs("#6e9a3a"), 1));
  return Pe(a, !1);
}
function campGroveLedges199(batch, kind, points, clear) {
  let seed = campFloorSeed175("strata / " + kind + " / 199"), hues = {
    birch: ["#9c9075", "#aa9d7f", "#b6aa88", "#8d816c", "#899374", "#a2a586"],
    oak: ["#807359", "#8c7f64", "#9b896c", "#70634f", "#77805c", "#898258"],
    spruce: ["#606b61", "#6b786e", "#788478", "#4f5b52", "#64745b", "#6b7e5f"]
  }[kind], placed = [];
  function chip(x, z, rx2, rz, height, yaw) {
    let ca2 = Math.cos(yaw), sa = Math.sin(yaw), steps = [], warp = Array.from({ length: 8 }, () => 0.8 + seed() * 0.26);
    for (let [scale, h, shift] of [[1.02, -0.04, 0], [1, 0.03, 0.04], [0.78, height * 0.62, 0.11], [0.49, height, 0.17]]) {
      let row = [];
      for (let i = 0; i < 8; i++) {
        let a = i * 6.283185 / 8 + (i % 2 ? 0.035 : -0.039), u = (Math.cos(a) * scale * warp[i] + shift) * rx2, v = Math.sin(a) * scale * warp[i] * rz;
        row.push([x + ca2 * u - sa * v, h + (i % 3 - 1) * height * 0.1, z + sa * u + ca2 * v]);
      }
      steps.push(row);
    }
    for (let r = 1; r < steps.length; r++) for (let i = 0; i < 8; i++) {
      let j = (i + 1) % 8, lichen = kind === "spruce" ? i >= 2 && i <= 5 : i === 3 || i === 4, c = r === 1 ? hues[3] : lichen && r > 1 ? hues[4] : hues[r - 1];
      batch.quad(steps[r - 1][i], steps[r][i], steps[r][j], steps[r - 1][j], c, 0.95 + seed() * 0.08);
    }
    let top = steps[3], mid = [x + ca2 * rx2 * 0.15, height * 1.04, z + sa * rx2 * 0.15];
    for (let i = 0; i < 8; i++) batch.face(mid, top[(i + 1) % 8], top[i], hues[i >= 3 && i <= 5 && kind !== "birch" ? 5 : 2], 0.97 + seed() * 0.07);
  }
  for (let [x, z, scale] of points) {
    let y = seed() * 6.283, ok = !1;
    for (let k = 0; k < 5 && !ok; k++) {
      let angle = y + k * 1.71, r = k * 0.14, a = x + Math.cos(angle) * r, b = z + Math.sin(angle) * r, width = scale * (0.68 + seed() * 0.19);
      if (!clear(a, b, width * 1.19) || placed.some((p) => Math.hypot(p.x - a, p.z - b) < p.clear + width + 0.24)) continue;
      let height = width * (0.31 + seed() * 0.13);
      chip(a, b, width, width * 0.61, height, angle), placed.push({ x: a, z: b, clear: width * 1.19, height });
      let xx2 = a + Math.cos(angle + 2.46) * width * 1.02, zz = b + Math.sin(angle + 2.46) * width * 1.02;
      clear(xx2, zz, width * 0.46) && chip(xx2, zz, width * 0.39, width * 0.27, height * 0.56, angle + 0.51), ok = !0;
    }
  }
  return placed;
}
function campBirchVergeLitter208(b, g, obstacles, road) {
  let rng = campFloorSeed175("birch trail leaf-scatter 208"), leaves = ["#aa8655", "#c0a16a", "#9d7b47", "#756543", "#a79555", "#b5a468"], grain = ["#a29677", "#9f9077", "#837963", "#c2aa7d"], marks = [];
  for (let [x02, z02, r] of [
    [16.95, -8.89, 0.31],
    [17.45, -7.04, 0.37],
    [18.23, -9, 0.49],
    [18.98, -7.27, 0.43],
    [19.92, -8.8, 0.45],
    [20.46, -7.07, 0.35],
    [21.44, -9.02, 0.53],
    [22.19, -7.08, 0.39],
    [22.6, -8.85, 0.38],
    [23.23, -7.16, 0.33],
    [23.65, -8.4, 0.37]
  ])
    for (let i = 0; i < 12; i++) {
      let a = rng() * 6.283, t = r * Math.sqrt(rng()), x = x02 + Math.cos(a) * t, z = z02 + Math.sin(a) * t * 0.66, d = campFloorLine175(x, z, road);
      if (d < 0.61 || d > 1.4 || !g.world.inAreas(x, z, 0.09) || obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < o.r + 0.12)) continue;
      let p = rng() * 6.283, c = Math.cos(p), s = Math.sin(p), len = 0.028 + rng() * 0.032, wide = len * (0.47 + rng() * 0.31), at = (u, v, y) => [x + c * u - s * v, y, z + s * u + c * v];
      if (i % 5) {
        let ridge = at(-9e-3, 3e-3, 0.02 + rng() * 7e-3), stem = at(0, -len, 9e-3), end = at(0.01, len, 0.014), left = at(-wide, -len * 0.12, 0.012), right = at(wide, 0.01, 0.012), col = leaves[Math.floor(rng() * leaves.length)];
        b.face(stem, left, ridge, col, 0.89), b.face(left, end, ridge, col, 1), b.face(end, right, ridge, col, 1.08), b.face(right, stem, ridge, col, 0.97), marks.push([x, z, "leaf"]);
      } else {
        let m = at(0, 0, 0.022), A = at(-wide, -len * 0.5, 0.01), B3 = at(0, len * 0.68, 0.012), C = at(wide, len * 0.1, 0.011), col = grain[Math.floor(rng() * grain.length)];
        b.face(A, B3, m, col, 0.97), b.face(B3, C, m, col, 1.07), b.face(C, A, m, col, 0.92), marks.push([x, z, "grit"]);
      }
    }
  return marks;
}
function campBirchGroveDraw191(view, open) {
  let g = view.game, h = g.world.hero, near = h.x > 10 && h.x < 37 && h.z > -25 && h.z < 7;
  if (!open || !near) {
    view.birchUnderstory191 && (view.birchUnderstory191.visible = !1);
    return;
  }
  if (view.birchUnderstory191) {
    view.birchUnderstory191.visible = !0;
    return;
  }
  let rng = campFloorSeed175("warm birch meadow / 191"), b = new CampTimberBatch(), weights = [], marks = [], grass = ["#818b45", "#9da963", "#72874e", "#a0aa65", "#6a874b", "#bdad63"], petals = ["#f3edcb", "#e7edc9", "#c2b3d2", "#adbaca"], nearObs = g.world.obstacles.filter((o) => o.x >= 15 && o.x <= 28 && o.z >= -16 && o.z <= -1), nativeRoad = [[9.3, -5.8], [14, -8], [23.25, -8]], ok = (x, z, r) => x < 17.16 + r || x > 26.79 - r || z < -14.68 + r || z > -2.52 - r || !g.world.inAreas(x, z, r) || campFloorLine175(x, z, nativeRoad) < 1.26 + r ? !1 : !nearObs.some((o) => Math.hypot(x - o.x, z - o.z) < o.r + 0.18 + r), face = (a, c, d, col, w) => {
    b.face(a, c, d, col), weights.push(...w);
  };
  function blade(x, z, h3, a, w, col) {
    let dx2 = Math.cos(a), dz = Math.sin(a), X = dz * w * 0.78, Z = -dx2 * w * 0.78, at = (t, width, sign) => [x + dx2 * h3 * t * t * 0.48 + X * sign * width, 0.021 + h3 * t, z + dz * h3 * t * t * 0.48 + Z * sign * width], a02 = at(0, 0.62, -1), b02 = at(0, 0.62, 1), a12 = at(0.49, 0.65, -1), b12 = at(0.49, 0.65, 1), a22 = at(0.78, 0.3, -1), b22 = at(0.78, 0.3, 1);
    face(a02, b02, b12, col, [0, 0, 0.17]), face(a02, b12, a12, col, [0, 0.17, 0.17]), face(a12, b12, b22, col, [0.17, 0.17, 0.45]), face(a12, b22, a22, col, [0.17, 0.45, 0.45]), face(a22, b22, at(1.02, 0, 0), col, [0.45, 0.45, 0.85]);
  }
  function flower(x, z, h3, a, col) {
    let u = Math.cos(a), v = Math.sin(a), dx2 = u * h3 * 0.27, dz = v * h3 * 0.27, y = 0.025 + h3, X = x + dx2, Z = z + dz, core = [X, y + 0.024, Z], r = 0.04 + rng() * 0.034;
    face([x - 8e-3, 0.018, z], [x + 8e-3, 0.018, z], [X, y, Z], "#64884a", [0, 0, 0.66]), face([x, 0.018, z + 9e-3], [x, 0.018, z - 9e-3], [X, y, Z], "#7d9450", [0, 0, 0.66]);
    for (let i = 0; i < 5; i++) {
      let t = a + i * 1.256637, pt2 = (r3, q, Y) => [X + Math.cos(t + q) * r3, Y, Z + Math.sin(t + q) * r3];
      face(core, pt2(0.57 * r, -0.43, y + 0.013), pt2(r, 0, y + 0.052), col, [0.72, 0.76, 0.85]), face(core, pt2(r, 0, y + 0.052), pt2(0.56 * r, 0.48, y + 9e-3), col, [0.72, 0.85, 0.76]);
    }
    for (let i = 0; i < 5; i++) {
      let t = a + i * 1.256637, u3 = t + 1.256637, r12 = 0.017;
      face(
        [X, y + 0.033, Z],
        [X + Math.cos(t) * r12, y + 0.026, Z + Math.sin(t) * r12],
        [X + Math.cos(u3) * r12, y + 0.026, Z + Math.sin(u3) * r12],
        "#d2a451",
        [0.73, 0.73, 0.73]
      );
    }
  }
  let islands = [
    [18.07, -10.56, 0.87],
    [18.25, -5.44, 0.78],
    [20.2, -12.75, 0.92],
    [20.5, -10.14, 0.78],
    [20.28, -5.74, 0.92],
    [22.28, -12.47, 0.95],
    [22.35, -9.98, 0.87],
    [22.65, -4.84, 0.79],
    [24.16, -11.07, 0.97],
    [25.31, -9.46, 0.82],
    [25.37, -6.18, 0.92],
    [23.74, -6.1, 0.77],
    [25.26, -3.93, 0.6],
    [24.74, -13.43, 0.86],
    [19.2, -3.7, 0.64]
  ];
  for (let k = 0; k < islands.length; k++) {
    let [x, z, r] = islands[k], spin = rng() * 6.283;
    for (let i = 0; i < 25; i++) {
      let a = rng() * 6.283, di2 = Math.sqrt(rng()) * r, X = x + Math.cos(a) * di2, Z = z + Math.sin(a) * di2;
      if (!ok(X, Z, 0.19)) continue;
      let tall = 0.13 + rng() * 0.29, dir = spin + (rng() - 0.5) * 2.9;
      blade(X, Z, tall, dir, 0.017 + rng() * 0.027, grass[(i + k) % grass.length]), marks.push([X, Z, "grass"]), (i % 4 === 0 || k % 4 === 1 && i % 3 === 0) && ok(X + 0.105, Z - 0.041, 0.23) && (flower(X + 0.105, Z - 0.041, 0.19 + rng() * 0.21, dir, petals[k % 4]), marks.push([X + 0.105, Z - 0.041, "flower"]));
    }
  }
  let rockMask = campFloorMask175(g), roots204 = campBirchRoots206(b, g.trees), verge208 = campBirchVergeLitter208(b, g, nearObs, nativeRoad), ledges = campGroveLedges199(b, "birch", [[17.95, -11.84, 0.46], [20.7, -12.85, 0.53], [23.2, -12.75, 0.44], [24.72, -10.34, 0.46], [24.3, -4.34, 0.44], [22.04, -4.03, 0.5], [18.42, -4.35, 0.45], [25.4, -5.18, 0.35]], (x, z, r) => ok(x, z, r) && rockMask(x, z, r));
  for (; weights.length < b.ps.length / 3; ) weights.push(0);
  for (let i = 0; i < b.ps.length; i += 3) b.ps[i + 1] += campBirchY202(b.ps[i], b.ps[i + 2]);
  let mesh = b.mesh("birch-wildflower-edges191"), old = mesh.material;
  campBirchRootNormals206(mesh.geometry, roots204), mesh.userData.groveLedges199 = ledges, mesh.geometry.setAttribute("aSway", new ce(weights, 1));
  let mat = fi({ vertexColors: !0, side: oi }, 0.047, "meadow-flowers191"), compile = mat.onBeforeCompile.bind(mat);
  mat.onBeforeCompile = (s) => {
    compile(s), s.vertexShader = s.vertexShader.replace("aSway * gust * 0.047", "aSway * gust * 0.047 * uCanopyZone.z");
  }, mat.customProgramCacheKey = () => "meadow-flowers-gust191", mesh.material = mat, old.dispose(), mesh.castShadow = !1, mesh.userData.edges191 = marks, mesh.userData.roots204 = roots204, mesh.userData.verge208 = verge208, view.group.add(mesh), view.birchUnderstory191 = mesh;
}
var R2 = class {
  constructor(t, e, i = "high") {
    this.game = t, this.group.name = "m2world";
    let n = Jl(t), s = n ? i === "low" || i === "lite" ? nA() : y2() : null, o = { high: 30, medium: 24, lite: 14, low: 8 }[i] ?? 24;
    if (s) {
      let u = [], A = T2, p = t.trees.filter((M) => Gt.treeKind(M) === "birch");
      for (let M = 0; M < 900 && u.length < o; M++) {
        let b = 14.6 + e() * 16, V = -19 + e() * 21, S = b > A.x0 - 0.6 && b < A.x1 + 0.6 && V > A.z0 - 0.6 && V < A.z1 + 0.6, w = b > Eo.x0 - 0.8 && b < Eo.x1 && V > Eo.z0 - 0.8 && V < Eo.z1 + 0.8;
        S || w || b < 15.4 || p.some((C) => (C.x - b) ** 2 + (C.z - V) ** 2 < 4) || u.some((C) => (C.x - b) ** 2 + (C.z - V) ** 2 < 2.4 * 2.4) || u.push({ x: b, z: V, s: 0.85 + e() * 0.35, rot: e() * 6.28 });
      }
      let g = new ze(s.geo, s.mats, u.length), m = new pe(), f = new T(), x = new T();
      u.forEach((M, b) => g.setMatrixAt(b, campBirchStand204(this.m, m, f, M, x.set(M.x, campBirchY202(M.x, M.z), M.z), b))), g.castShadow = i === "high" || i === "medium", g.receiveShadow = !0, g.name = "birch_grove", this.group.add(g);
    }
    let r = [[-5.5, -20.5, 1.1], [-1.5, -23.5, 1.3], [3.2, -20.8, 1], [7, -23, 1.2], [-8.5, -24.5, 1.15], [1, -27.5, 1.35]], l = new ze(aA(), fi({ vertexColors: !0 }, 0.05, "oak"), r.length), c = new pe(), h = new T(), d = new T();
    r.forEach(([u, A, p], g) => l.setMatrixAt(g, this.m.compose(d.set(u, 0, A), c.setFromAxisAngle(Xt.DEFAULT_UP, g * 1.7), h.setScalar(p)))), l.castShadow = !0, l.name = "oaks_beyond_gate", Ce.has(t) || this.group.add(l), this.wallSpots = C2.map(([u, A], p) => ({ x: u, z: A, s: 1.35 + p % 2 * 0.2, rot: p * 1.9 })), this.wall = vc(this.wallSpots), this.wall.visible = n, this.grove = n, this.wall.name = "birch_wall", this.group.add(this.wall);
  }
  group = new rt();
  wall;
  wallK = 1;
  grove = !1;
  wallSpots;
  m = new vt();
  open() {
    let t = [...this.game.builds.keys()].find((e) => Gt.buildModel(e) === "path_birch");
    return !!t && this.game.isBuilt(t);
  }
  update(t) {
    if (!this.grove) return;
    let e = this.open() ? 0 : 1;
    if (campBirchGroveDraw191(this, e === 0), this.wallK === e) return;
    this.wallK = e > this.wallK ? Math.min(1, this.wallK + t * 2) : Math.max(0, this.wallK - t * 2.5);
    let i = new pe(), n = new T(), s = new T(), o = this.wallK;
    this.wallSpots.forEach((r, l) => {
      let c = o > 0 ? (1 + Math.sin((1 - o) * Math.PI) * 0.3) * o : 1e-4;
      this.wall.setMatrixAt(l, this.m.compose(s.set(r.x, 0, r.z), i.setFromAxisAngle(Xt.DEFAULT_UP, r.rot), n.setScalar(r.s * c)));
    }), this.wall.instanceMatrix.needsUpdate = !0, this.wall.visible = o > 1e-3;
  }
  wallCenter() {
    return { x: 15.4, z: -8 };
  }
}, ue = { coin: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="34.5" r="21.5" fill="#7A5A18" stroke="none"/> <circle cx="32" cy="31.5" r="21.5" fill="#E8B84A"/> <circle cx="32" cy="31.5" r="14.5" fill="none" stroke="#A67C2A" stroke-width="2.6"/> <path d="M32,23.3L34,28.7L39.8,29L35.2,32.6L36.8,38.1L32,34.9L27.2,38.1L28.8,32.6L24.2,29L30,28.7Z" fill="#A67C2A" stroke="none"/> <ellipse cx="24" cy="22" rx="10" ry="5.5" fill="#fff" opacity=".55" stroke="none" transform="rotate(-32 24 22)"/></g></svg>', log: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M12,24 C12,18 16,16 22,16 L42,16 C44,16 45,17 45,20 L45,46 C45,49 44,50 42,50 L22,50 C16,50 12,47 12,40 Z" fill="#4A2E18" stroke="none"/> <path d="M12,22 C12,16 16,14 22,14 L42,14 C44,14 45,15 45,18 L45,44 C45,47 44,48 42,48 L22,48 C16,48 12,45 12,38 Z" fill="#8B5A2B"/> <path d="M16,20 C22,18 32,18 42,20 L42,26 C32,24 22,24 16,26 Z" fill="#C9A06A" stroke="none"/> <path d="M18,30 C26,28 34,28 42,31" fill="none" stroke="#5A3A22" stroke-width="2"/> <path d="M18,38 C26,36 34,36 42,39" fill="none" stroke="#5A3A22" stroke-width="2"/> <ellipse cx="46.5" cy="31" rx="11.5" ry="17" fill="#E8D4A8"/> <ellipse cx="46.5" cy="31" rx="8" ry="12.2" fill="none" stroke="#A07038" stroke-width="2"/> <ellipse cx="46.5" cy="31" rx="4.4" ry="6.6" fill="none" stroke="#A07038" stroke-width="2"/> <ellipse cx="46.5" cy="31" rx="1.6" ry="2.4" fill="#5A3A22" stroke="none"/> <ellipse cx="22" cy="20" rx="10" ry="4" fill="#fff" opacity=".35" stroke="none" transform="rotate(-18 22 20)"/> <ellipse cx="42" cy="22" rx="5" ry="8" fill="#fff" opacity=".3" stroke="none" transform="rotate(-10 42 22)"/></g></svg>', planks: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-16 33 22)"> <rect x="10" y="15.5" width="46" height="13" rx="2.2" fill="#8B5A2B"/> <rect x="49" y="15.5" width="7" height="13" rx="1.6" fill="#E8D4A8" stroke="none"/> <path d="M18,20 H46" fill="none" stroke="#5A3A22" stroke-width="1.4" opacity=".7"/> <path d="M22,24.4 H44" fill="none" stroke="#5A3A22" stroke-width="1.4" opacity=".55"/> <ellipse cx="25" cy="19" rx="12" ry="2.4" fill="#fff" opacity=".4" stroke="none" transform="rotate(-8 25 19)"/> </g> <g transform="rotate(8 32 32)"> <rect x="9" y="25.5" width="46" height="13" rx="2.2" fill="#A07038"/> <rect x="48" y="25.5" width="7" height="13" rx="1.6" fill="#F3E4C8" stroke="none"/> <path d="M17,30 H45" fill="none" stroke="#5A3A22" stroke-width="1.4" opacity=".7"/> <path d="M21,34.4 H43" fill="none" stroke="#5A3A22" stroke-width="1.4" opacity=".55"/> <ellipse cx="24" cy="29" rx="12" ry="2.4" fill="#fff" opacity=".4" stroke="none" transform="rotate(-8 24 29)"/> </g> <g transform="rotate(-5 31 43)"> <rect x="8" y="36.5" width="46" height="13" rx="2.2" fill="#C9A06A"/> <rect x="47" y="36.5" width="7" height="13" rx="1.6" fill="#F7EBD4" stroke="none"/> <path d="M16,41 H44" fill="none" stroke="#5A3A22" stroke-width="1.4" opacity=".7"/> <path d="M20,45.4 H42" fill="none" stroke="#5A3A22" stroke-width="1.4" opacity=".55"/> <ellipse cx="23" cy="40" rx="12" ry="2.4" fill="#fff" opacity=".4" stroke="none" transform="rotate(-8 23 40)"/> </g></g></svg>', meat: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="48" cy="10" r="7.6" fill="#C8B48A" stroke="none"/> <circle cx="48" cy="10" r="7.6" fill="#F3E4C8"/> <circle cx="57.5" cy="18" r="7.4" fill="#C8B48A" stroke="none"/> <circle cx="57.5" cy="18" r="7.4" fill="#F3E4C8"/> <path d="M50,16 C44,22 36,32 30,38" fill="none" stroke="#C8B48A" stroke-width="9"/> <path d="M50,16 C44,22 36,32 30,38" fill="none" stroke="#F3E4C8" stroke-width="6"/> <path d="M50,16 C44,22 36,32 30,38" fill="none" stroke="#2A1A10" stroke-width="3.2"/> <path d="M4,42 C4,28 14,18 28,20 C38,22 44,30 40,40 C48,44 46,54 36,58 C20,64 4,56 4,44 Z" fill="#8B2E1F" stroke="none"/> <path d="M5,41 C5,28 15,18 28,20 C38,22 43,30 39,39 C47,43 45,53 35,57 C20,62 5,54 5,43 Z" fill="#C4452F"/> <path d="M12,34 C20,24 34,24 38,34 C32,30 20,30 12,36 Z" fill="#E89070" stroke="none"/> <ellipse cx="18" cy="38" rx="9" ry="4.5" fill="#fff" opacity=".4" stroke="none" transform="rotate(-22 18 38)"/></g></svg>', fur: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M48,36 C64,28 66,48 56,54 C52,57 48,48 46,42 Z" fill="#6B3E24"/> <path d="M48,36 C64,28 66,48 56,54 C52,57 48,48 46,42 Z" fill="#A0673A"/> <path d="M56,50 C64,52 64,62 56,58" fill="#A0673A"/> <path d="M14,22 L20,2 L28,20 Z" fill="#6B3E24" stroke="none"/> <path d="M14,22 L20,2 L28,20 Z" fill="#C4895A"/> <path d="M36,20 L44,2 L50,22 Z" fill="#6B3E24" stroke="none"/> <path d="M36,20 L44,2 L50,22 Z" fill="#C4895A"/> <path d="M20,8 L18,18 L24,18 Z" fill="#E8A0A0" stroke="none"/> <path d="M44,8 L40,18 L46,18 Z" fill="#E8A0A0" stroke="none"/> <path d="M16,20 C6,24 4,38 12,46 C4,48 6,60 18,56 C16,64 28,66 32,58 C36,66 48,64 46,56 C58,60 62,48 52,46 C60,36 56,22 46,20 C40,18 24,18 16,20 Z" fill="#6B3E24" stroke="none"/> <path d="M16,20 C6,24 4,38 12,46 C4,48 6,60 18,56 C16,64 28,66 32,58 C36,66 48,64 46,56 C58,60 62,48 52,46 C60,36 56,22 46,20 C40,18 24,18 16,20 Z" fill="#C4895A"/> <ellipse cx="24" cy="36" rx="5" ry="3.8" fill="#8B5A32" stroke="none"/> <ellipse cx="40" cy="34" rx="4.2" ry="3.2" fill="#8B5A32" stroke="none"/> <ellipse cx="32" cy="46" rx="4.4" ry="3" fill="#8B5A32" stroke="none"/> <ellipse cx="22" cy="28" rx="7" ry="3.2" fill="#fff" opacity=".3" stroke="none" transform="rotate(-16 22 28)"/></g></svg>', wool: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="30" cy="32" r="20" fill="#C4A07A" stroke="none"/> <circle cx="30" cy="30" r="20" fill="#F3E4C8"/> <path d="M14,22 C16,12 28,10 32,16 C36,10 48,14 46,24 C54,26 54,40 46,42 C50,50 38,56 32,50 C26,58 14,52 16,44 C8,42 8,28 14,22Z" fill="#F3E4C8"/> <path d="M30,14 C44,14 52,26 48,36 C44,48 20,50 16,36 C14,26 26,22 32,26 C40,30 34,40 26,38 C22,36 26,30 32,32" fill="none" stroke="#C4A07A" stroke-width="3.6"/> <path d="M42,44 C52,48 50,60 42,58 C38,56 48,54 58,62" fill="none" stroke="#F3E4C8" stroke-width="6"/> <path d="M42,44 C52,48 50,60 42,58 C38,56 48,54 58,62" fill="none" stroke="#C4A07A" stroke-width="3.2"/> <circle cx="58" cy="62" r="2.4" fill="#F3E4C8"/> <ellipse cx="22" cy="22" rx="9" ry="5" fill="#fff" opacity=".5" stroke="none" transform="rotate(-28 22 22)"/></g></svg>', backpack: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M18,18 C14,16 12,22 14,36" fill="none" stroke="#4A2A18" stroke-width="4"/> <path d="M46,18 C50,16 52,22 50,36" fill="none" stroke="#4A2A18" stroke-width="4"/> <rect x="16" y="18" width="32" height="36" rx="10" fill="#4A2A18" stroke="none"/> <rect x="16" y="16" width="32" height="36" rx="10" fill="#6B3E24"/> <path d="M22,38 h20 c2,0 3,1 3,3 v7 c0,3 -2,5 -5,5 H24 c-3,0 -5,-2 -5,-5 v-7 c0,-2 1,-3 3,-3Z" fill="#5A3218"/> <path d="M16,22 C16,14 22,10 32,10 C42,10 48,14 48,22 L46,30 C40,34 24,34 18,30 Z" fill="#4A2A18"/> <path d="M18,22 C18,16 23,13 32,13 C41,13 46,16 46,22 L44,28 C39,31 25,31 20,28 Z" fill="#8B5A32" stroke="none"/> <rect x="28" y="26" width="8" height="7" rx="1.6" fill="#C9A227"/> <ellipse cx="26" cy="20" rx="10" ry="4.5" fill="#fff" opacity=".35" stroke="none" transform="rotate(-20 26 20)"/></g></svg>', axeWood: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M10,56 C8,58 6,55 8,52 L34,16 C36,13 40,15 38,18 L14,56 C13,58 11,57 10,56Z" fill="#4A2E18" stroke="none"/> <path d="M11,55 C9,57 7,54 9,51 L35,15 C37,12 41,14 39,17 L15,55 C14,57 12,56 11,55Z" fill="#8B5A2B"/> <path d="M16,46 L32,24" fill="none" stroke="#C9A06A" stroke-width="2" opacity=".85"/> <path d="M28,4 L58,14 L48,34 L24,22 Z" fill="#4A2E18" stroke="none"/> <path d="M28,3 L57,12.5 L47,32 L24,21 Z" fill="#C9A06A"/> <path d="M32,8 L50,15 L46,24 L30,16 Z" fill="#F3E4C8" stroke="none"/> <path d="M26,16 C32,22 38,26 46,26" fill="none" stroke="#4A2A18" stroke-width="3.2"/> <path d="M25,21 C32,27 38,30 47,30" fill="none" stroke="#4A2A18" stroke-width="3.2"/> <ellipse cx="40" cy="12" rx="7" ry="3.2" fill="#fff" opacity=".45" stroke="none" transform="rotate(-25 40 12)"/></g></svg>', axeStone: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M10,56 C8,58 6,55 8,52 L34,16 C36,13 40,15 38,18 L14,56 C13,58 11,57 10,56Z" fill="#4A2E18" stroke="none"/> <path d="M11,55 C9,57 7,54 9,51 L35,15 C37,12 41,14 39,17 L15,55 C14,57 12,56 11,55Z" fill="#8B5A2B"/> <path d="M16,46 L32,24" fill="none" stroke="#C9A06A" stroke-width="2" opacity=".85"/> <path d="M30,5 L51,9 L61,23 L48,40 L26,21 Z" fill="#5A6A6E"/> <path d="M34,10 L52,14 L54,22 L40,28 Z" fill="#C5D0D4" stroke="none"/> <path d="M48,10 L61,23 L48,40 Z" fill="#3E4A50" stroke="none"/> <path d="M26,16 C32,22 40,28 50,28" fill="none" stroke="#6B3E24" stroke-width="3.2"/> <path d="M25,21 C32,27 40,32 51,32" fill="none" stroke="#6B3E24" stroke-width="3.2"/> <ellipse cx="40" cy="12" rx="7" ry="3.2" fill="#fff" opacity=".45" stroke="none" transform="rotate(-20 40 12)"/></g></svg>', boot: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M12,42 C12,48 16,52 28,52 L50,52 C56,52 58,48 56,44 L52,38 L46,38 L40,42 L18,42 Z" fill="#4A2A18"/> <path d="M16,10 L34,10 C38,10 40,13 40,18 L40,34 C36,30 22,30 18,34 L16,18 C16,13 14,10 16,10Z" fill="#6B3E24"/> <path d="M18,34 C24,28 38,28 42,34 C48,34 56,36 56,44 C56,48 52,50 46,50 L24,50 C16,50 12,46 14,40 C14,36 16,34 18,34Z" fill="#8B5A32"/> <rect x="15" y="8" width="26" height="8" rx="3" fill="#4A2A18"/> <rect x="22" y="28" width="12" height="6" rx="1.5" fill="#C9A227"/> <ellipse cx="24" cy="16" rx="8" ry="3.2" fill="#fff" opacity=".4" stroke="none" transform="rotate(-12 24 16)"/> <ellipse cx="30" cy="38" rx="10" ry="3.5" fill="#fff" opacity=".3" stroke="none" transform="rotate(-8 30 38)"/></g></svg>', lock: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M20,28 L20,20 C20,12 24,8 32,8 C40,8 44,12 44,20 L44,28" fill="none" stroke="#6A5A48" stroke-width="7"/> <path d="M20,28 L20,20 C20,12 24,8 32,8 C40,8 44,12 44,20 L44,28" fill="none" stroke="#C4B49A" stroke-width="3.2"/> <rect x="12" y="26" width="40" height="30" rx="8" fill="#7A5A18" stroke="none"/> <rect x="12" y="24" width="40" height="30" rx="8" fill="#C9A227"/> <path d="M16,28 h32 c2,0 4,2 4,5 v6 H12 v-6 c0,-3 2,-5 4,-5Z" fill="#E8D49A" stroke="none"/> <circle cx="32" cy="38" r="4.6" fill="#2A1A10" stroke="none"/> <path d="M30,38 L29,48 h6 L35,38" fill="#2A1A10" stroke="none"/> <ellipse cx="24" cy="30" rx="12" ry="4.5" fill="#fff" opacity=".5" stroke="none" transform="rotate(-8 24 30)"/></g></svg>', pointer: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M8,28 L36,28 L36,14 L58,32 L36,50 L36,36 L8,36 Z" fill="#4A2E18" stroke="none" transform="translate(0 2.5)"/> <path d="M8,26 L36,26 L36,12 L58,32 L36,52 L36,38 L8,38 Z" fill="#C9A06A"/> <path d="M14,30 L36,30 L36,22 L50,32 L36,42 L36,34 L14,34 Z" fill="#F3E4C8" stroke="none"/> <circle cx="14" cy="32" r="2.4" fill="#2A1A10" stroke="none"/> <ellipse cx="22" cy="28" rx="10" ry="3.2" fill="#fff" opacity=".4" stroke="none" transform="rotate(0 22 28)"/></g></svg>', hand: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M14,58 C12,48 18,44 28,44 H44 C52,44 54,54 50,58 Z" fill="#6B3E24"/> <path d="M20,50 H46" fill="none" stroke="#C9A06A" stroke-width="2"/> <path d="M44,40 C54,36 58,46 50,50 C46,52 42,48 42,44 Z" fill="#E8B48A"/> <path d="M16,44 C14,32 18,28 26,28 H40 C46,28 48,34 46,42 L44,48 H20 Z" fill="#F4C9A0"/> <rect x="28" y="24" width="9" height="12" rx="4.5" fill="#F4C9A0"/> <rect x="37" y="26" width="8.5" height="11" rx="4.2" fill="#F4C9A0"/> <rect x="45" y="29" width="8" height="11" rx="4" fill="#F4C9A0"/> <path d="M18,28 C16,14 18,5 26,5 C34,5 36,14 34,28 Z" fill="#F4C9A0"/> <ellipse cx="26" cy="9.5" rx="5" ry="4" fill="#FFE4C8" stroke="none"/> <ellipse cx="24" cy="36" rx="8" ry="4" fill="#fff" opacity=".4" stroke="none" transform="rotate(-20 24 36)"/></g></svg>', settings: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M25.3,15.9L28.2,15L27.7,8.4L36.3,8.4L35.8,15L41.3,17.3L45.6,12.3L51.7,18.4L46.7,22.7L49,28.2L55.6,27.7L55.6,36.3L49,35.8L46.7,41.3L51.7,45.6L45.6,51.7L41.3,46.7L35.8,49L36.3,55.6L27.7,55.6L28.2,49L22.7,46.7L18.4,51.7L12.3,45.6L17.3,41.3L15,35.8L8.4,36.3L8.4,27.7L15,28.2L17.3,22.7L12.3,18.4L18.4,12.3L22.7,17.3Z" fill="#6B3E1A" stroke="none" transform="translate(0 2)"/> <path d="M25.3,15.9L28.2,15L27.7,8.4L36.3,8.4L35.8,15L41.3,17.3L45.6,12.3L51.7,18.4L46.7,22.7L49,28.2L55.6,27.7L55.6,36.3L49,35.8L46.7,41.3L51.7,45.6L45.6,51.7L41.3,46.7L35.8,49L36.3,55.6L27.7,55.6L28.2,49L22.7,46.7L18.4,51.7L12.3,45.6L17.3,41.3L15,35.8L8.4,36.3L8.4,27.7L15,28.2L17.3,22.7L12.3,18.4L18.4,12.3L22.7,17.3Z" fill="#B87333"/> <circle cx="32" cy="32" r="8.2" fill="#E8C49A"/> <circle cx="32" cy="32" r="4.4" fill="#6B3E1A"/> <ellipse cx="24" cy="22" rx="10" ry="5" fill="#fff" opacity=".45" stroke="none" transform="rotate(-30 24 22)"/></g></svg>', soundOn: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M6,24 L18,24 L32,12 L32,52 L18,40 L6,40 Z" fill="#6B3E1A" stroke="none" transform="translate(0 2)"/> <path d="M6,22 L18,22 L32,10 L32,50 L18,38 L6,38 Z" fill="#C9A06A"/> <path d="M10,26 L18,26 L24,20 L24,44 L18,38 L10,38 Z" fill="#F3E4C8" stroke="none"/> <path d="M40,22 C48,28 48,40 40,46" fill="none" stroke="#B87333" stroke-width="4.2"/> <path d="M48,14 C60,24 60,44 48,54" fill="none" stroke="#B87333" stroke-width="4.2"/> <ellipse cx="16" cy="26" rx="6" ry="3" fill="#fff" opacity=".45" stroke="none" transform="rotate(0 16 26)"/></g></svg>', heart: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M32,54 C12,40 8,26 16,17 C22,11 30,13 32,20 C34,13 42,11 48,17 C56,26 52,40 32,54Z" fill="#6A1E18" stroke="none" transform="translate(0 2)"/> <path d="M32,52 C12,38 8,24 16,15 C22,9 30,11 32,18 C34,11 42,9 48,15 C56,24 52,38 32,52Z" fill="#C4452F"/> <path d="M20,22 C22,16 28,16 30,22 C24,20 20,24 20,22Z" fill="#E89080" stroke="none"/> <ellipse cx="22" cy="22" rx="8" ry="4" fill="#fff" opacity=".55" stroke="none" transform="rotate(-30 22 22)"/></g></svg>', star: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M32,10L38,25.7L54.8,26.6L41.7,37.2L46.1,53.4L32,44.2L17.9,53.4L22.3,37.2L9.2,26.6L26,25.7Z" fill="#7A5A18" stroke="none"/> <path d="M32,8L38,23.7L54.8,24.6L41.7,35.2L46.1,51.4L32,42.2L17.9,51.4L22.3,35.2L9.2,24.6L26,23.7Z" fill="#E8B84A"/> <path d="M32,18L35.5,27.1L45.3,27.7L37.7,33.9L40.2,43.3L32,38L23.8,43.3L26.3,33.9L18.7,27.7L28.5,27.1Z" fill="#F3E4C8" stroke="none"/> <ellipse cx="26" cy="20" rx="8" ry="4" fill="#fff" opacity=".5" stroke="none" transform="rotate(-24 26 20)"/></g></svg>', check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="34" r="24" fill="#2E5A28" stroke="none"/> <circle cx="32" cy="32" r="24" fill="#4A7A3A"/> <path d="M16,16 A22,22 0 0 1 50,20" fill="#8FCB5A" stroke="none"/> <path d="M18,34 L28,44 L48,22" fill="none" stroke="#F3E4C8" stroke-width="6"/> <ellipse cx="22" cy="22" rx="12" ry="6" fill="#fff" opacity=".4" stroke="none" transform="rotate(-30 22 22)"/></g></svg>', close: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="34" r="24" fill="#6A1E18" stroke="none"/> <circle cx="32" cy="32" r="24" fill="#B33A2B"/> <path d="M16,16 A22,22 0 0 1 50,20" fill="#E89070" stroke="none"/> <path d="M22,22 L42,42" fill="none" stroke="#F3E4C8" stroke-width="6"/> <path d="M42,22 L22,42" fill="none" stroke="#F3E4C8" stroke-width="6"/> <ellipse cx="22" cy="22" rx="12" ry="6" fill="#fff" opacity=".4" stroke="none" transform="rotate(-30 22 22)"/></g></svg>', hammer: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-18 32 34)"> <rect x="26" y="22" width="12" height="36" rx="5" fill="#4A2E18" stroke="none"/> <rect x="26" y="20" width="12" height="36" rx="5" fill="#8B5A2B"/> <path d="M32,26 v24" fill="none" stroke="#C9A06A" stroke-width="1.8" opacity=".8"/> <path d="M6,10 L22,10 L26,16 L26,28 L22,34 L6,28 Z" fill="#6A6A6E"/> <path d="M38,6 h16 v24 h-16 v-6 h-6 v-12 h6 Z" fill="#8A8A8E"/> <path d="M40,10 h12 v8 h-12 Z" fill="#D0D0D4" stroke="none"/> <path d="M14,12 L8,34" fill="none" stroke="#2A1A10" stroke-width="2.2"/> </g> <ellipse cx="36" cy="16" rx="7" ry="3" fill="#fff" opacity=".4" stroke="none" transform="rotate(-18 36 16)"/></g></svg>', timer: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="35" r="23" fill="#4A2E18" stroke="none"/> <circle cx="32" cy="33" r="23" fill="#8B5A2B"/> <circle cx="32" cy="33" r="16.8" fill="#F3E4C8"/> <path d="M32,18.5 v5.5 M32,42 v5.5 M17.8,33 h5.5 M40.7,33 h5.5" fill="none" stroke="#8B5A2B" stroke-width="3"/> <path d="M32,33 L24,22" fill="none" stroke="#2A1A10" stroke-width="3.4"/> <path d="M32,33 L42,24" fill="none" stroke="#2A1A10" stroke-width="3.2"/> <circle cx="32" cy="33" r="3" fill="#B33A2B" stroke="#2A1A10" stroke-width="1.6"/> <rect x="26" y="5" width="12" height="9" rx="2.5" fill="#8B5A2B"/> <ellipse cx="24" cy="22" rx="7" ry="3.5" fill="#fff" opacity=".4" stroke="none" transform="rotate(-30 24 22)"/></g></svg>', wish: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M10,12 h36 c6,0 10,4 10,10 v16 c0,6 -4,10 -10,10 h-16 l-10,10 v-10 h-10 c-6,0 -10,-4 -10,-10 v-16 c0,-6 4,-10 10,-10Z" fill="#C4A07A" stroke="none" transform="translate(0 2)"/> <path d="M10,10 h36 c6,0 10,4 10,10 v16 c0,6 -4,10 -10,10 h-16 l-10,10 v-10 h-10 c-6,0 -10,-4 -10,-10 v-16 c0,-6 4,-10 10,-10Z" fill="#F3E4C8"/> <path d="M16,18 h28 M16,26 h22 M16,34 h16" fill="none" stroke="#C4A07A" stroke-width="1.4" opacity=".7"/> <ellipse cx="24" cy="16" rx="14" ry="5" fill="#fff" opacity=".45" stroke="none" transform="rotate(-8 24 16)"/></g></svg>', full: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="34" r="24" fill="#6A1E18" stroke="none"/> <circle cx="32" cy="32" r="24" fill="#B33A2B"/> <path d="M16,16 A22,22 0 0 1 50,20" fill="#E89070" stroke="none"/> <path d="M32,18 C36,18 38,22 36,28 L34,36 H30 L28,28 C26,22 28,18 32,18Z" fill="#F3E4C8" stroke="none"/> <circle cx="32" cy="44" r="3.6" fill="#F3E4C8" stroke="none"/> <ellipse cx="22" cy="22" rx="12" ry="6" fill="#fff" opacity=".4" stroke="none" transform="rotate(-30 22 22)"/></g></svg>', crystal: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M32,6 L50,24 L32,58 L14,24 Z" fill="#8B4A0A" stroke="none" transform="translate(0 2)"/> <path d="M32,4 L50,22 L32,56 L14,22 Z" fill="#E8942A"/> <path d="M32,4 L40,22 L32,56 L24,22 Z" fill="#F0A84A" stroke="none"/> <path d="M32,4 L50,22 L32,22 Z" fill="#FFD88A" stroke="none"/> <path d="M14,22 L32,22 L32,4 Z" fill="#C46A12" stroke="#2A1A10" stroke-width="2.4"/> <path d="M50,22 L32,22 L32,4 Z" fill="#FFCC66" stroke="#2A1A10" stroke-width="2.4"/> <ellipse cx="30" cy="30" rx="3" ry="4" fill="#FFEEBB" opacity=".55" stroke="none"/> <ellipse cx="28" cy="14" rx="6" ry="4" fill="#fff" opacity=".65" stroke="none" transform="rotate(-20 28 14)"/></g></svg>', daily: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><rect x="14" y="12" width="36" height="44" rx="6" fill="#8B5A2B" stroke="none" transform="translate(0 2)"/> <rect x="14" y="10" width="36" height="44" rx="6" fill="#F3E4C8"/> <path d="M20,20 h24 M20,28 h24 M20,36 h16" fill="none" stroke="#C4A07A" stroke-width="2.2"/> <path d="M18,14 v36" fill="none" stroke="#C4A07A" stroke-width="1.4"/> <rect x="22" y="6" width="20" height="10" rx="3" fill="#8B5A2B"/> <rect x="26" y="8" width="12" height="6" rx="1.5" fill="#C9A227" stroke="none"/> <ellipse cx="26" cy="16" rx="10" ry="3.5" fill="#fff" opacity=".35" stroke="none" transform="rotate(-8 26 16)"/></g></svg>', lesnik: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><!-- red plaid shirt --> <path d="M8,51 C14,41 22,39 32,39 C42,39 50,41 56,51 L56,64 H8 Z" fill="#C4452F"/> <path d="M14,49 L14,64 M22,47 L22,64 M42,47 L42,64 M50,49 L50,64" fill="none" stroke="#7A1414" stroke-width="2.4"/> <path d="M8,55 H56 M8,61 H56" fill="none" stroke="#7A1414" stroke-width="2.4"/> <path d="M8,51 C14,41 22,39 32,39 C42,39 50,41 56,51 L56,64 H8 Z" fill="none"/> <path d="M18,49 L18,64 M46,49 L46,64 M8,58 H56" fill="none" stroke="#F3C8C8" stroke-width="1.4"/> <ellipse cx="32" cy="44" rx="7" ry="5" fill="#F4C9A0" stroke="none"/> <ellipse cx="14" cy="34" rx="4" ry="4.6" fill="#F4C9A0"/> <ellipse cx="50" cy="34" rx="4" ry="4.6" fill="#F4C9A0"/> <!-- FACE, lots of skin --> <ellipse cx="32" cy="34" rx="17.5" ry="15.5" fill="#F4C9A0"/> <ellipse cx="23.5" cy="32" rx="5.4" ry="5.8" fill="#fff"/> <ellipse cx="40.5" cy="32" rx="5.4" ry="5.8" fill="#fff"/> <circle cx="24.6" cy="33" r="2.6" fill="#2A1A10" stroke="none"/> <circle cx="41.6" cy="33" r="2.6" fill="#2A1A10" stroke="none"/> <circle cx="23.4" cy="31.2" r="1.3" fill="#fff" stroke="none"/> <circle cx="40.4" cy="31.2" r="1.3" fill="#fff" stroke="none"/> <path d="M18,25.5 Q24,23 29,25.6" fill="none" stroke="#6B4423" stroke-width="2.2"/> <path d="M35,25.6 Q40,23 46,25.5" fill="none" stroke="#6B4423" stroke-width="2.2"/> <ellipse cx="32" cy="36.6" rx="2.5" ry="1.9" fill="#E8A07A" stroke="none"/> <path d="M16,39 C17,51 23,58 32,59 C41,58 47,51 48,39 C44,44 38,46 32,46 C26,46 20,44 16,39 Z" fill="#7A4A24"/> <path d="M22,44 C26,51 38,51 42,44 C38,48 26,48 22,44 Z" fill="#96683A" stroke="none"/> <path d="M25,44.5 C28,48 36,48 39,44.5" fill="none" stroke="#2A1A10" stroke-width="2.2"/> <path d="M22,39 C26,37 29,39.4 32,39.4 C35,39.4 38,37 42,39" fill="none" stroke="#7A4A24" stroke-width="3"/> <!-- USHANKA: puffy ROUND crown on top, clearly a hat --> <path d="M12,22 C12,8 20,4 32,4 C44,4 52,8 52,22 C44,18 20,18 12,22 Z" fill="#3A2010" stroke="none"/> <path d="M12,21 C12,8 20,3.5 32,3.5 C44,3.5 52,8 52,21 C44,17 20,17 12,21 Z" fill="#6B4423"/> <path d="M16,11 Q32,5 48,11" fill="none" stroke="#A07848" stroke-width="2.2"/> <path d="M12,21 C20,17 44,17 52,21 C44,25 20,25 12,21 Z" fill="#4A2E18"/> <!-- flaps HANG DOWN along cheeks, rounded tabs, not pointed ears --> <path d="M8,20 C6,20 6,24 8,28 L10,42 C10,46 16,46 16,42 L14,28 C16,24 16,20 12,20 Z" fill="#4A2E18"/> <path d="M56,20 C58,20 58,24 56,28 L54,42 C54,46 48,46 48,42 L50,28 C48,24 48,20 52,20 Z" fill="#4A2E18"/> <circle cx="12" cy="36" r="2.2" fill="#C9A227" stroke="none"/> <circle cx="52" cy="36" r="2.2" fill="#C9A227" stroke="none"/> <ellipse cx="24" cy="10" rx="8" ry="3" fill="#fff" opacity=".28" stroke="none" transform="rotate(-12 24 10)"/></g></svg>', goblin: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M10,52 C16,42 24,39 32,39 C40,39 48,42 54,52 L54,64 H10 Z" fill="#5A3A22"/> <path d="M32,41 L32,64" fill="none" stroke="#2A1A10" stroke-width="2.2"/> <path d="M13,56 l9,-7 l6,9 Z" fill="#4A7A3A"/> <path d="M39,54 l9,-6 l5,10 Z" fill="#B87333"/> <circle cx="32" cy="54" r="2.6" fill="#C9A227"/> <path d="M17,34 C3,14 0,28 8,42 C11,48 18,45 19,40 Z" fill="#3E6B24" stroke="none"/> <path d="M17,34 C4,16 2,28 9,41 C12,46 18,44 19,39 Z" fill="#6AA33A"/> <path d="M14,30 C7,22 7,34 12,38" fill="#C4895A" stroke="none"/> <path d="M47,34 C61,14 64,28 56,42 C53,48 46,45 45,40 Z" fill="#3E6B24" stroke="none"/> <path d="M47,34 C60,16 62,28 55,41 C52,46 46,44 45,39 Z" fill="#6AA33A"/> <path d="M50,30 C57,22 57,34 52,38" fill="#C4895A" stroke="none"/> <ellipse cx="32" cy="46" rx="7" ry="5" fill="#6AA33A" stroke="none"/> <ellipse cx="32" cy="33" rx="17.2" ry="16.5" fill="#6AA33A"/> <path d="M24,16 C27,6 33,6 34,15 C37,6 44,10 40,17" fill="#3E5A24"/> <ellipse cx="23.5" cy="31" rx="7" ry="7.6" fill="#fff"/> <ellipse cx="40.5" cy="31" rx="7" ry="7.6" fill="#fff"/> <circle cx="25" cy="32.4" r="3.6" fill="#2A1A10" stroke="none"/> <circle cx="42" cy="32.4" r="3.6" fill="#2A1A10" stroke="none"/> <circle cx="26.2" cy="31.2" r="1.6" fill="#6AA33A" stroke="none"/> <circle cx="43.2" cy="31.2" r="1.6" fill="#6AA33A" stroke="none"/> <circle cx="23.2" cy="28.8" r="1.8" fill="#fff" stroke="none"/> <circle cx="40.2" cy="28.8" r="1.8" fill="#fff" stroke="none"/> <path d="M16,22.5 Q24,18.5 30,23.5" fill="none" stroke="#3E5A24" stroke-width="2.6"/> <path d="M34,24.5 Q41,25.5 48,21" fill="none" stroke="#3E5A24" stroke-width="2.6"/> <path d="M32,34 L28.5,40 L35.5,40 Z" fill="#3E6B24"/> <path d="M22,44 C28,51 36,51 42,44" fill="#2A1A10"/> <path d="M22,44 C28,48.5 36,48.5 42,44" fill="none"/> <rect x="30" y="44" width="4.4" height="5" rx="0.8" fill="#F3E4C8" stroke="none"/> <ellipse cx="22" cy="22" rx="7" ry="3.2" fill="#fff" opacity=".3" stroke="none" transform="rotate(-20 22 22)"/></g></svg>', paw: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><!-- metacarpal pad + 4 toes, hunter track --> <ellipse cx="32" cy="42" rx="16" ry="13" fill="#3A2010" stroke="none" transform="translate(0 2)"/> <ellipse cx="32" cy="40" rx="16" ry="13" fill="#6B3E24"/> <ellipse cx="14" cy="20" rx="6.2" ry="7.4" fill="#6B3E24"/> <ellipse cx="26" cy="14" rx="6.4" ry="7.8" fill="#6B3E24"/> <ellipse cx="38" cy="14" rx="6.4" ry="7.8" fill="#6B3E24"/> <ellipse cx="50" cy="20" rx="6.2" ry="7.4" fill="#6B3E24"/> <ellipse cx="32" cy="38" rx="7" ry="5" fill="#8B5A32" stroke="none"/> <ellipse cx="24" cy="34" rx="7" ry="3.5" fill="#fff" opacity=".3" stroke="none" transform="rotate(-16 24 34)"/></g></svg>' }, Tt = "#3A2414", B2 = { coin: `<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="16" fill="#e8960f" stroke="${Tt}" stroke-width="3.2"/><circle cx="20" cy="19" r="15" fill="#ffc93c" stroke="${Tt}" stroke-width="3.2"/><circle cx="20" cy="19" r="9" fill="none" stroke="#e8960f" stroke-width="3"/><ellipse cx="14" cy="12" rx="5" ry="2.6" fill="#fff" opacity=".7" transform="rotate(-30 14 12)"/></svg>`, gear: `<svg viewBox="0 0 40 40"><path d="M17 3h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z" fill="#9fb4cf" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="20" r="6" fill="#fff6e5" stroke="${Tt}" stroke-width="3"/><ellipse cx="13" cy="10" rx="4" ry="2" fill="#fff" opacity=".6" transform="rotate(-35 13 10)"/></svg>`, close: `<svg viewBox="0 0 30 30"><path d="M8 8l14 14M22 8L8 22" stroke="${Tt}" stroke-width="8" stroke-linecap="round"/><path d="M8 8l14 14M22 8L8 22" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`, hand: `<svg viewBox="0 0 64 64"><path d="M24 30V12a5 5 0 0 1 10 0v14l2-1a5 5 0 0 1 6 2l1 1a5 5 0 0 1 6 3v1a5 5 0 0 1 6 4v8c0 10-7 17-17 17h-3c-6 0-10-3-13-8l-8-12a5 5 0 0 1 8-6z" fill="#ffe0c2" stroke="${Tt}" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="27" cy="13" rx="2" ry="4" fill="#fff" opacity=".7"/></svg>`, monitor: `<svg viewBox="0 0 40 40"><rect x="4" y="7" width="32" height="21" rx="5" fill="#7fd3f7" stroke="${Tt}" stroke-width="3"/><path d="M10 24l7-8 5 5 4-4 6 7" fill="none" stroke="#3fa64a" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="30" width="12" height="5" rx="2" fill="#c98a4b" stroke="${Tt}" stroke-width="3"/></svg>`, globe: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#7fd3f7" stroke="${Tt}" stroke-width="3"/><path d="M12 12c4 2 3 6 7 6s2 6 6 7M24 7c-1 4 3 5 5 7M9 26c3-1 5 1 6 4" fill="none" stroke="#3fa64a" stroke-width="3" stroke-linecap="round"/><ellipse cx="13" cy="11" rx="4" ry="2" fill="#fff" opacity=".6" transform="rotate(-35 13 11)"/></svg>`, forester: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#8fd6f5"/><ellipse cx="30" cy="62" rx="24" ry="14" fill="#d8392f" stroke="${Tt}" stroke-width="3"/><circle cx="30" cy="31" r="15" fill="#f2b38a" stroke="${Tt}" stroke-width="3"/><path d="M15 33c2 12 8 17 15 17s13-5 15-17c-4 4-9 4-15 4s-11 0-15-4z" fill="#8a4a22" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><circle cx="24.5" cy="29" r="2.6" fill="${Tt}"/><circle cx="35.5" cy="29" r="2.6" fill="${Tt}"/><circle cx="25.3" cy="28.2" r=".9" fill="#fff"/><circle cx="36.3" cy="28.2" r=".9" fill="#fff"/><path d="M14 24c2-11 9-15 16-15s14 4 16 15z" fill="#d8392f" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="21" width="36" height="6" rx="3" fill="#fff6e6" stroke="${Tt}" stroke-width="3"/><circle cx="30" cy="8" r="4" fill="#fff6e6" stroke="${Tt}" stroke-width="3"/></svg>`, goblin: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#c9f0a8"/><ellipse cx="30" cy="62" rx="22" ry="13" fill="#9a6a3a" stroke="${Tt}" stroke-width="3"/><path d="M14 27L2 18l4 15 10 2zM46 27l12-9-4 15-10 2z" fill="#6cb43c" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="31" r="16" fill="#7cc24a" stroke="${Tt}" stroke-width="3"/><ellipse cx="24" cy="28" rx="4.2" ry="4.6" fill="#fff" stroke="${Tt}" stroke-width="2"/><ellipse cx="36" cy="28" rx="4.2" ry="4.6" fill="#fff" stroke="${Tt}" stroke-width="2"/><circle cx="25" cy="29" r="2.2" fill="${Tt}"/><circle cx="37" cy="29" r="2.2" fill="${Tt}"/><path d="M22 38c4 4 12 4 16 0" fill="none" stroke="${Tt}" stroke-width="3" stroke-linecap="round"/><path d="M26 39l1.5 2.5 1.5-2.2M31 39l1.5 2.5 1.5-2.3" fill="#fff" stroke="${Tt}" stroke-width="1.2"/><ellipse cx="22" cy="20" rx="5" ry="2.4" fill="#fff" opacity=".5" transform="rotate(-25 22 20)"/></svg>`, log: `<svg viewBox="0 0 40 40"><g transform="rotate(-20 20 20)"><rect x="5" y="13" width="26" height="14" rx="7" fill="#b5652e" stroke="${Tt}" stroke-width="3"/><rect x="8" y="15.5" width="18" height="3" rx="1.5" fill="#fff" opacity=".3"/><ellipse cx="31" cy="20" rx="5.5" ry="7" fill="#f2c27a" stroke="${Tt}" stroke-width="3"/><ellipse cx="31" cy="20" rx="2" ry="2.8" fill="none" stroke="${Tt}" stroke-width="1.8"/></g></svg>`, plank: `<svg viewBox="0 0 40 40"><rect x="4" y="21" width="32" height="9" rx="2.5" fill="#d99a5a" stroke="${Tt}" stroke-width="3" transform="rotate(-6 20 25)"/><rect x="4" y="11" width="32" height="9" rx="2.5" fill="#f0b878" stroke="${Tt}" stroke-width="3" transform="rotate(4 20 15)"/><rect x="8" y="13" width="20" height="2.4" rx="1.2" fill="#fff" opacity=".4" transform="rotate(4 20 15)"/></svg>`, meat: `<svg viewBox="0 0 40 40"><path d="M27 9c7 3 7 13 0 17-5 3-12 3-15-1-4-5 0-11 4-14 3-2 7-3 11-2z" fill="#d9563c" stroke="${Tt}" stroke-width="3"/><path d="M14 25l-6 6" stroke="${Tt}" stroke-width="7" stroke-linecap="round"/><path d="M14 25l-6 6" stroke="#fff3dc" stroke-width="3.4" stroke-linecap="round"/><circle cx="7" cy="31" r="3.4" fill="#fff3dc" stroke="${Tt}" stroke-width="2.4"/><ellipse cx="23" cy="13" rx="4" ry="2" fill="#fff" opacity=".45" transform="rotate(-20 23 13)"/></svg>`, bag: `<svg viewBox="0 0 40 40"><path d="M13 10c0-4 3-6 7-6s7 2 7 6" fill="none" stroke="${Tt}" stroke-width="3"/><path d="M8 16c0-4 3-7 7-7h10c4 0 7 3 7 7v15c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="#c98a4b" stroke="${Tt}" stroke-width="3"/><rect x="13" y="21" width="14" height="9" rx="3" fill="#e2a862" stroke="${Tt}" stroke-width="2.6"/><ellipse cx="14" cy="13" rx="4" ry="2" fill="#fff" opacity=".45" transform="rotate(-25 14 13)"/></svg>`, axe: `<svg viewBox="0 0 40 40"><path d="M11 34L27 8" stroke="${Tt}" stroke-width="7" stroke-linecap="round"/><path d="M11 34L27 8" stroke="#c98a4b" stroke-width="3.4" stroke-linecap="round"/><path d="M22 7c4-3 10-2 13 2l-5 9c-3-2-6-3-9-2z" fill="#c9d2dc" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="28" cy="8" rx="3" ry="1.4" fill="#fff" opacity=".7" transform="rotate(20 28 8)"/></svg>`, boots: `<svg viewBox="0 0 40 40"><path d="M10 5h11v17l11 5c3 1 4 4 3 7H8c-1-2-1-4 0-6l2-1z" fill="#8a5a32" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><path d="M8 33h27" stroke="${Tt}" stroke-width="3"/><rect x="10" y="9" width="11" height="4" fill="#e2a862"/><ellipse cx="14" cy="8" rx="3" ry="1.4" fill="#fff" opacity=".5"/></svg>`, heart: `<svg viewBox="0 0 40 40"><path d="M20 34S5 25 5 15c0-5 4-9 8.5-9 3 0 5.5 2 6.5 4 1-2 3.5-4 6.5-4C31 6 35 10 35 15c0 10-15 19-15 19z" fill="#ff5d6c" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="13" cy="13" rx="3.5" ry="2" fill="#fff" opacity=".7" transform="rotate(-30 13 13)"/></svg>`, sad: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#9fc3e8" stroke="${Tt}" stroke-width="3"/><circle cx="15" cy="17" r="2.2" fill="${Tt}"/><circle cx="25" cy="17" r="2.2" fill="${Tt}"/><path d="M13 28c4-4 10-4 14 0" fill="none" stroke="${Tt}" stroke-width="3" stroke-linecap="round"/></svg>`, dots: `<svg viewBox="0 0 40 20"><circle cx="8" cy="10" r="4" fill="${Tt}"/><circle cx="20" cy="10" r="4" fill="${Tt}"/><circle cx="32" cy="10" r="4" fill="${Tt}"/></svg>`, full: `<svg viewBox="0 0 40 40"><path d="M8 16c0-4 3-7 7-7h10c4 0 7 3 7 7v15c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="#ff8a6a" stroke="${Tt}" stroke-width="3"/><path d="M20 14v10" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="20" cy="30" r="2.6" fill="#fff"/></svg>`, crossbox: `<svg viewBox="0 0 40 40"><rect x="6" y="9" width="28" height="24" rx="4" fill="#c98a4b" stroke="${Tt}" stroke-width="3"/><path d="M13 15l14 12M27 15L13 27" stroke="#ff4d4d" stroke-width="5" stroke-linecap="round"/></svg>`, hammer: `<svg viewBox="0 0 40 40"><path d="M12 34l12-16" stroke="${Tt}" stroke-width="7" stroke-linecap="round"/><path d="M12 34l12-16" stroke="#c98a4b" stroke-width="3.4" stroke-linecap="round"/><rect x="17" y="6" width="18" height="10" rx="3" fill="#9aa3ad" stroke="${Tt}" stroke-width="3" transform="rotate(37 26 11)"/></svg>`, arrow: `<svg viewBox="0 0 40 40"><path d="M6 14h16V5l14 15-14 15v-9H6z" fill="#ffb02e" stroke="${Tt}" stroke-width="3.4" stroke-linejoin="round"/><path d="M9 17h14" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-linecap="round"/></svg>`, tea: `<svg viewBox="0 0 40 40"><path d="M14 9c0-3 3-3 3-6M21 9c0-3 3-3 3-6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/><path d="M28 18h3a5 5 0 0 1 0 10h-3" fill="none" stroke="${Tt}" stroke-width="3.2"/><path d="M8 14h21v13c0 5-3 8-8 8h-5c-5 0-8-3-8-8z" fill="#c9733a" stroke="${Tt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M11 17h15" stroke="#f2c27a" stroke-width="3" stroke-linecap="round"/></svg>`, up: `<svg viewBox="0 0 40 40"><path d="M20 4l14 15h-8v15H14V19H6z" fill="#7be05a" stroke="${Tt}" stroke-width="3.4" stroke-linejoin="round"/></svg>`, star: `<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd24a" stroke="${Tt}" stroke-width="3" stroke-linejoin="round"/></svg>`, sound: '<svg viewBox="0 0 40 40"><path d="M7 15h7l9-7v24l-9-7H7z" fill="#5a4636"/><path d="M27 14q4 6 0 12M31 10q7 10 0 20" fill="none" stroke="#5a4636" stroke-width="3" stroke-linecap="round"/></svg>', note: '<svg viewBox="0 0 40 40"><path d="M15 29V9l17-4v20" fill="none" stroke="#5a4636" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="11" cy="29" rx="5.5" ry="4.5" fill="#5a4636"/><ellipse cx="28" cy="25" rx="5.5" ry="4.5" fill="#5a4636"/></svg>', zzz: `<svg viewBox="0 0 40 40"><text x="6" y="30" font-family="Rubik" font-weight="800" font-size="22" fill="#fff" stroke="${Tt}" stroke-width="3" paint-order="stroke">Zz</text></svg>` }, it = { ...B2, coin: ue.coin, log: ue.log, plank: ue.planks, meat: ue.meat, bag: ue.backpack, axe: ue.axeWood, boots: ue.boot, heart: ue.heart, star: ue.star, close: ue.close, hammer: ue.hammer, full: ue.full, gear: ue.settings, hand: ue.hand, arrow: ue.pointer, forester: '<img alt="" class="camp-face-img" src="assets/images/ui/img-1f819c677c.webp">', goblin: '<img alt="" class="camp-face-img" src="assets/images/ui/img-e67203def4.webp">', sound: ue.soundOn, wish: ue.wish, timer: ue.timer, lock: ue.lock, check: ue.check }, I2 = [ue.axeWood, ue.axeStone], D2 = ue.axeStone.replace('fill="#3E4A50"', 'fill="#7A3E1E"').replace('fill="#5A6A6E"', 'fill="#B8692F"').replace('fill="#C5D0D4"', 'fill="#F0B27A"'), U2 = ue.axeStone.replace('fill="#3E4A50"', 'fill="#3A4656"').replace('fill="#5A6A6E"', 'fill="#6F8296"').replace('fill="#C5D0D4"', 'fill="#B9C6D4"'), L2 = ue.axeStone.replace('fill="#3E4A50"', 'fill="#56606A"').replace('fill="#5A6A6E"', 'fill="#AEB8C2"').replace('fill="#C5D0D4"', 'fill="#F4F8FC"'), F2 = { wood: ue.axeWood, stone: ue.axeStone, copper: D2, iron: U2, steel: L2 }, oe = (a) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${a}</g></svg>`, Nd = (a, t, e = "") => oe(`<path d="M10,26 C10,20 14,18 20,18 L46,18 L46,44 L20,44 C14,44 10,42 10,36 Z" fill="${a}"/>${e}<ellipse cx="46" cy="31" rx="9" ry="13" fill="${t}"/><ellipse cx="46" cy="31" rx="4" ry="6" fill="none" stroke-width="2.4"/>`), Pd = (a, t) => oe(`<g transform="rotate(-12 32 30)"><rect x="8" y="16" width="48" height="11" rx="3" fill="${a}"/><rect x="8" y="33" width="48" height="11" rx="3" fill="${t}"/></g>`), Mt = { logOak: Nd("#6B4528", "#E6B572", '<path d="M18,24 l4,4 M30,22 l3,5 M22,36 l5,3 M36,34 l3,5" stroke-width="2.6"/>'), plankOak: Pd("#C08E52", "#9A6A38"), logSpruce: Nd("#8C4E34", "#F2CC92", '<path d="M16,26 h8 M28,32 h9 M18,38 h6" stroke-width="2.4"/>'), plankSpruce: Pd("#F0CE96", "#D2A870"), hide: oe('<path d="M14,18 C22,14 26,20 32,16 C38,20 42,14 50,18 C54,28 48,32 52,42 C44,50 38,44 32,50 C26,44 20,50 12,42 C16,32 10,28 14,18 Z" fill="#9A6A44"/><path d="M24,28 C28,32 36,32 40,28" stroke="#E8D2B0" stroke-width="2.6"/>'), antler: oe('<path d="M16,54 C18,40 24,30 34,22 M24,36 L14,28 M30,28 L26,14 M34,22 L46,12 M40,18 L52,22" stroke-width="7"/><path d="M16,54 C18,40 24,30 34,22 M24,36 L14,28 M30,28 L26,14 M34,22 L46,12 M40,18 L52,22" stroke="#EADBB6" stroke-width="3.4"/>'), berry: oe('<path d="M12,34 L52,34 L46,52 L18,52 Z" fill="#EDE6D9"/><path d="M14,40 h36 M16,46 h32" stroke="#5B3D27" stroke-width="2.4"/><circle cx="24" cy="28" r="7" fill="#5B3FA8"/><circle cx="36" cy="26" r="7" fill="#6E52C0"/><circle cx="30" cy="18" r="6" fill="#7D62D0"/><circle cx="44" cy="30" r="5" fill="#5B3FA8"/>'), jam: oe('<rect x="16" y="22" width="32" height="32" rx="6" fill="#C2406A"/><path d="M14,16 C14,12 50,12 50,16 L50,22 L14,22 Z" fill="#F2E6CF"/><path d="M14,22 h36" stroke="#D84A3A" stroke-width="4"/><path d="M22,30 C22,40 26,46 30,46" stroke="#F08AA4" stroke-width="3"/>'), leather: oe('<rect x="10" y="20" width="44" height="24" rx="12" fill="#A8622E"/><ellipse cx="14" cy="32" rx="6" ry="12" fill="#C9803E"/><path d="M26,20 L26,44 M40,20 L40,44" stroke="#3D2A1C" stroke-width="4"/>'), coal: oe('<path d="M10,46 L18,30 L30,34 L36,22 L50,28 L56,46 Z" fill="#3A3A42"/><path d="M18,30 L22,46 M36,22 L38,46" stroke="#6A6A74" stroke-width="2.4"/><circle cx="44" cy="38" r="3.4" fill="#FF8A3A" stroke="none"/>'), ore: oe('<path d="M10,44 L16,24 L32,14 L50,20 L56,40 L40,52 L20,52 Z" fill="#9A8A78"/><path d="M20,30 L30,34 L34,44 M40,24 L46,34" stroke="#C0622E" stroke-width="4"/><path d="M24,44 l4,2 M44,42 l3,-3" stroke="#6A8AAA" stroke-width="4"/>'), ingot: oe('<path d="M8,42 L18,24 L46,24 L56,42 Z" fill="#C2CAD4"/><path d="M18,24 L22,34 L42,34 L46,24" fill="#E8EEF4"/><path d="M26,28 h10" stroke="#FFFFFF" stroke-width="3"/>'), tusk: oe('<path d="M16,50 C16,30 30,14 50,12 C40,20 30,34 28,52 Z" fill="#FFF3DC"/>'), heart: oe('<path d="M32,54 C14,40 6,30 10,20 C14,10 28,10 32,20 C36,10 50,10 54,20 C58,30 50,40 32,54 Z" fill="#F0564A"/><path d="M18,22 C20,18 24,17 26,18" stroke="#FFC0B0" stroke-width="3"/>'), heartEmpty: oe('<path d="M32,54 C14,40 6,30 10,20 C14,10 28,10 32,20 C36,10 50,10 54,20 C58,30 50,40 32,54 Z" fill="#6A4A3A" opacity="0.55"/>'), gem: oe('<path d="M14,24 L22,12 L42,12 L50,24 L32,54 Z" fill="#7FD3F7"/><path d="M14,24 h36 M22,12 L28,24 L32,54 L36,24 L42,12" stroke-width="2.4"/>'), pick: oe('<path d="M16,54 L40,22" stroke-width="7"/><path d="M16,54 L40,22" stroke="#A07A50" stroke-width="3.4"/><path d="M12,24 C22,10 44,8 56,18 C46,16 36,18 30,26 Z" fill="#9AA4AE"/>'), armor: oe('<path d="M18,14 L26,10 C28,16 36,16 38,10 L46,14 L54,24 L48,30 L46,54 L18,54 L16,30 L10,24 Z" fill="#A8622E"/><path d="M32,18 L32,54" stroke="#3D2A1C" stroke-width="2.4"/><circle cx="32" cy="28" r="2.2" fill="#FFD24A"/><circle cx="32" cy="38" r="2.2" fill="#FFD24A"/>'), furhat: oe('<path d="M10,40 C10,20 54,20 54,40 Z" fill="#8A5A36"/><rect x="8" y="38" width="48" height="12" rx="6" fill="#E8D2B0"/><path d="M16,30 C20,26 26,24 30,24" stroke="#C9925E" stroke-width="2.6"/>'), merchant: oe('<path d="M8,34 L46,34 L46,48 L8,48 Z" fill="#A07A50"/><path d="M10,34 C10,18 44,18 44,34 Z" fill="#EDE6D9"/><circle cx="16" cy="52" r="6" fill="#5B3D27"/><circle cx="38" cy="52" r="6" fill="#5B3D27"/><path d="M46,40 L58,36" stroke-width="4"/><circle cx="54" cy="18" r="6" fill="#FFC93C"/>'), treePine: oe('<rect x="28" y="40" width="8" height="18" rx="2" fill="#B5652E"/><path d="M32,6 L48,26 L40,26 L52,42 L12,42 L24,26 L16,26 Z" fill="#4E8A3A"/>'), treeBirch: oe('<rect x="28" y="34" width="8" height="24" rx="2" fill="#F2EEE4"/><path d="M28,42 h4 M32,50 h4" stroke-width="2.4"/><ellipse cx="32" cy="22" rx="16" ry="16" fill="#A8C94A"/>'), treeOak: oe('<path d="M27,58 L29,38 L35,38 L37,58 Z" fill="#6B4527"/><circle cx="20" cy="26" r="11" fill="#5F8A36"/><circle cx="44" cy="26" r="11" fill="#5F8A36"/><circle cx="32" cy="16" r="12" fill="#6E9C3E"/><ellipse cx="44" cy="40" rx="3" ry="4" fill="#B87333"/>'), treeSpruce: oe('<rect x="29" y="46" width="6" height="12" rx="2" fill="#6B4527"/><path d="M32,4 L42,18 L37,18 L46,30 L40,30 L50,46 L14,46 L24,30 L18,30 L27,18 L22,18 Z" fill="#2F5E48"/>'), favAuto: oe('<circle cx="32" cy="32" r="22" fill="#F4E7C8"/><path d="M20,30 A12,12 0 0 1 42,24" stroke-width="3.6"/><path d="M42,16 L43,25 L35,26" stroke-width="3.6"/><path d="M44,34 A12,12 0 0 1 22,40" stroke-width="3.6"/><path d="M22,48 L21,39 L29,38" stroke-width="3.6"/>'), sign: oe('<rect x="8" y="6" width="6" height="52" fill="#5B3D27"/><path d="M14,12 H54" stroke-width="5"/><path d="M24,12 v8 M48,12 v8" stroke-width="2.4"/><rect x="18" y="20" width="36" height="26" rx="4" fill="#C9935A"/><circle cx="36" cy="33" r="8" fill="#FFC93C"/><path d="M36,28 v10" stroke-width="2.4"/>'), gateOak: oe('<rect x="8" y="16" width="8" height="40" fill="#5B3D27"/><rect x="48" y="16" width="8" height="40" fill="#5B3D27"/><path d="M16,24 h32 v32 h-32 Z" fill="#8A6440"/><path d="M32,24 v32 M16,40 h32" stroke-width="2.4"/><circle cx="32" cy="12" r="8" fill="#5F8A36"/><ellipse cx="32" cy="14" rx="3" ry="4" fill="#B87333"/>'), gateSpruce: oe('<rect x="8" y="16" width="8" height="40" fill="#5B3D27"/><rect x="48" y="16" width="8" height="40" fill="#5B3D27"/><path d="M16,24 h32 v32 h-32 Z" fill="#8A6440"/><path d="M32,24 v32 M16,40 h32" stroke-width="2.4"/><path d="M32,2 L40,16 L24,16 Z" fill="#2F5E48"/>'), trap: oe('<rect x="10" y="22" width="44" height="30" rx="3" fill="#A07A50"/><path d="M10,22 L32,10 L54,22" fill="#7A5434"/><path d="M22,22 v30 M42,22 v30" stroke-width="2.4"/><circle cx="32" cy="40" r="4" fill="#E06A3A"/>'), tannery: oe('<path d="M8,30 L32,12 L56,30 Z" fill="#5F7D36"/><rect x="12" y="28" width="40" height="26" fill="#7A5434"/><ellipse cx="32" cy="46" rx="12" ry="6" fill="#8A5A36"/><path d="M24,38 C28,34 36,34 40,38" stroke="#E8D2B0" stroke-width="3"/>'), cookhouse: oe('<path d="M8,30 L32,12 L56,30 Z" fill="#6B4A30"/><rect x="12" y="28" width="40" height="26" fill="#A07A50"/><path d="M22,40 C22,52 42,52 42,40 Z" fill="#3A3A42"/><path d="M22,40 h20" stroke="#C2406A" stroke-width="4"/><path d="M28,24 C26,20 30,18 28,14 M36,24 C34,20 38,18 36,14" stroke="#9AA4AE" stroke-width="2.4"/>'), charcoal: oe('<path d="M6,50 C14,24 50,24 58,50 Z" fill="#6A5A48"/><path d="M14,50 C20,36 44,36 50,50" fill="#3A3A42"/><path d="M26,24 C24,18 30,16 28,10 M38,26 C36,20 42,18 40,12" stroke="#9AA4AE" stroke-width="2.6"/><circle cx="32" cy="46" r="3" fill="#FF8A3A" stroke="none"/>'), smelter: oe('<path d="M18,54 L22,20 L42,20 L46,54 Z" fill="#8B8A80"/><rect x="20" y="12" width="24" height="10" rx="2" fill="#6A6A60"/><path d="M26,40 h12 v10 h-12 Z" fill="#FF8A3A"/><path d="M46,46 h10" stroke="#B87333" stroke-width="5"/>'), fwd: oe('<rect x="12" y="26" width="40" height="24" fill="#7A5434"/><path d="M8,28 L32,12 L56,28 Z" fill="#5F7D36"/><path d="M12,50 L10,58 M52,50 L54,58 M32,50 L32,58" stroke-width="4"/><circle cx="32" cy="38" r="5" fill="#FFC93C"/>'), hunter: oe('<circle cx="32" cy="24" r="10" fill="#E9AD84"/><path d="M14,18 C20,16 44,16 50,18 L44,14 C40,6 24,6 20,14 Z" fill="#6B4A30"/><path d="M14,58 L18,38 C20,32 44,32 46,38 L50,58" fill="#3F6A3A"/>'), miner: oe('<circle cx="32" cy="26" r="10" fill="#D9A07A"/><path d="M20,22 C20,10 44,10 44,22 Z" fill="#B87333"/><circle cx="32" cy="15" r="3" fill="#FFE9A0"/><path d="M14,58 L18,40 C20,34 44,34 46,40 L50,58" fill="#5B4A3A"/>'), picker: oe('<circle cx="30" cy="22" r="10" fill="#EFB48C"/><path d="M20,20 C18,8 42,8 40,20 C44,26 42,32 40,34 L20,34 C18,30 16,26 20,20 Z" fill="#8A4A26"/><circle cx="30" cy="24" r="8" fill="#EFB48C"/><path d="M14,58 L18,40 C20,34 40,34 42,40 L46,58" fill="#EDE6D9"/><circle cx="50" cy="44" r="5" fill="#5B3FA8"/>'), stars: oe('<path d="M32,8 L37,24 L54,24 L40,34 L45,50 L32,40 L19,50 L24,34 L10,24 L27,24 Z" fill="#FFD24A"/>') }, z2 = { log_oak: Mt.logOak, plank_oak: Mt.plankOak, log_spruce: Mt.logSpruce, plank_spruce: Mt.plankSpruce, hide: Mt.hide, antler: Mt.antler, berry: Mt.berry, jam: Mt.jam, leather: Mt.leather, coal: Mt.coal, ore: Mt.ore, ingot: Mt.ingot, tusk: Mt.tusk }, Zl = { pine: Mt.treePine, birch: Mt.treeBirch, oak: Mt.treeOak, spruce: Mt.treeSpruce }, hi = (a) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="#2A1A10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${a}</g></svg>`, Qt = { lumberjack: it.axe, wool: ue.wool, fur: ue.fur, daily: ue.daily, crystal: ue.crystal, paw: ue.paw, logBirch: hi('<path d="M10,26 C10,20 14,18 20,18 L46,18 L46,44 L20,44 C14,44 10,42 10,36 Z" fill="#F2EDE2"/><path d="M18,23 h6 M28,27 h8 M16,34 h5 M30,38 h7 M38,22 h4" stroke-width="3.6"/><ellipse cx="46" cy="31" rx="9" ry="13" fill="#F4CF8E"/><ellipse cx="46" cy="31" rx="4" ry="6" fill="none" stroke-width="2.4"/>'), plankBirch: hi('<g transform="rotate(-12 32 30)"><rect x="8" y="16" width="48" height="11" rx="3" fill="#F3DFB6"/><rect x="8" y="33" width="48" height="11" rx="3" fill="#E6CB98"/></g>'), yarn: hi('<circle cx="30" cy="32" r="19" fill="#E0644F"/><path d="M14,26 C24,22 38,24 47,32 M13,36 C24,30 38,34 46,42 M22,15 C30,24 32,38 28,50 M34,14 C40,24 42,36 38,48" stroke-width="2.6"/><path d="M47,40 C54,44 56,50 52,56" stroke-width="3"/>'), smoked: hi('<path d="M30,22 C42,18 52,28 48,40 C44,50 30,52 22,46 C14,40 16,26 30,22 Z" fill="#9A4A2C"/><path d="M24,34 C28,30 36,30 40,34" stroke="#F2B080" stroke-width="2.6"/><path d="M46,42 L56,52" stroke-width="6"/><path d="M46,42 L56,52" stroke="#FFF3DC" stroke-width="2.4"/><path d="M20,16 C16,12 22,8 18,4 M30,14 C26,10 32,6 28,2" stroke="#9AA4AE" stroke-width="2.6"/>'), club: hi('<path d="M14,54 L34,26" stroke-width="9"/><path d="M14,54 L34,26" stroke="#A07A50" stroke-width="4"/><path d="M30,24 C30,12 44,6 52,12 C60,18 56,32 44,34 C36,35 30,31 30,24 Z" fill="#6B4A30"/><path d="M28,32 L36,38" stroke="#E0B060" stroke-width="4"/>'), shears: hi('<path d="M20,44 L46,12" stroke-width="6"/><path d="M20,44 L46,12" stroke="#D6DDE4" stroke-width="2.6"/><path d="M44,44 L18,12" stroke-width="6"/><path d="M44,44 L18,12" stroke="#D6DDE4" stroke-width="2.6"/><circle cx="18" cy="50" r="7" fill="#C46A34"/><circle cx="46" cy="50" r="7" fill="#C46A34"/><circle cx="32" cy="28" r="2.6" fill="#2A1A10"/>'), mouflon: hi('<ellipse cx="32" cy="38" rx="15" ry="17" fill="#B98A5E"/><ellipse cx="32" cy="46" rx="8" ry="7" fill="#E9D3B0"/><circle cx="26" cy="34" r="2.4" fill="#2A1A10"/><circle cx="38" cy="34" r="2.4" fill="#2A1A10"/><path d="M20,26 C8,22 6,38 16,40 C20,40 20,34 16,34" fill="#E6D3B0"/><path d="M44,26 C56,22 58,38 48,40 C44,40 44,34 48,34" fill="#E6D3B0"/>'), chest: hi('<path d="M10,30 L54,30 L54,52 L10,52 Z" fill="#B87333"/><path d="M10,30 C10,18 20,14 32,14 C44,14 54,18 54,30 Z" fill="#D08A44"/><path d="M10,30 L54,30" /><rect x="28" y="26" width="8" height="10" rx="2" fill="#FFD24A"/><path d="M18,16 L18,52 M46,16 L46,52" stroke="#7A4A22" stroke-width="3"/>'), lodge: hi('<path d="M8,32 L32,12 L56,32 Z" fill="#6B4A30"/><rect x="13" y="30" width="38" height="24" fill="#8A5A36"/><rect x="27" y="38" width="10" height="16" fill="#5B3D27"/><path d="M22,8 C20,2 26,2 24,8 M42,8 C44,2 38,2 40,8" stroke="#E6D3B0"/><path d="M24,10 L32,16 L40,10" stroke="#E6D3B0" stroke-width="3"/>'), spinning: hi('<circle cx="24" cy="30" r="16" fill="#E8C99A"/><circle cx="24" cy="30" r="3" fill="#2A1A10"/><path d="M24,14 L24,46 M8,30 L40,30 M13,19 L35,41 M35,19 L13,41" stroke-width="2"/><path d="M24,46 L18,58 M24,46 L32,58 M40,40 L52,40 L52,58" stroke-width="3.4"/><circle cx="52" cy="34" r="5" fill="#F2E6CF"/>'), warehouse2: hi('<path d="M6,28 L32,8 L58,28 Z" fill="#5F7D36"/><rect x="10" y="26" width="44" height="28" fill="#7A5434"/><rect x="24" y="34" width="16" height="20" fill="#5B3D27"/><rect x="28" y="16" width="8" height="7" fill="#7FD3F7"/><path d="M48,8 L54,8 L51,2 Z" fill="#FFD24A"/>'), cashier: hi('<rect x="10" y="36" width="44" height="18" rx="3" fill="#A07A50"/><circle cx="32" cy="20" r="10" fill="#EFB48C"/><path d="M24,16 C24,8 40,8 40,16" fill="#6B4A30"/><path d="M27,24 C30,27 34,27 37,24" /><circle cx="46" cy="32" r="6" fill="#FFC93C"/>'), porter: hi('<circle cx="24" cy="18" r="9" fill="#EFB48C"/><path d="M14,58 L16,34 C16,28 32,28 32,34 L34,58" fill="#4F6B3A"/><rect x="34" y="20" width="22" height="16" rx="2" fill="#C98A4B"/><rect x="36" y="38" width="20" height="14" rx="2" fill="#B5652E"/>'), path: hi('<path d="M20,58 C24,44 40,38 36,26 C33,18 40,10 46,6" stroke="#C9A06A" stroke-width="10"/><path d="M12,30 C8,22 18,16 22,24" fill="#6CB444"/><path d="M48,44 C56,38 60,50 52,52" fill="#6CB444"/>') }, N2 = { log_pine: it.log, plank_pine: it.plank, meat: it.meat, log_birch: Qt.logBirch, plank_birch: Qt.plankBirch, wool: Qt.wool, yarn: Qt.yarn, fur: Qt.fur, smoked_meat: Qt.smoked, meat_smoked: Qt.smoked, ...z2 }, ia = (a) => N2[a] ?? it.log;
function Ji(svg, h = 1.1, size = 0.66) {
  return campTimberSign40("stock", h * 0.86, size * 1.5, svg);
}
function campLodgeFloor232(x, z) {
  let p = Oe.lodge;
  return CAMP_START_FLOOR_238.offsetAt(p.x - x, p.z - z);
}
function campLodgeArt232() {
  let b = new CampTimberBatch(), attr = [], native = b.face, h = campLodgeFloor232, seed = 481988, m = [0, 0, 0, 0], rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, tag = (k, a) => m = [k, a, rand() * 8, rand() * 8];
  b.face = function(pa,pb,pc,rgb,dye) {
    native.call(this,pa,pb,pc,rgb,dye);
    for (let n = 0; n < 3; n++) attr.push(m[0],m[1],m[2],m[3]);
  };
  let B3 = (x, y, z, w, H, d, c, k = 0, a = 0) => {
    tag(k, a), b.box(x, y, z, w, H, d, c);
  }, logs = ["#876143", "#916746", "#a27851", "#987150", "#795b43", "#a07856"], stones = ["#858071", "#81796b", "#6e7062", "#8b877a", "#958a76"], shingles = ["#807368", "#766b61", "#8a7a6a", "#6b6259", "#7c6b5d", "#70675b"], cx2 = -0.305, span = 1.4, depth = 1.18, front = 1.212;
  function stone(x, z, rx2, rz, H) {
    tag(1, 0);
    let n = 8, L = [], U = [], M = [], gy = h(x, z), s = rand() * 6.283;
    for (let i = 0; i < n; i++) {
      let a = i * 6.283185307 / n + s, r = 0.89 + rand() * 0.19, dx2 = Math.cos(a) * rx2 * r, dz = Math.sin(a) * rz * r;
      L.push([x + dx2, h(x + dx2, z + dz) - 0.024, z + dz]), M.push([x + dx2, gy + H * 0.49, z + dz]), U.push([x + dx2 * 0.77, gy + H * (0.93 + rand() * 0.09), z + dz * 0.75]);
    }
    for (let i = 0; i < n; i++) {
      let j = (i + 1) % n, col = stones[(i + (x > 0 ? 1 : 2)) % 5];
      b.quad(L[i], L[j], M[j], M[i], col, 0.81), b.quad(M[i], M[j], U[j], U[i], col), b.face([x, gy + H, z], U[j], U[i], col, 1.09);
    }
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 7; i++) stone(cx2 + s * span, -1.14 + i * 0.38, 0.194, 0.227, 0.1 + rand() * 0.048);
    for (let i = 0; i < 10; i++) {
      let x = cx2 - span + i * (2 * span / 9);
      s === 1 && Math.abs(x + 0.065) < 0.47 || stone(x, s * depth, 0.172, 0.2, 0.097 + rand() * 0.045);
    }
  }
  B3(cx2, 0.742, -depth, 2.78, 1.39, 0.103, "#6e523d", 0, 1);
  for (let s of [-1, 1]) B3(cx2 + span * s, 0.739, -0.015, 0.109, 1.38, 2.31, "#69503a", 0, 1);
  let door = -0.074, D = 0.373, win = [cx2 - 0.965, cx2 + 0.982];
  for (let i = 0; i < 8; i++) {
    let Y = 0.145 + i * 0.171, R = 0.099, co2 = logs[i % 6];
    tag(0, 0), campCookRod35(b, [cx2 - span - 0.074, Y, -depth], [cx2 + span + 0.081, Y, -depth], R, R, co2, 8);
    for (let s of [-1, 1]) {
      let x = cx2 + s * span;
      tag(0, 2), campCookRod35(b, [x, Y, -depth - 0.074], [x, Y, depth + 0.06], R, R * 0.986, logs[(i + (s > 0 ? 2 : 1)) % 6], 8);
    }
    let ranges = i === 3 || i === 4 || i === 5 ? [[cx2 - span - 0.05, win[0] - 0.26], [win[0] + 0.26, door - D], [door + D, win[1] - 0.25], [win[1] + 0.25, cx2 + span + 0.058]] : i < 7 ? [[cx2 - span - 0.05, door - D], [door + D, cx2 + span + 0.058]] : [[cx2 - span - 0.05, cx2 + span + 0.058]];
    for (let [x, X] of ranges)
      X < x + 0.039 || (tag(0, 0), campCookRod35(b, [x, Y, depth], [X, Y, depth], R, R, co2, 8));
  }
  for (let i = 0; i < 6; i++) B3(door - 0.315 + i * 0.126, 0.648, front, 0.118, 1.142, 0.089, logs[(i + 2) % 6], 0, 1);
  for (let s of [-1, 1]) B3(door + s * 0.402, 0.693, front + 0.015, 0.1, 1.29, 0.116, "#6e4f39", 0, 1);
  B3(door, 1.315, front + 0.035, 0.912, 0.109, 0.12, "#926947"), B3(door, 0.544, front + 0.086, 0.593, 0.085, 0.045, "#7f573a"), B3(door + 0.238, 0.62, front + 0.108, 0.11, 0.038, 0.032, "#a99466", 3, 0);
  for (let x of win)
    B3(x, 0.815, front + 0.023, 0.536, 0.361, 0.042, "#604e3a"), B3(x, 0.81, front + 0.049, 0.445, 0.282, 0.024, "#b5a583"), B3(x - 0.103, 0.858, front + 0.064, 0.193, 0.177, 9e-3, "#898e72"), B3(x + 0.105, 0.854, front + 0.064, 0.193, 0.173, 9e-3, "#979174"), B3(x, 0.807, front + 0.074, 0.029, 0.315, 0.025, "#73593d", 0, 1), B3(x, 0.805, front + 0.073, 0.462, 0.028, 0.026, "#725b41"), B3(x, 0.619, front + 0.062, 0.57, 0.064, 0.138, "#ae8b63"), B3(x, 1.037, front - 0.027, 0.592, 0.106, 0.165, "#755239");
  B3(door, 0.106, 1.323, 1.17, 0.11, 0.236, "#ab845c"), B3(door, 0.073, 1.507, 1.24, 0.085, 0.168, "#907653");
  for (let x of [door - 0.49, door + 0.49]) stone(x, 1.367, 0.138, 0.146, 0.092);
  let rise = 0.742, half = 1.665, peak = 2.153, z02 = -1.448, z12 = 1.444, roof = (x, z, off = 0) => [cx2 + x, peak - Math.abs(x) / half * rise + off, z];
  for (let side of [-1, 1]) {
    for (let z of [-1.202, 1.228])
      tag(0, 0), b.face(roof(0, z, -0.028), roof(side * 1.46, z, -0.024), [cx2, 1.332, z], "#89694f");
    tag(2, 0), b.quad(roof(0, z02, -0.027), roof(side * half, z02, -0.027), roof(side * half, z12, -0.027), roof(0, z12, -0.027), "#5e564f");
    for (let row = 0; row < 7; row++) {
      let a = side * Math.max(0, half * (row / 7 - 0.027)), c = side * (half * (row + 1) / 7 + 0.011), step = (z12 - z02) / 9;
      for (let i = -1; i < 9; i++) {
        let offset = row % 2 * 0.48 * step, near = Math.max(z02, z02 + i * step + offset + 4e-3), far = Math.min(z12, z02 + (i + 1) * step + offset - 8e-3);
        if (far - near < 0.034) continue;
        let lift = 0.034 + rand() * 0.014, col = shingles[(row * 3 + (i + 1) * 11 + (side > 0 ? 2 : 0)) % 6];
        tag(2, 0), b.quad(roof(a, near, lift), roof(c, near, lift), roof(c, far, lift), roof(a, far, lift), col), b.quad(roof(c, near, lift), roof(c, far, lift), roof(c, far, lift - 0.029), roof(c, near, lift - 0.029), col, 0.73);
      }
    }
    for (let z of [z02 - 0.013, z12 + 0.013])
      tag(0, 0), b.quad(roof(0, z, 0.067), roof(side * half, z, 0.067), roof(side * half, z, -0.081), roof(0, z, -0.081), "#806044");
  }
  B3(cx2, peak + 0.055, 0, 0.109, 0.071, 2.96, "#826951", 2, 2);
  for (let j = 0; j < 6; j++) B3(-1.179, 1.737 + j * 0.082, -0.262, 0.19 + (j === 5 ? 0.059 : 0), 0.075, 0.202 + (j === 5 ? 0.057 : 0), stones[(j + 2) % 5], 1);
  for (let i = 0; i < 13; i++) {
    let x = cx2 + (i < 6 ? -1 : 1) * (1.48 + rand() * 0.2), z = -1.21 + rand() * 2.46, Y = h(x, z);
    if (!(CAMP_START_FLOOR_238.track(Oe.lodge.x - x, Oe.lodge.z - z) < 0.38))
      for (let j = 0; j < 3; j++) {
        let t = rand() * 6.28, dx2 = Math.cos(t) * 0.081, dz = Math.sin(t) * 0.081;
        tag(0, 1), b.face([x + dz * 0.24, Y + 0.012, z - dx2 * 0.24], [x - dz * 0.27, Y + 0.012, z + dx2 * 0.27], [x + dx2, Y + 0.07 + rand() * 0.122, z + dz], ["#738346", "#687940", "#7a8a4d"][j], 0.92);
      }
  }
  let mesh = b.mesh("Hunting lodge · shingle roof, smoked boards and stone footing");
  return mesh.geometry.setAttribute("depotFinish223", new ce(attr, 4)), campDepotFinish223(mesh.material), mesh;
}
function campLodgeYard232() {
  let h = campLodgeFloor232, p = [], alpha = [], index = [], N = 28, rs2 = [0.011, 0.49, 0.8, 1];
  for (let j = 0; j < rs2.length; j++) for (let i = 0; i < N; i++) {
    let t = i * 6.283185307 / N, r = rs2[j] * (1 + 0.045 * Math.sin(i * 1.36) + 0.027 * Math.cos(i * 0.89)), x = -0.29 + 1.87 * Math.cos(t) * r, z = 0.12 + 1.85 * Math.sin(t) * r, raise = 0.055 * Math.exp(-(Math.pow((Math.abs(x + 0.3) - 1.49) / 0.28, 2) + Math.pow((z + 0.35) / 0.88, 2)));
    if (p.push(x, h(x, z) + 0.017 + raise, z), alpha.push([0.76, 0.73, 0.4, 0][j]), j) {
      let u = (j - 1) * N + i, v = (j - 1) * N + (i + 1) % N;
      index.push(u, u + N, v, v, u + N, v + N);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("aLodge232", new ce(alpha, 1)), g.setIndex(index), g.computeVertexNormals();
  let mat = new _s({ color: "#90774e", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-lodge-yard232", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aLodge232;varying float vLodgeA232;varying vec2 vLodgeXZ232;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vLodgeA232=aLodge232;vLodgeXZ232=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vLodgeA232;varying vec2 vLodgeXZ232;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 yd232=vLodgeXZ232;
    float q232=sin(yd232.x*10.+sin(yd232.y*5.)*1.19)*cos(yd232.y*9.+yd232.x*4.);
    float dust232=sin(yd232.x*57.+sin(yd232.y*31.)*2.)*sin(yd232.y*50.-yd232.x*19.);
    float contact232=(1.-smoothstep(.04,.55,length(max(abs(yd232+vec2(.305,0))-vec2(1.40,1.22),0.))))*.28;
    diffuseColor.rgb*=1.+q232*.137+dust232*.10*(1.-smoothstep(.68,1.93,length(fwidth(yd232*56.))))-contact232;
    diffuseColor.a*=vLodgeA232*(.89+q232*.11);
   `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Lodge · packed yard and contact shadows", mesh.receiveShadow = !0, mesh.userData.siteArt224 = !0, mesh;
}
function campLodgeRack232() {
  let n = new rt(), b = new CampTimberBatch(), world = [2.15, 0, 0.57], y = (x, z) => CAMP_START_FLOOR_238.offsetAt(Oe.lodge.x + world[0] + z, Oe.lodge.z + world[2] - x);
  for (let x of [-0.45, 0.45]) {
    let g = y(x, 0);
    b.box(x, (g + 1.45) * 0.5, 0, 0.09, 1.45 - g, 0.1, "#73523a"), b.box(x, g + 0.054, 0, 0.178, 0.117, 0.171, "#80776a");
  }
  b.box(0, 1.36, 0, 1.034, 0.088, 0.094, "#9d764d"), b.box(0, 0.33, 0, 1.005, 0.078, 0.23, "#8a6849");
  for (let i = 0; i < 3; i++) {
    let x = -0.295 + i * 0.294, Y = 1.26;
    campCookRod35(b, [x, Y + 0.114, 0.015], [x, Y - 0.062, 0.015], 0.016, 0.015, "#aaa28b", 6);
    let R = 0.079 + i % 2 * 0.018, H = 0.215 + i * 0.019, ring = [[-0.63, 0], [0.56, 0], [1, -0.46], [0.64, -1], [-0.57, -0.95], [-0.89, -0.49]];
    for (let k = 0; k < ring.length; k++) {
      let [u, v] = ring[k], [U, V] = ring[(k + 1) % ring.length], A = [x + u * R, Y - 0.046 + v * H, 0.054], B3 = [x + U * R, Y - 0.046 + V * H, 0.054];
      b.face([x, Y - 0.046 - H * 0.49, 0.067], A, B3, k % 2 ? "#946346" : "#a37152"), b.quad(A, B3, [B3[0], B3[1], -0.049], [A[0], A[1], -0.052], "#694839");
    }
  }
  return n.rotation.y = Math.PI / 2, n.position.set(...world), n.add(b.mesh("Lodge · wood curing rack")), n;
}
function Q2() {
  let root = new rt(), frontage = new rt(), t = Yi("q:T_Lodge", 4, {}, null);
  t.traverse((o) => {
    o.isMesh && o.name !== "antlers" && o.name !== "chimCap" && (o.visible = !1);
  }), frontage.rotation.y = Math.PI, frontage.add(t, campLodgeArt232(), campLodgeYard232()), root.add(frontage, campLodgeRack232()), root.updateMatrixWorld(!0);
  let box = new Ee();
  t.traverse((o) => {
    o.isMesh && o.userData.mat === "chimCap_mat" && box.expandByObject(o);
  });
  let flue = new Xt();
  return box.isEmpty() ? flue.position.set(1.18, 2.34, 0.26) : flue.position.copy(box.getCenter(new T())).setY(box.max.y + 0.1), flue.userData.anim = "smoke", root.add(flue), root;
}
function campSpindle261(parent, asset) {
  let source = asset.scene.clone(!0);
  source.updateMatrixWorld(!0);
  let bounds = new Ee().setFromObject(source), size = bounds.getSize(new T()), center = bounds.getCenter(new T()), rig = new rt(), scale = 1.25 / size.y;
  rig.name = "Spinning wheel · synchronized treadle drive", rig.scale.setScalar(scale), rig.position.set(-center.x * scale, -bounds.min.y * scale + 0.1, -center.z * scale);
  let meshes = [];
  source.traverse((o) => {
    o.isMesh && meshes.push(o);
  });
  let wheelGeometry;
  for (let o of meshes) {
    let name = o.name, geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
    if (name === "wheel") {
      wheelGeometry = geo;
      continue;
    }
    if (["band", "wool", "flyerArms"].includes(name)) {
      geo.dispose();
      continue;
    }
    let m = o.material.clone();
    m.color && m.color.set(name === "seat" ? "#906744" : name === "legs" ? "#604632" : "#52473b"), m.roughness = 0.91, m.metalness = 0;
    let mesh = new Ft(geo, m);
    mesh.castShadow = mesh.receiveShadow = !0, rig.add(mesh);
  }
  let fly = new rt();
  if (fly.position.set(-0.32, 0.55, 0), rig.add(fly), wheelGeometry) {
    let g = wheelGeometry.index ? wheelGeometry.toNonIndexed() : wheelGeometry, p = g.attributes.position, n = g.attributes.normal, ps3 = [], ns2 = [];
    for (let i = 0; i < p.count; i += 3)
      if (!((p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3 >= 0.15))
        for (let j = 0; j < 3; j++)
          ps3.push(p.getX(i + j) + 0.32, p.getY(i + j) - 0.55, p.getZ(i + j)), n && ns2.push(n.getX(i + j), n.getY(i + j), n.getZ(i + j));
    let out = new ke();
    out.setAttribute("position", new ce(ps3, 3)), ns2.length ? out.setAttribute("normal", new ce(ns2, 3)) : out.computeVertexNormals(), out.computeBoundingSphere();
    let mesh = new Ft(out, pn("#b68a51"));
    mesh.castShadow = mesh.receiveShadow = !0, fly.add(mesh), g !== wheelGeometry && g.dispose(), wheelGeometry.dispose();
  }
  let cylinder = (r3, h, color, x, y, z) => {
    let m = Ke(r3, r3, h, color, 12);
    return m.rotation.x = Math.PI / 2, m.position.set(x, y, z), m;
  }, spindle = new rt();
  spindle.position.set(0.42, 0.72, 0), rig.add(spindle);
  let bobbin = new rt();
  bobbin.position.z = -0.11, spindle.add(bobbin), bobbin.add(cylinder(0.028, 0.22, "#ac7544", 0, 0, 0));
  for (let z of [-0.092, 0.092]) bobbin.add(cylinder(0.054, 0.014, "#ae8050", 0, 0, z));
  let yarn = cylinder(0.042, 0.145, "#edddbd", 0, 0, 0);
  bobbin.add(yarn);
  let flyer = new rt();
  flyer.position.z = -0.11, spindle.add(flyer), flyer.add(cylinder(0.052, 0.018, "#956834", 0, 0, 0.142)), flyer.add(cylinder(0.012, 0.29, "#9b7952", 0, 0, 0.012));
  for (let x of [-0.065, 0.065])
    flyer.add(Dt(se(0.012, 0.012, 0.22, "#9b7952", 3e-3), x, 0, 0));
  flyer.add(Dt(se(0.142, 0.012, 0.012, "#9b7952", 3e-3), 0, 0, -0.116));
  let R = 0.345, r = 0.052, dx2 = 0.74, dy = 0.17, d = Math.hypot(dx2, dy), a = Math.atan2(dy, dx2), off = Math.acos((R - r) / d), points = [], arc = (cx2, cy, r3, start, end, steps) => {
    for (let i = 0; i <= steps; i++) {
      let t = start + (end - start) * i / steps;
      points.push(new T(cx2 + r3 * Math.cos(t), cy + r3 * Math.sin(t), 0.032));
    }
  };
  arc(-0.32, 0.55, R, a + off, a + Math.PI * 2 - off, 28), arc(0.42, 0.72, r, a - off, a + off, 12);
  let pathLength = [], total = [0];
  for (let i = 0; i < points.length; i++)
    pathLength.push(total[0]), total[0] += points[i].distanceTo(points[(i + 1) % points.length]);
  let ps2 = [], norm = [], radial = 5;
  for (let i = 0; i < points.length; i++) {
    let p = points[i], q = points[(i + 1) % points.length], tx2 = q.x - p.x, ty = q.y - p.y, ln2 = Math.hypot(tx2, ty), nx2 = -ty / ln2, ny = tx2 / ln2;
    for (let j = 0; j < radial; j++) {
      let angles = [j / radial * 6.28318530718, (j + 1) / radial * 6.28318530718], verts = [];
      for (let c of [p, q]) for (let ang of angles) {
        let co2 = Math.cos(ang), si2 = Math.sin(ang);
        verts.push([c.x + nx2 * co2 * 6e-3, c.y + ny * co2 * 6e-3, c.z + si2 * 6e-3, nx2 * co2, ny * co2, si2]);
      }
      for (let k of [0, 2, 1, 1, 2, 3])
        ps2.push(...verts[k].slice(0, 3)), norm.push(...verts[k].slice(3));
    }
  }
  let bg2 = new ke();
  bg2.setAttribute("position", new ce(ps2, 3)), bg2.setAttribute("normal", new ce(norm, 3)), bg2.computeBoundingSphere();
  let belt = new Ft(bg2, pn("#634e37"));
  belt.name = "Continuous leather drive belt", rig.add(belt);
  let markers = [];
  for (let i = 0; i < 2; i++) {
    let m = Ke(8e-3, 8e-3, 0.024, "#c7ab7b", 5);
    rig.add(m), markers.push(m);
  }
  let pedal = se(0.54, 0.022, 0.13, "#986838", 7e-3), rod = Ke(0.013, 0.013, 1, "#755639", 6);
  pedal.name = "Hinged treadle", rod.name = "Crank connecting rod", rig.add(pedal, rod);
  let pin = cylinder(0.024, 0.045, "#c4a06a", 0.085, 0, 0.074);
  fly.add(pin);
  let axle = cylinder(0.018, 0.1, "#775b3e", 0, 0, 0.045);
  fly.add(axle);
  let feed = Ke(35e-4, 35e-4, 0.23, "#f1e4ca", 5);
  feed.rotation.z = -0.42, feed.position.set(0.42, 0.87, -0.1), rig.add(feed);
  let state = { fly, bobbin, flyer, yarn, pedal, rod, feed, markers, points, pathLength, total: total[0], phase: 0, spindleAngle: 0, bobbinAngle: 0, beltTravel: 0, velocity: 0, lastProgress: 0, up: new T(0, 1, 0), dir: new T(), quiet: matchMedia("(prefers-reduced-motion: reduce)") };
  Kr(fly, { disposeSources: !0 }), Kr(flyer, { disposeSources: !0 }), Kr(bobbin, { skip: (o) => o === yarn, disposeSources: !0 });
  let moving = /* @__PURE__ */ new Set([fly, spindle, pedal, rod, feed, ...markers]);
  Kr(rig, { skip: (o) => moving.has(o), disposeSources: !0 }), rig.traverse((o) => {
    !o.isMesh || o === yarn || o === feed || (o.material = o.material.clone(), o.material.envMapIntensity = 0.2, o.material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `outgoingLight = min(outgoingLight, diffuseColor.rgb * 1.8 + vec3(0.055));
#include <opaque_fragment>`
      );
    }, o.material.customProgramCacheKey = () => "camp-spindle-wood261");
  }), rig.userData.anim = "spindle261", rig.userData.spindle261 = state, parent.add(rig), campSpindlePose261(rig, 0, null);
}
function campSpindlePose261(rig, dt, game) {
  let s = rig.userData.spindle261;
  if (!s) return;
  let active = !!game?.spinWorking(), progress = active ? Math.max(0, Math.min(1, game.spinProgress)) : 0;
  if (!active && s.settled) return;
  s.settled = !active, dt = Math.max(0, Math.min(0.1, dt));
  let speed = active && !s.quiet.matches ? 6 * (5 / game.spinSec) : 0;
  s.velocity = speed ? speed + (s.velocity - speed) * Math.exp(-dt * 12) : 0;
  let travel = dt * s.velocity;
  s.phase = (s.phase + travel) % (Math.PI * 2), s.fly.rotation.z = s.phase, s.spindleAngle = (s.spindleAngle + travel * (0.345 / 0.052)) % (Math.PI * 2), s.bobbinAngle = (s.bobbinAngle + travel * (0.345 / 0.052) * 0.97) % (Math.PI * 2), s.beltTravel = (s.beltTravel + travel * 0.345) % s.total, s.flyer.rotation.z = s.spindleAngle, s.bobbin.rotation.z = s.bobbinAngle, s.yarn.scale.set(0.34 + 0.66 * progress, 1, 0.34 + 0.66 * progress), s.yarn.visible = active, s.feed.visible = active;
  let cx2 = -0.32 + 0.085 * Math.cos(s.phase), cy = 0.55 + 0.085 * Math.sin(s.phase), px2 = 0.18, py = 0.1, L = 0.54, rodL = 0.46, vx2 = cx2 - px2, vy = cy - py, dist = Math.hypot(vx2, vy), u = (L * L - rodL * rodL + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, L * L - u * u)), qx2 = px2 + u * vx2 / dist - h * vy / dist, qy = py + u * vy / dist + h * vx2 / dist;
  s.pedal.position.set((px2 + qx2) / 2, (py + qy) / 2, 0.12), s.pedal.rotation.z = Math.atan2(qy - py, qx2 - px2), s.rod.position.set((qx2 + cx2) / 2, (qy + cy) / 2, 0.085), s.dir.set(cx2 - qx2, cy - qy, 0), s.rod.scale.y = s.dir.length(), s.dir.normalize(), s.rod.quaternion.setFromUnitVectors(s.up, s.dir);
  for (let i = 0; i < 2; i++) {
    let at = (s.beltTravel + i * s.total * 0.5) % s.total, j = 0;
    for (; j < s.points.length - 1 && s.pathLength[j + 1] < at; ) j++;
    let p = s.points[j], q = s.points[(j + 1) % s.points.length], len = p.distanceTo(q), f = (at - s.pathLength[j]) / len, m = s.markers[i];
    m.position.set(p.x + (q.x - p.x) * f, p.y + (q.y - p.y) * f, p.z), m.rotation.z = Math.atan2(q.y - p.y, q.x - p.x) - Math.PI / 2;
  }
  s.lastProgress = progress;
}
function campSpinningFoot234(b, x, z, ox2, oz, r, H) {
  let terrain = (u, v) => CAMP_START_FLOOR_238.offsetAt(ox2 + u, oz + v), seed = x * 23.5 + z * 14.1, N = 8, O = [], M = [], P = [], pal = ["#747260", "#8e8877", "#8f8170", "#686b5b", "#9b927c"];
  for (let i = 0; i < N; i++) {
    let a = i * Math.PI * 0.25 + seed, ir2 = r * (1 + 0.115 * Math.sin(i * 2.31 + seed)), u = Math.cos(a) * ir2, v = Math.sin(a) * ir2 * 0.96, y = terrain(x + u, z + v);
    O.push([x + u, y - 0.018, z + v]), M.push([x + u, y + H * 0.39, z + v]), P.push([x + u * 0.76, H * (0.91 + 0.1 * Math.sin(i * 3.3 + seed)), z + v * 0.78]);
  }
  for (let i = 0; i < N; i++) {
    let k = (i + 1) % N, c = pal[(i + N) % pal.length];
    b.quad(O[i], O[k], M[k], M[i], c, 0.78), b.quad(M[i], M[k], P[k], P[i], c, 0.94), b.face([x, H, z], P[k], P[i], c, 1.04);
  }
}
function campSpinningVerge234(b) {
  let i = 15125, rnd = () => (i = Math.imul(i, 1664525) + 1013904223 >>> 0) / 4294967296;
  for (let k = 0; k < 19; k++) {
    let x = (k < 10 ? -1 : 1) * (1.27 + rnd() * 0.19), z = -0.91 + rnd() * 0.97, h = (a, c) => CAMP_START_FLOOR_238.offsetAt(10.2 + a, 0.4 + c);
    if (!(CAMP_START_FLOOR_238.track(10.2 + x, 0.4 + z) < 0.45)) {
      k % 6 === 0 && campSpinningFoot234(b, x, z, 10.2, 0.4, 0.068, 0.049);
      for (let j = 0; j < 4; j++) {
        let d = rnd() * Math.PI * 2, u = Math.cos(d), v = Math.sin(d), X = x + u * 0.07, Z = z + v * 0.07, Y = h(x, z);
        b.face([x + v * 0.024, Y + 0.01, z - u * 0.024], [x - v * 0.018, Y + 9e-3, z + u * 0.018], [X, h(X, Z) + 0.062 + rnd() * 0.068, Z], ["#727d48", "#858c55", "#677647"][j % 3]);
      }
    }
  }
}
function campSpinningRack234(spot) {
  let a = new rt(), b = new CampTimberBatch(), finish = [], face = b.face, infeed = spot.id === "spin_in";
  a.name = infeed ? "Прядильня · настил для шерсти" : "Прядильня · настил для пряжи";
  let stamp = [0, 0, 0, 0];
  b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let i = 0; i < 3; i++) finish.push(stamp[0],stamp[1],stamp[2],stamp[3]);
  };
  let box = (x, y, z, w, h, d, c, k = 0, axis = 0) => {
    stamp = [k, axis, x * 6 + z * 2, z * 8 + h * 3], b.box(x, y, z, w, h, d, c);
  }, tint = infeed ? "#627053" : "#966b48", wood = ["#ad8258", "#bd9368", "#aa7c54", "#bd9468", "#a37b55"];
  for (let x of [-0.468, 0.468]) {
    stamp = [1, 0, x * 6, 3];
    for (let z of [-0.45, 0.43]) campSpinningFoot234(b, x, z, spot.x, spot.z, 0.147, 0.121);
    box(x, 0.111, 0, 0.142, 0.101, 1.18, "#705239", 0, 2);
  }
  for (let i = 0; i < 5; i++) {
    let z = -0.47 + i * 0.235;
    box(0, 0.175, z, 1.185, 0.09, 0.23, wood[i]);
    for (let x of [-0.488, 0.488]) box(x, 0.223, z, 0.022, 6e-3, 0.021, "#55544a", 3);
  }
  box(0, 0.104, 0.583, 1.187, 0.095, 0.081, tint), box(0, 0.104, -0.583, 1.187, 0.095, 0.081, tint);
  for (let x of [-0.476, 0.476]) box(x, 0.14, 0.629, 0.109, 0.037, 9e-3, "#c5a677");
  let m = b.mesh("Spinning yard · slatted hardwood and split stone");
  m.geometry.setAttribute("depotFinish223", new ce(finish, 4)), campDepotFinish223(m.material), a.add(m);
  let label = Ji(ia(infeed ? "wool" : "yarn"), 0.89, 0.56);
  label.position.set(0.515, 0, -0.648), a.add(label);
  let soil = campMeatGround228((x, z) => CAMP_START_FLOOR_238.offsetAt(spot.x + x * 0.73, spot.z + z * 0.73));
  return soil.scale.set(0.73, 1, 0.73), a.add(soil), a;
}
function G2() {
  let a = new rt(), b = new CampTimberBatch(), gold = "#b58650", oak = "#795238", end = "#9c7248", pitch = "#514633";
  a.name = "Прядильня · кедровый навес";
  for (let i = 0; i < 11; i++) b.box(0, 0.039, -0.74 + i * 0.153, 2.38, 0.078, 0.147, ["#876349", "#947257", "#8c6950", "#9c7959"][i % 4]);
  b.box(0, 0.028, 0.879, 2.36, 0.057, 0.158, "#886744"), b.box(0, 0.053, 0.818, 2.41, 0.041, 0.077, "#69513a");
  for (let x of [-1.01, -0.34, 0.34, 1.01]) b.box(x, 0.076, 0.835, 0.022, 6e-3, 0.021, "#574d3e");
  campSpinningVerge234(b);
  for (let x of [-1.073, 1.073]) for (let z of [-0.86, 0.119]) {
    let rear = z < 0, h = rear ? 2.16 : 1.88;
    campSpinningFoot234(b, x, z, 10.2, 0.4, 0.164, 0.214), b.box(x, 0.259, z, 0.159, 0.079, 0.161, "#514b41"), b.box(x, (h + 0.25) * 0.5, z, 0.139, h - 0.25, 0.151, oak), b.box(x, h - 0.16, z, 0.151, 0.062, 0.16, end), b.box(x + 0.072, h * 0.52, z + 0.033, 6e-3, h * 0.51, 0.026, "#8b603d", -0.013), campCookRod35(b, [x, 0.61 + h * 0.5, z], [x * 0.75, h - 0.03, z], 0.051, 0.045, end, 5);
  }
  for (let z of [-0.91, 0.132]) b.box(0, z > 0 ? 1.87 : 2.16, z, 2.46, 0.125, 0.141, oak);
  for (let i = 0; i < 5; i++) {
    let x = (i - 2) * 0.49;
    campCookRod35(b, [x, 1.864, 0.36], [x, 2.39, -0.49], 0.041, 0.033, end, 5), campCookRod35(b, [x, 2.39, -0.49], [x, 2.13, -1.03], 0.035, 0.03, end, 5);
  }
  let rows = ["#4b6759", "#547263", "#506a5c", "#5a7664", "#476153", "#637d69"], yz = (side, u) => [
    2.386 - u * (side > 0 ? 0.49 : 0.244),
    -0.485 + u * (side > 0 ? 0.87 : -0.57)
  ];
  for (let s of [-1, 1]) {
    let [exY, exZ] = yz(s, 1), [pY, pZ] = yz(s, 0);
    b.quad([-1.31, exY, exZ], [1.31, exY, exZ], [1.31, pY, pZ], [-1.31, pY, pZ], pitch);
    for (let row = 0; row < 5; row++) for (let i = 0; i < 10; i++) {
      let x02 = Math.max(-1.302, -1.43 + i * 0.28 + row % 2 * 0.14), x12 = Math.min(1.302, -1.43 + (i + 1) * 0.28 + row % 2 * 0.14 - 0.015);
      if (x12 <= x02) continue;
      let [y02, z02] = yz(s, row * 0.2), [y12, z12] = yz(s, row * 0.2 + 0.198), variation = 1 + 0.027 * Math.sin(i * 9.7 + row * 2.9 + s);
      b.quad([x02, y02 + 0.025, z02], [x12, y02 + 0.025, z02], [x12, y12 + 0.037, z12], [x02, y12 + 0.037, z12], rows[(i + row * 2 + (s > 0 ? 1 : 0)) % rows.length], variation), b.quad([x02, y12 + 0.036, z12], [x12, y12 + 0.036, z12], [x12, y12 + 0.011, z12], [x02, y12 + 0.011, z12], "#374f44");
    }
    b.box(0, exY - 0.012, exZ, 2.69, 0.097, 0.1, end);
    for (let x of [-1.326, 1.326]) campCookRod35(b, [x, exY - 0.013, exZ], [x, pY + 0.017, pZ], 0.044, 0.042, gold, 5);
  }
  for (let i = 0; i < 11; i++) b.box(-1.18 + i * 0.235, 2.413, -0.487, 0.228, 0.088, 0.128, i % 3 ? "#8a6546" : "#9b7551");
  b.box(0.74, 0.58, -0.71, 0.78, 0.08, 0.23, end);
  for (let x of [0.46, 0.99]) b.box(x, 0.372, -0.72, 0.085, 0.38, 0.09, oak);
  for (let [i, x] of [0.51, 0.73, 0.96].entries()) {
    let wool = ["#d9b685", "#9b644f", "#70816b"][i];
    campCookRod35(b, [x - 0.025, 0.659, -0.72], [x + 0.025, 0.659, -0.72], 0.053, 0.052, wool, 9), b.box(x, 0.665, -0.72, 0.014, 0.101, 0.101, "#b29270", 0.14 - i * 0.1);
  }
  let bx2 = 0.83, bz = 0.44, rings = 8, n = 12, pt2 = (j, i) => {
    let u = j / rings, ang = i % n * Math.PI * 2 / n, r = 0.154 + 0.069 * u;
    return [bx2 + Math.cos(ang) * r, 0.088 + 0.267 * u, bz + Math.sin(ang) * r];
  };
  for (let j = 0; j < rings; j++) for (let i = 0; i < n; i++)
    b.quad(
      pt2(j, i),
      pt2(j + 1, i),
      pt2(j + 1, i + 1),
      pt2(j, i + 1),
      ["#83623d", "#ac8151", "#967044", "#bd955c"][(j * 2 + i % 3) % 4],
      0.94 + i % 3 * 0.035
    );
  for (let i = 0; i < n; i++) {
    let t = pt2(rings, i), p = pt2(rings, i + 1);
    campCookRod35(b, t, p, 0.017, 0.017, gold, 5);
  }
  for (let [i, [ox2, oz, r]] of [[-0.065, 0.01, 0.095], [0.048, -0.057, 0.105], [0.058, 0.064, 0.092], [-0.014, -6e-3, 0.117]].entries()) {
    let p = (j, k) => {
      let theta = k * Math.PI / 4, d = j ? r * 0.67 : r, turn = d * (0.93 + 0.065 * Math.sin(k * 2.7 + i));
      return [bx2 + ox2 + Math.cos(theta) * turn, 0.355 + j * 0.081 + 0.013 * Math.sin(k * 2 + i), bz + oz + Math.sin(theta) * turn];
    };
    for (let k = 0; k < 8; k++)
      b.quad(p(0, k), p(1, k), p(1, k + 1), p(0, k + 1), i % 2 ? "#e7d6b7" : "#eadbc7"), b.face(p(1, k), [bx2 + ox2, 0.465, bz + oz], p(1, k + 1), "#f2e7d2", 0.93 + k % 4 * 0.036);
  }
  let rocks = ["#756c57", "#898473", "#8d816e", "#777c65", "#a49780"];
  for (let [i, [x, z, w, d]] of [
    [-1.17, -0.77, 0.165, 0.22],
    [-1.16, -0.47, 0.137, 0.16],
    [-1.2, -0.2, 0.172, 0.12],
    [-1.19, 0.28, 0.14, 0.18],
    [-1.14, 0.55, 0.14, 0.18],
    [-1.14, 0.72, 0.15, 0.13],
    [1.18, -0.76, 0.17, 0.19],
    [1.17, -0.53, 0.125, 0.146],
    [1.19, -0.25, 0.148, 0.155],
    [1.18, 0.18, 0.18, 0.16],
    [1.15, 0.45, 0.152, 0.17],
    [1.13, 0.7, 0.14, 0.14],
    [-0.82, -0.82, 0.2, 0.11],
    [-0.42, -0.82, 0.16, 0.12],
    [0.02, -0.86, 0.18, 0.11],
    [0.43, -0.82, 0.185, 0.1],
    [0.82, -0.85, 0.16, 0.14]
  ].entries()) {
    let y = CAMP_START_FLOOR_238.offsetAt(10.2 + x, 0.4 + z), p = (j, k) => {
      let a3 = k * Math.PI / 3, q = j ? 0.71 : 1, warp = 1 + 0.09 * Math.sin(i * 9.1 + k * 7.7);
      return [x + Math.cos(a3) * w * q * warp, y + (j ? 0.087 + 0.026 * Math.sin(i + k * 1.83) : -0.021), z + Math.sin(a3) * d * q * warp];
    };
    for (let k = 0; k < 6; k++)
      b.quad(p(0, k), p(1, k), p(1, k + 1), p(0, k + 1), rocks[(i + k % 3) % rocks.length], 0.85 + k % 4 * 0.06), b.face(p(1, k), [x, y + 0.129 + i % 3 * 8e-3, z], p(1, k + 1), rocks[(i + 2) % rocks.length], 1.03);
  }
  let cloth = b.mesh("Spinning shelter · cedar, wicker and skeins"), mat = cloth.material;
  mat.roughness = 0.92, mat.metalness = 0, mat.customProgramCacheKey = () => "spinning-shelter-fibres222", mat.onBeforeCompile = (sh2) => {
    sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
varying vec3 spinWood222;varying float spinUp222;`).replace("#include <begin_vertex>", `#include <begin_vertex>
spinWood222=position;spinUp222=abs(normal.y);`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 spinWood222;varying float spinUp222;`).replace("#include <color_fragment>", [
      "#include <color_fragment>",
      "vec3 p=spinWood222;",
      "float cedar=step(.16,p.y);",
      "float basket=1.-smoothstep(.185,.24,length(p.xz-vec2(.83,.44)));",
      "float wool=basket*smoothstep(.35,.38,p.y)*(1.-step(.49,p.y));",
      "float topFace222=smoothstep(.53,.83,spinUp222);",
      "float sweep=mix(p.x*.62+p.z*.53,p.z,topFace222);",
      "float phase=sweep*127.+sin(p.x*11.+p.y*7.)*.79+sin(p.y*21.-p.z*8.)*.46;",
      "float nearDetail=1.-smoothstep(.32,1.67,fwidth(phase));",
      "float fibres=(sin(phase)+.35*sin(phase*1.63))*nearDetail;",
      "float rev=.5+.5*sin(p.x*9.9+p.y*5.7+p.z*6.4);",
      "float wet=1.-smoothstep(.07,.31,p.y+rev*.059);",
      "float shade=1.+fibres*(.026+.037*cedar)*(1.-wool)+(.027+.03*cedar)*(rev-.5);",
      "diffuseColor.rgb*=shade*(1.-wet*.17*(1.-wool));"
    ].join(`
`));
  }, a.add(cloth);
  let asset = Js("q:P_SpinWheel");
  return asset && campSpindle261(a, asset), a;
}
function O2() {
  let a = new rt(), t = Yi("q:T_Warehouse2", 4.8, {}, 0.7);
  return t.rotation.y = Math.PI / 2, a.add(t), campStoreShell225(t, !0), a.add(campStoreTrim225(!0)), a;
}
function campWoolMarket233() {
  let root = new rt(), b = new CampTimberBatch(), finish = [], face = b.face;
  root.name = "Шерстяной прилавок";
  let p = Oe.pad_wool, h = (x, z) => CAMP_START_FLOOR_238.offsetAt(p.x + x, p.z + z), boards = ["#a47d52", "#be9465", "#af8658", "#a07850", "#c39b6b", "#b69264"], tim = "#735233", end = "#96704b", moss = "#74785b", metal = "#555a53", seed = 61861, stamp = [0, 0, 0, 0], rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, tag = (k = 0, a = 0) => stamp = [k, a, rand() * 8, rand() * 8];
  b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let i = 0; i < 3; i++) finish.push(stamp[0],stamp[1],stamp[2],stamp[3]);
  };
  let box = (x, Y, z, w, H, d, c, k = 0, a = 0) => {
    tag(k, a), b.box(x, Y, z, w, H, d, c);
  }, beam = (a, c, w, s, n = 7) => {
    tag(0, 2), campCookRod35(b, a, c, w, w * 0.85, s, n);
  };
  function stone(x, z, s, H) {
    let L = [], U = [], Y = h(x, z), yaw = rand() * 6.28;
    for (let i = 0; i < 7; i++) {
      let a = i * 6.283185307 / 7 + yaw, r = s * (0.82 + 0.26 * rand()), u = Math.cos(a) * r, v = Math.sin(a) * r * 0.76;
      L.push([x + u, h(x + u, z + v) - 0.018, z + v]), U.push([x + u * 0.75, Y + H * (0.87 + 0.21 * rand()), z + v * 0.74]);
    }
    for (let i = 0; i < 7; i++) {
      let j = (i + 1) % 7, c = ["#858579", "#746e63", "#98927c", moss][i % 4];
      tag(1), b.quad(L[i], L[j], U[j], U[i], c, 0.82), b.face([x, Y + H, z], U[j], U[i], c, 1.03);
    }
  }
  for (let x of [-0.69, 0.69]) {
    for (let z of [-0.58, 0.56]) stone(x, z, 0.205, 0.124);
    box(x, 0.097, 0, 0.16, 0.13, 1.6, tim, 0, 2);
  }
  for (let i = 0; i < 6; i++) {
    let z = -0.658 + 0.263 * i;
    box(0, 0.1485, z, 1.596, 0.101, 0.256, boards[i]);
    for (let x of [-0.624, 0.624]) box(x, 0.201, z, 0.024, 6e-3, 0.021, metal, 3);
  }
  box(0, 0.09, 0.784, 1.602, 0.074, 0.07, end);
  for (let x of [-0.77, 0.77]) {
    let Y = h(x, -0.763) + 0.081;
    stone(x, -0.763, 0.2, 0.144), box(x, (2.2 + Y) * 0.5, -0.763, 0.121, 2.2 - Y, 0.121, tim, 0, 1), box(x, 0.25, -0.763, 0.13, 0.048, 0.13, metal, 3), beam([x, 1.6, -0.767], [x, 2.14, -0.24], 0.043, end), beam([x, 2.14, -0.94], [x, 2.26, -0.27], 0.052, tim), beam([x, 2.26, -0.27], [x, 2.06, 0.69], 0.048, tim), beam([x * 0.97, 1.86, -0.768], [x * 0.53, 2.11, -0.768], 0.038, end);
  }
  for (let [Y, z] of [[2.115, -0.763], [2.237, -0.272], [2.055, 0.675]]) box(0, Y, z, 1.83, 0.073, 0.086, tim);
  for (let i = 0; i < 4; i++) box(0, 0.48 + i * 0.144, -0.754, 1.41, 0.109, 0.047, boards[(i + 1) % 6]);
  box(0.03, 1.928, 0.676, 1.11, 0.245, 0.066, "#556549");
  for (let y of [1.803, 2.053]) box(0.03, y, 0.68, 1.17, 0.026, 0.076, "#ad865a");
  let Z = 0.719;
  function disk(x, y, r, c) {
    tag();
    for (let i = 0; i < 9; i++) {
      let u = i * 0.6981317, v = (i + 1) * 0.6981317;
      b.face([x, y, Z], [x + r * Math.cos(u), y + r * Math.sin(u), Z], [x + r * Math.cos(v), y + r * Math.sin(v), Z], c);
    }
  }
  for (let [x, y, r] of [[-0.097, 1.93, 0.048], [-0.032, 1.974, 0.056], [0.042, 1.982, 0.062], [0.115, 1.957, 0.059], [0.168, 1.913, 0.046], [0.106, 1.897, 0.052], [0.027, 1.899, 0.054], [-0.046, 1.9, 0.046]]) disk(x, y, r, "#f3e2bb");
  for (let [x, y] of [[-0.18, 1.928], [0.251, 1.928]]) disk(x, y, 0.015, "#c6ab71");
  for (let i = 0; i < 14; i++) {
    let x = (i < 7 ? -1 : 1) * (0.845 + 0.21 * rand()), z = -0.81 + 0.61 * rand(), Y = h(x, z);
    if (!(CAMP_START_FLOOR_238.track(p.x + x, p.z + z) < 0.45)) {
      i % 4 === 0 && stone(x, z, 0.047 + 0.035 * rand(), 0.032);
      for (let j = 0; j < 4; j++) {
        let a = rand() * 6.28, u = Math.cos(a), v = Math.sin(a);
        tag(), b.face([x + v * 0.021, Y + 9e-3, z - u * 0.021], [x - v * 0.018, Y + 9e-3, z + u * 0.018], [x + u * 0.072, Y + 0.079 + rand() * 0.09, z + v * 0.072], ["#6d7843", "#809050", "#8c965d"][j % 3]);
      }
    }
  }
  let body = b.mesh("Wool market · joined boards, fieldstone, trade sign");
  body.geometry.setAttribute("depotFinish223", new ce(finish, 4)), campDepotFinish223(body.material);
  let ground = campMeatGround228(h);
  return ground.name = "Wool market · compacted soil", ground.userData.siteArt224 = !0, root.add(body, campWoolCanvas233(), ground), root;
}
function campWoolCanvas233() {
  let b = new CampTimberBatch(), N = 16, M = 10, at = (i, j, hem = 0) => {
    let u = i / N, v = j / M, z = -0.954 + v * 1.667, peak = v < 0.4 ? 2.187 + v * 0.415 : 2.353 - (v - 0.4) * 0.385, sag = 0.044 * Math.sin(Math.PI * u) * Math.sin(v * Math.PI) + 9e-3 * Math.cos(u * 25.1327) * (1 - 0.4 * v);
    return [1.925 * (u - 0.5), peak - sag - hem, z - hem * 0.18];
  };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    let col = i === 0 || i === N - 1 || j === 0 || j === M - 1 ? "#c6b584" : ["#80906a", "#788766", "#778565", "#839169"][Math.floor(i / 4)];
    b.quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), col, 1);
  }
  for (let i = 0; i < N; i++) {
    let swag = 0.076 + 0.026 * Math.sin(Math.PI * i / 4) ** 2, swag2 = 0.076 + 0.026 * Math.sin(Math.PI * (i + 1) / 4) ** 2;
    b.quad(at(i, M), at(i + 1, M), at(i + 1, M, swag2), at(i, M, swag), "#87916b", 1), b.quad(at(i, M, swag), at(i + 1, M, swag2), at(i + 1, M, swag2 + 0.016), at(i, M, swag + 0.016), "#d7c497", 1);
  }
  let mesh = b.mesh("Wool market · woven green canvas and bound seams"), mat = mesh.material;
  return mat.customProgramCacheKey = () => "camp-wool-canvas233", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec2 vWool233;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vWool233=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 vWool233;`).replace("#include <color_fragment>", `#include <color_fragment>
     vec2 a233=vWool233;
     float fibers233=sin(a233.x*126.)*sin(a233.y*130.);
     float filter233=1.-smoothstep(.66,1.65,length(fwidth(a233*128.)));
     float seam233=pow(.5+.5*cos((a233.x+.9625)*13.056),25.);
     float fade233=sin(a233.x*13.+sin(a233.y*9.))*cos(a233.y*19.+a233.x*5.);
     diffuseColor.rgb*=1.+fibers233*.106*filter233+fade233*.105-.155*seam233;
    `);
  }, mesh;
}
function So(a, t = 1.6) {
  let e = new rt();
  e.add(Dt(se(t, 0.12, t, ne.woodDark, 0.04), 0, 0.06, 0));
  let i = Math.max(2, Math.round(t / 0.4));
  for (let s = 0; s < i; s++) e.add(Dt(se(t - 0.05, 0.08, 0.32, ne.woodLight, 0.03), 0, 0.16, -t / 2 + 0.22 + s * (t - 0.44) / (i - 1)));
  let n = Ji(ia(a), 1.15, 0.7);
  return n.position.set(t / 2 - 0.1, 0, -t / 2), e.add(n), e;
}
function Y2() {
  let a = new rt();
  for (let e = 0; e < 5; e++) {
    let i = se(0.5, 0.06, 1.3, e % 2 ? Ne.woodLight : Ne.wood, 0.02);
    i.rotation.y = 0.1 * (e % 3) - 0.1, a.add(Dt(i, -1.2 + e * 0.6, 0.04, Math.sin(e) * 0.1));
  }
  let t = Ji(Qt.logBirch, 1.3, 0.66);
  return t.position.set(-1.4, 0, -0.9), a.add(t), a;
}
function Hr(a) {
  return Ji(Qt[a] ?? Qt.club, 1.5, 0.75);
}
var W2 = { lodge: Q2, spinning: G2, warehouse2: O2, pad_wool: campWoolMarket233, pad_yarn: () => So("yarn"), pad_fur: () => So("fur"), pad_smoked: () => So("smoked_meat"), path_birch: Y2, cashier_hire: () => Hr("cashier"), porter_hire: () => Hr("porter"), lumberjack2_hire: () => Hr("lumberjack"), sawmill2: () => new rt(), lodge2: () => new rt(), spinning2: () => new rt(), hut2: () => new rt() };
function campTanneryBatch236(name) {
  let b = new CampTimberBatch(), attrs = [], face = b.face, s = [0, 0, 0, 0], seed = 191971, rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, tag = (k = 0, a = 0) => s = [k, a, rand() * 7, rand() * 7];
  return b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let i = 0; i < 3; i++) attrs.push(s[0],s[1],s[2],s[3]);
  }, { b, tag, box: (x, y, z, w, h, d, c, k = 0, a = 0) => {
    tag(k, a), b.box(x, y, z, w, h, d, c);
  }, mesh: () => {
    let m = b.mesh(name);
    return m.geometry.setAttribute("depotFinish223", new ce(attrs, 4)), campDepotFinish223(m.material), m;
  }, rand };
}
function campTanneryDeck236(spot) {
  let root = new rt(), { b, tag, box, mesh } = campTanneryBatch236("Tannery · slatted goods landing"), hide = spot.id === "tan_hide", wood = spot.id === "tan_log", w = spot.hw * 2, pal = hide ? ["#ab825a", "#9f754e", "#b48a60"] : wood ? ["#9d754d", "#ab8157", "#8c6848"] : ["#ba9369", "#a77e54", "#bd936b"], paint = hide ? "#875c4f" : wood ? "#887244" : "#5d7160";
  for (let x of [-w * 0.397, w * 0.397]) {
    tag(1);
    for (let z of [-w * 0.344, w * 0.344]) campSpinningFoot234(b, x, z, spot.x, spot.z, 0.133, 0.108);
    box(x, 0.104, 0, 0.131, 0.11, w - 0.022, "#7f5f42", 0, 2);
  }
  for (let i = 0; i < 5; i++) {
    let z = w * (i / 5 - 0.4);
    box(0, 0.174, z, w - 0.017, 0.092, w / 5 - 9e-3, pal[i % 3]);
    for (let x of [-w * 0.377, w * 0.377]) box(x, 0.224, z, 0.022, 7e-3, 0.019, "#585a4c", 3);
  }
  for (let z of [-w * 0.46, w * 0.46]) box(0, 0.098, z, w - 0.014, 0.077, 0.076, paint);
  root.add(mesh());
  let ico = Ji(ia(hide ? "hide" : wood ? "log_oak" : "leather"), 0.82, 0.51);
  return ico.position.set(w * 0.5 - 0.071, 0, -w * 0.5 - 0.045), ico.rotation.y = wood ? 0.56 : 0.22, root.add(ico), root;
}
function campTannery236() {
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Tannery · slate-green shakes and oak vats");
  root.name = "Кожевня · дубильный двор";
  let p = Oe.tannery, h = (x, z3) => CAMP_START_FLOOR_238.offsetAt(p.x + x, p.z + z3), pallets = ["#a27a54", "#9a7552", "#ae8158", "#a77c54", "#b38b64"], posts = "#795537", metal = "#5b6255", beam = (a, c, r, col) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.93, col, 6);
  };
  for (let x of [-1.26, 1.26]) for (let z3 of [-1.02, 1.04]) {
    let ground2 = h(x, z3);
    tag(1), campSpinningFoot234(b, x, z3, p.x, p.z, 0.201, 0.188), box(x, (1.59 + 0.15 + ground2) * 0.5, z3, 0.15, 1.59 - 0.15 - ground2, 0.154, posts, 0, 1), box(x, 0.226, z3, 0.167, 0.064, 0.167, metal, 3), beam([x, 1.273, z3], [x * 0.68, 1.59, z3], 0.057, pallets[2]);
  }
  for (let i = 0; i < 12; i++) box(0, 0.074, -1.035 + i * 0.19, 2.71, 0.116, 0.183, pallets[i % 5]);
  box(0, 0.057, 1.173, 2.69, 0.082, 0.107, "#866448"), box(0, 0.101, 1.097, 2.73, 0.062, 0.09, posts);
  for (let i = 0; i < 9; i++) {
    box(0, 0.21 + i * 0.146, -1.058, 2.54, 0.141, 0.087, pallets[(i + 2) % 5]);
    for (let x of [-1.18, 1.18]) box(x, 0.225 + i * 0.146, -1.009, 0.022, 0.021, 0.015, metal, 3);
  }
  for (let z3 of [-1.09, 1.07])
    beam([-1.6, 1.54, z3], [0, 2.35, z3], 0.071, pallets[1]), beam([0, 2.35, z3], [1.6, 1.54, z3], 0.071, pallets[1]), box(0, 1.56, z3, 2.74, 0.11, 0.127, posts);
  let roof = ["#566a59", "#607461", "#6d7e68", "#506451", "#657662", "#586a5a"], yz = (s, t) => [s * (0.023 + t * 1.65), 2.348 - t * 0.821];
  for (let s of [-1, 1]) {
    let [x02, y02] = yz(s, 0), [x12, y12] = yz(s, 1);
    tag(0, 2), b.quad([x02, y02, -1.41], [x12, y12, -1.41], [x12, y12, 1.4], [x02, y02, 1.4], "#514b3a");
    for (let i = 0; i < 6; i++) for (let j = 0; j < 12; j++) {
      let z3 = Math.max(-1.392, -1.51 + j * 0.264 + i % 2 * 0.132), Z = Math.min(1.393, -1.51 + (j + 1) * 0.264 + i % 2 * 0.132 - 0.014);
      if (Z - z3 < 0.031) continue;
      let [x, y] = yz(s, i / 6), [X, Y] = yz(s, (i + 1) / 6 + 4e-3), d = (rand() - 0.5) * 0.012, c = roof[(i * 2 + j) % 6];
      tag(0, 2), b.quad([x, y + 0.024 + d, z3], [X, Y + 0.041 + d, z3], [X, Y + 0.041 + d, Z], [x, y + 0.024 + d, Z], c, 1), b.quad([X, Y + 0.041 + d, z3], [X, Y + 0.014 + d, z3], [X, Y + 0.014 + d, Z], [X, Y + 0.041 + d, Z], "#405246");
    }
    box(s * 1.665, 1.531, 0, 0.083, 0.103, 2.84, pallets[0]);
    for (let z3 of [-1.4, 1.4]) beam([0, 2.359, z3], [s * 1.66, 1.568, z3], 0.041, pallets[4]);
  }
  for (let i = 0; i < 9; i++) box(0, 2.397, -1.26 + i * 0.313, 0.154, 0.098, 0.303, pallets[(i + 1) % 5]);
  function tub(x, z3, R, H, ton) {
    let pal = ["#815536", "#926744", "#a7794d", "#986946", "#896043", "#ad8155"], y = 0.136 + H, at = (i, r, Y) => {
      let a = i * Math.PI * 2 / 16;
      return [x + Math.cos(a) * r, Y, z3 + Math.sin(a) * r];
    };
    for (let i = 0; i < 16; i++) {
      let j = i + 1, c = pal[(i + ton) % pal.length];
      tag(0, 1), b.quad(at(i, R * 0.82, 0.136), at(j, R * 0.82, 0.136), at(j, R, y), at(i, R, y), c), b.quad(at(i, R, y), at(j, R, y), at(j, R - 0.035, y + 4e-3), at(i, R - 0.035, y + 4e-3), "#b08c63", 1.03), b.quad(at(i, R - 0.035, y + 4e-3), at(j, R - 0.035, y + 4e-3), at(j, R - 0.043, y - 0.104), at(i, R - 0.043, y - 0.104), "#5e4d38");
      for (let v of [0.255, 0.765]) {
        let r = R * (0.826 + 0.18 * v) + 9e-3, Y = 0.136 + H * v;
        tag(3), b.quad(at(i, r, Y - 0.016), at(j, r, Y - 0.016), at(j, r + 0.011, Y + 0.016), at(i, r + 0.011, Y + 0.016), metal, 0.97);
      }
      tag(3), b.face([x, y - 0.087, z3], at(j, R - 0.041, y - 0.088), at(i, R - 0.041, y - 0.088), ["#62533c", "#64553c", "#64523b", "#61523a"][i % 4], 1);
    }
  }
  tub(0.553, 0.317, 0.374, 0.386, 1), tub(0.676, -0.51, 0.328, 0.349, 3), box(0.21, 0.207, 0.686, 0.29, 0.116, 0.185, "#86623f"), beam([0.823, 0.416, 0.31], [1.032, 0.772, 0.44], 0.027, "#b58b5b");
  let z = 0.474, px2 = -0.589;
  for (let x of [px2 - 0.409, px2 + 0.409])
    box(x, 0.697, z, 0.075, 1.13, 0.075, posts, 0, 1), box(x, 0.2, z, 0.121, 0.093, 0.171, metal, 3);
  for (let y of [0.402, 1.222]) box(px2, y, z, 0.891, 0.062, 0.064, pallets[3]);
  let shape = [[-0.12, 0.747], [-0.277, 0.637], [-0.294, 0.551], [-0.147, 0.574], [0, 0.501], [0.148, 0.559], [0.26, 0.535], [0.279, 0.621], [0.139, 0.739], [0.267, 0.913], [0.215, 1.099], [0.091, 1.023], [-0.017, 1.082], [-0.167, 1.024], [-0.241, 1.094], [-0.28, 0.931]], pelt = (i) => {
    let q = shape[i % shape.length];
    return [px2 + q[0], q[1], z + 0.051 + i % 3 * 0.013];
  };
  for (let i = 0; i < shape.length; i++)
    if (tag(3), b.face([px2, 0.788, z + 0.072], pelt(i), pelt(i + 1), ["#996546", "#a97450", "#a06a47", "#b17a56"][i % 4], 1), [1, 3, 5, 7, 9, 11, 13, 15].includes(i)) {
      let P = pelt(i), Y = i < 8 ? 0.405 : 1.224, Q = [P[0] + (P[0] - px2) * 0.36, Y, z + 0.066];
      beam(P, Q, 7e-3, "#c8a879");
    }
  box(0, 1.532, 1.138, 0.89, 0.213, 0.057, "#6b4941");
  for (let y of [1.418, 1.646]) box(0, y, 1.139, 0.955, 0.036, 0.068, "#ad845a");
  let sign = [[-0.12, 1.52], [-0.16, 1.464], [-0.06, 1.481], [0, 1.457], [0.075, 1.482], [0.151, 1.461], [0.121, 1.529], [0.154, 1.582], [0.052, 1.566], [0, 1.595], [-0.056, 1.566], [-0.151, 1.584]];
  tag();
  for (let i = 0; i < sign.length; i++) {
    let a = sign[i], c = sign[(i + 1) % sign.length];
    b.face([0, 1.53, 1.174], [...a, 1.174], [...c, 1.174], "#dfc297");
  }
  for (let i = 0; i < 18; i++) {
    let x = (i < 9 ? -1 : 1) * (1.37 + rand() * 0.24), z3 = -1.18 + rand() * 1.08, Y = h(x, z3);
    if (!(CAMP_START_FLOOR_238.track(p.x + x, p.z + z3) < 0.39)) {
      i % 5 === 0 && (tag(1), campSpinningFoot234(b, x, z3, p.x, p.z, 0.068, 0.044));
      for (let j = 0; j < 4; j++) {
        let a = rand() * Math.PI * 2, u = Math.cos(a), v = Math.sin(a);
        tag(), b.face([x + v * 0.022, Y + 0.013, z3 - u * 0.022], [x - v * 0.018, Y + 0.013, z3 + u * 0.018], [x + u * 0.079, Y + 0.075 + rand() * 0.083, z3 + v * 0.079], ["#78844b", "#879055", "#6c7c46"][j % 3]);
      }
    }
  }
  let ground = campMeatGround228((x, z3) => h(x * 1.23, z3 * 1.15));
  return ground.scale.set(1.23, 1, 1.15), ground.userData.siteArt224 = !0, root.add(mesh(), ground), root;
}
function campPreserves237() {
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Preserves · terracotta, timber, copper");
  root.name = "Вареньеварня · ягодный двор";
  let p = Oe.jam, h = (x, z) => CAMP_START_FLOOR_238.offsetAt(p.x + x, p.z + z), wood = ["#8a6141", "#a47850", "#b38559", "#a87b52", "#af835b"], stone = ["#817a6a", "#918678", "#a59682", "#746e65", "#888074"], beam = (a, c, r, C) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.91, C, 6);
  };
  for (let x of [-1.285, 1.285]) for (let z of [-1.043, 1.03])
    tag(1), campSpinningFoot234(b, x, z, p.x, p.z, 0.204, 0.194), box(x, 0.912, z, 0.174, 1.463, 0.168, "#775135", 0, 1), box(x, 0.235, z, 0.192, 0.054, 0.182, "#5b5b50", 3), beam([x, 1.188, z], [x * 0.67, 1.64, z], 0.059, wood[2]);
  for (let i = 0; i < 11; i++) box(0, 0.079, -1.032 + i * 0.206, 2.71, 0.117, 0.197, wood[i % 5]);
  box(0, 0.049, -1.136, 2.69, 0.079, 0.151, "#86674a"), box(0, 0.078, -1.068, 2.76, 0.111, 0.08, "#73553e");
  for (let i = 0; i < 8; i++) box(0, 0.243 + i * 0.165, 1.037, 2.61, 0.15, 0.089, wood[(i + 2) % 5]);
  for (let x of [-1.31, 1.31])
    box(x, 1.666, 0, 0.147, 0.144, 2.49, "#7c5539", 0, 2), beam([x, 1.587, -1.24], [x, 1.587, 1.24], 0.07, wood[1]);
  for (let z of [-1.26, 1.26])
    beam([-1.6, 1.568, z], [0, 2.474, z], 0.054, wood[2]), beam([0, 2.474, z], [1.6, 1.568, z], 0.054, wood[2]);
  for (let z of [-1.248, 1.228]) {
    let front = z < 0;
    box(0, 1.65, z, 2.77, 0.158, 0.121, "#805d42", 0, 2);
    for (let i = 0; i < 15; i++) {
      let x = (i - 7) * 0.178, w = 0.166, top = 2.439 - Math.abs(x) * 0.555;
      front && Math.abs(x) < 0.31 ? (top > 2.161 && box(x, (top + 2.151) * 0.5, z, w, top - 2.151, 0.07, i % 2 ? "#b98b60" : "#a97c53", 0, 1), box(x, 1.744, z, w, 0.135, 0.07, i % 2 ? "#b6885d" : "#ac8058", 0, 1)) : top > 1.714 && box(x, (top + 1.714) * 0.5, z, w, top - 1.714, 0.072, ["#af8157", "#a47750", "#bd9065", "#b18458"][i % 4], 0, 1);
    }
    let zz = z + (z < 0 ? -0.048 : 0.048);
    if (beam([-1.24, 1.677, zz], [0, 2.413, zz], 0.037, "#916648"), beam([0, 2.413, zz], [1.24, 1.677, zz], 0.037, "#916648"), front) {
      box(0, 1.991, z + 0.02, 0.595, 0.36, 0.064, "#66513f");
      for (let x of [-0.298, 0.298]) box(x, 1.983, z - 0.06, 0.067, 0.375, 0.069, "#8e653f", 0, 1);
      for (let y of [1.804, 2.173]) box(0, y, z - 0.058, 0.664, 0.066, 0.094, "#bd9467");
      for (let i = 0; i < 5; i++)
        box(0, 1.837 + i * 0.068, z - 0.054, 0.538, 0.036, 0.075, i % 2 ? "#a98058" : "#99724f"), box(0, 1.841 + i * 0.068, z - 0.096, 0.546, 0.014, 0.026, "#bf956d");
      for (let x of [-1.2, 1.2]) box(x, 1.57, z - 0.078, 0.032, 0.029, 0.015, "#9b7955", 3);
    }
  }
  for (let x of [-1.322, 1.322]) {
    for (let i = 0; i < 7; i++) {
      let z = 0.523 + i * 0.103;
      box(x, 0.502, z, 0.072, 0.732, 0.095, ["#a77b54", "#98714e", "#af835a"][i % 3], 0, 1);
    }
    box(x, 0.891, 0.822, 0.111, 0.075, 0.775, "#896248", 0, 2), box(x, 0.233, 0.82, 0.096, 0.073, 0.731, "#74553e", 0, 2), beam([x, 0.914, 0.52], [x, 1.609, 1.055], 0.047, "#a78059");
  }
  for (let x of [-1.22, 1.22]) for (let i = 0; i < 6; i++) {
    let z = -0.9 + i * 0.337 + (rand() - 0.5) * 0.045;
    tag(1), campSpinningFoot234(b, x, z, p.x, p.z, 0.187 + rand() * 0.04, 0.078 + rand() * 0.051);
  }
  for (let i = 0; i < 7; i++) {
    let x = -1.173 + i * 0.39 + (rand() - 0.5) * 0.049;
    tag(1), campSpinningFoot234(b, x, 1.023, p.x, p.z, 0.172 + rand() * 0.03, 0.082 + rand() * 0.043);
  }
  for (let x of [-0.6, 0, 0.6])
    tag(1), campSpinningFoot234(b, x, -1.207, p.x, p.z, 0.286, 0.063 + rand() * 0.029);
  for (let i = 0; i < 20; i++) {
    let x = (rand() - 0.5) * 2.65, z = -1.245 - rand() * 0.213;
    i % 3 === 0 && (tag(1), campSpinningFoot234(b, x, z, p.x, p.z, 0.035 + rand() * 0.03, 0.02 + rand() * 0.019));
  }
  for (let i = 0; i < 6; i++) {
    let x = -1.131 + i * 0.45, y = h(x, -1.139);
    box(x, y + 0.075, -1.14, 0.074, 0.017, 0.041, "#967351");
  }
  let tiles = ["#9d5a48", "#ad6950", "#925345", "#a7624c", "#b36c50", "#965445"], ridge = (s, t) => [s * (0.014 + t * 1.63), 2.474 - 0.886 * t];
  for (let s of [-1, 1]) {
    let [x, y] = ridge(s, 0), [X, Y] = ridge(s, 1);
    tag(), b.quad([x, y, -1.32], [X, Y, -1.32], [X, Y, 1.32], [x, y, 1.32], "#604837"), box(s * 1.646, 1.581, 0, 0.078, 0.095, 2.665, "#7f5739", 0, 2);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 12; j++) {
      let [x3, y3] = ridge(s, i / 7), [X3, Y3] = ridge(s, (i + 0.99) / 7 + 8e-3), z = Math.max(-1.322, -1.44 + j * 0.241 + i % 2 * 0.12), Z3 = Math.min(1.322, -1.44 + (j + 1) * 0.241 + i % 2 * 0.12 - 0.012);
      if (Z3 - z < 0.035 || s > 0 && X3 > 0.675 && x3 < 1.03 && z < -0.35 && Z3 > -0.739) continue;
      let d = (rand() - 0.5) * 0.019, c = tiles[Math.floor(rand() * tiles.length)];
      tag(1), b.quad([x3, y3 + 0.02 + d, z], [X3, Y3 + 0.042 + d, z], [X3, Y3 + 0.042 + d, Z3], [x3, y3 + 0.02 + d, Z3], c), b.quad([X3, Y3 + 0.042 + d, z], [X3, Y3 + 0.02 + d, z], [X3, Y3 + 0.02 + d, Z3], [X3, Y3 + 0.042 + d, Z3], "#6d4336");
    }
  }
  for (let i = 0; i < 10; i++) box(0, 2.508, -1.194 + i * 0.266, 0.154, 0.087, 0.257, ["#ad7653", "#aa7050", "#b17a55"][i % 3]);
  let fl2 = (x, z) => [x, 2.517 - (x - 0.014) * 0.543, z];
  tag(3);
  for (let [x, X, z, Z3] of [[0.57, 0.755, -0.835, -0.36], [1.052, 1.206, -0.86, -0.344], [0.73, 1.069, -0.857, -0.759], [0.73, 1.1, -0.425, -0.323]])
    b.quad(fl2(x, z), fl2(X, z), fl2(X, Z3), fl2(x, Z3), "#625751", 0.97);
  let fx2 = 0.663, fz = -0.238, Z = fz - 0.392, cy = 0.558, rx2 = 0.252, ry = 0.169, dark = "#51483d", warm = ["#8c8173", "#918373", "#7d746a", "#8e8175", "#9a8b7b"];
  box(fx2, 0.19, fz, 1.018, 0.116, 0.858, stone[1], 1), box(fx2, 0.465, fz + 0.181, 0.879, 0.446, 0.338, dark, 1), box(fx2, 0.425, fz + 0.011, 0.547, 0.376, 0.055, "#3f3831", 1), box(fx2, 0.294, fz - 0.123, 0.538, 0.065, 0.531, "#544b40", 1);
  for (let side of [-1, 1]) {
    box(fx2 + side * 0.366, 0.49, fz - 0.047, 0.211, 0.506, 0.629, "#6f685c", 1);
    for (let row = 0; row < 4; row++) {
      let Y = 0.268 + row * 0.118;
      for (let j = 0; j < 3; j++) {
        let z3 = Z + 0.11 + j * 0.205 + (row % 2 - 0.5) * 0.021;
        box(fx2 + side * 0.46, Y + 0.054, z3, 0.071, 0.105, 0.197, warm[(row + j + (side > 0 ? 1 : 0)) % 5], 1);
      }
      let x02 = fx2 + side * 0.255, x12 = fx2 + side * (0.481 + (rand() - 0.5) * 0.025), xl2 = Math.min(x02, x12), xr2 = Math.max(x02, x12), y = Y + 3e-3, z = Z - 0.018 - 6e-3 * rand(), q = [
        [xl2 + 0.021, y, z],
        [xr2 - 0.02, y + 8e-3, z],
        [xr2, y + 0.028, z],
        [xr2 - 0.01, y + 0.086, z],
        [xr2 - 0.029, y + 0.108, z],
        [xl2 + 0.01, y + 0.105, z],
        [xl2, y + 0.08, z],
        [xl2 + 5e-3, y + 0.024, z]
      ], c = warm[(row * 2 + (side > 0 ? 1 : 0)) % 5];
      tag(1);
      for (let i = 0; i < q.length; i++) {
        let j = (i + 1) % q.length, at = q[i], next = q[j];
        b.face([(xl2 + xr2) * 0.5, y + 0.058, z - 0.025], next, at, c, 1), b.quad(at, next, [next[0], next[1], Z + 0.035], [at[0], at[1], Z + 0.035], c, 0.71);
      }
    }
  }
  for (let i = 0; i < 9; i++) {
    let a = (i + 0.085) * Math.PI / 9, v = (i + 0.945) * Math.PI / 9, z = Z - 0.031 - 8e-3 * rand(), tip = (t, r, z02) => [fx2 + Math.cos(t) * (rx2 + r), cy + Math.sin(t) * (ry + r), z02], c = warm[(i + 2) % 5], ri2 = i === 4 ? 0.109 : 0.078 + i % 2 * 0.012, A = tip(a, 0, z), B4 = tip(v, 0, z), C = tip(v, ri2, z), D = tip(a, ri2, z);
    tag(1), b.quad(A, D, C, B4, c, 1.04), b.quad(A, B4, tip(v, 2e-3, Z + 0.061), tip(a, 2e-3, Z + 0.061), "#554b3d"), b.quad(D, tip(a, ri2, Z + 0.031), tip(v, ri2, Z + 0.031), C, c, 0.81);
  }
  box(fx2, 0.828, fz, 0.899, 0.079, 0.724, "#666058", 1), box(fx2, 0.88, fz, 0.821, 0.034, 0.657, "#494c45", 3);
  for (let i = 0; i < 4; i++) {
    let x = fx2 + (i - 1.5) * 0.094;
    beam([x, 0.312, Z + 0.067], [x + 0.037, 0.359, Z + 0.228], 0.025, "#473a2d");
  }
  for (let i = 0; i < 18; i++) {
    let y = 0.867 + i * 0.112, back = -0.593;
    for (let s of [-1, 1]) box(0.9 + s * 0.098, y, back, 0.187, 0.107, 0.367, ["#996b58", "#81594d", "#a17561", "#8f6554"][(i + (s > 0 ? 1 : 0)) % 4], 1);
    i % 2 === 0 && box(0.9, y, back - 0.184, 0.254, 0.1, 0.015, "#826054", 1);
  }
  box(0.9, 2.868, -0.593, 0.468, 0.121, 0.447, "#786d64", 1), box(0.9, 2.933, -0.593, 0.265, 0.014, 0.233, "#3e3c38", 3);
  let boil = campJamBoil238(0.483, -0.242);
  beam([0.461, 1.091, -0.242], [0.165, 1.53, -0.1], 0.017, "#9b764f");
  let B3 = -0.742, Zb2 = 0.405;
  for (let x of [B3 - 0.42, B3 + 0.42]) for (let z of [Zb2 - 0.225, Zb2 + 0.225]) box(x, 0.387, z, 0.08, 0.507, 0.079, "#6d4d36", 0, 1);
  for (let i = 0; i < 4; i++) box(B3, 0.656, Zb2 - 0.271 + i * 0.175, 1.066, 0.081, 0.172, wood[(i + 1) % 5]);
  box(B3, 0.358, Zb2, 1.009, 0.057, 0.528, "#8e6748");
  for (let [x, z, r, color] of [[-0.97, 0.315, 0.105, "#927369"], [-0.61, 0.55, 0.089, "#a28a75"], [-1.01, 0.557, 0.078, "#666f67"]]) {
    let pt2 = (i, R, y) => [x + Math.cos(i * 0.6283185) * R, y, z + Math.sin(i * 0.6283185) * R];
    for (let i = 0; i < 10; i++)
      tag(1), b.quad(pt2(i, r * 0.69, 0.704), pt2(i + 1, r * 0.69, 0.704), pt2(i + 1, r, 0.784), pt2(i, r, 0.784), color), b.quad(pt2(i, r, 0.784), pt2(i + 1, r, 0.784), pt2(i + 1, r * 0.81, 0.786), pt2(i, r * 0.81, 0.786), "#bea894"), b.face([x, 0.75, z], pt2(i, r * 0.8, 0.781), pt2(i + 1, r * 0.8, 0.781), "#73635c");
  }
  box(-0.71, 1.57, -1.338, 0.66, 0.224, 0.056, "#82514c");
  for (let y of [1.451, 1.69]) box(-0.71, y, -1.345, 0.71, 0.031, 0.067, "#aa7f55");
  for (let [x, y, c] of [[-0.759, 1.586, "#d58f90"], [-0.675, 1.586, "#d5958f"], [-0.721, 1.53, "#c77d81"]]) {
    tag();
    for (let i = 0; i < 9; i++) {
      let a = i * 0.6981317, j = (i + 1) * 0.6981317, R = 0.041;
      b.face([x, y, -1.377], [x + R * Math.cos(j), y + R * Math.sin(j), -1.377], [x + R * Math.cos(a), y + R * Math.sin(a), -1.377], c);
    }
  }
  for (let i = 0; i < 13; i++) {
    let x = (i < 6 ? -1 : 1) * (1.36 + rand() * 0.19), z = 0.42 + rand() * 0.75, Y = h(x, z);
    if (!(CAMP_START_FLOOR_238.track(p.x + x, p.z + z) < 0.43))
      for (let j = 0; j < 4; j++) {
        let a = rand() * 6.28318, u = Math.cos(a), v = Math.sin(a);
        tag(), b.face([x + v * 0.02, Y + 5e-3, z - u * 0.02], [x - v * 0.021, Y + 5e-3, z + u * 0.021], [x + u * 0.075, Y + 0.07 + rand() * 0.067, z + v * 0.075], ["#738147", "#828751", "#778044"][j % 3]);
      }
  }
  let earth = campMeatGround228((x, z) => h(x * 1.26, z * 1.13));
  earth.scale.set(1.26, 1, 1.13), earth.userData.siteArt224 = !0;
  let emb = new CampTimberBatch();
  for (let i = 0; i < 19; i++) {
    let x = fx2 + (i % 6 - 2.5) * 0.064 + (rand() - 0.5) * 0.05, y = 0.323 + Math.floor(i / 6) * 0.029, z = Z + 0.12 + rand() * 0.16, l = 0.021 + 0.04 * rand(), k = 0.014 + 0.014 * rand();
    emb.face([x - l, y, z], [x + l, y + 9e-3, z], [x + l * 0.4, y + k, z - 0.018], ["#854134", "#cc5734", "#e07641", "#f3ae63"][i % 4]);
  }
  let glow = emb.mesh("Preserves · active ember bed");
  return glow.material = new we({ vertexColors: !0, color: "#ffc18c", side: oi, toneMapped: !1 }), glow.castShadow = !1, glow.receiveShadow = !1, glow.visible = !1, glow.userData.siteArt224 = !0, root.userData.preservesHeat237 = glow, root.userData.jamBoil238 = boil, root.add(mesh(), earth, glow, boil.root), jr(root, 0.9, 3, -0.593);
}
function campPreservesHeat237(root, on2, t) {
  let e = root.userData.preservesHeat237;
  if (!e) return;
  e.visible = !!on2;
  let state = root.userData.jamBoil238;
  if (state) {
    let motion = !campPlanMotion60.matches;
    state.u.value = on2 && motion ? t : 0, state.work.value = on2 ? 1 : 0, state.steam.visible = !!on2 && motion;
  }
  if (on2 && e.material) {
    let k = campPlanMotion60.matches ? 1 : 0.92 + 0.075 * Math.sin(t * 7.1) + 0.031 * Math.sin(t * 12.1);
    e.material.color.setRGB(1, 0.74 * k, 0.55 * k);
  }
}
function campJamBoil238(x, z) {
  let root = new rt(), N = 36;
  root.name = "Вареньеварня · медный котёл", root.position.set(x, 0, z);
  let prof = [
    [0, 0.911],
    [0.172, 0.911],
    [0.222, 0.932],
    [0.268, 0.969],
    [0.302, 1.015],
    [0.325, 1.073],
    [0.323, 1.123],
    [0.311, 1.167],
    [0.325, 1.193],
    [0.318, 1.215],
    [0.292, 1.219],
    [0.275, 1.207],
    [0.269, 1.185],
    [0.269, 1.161],
    [0.231, 1.116],
    [0, 1.102]
  ], a = [], n = [], ix2 = [];
  for (let j = 0; j < prof.length; j++) {
    let [r, y] = prof[j], p3 = prof[Math.max(0, j - 1)], q = prof[Math.min(prof.length - 1, j + 1)], dr2 = q[0] - p3[0], dy = q[1] - p3[1], normal = Math.hypot(dr2, dy) || 1;
    for (let i = 0; i < N; i++) {
      let t = i * Math.PI * 2 / N, wobble = 1 + 3e-3 * Math.sin(7 * t + 2 * y) + 23e-4 * Math.cos(11 * t), c = Math.cos(t), s = Math.sin(t);
      if (a.push(c * r * wobble, y, s * r * wobble), n.push(c * dy / normal, -dr2 / normal, s * dy / normal), j) {
        let u3 = i + (j - 1) * N, v = (i + 1) % N + (j - 1) * N;
        ix2.push(u3, u3 + N, v, v, u3 + N, v + N);
      }
    }
  }
  let brass = new ke();
  brass.setAttribute("position", new ce(a, 3)), brass.setAttribute("normal", new ce(n, 3)), brass.setIndex(ix2), brass.computeBoundingSphere();
  let copper = new Ue({ color: "#bd7953", roughness: 0.43, metalness: 0.27, side: oi });
  copper.customProgramCacheKey = () => "camp-hammered-copper238", copper.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vCopper238;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vCopper238=position;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vCopper238;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 cp238=vCopper238;
    float angle238=atan(cp238.z,cp238.x);
    vec2 h238=vec2(angle238*19.1,cp238.y*118.);
    float pix238=1.-smoothstep(.85,2.4,length(fwidth(h238)));
    float taps238=sin(h238.x+cos(h238.y)*.65)*sin(h238.y+sin(h238.x*1.1)*.43);
    float scorch238=1.-smoothstep(.918,1.100,cp238.y+.012*sin(angle238*9.));
    float oxid238=sin(cp238.y*31.+angle238*5.)*sin(angle238*9.-cp238.y*17.);
    float rim238=smoothstep(1.165,1.216,cp238.y);
    diffuseColor.rgb*=1.+.117*taps238*pix238+.064*oxid238-.48*scorch238+.39*rim238;
   `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.21*scorch238-.18*rim238+.068*taps238*pix238,.2,.9);
   `);
  };
  let pot = new Ft(brass, copper);
  pot.name = "Hand-hammered copper", pot.castShadow = pot.receiveShadow = !0, root.add(pot);
  let loops = new CampTimberBatch();
  for (let s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      let pa2 = (t, v) => [s * (0.3 + Math.sin(t) * 0.077), 1.142 + Math.sin(t) * 0.029, Math.cos(t) * 0.072 + v], a3 = i * Math.PI / 9, d = (i + 1) * Math.PI / 9;
      loops.quad(pa2(a3, -9e-3), pa2(d, -9e-3), pa2(d, 9e-3), pa2(a3, 9e-3), "#695144", 0.98);
    }
    for (let z3 of [-0.058, 0.058]) loops.box(s * 0.304, 1.147, z3, 0.035, 0.042, 0.034, "#a46c4c");
  }
  root.add(loops.mesh("Riveted wire handles"));
  let u = { value: 0 }, work = { value: 0 }, liquid = new ke(), p = [0, 1.169, 0], idx = [];
  for (let i = 0; i < N; i++) {
    let t = i * Math.PI * 2 / N;
    p.push(0.27 * Math.cos(t), 1.169, 0.27 * Math.sin(t)), idx.push(0, (i + 1) % N + 1, i + 1);
  }
  liquid.setAttribute("position", new ce(p, 3)), liquid.setIndex(idx), liquid.computeVertexNormals(), liquid.computeBoundingSphere();
  let juice = new Ue({ color: "#681d3b", roughness: 0.29, metalness: 0.015, side: oi });
  juice.customProgramCacheKey = () => "camp-preserves-simmer238", juice.onBeforeCompile = (s) => {
    s.uniforms.jamTime238 = u, s.uniforms.jamWork238 = work, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec2 vJam238;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vJam238=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
    varying vec2 vJam238;uniform float jamTime238,jamWork238;
    vec2 jmHash238(vec2 p){
      vec2 k=vec2(dot(p,vec2(23.61,64.12)),dot(p,vec2(53.35,17.92)));
      return fract(sin(k)*43758.54);
    }`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 p238=vJam238;
    float rt238=length(p238),tt238=jamTime238;
    vec2 cell238=floor(p238*11.);
    vec2 jh238=jmHash238(cell238);
    float phase238=fract(tt238*(.68+jh238.x*.59)+jh238.y);
    vec2 b238=fract(p238*11.)-(.25+.49*jh238);
    float r238=length(b238),aa238=max(fwidth(r238),.009);
    float target238=.045+.239*phase238;
    float pop238=(1.-smoothstep(.73,.98,phase238))*smoothstep(.035,.22,phase238);
    float ring238=(1.-smoothstep(.019,.019+aa238,abs(r238-target238)))*pop238;
    float ripple238=sin(rt238*118.-tt238*11.+p238.x*11.)*sin(p238.y*31.+tt238*2.7);
    float shine238=smoothstep(.57,.98,sin(p238.x*17.+p238.y*8.+ripple238*jamWork238*.45));
    float edge238=smoothstep(.225,.268,rt238);
    diffuseColor.rgb *= 1.+.21*shine238-.31*edge238+.13*ripple238*jamWork238;
    diffuseColor.rgb += vec3(.115,.023,.043)*ring238*jamWork238*(1.-edge238);
   `);
  };
  let surface = new Ft(liquid, juice);
  surface.name = "Jam · simmering liquid", surface.receiveShadow = !0, root.add(surface);
  let pp2 = [], uv = [], tri = [];
  for (let k = 0; k < 2; k++) {
    let d = k * Math.PI * 0.5, c = Math.cos(d), s = Math.sin(d);
    for (let i = 0; i <= 10; i++) for (let j of [0, 1]) {
      let y = i / 10, w = 0.09 + y * 0.067, pos = (j - 0.5) * w * 2;
      if (pp2.push(pos * c + 0.036 * y, 1.17 + y * 0.56, pos * s - (k - 0.5) * 0.036), uv.push(j, y), i && j) {
        let q = k * 22 + i * 2;
        tri.push(q - 2, q - 1, q, q - 1, q + 1, q);
      }
    }
  }
  let mist = new ke();
  mist.setAttribute("position", new ce(pp2, 3)), mist.setAttribute("uv", new ce(uv, 2)), mist.setIndex(tri);
  let smoke = new we({ color: "#e4dad0", transparent: !0, side: oi, depthWrite: !1, opacity: 1 });
  smoke.customProgramCacheKey = () => "camp-steam-ribbon238", smoke.onBeforeCompile = (s) => {
    s.uniforms.jamTime238 = u, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
uniform float jamTime238;varying vec2 vJamSteam238;`).replace("#include <begin_vertex>", `#include <begin_vertex>
    vJamSteam238=uv;
    transformed.x+=.048*sin(uv.y*8.-jamTime238*2.1)*uv.y;
    transformed.z+=.042*cos(uv.y*7.-jamTime238*2.4)*uv.y;
   `), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
uniform float jamTime238;varying vec2 vJamSteam238;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 f238=vJamSteam238;
    float yc238=f238.y;
    float waves238=.5+.5*sin(yc238*23.-jamTime238*5.+sin(f238.x*5.-jamTime238*2.)*1.4);
    float tube238=1.-smoothstep(.07,.5,abs(f238.x-.5-(sin(yc238*8.-jamTime238*2.1)*.16)));
    diffuseColor.a*=.187*tube238*smoothstep(.0,.13,yc238)*(1.-smoothstep(.66,1.,yc238))*mix(.24,1.,waves238);
   `);
  };
  let steam = new Ft(mist, smoke);
  return steam.name = "Preserves · active cauldron steam", steam.visible = !1, steam.castShadow = !1, root.add(steam), { root, u, work, steam };
}
function campPreservesDeck237(spot) {
  let root = new rt(), { b, tag, box, mesh } = campTanneryBatch236("Preserves · marked sorting deck"), fruit = spot.id === "jam_berry", logs = spot.id === "jam_log", w = spot.hw * 2, trim = fruit ? "#894f55" : logs ? "#806842" : "#6f7d61", boards = ["#b38762", "#9d754f", "#be9467", "#ad825a", "#b98d62"];
  for (let x of [-w * 0.402, w * 0.402]) {
    tag(1);
    for (let z of [-w * 0.33, w * 0.36]) campSpinningFoot234(b, x, z, spot.x, spot.z, 0.139, 0.113);
    box(x, 0.116, 0, 0.131, 0.091, w - 0.018, "#805d42", 0, 2);
  }
  for (let i = 0; i < 5; i++) {
    let z = w * (i / 5 - 0.4);
    box(0, 0.175, z, w - 0.013, 0.09, w * 0.2 - 9e-3, boards[i]);
    for (let x of [-w * 0.38, w * 0.38]) box(x, 0.223, z, 0.02, 6e-3, 0.02, "#60574b", 3);
  }
  for (let z of [-w * 0.47, w * 0.47]) box(0, 0.113, z, w - 0.014, 0.095, 0.061, trim);
  root.add(mesh());
  let ico = Ji(ia(fruit ? "berry" : logs ? "log_pine" : "jam"), 0.81, 0.49);
  return ico.position.set(w * 0.5 - 0.052, 0, -w * 0.5 - 0.047), ico.rotation.y = Math.PI + (fruit ? 0.36 : 0.14), root.add(ico), root;
}
function campCoalYard239() {
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Charcoal yard · hand-fired brick and iron");
  root.name = "Угольный двор · лесная печь";
  let p = Oe.charcoal, h = (x, z) => CAMP_START_FLOOR_238.offsetAt(p.x + x, p.z + z), colors = ["#967264", "#966c59", "#815c52", "#a27661", "#8c695a", "#9b6f5c", "#856357"], rock = ["#7b796c", "#8c8576", "#6e6e62", "#928b79", "#888473"], iron = "#575851", front = 0.932, fz = -0.144, N = 30, beam = (a, c, r, C) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.91, C, 6);
  };
  for (let i = 0; i < 18; i++) {
    let t = i * Math.PI / 9, x = Math.cos(t) * 1.045, z = fz + Math.sin(t) * 0.974;
    z > 0.697 && Math.abs(x) < 0.51 || (tag(1), campSpinningFoot234(b, x, z, p.x, p.z, 0.191 + rand() * 0.067, 0.178 + rand() * 0.047));
  }
  let shell = [
    [0.127, 1.002],
    [0.329, 1.032],
    [0.534, 1.016],
    [0.716, 0.973],
    [0.882, 0.904],
    [1.038, 0.802],
    [1.171, 0.673],
    [1.28, 0.511],
    [1.364, 0.331],
    [1.393, 0.148]
  ], point = (idx, a, dr2 = 0, dy = 0) => {
    let [y, r] = shell[idx], warp = 1 + 0.031 * Math.sin(a * 4 + 0.26) + 0.017 * Math.sin(a * 9 + idx * 0.15);
    return [Math.sin(a) * (r + dr2) * warp, y + dy + h(Math.sin(a), fz + Math.cos(a)) * 0.3 * (1 - y / 1.5), fz + Math.cos(a) * (r + dr2) * 0.966 * warp];
  };
  for (let j = 0; j < shell.length - 1; j++) {
    let skip = j < 4 ? 0.415 : 0;
    for (let i = 0; i < N; i++) {
      let k = i * Math.PI * 2 / N, v = (i + 1) * Math.PI * 2 / N, a = k + j % 2 * Math.PI / N, b02 = v + j % 2 * Math.PI / N, near = ((a + b02) * 0.5 + Math.PI) % (Math.PI * 2) - Math.PI;
      if (Math.abs(near) < skip) continue;
      tag(1), b.quad(point(j, a, -0.02), point(j, b02, -0.02), point(j + 1, b02, -0.021), point(j + 1, a, -0.021), "#64594f", 0.9);
      let shift = (rand() - 0.5) * 0.032, c = colors[Math.floor(rand() * colors.length)], A = a + 0.011, B3 = b02 - 0.011, topOffset = -9e-3 + (rand() - 0.5) * 0.016, baseOffset = 0.013 + (rand() - 0.5) * 0.014;
      b.quad(point(j, A, shift, baseOffset), point(j, B3, shift, baseOffset), point(j + 1, B3, shift, topOffset), point(j + 1, A, shift, topOffset), c, 1 - (j < 2 ? 0.13 : 0)), b.quad(point(j + 1, A, shift, topOffset), point(j + 1, B3, shift, topOffset), point(j + 1, B3, -0.024, topOffset + 6e-3), point(j + 1, A, -0.024, topOffset + 6e-3), c, 0.75);
    }
  }
  for (let i = 0; i < 12; i++) {
    let a = i * Math.PI / 6, dx2 = Math.sin(a) * 0.151, dz = Math.cos(a) * 0.146;
    box(dx2 * 0.5, 1.435, fz + dz * 0.5, 0.087, 0.179, 0.104, rock[i % 5], 1);
  }
  box(0, 1.521, fz, 0.334, 0.084, 0.33, "#827765", 1), box(0, 1.567, fz, 0.145, 0.013, 0.155, "#4e4b45", 3);
  let yS = 0.48, rr2 = 0.341, rh2 = 0.238;
  for (let x of [-0.426, 0.426]) {
    box(x, 0.302, 0.777, 0.197, 0.379, 0.391, "#7f7062", 1);
    for (let i = 0; i < 3; i++) box(x + (rand() - 0.5) * 0.026, 0.167 + i * 0.125, front + 0.012, 0.188, 0.107, 0.166, rock[(i + (x > 0 ? 1 : 0)) % 5], 1);
  }
  for (let i = 0; i < 11; i++) {
    let a = (i + 0.075) * Math.PI / 11, z = (i + 0.95) * Math.PI / 11, th2 = i === 5 ? 0.124 : 0.091 + (rand() - 0.5) * 0.026, P = (u, r, d) => [Math.cos(u) * (rr2 + r), yS + Math.sin(u) * (rh2 + r), d];
    tag(1), b.quad(P(a, 0, front + 0.092), P(z, 0, front + 0.092), P(z, th2, front + 0.092), P(a, th2, front + 0.092), i % 3 === 0 ? "#ab9080" : "#90796c", 1), b.quad(P(a, 0, front + 0.092), P(a, 0, front - 0.079), P(z, 0, front - 0.079), P(z, 0, front + 0.092), "#61554c");
  }
  let crown = (u) => yS + rh2 * Math.sqrt(Math.max(0, 1 - (u / 0.348) ** 2)) - 0.01, curve = (x, y) => front - 0.111 - 0.224 * Math.pow(Math.abs(x), 1.6) - 0.185 * Math.max(0, y - 0.67), pt2 = (x, y, depth = 0) => [x, y, curve(x, y) + depth];
  for (let i = 0; i < 26; i++) {
    let x = -0.538 + i * 0.042, X = x + 0.043;
    tag(1), b.quad(pt2(x, crown(x), -0.015), pt2(X, crown(X), -0.015), pt2(X, 0.956, -0.021), pt2(x, 0.956, -0.021), "#675b50", 0.89);
  }
  for (let k = 0; k < 5; k++) for (let i = 0; i < 9; i++) {
    let x = Math.max(-0.537, -0.6 + i * 0.145 + k % 2 * 0.075), X = Math.min(0.556, -0.6 + (i + 1) * 0.145 + k % 2 * 0.075 - 9e-3);
    if (X - x < 0.029) continue;
    let y = 0.522 + k * 0.088, Y = y + 0.081, y02 = Math.max(y + 0.012, crown(x) + 4e-3), y12 = Math.max(y + 0.012, crown(X) + 4e-3);
    if (y02 > Y - 0.013 || y12 > Y - 0.013) continue;
    let c = colors[(i * 2 + k + Math.floor(rand() * 3)) % colors.length], depth = 0.021 + (rand() - 0.5) * 0.013;
    tag(1), b.quad(pt2(x, y02, depth), pt2(X, y12, depth), pt2(X, Y, depth), pt2(x, Y, depth), c, 0.89 + rand() * 0.1), b.quad(pt2(x, Y, depth), pt2(X, Y, depth), pt2(X, Y, -0.012), pt2(x, Y, -0.012), c, 0.79);
  }
  for (let i = 0; i < 4; i++) {
    let xx2 = -0.356 + i * 0.235, zz = 1.103 + (i % 3 - 1) * 0.037;
    tag(1), campSpinningFoot234(b, xx2, zz, p.x, p.z, 0.163 + 0.024 * rand(), 0.059 + 0.024 * rand());
  }
  box(0, 0.224, front - 0.036, 0.696, 0.122, 0.253, "#655f56", 1), box(0, 0.393, front - 0.071, 0.665, 0.31, 0.043, "#3f403a", 3);
  let door = (a) => [rr2 * 0.954 * Math.cos(a), yS + rh2 * 0.94 * Math.sin(a), front - 0.044];
  for (let i = 0; i < 13; i++)
    tag(3), b.face([0, yS, front - 0.044], door((i + 1) * Math.PI / 13), door(i * Math.PI / 13), i % 2 ? "#41413c" : "#3e3d39");
  box(0, 0.485, front - 0.014, 0.625, 0.058, 0.033, iron, 3), box(0.19, 0.49, front + 8e-3, 0.216, 0.031, 0.062, "#7a7467", 3), box(0.292, 0.484, front + 0.041, 0.067, 0.097, 0.031, "#6f695d", 3);
  for (let x of [-0.283, -0.116, 0.116, 0.283]) for (let y of [0.314, 0.495]) box(x, y, front + 8e-3, 0.029, 0.022, 0.021, "#787066", 3);
  box(0, 0.338, front - 0.03, 0.38, 0.092, 0.031, "#393733", 3);
  for (let x of [-0.155, -0.077, 0, 0.077, 0.155]) box(x, 0.337, front + 0.019, 0.022, 0.095, 0.023, "#69635a", 3);
  box(0, 0.287, front + 0.017, 0.408, 0.028, 0.052, iron, 3), box(0, 0.386, front + 0.017, 0.408, 0.027, 0.052, iron, 3), beam([1.088, 0.194, 0.514], [1.252, 1.071, 0.411], 0.026, "#8e7359"), beam([0.985, 0.245, 0.794], [1.223, 0.873, 0.474], 0.022, "#69584a"), box(1.134, 0.891, 0.465, 0.194, 0.041, 0.119, iron, 3);
  for (let i = 0; i < 17; i++) {
    let side = i < 9 ? -1 : 1, x = side * (1.12 + rand() * 0.34), z = -0.868 + rand() * 1.08, Y = h(x, z);
    if (!(CAMP_START_FLOOR_238.track(p.x + x, p.z + z) < 0.44)) {
      i % 4 === 0 && (tag(1), campSpinningFoot234(b, x, z, p.x, p.z, 0.063, 0.028 + rand() * 0.024));
      for (let j = 0; j < 4; j++) {
        let a = rand() * 6.28318, u = Math.cos(a), v = Math.sin(a);
        tag(), b.face([x + v * 0.02, Y + 0.011, z - u * 0.02], [x - v * 0.018, Y + 0.011, z + u * 0.018], [x + u * 0.082, Y + 0.068 + rand() * 0.085, z + v * 0.082], ["#747948", "#838750", "#667541"][j % 3]);
      }
    }
  }
  let heat = new CampTimberBatch();
  for (let i = 0; i < 14; i++) {
    let x = -0.177 + i * 0.025 + (rand() - 0.5) * 0.019, y = 0.306 + 0.017 * rand(), q = front + 0.011, w = 0.014 + 0.018 * rand(), H = 0.031 + 0.022 * rand();
    heat.quad([x - w, y, q], [x + w, y - 6e-3, q], [x + w, y + H, q], [x - w, y + H * 0.79, q], ["#9b5039", "#be6540", "#df8851", "#a55436"][i % 4]);
  }
  let glow = heat.mesh("Charcoal yard · active firebox");
  glow.material.dispose(), glow.material = new we({ vertexColors: !0, color: "#ffd09a", side: oi, toneMapped: !1 }), glow.visible = !1, glow.castShadow = glow.receiveShadow = !1, glow.userData.siteArt224 = !0;
  let earth = campCoalApron240(h), shellMesh = mesh(), plume = campCoalPlume240(fz), m = shellMesh.material, base = m.onBeforeCompile;
  return m.customProgramCacheKey = () => "camp-coal-shell240", m.onBeforeCompile = function(shader, renderer) {
    base.call(this, shader, renderer);
    let at = "diffuseColor.rgb*=1.+pattern223*(1.-isMetal223*.66)-damp223;";
    shader.fragmentShader = shader.fragmentShader.replace(at, at + `

    float foot240=(1.-smoothstep(.10,.34,dp223.y))*.19;
    float under240=smoothstep(.51,.94,dp223.z)*(1.-smoothstep(.17,.67,abs(dp223.x)))
                   *smoothstep(.43,.70,dp223.y)*(1.-smoothstep(.81,1.03,dp223.y));
    float cap240=(1.-smoothstep(.10,.43,length(dp223.xz-vec2(0.,-.144))))*
                 smoothstep(1.19,1.56,dp223.y);
    float weather240=.5+.5*sin(dp223.x*13.+dp223.y*7.)*cos(dp223.z*14.-dp223.y*9.);
    diffuseColor.rgb*=1.-foot240-.31*under240-.21*cap240+.13*(weather240-.5);
  `);
  }, root.add(shellMesh, earth, glow, plume.mesh), root.userData.coalHeat239 = glow, root.userData.coalPlume240 = plume, root;
}
function campCoalHeat239(root, on2, t) {
  let g = root.userData.coalHeat239, plume = root.userData.coalPlume240;
  if (!g) return;
  let calm = campPlanMotion60.matches;
  if (g.visible = !!on2, on2) {
    let k = calm ? 1 : 0.96 + 0.039 * Math.sin(t * 7.7) + 0.022 * Math.cos(t * 10.3);
    g.material.color.setRGB(k, 0.71 * k, 0.5 * k);
  }
  plume && (plume.mesh.visible = !!on2 && !calm, plume.mesh.visible && (plume.clock.value = t));
}
function campCoalApron240(h) {
  let V = [], A = [], I = [], rings = [8e-3, 0.36, 0.67, 0.86, 1];
  for (let j = 0; j < rings.length; j++) for (let i = 0; i < 40; i++) {
    let a = i * 6.283185307 / 40, r = rings[j] * (1 + 0.035 * Math.sin(a * 7) + 0.019 * Math.cos(a * 11)), x = 1.55 * r * Math.cos(a), z = 0.19 + 1.43 * r * Math.sin(a), roll = 0.02 * Math.exp(-Math.pow((Math.hypot(x, z + 0.1) - 1.09) / 0.35, 2)) * (1 - r * 0.62);
    if (V.push(x, h(x, z) + 0.015 + roll, z), A.push([0.82, 0.79, 0.63, 0.31, 0][j]), j) {
      let p = (j - 1) * 40 + i, q = (j - 1) * 40 + (i + 1) % 40;
      I.push(p, p + 40, q, q, p + 40, q + 40);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(V, 3)), g.setAttribute("yardOpacity240", new ce(A, 1)), g.setIndex(I), g.computeVertexNormals();
  let m = new _s({ color: "#8e7d63", transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: oi });
  m.customProgramCacheKey = () => "camp-coal-earth240", m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float yardOpacity240;varying float ay240;varying vec2 qy240;`).replace("#include <begin_vertex>", `#include <begin_vertex>
ay240=yardOpacity240;qy240=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float ay240;varying vec2 qy240;`).replace("#include <color_fragment>", `#include <color_fragment>
   vec2 v240=qy240;
   float c240=sin(v240.x*10.+cos(v240.y*11.))*cos(v240.y*13.-v240.x*2.);
   vec2 dust240=v240*vec2(73.,65.);
   float grit240=sin(dust240.x+cos(dust240.y*.59)*2.)*cos(dust240.y+sin(dust240.x*.47)*1.6);
   float filter240=1.-smoothstep(.65,2.2,length(fwidth(dust240)));
   float edge240=length(v240-vec2(0.,-.104));
   float foot240=(1.-smoothstep(.99,1.25,edge240))*.40;
   float shovel240=exp(-pow(abs(v240.x)*2.7,2.)-pow((v240.y-1.03)*1.79,2.));
   float chips240=pow(max(0.,grit240),6.)*filter240;
   diffuseColor.rgb*=1.+c240*.17+chips240*.145-filter240*.105*grit240-foot240-shovel240*.23;
   diffuseColor.a*=ay240*(.88+.12*c240);
  `);
  };
  let mesh = new Ft(g, m);
  return mesh.name = "Upland yard · ash on tamped soil", mesh.receiveShadow = !0, mesh.castShadow = !1, mesh.userData.siteArt224 = !0, mesh;
}
function campCoalPlume240(z) {
  let pos = [], uv = [], tri = [], clock = { value: 0 }, N = 12;
  for (let k = 0; k < 2; k++) {
    let a = (k + 0.18) * Math.PI * 0.5, c = Math.cos(a), s = Math.sin(a);
    for (let i = 0; i <= N; i++) for (let j of [0, 1]) {
      let y = i / N, w = 0.073 + y * 0.326, d = (j - 0.5) * 2 * w;
      if (pos.push(0.25 * y + d * c, 1.567 + y * 1.74, z - 0.237 * y + d * s), uv.push(j, y), i && j) {
        let q = k * (N + 1) * 2 + i * 2;
        tri.push(q - 2, q - 1, q, q - 1, q + 1, q);
      }
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(pos, 3)), g.setAttribute("uv", new ce(uv, 2)), g.setIndex(tri), g.computeBoundingSphere();
  let m = new we({ color: "#a8a09a", transparent: !0, opacity: 0.88, depthWrite: !1, side: oi });
  m.customProgramCacheKey = () => "camp-coal-world-plume240", m.onBeforeCompile = (s) => {
    s.uniforms.tCoal240 = clock, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
uniform float tCoal240;varying vec2 kCoal240;`).replace("#include <begin_vertex>", `#include <begin_vertex>
      kCoal240=uv;
      transformed.x+=.102*sin(uv.y*9.-tCoal240*1.15)*uv.y;
      transformed.z+=.086*cos(uv.y*6.-tCoal240*1.44)*uv.y;
   `), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
   uniform float tCoal240;varying vec2 kCoal240;
   float hashCoal240(vec2 p){return fract(sin(dot(p,vec2(137.1,299.7)))*41438.56);}
   float noiseCoal240(vec2 p){
    vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hashCoal240(u),hashCoal240(u+vec2(1,0)),f.x),mix(hashCoal240(u+vec2(0,1)),hashCoal240(u+1.),f.x),f.y);
   }`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 d240=kCoal240;
    float q240=noiseCoal240(vec2(d240.x*4.+.22*sin(tCoal240+d240.y*9.),d240.y*9.-tCoal240*2.));
    float r240=noiseCoal240(vec2(d240.x*10.,d240.y*19.-tCoal240*3.15));
    float w240=abs(d240.x-.5+.09*sin(d240.y*12.-tCoal240*2.0));
    float core240=1.-smoothstep(.03,.49,w240+(q240-.5)*.19+(r240-.5)*.053);
    float height240=smoothstep(0.,.13,d240.y)*(1.-smoothstep(.32,1.,d240.y));
    diffuseColor.rgb*=.60+.43*d240.y+.24*q240;
    diffuseColor.a*=core240*height240*(.17+.43*q240+.19*r240);
   `);
  };
  let mesh = new Ft(g, m);
  return mesh.name = "Charcoal yard · wind-blended plume", mesh.visible = !1, mesh.castShadow = mesh.receiveShadow = !1, mesh.userData.siteArt224 = !0, { mesh, clock };
}
function campCoalDeck239(spot) {
  let root = new rt(), { b, tag, box, mesh } = campTanneryBatch236("Charcoal yard · freight landing"), logs = spot.id === "coal_in", w = spot.hw * 2, pal = logs ? ["#a37d58", "#b58a62", "#ad8058"] : ["#7c7970", "#8c8172", "#9d8e78"];
  for (let x of [-0.43, 0.43]) {
    for (let z of [-0.46, 0.46])
      tag(1), campSpinningFoot234(b, x, z, spot.x, spot.z, 0.142, 0.118);
    box(x, 0.118, 0, 0.145, 0.107, w - 0.028, "#775e46", 0, 2);
  }
  for (let i = 0; i < 6; i++) {
    let z = w * (i + 0.5) / 6 - w * 0.5, c = pal[i % 3];
    box(0, 0.176, z, w - 0.016, 0.088, w / 6 - 9e-3, c);
    for (let x of [-0.466, 0.466]) box(x, 0.221, z, 0.024, 5e-3, 0.023, "#5e5e52", 3);
  }
  for (let z of [-0.557, 0.557]) box(0, 0.117, z, w - 0.026, 0.074, 0.057, logs ? "#82603f" : "#627166");
  root.add(mesh());
  let ico = Ji(ia(logs ? "log_pine" : "coal"), 0.84, 0.51);
  return ico.position.set(0.521, 0, -0.638), ico.rotation.y = logs ? 0.08 : -0.25, root.add(ico), root;
}
function campSmelter241() {
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Smelter · refractory brick, stone and casting tray");
  root.name = "Плавильня · железный двор";
  let p = Oe.smelter, h = (x3, z3) => CAMP_START_FLOOR_238.offsetAt(p.x + x3, p.z + z3), stone = ["#8b8476", "#7e7a6e", "#8f8174", "#a19584", "#767668", "#a39a86"], brick = ["#a97f67", "#a07865", "#946e60", "#b4866c", "#916c5d", "#a87b66"], dark = "#565b53", oak = "#765740", edge = "#a07b56", rod = (A, B3, r, c) => {
    tag(0, 2), campCookRod35(b, A, B3, r, r * 0.92, c, 6);
  }, X = -0.173, Z = -0.202;
  for (let i = 0; i < 9; i++) {
    if (i === 2 || i === 3 || i === 6) continue;
    let x3 = -1.18 + i * 0.28, z3 = 0.875 + 0.061 * Math.sin(i * 2.16);
    tag(1), campSpinningFoot234(b, x3, z3, p.x, p.z, 0.133 + 0.043 * rand(), 0.044 + 0.028 * rand());
  }
  for (let x3 of [-1.31, 1.18]) for (let i = 0; i < 5; i++)
    tag(1), campSpinningFoot234(b, x3, -0.96 + i * 0.38, p.x, p.z, 0.143 + 0.038 * rand(), 0.091 + 0.031 * rand());
  box(X, 0.146, Z, 1.724, 0.215, 1.594, "#817b6e", 1), box(X, 0.245, Z, 1.62, 0.109, 1.474, "#968c7e", 1);
  let ring = (i, j, d = 0) => {
    let lev = [[0.253, 0.775], [0.623, 0.758], [0.973, 0.722], [1.305, 0.66], [1.631, 0.537], [1.931, 0.42], [2.227, 0.355], [2.46, 0.342], [2.67, 0.31], [2.88, 0.302], [3.03, 0.298]], [y, r] = lev[Math.min(i, lev.length - 1)], R = r + d;
    return [X + R * Math.sign(Math.cos(j)) * Math.pow(Math.abs(Math.cos(j)), 0.48), y, Z + 0.94 * R * Math.sign(Math.sin(j)) * Math.pow(Math.abs(Math.sin(j)), 0.48)];
  };
  for (let k = 0; k < 10; k++) for (let i = 0; i < 24; i++) {
    let a = (i + k % 2 * 0.5) * Math.PI / 12, B3 = a + Math.PI / 12, j = (a + B3) * 0.5;
    if (k < 3 && j > 0.64 && j < 1.75) continue;
    tag(1), b.quad(ring(k, a, -0.022), ring(k, B3, -0.022), ring(k + 1, B3, -0.022), ring(k + 1, a, -0.022), "#675c54", 0.83);
    let d = (rand() - 0.4) * 0.021, c = (k < 5 ? brick : stone)[(i * 3 + k + Math.floor(rand() * 4)) % 6], A = a + 9e-3, C = B3 - 0.011, P = ring(k, A, d), Q = ring(k, C, d), S = ring(k + 1, C, d), T3 = ring(k + 1, A, d);
    P[1] += 0.015, Q[1] += 0.015, S[1] -= 0.014, T3[1] -= 0.014, b.quad(P, Q, S, T3, c, 0.94 + rand() * 0.1);
    let top1 = [T3[0], T3[1], T3[2]], top2 = [S[0], S[1], S[2]];
    b.quad(top1, top2, ring(k + 1, C, -0.023), ring(k + 1, A, -0.023), c, 0.81);
  }
  box(X, 3.063, Z, 0.804, 0.12, 0.774, "#837968", 1), box(X, 3.127, Z, 0.355, 0.014, 0.327, "#434541", 3);
  for (let [y, r] of [[1.621, 0.548], [2.462, 0.367]])
    for (let i = 0; i < 15; i++) {
      let a = i * Math.PI * 2 / 15, C = (i + 1) * Math.PI * 2 / 15, P = (x3, Y) => [X + Math.cos(x3) * r, Y, Z + Math.sin(x3) * r * 0.95];
      tag(3), b.quad(P(a, y - 0.025), P(C, y - 0.025), P(C, y + 0.025), P(a, y + 0.025), "#737064", 0.84);
    }
  let z = 0.497, x = -0.079, cy = 0.689, rx2 = 0.259, ry = 0.264;
  box(x, 0.512, z - 0.087, 0.719, 0.533, 0.144, "#4c433b", 1);
  for (let s of [-1, 1]) for (let i = 0; i < 4; i++) box(x + s * 0.355, 0.302 + i * 0.117, z - 0.02, 0.192, 0.108, 0.212, stone[(i + (s > 0 ? 2 : 0)) % 6], 1);
  for (let i = 0; i < 9; i++) {
    let a = (i + 0.068) * Math.PI / 9, B3 = (i + 0.95) * Math.PI / 9, A = (t, r, Z02) => [x + (rx2 + r) * Math.cos(t), cy + (ry + r) * Math.sin(t), Z02];
    tag(1), b.quad(A(a, 0, z + 0.086), A(B3, 0, z + 0.086), A(B3, 0.091, z + 0.086), A(a, 0.091, z + 0.086), stone[(i + 1) % 6], 1), b.quad(A(a, 0, z + 0.085), A(a, 0, z - 0.098), A(B3, 0, z - 0.098), A(B3, 0, z + 0.085), "#5b4c3f", 0.92);
  }
  for (let i = 0; i < 4; i++) box(x, 0.993 + i * 0.068, z - 0.116, 0.421 + i * 0.016, 0.061, 0.128, brick[(i + 2) % 6], 1);
  let crown = (u) => cy + ry * Math.sqrt(Math.max(0, 1 - ((u - x) / 0.294) ** 2)) - 0.011, face = (u, y, bump = 0) => [u, y, z - 0.027 - 0.09 * Math.pow(Math.abs((u - x) / 0.53), 2) + bump];
  for (let i = 0; i < 20; i++) {
    let u = x - 0.513 + i * 0.052, U = u + 0.053;
    tag(1), b.quad(face(u, crown(u), -0.012), face(U, crown(U), -0.012), face(U, 1.247, -0.011), face(u, 1.247, -0.011), "#6f5c4f", 0.9);
  }
  for (let k = 0; k < 5; k++) for (let i = 0; i < 9; i++) {
    let u = Math.max(x - 0.51, x - 0.55 + i * 0.138 + k % 2 * 0.069), U = Math.min(x + 0.523, x - 0.55 + (i + 1) * 0.138 + k % 2 * 0.069 - 9e-3);
    if (U - u < 0.031) continue;
    let y = 0.714 + k * 0.106, Y = y + 0.095, a = Math.max(y, crown(u)), c = Math.max(y, crown(U));
    a > Y - 9e-3 || c > Y - 9e-3 || (tag(1), b.quad(face(u, a, 0.017), face(U, c, 0.017), face(U, Y, 0.017), face(u, Y, 0.017), brick[(i + 3 * k) % 6], 0.94));
  }
  box(x, 0.682, z - 0.101, 0.511, 0.471, 0.022, "#3a322c", 3), box(x, 0.472, z + 0.071, 0.47, 0.061, 0.061, dark, 3);
  for (let X3 of [-0.2, -0.1, 0, 0.1, 0.2]) box(x + X3, 0.553, z + 0.083, 0.023, 0.179, 0.028, "#5a5b54", 3);
  box(x, 0.327, z + 0.073, 0.547, 0.115, 0.125, "#5c5b50", 1), box(x, 0.224, 0.819, 0.62, 0.147, 0.49, "#837c70", 1), box(x, 0.301, 0.859, 0.531, 0.068, 0.421, "#6c6a61", 3);
  for (let X3 of [-0.149, 0.149]) {
    box(x + X3, 0.332, 0.851, 0.211, 0.031, 0.311, "#484e49", 3), box(x + X3, 0.347, 0.942, 0.179, 0.033, 0.038, "#74796b", 3), box(x + X3, 0.347, 0.77, 0.179, 0.033, 0.038, "#74796b", 3);
    for (let s of [-1, 1]) box(x + X3 + s * 0.086, 0.347, 0.86, 0.029, 0.037, 0.15, "#6a7266", 3);
  }
  rod([0.722, 0.167, 0.701], [0.888, 0.974, 0.455], 0.029, "#9a7957"), rod([0.904, 0.194, 0.641], [1.034, 0.844, 0.515], 0.02, "#7e694f"), box(0.875, 0.885, 0.491, 0.211, 0.048, 0.132, dark, 3);
  for (let x3 of [-1.326, -0.995]) for (let z3 of [-0.91, -0.027])
    tag(1), campSpinningFoot234(b, x3, z3, p.x, p.z, 0.112, 0.109), box(x3, 0.591, z3, 0.085, 1.069, 0.088, oak, 0, 1);
  for (let i = 0; i < 5; i++) box(-1.169, 0.507, -0.879 + i * 0.177, 0.509, 0.068, 0.169, ["#89674d", "#a27b56", "#ac8a65"][i % 3]);
  for (let z3 of [-0.877, -0.057]) box(-1.16, 0.98, z3, 0.482, 0.094, 0.078, edge);
  for (let i = 0; i < 5; i++) box(-1.308, 0.418 + i * 0.118, -0.477, 0.068, 0.104, 0.915, ["#a48c70", "#987c62", "#a88a6e"][i % 3], 0, 2);
  for (let i = 0; i < 12; i++) {
    let x3 = (rand() - 0.5) * 2.67, z3 = -1.08 + rand() * 1.9, Y = h(x3, z3);
    if (!(Math.abs(x3) < 1.1 || CAMP_START_FLOOR_238.track(p.x + x3, p.z + z3) < 0.39))
      for (let j = 0; j < 4; j++) {
        let a = rand() * 6.28318, u = Math.cos(a), v = Math.sin(a);
        tag(), b.face([x3 + v * 0.021, Y + 9e-3, z3 - u * 0.021], [x3 - v * 0.019, Y + 9e-3, z3 + u * 0.019], [x3 + u * 0.076, Y + 0.065 + rand() * 0.084, z3 + v * 0.076], ["#748052", "#82895e", "#677649"][j % 3]);
      }
  }
  let hot = new CampTimberBatch();
  for (let i = 0; i < 12; i++) {
    let o = x - 0.22 + (i + 0.5) * 0.035, w = 0.021 + rand() * 0.015, y = 0.504 + rand() * 0.028, H = 0.06 + rand() * 0.122;
    hot.quad([o - w, y, z + 0.038], [o + w, y, z + 0.038], [o + w, y + H, z + 0.038], [o - w, y + H * 0.88, z + 0.038], ["#a34431", "#c65d33", "#ea874b", "#f2b263"][i % 4]);
  }
  let glow = hot.mesh("Smelter · active melt light");
  glow.material.dispose(), glow.material = new we({ vertexColors: !0, color: "#ffd09b", side: oi, toneMapped: !1 }), glow.visible = !1, glow.castShadow = glow.receiveShadow = !1, glow.userData.siteArt224 = !0;
  let tray = new CampTimberBatch();
  tray.box(x, 0.356, 0.85, 0.105, 0.014, 0.135, "#d57a49");
  let cast = tray.mesh("Smelter · cooling cast");
  cast.material.dispose(), cast.material = new we({ vertexColors: !0, color: "#ffd0a2", side: oi, toneMapped: !1 }), cast.visible = !1, cast.castShadow = cast.receiveShadow = !1, cast.userData.siteArt224 = !0;
  let soil = campCoalApron240(h);
  return soil.name = "Foundry · worn apron", root.add(mesh(), soil, glow, cast), root.userData.smelter241 = { glow, cast }, jr(root, X, 3.159, Z);
}
function campSmelterHeat241(root, on2, progress, t) {
  let a = root.userData.smelter241;
  if (!a) return;
  let calm = campPlanMotion60.matches;
  if (a.glow.visible = !!on2, a.cast.visible = !!on2 && progress > 0.77, on2) {
    let k = calm ? 1 : 0.91 + 0.061 * Math.sin(t * 8.1) + 0.028 * Math.sin(t * 12.9);
    a.glow.material.color.setRGB(1, 0.73 * k, 0.49 * k), a.cast.visible && a.cast.material.color.setRGB(1, Math.max(0.3, 0.91 - (progress - 0.77) * 2), 0.42);
  }
}
function campSmelterDeck241(spot) {
  let root = new rt(), { b, tag, box, mesh } = campTanneryBatch236("Foundry · material stations on embedded stone"), w = spot.hw * 2, ore = spot.id === "smelt_ore", fuel = spot.id === "smelt_coal", band = ore ? "#90634e" : fuel ? "#5e6857" : "#717d7a", palette = ore ? ["#b99b78", "#a98968", "#c4a380"] : fuel ? ["#b18e6b", "#a18163", "#ba9a76"] : ["#959287", "#898c81", "#a89882"];
  for (let x of [-w * 0.395, w * 0.395]) {
    for (let z of [-w * 0.37, w * 0.37])
      tag(1), campSpinningFoot234(b, x, z, spot.x, spot.z, 0.14, 0.118);
    box(x, 0.105, 0, 0.149, 0.106, w - 0.02, "#745b46", 0, 2);
  }
  for (let i = 0; i < 6; i++) {
    let z = w * (i + 0.5) / 6 - w * 0.5;
    box(0, 0.177, z, w - 0.018, 0.086, w / 6 - 8e-3, palette[i % 3]);
    for (let x of [-w * 0.365, w * 0.365]) box(x, 0.222, z, 0.024, 6e-3, 0.021, "#5c5d55", 3);
  }
  box(0, 0.106, w * 0.476, w - 0.015, 0.1, 0.061, band, 3), box(0, 0.106, -w * 0.476, w - 0.015, 0.1, 0.061, band, 3), root.add(mesh());
  let sign = Ji(ia(ore ? "ore" : fuel ? "coal" : "ingot"), 0.85, 0.52);
  return sign.position.set(w * 0.5 - 0.048, 0, -w * 0.5 - 0.048), sign.rotation.y = ore ? 0.44 : fuel ? 0.73 : 0.52, root.add(sign), root;
}
function jr(a, t, e, i) {
  let n = new Xt();
  return n.position.set(t, e, i), n.userData.anim = "smoke", a.add(n), a;
}
function Xl(a) {
  let t = new rt(), e = Yi(a === "oak" ? "q:T_GateOak" : "q:T_GateSpruce", 4.6, {}, 0.7);
  t.add(e), e.updateMatrixWorld(!0);
  let i = [];
  e.traverse((r) => {
    let l = r;
    l.isMesh && ["door_mat", "bar_mat", "lock_mat"].includes(l.userData.mat) && i.push(l);
  });
  let n = new rt(), s = new rt(), o = new Ee();
  for (let r of i) o.expandByObject(r);
  if (!o.isEmpty()) {
    t.updateMatrixWorld(!0);
    let r = t.worldToLocal(new T(o.min.x, 0, (o.min.z + o.max.z) / 2)), l = t.worldToLocal(new T(o.max.x, 0, (o.min.z + o.max.z) / 2));
    n.position.copy(r), s.position.copy(l), t.add(n, s);
    for (let c of i) (new Ee().setFromObject(c).getCenter(new T()).x < (o.min.x + o.max.x) / 2 ? n : s).attach(c);
  }
  return t.userData.doors = { L: n, R: s }, t;
}
function H2() {
  let a = new rt(), t = Yi("q:P_CrateTrap", 0.85, {}, 0.6);
  return a.add(t), a;
}
function Vo(a) {
  return Ji(a, 1.5, 0.75);
}
function j2() {
  let a = new rt();
  a.add(Dt(Ke(0.09, 0.11, 2.6, Ne.woodDark, 6), 0, 1.3, 0)), a.add(Dt(se(1.5, 0.12, 0.12, Ne.woodDark, 0.03), 0.7, 2.45, 0));
  let t = new rt();
  t.position.set(0.85, 2.38, 0), t.add(Dt(se(1.25, 0.8, 0.1, Ne.wood, 0.04), 0, -0.55, 0));
  let e = Ji(it.coin, 0.01, 0.6);
  e.position.set(0, -0.85, 0.07), t.add(e);
  let i = Ji(it.coin, 0.01, 0.6);
  return i.position.set(0, -0.85, -0.07), i.rotation.y = Math.PI, t.add(i), t.userData.anim = "swing", a.add(t), a;
}
function J2() {
  let a = new rt();
  return a.add(Yi("q:P_MerchantCart", 2.6, {}, null)), a;
}
function Z2() {
  let a = new rt();
  return a.add(Yi("q:P_Stretcher", 1.9, {}, null)), a;
}
function X2() {
  let a = new rt();
  for (let e of [-0.55, 0.55]) a.add(Dt(Ke(0.06, 0.07, 1.6, Ne.woodDark, 6), e, 0.8, 0));
  a.add(Dt(se(1.4, 0.8, 0.08, Ne.wood, 0.03), 0, 1.35, 0)), a.add(Dt(se(1.5, 0.1, 0.2, Ne.roofDark, 0.03), 0, 1.8, 0));
  let t = Ji(Mt.merchant, 0.01, 0.6);
  return t.position.set(0, 1, 0.06), a.add(t), a;
}
var oA = { gate_oak: () => Xl("oak"), gate_spruce: () => Xl("spruce"), tannery: campTannery236, jam: campPreserves237, charcoal: campCoalYard239, smelter: campSmelter241, fwd_oak: () => campGroundDepot223(!1), fwd_spruce: () => campGroundDepot223(!0), picker_hire: () => Vo(Mt.picker), hunter_hire: () => Vo(Mt.hunter), miner_hire: () => Vo(Mt.miner), lumberjack3_hire: () => Vo(it.axe), sign: () => j2() }, _2 = ["picker_hire", "hunter_hire", "miner_hire", "lumberjack3_hire", "gate_oak", "gate_spruce", "sign2", "sign3", "sign4", "sign5", "sawmill3", "sawmill4", "lodge3", "warehouse3", "hut3", "hut4", "tannery2", "tannery3", "jam2", "jam3", "charcoal2", "smelter2"], $2 = { sawmill3: it.plank, sawmill4: it.plank, hut3: it.axe, hut4: it.axe, warehouse3: Mt.fwd, tannery2: Mt.tannery, tannery3: Mt.tannery, jam2: Mt.cookhouse, jam3: Mt.cookhouse, charcoal2: Mt.charcoal, smelter2: Mt.smelter, sign2: Mt.sign, sign3: Mt.sign, sign4: Mt.sign, sign5: Mt.sign }, tq = { tannery: "leather", jam: "jam", charcoal: "coal", smelter: "ingot" };
function campWorkshopBench224() {
  let root = new rt();
  root.name = "Workbench · joinery and fieldstone";
  let { x: ox2, z: oz } = Oe.workbench, floor = (x, z) => CAMP_START_FLOOR_238.offsetAt(ox2 + x, oz + z), ground = Math.max(...[-0.64, 0.64].flatMap((x) => [-0.31, 0.29].map((z) => floor(x, z)))) + 0.018, seed = 41249, rng = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  function kit(name, cb2) {
    let b = new CampTimberBatch(), attr = [], raw = b.face, mode = [0, 0, 0, 0], mark = (kind = 0, axis = 0) => mode = [kind, axis, rng() * 8, rng() * 8];
    b.face = function(pa,pb,pc,rgb,dye) {
      raw.call(this,pa,pb,pc,rgb,dye);
      for (let i = 0; i < 3; i++) attr.push(mode[0],mode[1],mode[2],mode[3]);
    }, cb2(b, (x, y, z, w, h, d, c, k = 0, a = 0, roll = 0) => {
      mark(k, a), b.box(x, ground + y, z, w, h, d, c, roll);
    }, (p, q, r, s, c, k = 0, a = 0, light = 1) => {
      mark(k, a);
      let lift = (x) => [x[0], x[1] + ground, x[2]];
      b.quad(lift(p), lift(q), lift(r), lift(s), c, light);
    }, mark, (x, y, z, r, len, c, axis = 1) => {
      mark(3, axis);
      let n = 10, C = [x, ground + y, z], a = [], d = [];
      for (let i = 0; i < n; i++) {
        let t = i * 6.283185307 / n, v = Math.cos(t) * r, w = Math.sin(t) * r, p = C.slice(), q = C.slice();
        p[axis] -= len / 2, q[axis] += len / 2, p[(axis + 1) % 3] += v, q[(axis + 1) % 3] += v, p[(axis + 2) % 3] += w, q[(axis + 2) % 3] += w, a.push(p), d.push(q);
      }
      for (let i = 0; i < n; i++) {
        let j = (i + 1) % n, ca2 = C.slice(), cd2 = C.slice();
        ca2[axis] -= len / 2, cd2[axis] += len / 2, b.quad(a[i], a[j], d[j], d[i], c), b.face(ca2, a[j], a[i], c), b.face(cd2, d[i], d[j], c, 1.08);
      }
    });
    let mesh = b.mesh(name);
    return mesh.geometry.setAttribute("depotFinish223", new ce(attr, 4)), campDepotFinish223(mesh.material), root.add(mesh), mesh;
  }
  let brown = "#826043", dark = "#664a33", cedar = "#a5784c", iron = "#4d5852", steel = "#9fa8a0";
  kit("Workbench · four embedded stone seats", (b, box, quad, mark) => {
    for (let x of [-0.65, 0.65]) for (let z of [-0.305, 0.294]) {
      mark(1, 0);
      let N = 8, L = [], M = [], U = [], o = rng() * 8, tones = ["#888475", "#746f62", "#969080", "#858474"];
      for (let i = 0; i < N; i++) {
        let t = i * 6.283185307 / N + o, r = 0.9 + rng() * 0.18, dx2 = Math.cos(t) * 0.153 * r, dz = Math.sin(t) * 0.137 * r;
        L.push([x + dx2, floor(x + dx2, z + dz) - 0.026, z + dz]), M.push([x + dx2, ground + 7e-3 + rng() * 0.013, z + dz]), U.push([x + dx2 * 0.74, ground + 0.065 + rng() * 0.01, z + dz * 0.75]);
      }
      for (let i = 0; i < N; i++) {
        let j = (i + 1) % N, c = tones[(i + 7) % 4];
        b.quad(L[i], L[j], M[j], M[i], c, 0.88), b.quad(M[i], M[j], U[j], U[i], c, 1), b.face([x, ground + 0.079, z], U[i], U[j], c, 1.12);
      }
    }
  }), kit("Workbench · oak trestles and stretcher", (b, B3, quad, mark, pin) => {
    for (let x of [-0.65, 0.65]) {
      for (let z of [-0.305, 0.294])
        B3(x, 0.424, z, 0.135, 0.738, 0.126, brown, 0, 1), B3(x, 0.462, z, 0.14, 0.08, 0.134, dark, 0, 1);
      B3(x, 0.243, -0.01, 0.108, 0.117, 0.64, brown, 0, 2), B3(x, 0.712, -0.01, 0.126, 0.127, 0.65, cedar, 0, 2);
    }
    B3(0, 0.27, -0.215, 1.38, 0.13, 0.115, brown, 0, 0);
    for (let i = 0; i < 4; i++) B3(0, 0.292, -0.21 + i * 0.118, 1.27, 0.046, 0.11, ["#a67850", "#b08354", "#a1744d", "#916645"][i], 0, 0);
    B3(0, 0.69, 0.309, 1.38, 0.109, 0.085, brown, 0, 0);
    for (let x of [-0.65, 0.65]) for (let y of [0.719, 0.41]) pin(x, y, 0.364, 0.019, 0.016, "#b38961", 2);
    B3(-0.315, 0.338, -0.034, 0.51, 0.041, 0.19, "#bea47a"), B3(-0.29, 0.379, -0.04, 0.47, 0.036, 0.16, "#a97f54");
  }), kit("Workbench · worn plank top and peg rack", (b, B3, quad, mark, pin) => {
    for (let i = 0; i < 5; i++) {
      let z = -0.352 + i * 0.174, Bc2 = ["#b08459", "#bb9164", "#c19569", "#b9885d", "#b28a60"][i];
      B3(0, 0.805, z, 1.73, 0.106, 0.168, Bc2), quad([-0.843, 0.861, z - 0.079], [0.843, 0.861, z - 0.079], [0.858, 0.855, z - 0.086], [-0.858, 0.855, z - 0.086], Bc2, 0, 0, 1.116);
      for (let x of [-0.72, 0.72]) pin(x, 0.864, z, 0.012, 8e-3, "#776349", 1);
    }
    for (let x of [-0.69, 0.69]) B3(x, 1.095, -0.454, 0.082, 0.527, 0.095, dark, 0, 1);
    for (let i = 0; i < 4; i++) B3(0, 1 + i * 0.102, -0.455, 1.43, 0.094, 0.069, ["#96704d", "#a07751", "#ad8155", "#aa7e52"][i]);
    B3(0, 1.348, -0.452, 1.55, 0.069, 0.119, "#8e6241"), B3(0, 0.967, -0.387, 1.38, 0.05, 0.14, "#a17a54");
    for (let x of [-0.5, -0.15, 0.22, 0.53]) pin(x, 1.268, -0.395, 0.018, 0.079, "#88765c", 2);
  }), kit("Workbench · tools, hand-plane and vise", (b, B3, Q, mark, pin) => {
    B3(0.592, 0.792, 0.409, 0.354, 0.202, 0.123, iron, 3), B3(0.59, 0.87, 0.443, 0.39, 0.066, 0.136, "#b58c5d"), pin(0.585, 0.771, 0.509, 0.07, 0.04, iron, 2), pin(0.588, 0.754, 0.545, 0.015, 0.278, steel, 0);
    for (let x of [0.454, 0.724]) pin(x, 0.754, 0.545, 0.023, 0.032, iron, 0);
    B3(-0.318, 0.902, 0.045, 0.35, 0.068, 0.14, "#925531"), B3(-0.35, 0.942, 0.045, 0.128, 0.056, 0.072, "#63442c", 0, 0, -0.17), B3(-0.19, 0.954, 0.043, 0.045, 0.096, 0.043, steel, 3, 1, 0.28), pin(-0.449, 0.959, 0.045, 0.036, 0.026, "#63452c", 1), B3(-0.485, 1.225, -0.364, 0.164, 0.108, 0.05, "#9b6440", 0, 0, -0.18), Q([-0.435, 1.218, -0.332], [-0.101, 1.091, -0.332], [-0.095, 1.145, -0.332], [-0.42, 1.274, -0.332], steel, 3, 0);
    for (let j = 0; j < 7; j++) {
      let x = -0.394 + j * 0.041, v = 1.204 - j * 0.015;
      mark(3, 0), b.face([x, ground + v, -0.332], [x + 0.013, ground + v - 0.029, -0.332], [x + 0.036, ground + v - 0.012, -0.332], steel, 0.91);
    }
    B3(0.228, 1.172, -0.361, 0.038, 0.238, 0.035, "#b58b61", 0, 1, 0.12), B3(0.219, 1.295, -0.354, 0.106, 0.059, 0.058, iron, 3), B3(0.526, 1.17, -0.353, 0.04, 0.216, 0.043, "#9a552c", 0, 1, -0.2), B3(0.502, 1.067, -0.348, 0.026, 0.102, 0.018, steel, 3, 1, -0.2), B3(-0.7, 0.895, 0.155, 0.135, 0.072, 0.149, "#7c6551");
    for (let i = 0; i < 3; i++)
      B3(-0.705 + i * 0.032, 0.94, 0.13, 0.022, 0.042, 0.08, steel, 3, 2, i * 0.2);
  });
  let art = campBenchContact224(floor);
  return art.userData.siteArt224 = !0, art.traverse((m) => m.userData.siteArt224 = !0), root.add(art), root;
}
function campBenchContact224(floor) {
  let root = new rt(), n = 28, p = [], a = [], nd2 = [], swell = (x, z) => 0.074 * Math.exp(-((x + 0.73) ** 2 / 0.125 + (z + 0.73) ** 2 / 0.08)) + 0.041 * Math.exp(-((x - 0.65) ** 2 / 0.15 + (z + 0.66) ** 2 / 0.1));
  for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) {
    let t = i * Math.PI * 2 / n, r = [0.013, 0.48, 0.78, 1][k] * (1 + 0.075 * Math.sin(i * 1.12) + 0.037 * Math.cos(i * 0.79)), x = 1.125 * Math.cos(t) * r, z = -0.13 + 0.882 * Math.sin(t) * r;
    if (p.push(x, floor(x, z) + 0.014 + swell(x, z), z), a.push([0.85, 0.78, 0.45, 0][k]), k) {
      let u = (k - 1) * n + i, v = (k - 1) * n + (i + 1) % n;
      nd2.push(u, v, u + n, v, v + n, u + n);
    }
  }
  p.push(0, floor(0, -0.13) + 0.014 + swell(0, -0.13), -0.13), a.push(0.85);
  for (let i = 0; i < n; i++) nd2.push(4 * n, (i + 1) % n, i);
  let g = new ke();
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("benchCover224", new ce(a, 1)), g.setIndex(nd2), g.computeVertexNormals();
  let mat = new _s({ color: "#937650", transparent: !0, depthWrite: !1, side: oi, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-workbench-dirt224", mat.onBeforeCompile = (sh2) => {
    sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
attribute float benchCover224; varying float vBenchA224; varying vec2 vBenchXZ224;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vBenchA224=benchCover224;vBenchXZ224=position.xz;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
varying float vBenchA224; varying vec2 vBenchXZ224;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 wb224=vBenchXZ224;
    vec2 q224=abs(wb224)-vec2(.73,.387);
    float contact224=(1.-smoothstep(.0,.37,length(max(q224,0.))))*.20;
    float feet224=1.-smoothstep(.0,.19,length(abs(wb224)-vec2(.65,.30)));
    float fb224=sin(wb224.x*11.+wb224.y*7.)*sin(wb224.y*15.-wb224.x*5.);
    float speck224=sin(wb224.x*65.+cos(wb224.y*39.)*2.)*cos(wb224.y*52.+wb224.x*17.);
    diffuseColor.rgb*=1.+.118*fb224+.106*speck224*(1.-smoothstep(.85,2.,length(fwidth(wb224*54.))))-contact224-.19*feet224;
    diffuseColor.a*=vBenchA224*(.89+fb224*.105);
   `);
  };
  let patch = new Ft(g, mat);
  patch.name = "Workbench · shallow forest soil and contact", patch.receiveShadow = !0, root.add(patch);
  let b = new CampTimberBatch(), seed = 148843, rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  for (let i = 0; i < 22; i++) {
    let side = i < 12 ? -1 : 1, x = side * (0.83 + rand() * 0.224), z = -0.76 + rand() * 0.94;
    if (z > 0.01 && side > 0) continue;
    let y = floor(x, z) + swell(x, z) * 0.78 + 0.011, tones = ["#626d3b", "#79864d", "#80924f", "#6c813d"];
    for (let j = 0; j < 4; j++) {
      let t = rand() * 6.283185307, d = 0.03 + rand() * 0.046, dx2 = Math.cos(t), dz = Math.sin(t), H = 0.065 + rand() * 0.12;
      b.face([x - dz * d * 0.36, y, z + dx2 * d * 0.36], [x + dz * d * 0.43, y, z - dx2 * d * 0.43], [x + dx2 * d, y + H, z + dz * d], tones[(i + j) % 4], 0.82 + rand() * 0.21);
    }
    if (i === 2 || i === 6 || i === 17) {
      let P = [x + 0.025, y + 0.17, z - 0.01];
      b.face([x - 0.012, y, z], [x + 9e-3, y, z], P, "#53643a");
      for (let j = 0; j < 5; j++) {
        let t = j * 6.283185307 / 5, cs2 = Math.cos(t), ss2 = Math.sin(t);
        b.face(P, [P[0] + cs2 * 0.041 - ss2 * 0.015, P[1] + 0.016, P[2] + ss2 * 0.041 + cs2 * 0.015], [P[0] + cs2 * 0.045 + ss2 * 0.014, P[1] + 0.022, P[2] + ss2 * 0.045 - cs2 * 0.014], "#e2ddbe", 0.91 + j * 0.018);
      }
    }
  }
  for (let i = 0; i < 39; i++) {
    let x = (rand() - 0.5) * 1.69, z = -0.54 + rand() * 0.92, y = floor(x, z) + 0.039 + swell(x, z) * 0.8, len = 0.027 + rand() * 0.068, w = 0.013 + rand() * 0.024, s = (rand() - 0.5) * 0.8, col = ["#a89a69", "#8a7353", "#b7a577", "#8f8467"][i % 4];
    b.quad([x, y, z], [x + len, y + s * 6e-3, z + s * len], [x + len - 0.019, y + s * 6e-3, z + s * len + w], [x - 0.011, y, z + w], col, 0.79 + rand() * 0.3);
  }
  let flora = b.mesh("Workbench · grass, wildflowers and shavings");
  return flora.castShadow = !1, root.add(flora), root;
}
function eq() {
  return campWorkshopBench224();
}
var iq = Math.PI / 2;
function sq() {
  return campMillMachine();
}
function campHutGrade231(x, z) {
  let p = Oe.hut;
  return CAMP_START_FLOOR_238.offsetAt(p.x - x, p.z - z);
}
function campHutThreshold231() {
  let h = campHutGrade231, b = new CampTimberBatch(), attrs = [], face = b.face, seed = 42169, material = [0, 0, 0, 0], rnd = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, tag = (k, ax2) => material = [k, ax2, rnd() * 8, rnd() * 8];
  b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let i = 0; i < 3; i++) attrs.push(material[0],material[1],material[2],material[3]);
  };
  let B3 = (x, Y, z, w, H, d, c, k = 0, ax2 = 0) => {
    tag(k, ax2), b.box(x, Y, z, w, H, d, c);
  }, sl2 = ["#757265", "#858071", "#8d8779", "#6c7063", "#9c9382"];
  function stone(x, z, rx2, rz, H) {
    tag(1, 0);
    let n = 8, L = [], M = [], U = [], o = rnd() * 6.28, gy = h(x, z), q = Math.floor(rnd() * 5);
    for (let i = 0; i < n; i++) {
      let a = i * 6.283185307 / n + o, r = 0.89 + rnd() * 0.18, dx2 = Math.cos(a) * rx2 * r, dz = Math.sin(a) * rz * r;
      L.push([x + dx2, h(x + dx2, z + dz) - 0.024, z + dz]), M.push([x + dx2, gy + H * 0.47 + 6e-3 * Math.sin(i * 3.9), z + dz]), U.push([x + dx2 * 0.79, gy + H * (1 + 0.1 * Math.sin(i * 2.11)), z + dz * 0.77]);
    }
    for (let i = 0; i < n; i++) {
      let j = (i + 1) % n, c = sl2[(i + q) % 5];
      b.quad(L[i], L[j], M[j], M[i], c, 0.8), b.quad(M[i], M[j], U[j], U[i], c), b.face([x, gy + H, z], U[j], U[i], c, 1.08);
    }
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 7; i++) stone(s * 1.233, -1.056 + i * 0.347, 0.188, 0.223, 0.09 + rnd() * 0.055);
    for (let i = 0; i < 3; i++) stone(s * (0.57 + i * 0.249), 1.014 + i * 0.022, 0.165, 0.172, 0.097 + rnd() * 0.051);
  }
  for (let i = 0; i < 8; i++) stone(-1.17 + i * 0.333, -1.075, 0.207, 0.189, 0.11 + rnd() * 0.019);
  for (let x of [-0.468, 0.468]) stone(x, 1.364, 0.151, 0.157, 0.105);
  for (let i = 0; i < 3; i++) B3(0, 0.116, 1.059 + i * 0.122, 0.967 - i * 0.01, 0.068, 0.111, ["#b08659", "#be9566", "#a87c53"][i], 0, 0);
  B3(0, 0.074, 1.426, 1.045, 0.068, 0.175, "#947450", 0, 0);
  for (let z of [1.06, 1.184, 1.306, 1.424]) for (let x of [-0.377, 0.377]) B3(x, z > 1.4 ? 0.113 : 0.154, z, 0.028, 7e-3, 0.027, "#646557", 3);
  for (let k = 0; k < 3; k++) {
    let x = -1.02 + k * 0.14, z = 1.035;
    B3(x, 0.167 + k * 0.017, z, 0.087, 0.088, 0.325, "#7e5738", 0, 2), B3(x + 3e-3, 0.161 + k * 0.017, z + 0.172, 0.083, 0.075, 0.029, "#c29b67", 0, 1);
  }
  for (let i = 0; i < 17; i++) {
    let x = (i < 9 ? -1 : 1) * (1.33 + rnd() * 0.23), z = -1.17 + rnd() * 2.37, Y = h(x, z) + 0.011, p = Oe.hut;
    if (!(CAMP_START_FLOOR_238.track(p.x - x, p.z - z) < 0.41)) {
      for (let k = 0; k < 3; k++) {
        let a = rnd() * 6.28, dx2 = Math.cos(a) * 0.081, dz = Math.sin(a) * 0.081;
        tag(0, 1), b.face([x - dz * 0.29, Y, z + dx2 * 0.29], [x + dz * 0.28, Y, z - dx2 * 0.28], [x + dx2, Y + 0.069 + rnd() * 0.117, z + dz], ["#697e42", "#7d8949", "#637841"][k], 0.97);
      }
      if (i === 2 || i === 10 || i === 14) {
        let f = [x, Y + 0.149, z];
        tag(0, 1), b.face([x - 9e-3, Y, z], [x + 0.01, Y, z], f, "#5d7440");
        for (let n = 0; n < 5; n++) {
          let a = n * 6.283185307 / 5;
          b.face(f, [x + 0.045 * Math.cos(a + 0.32), f[1] + 0.014, z + 0.045 * Math.sin(a + 0.32)], [x + 0.042 * Math.cos(a - 0.31), f[1] + 0.011, z + 0.042 * Math.sin(a - 0.31)], "#ded7b5");
        }
      }
    }
  }
  let m = b.mesh("Hut · embedded masonry, porch and verge");
  return m.geometry.setAttribute("depotFinish223", new ce(attrs, 4)), campDepotFinish223(m.material), m;
}
function campHutApron231() {
  let h = campHutGrade231, n = 28, coords = [], alpha = [], index = [];
  for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) {
    let t = i * Math.PI * 2 / n, r = [0.012, 0.49, 0.8, 1][k] * (1 + 0.05 * Math.sin(i * 1.27) + 0.027 * Math.cos(i * 0.94)), x = 1.69 * Math.cos(t) * r, z = 0.22 + 1.75 * Math.sin(t) * r, berm = 0.072 * Math.exp(-(Math.pow((Math.abs(x) - 1.32) / 0.33, 2) + Math.pow((z + 0.72) / 0.65, 2)));
    if (coords.push(x, h(x, z) + 0.017 + berm, z), alpha.push([0.79, 0.73, 0.42, 0][k]), k) {
      let u = (k - 1) * n + i, v = (k - 1) * n + (i + 1) % n;
      index.push(u, u + n, v, v, u + n, v + n);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(coords, 3)), g.setAttribute("hutCover231", new ce(alpha, 1)), g.setIndex(index), g.computeVertexNormals();
  let mat = new _s({ color: "#8a7353", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-hut-apron231", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float hutCover231;varying float vHutA231;varying vec2 vHutXZ231;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vHutA231=hutCover231;vHutXZ231=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vHutA231;varying vec2 vHutXZ231;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 p231=vHutXZ231;
    float patterns231=sin(p231.x*12.+sin(p231.y*5.)*1.3)*cos(p231.y*9.+p231.x*4.);
    float grit231=sin(p231.x*60.+sin(p231.y*31.)*2.3)*sin(p231.y*48.-p231.x*12.);
    float wall231=(1.-smoothstep(.05,.57,length(max(abs(p231)-vec2(1.24,1.06),0.))))*.25;
    float front231=smoothstep(.89,1.45,p231.y)*(1.-smoothstep(.18,.77,abs(p231.x)));
    diffuseColor.rgb*=(1.+patterns231*.137+grit231*.111*(1.-smoothstep(.69,1.91,length(fwidth(p231*59.))))-wall231)*(1.+front231*.12);
    diffuseColor.a*=vHutA231*(.89+.11*patterns231);
   `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Hut · compacted yard and shallow soft banks", mesh.receiveShadow = !0, mesh.userData.siteArt224 = !0, mesh;
}
function campHutFinish231(mesh, mode) {
  let m = mesh.material;
  return m.customProgramCacheKey = () => "camp-hut-finish231-" + mode, m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vHutP231;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vHutP231=position;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vHutP231;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 hut231=vHutP231;
    float base231=${mode === 0 ? "hut231.z * 75. + sin(hut231.x*6.1)" : "(hut231.x*.77+hut231.z*.73)*68.+sin(hut231.y*6.)"};
    float grain231=sin(base231)+.57*sin(base231*1.42+hut231.y*4.2);
    float tide231=sin(hut231.x*12.+hut231.z*7.)*sin(hut231.y*14.-hut231.z*7.);
    float fine231=1.-smoothstep(.65,2.1,fwidth(base231));
    float damp231=${mode === 0 ? "smoothstep(.65,1.7,abs(hut231.x))*.13" : "(1.-smoothstep(.04,.45,hut231.y))*.19"};
    diffuseColor.rgb*=1.+grain231*fine231*.086+tide231*.065-damp231*(.74+tide231*.26);
   `);
  }, mesh;
}
function campHutLogShell231() {
  let b = new CampTimberBatch(), attr = [], face = b.face, id2 = 98175, finish = [0, 0, 0, 0], rng = () => (id2 = Math.imul(id2, 1664525) + 1013904223 >>> 0) / 4294967296;
  function tag(typ, axis) {
    finish = [typ, axis, rng() * 8, rng() * 8];
  }
  b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let i = 0; i < 3; i++) attr.push(finish[0],finish[1],finish[2],finish[3]);
  };
  let logs = ["#865e40", "#986b48", "#a77750", "#8d6547", "#966947", "#9f7351"];
  function beam(x, y, z, X, Y, Z, r, c) {
    let horizontal = Math.abs(x - X) > Math.abs(z - Z);
    tag(0, horizontal ? 0 : 2), campCookRod35(b, [x, y, z], [X, Y, Z], r, r * 0.981, c, 9);
  }
  tag(0, 1), b.box(0, 0.713, -1.047, 2.47, 1.35, 0.12, "#684c39");
  for (let x of [-1.232, 1.232]) b.box(x, 0.717, 0, 0.095, 1.37, 2.16, "#654a38");
  for (let x of [-1.248, 1.248]) b.box(x, 0.69, 1.014, 0.192, 1.29, 0.159, "#644a37");
  for (let x of [-0.556, 0.556]) b.box(x, 0.72, 1.018, 0.159, 1.31, 0.135, "#68503a");
  b.box(0, 1.278, 1.016, 2.46, 0.279, 0.129, "#6f513c");
  for (let x of [-0.95, 0.95]) b.box(x, 0.36, 1.015, 0.66, 0.649, 0.129, "#6d503b");
  for (let i = 0; i < 8; i++) {
    let y = 0.139 + i * 0.168, col = logs[i % 6];
    beam(-1.34, y, -1.06, 1.34, y, -1.06, 0.099, col);
    for (let sign of [-1, 1]) beam(sign * 1.237, y, -1.115, sign * 1.237, y, 1.12, 0.097, logs[(i + 1 + (sign > 0 ? 1 : 0)) % 6]);
    if (i > 6) beam(-1.329, y, 1.055, 1.329, y, 1.055, 0.1, col);
    else if (i < 4)
      for (let sign of [-1, 1]) beam(sign * 0.365, y, 1.055, sign * 1.335, y, 1.055, 0.098, col);
    else
      for (let sign of [-1, 1])
        beam(sign * 0.371, y, 1.055, sign * 0.7, y, 1.055, 0.097, col), beam(sign * 1.209, y, 1.055, sign * 1.334, y, 1.055, 0.097, col);
  }
  for (let x of [-0.391, 0.391]) {
    tag(0, 1), b.box(x, 0.689, 1.125, 0.104, 1.21, 0.1, "#714c35"), tag(3, 1);
    for (let y of [0.394, 0.942]) b.box(x, 0.998 + (y - 0.998), 1.186, 0.044, 0.063, 0.018, "#958877");
  }
  tag(0, 0), b.box(0, 1.285, 1.141, 0.9, 0.104, 0.13, "#8c633e"), tag(3, 0), b.box(0.236, 0.593, 1.169, 0.107, 0.041, 0.047, "#b49464");
  let m = b.mesh("Crew hut · timber log walls and chinking");
  return m.geometry.setAttribute("depotFinish223", new ce(attr, 4)), campDepotFinish223(m.material), m;
}
function campCrewHut() {
  let shell = Yi("q:T_Izba", 3.3, { front_mat: "#ad8258", door_mat: "#9b7250", roof_mat: "#566653" }, null);
  shell.traverse((node) => {
    node.userData.mat === "roof_mat" || node.userData.mat === "ridge_mat" || /^(front|corner_|moss|dhandle)/.test(node.name) ? node.visible = !1 : node.isMesh && /(front|door|log|wood|beam|post|wall|porch)_mat/i.test(node.userData.mat || "") && (node.material = node.material.clone(), campHutFinish231(node, 1));
  });
  let hut = new rt();
  hut.add(shell);
  let roof = new CampTimberBatch(), gable = new CampTimberBatch(), joinery = new CampTimberBatch(), palette = ["#62807a", "#506d69", "#637e70", "#708a77", "#526d64", "#5a7669", "#667d70"], eave = 1.7, front = 1.58, rear = -1.56, peak = 2.82, slope = 0.838;
  for (let side of [-1, 1]) {
    for (let row = 0; row < 5; row++) {
      let edge = eave - row * 0.35, inside = Math.max(0.014, edge - 0.48);
      for (let t = -1; t < 10; t++) {
        let near = Math.max(rear, rear + (t + row % 2 * 0.46) * 0.39), far = Math.min(front, rear + (t + 1 + row % 2 * 0.46) * 0.39);
        if (far - near < 0.03) continue;
        let seed = (row + 1) * 29 + (t + 2) * 11 + (side === 1 ? 17 : 0), lip = edge + 0.014 * Math.sin(seed * 3.4), z02 = near + 7e-3, z12 = far - 6e-3, point = (x, z, y = 0) => [side * x, peak - x * slope + row * 0.014 + y, z], a = point(lip, z02), b = point(lip + 8e-3 * Math.sin(seed), z12), c = point(inside, z12), d = point(inside, z02);
        if (roof.quad(a, b, c, d, palette[seed % 7]), roof.quad(a, point(lip, z02, -0.033), point(lip, z12, -0.033), b, "#3e5b52"), seed % 4 === 1 && z12 - z02 > 0.19) {
          let z = z02 + (z12 - z02) * 0.4;
          roof.face(point(lip - 8e-3, z, 4e-3), point(lip - 0.013, z + 0.016, 4e-3), point(lip - 0.2, z + 0.023, 4e-3), "#8e9b80");
        }
      }
    }
    let line = (z, base, h) => [[0, peak + base, z], [side * 1.73, peak - 1.73 * slope + base, z], [side * 1.73, peak - 1.73 * slope + base - h, z], [0, peak + base - h, z]];
    for (let z of [front + 7e-3, rear - 7e-3])
      roof.quad(...line(z, 0.04, 0.118), "#956e49"), roof.quad(...line(z + Math.sign(z) * 5e-3, -4e-3, 0.033), "#d7bc89");
    roof.box(side * 1.68, 1.36, 0.01, 0.082, 0.1, 3.18, "#725438"), roof.quad(
      [0, peak - 0.027, rear + 0.011],
      [side * 1.695, peak - 1.695 * slope - 0.027, rear + 0.011],
      [side * 1.695, peak - 1.695 * slope - 0.027, front - 0.011],
      [0, peak - 0.027, front - 0.011],
      "#3e5147"
    );
  }
  roof.box(0, 2.86, 0, 0.148, 0.116, 3.24, "#887052");
  for (let z of [-1.46, 0.02, 1.47]) roof.box(0, 2.874, z, 0.157, 0.105, 0.073, "#b1a282");
  for (let n = 0; n < 5; n++) {
    let y = 1.47 + n * 0.2, w = 2 * (2.76 - y - 0.08) / 0.84;
    gable.box(0, y, 1.2, w, 0.185, 0.066, ["#b48759", "#a77a50", "#af8258", "#a47c56", "#ae845a"][n]), gable.box(0, y, -1.092, w, 0.205, 0.082, ["#8d684b", "#9a7353", "#a17350", "#916449", "#a17b56"][n]);
  }
  gable.box(0, 1.81, 1.258, 0.55, 0.47, 0.045, "#624a36"), gable.box(0, 1.82, 1.286, 0.486, 0.397, 0.027, "#718677");
  for (let x of [-0.185, 0.185]) gable.box(x, 1.97, 1.307, 0.028, 0.028, 0.018, "#d1ba87");
  gable.box(0, 1.814, 1.31, 0.041, 0.25, 0.021, "#edd2a0", -0.54), gable.quad([0.02, 1.904, 1.324], [0.113, 1.927, 1.324], [0.166, 1.854, 1.324], [0.082, 1.85, 1.324], "#d2d8bc");
  for (let x of [-0.98, 0.98])
    joinery.box(x, 0.87, 1.045, 0.53, 0.41, 0.046, "#514b3d"), joinery.box(x, 0.87, 1.074, 0.44, 0.32, 0.03, "#c4a96c"), joinery.box(x, 0.868, 1.096, 0.032, 0.334, 0.024, "#826b48"), joinery.box(x, 0.867, 1.099, 0.46, 0.031, 0.026, "#92754c"), joinery.box(x, 0.654, 1.081, 0.56, 0.065, 0.118, "#caa371");
  for (let x of [-0.98, 0.98])
    joinery.box(x - 0.192, 0.868, 1.107, 0.111, 0.324, 0.025, "#715a46"), joinery.box(x + 0.191, 0.868, 1.107, 0.111, 0.324, 0.025, "#715a46"), joinery.box(x - 0.192, 0.823, 1.123, 0.021, 0.028, 0.017, "#9d8768"), joinery.box(x + 0.191, 0.823, 1.123, 0.021, 0.028, 0.017, "#9d8768"), joinery.quad([x - 0.124, 0.891, 1.118], [x + 0.072, 1.016, 1.118], [x + 0.103, 1.014, 1.118], [x - 0.102, 0.87, 1.118], "#e1c68b");
  for (let z of [-1.106, 1.169]) gable.face([-1.36, 1.385, z], [1.36, 1.385, z], [0, 2.757, z], "#72563e");
  hut.add(
    campHutFinish231(joinery.mesh("Crew hut · shutters and windows"), 1),
    campHutFinish231(gable.mesh("carpenters-gable"), 1),
    campHutFinish231(roof.mesh("green-shingled-bunkhouse"), 0),
    campHutLogShell231(),
    campHutThreshold231(),
    campHutApron231()
  ), hut.rotation.y = Math.PI;
  let anchored = new rt();
  return anchored.name = "Дом лесоруба · крыльцо к точке найма", anchored.add(hut), anchored;
}
function aq() {
  return campCrewHut();
}
function oq(a, t) {
  return campGoodsDeck(a, t);
}
var rq = { lodge: "smoked_meat", spinning: "yarn", ...tq };
function lq(a, t) {
  let e = new rt();
  e.add(Dt(se(a, 0.12, a, ne.woodDark, 0.04), 0, 0.06, 0));
  let i = Math.round(a / 0.38);
  for (let s = 0; s < i; s++) e.add(Dt(se(a - 0.05, 0.08, 0.3, ne.woodLight, 0.03), 0, 0.16, -a / 2 + 0.19 + s * (a - 0.38) / Math.max(1, i - 1)));
  let n = Ji(ia(t), 1.05, 0.62);
  return n.position.set(a / 2 - 0.05, 0, -a / 2 - 0.05), e.add(n), e;
}
function campMeatStall228() {
  let stage = new rt(), b = new CampTimberBatch(), finish = [], orig = b.face;
  stage.name = "Мясной прилавок · навес и настил";
  let stamp = [0, 0, 0, 0], seed = 95601, rnd = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  b.face = function(pa,pb,pc,rgb,dye) {
    orig.call(this,pa,pb,pc,rgb,dye);
    for (let n = 0; n < 3; n++) finish.push(stamp[0],stamp[1],stamp[2],stamp[3]);
  };
  let kind = (k, a) => stamp = [k, a, rnd() * 8, rnd() * 8], B3 = (x, y3, z, w, h, d, c, k = 0, a = 0, roll = 0) => {
    kind(k, a), b.box(x, y3, z, w, h, d, c, roll);
  }, p = Oe.pad_meat, y = (x, z) => CAMP_START_FLOOR_238.offsetAt(p.x + x, p.z + z), planks = ["#b78c61", "#c59b6c", "#a97d55", "#b98b5f", "#ad825a", "#bd956a"], slate = ["#777568", "#8e897a", "#6e6c63", "#988b79", "#817c6c"], oak = "#795336", cedar = "#a07854", iron = "#575a4d";
  function stone(x, z, rx2, rz, H, s) {
    kind(1, 0);
    let N = 8, L = [], M = [], U = [], yaw = rnd() * 6.28, gy = y(x, z);
    for (let i = 0; i < N; i++) {
      let a = i * 6.283185307 / N + yaw, r = 0.89 + rnd() * 0.2, dx2 = Math.cos(a) * rx2 * r, dz = Math.sin(a) * rz * r;
      L.push([x + dx2, y(x + dx2, z + dz) - 0.023, z + dz]), M.push([x + dx2, gy + H * 0.47, z + dz]), U.push([x + dx2 * 0.75, gy + H * (0.86 + rnd() * 0.16), z + dz * 0.73]);
    }
    for (let i = 0; i < N; i++) {
      let j = (i + 1) % N, c = slate[(i + s) % 5];
      b.quad(L[i], L[j], M[j], M[i], c, 0.77), b.quad(M[i], M[j], U[j], U[i], c), b.face([x, gy + H, z], U[j], U[i], c, 1.08);
    }
  }
  for (let x of [-0.674, 0.674]) {
    for (let z of [-0.56, 0.57]) stone(x, z, 0.174, 0.18, 0.112, x < 0 ? 2 : 1);
    B3(x, 0.111, 0, 0.148, 0.11, 1.62, oak, 0, 2);
  }
  for (let i = 0; i < 6; i++) {
    let z = -0.657 + i * 0.262;
    B3(0, 0.153, z, 1.595, 0.094, 0.255, planks[i]);
    for (let x of [-0.648, 0.652]) B3(x, 0.204, z, 0.026, 8e-3, 0.024, iron, 3);
    kind(0, 0), b.quad([-0.75, 0.203, z - 0.123], [0.74, 0.203, z - 0.123], [0.769, 0.197, z - 0.128], [-0.771, 0.197, z - 0.128], planks[i], 1.13);
  }
  B3(0, 0.096, 0.782, 1.607, 0.076, 0.085, "#8a6446", 0, 0), B3(0, 0.086, -0.796, 1.601, 0.091, 0.092, "#886345");
  for (let x of [-0.786, 0.786]) {
    let lo2 = y(x, -0.815) + 0.064;
    stone(x, -0.815, 0.172, 0.181, 0.135, 3), B3(x, (2.217 + lo2) * 0.5, -0.815, 0.125, 2.217 - lo2, 0.125, oak, 0, 1), B3(x, 2.224, -0.81, 0.179, 0.116, 0.176, cedar, 0, 1), kind(0, 2), campCookRod35(b, [x, 1.6, -0.81], [x, 2.191, -0.158], 0.052, 0.049, cedar, 6), campCookRod35(b, [x, 2.219, -0.927], [x, 2.299 + 0.1, 0.636], 0.044, 0.039, oak, 7), campCookRod35(b, [x, 2.308, -0.923], [x, 2.355, 0.646], 0.022, 0.022, "#856344", 7);
  }
  B3(0, 2.222, -0.813, 1.74, 0.107, 0.116, cedar), B3(0, 2.342, 0.614, 1.85, 0.063, 0.071, oak), B3(0, 2.284, -0.921, 1.84, 0.059, 0.069, oak), B3(-0.01, 2.147, 0.644, 1.08, 0.245, 0.054, "#6f3b35"), B3(-0.01, 2.28, 0.65, 1.152, 0.031, 0.067, "#ae805e"), B3(-0.01, 2.015, 0.65, 1.152, 0.029, 0.067, "#ae805e");
  let glyph = [
    [[[0, 0], [0, 0.143], [0.054, 0.064], [0.112, 0.143], [0.112, 0]]],
    [[[0.102, 0], [0.102, 0.143], [0.029, 0.143], [0.013, 0.126], [0.013, 0.094], [0.03, 0.079], [0.102, 0.079]], [[0.056, 0.079], [5e-3, 0]]],
    [[[0.107, 0.127], [0.086, 0.143], [0.025, 0.143], [5e-3, 0.112], [5e-3, 0.034], [0.023, 5e-3], [0.082, 5e-3], [0.11, 0.022]]],
    [[[0.032, 2e-3], [0.083, 2e-3], [0.106, 0.025], [0.106, 0.116], [0.083, 0.143], [0.031, 0.143], [6e-3, 0.118], [6e-3, 0.026], [0.032, 2e-3]]]
  ];
  for (let n = 0; n < 4; n++) for (let path of glyph[n]) for (let i = 0; i < path.length - 1; i++) {
    let [u, v] = path[i], [U, V] = path[i + 1], x = -0.295 + n * 0.153 + u, X = -0.295 + n * 0.153 + U, Y = 2.073 + v, H = 2.073 + V, z = 0.681, len = Math.hypot(X - x, H - Y), dx2 = (Y - H) * 0.01 / len, dy = (X - x) * 0.01 / len;
    kind(0, 1), b.quad([x + dx2, Y + dy, z], [X + dx2, H + dy, z], [X - dx2, H - dy, z], [x - dx2, Y - dy, z], "#f4dda9");
  }
  for (let x of [-0.414, 0.409]) B3(x, 2.15, 0.678, 0.034, 0.032, 0.012, "#d7ad71", 3);
  for (let i = 0; i < 12; i++) {
    let x = (i < 6 ? -1 : 1) * (0.87 + rnd() * 0.18), z = -0.91 + rnd() * 0.63, Y = y(x, z);
    if (!(CAMP_START_FLOOR_238.track(p.x + x, p.z + z) < 0.4)) {
      i % 3 === 0 && stone(x, z, 0.043 + rnd() * 0.051, 0.048 + rnd() * 0.045, 0.038, i);
      for (let j = 0; j < 4; j++) {
        let a = rnd() * 6.28, dx2 = Math.cos(a) * 0.075, dz = Math.sin(a) * 0.075;
        kind(0, 1), b.face([x + dz * 0.25, Y + 9e-3, z - dx2 * 0.25], [x - dz * 0.28, Y + 9e-3, z + dx2 * 0.28], [x + dx2, y(x + dx2, z + dz) + 0.07 + rnd() * 0.095, z + dz], ["#78864c", "#6d7f44", "#61743e"][j % 3], 0.93);
      }
    }
  }
  let body = b.mesh("Meat stall · cedar deck and fieldstone");
  body.geometry.setAttribute("depotFinish223", new ce(finish, 4)), campDepotFinish223(body.material);
  let canopy = campMeatCanvas228();
  stage.add(body, canopy);
  let contact = campMeatGround228(y);
  return contact.userData.siteArt224 = !0, stage.add(contact), stage;
}
function campMeatCanvas228() {
  let b = new CampTimberBatch(), C = ["#9e5349", "#a65950", "#a1544a", "#a4564b", "#9c5348", "#a85a4e"], N = 12, M = 9, pt2 = (i, j) => {
    let u = i / N, v = j / M, x = -0.96 + u * 1.92, z = -0.943 + v * 1.653, sag = -0.057 * Math.sin(Math.PI * u) * (0.65 + 0.35 * Math.sin(v * Math.PI)), rain = -0.052 * Math.sin(Math.PI * v);
    return [x, 2.331 + v * 0.083 + sag + rain + Math.sin(u * 19.5) * 6e-3 * v, z];
  };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    let col = i === 0 || i === N - 1 || j === 0 || j === M - 1 ? "#bd9b68" : C[(i >> 1) % C.length];
    b.quad(pt2(i, j), pt2(i + 1, j), pt2(i + 1, j + 1), pt2(i, j + 1), col, 1);
  }
  for (let i = 0; i < N; i++) {
    let a = pt2(i, M), c = pt2(i + 1, M), d = [c[0], c[1] - 0.073 - i % 2 * 0.012, c[2] - 0.033], e = [a[0], a[1] - 0.073 - (i + N - 1) % 2 * 0.012, a[2] - 0.033];
    b.quad(a, c, d, e, "#ad7555", 0.95), b.quad(e, d, [d[0], d[1] - 0.027, d[2] - 9e-3], [e[0], e[1] - 0.027, e[2] - 9e-3], "#d2ad71", 1.04);
  }
  let mesh = b.mesh("Meat stall · sewn canvas with reinforced hem"), mat = mesh.material;
  return mat.customProgramCacheKey = () => "camp-stall-cloth228", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vMeatCanvas228;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vMeatCanvas228=position;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vMeatCanvas228;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 canopy228=vMeatCanvas228;
    vec2 weave228=canopy228.xz*vec2(131.,127.);
    float fade228=1.-smoothstep(.68,1.8,length(fwidth(weave228)));
    float coarse228=sin(canopy228.x*67.+canopy228.z*10.)*sin(canopy228.z*57.);
    float fadeCoarse228=1.-smoothstep(.70,1.70,length(fwidth(canopy228.xz*61.)));
    float seams228=pow(.5+.5*cos((canopy228.x+.960)*19.635),12.);
    float weather228=sin(canopy228.x*7.+canopy228.z*8.)*cos(canopy228.z*11.);
    diffuseColor.rgb*=1.+.112*sin(weave228.x)*cos(weave228.y)*fade228+.073*coarse228*fadeCoarse228+.074*weather228-.113*seams228;
   `);
  }, mesh;
}
function campMeatGround228(h) {
  let p = [], alpha = [], indices = [], rings = [0.014, 0.47, 0.77, 1];
  for (let k = 0; k < rings.length; k++) for (let i = 0; i < 24; i++) {
    let t = i * 6.283185307 / 24, r = rings[k] * (1 + 0.045 * Math.sin(i * 1.25) + 0.028 * Math.cos(i * 0.9)), x = 1.285 * Math.cos(t) * r, z = -0.06 + 1.23 * Math.sin(t) * r, bank = 0.052 * Math.exp(-(Math.pow((Math.abs(x) - 0.85) / 0.28, 2) + Math.pow((z + 0.71) / 0.37, 2)));
    if (p.push(x, h(x, z) + 0.017 + bank, z), alpha.push([0.7, 0.69, 0.38, 0][k]), k) {
      let u = (k - 1) * 24 + i, v = (k - 1) * 24 + (i + 1) % 24;
      indices.push(u, u + 24, v, v, u + 24, v + 24);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("aMeatGround228", new ce(alpha, 1)), g.setIndex(indices), g.computeVertexNormals();
  let mat = new _s({ color: "#8c7757", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.customProgramCacheKey = () => "camp-meat-bank228", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aMeatGround228;varying float vMeatGround228;varying vec2 vMeatSoil228;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vMeatGround228=aMeatGround228;vMeatSoil228=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vMeatGround228;varying vec2 vMeatSoil228;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 earth228=vMeatSoil228;
    float tide228=sin(earth228.x*11.+sin(earth228.y*9.)*.8)*cos(earth228.y*13.+earth228.x*5.);
    float gravel228=sin(earth228.x*61.+sin(earth228.y*27.)*2.)*cos(earth228.y*51.+earth228.x*17.);
    float soft228=(1.-smoothstep(.0,.47,length(max(abs(earth228)-vec2(.72,.74),0.))))*.25;
    diffuseColor.rgb*=1.+tide228*.118+gravel228*.102*(1.-smoothstep(.70,1.90,length(fwidth(earth228*60.))))-soft228;
    diffuseColor.a*=vMeatGround228*(.90+.10*tide228);
   `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Meat stall · worn earth and contact shadow", mesh.receiveShadow = !0, mesh;
}
function cq() {
  return campMeatStall228();
}
var hq = { workbench: eq, pad_meat: cq, sawmill: sq, hut: aq };
function rA(a) {
  let t = Gt.buildModel(a);
  return hq[a] ?? W2[t] ?? oA[t] ?? (Tc[t] ? () => new rt() : null);
}
var _l = { warehouse2: gt.warehouse }, dq = { warehouse2: Qt.warehouse2, sawmill2: it.plank, lodge2: Qt.lodge, spinning2: Qt.spinning, hut2: Qt.porter, lodge3: Qt.lodge, ...$2 }, uq = /* @__PURE__ */ new Set(["cashier_hire", "porter_hire", "lumberjack2_hire", "sawmill2", "lodge2", "spinning2", "hut2", ..._2]);
function Gd(a) {
  let t = new rt(), e = Ji(a, 1, 0.8);
  t.add(e);
  let i = Ji(it.up, 1.9, 0.55, "#c9f0a8");
  return i.position.set(0.55, 0, 0), t.add(i), t;
}
var lA = { value: 0 }, Jr = null, campPlanMotion60 = matchMedia("(prefers-reduced-motion: reduce)");
function Aq() {
  if (Jr) return Jr;
  let mat = new we({ color: "#81c7bb", transparent: !0, opacity: 0.32, depthWrite: !1, fog: !0 }), motion = { value: campPlanMotion60.matches ? 0 : 1 };
  return campPlanMotion60.addEventListener("change", (e) => {
    motion.value = e.matches ? 0 : 1;
  }), mat.onBeforeCompile = (shader) => {
    shader.uniforms.uT = lA, shader.uniforms.uPlanMotion = motion, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying float vPlanHeight;
varying float vPlanEdge;`).replace("#include <project_vertex>", `#include <project_vertex>
vPlanHeight=(modelMatrix*vec4(transformed,1.)).y;
vPlanEdge=1.-abs(dot(normalize(normalMatrix*normal),normalize(-mvPosition.xyz)));`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
uniform float uT;
uniform float uPlanMotion;
varying float vPlanHeight;
varying float vPlanEdge;`).replace("#include <color_fragment>", `#include <color_fragment>
float wave=.5+.5*cos(6.28318*(vPlanHeight*2.75-uT*.26*uPlanMotion));
float line=smoothstep(.78,.98,wave);
float edge=smoothstep(.22,.92,vPlanEdge);
diffuseColor.rgb*=.73+.27*line+.28*edge;
diffuseColor.a*=.39+.40*line+.42*edge;`);
  }, mat.customProgramCacheKey = () => "camp-construction-drawing-60", Jr = mat;
}
function fq() {
  let t = document.createElement("canvas");
  t.width = t.height = 256;
  let e = t.getContext("2d"), i = e.createRadialGradient(256 / 2, 256 / 2, 256 * 0.1, 256 / 2, 256 / 2, 256 / 2);
  i.addColorStop(0, "rgba(95,228,255,0.18)"), i.addColorStop(0.8, "rgba(95,228,255,0.32)"), i.addColorStop(0.95, "rgba(150,240,255,0.7)"), i.addColorStop(1, "rgba(150,240,255,0)"), e.fillStyle = i, e.beginPath(), e.arc(256 / 2, 256 / 2, 256 / 2, 0, Math.PI * 2), e.fill(), e.strokeStyle = "rgba(255,255,255,0.9)", e.lineWidth = 7, e.setLineDash([18, 14]), e.beginPath(), e.arc(256 / 2, 256 / 2, 256 / 2 - 16, 0, Math.PI * 2), e.stroke();
  let n = new _o(t);
  return n.colorSpace = Qe, n;
}
const campScaffolds = new Map();
function campSiteScaffold(e) {
  let rig = campScaffolds.get(e);
  if (!rig) {
    rig = new rt();
    for (let n of [-1, 1]) for (let s of [-1, 1]) rig.add(Dt(Ke(0.05, 0.05, 2.2, ne.woodLight, 6), n * e * 0.7, 1.1, s * e * 0.7));
    for (let n of [0.8, 1.7]) rig.add(Dt(se(e * 1.5, 0.06, 0.12, ne.wood, 0.02), 0, n, e * 0.7), Dt(se(e * 1.5, 0.06, 0.12, ne.wood, 0.02), 0, n, -e * 0.7));
    campScaffolds.set(e,rig);
  }
  return rig.clone();
}
var Od = null, pq = class {
  constructor(t, e, localSite = !1, source = null) {
    this.id = t;
    let i = Gt.buildModel(t);
    i === "gate_oak" || i === "gate_spruce" ? this.ghost = Gd(i === "gate_oak" ? Mt.gateOak : Mt.gateSpruce) : this.ghost = _l[i] || Tc[i] ? Gd(dq[i] ?? it.up) : source ? planCopy(source, rt, Ft) : rA(t)(), localSite && campAssemblySites.has(t) ? (this.assembly = campAssemblyKit(t, e, this.ghost), this.group.add(this.assembly.rig)) : this.ghost.traverse((n) => {
      let s = n;
      s.isMesh && (s.material = Aq(), s.castShadow = !1, s.receiveShadow = !1, (s.userData.depotFloor223 || s.userData.siteArt224) && (s.visible = !1));
    }), Od ??= fq(), this.floor = new Ft(new ts(e, 40).rotateX(-Math.PI / 2), new we({ map: Od, transparent: !0, depthWrite: !1, fog: !1 })), this.assembly && (this.floor.geometry.dispose(), this.floor.geometry = new Zi(e * 2.12, e * 2.12).rotateX(-Math.PI / 2), this.floor.material.map = campPlanTexture(t)), this.floor.position.y = 0.04, this.floor.renderOrder = 1, this.prog = new Ft(new ke(), new we({ color: "#7cff8a", transparent: !0, opacity: 0.95, depthWrite: !1, fog: !1, side: oi })), this.prog.position.y = 0.05, this.prog.renderOrder = 2, this.prog.userData.r = e, this.scaffold = new rt();
    if (!this.assembly) this.scaffold = campSiteScaffold(e);
    this.scaffold.visible = !1, this.group.add(this.ghost, this.floor, this.prog, this.scaffold);
  }
  group = new EstateSceneGroup();
  ghost;
  floor;
  prog;
  lastK = -1;
  scaffold;
  setProgress(t) {
    let e = Math.round(t * 60) / 60;
    if (e === this.lastK) return;
    this.lastK = e;
    const i = this.prog.userData.r;
    const ring = this.prog.geometry;
    // Keep a single buffer throughout the payment and building phases.
    if (!ring.index) {
      if (e > 0) {
        ring.dispose();
        this.prog.geometry = new Xs(i-.16,i-.02,48,1,Math.PI/2,-e*Math.PI*2).rotateX(-Math.PI/2);
        this.prog.geometry.boundingSphere = new Ri(new T(), i);
      }
      return;
    }
    ring.setDrawRange(0,e > 0 ? 48*6 : 0);
    if (!e) return;
    const a=ring.attributes.position;
    for(let j=0;j<=48;j++) {
      const theta=Math.PI/2-j/48*e*Math.PI*2;
      const x=Math.cos(theta), z=-Math.sin(theta);
      a.setXYZ(j,(i-.16)*x,0,(i-.16)*z);
      a.setXYZ(j+49,(i-.02)*x,0,(i-.02)*z);
    }
    a.needsUpdate = true;
  }
  update(t, e, i) {
    if (this.assembly) {
      campDrawAssembly(this, e);
      return;
    }
    let phase = campPlanMotion60.matches ? 0 : t;
    this.floor.rotation.y = phase * 0.16;
    let n = 1 + Math.sin(phase * 2) * 9e-3 * i;
    this.ghost.scale.setScalar(n), this.ghost.position.y = i ? Math.abs(Math.sin(phase * 2)) * 0.035 : 0, this.scaffold.visible = e, this.id;
  }
};
function Ko(a, t) {
  return Math.abs(a) < 24 && t > -30 && t < 14;
}
var mq = class {
  constructor(t) {
    this.game = t;
    this.sites = Object.keys(Oe).filter(id => t.builds.has(id) && rA(id));
    this.decks = Uo.filter(e => e.build && e.build !== e.id && t.pads.has(e.id));
    this.queue = new SiteQueue(job => {
      if (typeof job === "string") {
        if (this.game.isBuilt(job)) this.structure(job);
        else this.plan(job);
      } else this.deck(job);
    });
    this.wbRing = new Ft(new Xs(Cn.r - 0.15, Cn.r, 32).rotateX(-Math.PI / 2), new we({ color: "#7be05a", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1 })), this.wbRing.position.set(Cn.x, 0.04, Cn.z), this.wbRing.renderOrder = 1, this.wbRing.visible = !1, this.group.add(this.wbRing);
  }
  group = new rt();
  holos = /* @__PURE__ */ new Map();
  real = /* @__PURE__ */ new Map();
  grow = /* @__PURE__ */ new Map();
  saw = null;
  wbRing;
  pads = /* @__PURE__ */ new Map();
  replaces = /* @__PURE__ */ new Map();
  wheels = [];
  smokes = [];
  swings = [];
  // Share the original geometry. A restored, finished site needs no plan.
  // Clone the authored pose before moving the machine into the world.
  prototypes = new Map();
  source(id) {
    if (!this.prototypes.has(id)) this.prototypes.set(id, rA(id)());
    return this.prototypes.get(id);
  }
  plan(id) {
    let o = this.holos.get(id);
    if (o) return o;
    this.queue.take(id);
    const n = Oe[id], s = Gt.buildModel(id);
    const body = _l[s] || Tc[s] || uq.has(s) ? null : this.source(id);
    o = new pq(id,n.r,true,body);
    o.group.position.set(n.x,0,n.z);
    o.group.rotation.y = _l[s] ? 0 : n.rot ?? 0;
    o.group.visible = false;
    if (id === "sawmill") o.ghost.rotation.y = Math.PI / 2;
    this.holos.set(id,o);
    this.group.add(o.group);
    return o;
  }
  structure(e) {
    let r = this.real.get(e);
    if (r) return r;
    this.queue.take(e);
    const n = Oe[e], s = Gt.buildModel(e), l = _l[s] ?? n;
    r = uq.has(s) ? new rt() : this.source(e);
    this.prototypes.delete(e);
    r.position.set(l.x,0,l.z);
    r.rotation.y = e === "sawmill" ? Math.PI/2 : e === "workbench" ? 0 : l.rot ?? 0;
    r.visible = false;
    r.add(ui(n.r*1.1,.3));
    r.traverse(h => {
      const tag = h.userData.anim;
      if (tag === "saw") this.saw = h;
      if (tag === "wheel" || tag === "spindle261") this.wheels.push({id:e, o:h});
      if (tag === "smoke") this.smokes.push({id:e, o:h});
      if (tag === "swing") this.swings.push(h);
    });
    this.real.set(e,r);
    this.group.add(r);
    return r;
  }
  deck(e) {
    if (this.pads.has(e.id)) return this.pads.get(e.id);
    this.queue.take(e);
    let n = e.trap ? H2() : e.id === "saw_in" || e.id === "saw_out" ? oq(e.hw * 2, e.id === "saw_in" ? "log" : "plank") : e.id === "spin_in" || e.id === "spin_out" ? campSpinningRack234(e) : e.id === "tan_hide" || e.id === "tan_log" || e.id === "tan_out" ? campTanneryDeck236(e) : e.id === "jam_berry" || e.id === "jam_log" || e.id === "jam_out" ? campPreservesDeck237(e) : e.id === "coal_in" || e.id === "coal_out" ? campCoalDeck239(e) : e.id === "smelt_ore" || e.id === "smelt_coal" || e.id === "smelt_out" ? campSmelterDeck241(e) : lq(e.hw * 2, e.accepts[0] ?? rq[Gt.buildModel(e.build)] ?? "log");
    n.position.set(e.x, 0, e.z), n.visible = !1, this.pads.set(e.id, n), this.group.add(n);
    return n;
  }
  async restore() {
    // Restore in short batches behind the letter so visible workshop shaders
    // are compiled at the same time as the trees, before the first frame.
    const n=this.game, s=n.world.hero, available=n.visibleHolos();
    let start=performance.now();
    for (const id of this.sites) {
      const task=n.builds.get(id), spot=_l[Gt.buildModel(id)] ?? Oe[id];
      if (task.state === "done" && Ko(spot.x-s.x, spot.z-s.z)) this.structure(id);
      else if (task.state === "building" || available.includes(task)) this.plan(id);
      if (performance.now()-start>10) {
        await campNextPaint();
        start=performance.now();
      }
    }
    for (const spot of this.decks) {
      if (n.pads.get(spot.id).built && Ko(spot.x-s.x, spot.z-s.z)) this.deck(spot);
      if (performance.now()-start>10) {
        await campNextPaint();
        start=performance.now();
      }
    }
    this.update(0,0,null);
  }
  prepare(id) {
    for (const e of this.decks) if (e.build === id && !this.pads.has(e.id)) this.queue.add(e);
    if (!this.real.has(id) && !this.prototypes.has(id) && !uq.has(Gt.buildModel(id))) this.structure(id);
    for (const next of B.builds) {
      if (next.unlock !== id && !(id === "trail_birch" && next.id === "sawmill")) continue;
      if (!this.holos.has(next.id) && !this.game.isBuilt(next.id) && this.sites.includes(next.id)) this.queue.add(next.id);
    }
  }
  pop(t) {
    this.grow.set(t, 0);
    let e = Tc[Gt.buildModel(t)];
    e && this.real.has(e) && this.grow.set(e, 0.35);
  }
  holoPos(t) {
    let e = Oe[t];
    return new T(e.x, 1, e.z);
  }
  update(t, e, i) {
    lA.value = e;
    let n = this.game, s = n.world.hero, available = n.visibleHolos();
    if (!this.started) {
      this.started = true;
      for (const id of ["workbench","trail_birch","pad_meat","pad_wool"]) if (!n.isBuilt(id)) this.queue.add(id);
    }
    for (const o of this.sites) {
      const l = n.builds.get(o), building = l.state === "building", c = building || available.includes(l);
      let r = c ? this.plan(o) : this.holos.get(o);
      if (r) r.group.visible = c;
      if (c) {
        if (building && !r.prepared) {
          this.prepare(o);
          r.prepared = true;
        }
        let A = n.buildDef(o), p = n.remaining(o), g = A.coins + Object.values(A.items).reduce((f, x) => f + x, 0), m = p.coins + Object.values(p.items).reduce((f, x) => f + x, 0);
        r.setProgress(l.state === "building" ? l.timer / A.buildSec : 1 - m / Math.max(1, g)), r.prog.material.color.set(l.state === "building" ? "#ffd24a" : "#7cff8a"), r.update(e, l.state === "building", i === o ? 1 : 0);
      }
      const d = l.state === "done", type = Gt.buildModel(o), u = this.replaces.get(type);
      if (u) u.visible = !d && !(c && r.assembly);
      if (d) {
        const at = _l[type] ?? Oe[o];
        const shown = Ko(at.x-s.x, at.z-s.z);
        const h = shown ? this.structure(o) : this.real.get(o);
        if (!h) {
          if (Math.abs(at.x-s.x)<32 && Math.abs(at.z-s.z)<38) this.queue.add(o);
          continue;
        }
        h.visible = shown;
        let A = this.grow.get(o);
        if (A !== void 0) {
          A = Math.min(1, A + t * 1.6), this.grow.set(o, A);
          let p = campAssemblySites.has(o) ? 1 - 0.027 * Math.sin(A * Math.PI * 2) * (1 - A) : A < 1 ? 1 - Math.cos(A * Math.PI * 2.5) * Math.exp(-A * 4) : 1;
          h.scale.set(1 + (1 - p) * 0.3, Math.max(0.01, p), 1 + (1 - p) * 0.3), A >= 1 && this.grow.delete(o);
        }
      }
    }
    for (const def of this.decks) {
      const show = n.pads.get(def.id).built && Ko(def.x-s.x,def.z-s.z);
      const deck = show ? this.deck(def) : this.pads.get(def.id);
      if (deck) deck.visible = show;
      else if (n.pads.get(def.id).built && Math.abs(def.x-s.x)<32 && Math.abs(def.z-s.z)<38) this.queue.add(def);
    }
    this.wbRing.visible = n.isBuilt("workbench"), this.wbRing.material.opacity = 0.65 + Math.sin(e * 4) * 0.2, this.saw && n.sawWorking() && (this.saw.rotation.z -= t * 14);
    for (let o of this.wheels)
      o.o.userData.spindle261 ? campSpindlePose261(o.o, t, n) : this.working(o.id) && (o.o.rotation.x -= t * 6);
    let kitchen237 = this.real.get("jam");
    kitchen237?.visible && campPreservesHeat237(kitchen237, n.factoryWorking("jam"), e);
    let coal239 = this.real.get("charcoal");
    coal239?.visible && campCoalHeat239(coal239, n.factoryWorking("charcoal"), e);
    let smelter241 = this.real.get("smelter");
    smelter241?.visible && campSmelterHeat241(smelter241, n.factoryWorking("smelter"), n.factoryProgress("smelter"), e);
    for (let o of this.swings) o.rotation.z = Math.sin(e * 1.7) * 0.06;
  }
  working(t) {
    return t === "charcoal" || t === "smelter" ? this.game.factoryWorking(t) : Gt.working(this.game, t);
  }
}, Vs = { x0: -15, x1: 15, z0: -45, z1: -16.6 }, ys = { x0: -46, x1: -16.6, z0: -15, z1: 15 }, gq = { x: 0, z: -15.6, rot: 0 }, xq = { x: -15.6, z: 0, rot: Math.PI / 2 }, yo = (a, t, e, i = 0) => a > e.x0 - i && a < e.x1 + i && t > e.z0 - i && t < e.z1 + i;
function bq() {
  let a = [];
  for (let t of [Vs, ys]) for (let e = t.x0 - 0.6; e <= t.x1 + 0.6; e += 2.2) for (let i = t.z0 - 0.6; i <= t.z1 + 0.6; i += 2.2) a.push({ x: e, z: i, r: 1.8 });
  for (let t = -10; t >= -17; t -= 1.4) a.push({ x: 0, z: t, r: 2.6 });
  for (let t = -10; t >= -17; t -= 1.4) a.push({ x: t, z: 0, r: 2.6 });
  return a;
}
var cn = qs ?? { x: 13.3, z: 5.2, cartX: 15.2, cartZ: 6.8 }, campOreMaterial200 = null, campOreHeights200 = [0.7, 0.55, 0.31, 0.13];
function campOreStage200(rock) {
  if (rock.full === !1 || rock.state === "empty" || rock.hp <= 0) return 3;
  let life = rock.hp / Math.max(1, rock.maxHp);
  return life > 0.71 ? 0 : life > 0.36 ? 1 : 2;
}
function campOreGeometry200(batch, name) {
  let mesh = batch.mesh(name);
  campOreMaterial200 ? (mesh.material.dispose(), mesh.material = campOreMaterial200) : (campOreMaterial200 = mesh.material, campOreMaterial200.side = 0);
  let a = mesh.geometry.attributes.position, n = mesh.geometry.attributes.normal, join = /* @__PURE__ */ new Map(), lookup = [];
  for (let i = 0; i < a.count; i++) {
    let k = Array.from(a.array.subarray(i * 3, i * 3 + 3), (v3) => Math.round(v3 * 1e5)).join("/"), v = join.get(k);
    v || join.set(k, v = [0, 0, 0]), v[0] += n.getX(i), v[1] += n.getY(i), v[2] += n.getZ(i), lookup.push(v);
  }
  for (let i = 0; i < a.count; i++) {
    let v = lookup[i], l = Math.hypot(...v) || 1, blend = 0.48, x = n.getX(i) * blend + v[0] / l * (1 - blend), y = n.getY(i) * blend + v[1] / l * (1 - blend), z = n.getZ(i) * blend + v[2] / l * (1 - blend), m = Math.hypot(x, y, z) || 1;
    n.setXYZ(i, x / m, y / m, z / m);
  }
  return n.needsUpdate = !0, mesh;
}
function campForestOre200(g, rock, rich) {
  let bed = new CampTimberBatch(), N = 12, Tau = 2 * Math.PI, rng = campFloorSeed175("iron outcrop / " + rock.id + " / 200"), angle = (rng() - 0.5) * 0.65, sz = 0.89 + rng() * 0.12, depth = 0.8 + rng() * 0.17, cs2 = Math.cos(angle), sn2 = Math.sin(angle), hts = campOreHeights200, to2 = (x, y, z) => [cs2 * x + sn2 * z, y, -sn2 * x + cs2 * z], w = Array.from({ length: N }, () => 0.82 + rng() * 0.32), lift = w.map(() => rng() - 0.48), tones = ["#68716d", "#737b75", "#778079", "#889083", "#555e56", "#677258"], seam = Math.floor(rng() * N), root = new rt(), base = campTerrainOffset187(g, rock.x, rock.z);
  root.name = "ore-outcrop200-" + rock.id, root.position.set(rock.x, base, rock.z), root.rotation.y = rock.z * 1.3, root.userData.oreId200 = rock.id;
  let at = (sx2, sy, sz0) => to2(sx2 * sz, sy, sz0 * depth), around = (radius, y, j, dx2 = 0, dz = 0) => {
    let a = j * Tau / N;
    return at(radius * w[j] * Math.cos(a) + dx2, y, radius * w[j] * Math.sin(a) + dz);
  }, inner = [], edge = [];
  for (let i = 0; i < N; i++) {
    let y = 0.024 + Math.max(0, lift[i]) * 0.09;
    edge.push(around(0.67, -0.023, i)), inner.push(around(0.51, y, i, -0.015, 0.026));
  }
  for (let i = 0; i < N; i++) {
    let j = (i + 1) % N, green = (i + seam) % N, color = green >= 2 && green <= 7 ? "#576849" : "#4c4f42";
    bed.quad(edge[i], inner[i], inner[j], edge[j], color, 0.87 + 0.17 * w[i]), bed.face([0, 0.015, 0], inner[j], inner[i], color, 0.91);
  }
  for (let k = 0; k < 4; k++) {
    let a = k * 2.39 + angle, rad = 0.48 + rng() * 0.09, cx2 = rad * Math.cos(a), cz = rad * Math.sin(a), width = 0.062 + rng() * 0.055, bottom = [], shoulder = [];
    for (let j = 0; j < 6; j++) {
      let a02 = j * Tau / 6, a12 = a02 + a, m = 0.76 + rng() * 0.3;
      bottom.push(at(cx2 + Math.cos(a12) * width * m, 8e-3, cz + Math.sin(a12) * width * m * 0.62)), shoulder.push(at(cx2 + Math.cos(a12) * width * 0.75 * m, 0.034 + rng() * 0.028, cz + Math.sin(a12) * width * 0.48 * m));
    }
    let tip = at(cx2 + width * 0.15, 0.065 + rng() * 0.044, cz - width * 0.1);
    for (let j = 0; j < 6; j++) {
      let k3 = (j + 1) % 6;
      bed.quad(bottom[j], shoulder[j], shoulder[k3], bottom[k3], tones[4]), bed.face(tip, shoulder[k3], shoulder[j], tones[1]);
    }
  }
  let skirt = campOreGeometry200(bed, "ore-fixed-bed200");
  skirt.castShadow = !1, root.add(skirt, ui(1.64, 0.25));
  let poses = [];
  for (let phase = 0; phase < 4; phase++) {
    let b = new CampTimberBatch(), height = hts[phase], edgeN = phase === 0 ? 0.55 : phase === 1 ? 0.52 : 0.47, points = [[-0.031, 0.51, 0, 0], [0.2, 0.58, 0.015, -0.015], [0.53, edgeN, -0.056, 0.028], [0.83, edgeN * 0.75, -0.105, 0.032], [0.98, edgeN * 0.51, -0.105, 0.017]].map(([y, rad, dx2, dz], r) => w.map((m, j) => {
      let up2 = y * height + (r ? lift[j] * (phase === 3 ? 0.074 : 0.115) : 0);
      if (r >= 3 && phase > 0) {
        let bite = (j - seam + N) % N;
        up2 -= (bite < 4 ? 0.11 * Math.sin(bite / 4 * Math.PI) + 0.025 : 0) * (phase === 3 ? 0.32 : 1);
      }
      return around(rad, up2, j, dx2, dz);
    })), lerp = (a, c, t) => a.map((v, k) => v + (c[k] - v) * t);
    for (let r = 1; r < points.length; r++) for (let i = 0; i < N; i++) {
      let j = (i + 1) % N, [A, B3, C, D] = [points[r - 1][i], points[r][i], points[r][j], points[r - 1][j]], f = (i - seam + N) % N, baseColor = tones[r === 1 ? 4 : r === 2 ? 0 : r === 3 ? 1 : 2];
      if (phase < 3 && r === 2 && f < 8 && !(phase === 2 && (f === 2 || f === 3 || f === 6))) {
        let path = (t) => 0.2 + 0.065 * t + 0.13 * Math.sin(t * 0.96) + 0.04 * Math.cos(t * 2.6), left = path(f), right = path(f + 1), halfL = (phase === 2 ? 0.095 : 0.155) * (0.56 + 0.44 * Math.abs(Math.sin(f * 1.48 + 0.8))), halfR = (phase === 2 ? 0.095 : 0.155) * (0.56 + 0.44 * Math.abs(Math.sin((f + 1) * 1.48 + 0.8))), lo2 = lerp(A, B3, left - halfL), hi2 = lerp(A, B3, left + halfL), ro2 = lerp(D, C, right - halfR), rh2 = lerp(D, C, right + halfR), lm2 = lerp(A, B3, left - halfL * 0.55), lh2 = lerp(A, B3, left + halfL * 0.57), rm2 = lerp(D, C, right - halfR * 0.55), rr2 = lerp(D, C, right + halfR * 0.57);
        b.quad(A, lo2, ro2, D, baseColor, 0.96), b.quad(lo2, lm2, rm2, ro2, f % 3 === 0 ? "#82694e" : "#846f56");
        let t02 = 0.24 + 0.11 * Math.cos(f * 1.77), t12 = 0.63 + 0.12 * Math.sin(f * 1.91), K = lerp(lm2, rm2, t02), L = lerp(lh2, rr2, t02 + 0.07), Q = lerp(lm2, rm2, t12), P = lerp(lh2, rr2, t12 - 0.04);
        b.quad(lm2, lh2, L, K, "#596168"), b.quad(K, L, P, Q, f % 3 === 1 ? "#86908e" : f % 3 === 2 ? "#4e5861" : "#737b7f"), b.quad(Q, P, rr2, rm2, "#5b6469"), b.quad(lh2, hi2, rh2, rr2, f % 2 ? "#94775a" : "#897156"), b.quad(hi2, B3, C, rh2, baseColor, 1.04);
      } else b.quad(A, B3, C, D, baseColor, 0.92 + 0.13 * w[i]);
    }
    let top = points[4], center = at(-0.095, height * (phase === 0 ? 0.99 : 0.73), 0.012);
    for (let i = 0; i < N; i++) {
      let j = (i + 1) % N, f = (i - seam + N) % N, mid = lerp(top[i], top[j], 0.47);
      mid[1] -= phase === 0 ? 0 : 0.01;
      let col = phase === 0 ? tones[3] : phase === 3 ? f < 4 ? tones[4] : tones[1] : f < 5 ? "#796554" : "#8c8b7f";
      b.face(center, top[j], mid, col, 0.97), b.face(center, mid, top[i], col, 1.03);
    }
    poses.push(b);
  }
  let stage = campOreStage200(rock), head = campOreGeometry200(poses[stage], "ore-worked-face200");
  head.castShadow = rich, root.add(head);
  let geometry = [];
  for (let i = 0; i < 4; i++) {
    if (i === stage) {
      geometry.push(head.geometry);
      continue;
    }
    geometry.push(campOreGeometry200(poses[i], "ore-phase200").geometry);
  }
  return { o: root, head, geometry, stage, phase: stage, base, pop: 1 };
}
function campForestOreFrame200(view, rock, dt, time, visible, open) {
  let d = view.rocks.get(rock.id);
  if (!d || (d.o.visible = open && visible, !d.o.visible)) return;
  let phase = campOreStage200(rock);
  d.phase !== phase && (d.phase = phase, d.head.geometry = d.geometry[phase], d.pop = 0);
  let motion = !campFernMotion198.matches;
  d.pop = Math.min(1, d.pop + dt * 3.6);
  let damp = motion ? Math.sin(d.pop * 8) * Math.exp(-d.pop * 5.7) : 0, hit = motion && rock.hitT > 0 ? Math.sin(time * 48) * Math.min(1, rock.hitT / 0.14) * 0.019 : 0;
  d.head.rotation.z = hit, d.head.position.y = -Math.abs(damp) * 0.034;
}
function campOreImpact200(fx2, rock, hero, broken, base) {
  let last = broken ? 2 : campOreStage200({ hp: rock.hp, maxHp: rock.maxHp, full: rock.state !== "empty" }), y = base + campOreHeights200[Math.min(last, 2)] * 0.64, dx2 = hero.x - rock.x, dz = hero.z - rock.z, n = Math.hypot(dx2, dz) || 1, face = Math.hypot(dx2, dz) < 3 ? 0.31 : 0, x = rock.x + dx2 / n * face, z = rock.z + dz / n * face;
  fx2.spawn(broken ? 12 : 6, x, y, z, { col: ["#897963", "#a18568", "#c5b493", "#6e7571"], speed: broken ? 2.2 : 1.38, up: broken ? 1.3 : 0.65, life: 0.35, size: 0.76, g: 4.6, drag: 2.6, shape: 3, spread: 0.1 }), broken ? fx2.spawn(6, x, base + 0.13, z, { col: ["#7d6e55", "#ab9875"], speed: 0.95, up: 0.42, life: 0.48, size: 1.09, drag: 2.8, spread: 0.22, grow: 0.65 }) : fx2.spawn(4, x, y, z, { col: ["#ffd092", "#f1b665"], speed: 1.9, up: 1.15, life: 0.21, size: 0.53, g: 4, spread: 0.04 });
}
var Mq = class {
  constructor(t, e, i) {
    this.game = t, this.rich = e === "high" || e === "medium", this.group.name = "m3world", this.on = Ce.has(t);
    let n = new ke();
    if (n.setAttribute("position", new re(new Float32Array(120), 3)), this.sparks = new Qu(n, new Sc({ color: "#ffe27a", size: 0.22, transparent: !0, opacity: 0.95, depthWrite: !1, fog: !1 })), this.sparks.visible = !1, this.sparks.frustumCulled = !1, this.group.add(this.sparks), !this.on) return;
    this.edgeForest(e, i);
    for (let [o, r, l] of [["oak", gq, "gate_oak"], ["spruce", xq, "gate_spruce"]]) {
      let c = Xl(o);
      c.position.set(r.x, 0, r.z), c.rotation.y = r.rot, c.add(ui(2.6, 0.25)), this.group.add(c);
      let h = c.userData.doors;
      this.gates.push({ x: r.x, z: r.z, id: l, L: h.L, R: h.R, k: t.isBuilt(l) ? 1 : 0 });
    }
    let s = X2();
    s.position.set(cn.x, 0, cn.z - 0.9), this.group.add(s);
  }
  group = new rt();
  on = !1;
  gates = [];
  rocks = /* @__PURE__ */ new Map();
  bushes = /* @__PURE__ */ new Map();
  cart = null;
  cartK = 0;
  merchant = null;
  stretcher = null;
  sparks;
  sparkT = 0;
  rich;
  edgeForest(t, e) {
    let i = t === "low" ? 3.2 : t === "lite" ? 2.7 : 2.2, n = t === "low" ? 1 : 2, s = [], o = [], r = (f, x, M) => {
      for (let b = 0; b < n; b++) {
        let V = 1.6 + b * 2.4, S = (w, C) => {
          w += (e() - 0.5) * 1.2, C += (e() - 0.5) * 1.2, !M(w, C) && x.push({ x: w, z: C, s: 0.9 + e() * 0.5 + b * 0.15, rot: e() * 6.28, hue: e() * 2 - 1 });
        };
        for (let w = f.x0 - V; w <= f.x1 + V; w += i) S(w, f.z0 - V), S(w, f.z1 + V);
        for (let w = f.z0 - V + i; w <= f.z1 + V - i; w += i) S(f.x0 - V, w), S(f.x1 + V, w);
      }
    };
    r(Vs, s, (f, x) => x > -18 || yo(f, x, ys, 1.5)), r(ys, o, (f, x) => f > -18 || yo(f, x, Vs, 1.5));
    for (let f = 0; f < 40; f++) {
      let x = -48 + e() * 30, M = -48 + e() * 30;
      yo(x, M, Vs, 1.2) || yo(x, M, ys, 1.2) || x > -17 && M > -17 || o.push({ x, z: M, s: 1 + e() * 0.5, rot: e() * 6.28 });
    }
    this.railTreeApron178 = campTurnoutForest178(s, o, this.game);
    let l = new ze(aA(), fi({ vertexColors: !0 }, 0.05, "oak"), s.length), c = new vt(), h = new pe(), d = new T(), u = new T();
    s.forEach((f, x) => l.setMatrixAt(x, c.compose(u.set(f.x, 0, f.z), h.setFromAxisAngle(Xt.DEFAULT_UP, f.rot), d.setScalar(f.s)))), l.name = "oak_edge", l.castShadow = t === "high" || t === "medium", l.receiveShadow = !0;
    let A = Zu(o.map((f) => ({ ...f, s: f.s * 1.5 })), "spruce_edge");
    A.castShadow = t === "high" || t === "medium", this.group.add(l, A);
    let p = [...this.game.trees.map((f) => ({ x: f.x, z: f.z })), ...Ce.bushes(this.game), ...Ce.rocks(this.game)], g = (f, x) => {
      let M = [];
      for (let b = 0; b < x * 20 && M.length < x; b++) {
        let V = f.x0 + e() * (f.x1 - f.x0), S = f.z0 + e() * (f.z1 - f.z0);
        Math.min(V - f.x0, f.x1 - V, S - f.z0, f.z1 - S) > 4 || p.some((C) => (C.x - V) ** 2 + (C.z - S) ** 2 < 2.2) || M.push({ x: V, z: S, s: 0.8 + e() * 0.5, rot: e() * 6.28, hue: e() * 2 - 1 });
      }
      return M;
    }, m = t === "low" ? 6 : 14;
    {
      let route = campNorthTrack38.pts.slice(0, 39), clear182 = (p3) => p3.x < -1.6 || p3.x > 5 || p3.z < -22.5 || p3.z > -11.2 ? !0 : campFloorLine175(p3.x, p3.z, route) > 1.05 + p3.s * 0.33;
      this.group.add(vc([...g(Vs, m), ...g(ys, m)].filter(clear182).filter(campDecorOutsideWay185))), t !== "low" && this.group.add(Xu([...g(Vs, m * 2), ...g(ys, m * 2)].filter(clear182).filter(campDecorOutsideWay185)));
    }
  }
  built = !1;
  build() {
    if (this.built) return;
    let t = Js("q:N_BerryBush");
    if (t) {
      this.built = !0;
      for (let i of Ce.bushes(this.game)) {
        let n = t.scene.clone(!0), s = [];
        n.traverse((h) => {
          let d = h;
          if (!d.isMesh) return;
          let u = (Array.isArray(d.material) ? d.material : [d.material]).map((A) => {
            let p = A.clone();
            return p.roughness = 0.8, /berry/i.test(p.name) ? (p.color.set("#6a3fc0"), s.push(p)) : p.color.set("#3f6a2a"), p;
          });
          d.material = Array.isArray(d.material) ? u : u[0], d.castShadow = this.rich;
        });
        let o = new Ee().setFromObject(n), r = o.getSize(new T()), l = 1.3 / Math.max(r.x, r.z);
        n.scale.setScalar(l);
        let c = new rt();
        n.position.set(-(o.min.x + o.max.x) / 2 * l, -o.min.y * l, -(o.min.z + o.max.z) / 2 * l), c.add(n, ui(0.7, 0.3)), c.position.set(i.x, campSpruceY201(i.x, i.z), i.z), c.rotation.y = i.x * 1.7, this.group.add(c), this.bushes.set(i.id, { o: c, berryMat: s, has: i.berries > 0, pop: 1 });
      }
      for (let i of Ce.rocks(this.game)) {
        let d = campForestOre200(this.game, i, this.rich);
        this.group.add(d.o), this.rocks.set(i.id, d);
      }
      this.stretcher = Z2(), this.stretcher.visible = !1, this.group.add(this.stretcher);
    }
  }
  bumpBush(t) {
    let e = this.bushes.get(t);
    e && (e.pop = 0);
  }
  bumpRock(t) {
    let e = this.rocks.get(t);
    e && (e.pop = 0);
  }
  merchantGltf = null;
  merchantLoading = !1;
  update(t, e, i, n) {
    if (!this.on) return;
    this.build();
    let s = this.game;
    for (let h of this.gates) {
      let d = s.isBuilt(h.id) ? 1 : 0;
      h.k += (d - h.k) * Math.min(1, t * 2.2), h.L.rotation.y = h.k * 1.75, h.R.rotation.y = -h.k * 1.75;
    }
    let o = s.world.hero;
    for (let h of Ce.bushes(s)) {
      let d = this.bushes.get(h.id);
      if (!d || (d.o.visible = Ko(h.x - o.x, h.z - o.z), !d.o.visible)) continue;
      let u = h.berries > 0;
      u !== d.has && (d.has = u, d.pop = 0);
      for (let p of d.berryMat) p.visible = u;
      d.pop = Math.min(1, d.pop + t * 2.5);
      let A = 1 + Math.sin(d.pop * Math.PI * 2.5) * Math.exp(-d.pop * 4) * 0.18;
      d.o.scale.set(A, 2 - A, A);
    }
    let oreOpen200 = s.world.areas.some((a) => a.id === "spruce");
    for (let h of s.rocks) campForestOreFrame200(this, h, t, e, Ko(h.x - o.x, h.z - o.z), oreOpen200);
    let r = Ce.merchant(s), l = r ? 1 : 0;
    if (l && !this.cart && (this.cart = J2(), this.cart.add(ui(1.4, 0.3)), this.group.add(this.cart)), this.cart) {
      this.cartK += (l - this.cartK) * Math.min(1, t * 1.2);
      let h = this.cartK;
      this.cart.visible = h > 0.01, this.cart.position.set(cn.cartX + (1 - h) * 14, 0, cn.cartZ), this.cart.rotation.y = -Math.PI / 2, estateRollCart(this.cart, t);
    }
    if (r && !this.merchant && (!this.merchantGltf && !this.merchantLoading && (this.merchantLoading = !0, Xe("q:Casual_Male").then((h) => this.merchantGltf = h)), this.merchantGltf && (this.merchant = new _n(this.merchantGltf, { Skin: "#efb48c", Face: "#2a1a10", Shirt: "#b8642e", Pants: "#3d2a1c", Belt: "#2a1a10", Hair: "#7a4a22" }, 1.2), this.merchant.root.add(ui(0.38, 0.34)), this.group.add(this.merchant.root))), this.merchant) {
      let h = this.cartK > 0.6;
      this.merchant.root.visible = h, this.merchant.root.position.set(cn.x + 1.1, 0, cn.z - 0.4), this.merchant.body.rotation.y = 0.4, h && n(cn.x, cn.z) && this.merchant.mixer.update(t);
    }
    let c = Ce.uf(s);
    if (this.stretcher) {
      let h = s.world.hero, d = !!c && c.t >= (nt.hearts?.ufSitSec ?? 1.5);
      this.stretcher.visible = d, d && (this.stretcher.position.set(h.x, 0.5 + Math.abs(Math.sin(e * 9)) * 0.05, h.z), this.stretcher.rotation.y = Math.atan2(h.x - c.fx, h.z - c.fz) + Math.PI / 2);
    }
    if (this.sparks.visible = !!i, i) {
      this.sparkT += t;
      let h = this.sparks.geometry.getAttribute("position");
      for (let d = 0; d < h.count; d++) {
        let u = (d * 0.618 + this.sparkT * 0.25) % 1, A = d * 2.39 + this.sparkT * 0.6, p = 1.2 + d % 5 * 0.35;
        h.setXYZ(d, i.x + Math.cos(A) * p, 0.5 + u * 5.5, i.z + Math.sin(A) * p);
      }
      h.needsUpdate = !0, this.sparks.material.opacity = 0.7 + 0.3 * Math.sin(e * 6);
    }
  }
  merchantSpot() {
    return cn;
  }
};
function qq() {
  let t = ((h) => typeof matchMedia == "function" && matchMedia(h).matches)("(pointer: coarse)"), e = (navigator.maxTouchPoints ?? 0) > 0 || "ontouchstart" in window, i = navigator.userAgent || "", n = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(i), s = Math.min(window.screen?.width || innerWidth, window.screen?.height || innerHeight), o = t || n || e && s > 0 && s <= 820, r = navigator.deviceMemory, l = navigator.hardwareConcurrency || 8, c = r !== void 0 && r <= 3 || l <= 4;
  return o ? c ? "lite" : "medium" : c ? "medium" : "high";
}
function cA(a) {
  let t = Qc.indexOf(a);
  return Qc[Math.max(0, t - 1)];
}
function Zr(a, t) {
  if (a !== "auto") return a;
  let e = qq();
  for (let i = 0; i < t; i++) e = cA(e);
  return e;
}
function Eq(a) {
  let pixels = { low: 105e4, lite: 16e5, medium: 32e5, high: 83e5 }[a];
  return Math.min(window.devicePixelRatio || 1, nt.quality.dprCap[a], Math.sqrt(pixels / Math.max(1, innerWidth * innerHeight)));
}
var Sq = class {
  ring = new Float32Array(120);
  n = 0;
  i = 0;
  sum = 0;
  slowT = 0;
  cool = nt.quality.probeSec;
  sample(t) {
    if (!(t > 0 && Number.isFinite(t))) return;
    t = Math.min(t, 0.75), this.n < this.ring.length ? this.n++ : this.sum -= this.ring[this.i], this.ring[this.i] = t, this.sum += t, this.i = (this.i + 1) % this.ring.length;
  }
  fps() {
    return this.n ? this.n / this.sum : 60;
  }
  frameMs() {
    return this.n ? this.sum / this.n * 1e3 : 16.7;
  }
  reset() {
    this.n = this.i = 0, this.sum = 0, this.slowT = 0, this.cool = 3;
  }
  governor(t, e) {
    if (!e || document.hidden) return !1;
    if (this.n >= 12 && this.frameMs() > 85 && this.sum >= 2.5) return this.reset(), !0;
    if (this.cool > 0) return this.cool -= t, !1;
    if ((this.n >= 30 || this.n >= 8 && this.frameMs() > 110) && this.fps() < nt.quality.governorFps) {
      if (this.slowT += t, this.slowT >= nt.quality.governorSec) return this.reset(), !0;
    } else this.slowT = Math.max(0, this.slowT - t * 2);
    return !1;
  }
}, Yd = new T(15, 15, 6);
new T(18, 12, 5);
new T(20, 8, 2);
new lt();
new lt();
function setStandDensity(mesh) {
  for (let { part, indices } of mesh.userData.campStands) {
    let count = 0;
    for (; count < indices.length && indices[count] < mesh.count; ) count++;
    let grow = count > part.count;
    part.count = count, part.visible = count > 0, grow && part.computeBoundingSphere();
  }
}
var campCrownMesh197 = null, campCrownMat197 = null;
function campCrownArt197() {
  if (campCrownMesh197) return campCrownMesh197;
  let b = new CampTimberBatch(), rng = campFloorSeed175("spruce border crowns197"), bark = ["#5a4734", "#69543e", "#77614a"], shed = ["#294b32", "#3c6040", "#507048", "#577d4f", "#638252", "#739159"];
  campCookRod35(b, [0, 0, 0], [0.045, 2, -0.03], 0.151, 0.079, bark[1], 8), campCookRod35(b, [0.045, 2, -0.03], [0.075, 4.52, -0.064], 0.079, 8e-3, bark[0], 7);
  function fan(A, B3, C, D, E, tint) {
    b.face(A, B3, C, shed[tint], 0.91), b.face(A, C, D, shed[tint], 1.06), b.face(B3, E, C, shed[Math.min(5, tint + 1)], 1.03), b.face(C, E, D, shed[tint], 1.1);
  }
  for (let tier = 0; tier < 8; tier++) {
    let p = tier / 7, y = 0.77 + 3.1 * p, r = 1.19 * (1 - p * 0.91), n = tier < 4 ? 7 : 5;
    for (let j = 0; j < n; j++) {
      let ang = j * 6.2831853 / n + 0.69 + tier * 1.314 + (rng() - 0.5) * 0.26, dx2 = Math.cos(ang), dz = Math.sin(ang), w = r * (0.75 + rng() * 0.29), lift = (0.22 + rng() * 0.14) * w, at = (t, side, dy = 0) => [0.06 * p + dx2 * t * w - dz * side * w, y + lift * Math.sin(t * 2.91) - 0.2 * t * w + dy * w, -0.05 * p + dz * t * w + dx2 * side * w];
      tier < 4 && campCookRod35(b, at(0.03, 0), at(0.69, 0), w * 0.023, w * 6e-3, bark[(tier + j) % 3], 4), fan(at(0.02, 0, -0.055), at(0.38, -0.19), at(0.47, 0, 0.14), at(0.37, 0.2), at(0.86, 0), j % 2);
      for (let k = 0; k < (tier < 5 ? 3 : 2); k++) for (let s of [-1, 1]) {
        let t = 0.26 + k * 0.202, e = (0.22 - 0.032 * k) * (0.84 + rng() * 0.23) * s;
        fan(at(t - 0.13, 0), at(t - 0.01, e * 0.88), at(t + 0.1, e * 0.57, 0.085), at(t + 0.19, e * 0.16, -0.045), at(t + 0.18, e * 1.2, -0.054), 1 + (tier + k + j) % 3);
      }
      fan(at(0.51, 0), at(0.74, -0.113), at(0.82, 0, 0.13), at(0.72, 0.12), at(1.08, 0, -0.06), 2 + j % 2);
    }
  }
  let tip = [0.075, 4.53, -0.064];
  for (let i = 0; i < 7; i++) {
    let a = i * 0.8976, x = Math.cos(a), z = Math.sin(a), X = Math.cos(a + 0.61), Z = Math.sin(a + 0.61);
    b.face([0.05, 4.01, -0.038], [x * 0.19, 4.09, z * 0.19], tip, shed[3 + i % 2]), b.face([x * 0.19, 4.09, z * 0.19], [X * 0.14, 4.14, Z * 0.14], tip, shed[2 + i % 2]);
  }
  let geo = new ke(), sway = new Float32Array(b.ps.length / 3);
  for (let i = 0; i < sway.length; i++) sway[i] = Math.pow(Math.max(0, Math.min(1, (b.ps[3 * i + 1] - 0.55) / 4)), 1.5);
  return geo.setAttribute("position", new ce(b.ps, 3)), geo.setAttribute("color", new ce(b.cs, 3)), geo.setAttribute("aSway", new ce(sway, 1)), geo.computeVertexNormals(), geo.computeBoundingSphere(), geo.boundingSphere.radius += 0.1, campCrownMesh197 = geo;
}
function campCrownChoose197(source, transform) {
  let want = /* @__PURE__ */ new Set();
  if (source.name === "spruces_forest" || source.name === "pines_forest") {
    for (let i = 0; i < source.instanceMatrix.count; i++) {
      source.getMatrixAt(i, transform);
      let x = transform.elements[12], z = transform.elements[14];
      Math.abs(x) < 19.5 && Math.abs(z) < 19.2 && want.add(i);
    }
    return want;
  }
  if (source.name !== "spruce_edge" || source.parent?.name !== "m3world") return want;
  let allowed = [];
  for (let i = 0; i < source.count; i++) {
    source.getMatrixAt(i, transform);
    let x = transform.elements[12], z = transform.elements[14];
    x >= -25 && x <= -18 && z >= 16 && z <= 17.35 && allowed.push([i, x, z]);
  }
  for (let target of [-18.34, -22.11]) {
    let id2 = -1, best = 2.25;
    for (let [i, x, z] of allowed) {
      let d = (x - target) ** 2;
      !want.has(i) && d < best && (id2 = i, best = d);
    }
    id2 >= 0 && want.add(id2);
  }
  return want;
}
function campCrownParts197(sectors, want) {
  let result = [];
  for (let source of sectors.values()) {
    if (!want.size) {
      result.push([source, !1]);
      continue;
    }
    let normal = [], detail = [];
    for (let i of source) (want.has(i) ? detail : normal).push(i);
    normal.length && result.push([normal, !1]), detail.length && result.push([detail, !0]);
  }
  return result;
}
function partitionCampWoods(stage) {
  let names = /* @__PURE__ */ new Set(["pines_forest", "spruces_forest", "spruce_edge", "oak_edge"]), sources = [];
  stage.scene.traverse((mesh) => {
    mesh.isInstancedMesh && names.has(mesh.name) && mesh.instanceMatrix.count >= 18 && sources.push(mesh);
  });
  let transform = new vt(), tint = new lt();
  stage.staticFoliage = [];
  stage.scene.traverse(mesh => {
    if (!mesh.isInstancedMesh || !mesh.count) return;
    if (mesh === stage.campBanks || mesh.name === "ferns" && (mesh.parent === stage.scene || mesh.parent === stage.m3.group) ||
        mesh.name === "starter-bramble-213" || mesh.name === "birch_grove" ||
        mesh.name === "oaks_beyond_gate" || (mesh.name === "bushes" && mesh.parent === stage.m3.group)) {
      stage.staticFoliage.push(new StaticFoliage(mesh, transform));
    }
  });
  for (let source of sources) {
    let sectors = /* @__PURE__ */ new Map();
    for (let i = 0; i < source.instanceMatrix.count; i++) {
      source.getMatrixAt(i, transform);
      let x = Math.floor(transform.elements[12] / 14), z = Math.floor(transform.elements[14] / 14), key = x + "," + z;
      sectors.has(key) || sectors.set(key, []), sectors.get(key).push(i);
    }
    if (sectors.size < 2) continue;
    let group = new rt().copy(source, !1);
    group.name = "stands-" + source.name;
    let want = campCrownChoose197(source, transform), parent = source.parent;
    parent.remove(source), parent.add(group);
    let stands = [];
    for (let [indices, detail] of campCrownParts197(sectors, want)) {
      let starter213 = detail && (source.name == "spruces_forest" || source.name == "pines_forest"), geo = detail ? starter213 ? campDecorConifer213(source.name == "pines_forest") : campCrownArt197() : source.geometry, mat = starter213 ? campDecorNeedles213() : detail ? campCrownMat197 ??= fi({ vertexColors: !0, side: oi }, 0.05, "spruce") : source.material, part = new ze(geo, mat, indices.length);
      detail && (part.userData.crownDetail197 = !0), starter213 && (part.userData.starterSpruce213 = !0), part.name = source.name, part.castShadow = source.castShadow, part.receiveShadow = source.receiveShadow;
      for (let n = 0; n < indices.length; n++) {
        if (source.getMatrixAt(indices[n], transform), starter213) {
          let x = transform.elements[12], z = transform.elements[14];
          transform.elements[13] = CAMP_START_FLOOR_238.offsetAt(x, z) + campWoodlandY202(x, z) - 0.018;
        }
        part.setMatrixAt(n, transform), source.instanceColor && (source.getColorAt(indices[n], tint), part.setColorAt(n, tint));
      }
      part.computeBoundingSphere(), stands.push({ part, indices }), group.add(part);
    }
    source.userData.campStands = stands, setStandDensity(source);
  }
}
// This sky is constant. The sun, time of day and reflected intensity still
// change in real time. Keep the procedural generator for offline fallback.
