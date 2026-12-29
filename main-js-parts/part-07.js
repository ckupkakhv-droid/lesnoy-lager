    n !== p.count && (p.count = n, p.mesh.visible = n > 0, campDrawRange67(p.mesh.geometry, p.ranges[n]));
  }
}
function campRiverReceiving242(landing) {
  if (!landing) return null;
  landing.traverse((o) => {
    if (!o.isMesh) return;
    let finish = (m) => (m = m.clone(), m.customProgramCacheKey = () => "camp-river-receiving-wood242", m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vDeck242;varying vec3 nDeck242;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vDeck242=position;nDeck242=normal;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vDeck242;varying vec3 nDeck242;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 p242=vDeck242,n242=abs(normalize(nDeck242));
      float plank242=smoothstep(.06,.07,p242.z-1.1)*(1.-smoothstep(3.18,3.19,p242.z))
                     *smoothstep(.53,.57,p242.y)*(1.-smoothstep(.685,.71,p242.y))*n242.y;
      float stone242=(1.-smoothstep(.15,.23,p242.y))*smoothstep(1.1,1.22,p242.z)
                     *(1.-smoothstep(3.16,3.25,p242.z));
      float posts242=smoothstep(1.39,1.65,p242.y)*(1.-n242.y);
      float v242=mix(p242.x,p242.z,.77*posts242);
      float groove242=v242*133.+.79*sin(p242.z*7.+p242.x*4.)+.63*sin(p242.z*16.-p242.y*10.);
      float aa242=1.-smoothstep(.58,2.05,fwidth(groove242));
      float timber242=.105*sin(groove242)*aa242+.043*sin(groove242*2.13)*aa242;
      float plankID242=floor((p242.x+4.96)/.3074);
      float board242=.76+.14*fract(sin((plankID242+13.7)*167.3)*371.7);
      float rut242=max(exp(-pow(abs(p242.z-1.71)*9.8,2.)),exp(-pow(abs(p242.z-2.65)*9.8,2.)));
      float stain242=(.5+.5*sin(p242.z*12.3+p242.x*.77))*cos(p242.x*6.31);
      float salt242=sin(p242.x*51.+p242.z*44.)*sin(p242.y*58.-p242.z*43.);
      diffuseColor.rgb*=mix(.985+timber242*.57,board242+timber242-.13*rut242+.062*stain242,plank242);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.77,.79,.68)*(1.+salt242*.079),stone242*.83);
    `);
    }, m);
    o.material = Array.isArray(o.material) ? o.material.map(finish) : finish(o.material);
  });
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("River receiving deck · bearings, grading and fittings"), ox2 = -30, oz = -33.45;
  root.name = "Речной двор · опоры и настил эстакады", root.position.set(ox2, 0, oz), root.visible = !1;
  let rings = ["#827d6e", "#76786c", "#968c78", "#827f71"], wood = "#80664a", iron = "#666d61", stick = (a, c, r) => (tag(0, 2), campCookRod35(b, a, c, r, r * 0.94, wood, 6));
  for (let x of [-4.65, -2.4, 0.4]) for (let z of [1.46, 2.88]) {
    let L = [], M = [], U = [], cy = 0.123 + 0.021 * rand(), N = 9;
    for (let i = 0; i < N; i++) {
      let a = i * Math.PI * 2 / N + 0.3, u = Math.cos(a) * (0.335 + 0.035 * rand()), v = Math.sin(a) * (0.321 + 0.041 * rand());
      L.push([x + u, -0.025, z + v]), M.push([x + u, 0.054, z + v]), U.push([x + u * 0.76, cy + 0.022 * rand(), z + v * 0.77]);
    }
    for (let i = 0; i < N; i++) {
      let j = (i + 1) % N, c = rings[(i + N) % 4];
      tag(1), b.quad(L[i], L[j], M[j], M[i], c, 0.86), b.quad(M[i], M[j], U[j], U[i], c), b.face([x, cy + 0.018, z], U[j], U[i], c, 1.04);
    }
    box(x, 0.284, z, 0.254, 0.052, 0.253, iron, 3);
  }
  for (let z of [1.377, 2.944]) for (let x of [-3.47, -0.96]) {
    let lower = x - 1.12, upper = x + 1.12;
    stick([lower, 0.193, z], [upper, 0.458, z], 0.049), stick([upper, 0.193, z], [lower, 0.458, z], 0.049);
  }
  for (let i = 0; i < 19; i++) {
    let x = -4.807 + i * 0.3074;
    for (let z of [1.374, 2.966]) box(x, 0.687, z, 0.043, 9e-3, 0.049, iron, 3);
  }
  for (let x of [-4.73, -2.41, 0.36]) {
    box(x, 0.568, 3.187, 0.088, 0.124, 0.043, iron, 3);
    for (let y of [0.534, 0.611]) box(x, y, 3.213, 0.024, 0.022, 0.013, "#a39a7c", 3);
  }
  let sill = box;
  sill(-0.1, 0.039, 3.805, 1.261, 0.049, 0.204, "#8e7353"), sill(-0.1, 0.051, 3.707, 1.27, 0.048, 0.055, wood);
  for (let x of [-4.739, -2.89]) {
    box(x, 2.081, 1.341, 0.201, 0.094, 0.216, iron, 3);
    for (let y of [2.048, 2.115]) box(x, y, 1.453, 0.037, 0.021, 0.015, "#a89772", 3);
  }
  return root.add(mesh(), campRiverApron242()), root;
}
function campRiverApron242() {
  let pos = [], alpha = [], ix2 = [], R = [8e-3, 0.42, 0.68, 0.86, 1];
  for (let k = 0; k < R.length; k++) for (let i = 0; i < 38; i++) {
    let a = i * Math.PI * 2 / 38, r = R[k] * (1 + 0.051 * Math.sin(7 * a + 0.33) + 0.027 * Math.cos(11 * a - 0.3)), x = -2.13 + 3.27 * r * Math.cos(a), z = 2.32 + 1.67 * r * Math.sin(a);
    if (pos.push(x, 0.029 + 0.018 * Math.exp(-Math.pow((z - 2.28) / 1.2, 2)) * (1 - r), z), alpha.push([0.73, 0.7, 0.49, 0.26, 0][k]), k) {
      let q = (k - 1) * 38 + i, w = (k - 1) * 38 + (i + 1) % 38;
      ix2.push(q, q + 38, w, w, q + 38, w + 38);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(pos, 3)), g.setAttribute("aDeck242", new ce(alpha, 1)), g.setIndex(ix2), g.computeVertexNormals();
  let m = new _s({ color: "#9a805d", transparent: !0, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  m.customProgramCacheKey = () => "camp-river-deck-ground242", m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aDeck242;varying float yDeck242;varying vec2 pDeck242;`).replace("#include <begin_vertex>", `#include <begin_vertex>
yDeck242=aDeck242;pDeck242=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float yDeck242;varying vec2 pDeck242;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 a242=pDeck242;
    float grit242=sin(a242.x*52.+cos(a242.y*35.))*cos(a242.y*57.+a242.x*7.);
    float n242=sin(a242.x*6.4+cos(a242.y*13.1))*cos(a242.y*14.1+a242.x*4.3);
    float filter242=1.-smoothstep(.71,2.15,length(fwidth(a242*55.)));
    float under242=1.-smoothstep(.045,.48,length(max(abs(a242-vec2(-2.04,2.17))-vec2(2.63,.92),0.)));
    float tracks242=max(exp(-pow(abs(a242.y-1.79+n242*.05)*10.,2.)),exp(-pow(abs(a242.y-2.59+n242*.05)*11.,2.)));
    diffuseColor.rgb*=1.+.16*n242+.108*grit242*filter242-.36*under242-.083*tracks242;
    diffuseColor.a*=yDeck242*(.89+.11*n242);
   `);
  };
  let mesh = new Ft(g, m);
  return mesh.name = "River receiving deck · tamped verge and contact shadow", mesh.receiveShadow = !0, mesh.castShadow = !1, mesh;
}
function campRiverSawHall243(native, blade) {
  if (!native) return null;
  native.traverse((o) => {
    if (!o.isMesh) return;
    function finish(m) {
      return m = m.clone(), m.customProgramCacheKey = () => "camp-river-sawhall-wood243", m.onBeforeCompile = (s3) => {
        s3.vertexShader = s3.vertexShader.replace("#include <common>", `#include <common>
varying vec3 pHall243;varying vec3 nHall243;`).replace("#include <begin_vertex>", `#include <begin_vertex>
pHall243=position;nHall243=normal;`), s3.fragmentShader = s3.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 pHall243;varying vec3 nHall243;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 p243=pHall243,n243=abs(normalize(nHall243));
      float land243=smoothstep(.32,.40,p243.y)*(1.-smoothstep(.50,.65,p243.y))*n243.y;
      float foot243=1.-smoothstep(.16,.24,p243.y);
      float post243=smoothstep(1.5,2.2,p243.y)*(1.-n243.y);
      float stripe243=mix(p243.x,p243.z,land243*.32+post243*.75)*105.;
      float sweep243=sin(stripe243+.86*sin(p243.z*9.5+p243.y*8.)+.68*sin(p243.x*19.-p243.z*5.));
      float fading243=1.-smoothstep(.58,2.02,fwidth(stripe243));
      float growth243=.06*sin(p243.x*23.+p243.z*6.3)*sin(p243.y*12.+p243.z*11.);
      float track243=max(exp(-pow(abs(p243.x+1.3)*9.,2.)),exp(-pow(abs(p243.x+.50)*9.,2.)));
      float mellow243=1.-.17*land243-.065*post243-.17*foot243;
      diffuseColor.rgb*=mellow243+.125*sweep243*fading243+growth243-.084*track243*land243;
     `);
      }, m;
    }
    o.material = Array.isArray(o.material) ? o.material.map(finish) : finish(o.material);
  }), blade?.isMesh && (blade.material = new Ue({ color: "#778585", metalness: 0.39, roughness: 0.49, side: oi }));
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("River saw hall · stone feet, peg joints and feed rails");
  root.position.set(-30, 0, -33.45), root.name = "Речной двор · пильный зал", root.visible = !1;
  let timber = "#97724f", iron = "#646f65", s = ["#7a796e", "#897f70", "#918477", "#787970"], rod = (a, c, r, col) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.92, col, 6);
  };
  for (let x of [-2.42, 1]) for (let z of [-2.44, -0.56, 1.59]) {
    let L = [], M = [], U = [], y = 0.156 + 0.018 * rand();
    for (let i = 0; i < 9; i++) {
      let a = i * 6.283185307 / 9 + 0.271, r = 0.94 + 0.16 * rand(), dx2 = Math.cos(a) * 0.327 * r, dz = Math.sin(a) * 0.315 * r;
      L.push([x + dx2, -0.027, z + dz]), M.push([x + dx2, 0.052 + 0.014 * rand(), z + dz]), U.push([x + dx2 * 0.79, y + 0.023 * rand(), z + dz * 0.77]);
    }
    for (let i = 0; i < 9; i++) {
      let j = (i + 1) % 9;
      crock(L[i], L[j], M[j], M[i], s[i % 4], 0.79), crock(M[i], M[j], U[j], U[i], s[(i + 2) % 4], 1.03), tag(1), b.face([x, y + 0.02, z], U[j], U[i], s[i % 4]);
    }
    box(x, 0.299, z, 0.28, 0.069, 0.283, iron, 3), box(x, 2.77, z, 0.303, 0.084, 0.299, "#7c6a57", 3);
    for (let y3 of [0.28, 0.319, 2.746, 2.794]) box(x, y3, z + 0.148, 0.034, 0.028, 0.018, "#a39679", 3);
    let sign = Math.sign(x + 0.65);
    rod([x, 2.212, z], [x - sign * 0.55, 2.756, z], 0.053, timber);
  }
  function crock(a, c, d, e, col, k) {
    tag(1), b.quad(a, c, d, e, col, k);
  }
  for (let x of [-1.396, -0.405]) for (let i = 0; i < 13; i++) {
    let z = -0.98 + i * 0.262;
    box(x, 1.27, z, 0.036, 0.013, 0.057, iron, 3);
  }
  for (let z of [0.98, 1.35])
    box(-1.433, 0.717, z, 0.063, 0.409, 0.074, timber, 0, 1), box(-1.17, 0.908, z, 0.541, 0.058, 0.083, iron, 3);
  box(-1.433, 0.953, 1.163, 0.069, 0.062, 0.456, "#80745e", 3);
  for (let i = 0; i < 14; i++) {
    let x = (i < 7 ? -2.6 : 1.245) + (rand() - 0.5) * 0.19, z = -2.43 + rand() * 4.05, r = 0.019 + 0.039 * rand(), y = 0.036 + 0.029 * rand(), C = [x, y + 0.011, z], A = [x - r, 0.022, z + 0.043], D = [x + r * 0.55, 0.021, z + 0.033], E = [x + 0.021, 0.014, z - 0.046], F = [x - r * 0.54, 0.017, z - 0.038];
    tag(1), b.face(C, D, A, s[i % 4]), b.face(C, E, D, s[i % 4]), b.face(C, F, E, s[i % 4]), b.face(C, A, F, s[i % 4]);
  }
  let foot = campCoalApron240(() => 0.019);
  foot.scale.set(1.3, 1, 1.68), foot.position.set(-0.67, 0, -0.37), foot.material.color.set("#a48a60"), foot.name = "River saw hall · compacted soil and sawdust";
  let canopy = campRiverSawCanvas243();
  return canopy.visible = !1, root.add(mesh(), foot, canopy), { root, canopy };
}
function campRiverSawCanvas243() {
  let b = new CampTimberBatch(), wood = "#937351", dark = "#6d5440", leg = (A, B3, r) => campCookRod35(b, A, B3, r, r * 0.91, wood, 5), N = 22, M = 10, pt2 = (i, j) => {
    let u = i / N, v = j / M, x = -2.63 + u * 3.833, z = -2.639 + v * 2.238, ridge = 0.222 * (1 - Math.abs(2 * u - 1)), sag = 0.07 * Math.sin(Math.PI * v) * (0.45 + 0.55 * Math.sin(Math.PI * u));
    return [x, 3.049 + ridge - sag + 8e-3 * Math.cos(u * 31.4159) * v, z];
  };
  for (let z of [-2.603, -0.453])
    leg([-2.565, 3.002, z], [-0.715, 3.254, z], 0.066), leg([-0.715, 3.254, z], [1.142, 3.003, z], 0.066);
  for (let x of [-2.56, -0.713, 1.133]) leg([x, x === -0.713 ? 3.222 : 3.012, -2.59], [x, x === -0.713 ? 3.223 : 3.008, -0.405], 0.046);
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    let edge = i === 0 || i === N - 1 || j === 0 || j === M - 1, c = edge ? "#b3a17d" : ["#6f7e71", "#65796e", "#768779", "#6c8073"][Math.floor(i / 5) % 4];
    b.quad(pt2(i, j), pt2(i + 1, j), pt2(i + 1, j + 1), pt2(i, j + 1), c, 0.98);
  }
  for (let i = 0; i < N; i++) {
    let a = pt2(i, M), c = pt2(i + 1, M), dr2 = (v, k) => [v[0], v[1] - k, v[2] + k * 0.11], l = 0.073 + 0.026 * Math.sin(i * 0.63) ** 2, n = 0.073 + 0.026 * Math.sin((i + 1) * 0.63) ** 2;
    b.quad(a, c, dr2(c, n), dr2(a, l), "#788174"), b.quad(dr2(a, l), dr2(c, n), dr2(c, n + 0.018), dr2(a, l + 0.018), "#c2ae83");
  }
  for (let i of [0, 4, 8, 12, 16, 22]) {
    let P = pt2(i, M);
    leg(P, [P[0], P[1] - 0.16, P[2] - 0.049], 9e-3);
  }
  let m = b.mesh("River saw hall · removable canvas");
  return m.material.customProgramCacheKey = () => "camp-river-saw-canvas243", m.material.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec2 yCanvas243;`).replace("#include <begin_vertex>", `#include <begin_vertex>
yCanvas243=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 yCanvas243;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 q243=yCanvas243,d243=q243*vec2(111.0,120.0);
    float filter243=1.-smoothstep(.69,1.91,length(fwidth(d243)));
    float worn243=sin(q243.x*9.+cos(q243.y*11.))*cos(q243.y*15.);
    float seam243=pow(.5+.5*cos((q243.x+2.63)*8.22),20.);
    diffuseColor.rgb*=1.+.103*sin(d243.x)*cos(d243.y)*filter243+.111*worn243-.135*seam243;
   `);
  }, m;
}
function campRiverLoft244(native) {
  if (!native) return null;
  native.traverse((o) => {
    if (!o.isMesh) return;
    function finish(m) {
      return m = m.clone(), m.customProgramCacheKey = () => "camp-river-timber-loft244", m.onBeforeCompile = (s) => {
        s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 pLoft244;varying vec3 nLoft244;`).replace("#include <begin_vertex>", `#include <begin_vertex>
pLoft244=position;nLoft244=normal;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 pLoft244;varying vec3 nLoft244;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 p244=pLoft244,n244=abs(normalize(nLoft244));
      float side244=abs(p244.x+.710),slope244=4.978-.976*side244;
      float roof244=(1.-smoothstep(.085,.18,abs(p244.y-slope244)))*smoothstep(.43,.64,n244.y)
                    *smoothstep(.115,.23,side244)*(1.-smoothstep(2.16,2.25,side244));
      float roofGrain244=p244.z*121.+.8*sin(side244*17.+p244.z*6.)+.49*sin(side244*28.-p244.z*11.);
      float siding244=p244.x*129.+.64*sin(p244.y*12.+p244.x*13.)+.49*sin(p244.y*29.-p244.x*9.);
      float wave244=mix(siding244,roofGrain244,roof244);
      float micro244=sin(wave244)*(1.-smoothstep(.62,2.12,fwidth(wave244)));
      float row244=floor((side244+.014)/.360), col244=floor((p244.z+2.807+mod(row244,2.)*.23)/.48);
      float tone244=fract(sin(row244*37.61+col244*14.19+11.)*365.57);
      float moss244=smoothstep(.35,.91,sin(p244.x*4.+p244.z*5.)*sin(p244.z*7.-p244.x*2.))
                     *smoothstep(.67,2.22,side244);
      vec3 wood244=diffuseColor.rgb*(.86+.132*micro244+.07*sin(p244.y*5.+p244.x*11.)*sin(p244.z*8.));
      vec3 shingle244=diffuseColor.rgb*vec3(.75,.89,.84)*(.87+tone244*.17+micro244*.13);
      shingle244=mix(shingle244,shingle244*vec3(.73,.88,.69),moss244*.36);
      diffuseColor.rgb=mix(wood244,shingle244,roof244);
    `);
      }, m;
    }
    o.material = Array.isArray(o.material) ? o.material.map(finish) : finish(o.material);
  });
  let group = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("River loft · cedar fascia, iron collars and weathered rafters");
  group.position.set(-30, 0, -33.45), group.name = "Речной двор · отделка чердака", group.visible = !1;
  let oak = "#916d4c", earl = "#ab835c", warm = "#b89167", iron = "#6d7367", center = -0.71, rod = (a, c, r, t) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.91, t, 6);
  };
  for (let x of [-2.782, 1.362]) {
    box(x, 2.89, -0.438, 0.161, 0.128, 4.804, oak, 0, 2), box(x, 2.833, -0.438, 0.134, 0.043, 4.799, "#7c634d", 0, 2);
    for (let i = 0; i < 11; i++) {
      let z = -2.726 + i * 0.459;
      box(x, 2.818, z, 0.184, 0.076, 0.094, earl, 0, 2), box(x + (x < center ? -0.086 : 0.086), 2.889, z, 0.012, 0.026, 0.031, iron, 3);
    }
  }
  for (let z of [-2.901, 2.019])
    rod([-2.836, 2.864, z], [center, 5.002, z], 0.064, oak), rod([center, 5.002, z], [1.417, 2.864, z], 0.064, oak), rod([-2.805, 2.889, z + 0.021], [center, 4.956, z + 0.021], 0.03, warm), rod([center, 4.956, z + 0.021], [1.384, 2.889, z + 0.021], 0.03, warm);
  for (let i = 0; i < 13; i++) {
    let z = -2.803 + i * 0.389, col = ["#a47b57", "#947254", "#a9825e", "#9b7658"][i % 4];
    box(center, 5.102, z, 0.232, 0.088, 0.381, col, 0, 2);
  }
  let fx2 = -1.67, fz = -1.95, flashing = (x, z) => [x, 5.02 - 0.976 * Math.abs(x - center), z];
  for (let [x, X, z, Z] of [[-2.013, -1.882, -2.253, -1.641], [-1.458, -1.326, -2.251, -1.642], [-1.892, -1.454, -2.268, -2.101], [-1.888, -1.451, -1.8, -1.622]])
    tag(3), b.quad(flashing(x, z), flashing(X, z), flashing(X, Z), flashing(x, Z), "#676e66", 0.94);
  for (let x of [-1.879, -1.457]) for (let z of [-2.105, -1.799]) box(x, 4.981, z, 0.044, 0.059, 0.067, iron, 3);
  for (let z of [1.961, -2.568]) {
    box(center, 3.349, z, 0.852, 0.075, 0.137, warm);
    let W = z > 0 ? 1.983 : -2.579;
    for (let x of [-2.423, 1]) {
      box(x, 2.998, W, 0.359, 0.099, 0.206, oak), box(x, 3.041, W, 0.379, 0.036, 0.212, iron, 3);
      for (let a of [-0.118, 0.117]) box(x + a, 3.047, W + (z > 0 ? 0.11 : -0.109), 0.03, 0.024, 0.016, "#ab9a7b", 3);
    }
  }
  box(-1.82, 3.081, 2.023, 0.69, 0.205, 0.048, "#526759");
  for (let y of [2.979, 3.183]) box(-1.82, y, 2.031, 0.724, 0.025, 0.06, "#a98058");
  for (let [x, y, w] of [[-1.91, 3.119, 0.235], [-1.85, 3.081, 0.288], [-1.79, 3.047, 0.33]])
    box(x, y, 2.052, w, 0.012, 0.011, "#d7c49c");
  return group.add(mesh()), group;
}
function campRiverJoinery245(native) {
  if (!native) return null;
  native.traverse((o) => {
    if (!o.isMesh) return;
    if (o.geometry?.attributes.position) {
      let src = o.geometry, p = src.attributes.position, old = src.index, kept = [], inStep = (i) => p.getX(i) > 4.354 && p.getY(i) < 0.311 && p.getZ(i) > 1.166 && p.getZ(i) < 2.581, inRail = (i) => {
        let x = p.getX(i), y = p.getY(i), z3 = p.getZ(i);
        return x > 4.305 && x < 4.394 && z3 > 0.204 && z3 < 2.207 && y < 1.104 && y > 0.497;
      }, at = (i) => old ? old.getX(i) : i;
      for (let i = 0; i < (old?.count ?? p.count); i += 3) {
        let a = at(i), b3 = at(i + 1), c = at(i + 2);
        !(inStep(a) && inStep(b3) && inStep(c)) && !(inRail(a) && inRail(b3) && inRail(c)) && kept.push(a, b3, c);
      }
      kept.length !== (old?.count ?? p.count) && (o.geometry = src.clone(), o.geometry.setIndex(kept));
    }
    let finish = (m) => (m = m.clone(), m.customProgramCacheKey = () => "camp-river-joinery245", m.onBeforeCompile = (s3) => {
      s3.vertexShader = s3.vertexShader.replace("#include <common>", `#include <common>
varying vec3 jP245;varying vec3 jN245;`).replace("#include <begin_vertex>", `#include <begin_vertex>
jP245=position;jN245=normal;`), s3.fragmentShader = s3.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 jP245;varying vec3 jN245;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 p=jP245,n=abs(normalize(jN245));
      float a=abs(p.x-2.84), outer=3.68-a*.822;
      float roof=smoothstep(.35,.68,n.y)*(1.-smoothstep(.115,.194,abs(p.y-outer)))
                 *smoothstep(.06,.17,a);
      float gro=mix(mix(p.y,p.x,n.z),p.z,smoothstep(.15,.83,n.x));
      float flow=mix(gro*111.,p.z*109.,roof)+.83*sin(p.x*19.+p.y*7.)+.39*cos(p.z*19.-p.y*13.);
      float grain=sin(flow)*(1.-smoothstep(.6,2.,fwidth(flow)));
      float row=floor(a/.274),col=floor((p.z+.139+mod(row,2.)*.19)/.48);
      float tint=fract(sin(row*13.39+col*11.37)*183.73);
      float weather=smoothstep(-.2,.89,sin(p.z*6.+p.x*4.)*cos(p.x*9.-p.z*4.));
      vec3 old=diffuseColor.rgb;
      vec3 wood=old*(.89+grain*.097+weather*.084);
      vec3 shake=old*vec3(.69,.86,.88)*(.87+grain*.17+tint*.16);
      shake=mix(shake,shake*vec3(.72,.93,.69),weather*smoothstep(.65,1.56,a)*.39);
      diffuseColor.rgb=mix(wood,shake,roof);
    `);
    }, m);
    o.material = Array.isArray(o.material) ? o.material.map(finish) : finish(o.material);
  });
  let group = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Joinery · timber framing and fieldstone footing");
  group.name = "Речной двор · отделка столярного цеха", group.visible = !1, group.position.set(-30, 0, -33.45);
  let dark = "#705139", wood = "#a78054", light = "#b99664", iron = "#5f665c", rod = (a, c, r, t) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.91, t, 6);
  };
  for (let x of [1.451, 4.231]) for (let z3 of [0.1, 2.749]) {
    tag(1), campSpinningFoot234(b, x, z3, -30, -33.45, 0.319, 0.209), box(x, 0.241, z3, 0.372, 0.057, 0.363, iron, 3);
    let side = z3 > 1 ? 1 : -1;
    for (let dx2 of [-0.11, 0.11]) box(x + dx2, 0.239, z3 + side * 0.185, 0.035, 0.035, 0.012, "#8e8b76", 3);
    for (let k = 0; k < 4; k++) {
      let a = rand() * 6.283, ux2 = x + (0.3 + rand() * 0.21) * Math.cos(a), uz = z3 + (0.28 + rand() * 0.14) * Math.sin(a);
      ux2 > 4.22 && uz > 1.1 && uz < 2.61 || (tag(1), campSpinningFoot234(b, ux2, uz, -30, -33.45, 0.069 + rand() * 0.035, 0.039 + rand() * 0.018));
    }
  }
  for (let x of [2.414, 3.575]) for (let z3 of [3.135, 3.486])
    tag(1), campSpinningFoot234(b, x, z3, -30, -33.45, 0.126, 0.118);
  for (let z3 of [0.315, 1.077]) box(4.348, 0.784, z3, 0.087, 0.58, 0.087, dark, 0, 1);
  for (let y of [0.774, 1.048]) box(4.348, y, 0.687, 0.086, 0.073, 0.879, wood, 0, 2);
  let rise = (x) => 0.493 - 0.66 * (x - 4.323), low = 5.028, rampY = (x) => Math.max(0.038, rise(x));
  for (let z3 of [1.298, 2.465]) rod([4.324, 0.415, z3], [low, 0.032, z3], 0.063, dark);
  for (let i = 0; i < 8; i++) {
    let x = 4.318 + i * 0.091, X = x + 0.087, z3 = 1.192, Z = 2.565, y = rampY(x), Y = rampY(X);
    tag(0, 2), b.quad([x, y, z3], [X, Y, z3], [X, Y, Z], [x, y, Z], [wood, light, "#997951", "#aa8558"][i % 4]), b.quad([X, Y, z3], [X, Y - 0.059, z3], [X, Y - 0.059, Z], [X, Y, Z], dark), b.quad([x, y, Z], [X, Y, Z], [X, Y - 0.059, Z], [x, y - 0.059, Z], dark);
    for (let z4 of [1.3, 2.46]) box(x + 0.035, rampY(x + 0.035) + 4e-3, z4, 0.021, 9e-3, 0.02, iron, 3);
  }
  for (let z3 of [3.15, -0.246]) {
    let side = z3 > 1 ? 1 : -1;
    for (let [x, C] of [[1.179, 2.84], [4.501, 2.84]])
      rod([x, 2.234, z3], [C, 3.636, z3], 0.073, dark), rod([x, 2.289, z3 + side * 0.042], [C, 3.682, z3 + side * 0.042], 0.026, light);
  }
  for (let x of [1.181, 4.499]) {
    box(x, 2.192, 1.463, 0.132, 0.093, 3.402, wood, 0, 2);
    for (let i = 0; i < 9; i++) box(x + (x > 2 ? 0.064 : -0.064), 2.153, -0.099 + i * 0.388, 0.115, 0.08, 0.096, dark, 0, 2);
  }
  for (let i = 0; i < 10; i++) box(2.84, 3.731, -0.141 + i * 0.347, 0.249, 0.174, 0.343, [dark, "#816447", "#856749"][i % 3]);
  let z = 2.807;
  for (let i = 0; i < 11; i++) {
    let x = 1.632 + i * 0.24, H = Math.max(0.08, 1.307 - 0.827 * Math.abs(x - 2.84));
    box(x, 2.328 + H * 0.5, z, 0.229, H, 0.055, [wood, "#987450", "#ac865b"][i % 3], 0, 1);
  }
  box(2.84, 2.336, 2.865, 2.925, 0.13, 0.115, dark, 0, 2), box(2.84, 2.775, 2.861, 0.63, 0.388, 0.058, "#52483b");
  for (let y of [2.59, 2.951]) box(2.84, y, 2.898, 0.703, 0.046, 0.066, wood);
  for (let i = 0; i < 4; i++) box(2.84, 2.645 + i * 0.083, 2.914, 0.567, 0.039, 0.043, "#786454");
  let s = 3.072;
  box(2.845, 2, s, 1.775, 0.205, 0.032, "#4e6657");
  let mark = "#e3cda2";
  for (let i = 0; i < 8; i++) box(2.641 + i * 0.055, 1.974, s + 0.023, 0.043, 0.033, 0.015, mark);
  box(2.837, 2.008, s + 0.022, 0.445, 0.038, 0.016, mark), box(3.094, 2.022, s + 0.023, 0.078, 0.099, 0.016, "#b99568");
  for (let i = 0; i < 20; i++) {
    let x = i < 12 ? 4.51 + rand() * 0.38 : 1.04 + rand() * 0.18, z3 = i < 7 ? 0.14 + rand() * 0.85 : i < 12 ? 2.75 + rand() * 0.3 : 0.28 + rand() * 2.58;
    for (let k = 0; k < 3; k++) {
      let a = rand() * 6.283, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face(
        [x - v * 0.031, 0.028, z3 + u * 0.026],
        [x + v * 0.028, 0.028, z3 - u * 0.022],
        [x + u * 0.1, 0.079 + rand() * 0.09, z3 + v * 0.1],
        ["#78864f", "#8d9357", "#687846"][k]
      );
    }
  }
  for (let i = 0; i < 14; i++) {
    let x = 3.58 + rand() * 0.49, z3 = 2.98 + rand() * 0.24;
    tag(0, 2), b.face([x, 0.037, z3], [x + 0.084, 0.038, z3 + 0.017], [x + 0.061, 0.04, z3 + 0.048], i % 3 ? "#a78961" : "#bc9c69");
  }
  group.add(mesh());
  let soil = campMeatGround228(() => 0.015);
  return soil.position.set(2.99, 0, 1.57), soil.scale.set(1.69, 1, 1.57), soil.castShadow = !1, group.add(soil), group;
}
function campRiverDining247(hall) {
  if (!hall?.children.length) return null;
  let colors = { roof_mat: "#675e52", ridge_mat: "#765232", post_mat: "#9a7046", wall_mat: "#a78256", hearth_mat: "#71695e", stone_mat: "#827c6b", pot_mat: "#485651", rim_mat: "#998263" }, material = /* @__PURE__ */ new Map();
  hall.traverse((o) => {
    if (!o.isMesh) return;
    let type = o.userData.mat;
    if (type === "padOut_mat" || type === "post_mat" || type === "wall_mat" || type === "ridge_mat" || type === "hearth_mat" || type === "stone_mat") {
      o.visible = !1;
      return;
    }
    if (!colors[type]) return;
    if (material.has(type)) {
      o.material = material.get(type);
      return;
    }
    let stone = type === "hearth_mat" || type === "stone_mat", metal = type === "pot_mat" || type === "rim_mat", roof = type === "roof_mat", m = o.material.clone();
    if (m.color.set(colors[type]), m.roughness = metal ? 0.69 : 0.93, metal || stone) {
      m.onBeforeCompile = Kl, m.customProgramCacheKey = () => "", m.roughness = 0.85, material.set(type, m), o.material = m;
      return;
    }
    m.customProgramCacheKey = () => "camp-river-mess-hall247-" + type, m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 dv247;varying vec3 dn247;`).replace("#include <begin_vertex>", `#include <begin_vertex>
dv247=position;dn247=normal;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 dv247;varying vec3 dn247;`).replace("#include <color_fragment>", `#include <color_fragment>
    vec3 dp247=dv247, norm247=abs(normalize(dn247));
    float diff247=sin(dp247.z*11.+dp247.x*8.)*sin(dp247.y*12.+dp247.z*5.);
    float waves247=mix(dp247.x, dp247.z, norm247.x)*136.+sin(dp247.y*11.+dp247.z*12.)*.94+sin(dp247.x*17.+dp247.y*13.)*.46;
    float grain247=sin(waves247)*(1.-smoothstep(.62,2.1,fwidth(waves247)));
    ${roof ? `
     float rv247=(abs(dp247.x)+.011)*7.6, ix247=floor(rv247);
     float cv247=(dp247.z+.025)*6.+mod(ix247,2.)*.5;
     float hash247=fract(sin(ix247*54.3+floor(cv247)*71.2)*2758.45);
     float sx247=fract(rv247),sz247=fract(cv247);
     float row247=smoothstep(.011,.078,sx247)*smoothstep(.0,.034,1.-sx247);
     float slot247=smoothstep(.0,.027,min(sz247,1.-sz247));
     float footprint247=max(fwidth(rv247),fwidth(cv247));
     float seam247=mix(.70+.30*row247*slot247,1.,smoothstep(.16,.54,footprint247));
     float worn247=smoothstep(.20,.93,diff247)*smoothstep(.43,.88,abs(dp247.x));
     diffuseColor.rgb*=seam247*(.86+.25*hash247+.12*grain247)*(1.-.10*worn247);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.69,.90,.63),worn247*.40);
    ` : stone ? `
     float grit247=sin(dot(dp247,vec3(73.,101.,127.)))*cos(dot(dp247,vec3(141.,67.,99.)));
     diffuseColor.rgb*=.91+.18*diff247+.10*grit247;
    ` : metal ? `
     diffuseColor.rgb*=.94+.08*diff247+.041*grain247;
    ` : `
     float base247=.91+.115*grain247+.089*diff247;
     diffuseColor.rgb*=base247;
    `}
   `);
    }, material.set(type, m), o.material = m;
  });
  let g = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Mess hall · oak porch, stone piers and meal sign");
  g.name = "Речная столовая · крыльцо и каменные опоры";
  let oak = "#a27b50", dark = "#75543a", light = "#b89462", iron = "#596358", warm = "#ead394", rod = (a, c, r, t) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.9, t, 6);
  };
  for (let x of [-1.905, 1.905]) {
    box(x, 1.846, 0, 0.108, 0.107, 3.09, oak, 0, 2), box(x, 1.793, 0, 0.085, 0.044, 3.057, dark, 0, 2);
    for (let i = 0; i < 8; i++) box(x - Math.sign(x) * 0.082, 1.769, -1.403 + i * 0.393, 0.154, 0.092, 0.091, light, 0, 2);
  }
  for (let z3 of [-1.543, 1.543]) {
    rod([-1.937, 1.889, z3], [0, 2.776, z3], 0.057, dark), rod([0, 2.776, z3], [1.937, 1.889, z3], 0.057, dark);
    let a = z3 > 0 ? 1 : -1;
    rod([-1.904, 1.91, z3 + a * 0.026], [0, 2.794, z3 + a * 0.026], 0.023, light), rod([0, 2.794, z3 + a * 0.026], [1.904, 1.91, z3 + a * 0.026], 0.023, light);
  }
  box(-1.509, 0.804, -0.072, 0.048, 1.416, 2.322, "#66543e", 0, 1), box(-0.07, 0.804, -1.167, 2.917, 1.416, 0.048, "#67533d", 0, 1);
  let boards = ["#957048", "#a47a51", "#a78057", "#926e4b", "#a67d55", "#9b754e", "#ac845a"];
  for (let i = 0; i < 8; i++) {
    let y = 0.212 + i * 0.16;
    box(-1.456, y, -0.035, 0.069, 0.151, 2.214, boards[i % 7], 0, 2), box(-6e-3, y, -1.112, 2.896, 0.151, 0.069, boards[(i + 2) % 7], 0, 1);
  }
  for (let z3 of [-1.08, -0.013, 1.025]) box(-1.413, 0.837, z3, 0.076, 1.473, 0.094, dark, 0, 1);
  for (let x of [-1.37, -0.048, 1.37]) box(x, 0.837, -1.065, 0.104, 1.473, 0.084, dark, 0, 1);
  box(-1.472, 0.13, -0.024, 0.117, 0.127, 2.255, dark, 0, 2), box(0, 0.13, -1.126, 2.941, 0.127, 0.11, dark, 0, 2);
  for (let i = 0; i < 10; i++) box(0, 2.778, -1.4 + i * 0.31, 0.156, 0.086, 0.306, ["#816044", "#876447", "#846243"][i % 3], 0, 2);
  for (let x of [-1.49, 1.5]) for (let z3 of [-1.13, 1.13]) {
    tag(1), campSpinningFoot234(b, x, z3, -43.4, -36.55, 0.238, 0.166), box(x, 0.156, z3, 0.245, 0.068, 0.258, iron, 3), box(x, 1.035, z3, 0.191, 1.775, 0.195, oak, 0, 1), box(x, 0.251, z3, 0.205, 0.157, 0.209, dark, 0, 1), box(x, 1.705, z3, 0.211, 0.075, 0.216, iron, 3);
    let s = Math.sign(z3);
    rod([x, 1.57, z3], [x * 0.74, 1.91, z3 + s * 0.014], 0.048, dark);
  }
  let hearthX = 0.012, hearthZ = 0.155;
  tag(1), campSpinningFoot234(b, hearthX, hearthZ, -43.4, -36.55, 0.492, 0.088);
  for (let i = 0; i < 9; i++) {
    let a = i * 6.283 / 9;
    tag(1), campSpinningFoot234(b, hearthX + 0.381 * Math.cos(a), hearthZ + 0.348 * Math.sin(a), -43.4, -36.55, 0.118 + rand() * 0.035, 0.118 + rand() * 0.044);
  }
  for (let i = 0; i < 13; i++) {
    let x = -1.42 + 0.222 * i;
    box(x, 0.109, 1.418, 0.211, 0.106, 0.624, [oak, "#96734b", light, "#ae8557", "#a17d56"][i % 5], 0, 1);
  }
  for (let x of [-1.22, 0, 1.22]) box(x, 0.07, 1.435, 0.133, 0.091, 0.66, dark, 0, 2);
  box(0, 0.063, 1.753, 3.035, 0.069, 0.225, "#897052", 0, 2);
  for (let x of [-1.26, 1.27])
    tag(1), campSpinningFoot234(b, x, 1.69, -43.4, -36.55, 0.158, 0.085);
  box(0, 1.861, 1.238, 2.93, 0.105, 0.165, dark, 0, 2);
  for (let x of [-0.54, 0.53]) box(x, 1.763, 1.344, 0.037, 0.239, 0.045, iron, 3);
  box(0, 1.681, 1.386, 1.34, 0.318, 0.075, "#556958");
  for (let y of [1.525, 1.837]) box(0, y, 1.389, 1.39, 0.047, 0.099, oak, 0, 2);
  let z = 1.439;
  tag(), b.quad([-0.272, 1.675, z], [0.272, 1.675, z], [0.143, 1.584, z], [-0.143, 1.584, z], warm), box(0, 1.686, z, 0.584, 0.025, 0.014, "#e1c384");
  for (let x of [-0.132, 0, 0.132]) rod([x - 0.021, 1.711, z], [x + 0.017, 1.782, z], 0.01, warm);
  for (let x of [-1.13, 1.13]) {
    box(x, 1.798, 1.437, 0.046, 0.179, 0.048, iron, 3), box(x, 1.667, 1.434, 0.115, 0.041, 0.117, iron, 3), box(x, 1.59, 1.434, 0.087, 0.111, 0.088, "#e3b46d", 3);
    for (let a of [-0.045, 0.045]) for (let c of [-0.046, 0.046]) box(x + a, 1.59, 1.434 + c, 0.011, 0.115, 0.011, iron, 3);
    box(x, 1.521, 1.434, 0.113, 0.034, 0.116, dark);
  }
  for (let i = 0; i < 23; i++) {
    let sign = i % 2 ? 1 : -1, x = sign * (1.59 + rand() * 0.36), z3 = -1.33 + rand() * 2.9;
    i % 5 === 0 && (tag(1), campSpinningFoot234(b, x, z3, -43.4, -36.55, 0.065 + rand() * 0.052, 0.045));
    for (let k = 0; k < 3; k++) {
      let a = rand() * 6.283, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face(
        [x - v * 0.026, 0.024, z3 + u * 0.026],
        [x + v * 0.025, 0.024, z3 - u * 0.025],
        [x + u * 0.097, 0.07 + rand() * 0.09, z3 + v * 0.102],
        ["#79844b", "#8b9258", "#697844"][k]
      );
    }
  }
  g.add(mesh());
  let soil = campMeatGround228(() => 0.015);
  return soil.position.set(0, 0, 0.3), soil.scale.set(1.71, 1, 1.57), soil.material.color.set("#8b7557"), soil.castShadow = !1, g.add(soil), hall.add(g), g;
}
var RiverValleyView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.root = null, this.yard = null, this.ready = !1, this.open = !1, this.elapsed = 0, this.lastStage = -1, this.nextCheck = 0, this.larches = [], this.stages = [], this.nextLoadAt = 0, this.loading = !1, this.cartTravel = 0, this.nextWorkGesture = 0, this.update(0);
  }
  plantRoot(parent, object, x, z, rotation = 0, y = 0) {
    return object.position.set(x, y, z), object.rotation.y = rotation, parent.add(object), object;
  }
  start() {
    this.root = new EstateSceneGroup(), this.root.name = "river-district", this.yard = new rt(), this.root.add(this.yard), this.stage.scene.add(this.root), this.clearDecorativeTrees(), this.addTerrain(), this.addRoad(), this.addLandmarks();
  }
  clearDecorativeTrees() {
    let meshNames = /* @__PURE__ */ new Set(["spruce_edge", "oak_edge", "spruces_forest", "pines_forest"]), transform = new vt();
    this.stage.scene.traverse((mesh) => {
      if (!(!mesh.isInstancedMesh || !meshNames.has(mesh.name))) {
        for (let i = 0; i < mesh.instanceMatrix.count; i++) {
          mesh.getMatrixAt(i, transform);
          let x = transform.elements[12], z = transform.elements[14];
          (x < -15.5 && x > -50 && z < -16 && z > -47 || Math.abs(x + 30) < 2.9 && z < -12 && z >= -16 || x > -20 && x < -12 && Math.abs(z + 30) < 1.7) && (transform.elements[13] = -23, mesh.setMatrixAt(i, transform));
        }
        mesh.instanceMatrix.needsUpdate = !0, mesh.computeBoundingSphere();
      }
    });
  }
  addTerrain() {
    let material = new _s({ color: 16777215 }), clock = { value: 0 };
    this.waterClock = clock, material.onBeforeCompile = (shader) => {
      shader.uniforms.riverClock = clock, shader.uniforms.rvRoadOpen183 = this.rvRoadOpen183 ??= { value: 0 }, shader.uniforms.corridorMap200 = { value: campCordonMap200() }, campWaterBind76(this, shader), shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 riverWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
riverWorld=(modelMatrix * vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 riverWorld;
        uniform float riverClock;
        ${campWaterGLSL76}
        uniform float rvRoadOpen183;
        ${llCorridorGround200}
        float rvHash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float rvNoise(vec2 p) {
          vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(rvHash(i),rvHash(i+vec2(1,0)),f.x),mix(rvHash(i+vec2(0,1)),rvHash(i+vec2(1)),f.x),f.y);
        }
        float rvPath(vec2 p,vec2 a,vec2 b) {
          vec2 ba=b-a; float h=clamp(dot(p-a,ba)/dot(ba,ba),0.,1.);
          return length(p-a-ba*h);
        }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
          vec2 p=riverWorld;
          float n=rvNoise(p*.39), detail=rvNoise(p*2.1);
          vec2 bounds=abs(p-vec2(-32.,-31.))-vec2(16.,15.3);
          float edge=max(bounds.x,bounds.y);
          if(edge>n*1.4-.55) discard;
          vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+detail*.32);
          float trail=rvPath(p,vec2(-30.,-14.),vec2(-29.,-21.));
          trail=min(trail,rvPath(p,vec2(-29.,-21.),vec2(-30.,-27.5)));
          trail=min(trail,rvPath(p,vec2(-30.,-27.5),vec2(-36.,-28.8)));
          trail=min(trail,rvPath(p,vec2(-36.,-28.8),vec2(-43.,-33.)));
          if(rvRoadOpen183<.5)trail=min(trail,rvPath(p,vec2(-29.,-21.),vec2(-20.,-31.)));
          vec3 road=mix(vec3(.52,.32,.15),vec3(.67,.48,.25),n*.57+detail*.43);
          vec3 col=mix(road,grass,smoothstep(.55,1.14,trail+detail*.36));
          if(rvRoadOpen183>.5)col=llCordonGround200(p,col,1.,detail,1.);
          float riverZ=-42.8+1.12*sin((p.x+34.)*.19);
          float d=abs(p.y-riverZ);
          col=mix(mix(vec3(.70,.54,.27),grass,.28*detail),col,smoothstep(2.0,2.7,d+detail*.30));
          float waterFootprint=max(length(dFdx(p)),length(dFdy(p)));
          vec3 water=col;
          if(d<2.06){
            float shore=2.0-d-detail*.15;
            vec2 axis=normalize(vec2(1.,1.12*.19*cos((p.x+34.)*.19)));
            water=llWater76(p,vec2(p.x,p.y-riverZ),axis,riverClock,shore,n,detail,.016,waterFootprint);
          }
          col=mix(water,llWaterWet199(col,d+detail*.15-2.,detail,p,waterFootprint),smoothstep(1.91,2.03,d+detail*.15));
          vec4 diffuseColor=vec4(col,1.);
        `);
    }, material.customProgramCacheKey = () => "river-district-terrain-water-road183";
    let ground = new Ft(new Zi(36, 35).rotateX(-Math.PI / 2), material);
    ground.position.set(-32, 0.016, -31), ground.receiveShadow = !0, this.root.add(ground);
  }
  addRoad() {
    this.bridge = new rt();
    let posts = new rt();
    for (let x of [-31.45, -28.55]) {
      for (let z of [-15.3, -18.9])
        this.plantRoot(posts, Ke(0.095, 0.13, 0.84, "#65462e", 8), x, z, 0, 0.42), this.plantRoot(posts, Ke(0.16, 0.135, 0.1, "#be985b", 8), x, z, 0, 0.86);
      let rail = se(0.105, 0.13, 3.57, "#8f6b41", 0.025);
      this.plantRoot(this.bridge, rail, x, -17.12, 0, 0.65);
    }
    for (let i = 0; i < 13; i++) {
      let slat = se(2.9 + i % 3 * 0.035, 0.1, 0.295, ["#997549", "#b28a57", "#a17a49"][i % 3], 0.023);
      this.plantRoot(this.bridge, slat, -30, -15.28 - i * 0.296, (i % 3 - 1) * 9e-3, 0.088);
    }
    this.root.add(posts, this.bridge), Kr(posts, { ns: "river-posts", minGroup: 2 }), Kr(this.bridge, { ns: "river-bridge", minGroup: 2 }), this.bridgeApron184 = campBridgeBanks184(this.root);
    let road = RiverLogic.spots.road;
    this.plantRoot(this.root, Ji(it.hammer, 0.87, 0.6), road.x - 1.12, road.z + 0.22, 0.08);
  }
  addLandmarks() {
    let set = new rt(), prop = (key, width, x, z, yaw = 0) => this.plantRoot(set, Yi("q:" + key, width, {}, null), x, z, yaw);
    prop("T_FwdWarehouse", 2.5, -26.72, -20.95, 0.45);
    let hall = prop("T_Cookhouse", 3.8, -43.4, -36.55, 0.13);
    campRiverDining247(hall), prop("N_LogMoss", 1.65, -46.6, -26.2, 0.88), prop("N_RockMoss1", 1.4, -23.4, -37.75, 1.7), prop("N_RockMoss2", 1.08, -38, -40.2, 0.3), prop("N_StumpMoss", 0.92, -45.6, -21.1, 1.5), this.root.add(set), Kr(set, { ns: "river-scenery", minGroup: 2 });
    let edge = campNeedleStand202([
      [-47.3, -21],
      [-46.6, -23.5],
      [-49.45, -26.6],
      [-48, -32.3],
      [-46.9, -38.5],
      [-27, -39.8],
      [-22.5, -39],
      [-17.6, -38.9],
      [-15.9, -31],
      [-15.2, -25],
      [-22.5, -20],
      [-20, -18],
      [-38.8, -18],
      [-41.7, -17.5],
      [-47, -45.4],
      [-39.7, -45.7],
      [-32, -47],
      [-23, -45.8]
    ].map(([x, z], i) => ({ x, z, s: 0.64 + i * 7 % 11 * 0.043, rot: i * 2.31, hue: 0 })).filter((p) => p.x !== -47.3 && p.x !== -46.6 && p.x !== -41.7 && p.x !== -38.8).filter(campDecorOutsideWay185), "river-pines", "spruce");
    this.root.add(edge), campCordonSpruces186(this.root), this.siteStakes = new rt();
    for (let x of [-35.65, -24.35]) for (let z of [-30.15, -36.7])
      this.plantRoot(this.siteStakes, Ke(0.09, 0.12, 0.76, "#7f5739", 8), x, z, 0.1, 0.38), this.plantRoot(this.siteStakes, se(0.24, 0.15, 0.11, "#d5a659", 0.02), x, z, 0.1, 0.65);
    this.root.add(this.siteStakes), Kr(this.siteStakes, { ns: "river-stakes", minGroup: 2 }), this.stations = new rt();
    for (let [x, z] of [[-29, -20], [-30, -27], [-36, -29], [-43, -33]])
      for (let k = 0; k < 4; k++) {
        let slat = se(1.32, 0.07, 0.29, k % 2 ? "#a47d4c" : "#b48c57", 0.025);
        this.plantRoot(this.stations, slat, x, z + (k - 1.5) * 0.31, 0, 0.072);
      }
    this.root.add(this.stations), Kr(this.stations, { ns: "river-pads", minGroup: 2 }), this.targetMark = new rt();
    let edgeBits = new rt();
    for (let side of [-1, 1]) for (let dir of [-1, 1])
      this.plantRoot(edgeBits, se(0.45, 0.03, 0.085, "#ffcb6a", 0.014), side * 0.52, dir * 0.72, 0, 0.12), this.plantRoot(edgeBits, se(0.085, 0.03, 0.45, "#ffcb6a", 0.014), side * 0.72, dir * 0.52, 0, 0.12);
    this.targetMark.add(edgeBits), Kr(edgeBits, { ns: "river-mark", minGroup: 2 }), this.root.add(this.targetMark);
    for (let [i, tree] of RiverLogic.groveTrees.entries()) {
      let canopy = campRiverLarch202(i);
      canopy.scale.y = 1 + i * 0.055, this.plantRoot(this.yard, canopy, tree.x, tree.z, i * 1.96);
      let stump = Yi("q:N_StumpMoss", 0.75, {}, null);
      this.plantRoot(this.yard, stump, tree.x, tree.z, i * 0.73), stump.visible = !1, this.larches.push({ canopy, stump, stretch: canopy.scale.y });
    }
  }
  openGround() {
    this.open = !0;
    let w = this.game.world;
    this.game.isBuilt("gate_spruce") && estateArea(w, "river_road"), estateArea(w, "river_yard"), this.game.isBuilt("gate_oak") && estateArea(w, "oak_river_lane"), w.addObstacle({ x: -43.4, z: -36.55, r: 1.42 }), w.addObstacle({ x: -26.72, z: -20.95, r: 0.91 });
    for (let tree of RiverLogic.groveTrees) w.addObstacle({ x: tree.x, z: tree.z, r: 0.24 });
  }
  buildScaleModel(source) {
    let stand = new rt(), road = RiverLogic.spots.road;
    this.plantRoot(this.root, stand, road.x + 1.55, road.z - 0.63, -0.12);
    for (let x of [-0.65, 0.65]) for (let z of [-0.36, 0.36])
      this.plantRoot(stand, Ke(0.068, 0.093, 0.68, "#63482e", 8), x, z, 0, 0.34);
    for (let i = 0; i < 5; i++)
      this.plantRoot(
        stand,
        se(1.91, 0.105, 0.235, i % 2 ? "#a77f50" : "#956d44", 0.022),
        0,
        (i - 2) * 0.237,
        0,
        0.69
      );
    Kr(stand, { ns: "river-model-table", minGroup: 2 });
    let model = source.scene.clone(!0);
    model.scale.setScalar(0.166), model.position.y = 0.747, model.traverse((node) => {
      node.isMesh && (node.visible = /^s[235]_/.test(node.name) && !node.name.includes("blade"), node.castShadow = !1, node.receiveShadow = !0);
    }), stand.add(model), this.scaleModel = stand;
  }
  loadModels() {
    this.loading = !0;
    let crewLook = a1[this.game.heroKind] || a1.forester;
    Promise.all([Xe("q:RiverMill"), Xe(crewLook.key)]).then(([mill, worker]) => {
      this.buildScaleModel(mill);
      let building = mill.scene.clone(!0);
      this.plantRoot(this.yard, building, -30, -33.45), building.traverse((node) => {
        let part = /^s([1-5])_/i.exec(node.name);
        part && this.stages.push({ object: node, stage: Number(part[1]) }), node.name.toLowerCase().includes("s2_blade") && !this.rotor && (this.rotor = node), node.isMesh && (node.castShadow = !0, node.receiveShadow = !0);
      }), this.receivingArt242 = campRiverReceiving242(building.getObjectByName("s1_river_landing")), this.receivingArt242 && this.yard.add(this.receivingArt242), this.sawHallArt243 = campRiverSawHall243(building.getObjectByName("s2_saw_hall"), this.rotor), this.sawHallArt243 && this.yard.add(this.sawHallArt243.root), this.timberLoftArt244 = campRiverLoft244(building.getObjectByName("s3_timberloft")), this.timberLoftArt244 && this.yard.add(this.timberLoftArt244), this.dryingRig = riverDryBay235(building.getObjectByName("s4_drying_gallery")), this.dryingRig && this.yard.add(this.dryingRig.root), this.joineryArt245 = campRiverJoinery245(building.getObjectByName("s5_joinery")), this.joineryArt245 && this.yard.add(this.joineryArt245);
      let tableMesh = riverTablePreview();
      this.atOutput = this.plantRoot(this.yard, tableMesh, -36.05, -29.95, 0.18), this.inDining = this.plantRoot(this.yard, tableMesh.clone(), -42.45, -34.22, -0.22), this.carried = riverHitch(), this.carried.visible = !1, this.yard.add(this.carried), this.joinRig = riverWorkJig(), this.sawRig = riverSawHorse(), this.yard.add(this.joinRig.root, this.sawRig.root), this.cart = this.plantRoot(this.yard, estateOpenCart(Yi("q:P_MerchantCart", 2.14, {}, null)), -29, -21), Kr(this.cart, { ns: "river-cart", minGroup: 2 }), this.driver = new _n(worker, crewLook.palette, crewLook.height, !1, { hide: crewLook.hide }), this.driver.root.add(ui(0.34, 0.28)), this.yard.add(this.driver.root), this.sawyer = new _n(worker, { ...crewLook.palette, Shirt: "#d9c29a", Vest: "#536d60", Hat: "#b77e46" }, crewLook.height, !1, { hide: crewLook.hide }), this.game.heroKind === "goblin" && typeof campDressCrew == "function" && campDressCrew(this.sawyer, "goblin", "lumberjack"), this.sawyer.root.add(ui(0.34, 0.28)), this.yard.add(this.sawyer.root), this.sawyer.root.position.set(-31.65, 0, -29.68), this.sawyer.body.rotation.y = Math.PI * 0.96, this.ready = !0, this.lastStage = -1, this.update(0);
    }).catch((err) => {
      this.loading = !1, this.nextLoadAt = this.elapsed + 12, console.warn("River district models", err);
    });
  }
  stageChanges(info) {
    this.lastStage = info.stage;
    for (let part of this.stages) part.object.visible = part.stage <= info.stage && part.object !== this.dryingRig?.legacy;
    if (this.receivingArt242 && (this.receivingArt242.visible = info.stage >= 1), this.sawHallArt243 && (this.sawHallArt243.root.visible = info.stage >= 2, this.sawHallArt243.canopy.visible = info.stage === 2), this.timberLoftArt244 && (this.timberLoftArt244.visible = info.stage >= 3), this.dryingRig && (this.dryingRig.root.visible = info.stage >= 4), this.joineryArt245 && (this.joineryArt245.visible = info.stage >= 5), this.siteStakes.visible = info.stage < 2, this.scaleModel.visible = info.stage < 5, info.stage >= 2 && !this.collisionBuilt) {
      for (let x of [-33.7, -31.25, -28.8, -26.35]) this.game.world.addObstacle({ x, z: -33.6, r: 1.45 });
      this.collisionBuilt = !0;
    }
  }
  update(dt) {
    if (this.elapsed += dt, !this.root) {
      if (this.nextCheck -= dt, this.nextCheck > 0 || (this.nextCheck = 0.35, !RiverLogic.info(this.game).unlocked)) return;
      this.start();
    }
    let info = RiverLogic.info(this.game);
    if (!info.unlocked) return;
    info.roadBuilt && !this.open && this.openGround(), this.rvRoadOpen183 && (this.rvRoadOpen183.value = info.roadBuilt ? 1 : 0);
    let hero = this.game.world.hero, nearby = Math.abs(hero.x + 32) < 29 && Math.abs(hero.z + 30) < 32;
    if (this.root.visible = nearby || info.carryingTable || (info.cartActive || info.cartReturning || info.cartAtCamp || estateTransferBusy(this.game)) && Math.abs(hero.x) < 36 && hero.z > -43 && hero.z < 13, !this.root.visible || (!this.ready && !this.loading && this.elapsed >= this.nextLoadAt && this.loadModels(), campWaterTick76(this, this.elapsed), this.yard.visible = this.open, this.bridge.visible = this.open && this.game.isBuilt("gate_spruce"), this.bridgeApron184.visible = this.bridge.visible, this.stations.visible = this.open, info.target && info.target.x < -16 && info.target.z < -11.4 ? (this.targetMark.visible = !0, this.targetMark.position.set(info.target.x, 0, info.target.z)) : this.targetMark.visible = !1, !this.ready)) return;
    info.stage !== this.lastStage && this.stageChanges(info);
    let hasIronTrade = info.stage >= 3 && campIronOffer(this.game).visible;
    hasIronTrade && campIronMarket(this), this.ironShelter && (this.ironShelter.visible = hasIronTrade);
    for (let i = 0; i < this.larches.length; i++) {
      let cooldown = info.treeCooldowns[i] || 0, { stump, canopy, stretch } = this.larches[i], falling = cooldown > 47.6, growth = cooldown > 0 ? Math.max(0, 1 - cooldown / 7) : 1;
      stump.visible = cooldown > 0, canopy.visible = falling || growth > 0, canopy.rotation.z = falling ? Math.min(1.15, (48 - cooldown) * 3.1) : info.cutIndex === i ? Math.sin(this.elapsed * 18) * 0.025 : 0;
      let size = falling ? 1 : Math.max(1e-3, growth);
      canopy.scale.set(size, size * stretch, size);
    }
    if (this.inDining.visible = info.tablesDelivered > 0, riverShowHaulers(this, info, dt), !this.open) return;
    if (this.rotor && info.stage >= 2) {
      let state = RiverLogic.siteState(this.game), stock = state.reserve, plan = estateRiverPlan(this.game, state), limit = plan?.beams ?? (state.stage === 5 ? 12 : state.stage >= 3 ? 144 : 60), rate = (stock.larch > 0 || stock.boards >= 2) && stock.beams < limit ? 10.5 * (2 / (plan?.sawSeconds ?? 2)) : 0;
      this.bladeSpeed = (this.bladeSpeed || 0) + (rate - (this.bladeSpeed || 0)) * (1 - Math.exp(-Math.min(0.12, dt) * 5)), this.rotor.rotation.z += dt * this.bladeSpeed;
    }
    let loading = estateTransferWagonPose(this.game), inMotion = loading ? loading.moving : info.cartActive || info.cartReturning, depot = loading?.target || RiverLogic.spots.depot, path = loading || inMotion || info.cartAtCamp ? estateCartLine(this.game, loading?.source || info.cartSource, depot) : null, trip = RiverLogic.siteState(this.game), fraction = loading ? loading.fraction : info.cartReturning ? trip.cartBack / trip.cartLeg : info.cartActive ? 1 - trip.cartTime / trip.cartLeg : 0, [cx2, cz, heading] = path ? estateAlong(path, fraction) : [depot.x, depot.z, this.cart.rotation.y], direction = (loading ? loading.back : info.cartReturning) ? heading + Math.PI : heading;
    this.cart.position.set(cx2, 0, cz), estateCartYaw(this.cart, direction, dt), estateRollCart(this.cart, dt);
    let facing = this.cart.rotation.y;
    this.driver.root.position.set(cx2 + Math.sin(facing) * 1.2, 0, cz + Math.cos(facing) * 1.2), this.driver.body.rotation.y = facing, estateSupplyLoad(this, loading?.cargo || info.cartCargo);
    let moving = inMotion;
    this.driver.play(moving ? "Walk" : "Idle"), this.driver.mixer.update(Math.min(dt, 0.12));
    let yardState = RiverLogic.siteState(this.game);
    riverDryStock235(this.dryingRig, yardState);
    let craft = riverSetStation(this, dt, yardState, info);
    riverCarpenter(this, yardState, craft, dt);
  }
};
function villageRound(b, x, y, z, r, h, col, top = col, segments = 10, base = r) {
  for (let i = 0; i < segments; i++) {
    let a = i * 2 * Math.PI / segments, q = (i + 1) * 2 * Math.PI / segments, p = (t, dy, rad) => [x + Math.cos(t) * rad, y + dy, z + Math.sin(t) * rad];
    b.quad(p(a, 0, base), p(a, h, r), p(q, h, r), p(q, 0, base), col, i % 3 === 0 ? 0.93 : 1), b.face([x, y + h, z], p(q, h, r), p(a, h, r), top);
  }
}
function villageTableSetting() {
  let b = new CampTimberBatch();
  for (let [x, w, col] of [[0, 0.42, "#b8694a"], [-0.145, 0.025, "#e5bf8c"], [0.135, 0.028, "#edcc91"]]) {
    b.box(x, 0.897, 0, w, 9e-3, 0.779, col);
    for (let s of [-1, 1]) b.box(x, 0.82, s * 0.392, w, 0.15, 0.011, col);
  }
  for (let [x, z, t] of [[-0.5, 0.13, 1], [0.51, -0.18, -1]]) {
    villageRound(b, x, 0.898, z, 0.073, 0.143, "#63868a", "#d3d3b3", 10, 0.063), villageRound(b, x, 1.042, z, 0.059, 3e-3, "#483b2b", "#58432c"), b.box(x + t * 0.091, 0.972, z, 0.037, 0.056, 0.027, "#688a87");
    for (let y of [0.944, 1.003]) b.box(x + t * 0.076, y, z, 0.036, 0.021, 0.027, "#9caca0");
  }
  return villageRound(b, 0.01, 0.905, -0.025, 0.146, 0.025, "#ad8c5c", "#dcc49b", 12), villageRound(b, -0.01, 0.93, -0.026, 0.107, 0.066, "#b57c43", "#dda167", 8, 0.124), b.mesh("woven-runner-enamel-mugs");
}
function villageDomesticYard(view) {
  let rack = new CampTimberBatch(), textiles = new CampTimberBatch();
  for (let z of [-0.92, 0.97])
    rack.box(0, 0.88, z, 0.094, 1.76, 0.106, "#95704e", z * 0.018), rack.box(0, 0.3, z, 0.103, 0.09, 0.13, "#5a6458");
  for (let i = 0; i < 6; i++) {
    let t = i / 6, n = (i + 1) / 6, p = (k) => [0, 1.71 - 0.1 * 4 * k * (1 - k), -0.92 + 1.89 * k], a = p(t), c = p(n);
    rack.quad([-0.011, a[1], a[2]], [0.011, a[1], a[2]], [0.011, c[1], c[2]], [-0.011, c[1], c[2]], "#d8c399"), rack.quad([0, a[1] - 0.012, a[2]], [0, a[1] + 0.012, a[2]], [0, c[1] + 0.012, c[2]], [0, c[1] - 0.012, c[2]], "#c1ae88");
  }
  for (let [z, width, drop, col, trim] of [[-0.49, 0.46, 0.57, "#698c91", "#e2d4ac"], [0.19, 0.45, 0.7, "#c37e55", "#ead1a2"], [0.63, 0.22, 0.41, "#d6c5a2", "#9a6050"]]) {
    let top = 1.71 - 0.1 * (1 - (z / 0.95) ** 2);
    for (let i = 0; i < 5; i++) {
      let l = z - width * 0.5 + i * width / 5, r = l + width / 5, point = (s, k) => [0.032 + Math.sin((s - z) * 22) * (0.012 + 0.04 * k) + 0.065 * k * k, top - drop * k + 0.014 * Math.cos((s - z) * 17) * k, s];
      for (let [a, c, tone] of [[0, 0.79, col], [0.79, 0.85, trim], [0.85, 0.9, col], [0.9, 0.93, trim], [0.93, 1, col]])
        textiles.quad(point(l, a), point(r, a), point(r, c), point(l, c), tone, 0.91 + i * 0.023);
    }
    for (let l of [-0.34, 0.34]) rack.box(0.022, top + 0.012, z + width * l, 0.046, 0.077, 0.023, "#bc9566", 0.06);
  }
  let stand = rack.mesh("washing-line-posts"), linens = textiles.mesh("woven-bunkhouse-linen");
  return stand.add(linens), view.put(view.root, stand, -37.32, -25.37), { stand, linens };
}
function villageExterior(view) {
  let b = new CampTimberBatch(), wood = ["#a9845e", "#9a734f", "#b28c63", "#8d6548"];
  for (let x of [-0.65, 0.65]) for (let z of [-0.21, 0.21]) b.box(x, 0.44, z, 0.074, 0.85, 0.085, "#806246");
  b.box(0, 0.16, 0, 1.46, 0.082, 0.5, "#73553e");
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6 - j % 2; i++) {
    let x = -0.52 + i * 0.205 + j % 2 * 0.11, y = 0.279 + j * 0.153, len = 0.49 + 0.05 * Math.sin(i + j), dot = (r, a, z) => [x + r * Math.cos(a), y + r * Math.sin(a), z];
    for (let k = 0; k < 7; k++) {
      let a = k * 2 * Math.PI / 7, c = (k + 1) * 2 * Math.PI / 7;
      b.quad(dot(0.101, a, -len * 0.5), dot(0.101, c, -len * 0.5), dot(0.101, c, len * 0.5), dot(0.101, a, len * 0.5), wood[(k + i + 2 * j) % 4], 0.95), b.face([x, y, len * 0.5], dot(0.1, a, len * 0.5), dot(0.1, c, len * 0.5), "#d2aa74");
    }
  }
  b.quad([-0.8, 0.85, -0.33], [0.8, 0.85, -0.33], [0.8, 0.76, 0.36], [-0.8, 0.76, 0.36], "#596f69");
  let rack = b.mesh("porch-firewood");
  return view.put(view.root, rack, -41.22, -23.52, -0.21), rack;
}
function villageChimney(view) {
  let ps2 = [], uv = [], phase = [], ids = [];
  for (let i = 0; i < 5; i++)
    for (let p of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]])
      ps2.push(p[0], p[1], 0), uv.push(...p), phase.push(i / 5), ids.push(i);
  let geo = new ke();
  geo.setAttribute("position", new ce(ps2, 3)), geo.setAttribute("plumeCorner", new ce(uv, 2)), geo.setAttribute("plumePhase", new ce(phase, 1)), geo.setAttribute("plumeId", new ce(ids, 1));
  let clock = { value: 0 }, mat = new we({ color: "#dddaca", transparent: !0, depthWrite: !1, side: oi });
  mat.onBeforeCompile = (s) => {
    s.uniforms.plumeTime = clock, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute vec2 plumeCorner; attribute float plumePhase,plumeId; uniform float plumeTime; varying vec2 plumeUV; varying float plumeFade;`).replace("#include <project_vertex>", `
      float life=fract(plumeTime*.34+plumePhase);
      vec3 rise=vec3(.16*life+.60*life*life+.10*sin(life*5.+plumeId)*life,1.57*life,-.12*life);
      vec4 mvPosition=modelViewMatrix*vec4(rise,1.0);
      mvPosition.xy+=plumeCorner*(.105+.35*life);
      gl_Position=projectionMatrix*mvPosition;plumeUV=plumeCorner;
      plumeFade=.24*smoothstep(0.,.14,life)*(1.-smoothstep(.55,1.,life));`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 plumeUV; varying float plumeFade;`).replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.a*=plumeFade*(1.-smoothstep(.12,1.,dot(plumeUV,plumeUV)));`);
  }, mat.customProgramCacheKey = () => "bunkhouse-chimney-v1";
  let mesh = new Ft(geo, mat);
  return mesh.name = "occupied-hearth-smoke", mesh.frustumCulled = !1, view.put(view.root, mesh, -37.4, -26.51, 0, 3.93), { mesh, clock };
}
function villageFrame(view) {
  let b = new CampTimberBatch(), ends = [0], bolts = new CampTimberBatch(), clips = [0];
  [
    [-1.55, 0.18, 0, 0.23, 0.24, 2.48],
    [0.09, 0.18, 0, 0.23, 0.24, 2.48],
    [-0.73, 0.28, -1.12, 1.84, 0.18, 0.19],
    [-0.73, 0.28, 1.12, 1.84, 0.18, 0.19],
    [-1.52, 1.07, -1.06, 0.18, 1.65, 0.18],
    [0.075, 1.07, -1.06, 0.18, 1.65, 0.18],
    [-1.52, 1.07, 1.06, 0.18, 1.65, 0.18],
    [0.075, 1.07, 1.06, 0.18, 1.65, 0.18],
    [-1.52, 1.94, 0, 0.19, 0.18, 2.47],
    [0.075, 1.94, 0, 0.19, 0.18, 2.47],
    [-0.72, 2, 1.06, 1.93, 0.22, 0.18],
    [-0.72, 2, -1.06, 1.93, 0.22, 0.18]
  ].forEach(([x, y, z, w, h, d], k) => {
    b.box(x, y, z, w, h, d, k % 2 ? "#bd956b" : "#a97c53"), ends.push(b.ps.length / 3);
  });
  for (let z of [1.06, -1.06]) for (let x of [-1.52, 0.075]) {
    bolts.box(x, 0.38, z, 0.215, 0.31, 0.215, "#69746b");
    for (let y of [0.3, 0.45]) bolts.box(x, y, z + Math.sign(z) * 0.111, 0.038, 0.037, 0.013, "#a9b0a0");
    clips.push(bolts.ps.length / 3);
  }
  let frame = b.mesh("funded-outpost-frame"), metal = bolts.mesh("paid-iron-feet");
  for (let m of [frame, metal]) view.put(view.root, m, -50.98, -33.44);
  return { frame, metal, ends, clips };
}
function villageGate(view) {
  let post = new CampTimberBatch(), arm = new CampTimberBatch();
  for (let z of [-1.02, 1.02])
    post.box(0, 0.55, z, 0.142, 1.07, 0.142, "#79583e"), post.box(0, 0.24, z, 0.151, 0.15, 0.151, "#57645d"), post.box(0, 1.09, z, 0.177, 0.085, 0.178, "#987047");
  arm.box(0, 0, -0.96, 0.075, 0.088, 1.99, "#b4946a");
  for (let z of [-1.56, -1.3, -0.52, -0.26]) arm.box(0, 0, z, 0.079, 0.092, 0.125, "#647c72");
  arm.box(0, 0, 0, 0.125, 0.14, 0.18, "#556861");
  let fixed = post.mesh("outpost-trail-stiles"), swing = arm.mesh("outpost-hinged-rail");
  return view.put(view.root, fixed, -46.53, -29.79), view.put(fixed, swing, 0, 1.02, 0, 0.82), { fixed, swing };
}
function villageHoist(view) {
  let b = new CampTimberBatch(), rope = new CampTimberBatch();
  for (let x of [-0.58, 0.58])
    b.box(x, 0.86, 0, 0.14, 1.72, 0.16, "#987251", x * 0.18), b.box(x * 1.05, 0.16, 0, 0.17, 0.13, 0.19, "#66716a");
  b.box(0, 1.74, 0, 1.54, 0.19, 0.19, "#bc956f");
  for (let x of [-0.46, 0.46])
    b.box(x, 1.56, 0, 0.084, 0.45, 0.12, "#a07b53", -Math.sign(x) * 0.57), b.box(x * 1.16, 1.74, 0, 0.067, 0.205, 0.22, "#736953");
  b.box(0, 1.6, 0, 0.12, 0.25, 0.16, "#4a5d59"), b.box(0, 1.46, 0, 0.2, 0.096, 0.17, "#ad8b56");
  for (let i = 0; i < 6; i++) b.box(-0.51, 0.53, -0.12 + i * 0.047, 0.173, 0.175, 0.037, i % 2 ? "#c5ad7b" : "#ab9165");
  b.box(-0.51, 0.53, 0.18, 0.07, 0.07, 0.2, "#72634d"), b.box(-0.51, 0.61, 0.25, 0.045, 0.2, 0.055, "#62594a"), rope.box(-0.013, -0.45, 0, 0.02, 0.9, 0.025, "#b9a17b"), rope.box(0.042, -0.45, 0, 0.019, 0.9, 0.024, "#ccb389"), rope.box(0.014, -0.912, 0, 0.12, 0.13, 0.105, "#8d704b"), rope.box(0.014, -1.006, 0, 0.032, 0.103, 0.055, "#526362", -0.14), rope.box(0.05, -1.053, 0, 0.078, 0.03, 0.055, "#526362"), rope.box(0.086, -1.028, 0, 0.023, 0.055, 0.051, "#65736b", -0.2);
  let gantry = b.mesh("outpost-site-hoist"), block = rope.mesh("rangers-hoist-block");
  return view.put(view.root, gantry, -46.79, -31.11, -0.14), view.put(gantry, block, 0, 0, 0, 1.46), { gantry, block };
}
function villageFallback(view, d) {
  let b = new CampTimberBatch(), shell = d === "home", w = shell ? 4.95 : 2.7, dep = shell ? 2.7 : 2.53, h = shell ? 2.28 : 1.74, x = shell ? 0 : -0.66;
  for (let i = 0; i < 11; i++) {
    let len = w + 0.095 * (i % 2), y = 0.12 + i * h / 11, thick = h / 11 - 0.014;
    for (let z3 of [-dep * 0.5, dep * 0.5]) b.box(x, y, z3, len, thick, 0.16, i % 2 ? "#ac8761" : "#9a7853");
    for (let s of [-1, 1]) b.box(x + s * w * 0.5, y, 0, 0.15, thick, dep + 0.09 * (i % 2), "#9b7958");
  }
  let z = dep * 0.5 + 0.11;
  b.box(x, 0.79, z, 0.79, 1.54, 0.08, "#74563d"), b.box(x + 0.26, 0.7, z + 0.06, 0.08, 0.038, 0.066, "#caa875");
  for (let side of [-1, 1]) {
    let cx2 = x + side * w * 0.31, rise = h + 0.87;
    b.box(cx2, 1.31, z, 0.55, 0.61, 0.074, "#637b77"), b.box(cx2, 1.31, z + 0.055, 0.042, 0.64, 0.052, "#d6b786"), b.box(cx2, 1.31, z + 0.06, 0.57, 0.043, 0.056, "#d6b786"), b.box(cx2, 0.975, z + 0.08, 0.65, 0.06, 0.135, "#b18a60"), b.quad([x - w * 0.55, h, side * (dep * 0.57)], [x + w * 0.55, h, side * (dep * 0.57)], [x + w * 0.55, rise, 0], [x - w * 0.55, rise, 0], side < 0 ? "#546860" : "#637b72");
  }
  let m = b.mesh(d + "-weatherboard-shell");
  return view.put(view.root, m, shell ? -39 : -50.98, shell ? -25.95 : -33.44), m;
}
function villageTrestle(view) {
  let trestle = new CampTimberBatch(), part = new CampTimberBatch();
  for (let x of [-0.48, 0.48]) {
    for (let side of [-1, 1]) trestle.box(x, 0.244, side * 0.15, 0.075, 0.48, 0.09, "#927050");
    trestle.box(x, 0.463, 0, 0.105, 0.087, 0.56, "#96714d");
  }
  for (let z of [-0.107, 0.107]) {
    part.box(0, 0.55, z, 1.38, 0.084, 0.205, "#d3b389");
    for (let x of [-0.53, 0.56]) part.box(x, 0.593, z, 0.11, 8e-3, 0.014, "#927859");
  }
  let frame = trestle.mesh("low-fitting-trestles"), board = part.mesh("birch-bench-blank");
  return view.put(view.root, frame, -41.82, -22.52, Math.PI * 0.43), frame.add(board), { frame, board };
}
function campVillageCargo58(cart, load) {
  let deck = cart.woodDeck58;
  deck || (deck = new CampPlankStack50(cart, "Village cart planks", 2, 0.199, 4), deck.root.position.y = 0.376, deck.root.scale.set(1.24, 1.26, 1.24), cart.woodDeck58 = deck), !(deck.item58 === load.item && deck.units58 === load.units) && (deck.item58 = load.item, deck.units58 = load.units, deck.set(Array(load.units).fill(load.item)));
}
function campYardStack58(parent, anchor, wood, onDeck = !1) {
  let batch = anchor.furniture58;
  if (!wood)
    return batch && (batch.root.visible = !1), !1;
  if (!batch) {
    if (batch = new CampPlankStack50(parent, "Furniture blanks", 3, 0.197, 10), batch.root.position.copy(anchor.position), batch.root.scale.set(1.48, 1.34, 1.48), onDeck) {
      batch.root.position.set(3.85, 0.19, 1.48), batch.root.rotation.y = Math.PI / 2;
      let skids = new CampTimberBatch();
      for (let z of [-0.35, 0.35]) skids.box(0, -0.045, z, 0.77, 0.087, 0.093, "#896342");
      batch.root.add(skids.mesh("Loading skids"));
    }
    anchor.furniture58 = batch;
  }
  let signature = (wood.plank_pine || 0) | (wood.plank_birch || 0) << 4 | (wood.plank_spruce || 0) << 8 | (wood.plank_oak || 0) << 12;
  return signature !== batch.counts58 && (batch.counts58 = signature, batch.set(campWoodKinds38.flatMap((id2) => Array(wood[id2] || 0).fill(id2)))), batch.root.visible = signature !== 0, !0;
}
function villageSavedRoute(g, target) {
  let start = g.pads.get("saw_out").spot, to2 = SettlementLogic.spots[target], nav = g.workers.nav, short = nav.builtFor ? nav.path(start.x, start.z, to2.x, to2.z) : [], road = short.length ? short : [[start.x, start.z], [-12, 0], [-20, 0], [-30, -10], [-30, -20.75], [-38.2, -22.15]], points = [[start.x, start.z], ...road, [to2.x, to2.z]], segments = [], length = 0;
  for (let i = 1; i < points.length; i++) {
    let [x, z] = points[i - 1], dx2 = points[i][0] - x, dz = points[i][1] - z, len = Math.hypot(dx2, dz);
    len < 0.012 || (segments.push({ x, z, dx: dx2, dz, at: length, len, yaw: Math.atan2(dx2, dz) }), length += len);
  }
  return { segments, length };
}
function campCuringBench(view) {
  let base = new CampTimberBatch(), skin = new CampTimberBatch(), bundle = new CampTimberBatch();
  for (let x of [-0.6, 0.6]) for (let z of [-0.24, 0.24])
    base.box(x, 0.29, z, 0.095, 0.56, 0.1, "#70523e", x < 0 ? -0.1 : 0.1);
  for (let i = 0; i < 4; i++) base.box(0, 0.59, -0.27 + 0.18 * i, 1.59, 0.105, 0.17, i % 2 ? "#a98459" : "#967452");
  base.box(0, 0.25, 0, 1.33, 0.1, 0.09, "#78583e"), base.box(0.48, 0.682, 0.14, 0.3, 0.035, 0.075, "#818c85", -0.1);
  for (let x of [0.28, 0.69]) base.box(x, 0.674, 0.14, 0.13, 0.064, 0.075, "#6d4931");
  for (let i = 0; i < 8; i++) {
    let t = i * Math.PI / 4, u = (i + 1) * Math.PI / 4, p = (r, y, a) => [0.91 + r * Math.cos(a), y, -0.07 + r * Math.sin(a)];
    base.quad(p(0.18, 0.02, t), p(0.18, 0.02, u), p(0.22, 0.43, u), p(0.22, 0.43, t), i % 2 ? "#9e7856" : "#aa865e");
    for (let y of [0.13, 0.33]) {
      let r = 0.188 + y * 0.1;
      base.quad(p(r, y, t), p(r, y, u), p(r, y + 0.035, u), p(r, y + 0.035, t), "#56635d");
    }
    base.face([0.91, 0.375, -0.07], p(0.2, 0.375, t), p(0.2, 0.375, u), "#5e4633");
  }
  let shape = [[-0.72, -0.24], [-0.41, -0.2], [-0.24, -0.37], [0.01, -0.26], [0.23, -0.33], [0.28, -0.08], [0.36, 0.11], [0.19, 0.14], [0.14, 0.34], [-0.1, 0.24], [-0.41, 0.35], [-0.48, 0.23], [-0.74, 0.22], [-0.61, 0.01]];
  for (let i = 0; i < shape.length; i++) {
    let [x, z] = shape[i], [x22, z22] = shape[(i + 1) % shape.length];
    skin.face([-0.21, 0.69, 0], [x, 0.65 - 0.12 * Math.max(0, Math.abs(z) - 0.24), z], [x22, 0.65 - 0.12 * Math.max(0, Math.abs(z22) - 0.24), z22], i % 3 ? "#c19666" : "#cba077");
  }
  for (let i = 0; i < 3; i++) bundle.box(-0.32 + i * 0.027, 0.7 + i * 0.035, 0, 0.56, 0.038, 0.38, ["#966b4b", "#b78656", "#c09868"][i]);
  let root = new rt(), wet = skin.mesh("hide-on-trestle"), dry = bundle.mesh("folded-cured-hide");
  return root.add(base.mesh("rangers-curing-horse"), wet, dry), view.put(view.west, root, -49.9, -30.94, 0.1), { root, wet, dry };
}
function campCuringLabel(g, ui2) {
  let s = SettlementLogic.knownSite(g);
  if (!s || s.delivered || s.ready || s.carry || s.beamPaid < 12 || s.bracketPaid < 4) return;
  let p = SettlementLogic.spots.cordon, h = g.world.hero;
  if (Math.hypot(p.x - h.x, p.z - h.z) > 4.25) return;
  let W = estateWords, text = s.rackLeft ? W("Выделка", "Dressing") + " · " + Math.ceil(s.rackLeft) + W(" с", "s") : s.rackOrder ? W("Кожа", "Leather") + " " + Math.min(2, s.leather + s.leatherRack) + "/2" : s.leather + s.leatherRack < 2 ? W("Рама для шкур", "Hide rack") : "";
  text && ui2.put("ranger-hide-rack", -49.9, 1.42, -30.94, "price", text, () => '<span class="pp"><small>' + text + "</small></span>");
}
var CampVillageLife = class {
  constructor(view) {
    this.v = view, this.media = window.matchMedia("(prefers-reduced-motion: reduce)"), this.laundry = villageDomesticYard(view), this.setting = villageTableSetting(), view.put(view.root, this.setting, -41.48, -21.28), this.firewood = villageExterior(view), this.chimney = villageChimney(view), this.frame = villageFrame(view), this.gate = villageGate(view), this.hoist = villageHoist(view), this.lift = -1e4, this.benchBlank = villageTrestle(view), this.placeholders = [villageFallback(view, "home"), villageFallback(view, "post")], this.previous = null, this.fit = [-1e4, -1e4, -1e4], this.arrival = -1e4, this.opened = -1e4, this.routes = {};
  }
  shipment(d, dt) {
    let v = this.v, load = d.villageLoad, cart = this.delivery;
    if (!load || load.units <= 0) {
      cart?.visible && (cart.visible = !1, cart.userData.hitX = void 0), this.hand && (this.hand.root.visible = !1), this.shipping = !1;
      return;
    }
    this.delivery || (this.delivery = riverHitch(!1), this.delivery.name = "settlement-delivery-cart", v.stage.scene.add(this.delivery), this.delivery.visible = !1);
    let target = load.target, nav = v.game.workers.nav, route = this.routes[target];
    (!route || !this.shipping && route.grid !== nav.builtFor) && (route = villageSavedRoute(v.game, target), route.grid = nav.builtFor, this.routes[target] = route), this.shipping = !0;
    let distance = Math.min(1, Math.max(0, 1 - load.left / Math.max(0.01, load.total))) * route.length, s = route.segments.find((p) => p.at + p.len >= distance - 5e-4) || route.segments.at(-1);
    if (!s) return;
    let t = Math.max(0, Math.min(1, (distance - s.at) / s.len)), x = s.x + s.dx * t, z = s.z + s.dz * t, h = v.game.world.hero;
    if (!(Math.abs(x - h.x) < 16 && Math.abs(z - h.z) < 17)) {
      this.delivery.visible = !1, this.delivery.userData.hitX = void 0, this.hand && (this.hand.root.visible = !1);
      return;
    }
    if (!v.ready) {
      !v.loading && v.clock >= v.retryAt && v.load(), this.delivery.visible = !1;
      return;
    }
    this.hand || (this.hand = v.villageMakeHand({ Shirt: "#8c7251", Hat: "#607d76" }), v.stage.scene.add(this.hand.root));
    let stationary = load.left <= 0;
    v.actor(this.hand, x, z, s.yaw, stationary ? "Idle" : "Walk", dt), riverPullHitch(this.delivery, x, z, s.yaw, dt);
    let grips = this.handGrips ??= riverArmPair(this.hand);
    if (grips) {
      let heading = this.delivery.rotation.y, c = Math.cos(heading), sn2 = Math.sin(heading), base = this.delivery.position, px2 = base.x + sn2 * 1.045, pz = base.z + c * 1.045;
      riverGrip(grips, grips.right, px2 - c * 0.24, 0.661, pz + sn2 * 0.24), riverGrip(grips, grips.left, px2 + c * 0.24, 0.661, pz - sn2 * 0.24);
    }
    campVillageCargo58(this.delivery, load);
  }
  step(info, dt, near) {
    let v = this.v, d = SettlementLogic.siteState(v.game);
    if (!d) return;
    if (this.shipment(d, dt), info.cordonBuilt && near && !this.rack && (this.rack = campCuringBench(v)), this.rack) {
      let rack = this.rack;
      rack.root.visible = info.cordonBuilt, rack.wet.visible = d.rackLeft > 0, rack.dry.visible = !rack.wet.visible && d.leatherRack > 0, rack.wet.visible && rack.wet.material.color.setRGB(0.57 + 0.43 * (1 - d.rackLeft / 14), 0.44 + 0.56 * (1 - d.rackLeft / 14), 0.4 + 0.6 * (1 - d.rackLeft / 14));
    }
    let t = v.clock, prior = this.previous, reduce = this.media.matches;
    if (prior && !reduce) {
      for (let k = 0; k < 2; k++) prior.benches <= k && info.benches > k && (this.fit[k] = t);
      !prior.homeTables && info.homeTables && (this.fit[2] = t), (prior.beamPaid < info.beamPaid || prior.bracketPaid < info.bracketPaid) && (this.lift = t), !prior.houseBuilt && info.houseBuilt && near && (this.arrival = t), !prior.cordonBuilt && info.cordonBuilt && (this.opened = t);
    }
    if (this.previous = info, !near) return;
    this.placeholders[0].visible = !v.ready, this.placeholders[1].visible = !v.ready && info.cordonBuilt, this.firewood.visible = this.laundry.stand.visible = info.houseBuilt, this.benchBlank.frame.visible = !info.houseBuilt && d.homeBirch < 4, this.benchBlank.board.visible = d.homeBirch % 2 === 1, this.setting.visible = !!info.homeTables, this.chimney.mesh.visible = info.houseBuilt, this.chimney.clock.value = reduce ? 2.1 : t, info.houseBuilt && (this.laundry.linens.rotation.z = reduce ? 0 : 0.015 * Math.sin(t * 0.95) + 8e-3 * Math.sin(t * 1.72));
    let build = info.houseBuilt && !info.cordonBuilt, f = this.frame;
    f.frame.visible = build && d.beamPaid > 0, f.metal.visible = build && d.bracketPaid > 0, build && (campDrawRange67(f.frame.geometry, f.ends[d.beamPaid]), campDrawRange67(f.metal.geometry, f.clips[d.bracketPaid])), this.gate.fixed.visible = info.houseBuilt, this.hoist.gantry.visible = build;
    let lifting = reduce ? 0 : Math.max(0, Math.min(1, (t - this.lift) / 1.5));
    if (this.hoist.block.scale.y = 1 - 0.42 * Math.sin(lifting * Math.PI), this.gate.swing.rotation.x = info.cordonBuilt ? (reduce ? 1 : riverEase((t - this.opened) / 1.03)) * 1.42 : 0, v.ready) {
      let pieces = [...v.benches, v.homeTable];
      for (let k = 0; k < pieces.length; k++) {
        let p = reduce ? 1 : Math.min(1, (t - this.fit[k]) / 0.53);
        pieces[k].position.y = (1 - riverEase(p)) * 0.35, pieces[k].rotation.z = (1 - p) * 0.052, k === 2 && (this.setting.position.y = pieces[k].position.y, this.setting.rotation.z = pieces[k].rotation.z);
      }
    }
  }
  arrive(info, dt) {
    let v = this.v, t = v.clock - this.arrival;
    if (this.media.matches || t < 0 || t >= 5.8 || info.craftingChair || info.crewWorking) return !1;
    let actor = (who, start, end, delay) => {
      let u = Math.min(1, Math.max(0, (t - delay) / 4.4)), x = start[0] + (end[0] - start[0]) * u, z = start[1] + (end[1] - start[1]) * u, yaw = u === 1 ? end[2] : Math.atan2(end[0] - start[0], end[1] - start[1]);
      v.actor(who, x, z, yaw, u > 0 && u < 1 ? "Walk" : "Idle", dt);
    };
    return actor(v.resident, [-35.83, -20.42], [-40.87, -21.31, -Math.PI / 2], 0), actor(v.ranger, [-32.48, -20.36], [-37.6, -21.1, Math.PI / 2], 0.62), !0;
  }
};
function campBunkGrade249(x, z) {
  let G = (v, s) => Math.exp(-Math.pow(v / s, 2)), side = (0.146 * (G(x - 2.52, 0.63) * (0.88 + 0.12 * Math.sin(z * 3.4)) + G(x + 2.59, 0.59) * (0.75 + 0.12 * Math.sin(z * 3.7 + 0.5))) + 0.052 * G(x + 0.16, 2.69) * G(z + 1.51, 0.45)) * G(z - 0.17, 2.12), front = 0.071 * (1 - G(x, 0.83)) * G(x, 2.63) * G(z - 1.98, 0.6), tread = 0.026 * G(x, 0.72) * G(z - 2.39, 0.73), swale = 0.022 * G(x - 3.05, 0.3) * G(z - 0.78, 1.14);
  return 0.033 + Math.max(0, side + front + tread - swale);
}
function campBunkApron249() {
  let pos = [], al2 = [], ids = [], clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  for (let j = 0; j < 27; j++) for (let i = 0; i < 31; i++) {
    let z = -2.3 + j * 5.49 / 26, x = -3.63 + i * 7.29 / 30, fall = Math.pow(Math.abs(x - 0.05) / 3.64, 5) + Math.pow(Math.abs(z - 0.37) / 2.75, 5), mix = clamp((1 - fall) * 1.35) * clamp((3.18 - z) / 0.43);
    if (pos.push(x, campBunkGrade249(x, z), z), al2.push(mix), i && j) {
      let k = j * 31 + i;
      ids.push(k - 31 - 1, k - 1, k - 31, k - 31, k - 1, k);
    }
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(pos, 3)), geo.setAttribute("campGrade249", new ce(al2, 1)), geo.setIndex(ids), geo.computeVertexNormals();
  let mat = new _s({ color: 16777215, transparent: !0, depthWrite: !1, side: oi });
  mat.customProgramCacheKey = () => "river-bunkhouse-graded-bank249", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float campGrade249;varying float ca249;varying vec3 cp249;`).replace("#include <begin_vertex>", `#include <begin_vertex>
cp249=position;ca249=campGrade249;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float ca249;varying vec3 cp249;`).replace("#include <color_fragment>", `#include <color_fragment>
     vec2 v249=cp249.xz;
     float front249=smoothstep(1.80,2.20,v249.y);
     float contact249=(1.-smoothstep(.032,.57,length(max(abs(v249-vec2(0.,.15))-vec2(2.52,1.74),0.))));
     float tread249=(1.-smoothstep(.36,.87,abs(v249.x+.16)))*smoothstep(1.93,2.53,v249.y);
     float mid249=sin(v249.x*8.1+v249.y*6.8)*cos(v249.y*7.2-v249.x*2.9);
     float micro249=sin(v249.x*69.+v249.y*32.)*cos(v249.y*54.+v249.x*7.);
     float damp249=.5+.5*sin(v249.x*13.+sin(v249.y*7.))*cos(v249.y*10.);
     float grass249=smoothstep(.08,.67,.41+mid249*.41-front249*.10)*(1.-.79*contact249)*(1.-.78*tread249);
     vec3 loam249=mix(vec3(.33,.24,.135),vec3(.51,.38,.226),tread249*.78+front249*.21);
     vec3 moss249=vec3(.235,.363,.117)*(1.+.34*mid249);
     diffuseColor.rgb=mix(loam249,moss249,grass249)*(.85+.22*damp249+.10*micro249*(1.-smoothstep(.65,1.61,length(fwidth(v249*66.)))))*(1.-.29*contact249);
     float toe250=abs(v249.x-2.74-.13*sin(v249.y*2.7));
     float drain250=(1.-smoothstep(.058,.223,toe250))*smoothstep(1.27,1.63,v249.y)*(1.-smoothstep(1.92,2.34,v249.y));
     diffuseColor.rgb=mix(diffuseColor.rgb,loam249*vec3(.79,.76,.65),drain250*(.38+.12*micro249));
     diffuseColor.a*=ca249*(.84+.10*damp249+.066*tread249);
    `);
  };
  let soil = new Ft(geo, mat);
  return soil.name = "Дом речной бригады · пологий грунтовый откос", soil.receiveShadow = !0, soil.renderOrder = 1, soil;
}
function campBunkMasonry249(b, tag, rand) {
  let stones = ["#8b826b", "#938a77", "#787b6f", "#a29278", "#827f70", "#786e62", "#a6947e"], one = (x, z, wx2, wz, bottom, top2, c) => {
    let arr = [[], [], []], phi = rand() * 0.45, mid = bottom + (top2 - bottom) * 0.71;
    for (let i = 0; i < 8; i++) {
      let a = Math.PI / 4 * i + phi, dx2 = Math.cos(a) * wx2 * (0.91 + rand() * 0.15), dz = Math.sin(a) * wz * (0.91 + rand() * 0.16);
      arr[0].push([x + dx2 * 0.94, bottom + (rand() - 0.5) * 0.026, z + dz * 0.95]), arr[1].push([x + dx2, mid + (rand() - 0.5) * 0.023, z + dz]), arr[2].push([x + dx2 * 0.78, top2 + (rand() - 0.5) * 0.031, z + dz * 0.78]);
    }
    tag(1);
    for (let i = 0; i < 8; i++) {
      let j = (i + 1) % 8;
      b.quad(arr[0][i], arr[0][j], arr[1][j], arr[1][i], c, 0.73 + rand() * 0.18), b.quad(arr[1][i], arr[1][j], arr[2][j], arr[2][i], c, 0.87 + rand() * 0.14), b.face([x, top2 + 6e-3, z], arr[2][j], arr[2][i], c, 0.98 + rand() * 0.06);
    }
  }, row = (ax2, az, bx2, bz, count, course) => {
    let len = Math.hypot(bx2 - ax2, bz - az), horizontal = Math.abs(bx2 - ax2) > Math.abs(bz - az);
    for (let i = 0; i < count; i++) {
      let p = (i + 0.5 + (rand() - 0.5) * 0.27) / count, x = ax2 + (bx2 - ax2) * p, z = az + (bz - az) * p, r = len / count * (0.62 + rand() * 0.12), width = 0.174 + rand() * 0.045, base = course ? 0.177 : Math.min(0.11, campBunkGrade249(x, z)) - 0.052, H = course ? 0.285 + rand() * 0.02 : 0.209 + rand() * 0.017;
      one(x, z, horizontal ? r : width, horizontal ? width : r, base, H, stones[(i + 3 * course) % stones.length]);
    }
  };
  tag(1), b.box(0, 0.139, 1.76, 4.83, 0.306, 0.304, "#554f43"), tag(1), b.box(0, 0.123, -1.242, 4.9, 0.265, 0.304, "#585247");
  for (let x of [-2.419, 2.419])
    tag(1), b.box(x, 0.131, 0.215, 0.29, 0.282, 2.88, "#575243");
  for (let k of [0, 1]) {
    let a = k ? 0.08 : 0;
    row(-2.59 + a, 1.824, 2.58 + a, 1.824, k ? 13 : 12, k), row(-2.51 + a, -1.268, 2.51 + a, -1.268, k ? 12 : 11, k);
    for (let x of [-2.457, 2.457]) row(x, -1.23 + a, x, 1.66 + a, k ? 8 : 7, k);
  }
  let top = (z, half, y, depth, c) => {
    let a = z - depth * 0.5, Z = z + depth * 0.5, l = -half, r = half, footprint = [[l + 0.058, a], [r - 0.049, a], [r, a + 0.075], [r + 0.011, Z - 0.057], [r - 0.072, Z], [l + 0.051, Z], [l - 0.019, Z - 0.041], [l - 0.034, a + 0.077]];
    tag(1);
    for (let i = 0; i < 8; i++) {
      let [x, q] = footprint[i], [X, Q] = footprint[(i + 1) % 8], base = Math.max(0.027, campBunkGrade249(x, q) - 0.036);
      b.face([0, y, z], [X, y + 5e-3, Q], [x, y, q], c, 1.07), b.quad([x, base, q], [X, base, Q], [X, y + 5e-3, Q], [x, y, q], c, i >= 3 && i < 6 ? 0.79 : 0.94);
    }
  };
  top(2.205, 0.765, 0.156, 0.45, "#8c8069"), top(1.986, 0.681, 0.263, 0.338, "#a1957c"), top(2.492, 0.834, 0.061, 0.264, "#8b826e");
  for (let i = 0; i < 34; i++) {
    let side = i % 2 ? 1 : -1, front = i < 19, x = side * (front ? 0.94 + rand() * 1.63 : 2.62 + rand() * 0.44), z = front ? 1.99 + rand() * 0.34 : -1.52 + rand() * 3.46, h = campBunkGrade249(x, z), r = 0.031 + rand() * 0.085;
    if (one(x, z, r, r * (0.56 + rand() * 0.51), h - 0.028, h + 0.026 + rand() * 0.032, stones[i % stones.length]), i % 3 !== 0) for (let j = 0; j < 3; j++) {
      let a = rand() * 6.283, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face(
        [x - v * 0.018, h - 9e-3, z + u * 0.02],
        [x + v * 0.023, h - 8e-3, z - u * 0.022],
        [x + u * 0.071, h + 0.038 + rand() * 0.061, z + v * 0.075],
        ["#737d49", "#8b9259", "#657742"][j]
      );
    }
  }
}
function campRiverBunk248(house) {
  let shell = house.getObjectByName("s1_shell"), occupied = house.getObjectByName("s2_occupied");
  if (!shell?.isMesh || !occupied?.isMesh) return;
  let src = shell.geometry, at = src.attributes.position, idx = src.index, kept = [], isOldStep = (i) => Math.abs(at.getX(i)) < 0.686 && at.getZ(i) > 1.884 && at.getZ(i) < 2.316 && at.getY(i) < 0.271;
  if (idx) {
    for (let i = 0; i < idx.count; i += 3) {
      let a = idx.getX(i), b3 = idx.getX(i + 1), c = idx.getX(i + 2);
      isOldStep(a) && isOldStep(b3) && isOldStep(c) || kept.push(a, b3, c);
    }
    shell.geometry = src.clone(), shell.geometry.setIndex(kept);
  }
  for (let [part, live] of [[shell, 0], [occupied, 1]]) {
    let skin = (m) => (m = m.clone(), m.customProgramCacheKey = () => "camp-river-bunk-fibers250-" + live, m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 bkP248;varying vec3 bkN248;`).replace("#include <begin_vertex>", `#include <begin_vertex>
bkP248=position;bkN248=normal;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 bkP248;varying vec3 bkN248;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 bp248=bkP248,bn248=abs(normalize(bkN248));
      float pos248=${live ? "abs(bp248.x)" : "abs(bp248.z+.08)"};
      float slope248=${live ? "3.595-pos248*1.10" : "3.295-pos248*.757"};
      float top248=smoothstep(.35,.61,bn248.y)*(1.-smoothstep(.096,.19,abs(slope248-bp248.y)));
      float woodAxis248=mix(bp248.y,bp248.z,smoothstep(.25,.68,bn248.x));
      float base248=mix(woodAxis248,bp248.x,smoothstep(.50,.90,bn248.y));
      float sidewall250=(1.-smoothstep(.093,.173,abs(abs(bp248.x)-2.54)))*smoothstep(.55,.88,bn248.x);
      float sideCut250=(1.-smoothstep(.022,.102,abs(abs(bp248.z+.08)-1.245)))*sidewall250;
      float frontCut250=(1.-smoothstep(.061,.154,abs(abs(bp248.x)-2.552)))
        *smoothstep(.64,.89,bn248.z)*smoothstep(1.216,1.278,abs(bp248.z+.075));
      float logHeight250=smoothstep(.349,.405,bp248.y)*(1.-smoothstep(2.188,2.24,bp248.y));
      float logEnd250=max(sideCut250,frontCut250)*logHeight250*(1.-${live}.0);
      float wall250=logHeight250*(1.-${live}.0)*max(sidewall250,
        (1.-smoothstep(.019,.065,abs(abs(bp248.z+.08)-1.207)))*smoothstep(.52,.89,bn248.z));
      base248=mix(base248,bp248.y+.012*sin(bp248.x*5.1+bp248.z*4.3),wall250);
      float wave248=base248*117.+.73*sin(bp248.x*6.+bp248.z*17.)+.61*sin(bp248.y*23.-bp248.x*7.);
      float grain248=sin(wave248)*(1.-smoothstep(.71,2.1,fwidth(wave248)));
      float mottled248=sin(bp248.z*11.+bp248.x*4.)*cos(bp248.y*7.+bp248.x*9.);
      vec3 src248=diffuseColor.rgb;
      float warm248=smoothstep(.014,.064,src248.r-src248.b);
      float wash248=.91+.155*grain248+.083*mottled248;
      float exposure248=1.-.34*(1.-smoothstep(.20,.67,bp248.y))*smoothstep(.02,.07,src248.r-src248.b);
      vec3 timber248=src248*exposure248*mix(vec3(.94,.97,.94),vec3(.82,.69,.54),warm248)*wash248;
      float count248=floor((pos248+.09)/.255);
      float span248=floor((${live ? "bp248.z" : "bp248.x"}+mod(count248,2.)*.239+.031)/.48);
      float jitter248=fract(sin(count248*57.17+span248*18.9)*2765.21);
      float moss248=smoothstep(.1,.94,mottled248)*smoothstep(.44,${live ? ".99" : "1.57"},pos248);
      vec3 tiles248=src248*vec3(.69,.78,.72)*(.89+.18*jitter248+.046*grain248);
      tiles248=mix(tiles248,tiles248*vec3(.68,.92,.60),moss248*.36);
      float chimney248=(1.-smoothstep(.23,.275,abs(bp248.x-1.6)))*(1.-smoothstep(.225,.285,abs(bp248.z+.56)))*step(2.69,bp248.y);
      vec3 stack248=src248*vec3(.76,.71,.64)*(.89+mottled248*.11+grain248*.075);
      float ridge248=${live ? "step(3.535,bp248.y)*(1.-step(.104,abs(bp248.x)))" : "step(3.235,bp248.y)*(1.-step(3.451,bp248.y))*(1.-step(.105,abs(bp248.z+.08)))"};
      vec3 finish248=mix(mix(timber248,tiles248,top248),stack248,chimney248*(1.-${live}.0));
      float cyc250=fract((bp248.y-.391)/.182)-.5;
      float h250=cyc250*.182;
      float d250=mix(abs(abs(bp248.x)-2.556),abs(abs(bp248.z+.077)-1.228),sideCut250);
      float r250=length(vec2(d250*.94,h250*1.12));
      float rings250=r250*332.+.77*sin(bp248.x*27.+bp248.z*17.+bp248.y*12.);
      float wave250=(sin(rings250)*.5+.5)*(1.-smoothstep(.72,2.28,fwidth(rings250)));
      float endCore250=(1.-smoothstep(.058,.093,r250))*(.77+.23*wave250);
      vec3 end250=src248*vec3(.91,.70,.46)*(.86+.31*endCore250+.095*wave250);
      finish248=mix(finish248,end250,logEnd250*.89);
      diffuseColor.rgb=mix(finish248,finish248*vec3(.69,.61,.53),ridge248*warm248);
     `);
    }, m);
    part.material = Array.isArray(part.material) ? part.material.map(skin) : skin(part.material);
  }
  let { b, tag, box, mesh, rand } = campTanneryBatch236("Bunkhouse · stone footing, cedar trim and fitted entry"), oak = "#a27c55", dark = "#7b583d", warm = "#b89167", iron = "#646e65", rod = (a, c, r, t) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.91, t, 6);
  };
  campBunkMasonry249(b, tag, rand);
  for (let x of [-1.574, 1.574]) box(x, 0.326, 1.935, 1.802, 0.107, 0.109, dark, 0, 1);
  for (let i = 0; i < 16; i++) {
    let x = -2.327 + i * 0.31;
    Math.abs(x) < 0.735 || box(x, 0.294, 1.961, 0.116, 0.107, 0.056, i % 3 ? "#a9855d" : "#98744e", 0, 2);
  }
  for (let x of [-0.572, 0.572]) {
    box(x, 1.151, 1.351, 0.108, 1.458, 0.096, "#98774f", 0, 1);
    for (let y of [0.745, 1.485]) box(x, y, 1.408, 0.119, 0.049, 0.024, iron, 3);
  }
  box(0, 0.395, 1.386, 1.267, 0.114, 0.231, "#8b6c4b", 0, 2);
  for (let x of [-0.67, 0.67]) {
    box(x, 0.425, 1.845, 0.175, 0.094, 0.176, iron, 3);
    for (let z of [1.764, 1.925]) box(x, 0.425, z, 0.041, 0.038, 0.02, "#b09876", 3);
  }
  for (let z of [-1.626, 1.456]) {
    box(0, 2.005, z, 5.804, 0.11, 0.134, oak, 0, 1), box(0, 1.933, z, 5.785, 0.06, 0.094, dark, 0, 1);
    for (let i = 0; i < 13; i++) box(-2.635 + i * 0.444, 1.932, z + (z > 0 ? 0.066 : -0.066), 0.111, 0.081, 0.114, warm, 0, 2);
  }
  for (let x of [-2.906, 2.906])
    rod([x, 2.049, -1.673], [x, 3.319, -0.08], 0.058, dark), rod([x, 3.319, -0.08], [x, 2.049, 1.513], 0.058, dark);
  for (let i = 0; i < 15; i++) box(
    -2.775 + i * 0.397,
    3.431,
    -0.08,
    0.389,
    0.072,
    0.228,
    ["#907054", "#957458", "#8b6b50"][i % 3],
    0,
    1
  );
  let ry = (z) => 3.296 - 0.757 * Math.abs(z + 0.08);
  for (let [x, X, z, Z] of [[1.292, 1.391, -0.85, -0.275], [1.81, 1.908, -0.85, -0.275], [1.39, 1.811, -0.85, -0.727], [1.39, 1.811, -0.397, -0.275]])
    tag(3), b.quad([x, ry(z) + 0.021, z], [X, ry(z) + 0.021, z], [X, ry(Z) + 0.021, Z], [x, ry(Z) + 0.021, Z], iron, 0.91);
  for (let x of [1.376, 1.824]) for (let y of [3.351, 3.583, 3.77]) box(x, y, -0.35, 0.043, 0.037, 0.039, "#94816b", 1);
  let rain = "#5b6358", edge = "#8a8b72", radius = 0.071;
  for (let [a, c] of [[-2.84, -1.092], [1.08, 2.84]]) {
    let at2 = (x, t) => [x, 1.963 - 0.014 * Math.abs(x) - radius * Math.cos(t), 1.586 + radius * Math.sin(t)];
    for (let i = 0; i < 6; i++) {
      let t = -Math.PI * 0.5 + i * Math.PI / 6, u = t + Math.PI / 6;
      tag(3), b.quad(at2(a, t), at2(c, t), at2(c, u), at2(a, u), rain, i === 2 || i === 3 ? 0.89 : 1.04);
    }
    for (let z of [1.515, 1.656]) box((a + c) * 0.5, 1.934, z, c - a, 0.024, 0.021, edge, 3);
    for (let i = 0; i < 4; i++) {
      let x = a + 0.12 + (c - a - 0.24) * i / 3;
      box(x, 1.908, 1.578, 0.039, 0.037, 0.173, iron, 3);
    }
  }
  let down = (a, c, r = 0.042) => {
    tag(3), campCookRod35(b, a, c, r, r * 0.96, rain, 7);
  };
  down([2.765, 1.928, 1.577], [2.617, 1.734, 1.441]), down([2.617, 1.746, 1.441], [2.617, 0.338, 1.447]), down([2.617, 0.367, 1.447], [2.76, 0.219, 1.549]);
  for (let y of [0.51, 1.3]) box(2.618, y, 1.45, 0.113, 0.048, 0.109, iron, 3);
  for (let i = 0; i < 13; i++) {
    let t = i / 13, z = 1.59 + t * 0.53 + (rand() - 0.5) * 0.17, x = 2.754 + 0.227 * t + (rand() - 0.5) * (0.12 + 0.34 * t), h = campBunkGrade249(x, z);
    tag(1), campSpinningFoot234(b, x, z, -39, -25.95, 0.034 + rand() * 0.029 * (1 - t * 0.53), h + 0.011 + rand() * 0.013);
  }
  let fixed = mesh(), prev = fixed.material.onBeforeCompile;
  fixed.material.customProgramCacheKey = () => "camp-river-bunk-stone250", fixed.material.onBeforeCompile = (shader) => {
    prev(shader), shader.fragmentShader = shader.fragmentShader.replace(
      "diffuseColor.rgb*=1.+pattern223*(1.-isMetal223*.66)-damp223;",
      `
    diffuseColor.rgb*=1.+pattern223*(1.-isMetal223*.66)-damp223;
    float edge250=abs(sin(dp223.x*23.+dp223.z*16.)*sin(dp223.z*19.-dp223.y*13.));
    float low250=1.-smoothstep(.14,.28,dp223.y);
    float wet250=isStone223*low250*smoothstep(.47,.86,edge250);
    float ash250=isStone223*smoothstep(.14,.31,dp223.y)*smoothstep(.37,.95,block223)*.18;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.65,.85,.58),wet250*.48);
    diffuseColor.rgb+=vec3(.023,.017,.007)*ash250;
   `
    );
  }, house.add(fixed, campBunkApron249());
  let occ = campTanneryBatch236("Bunkhouse · occupied dormer and planted window boxes"), O = occ.box;
  for (let x of [-1.044, 1.044]) O(x, 2.448, 1.071, 0.115, 0.109, 1.952, warm, 0, 2);
  for (let x of [-0.873, 0.873])
    occ.tag(0, 2), campCookRod35(occ.b, [x, 2.616, 2.06], [0, 3.63, 2.06], 0.043, 0.04, dark, 6);
  for (let i = 0; i < 7; i++) O(0, 3.717, 0.132 + i * 0.296, 0.22, 0.059, 0.288, ["#8d6a4c", "#947252", "#89674d"][i % 3], 0, 2);
  O(0, 2.279, 1.925, 0.704, 0.06, 0.17, warm, 0, 1);
  for (let x of [-1.68, 1.68]) {
    O(x, 0.905, 1.519, 0.895, 0.111, 0.202, dark, 0, 1), O(x, 0.998, 1.591, 0.921, 0.059, 0.044, "#b48e63", 0, 1);
    for (let dx2 of [-0.32, 0.32]) O(x + dx2, 0.928, 1.604, 0.04, 0.126, 0.024, iron, 3);
    for (let i = 0; i < 7; i++) {
      let X = x - 0.36 + i * 0.12, Z = 1.5 + i % 2 * 0.048;
      for (let j = 0; j < 3; j++) {
        let a = occ.rand() * 6.283, v = Math.cos(a), u = Math.sin(a);
        occ.tag(), occ.b.face(
          [X - u * 0.024, 1.004, Z + v * 0.027],
          [X + u * 0.022, 1.005, Z - v * 0.023],
          [X + v * 0.066, 1.092 + occ.rand() * 0.066, Z + u * 0.064],
          ["#688144", "#7b8c45", "#8b9952"][j]
        );
      }
    }
  }
  for (let x of [-1.68, 1.68]) {
    for (let [y, c] of [[1.207, "#364c43"], [1.585, "#53685b"]])
      for (let dx2 of [-0.145, 0.145]) O(x + dx2, y, 1.324, 0.257, 0.324, 0.018, c, 3);
    O(x, 1.817, 1.408, 0.854, 0.043, 0.125, "#8a6c4a", 0, 1), O(x, 1.038, 1.398, 0.849, 0.049, 0.153, "#a47c52", 0, 1);
    for (let dx2 of [-0.537, 0.537]) for (let y of [1.199, 1.648])
      O(x + dx2, y, 1.377, 0.146, 0.039, 0.02, "#57675a", 3), O(x + dx2 - 0.034, y, 1.39, 0.022, 0.021, 0.011, "#a88e6b", 3);
  }
  occupied.add(occ.mesh());
}
function campHuntGrade251(x, z) {
  let G = (s, w) => Math.exp(-((s / w) ** 2)), footing = 0.105 * (G(x + 2.23, 0.53) + 0.74 * G(x - 2.59, 0.54)) * G(z + 0.06, 1.75), bank = 0.086 * G(z + 1.4, 0.69) * G(x + 0.37, 2.9), verge = 0.066 * G(z - 1.51, 0.39) * G(x + 0.06, 2.46) * (1 - 0.87 * G(x + 0.84, 0.67));
  return 0.034 + footing + bank + verge;
}
function campHuntSoil251() {
  let p = [], fade = [], idx = [];
  for (let j = 0; j < 27; j++) for (let i = 0; i < 33; i++) {
    let x = -3.35 + i * 6.9 / 32, z = -2.38 + j * 5.04 / 26, edge = Math.max(0, Math.min(1, (1 - (Math.abs(x - 0.1) / 3.45) ** 5 - (Math.abs(z - 0.14) / 2.52) ** 5) * 1.8));
    if (p.push(x, campHuntGrade251(x, z), z), fade.push(edge), i && j) {
      let k = j * 33 + i;
      idx.push(k - 33 - 1, k - 1, k - 33, k - 33, k - 1, k);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(p, 3)), g.setAttribute("soilEdge251", new ce(fade, 1)), g.setIndex(idx), g.computeVertexNormals();
  let mat = new _s({ color: 16777215, transparent: !0, depthWrite: !1 });
  mat.customProgramCacheKey = () => "hunt-grade251", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float soilEdge251; varying float hf251; varying vec3 hp251;`).replace("#include <begin_vertex>", `#include <begin_vertex>
hf251=soilEdge251;hp251=position;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float hf251; varying vec3 hp251;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec2 h=hp251.xz;
      float path=(1.-smoothstep(.31,.76,abs(h.x+.82-.22*sin((h.y-1.18)*1.45))))*smoothstep(1.08,1.60,h.y);
      float wall=1.-smoothstep(.04,.54,length(max(abs(h-vec2(-.84,-.13))-vec2(1.39,1.28),0.)));
      float rack=1.-smoothstep(.02,.42,length(max(abs(h-vec2(1.43,-.05))-vec2(1.24,1.25),0.)));
      float n=sin(h.x*10.9+h.y*6.4)*cos(h.y*8.3-h.x*3.1);
      float grit=sin(h.x*61.+h.y*29.)*sin(h.y*50.-h.x*26.);
      float waves=sin(h.x*2.6+h.y*3.1)*sin(h.y*4.4-h.x*3.3);
      float green=smoothstep(.02,.72,.49+n*.12+waves*.26)*(1.-.78*path)*(1.-.76*max(wall,rack));
      vec3 loam=mix(vec3(.29,.208,.115),vec3(.49,.354,.211),path*.85);
      vec3 sward=mix(vec3(.168,.263,.08),vec3(.275,.375,.127),.5+.5*waves);
      diffuseColor.rgb=mix(loam,sward,green)*(.97+.087*n+.11*grit*(1.-smoothstep(.66,1.69,length(fwidth(h*60.)))))*(1.-.25*max(wall,rack));
      diffuseColor.a*=hf251*(.89+.067*n);
    `);
  };
  let m = new Ft(g, mat);
  return m.name = "Кордон · wet earth, grass and compacted approach", m.receiveShadow = !0, m.renderOrder = 1, m;
}
function campHuntMaterial251(part, rack) {
  let skin = (m) => (m = m.clone(), m.customProgramCacheKey = () => "hunt-timber251-" + Number(rack), m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 outP251; varying vec3 outN251;`).replace("#include <begin_vertex>", `#include <begin_vertex>
outP251=position;outN251=normal;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 outP251; varying vec3 outN251;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 p=outP251,n=abs(normalize(outN251));
      float hideFinish=${rack ? "smoothstep(1.34,1.362,p.z)" : "0."}*smoothstep(.49,.60,diffuseColor.r)*smoothstep(.16,.99,n.z)*(1.-smoothstep(1.24,1.32,p.y));
      float roof=${rack ? "smoothstep(1.71,1.77,p.y)*smoothstep(.49,.74,n.y)*smoothstep(.43,.55,diffuseColor.r)" : "smoothstep(1.67,1.76,p.y)*smoothstep(.34,.59,n.x)*smoothstep(.57,.73,n.y)*(1.-smoothstep(.21,.29,diffuseColor.r))"};
      float stone=(1.-smoothstep(.19,.30,p.y))*(1.-smoothstep(.038,.085,abs(diffuseColor.r-diffuseColor.g)));
      float wave=mix(p.y,p.z,smoothstep(.53,.85,n.x))*118.+sin(p.x*7.+p.z*12.)*.93;
      float grain=sin(wave)*(1.-smoothstep(.6,2.1,fwidth(wave)));
      float weather=sin(p.x*8.3+p.z*4.6)*cos(p.y*7.4+p.z*9.8);
      float strips=fract((p.z+1.59)*${rack ? "5.5" : "4.3"}+.21*floor(abs(p.x+.84)*5.8));
      float seam=(1.-smoothstep(.025,.070+fwidth(strips),min(strips,1.-strips)))*roof;
      diffuseColor.rgb*=1.+grain*.15*(1.-.90*hideFinish)+weather*.13*(1.-.75*hideFinish)-seam*.26;
      float ridge=${rack ? "0." : "smoothstep(2.80,2.84,p.y)*(1.-smoothstep(.104,.147,abs(p.x+.88)))*smoothstep(.33,.45,diffuseColor.r)"};
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.190,.105)*(1.+.22*grain+.14*weather),ridge*.97);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.263,.217)*(1.+.16*weather+.08*grain),stone*.63);
      diffuseColor.rgb=mix(diffuseColor.rgb,${rack ? "vec3(.235,.277,.218)" : "diffuseColor.rgb*vec3(1.33,1.38,1.32)"}*(1.+.15*weather-.25*seam),roof*.81);
      float damp=(1.-smoothstep(.045,.40,p.y))*(.39+.15*weather);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(.67,.70,.52),vec3(.58,.70,.48),stone),damp);
    `);
  }, m);
  part.material = Array.isArray(part.material) ? part.material.map(skin) : skin(part.material);
}
function campHuntCordon251(hut) {
  let lodge = hut.getObjectByName("s1_lodge"), rack = hut.getObjectByName("s2_rack");
  if (!lodge?.isMesh || !rack?.isMesh) return;
  let old = lodge.geometry, pa2 = old.attributes.position, ix2 = old.index, keep = [];
  if (ix2) {
    let step = (k) => pa2.getX(k) > -1.31 && pa2.getX(k) < -0.36 && pa2.getY(k) < 0.32 && pa2.getZ(k) > 1.211;
    for (let i = 0; i < ix2.count; i += 3) {
      let u = ix2.getX(i), v = ix2.getX(i + 1), w = ix2.getX(i + 2);
      step(u) && step(v) && step(w) && Math.max(pa2.getZ(u), pa2.getZ(v), pa2.getZ(w)) > 1.303 || keep.push(u, v, w);
    }
    lodge.geometry = old.clone(), lodge.geometry.setIndex(keep);
  }
  campHuntMaterial251(lodge, !1), campHuntMaterial251(rack, !0);
  let { b, tag, box, mesh, rand } = campTanneryBatch236("Cordon · coursed stone and hand-fitted timber"), stone = ["#877f6c", "#7a7869", "#9a8e76", "#726f62", "#8e8a77", "#776f60"], wood = ["#8d6946", "#795637", "#a4794d", "#694d34"], iron = "#51564e";
  function cobble(x, z, wx2, wz, lo2, hi2) {
    let a = [], up2 = [], ang = rand() * 0.37;
    for (let i = 0; i < 7; i++) {
      let t = ang + i * 6.2831853 / 7, u = Math.cos(t) * wx2 * (0.87 + rand() * 0.21), v = Math.sin(t) * wz * (0.87 + rand() * 0.21);
      a.push([x + u, lo2 + (rand() - 0.5) * 0.018, z + v]), up2.push([x + 0.79 * u, hi2 + (rand() - 0.5) * 0.021, z + 0.8 * v]);
    }
    let col = stone[rand() * stone.length | 0];
    tag(1);
    for (let i = 0; i < 7; i++) {
      let k = (i + 1) % 7;
      b.quad(a[i], a[k], up2[k], up2[i], col, 0.83 + 0.2 * rand()), b.face([x, hi2 + 0.014, z], up2[k], up2[i], col, 1.03);
    }
  }
  for (let [l, r, front, back, height] of [[-2.21, 0.53, 1.185, -1.5, 0.205]]) {
    for (let where of [front, back]) for (let i = 0; i < 10; i++) {
      let x = l + (r - l) * (i + 0.48) / 10, z = where + (where > 0 ? 0.021 : -0.022);
      where === front && x > -1.26 && x < -0.43 || cobble(x, z, 0.148, 0.101, Math.max(0.013, campHuntGrade251(x, z) - 0.044), height + 0.028 * rand());
    }
    for (let x of [l - 0.027, r + 0.027]) for (let i = 0; i < 9; i++) {
      let z = back + (front - back) * (i + 0.5) / 9;
      cobble(x, z, 0.106, 0.162, Math.max(0.01, campHuntGrade251(x, z) - 0.043), height + 0.026 * rand());
    }
  }
  for (let [i, x] of [-1.12, -0.83, -0.54].entries())
    cobble(x, 1.49, 0.158, 0.186, 0.028, 0.155 + 0.011 * i), cobble(x + 0.036, 1.72, 0.157, 0.132, 0.027, 0.082 + 9e-3 * i);
  let lip = [[-1.258, 1.211], [-0.441, 1.218], [-0.41, 1.334], [-0.477, 1.516], [-0.62, 1.548], [-1.187, 1.51], [-1.29, 1.423]];
  tag(1);
  for (let i = 0; i < lip.length; i++) {
    let [x, z] = lip[i], [u, v] = lip[(i + 1) % lip.length], y = 0.257 + 9e-3 * Math.sin(3 * i), end = 0.257 + 9e-3 * Math.sin(3 * (i + 1) % (lip.length * 3));
    b.face([-0.84, 0.266, 1.355], [u, end, v], [x, y, z], "#9e927b", 1.06), b.quad([x, 0.104, z], [u, 0.098, v], [u, end, v], [x, y, z], "#857962", 0.94);
  }
  box(-0.84, 0.303, 1.227, 0.886, 0.07, 0.112, wood[2], 0, 1);
  let lx2 = -1.51, lz = 1.312;
  box(lx2, 1.79, lz, 0.105, 0.048, 0.109, iron, 3), box(lx2, 1.69, lz, 0.07, 0.16, 0.073, "#ad824d", 3), box(lx2, 1.62, lz, 0.101, 0.034, 0.103, iron, 3);
  for (let x of [-0.045, 0.045]) for (let z of [-0.044, 0.044]) box(lx2 + x, 1.7, lz + z, 0.011, 0.154, 0.011, iron, 3);
  box(lx2, 1.837, 1.269, 0.028, 0.031, 0.127, iron, 3);
  for (let x of [0.402, 2.416]) for (let z of [-1.149, 1.186]) {
    let y = campHuntGrade251(x, z);
    for (let i = 0; i < 4; i++) {
      let a = i * 1.52 + rand() * 0.32;
      cobble(x + (0.155 + 0.08 * rand()) * Math.cos(a), z + (0.149 + 0.069 * rand()) * Math.sin(a), 0.071 + 0.044 * rand(), 0.09, y - 0.026, y + 0.021 + 0.034 * rand());
    }
  }
  for (let x of [0.4, 2.42]) for (let y of [0.27, 1.51]) {
    box(x, y, 1.393, 0.128, 0.076, 0.018, iron, 3);
    for (let sign of [-1, 1]) box(x + sign * 0.041, y, 1.405, 0.018, 0.019, 0.014, "#81766a", 3);
  }
  for (let i = 0; i < 26; i++) {
    let x = -2.75 + rand() * 5.75, z = i < 13 ? 1.58 + rand() * 0.39 : -1.81 + rand() * 0.36;
    if (z > 0 && Math.abs(x + 0.82) < 0.75) continue;
    let y = campHuntGrade251(x, z);
    i % 3 === 0 && cobble(x, z, 0.039 + 0.045 * rand(), 0.04 + 0.037 * rand(), y - 0.022, y + 0.02 + 0.02 * rand());
    for (let t = 0; t < 3; t++) {
      let a = rand() * 6.283, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face(
        [x - v * 0.017, y - 5e-3, z + u * 0.018],
        [x + v * 0.022, y - 5e-3, z - u * 0.02],
        [x + u * 0.083, y + 0.033 + 0.059 * rand(), z + v * 0.083],
        ["#687a44", "#8a8a53", "#647343"][t]
      );
    }
  }
  lodge.add(mesh(), campHuntSoil251());
}
function campUpholstery252(group) {
  let { b, tag, box, mesh, rand } = campTanneryBatch236("Upholsterer · shingled awning, oak bench and tools"), oak = ["#a37b52", "#bd9569", "#936a47", "#ae8153"], frame = "#77543a", end = "#af8358", dark = "#4d3629", iron = "#615a53", wave = "#88866e", rod = (a, d, r, c, f = 0.9, q = 0) => {
    tag(q, 1), campCookRod35(b, a, d, r, r * f, c, 7);
  }, rocks = ["#858176", "#8a8477", "#a39983", "#78796d", "#968b75"];
  function stone(x, z, rx2, rz, h) {
    let A = [], B3 = [], yaw = 0.36 * rand();
    for (let i = 0; i < 7; i++) {
      let a = yaw + i * 6.2831853 / 7, dx2 = Math.cos(a) * rx2 * (0.79 + 0.31 * rand()), dz = Math.sin(a) * rz * (0.83 + 0.28 * rand());
      A.push([x + dx2, 0.033, z + dz]), B3.push([x + dx2 * 0.84, h + 0.015 * (rand() - 0.5), z + dz * 0.84]);
    }
    tag(1);
    for (let i = 0; i < 7; i++) {
      let k = (i + 1) % 7, c = rocks[(i + 2 + Math.floor(rand() * 3)) % 5];
      b.quad(A[i], A[k], B3[k], B3[i], c, 0.85), b.face([x, h + 0.01, z], B3[k], B3[i], c, 1.05);
    }
  }
  for (let x of [-1.045, 1.045]) {
    for (let z of [-1, -0.05]) {
      let h = z < -0.5 ? 2.16 : 2.43;
      stone(x, z, 0.155, 0.135, 0.179), box(x, (h + 0.16) * 0.5, z, 0.127, h - 0.16, 0.137, frame, 0, 1), box(x, 0.227, z, 0.139, 0.043, 0.144, iron, 3);
    }
    rod([x, 1.74, -0.99], [x, 2.38, -0.16], 0.047, end), rod([x, 2.09, -1.13], [x, 2.5, 0.34], 0.059, frame), rod([x, 1.92, -0.06], [x * 0.65, 2.413, -0.06], 0.043, end);
  }
  box(0, 2.405, -0.047, 2.32, 0.113, 0.132, frame), box(0, 2.129, -1.004, 2.27, 0.104, 0.121, frame);
  for (let i = 0; i < 5; i++) {
    let y = 0.38 + i * 0.228;
    box(0, y, -0.985, 1.93, 0.2, 0.066, oak[(i + 2) % oak.length]);
    for (let x of [-0.897, 0.897]) box(x, y, -0.945, 0.018, 0.018, 0.012, iron, 3);
  }
  box(0, 1.409, -0.89, 1.89, 0.084, 0.257, oak[0]);
  for (let x of [-0.72, 0.72]) rod([x, 1.17, -0.948], [x, 1.39, -0.781], 0.037, dark);
  for (let i = 0; i < 8; i++) {
    let x = -1.071 + i * 0.306;
    rod([x, 2.139, -1.24], [x, 2.563, 0.44], 0.038, frame);
  }
  let sh2 = ["#786b54", "#82735a", "#6a624f", "#85785e", "#746b57", "#918569"], yAt = (z) => 2.548 + z * 0.271;
  for (let row = 0; row < 5; row++) {
    let z02 = -1.23 + row * 0.316;
    for (let i = 0; i < 8; i++) {
      let x02 = -1.267 + i * 0.313 + 0.034 * (row % 2) + (rand() - 0.5) * 0.045, x12 = Math.min(1.252, x02 + 0.303 + (rand() - 0.5) * 0.033), z12 = z02 + 0.339 + (rand() - 0.5) * 0.029, y = 0.012 * row + 0.012 * rand(), c = sh2[(i + 2 * row + Math.floor(rand() * 4)) % 6];
      tag(0, 0), b.quad([x02, yAt(z02) + y, z02], [x02 + 0.025, yAt(z12) + y, z12], [x12, yAt(z12) + y, z12], [x12 - 0.018, yAt(z02) + y, z02], c, 1.02), b.quad([x02 + 0.025, yAt(z12) + y - 0.042, z12], [x12, yAt(z12) + y - 0.042, z12], [x12, yAt(z12) + y, z12], [x02 + 0.025, yAt(z12) + y, z12], c, 0.74);
    }
  }
  box(0, 2.615, 0.421, 2.54, 0.073, 0.089, frame), box(0, 2.597, 0.467, 2.55, 0.032, 0.019, end);
  for (let x of [-0.53, 0.53]) {
    for (let z of [-0.255, 0.255])
      stone(x, z, 0.094, 0.084, 0.092), box(x, 0.388, z, 0.096, 0.686, 0.108, frame, 0, 1);
    box(x, 0.2, 0, 0.082, 0.084, 0.61, dark), box(x, 0.638, 0, 0.088, 0.088, 0.635, end);
  }
  box(0, 0.204, 0.223, 1.16, 0.075, 0.078, frame);
  for (let i = 0; i < 4; i++) {
    let z = -0.263 + i * 0.175;
    box(0, 0.732, z, 1.435, 0.092, 0.166, oak[i]);
    for (let x of [-0.537, 0.537]) box(x, 0.783, z, 0.023, 0.013, 0.022, dark, 0, 1);
  }
  box(0, 0.647, 0.299, 1.409, 0.115, 0.046, frame), box(-0.49, 0.735, 0.374, 0.141, 0.122, 0.058, iron, 3), rod([-0.58, 0.691, 0.416], [-0.405, 0.691, 0.416], 0.012, iron, 1, 3), rod([-0.225, 0.789, 0.119], [7e-3, 0.792, 0.128], 9e-3, "#b3a797", 0.49, 3);
  for (let [x, c] of [[-0.59, "#a8754b"], [-0.33, "#855a40"], [0.6, "#6f5749"]])
    rod([x - 0.1, 1.51, -0.847], [x + 0.11, 1.51, -0.847], 0.066, c), rod([x + 0.11, 1.51, -0.847], [x + 0.119, 1.51, -0.847], 0.038, "#c39663");
  let sz = 0.047;
  box(0.53, 2.265, sz, 0.54, 0.238, 0.041, "#6c4a37"), box(0.53, 2.265, sz + 0.025, 0.493, 0.194, 0.022, "#947450");
  for (let [x, y, w, h] of [[0.45, 2.286, 0.024, 0.107], [0.524, 2.242, 0.161, 0.027], [0.584, 2.212, 0.024, 0.069], [0.461, 2.212, 0.024, 0.069], [0.491, 2.325, 0.103, 0.025]])
    box(x, y, sz + 0.043, w, h, 0.014, "#e1c79f", 0, 1);
  let sw = "#76503b";
  tag(0, 1), b.quad([-0.764, 1.338, -0.815], [-0.418, 1.338, -0.815], [-0.437, 1.02, -0.811], [-0.728, 1.052, -0.805], sw);
  for (let i = 0; i < 9; i++) {
    let x = -0.717 + i * 0.03;
    box(x, 1.087 - i * 2e-3, -0.803, 0.013, 9e-3, 6e-3, "#cba77b");
  }
  for (let i = 0; i < 13; i++) {
    let x = (i % 2 ? 1 : -1) * (0.97 + rand() * 0.28), z = -1.19 + rand() * 1.34;
    i % 3 === 0 && stone(x, z, 0.034 + 0.043 * rand(), 0.04, 0.064 + 0.035 * rand());
    for (let j = 0; j < 3; j++) {
      let a = rand() * 6.283, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face([x - v * 0.018, 0.045, z + u * 0.018], [x + v * 0.019, 0.045, z - u * 0.02], [x + u * 0.066, 0.097 + rand() * 0.043, z + v * 0.068], ["#78864c", "#8d9154", "#6c7849"][j]);
    }
  }
  let structure = mesh();
  structure.scale.x = 0.84, structure.position.x = 0.18, group.add(structure), group.add(campUpholsteryGround252());
}
function campUpholsteryGround252() {
  let v = [], idx = [], fade = [];
  for (let j = 0; j < 21; j++) for (let i = 0; i < 23; i++) {
    let x = -1.62 + i * 3.24 / 22, z = -1.59 + j * 2.88 / 20, a = Math.max(0, Math.min(1, (1 - Math.pow(Math.abs(x) / 1.62, 4) - Math.pow(Math.abs(z + 0.15) / 1.44, 4)) * 1.65)), shoulder = (Math.exp(-Math.pow((x - 1.11) / 0.34, 2)) + Math.exp(-Math.pow((x + 1.11) / 0.34, 2))) * Math.exp(-Math.pow((z + 0.55) / 0.76, 2));
    if (v.push(x, 0.033 + 0.038 * shoulder, z), fade.push(a), i && j) {
      let k = j * 23 + i;
      idx.push(k - 23 - 1, k - 1, k - 23, k - 23, k - 1, k);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(v, 3)), g.setAttribute("fade252", new ce(fade, 1)), g.setIndex(idx), g.computeVertexNormals();
  let m = new _s({ transparent: !0, depthWrite: !1, color: 16777215 });
  m.customProgramCacheKey = () => "upholstery-apron252", m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float fade252; varying vec3 upP252; varying float upA252;`).replace("#include <begin_vertex>", `#include <begin_vertex>
upP252=position;upA252=fade252;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 upP252; varying float upA252;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec2 p=upP252.xz;
      float inner=(1.-smoothstep(.66,1.35,abs(p.x)))*(1.-smoothstep(.18,1.10,p.y));
      float mottle=sin(p.x*7.+p.y*6.)*cos(p.y*8.-p.x*4.);
      float fine=sin(p.x*54.+p.y*45.)*cos(p.y*51.-p.x*22.);
      vec3 dirt=mix(vec3(.29,.215,.123),vec3(.417,.319,.201),smoothstep(-.8,.85,p.y));
      vec3 moss=vec3(.231,.304,.106);
      diffuseColor.rgb=mix(dirt,moss,(1.-inner)*(.43+.18*mottle))*(1.+.12*mottle+.12*fine*(1.-smoothstep(.68,1.65,length(fwidth(p*54.)))));
      diffuseColor.a*=upA252*(.83+.085*mottle);
    `);
  };
  let soil = new Ft(g, m);
  return soil.name = "Upholsterer · dry yard fading into grass", soil.receiveShadow = !0, soil.renderOrder = 1, soil;
}
var SettlementView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.root = null, this.ready = !1, this.loading = !1, this.openWest = !1, this.clock = 0, this.inspectAt = 0, this.retryAt = 0, this.nextGesture = 0, this.routes = {}, this.lastOutpost = !1, this.update(0);
  }
  put(parent, node, x, z, yaw = 0, height = 0) {
    return node.position.set(x, height, z), node.rotation.y = yaw, parent.add(node), node;
  }
  begin() {
    this.root = new EstateSceneGroup(), this.root.name = "river-settlement", this.west = new rt(), this.root.add(this.west), this.stage.scene.add(this.root), this.trailSurface(), this.fitStation(this.root, SettlementLogic.spots.home), this.fitStation(this.root, SettlementLogic.spots.shop), this.fitStation(this.west, SettlementLogic.spots.cordon), this.fitStation(this.west, SettlementLogic.spots.clearing);
    for (let [x, z, r] of [[-40.74, -26.39, 1.01], [-38.95, -26.4, 1.16], [-37.35, -26.65, 0.71], [-40.55, -25.04, 0.79], [-39.04, -25.03, 0.76], [-37.56, -25.04, 0.68]]) this.game.world.addObstacle({ x, z, r });
    this.workTable = new rt(), this.put(this.root, this.workTable, -35.08, -26.72, -0.45), campUpholstery252(this.workTable);
    let leatherRoll = new Ft(Nq.leather(), new Ue({ vertexColors: !0, roughness: 0.88 }));
    this.put(this.workTable, leatherRoll, 0.3, 0.025, 0.16, 0.855);
    let stakes = new rt();
    for (let x of [-53.2, -48.7]) for (let z of [-34.6, -31.5])
      this.put(stakes, Ke(0.09, 0.12, 0.62, "#855e3c", 8), x, z, 0, 0.31);
    this.west.add(stakes), Kr(stakes, { ns: "settlement-pegs", minGroup: 2 }), this.outpostPegs = stakes, this.yardLife = new CampVillageLife(this);
    let staticForest = new rt(), woods = [
      [-58.7, -21.5],
      [-55.2, -21.6],
      [-51.7, -22.2],
      [-60, -26.5],
      [-60, -34],
      [-58.8, -38.4],
      [-55.7, -40.3],
      [-50, -40.7],
      [-47.1, -39.9]
    ];
    staticForest.add(campNeedleStand202(woods.map(([x, z], i) => ({ x, z, s: 0.72 + i % 4 * 0.12, rot: i * 1.7, hue: 0 })), "settlement-pines", "pine"));
    let fieldProp = (key, width, x, z, yaw = 0) => this.put(staticForest, Yi("q:" + key, width, {}, null), x, z, yaw);
    fieldProp("N_LogMoss", 2.1, -56.7, -34.4, 0.72), fieldProp("N_RockMoss2", 1.6, -57.6, -32.4, 1.2), fieldProp("N_StumpMoss", 0.8, -48.3, -37.85, 0.9), this.root.add(staticForest), Kr(staticForest, { ns: "settlement-edge", minGroup: 2 }), this.trap = this.put(this.west, Yi("q:P_CrateTrap", 1.17, {}, null), -55.47, -36.3, 0.21);
    let hideGeo = Nq.hide(), hideMat = new Ue({ vertexColors: !0, roughness: 0.88 });
    this.hidePile = [];
    for (let k = 0; k < 4; k++) {
      let skin = new Ft(hideGeo, hideMat);
      skin.scale.set(1.55, 1.32, 1.38), skin.castShadow = !0, this.put(this.west, skin, -54.6 + k % 2 * 0.1, -36.93, k * 0.41, 0.13 + k * 0.095), this.hidePile.push(skin);
    }
  }
  fitStation(parent, point) {
    let strips = new rt();
    for (let i = 0; i < 4; i++) {
      let mat = i % 2 ? "#af8960" : "#8d6743";
      this.put(strips, se(1.38, 0.08, 0.24, mat, 0.018), 0, (i - 1.5) * 0.262, 0, 0.078);
    }
    this.put(parent, strips, point.x, point.z), Kr(strips, { ns: "settlement-landing", minGroup: 2 });
  }
  trailSurface() {
    let mat = new _s({ color: 16777215 });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.corridorMap200 = { value: campCordonMap200() }, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 settlementWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
settlementWorld=(modelMatrix * vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
          varying vec2 settlementWorld;
          ${llCorridorGround200}
          float sHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float sNoise(vec2 p){
            vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
            return mix(mix(sHash(i),sHash(i+vec2(1,0)),f.x),mix(sHash(i+vec2(0,1)),sHash(i+vec2(1)),f.x),f.y);
          }
          float sTrail(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}`).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
          vec2 p=settlementWorld;
          float n=sNoise(p*.39),fd=sNoise(p*2.1);
          float tr=sTrail(p,vec2(-29.,-21.),vec2(-40.,-22.8));
          tr=min(tr,sTrail(p,vec2(-40.,-22.8),vec2(-44.65,-22.8)));
          tr=min(tr,sTrail(p,vec2(-44.65,-22.8),vec2(-45.,-30.)));
          tr=min(tr,sTrail(p,vec2(-45.,-30.),vec2(-54.7,-29.95)));
          tr=min(tr,sTrail(p,vec2(-54.7,-29.95),vec2(-54.65,-36.)));
          tr=min(tr,sTrail(p,vec2(-36.,-29.),vec2(-36.5,-26.)));
          float clearing=max(abs(p.x+52.7)-7.9,abs(p.y+31.5)-9.1);
          float width=.79+fd*.19;
          if(p.y < -40.65+n*.37 || clearing>n-.25 && tr>width || p.x>-47.6 && tr>width)discard;
          vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+fd*.32);
          vec3 dirt=mix(vec3(.52,.32,.15),vec3(.67,.48,.25),n*.57+fd*.43);
          vec3 ground=mix(dirt,grass,smoothstep(.46,width,tr));
          ground=llCordonGround200(p,ground,0.,fd,mix(.90,.33,1.-smoothstep(.40,.83,tr)));
          vec4 diffuseColor=vec4(ground,1.);
        `);
    }, mat.customProgramCacheKey = () => "river-settlement-ground-v1";
    let bed = new Ft(new Zi(34, 23).rotateX(-Math.PI / 2), mat);
    bed.receiveShadow = !0, bed.position.set(-45.1, 0.029, -30.8), this.root.add(bed);
  }
  extendHuntingGround() {
    this.openWest = !0;
    let world = this.game.world;
    estateArea(world, "river_cordon"), this.clearSitePines();
  }
  clearSitePines() {
    this.villageCleared || (this.villageCleared = !0, this.stage.scene.traverse((node) => {
      if (!node.isInstancedMesh || node.name !== "river-pines") return;
      let matrix = new vt();
      for (let i = 0; i < node.count; i++) {
        node.getMatrixAt(i, matrix);
        let x = matrix.elements[12], z = matrix.elements[14];
        x < -46.7 && x > -52 && z < -25 && z > -34.5 && (matrix.elements[13] = -18, node.setMatrixAt(i, matrix));
      }
      node.instanceMatrix.needsUpdate = !0, node.computeBoundingSphere();
    }));
  }
  async load() {
    this.loading = !0;
    try {
      let crewLook = a1[this.game.heroKind] || a1.forester, [house, hut, bench, chair, table, worker] = await Promise.all(
        ["q:Bunkhouse", "q:HuntOutpost", "q:BirchBench", "q:PaddedChair", "q:OakTable", crewLook.key].map((k) => Xe(k))
      ), place = (asset, group, x, z, yaw = 0) => {
        let obj = asset.scene.clone(!0);
        return obj.traverse((n) => {
          n.isMesh && (n.castShadow = !0, n.receiveShadow = !0);
        }), this.put(group, obj, x, z, yaw);
      }, phaseNodes = (model) => {
        let nodes = [];
        return model.traverse((n) => {
          let m = /^s([12])_/.exec(n.name);
          m && nodes.push({ node: n, phase: Number(m[1]) });
        }), nodes;
      };
      this.house = place(house, this.root, -39, -25.95), campRiverBunk248(this.house), this.hut = place(hut, this.west, -50.98, -33.44), campHuntCordon251(this.hut), this.housePhases = phaseNodes(this.house), this.hutPhases = phaseNodes(this.hut), this.benches = [place(bench, this.root, -41.48, -22.09, 0), place(bench, this.root, -41.48, -20.47, Math.PI)], this.homeTable = place(table, this.root, -41.48, -21.28), this.chairDelivered = place(chair, this.west, -52.88, -31.51, -0.45), this.chairReady = place(chair, this.root, -35.48, -25.37, 0.27), this.carried = place(chair, this.root, 0, 0), this.carried.scale.setScalar(0.82);
      let makeWorker = (palette) => {
        let actor = new _n(worker, { ...crewLook.palette, ...palette }, crewLook.height, !1, { hide: crewLook.hide });
        return actor.root.add(ui(0.34, 0.26)), this.root.add(actor.root), actor;
      };
      this.villageMakeHand = makeWorker, this.resident = makeWorker({ Shirt: "#817547", Hat: "#815535" }), this.ranger = makeWorker({ Shirt: "#476047", Hat: "#846839" }), this.stage.scene.add(this.ranger.root), this.huntCart = this.put(this.stage.scene, estateOpenCart(Yi("q:P_MerchantCart", 1.82, {}, null)), 0, 0), this.huntCart.visible = !1, Kr(this.huntCart, { ns: "settlement-cart", minGroup: 2 }), this.workingHide = new Ft(Nq.hide(), new Ue({ vertexColors: !0, roughness: 0.85 })), this.workingLeather = new Ft(Nq.leather(), new Ue({ vertexColors: !0, roughness: 0.85 })), this.workingHide.position.set(0, 0.35, -0.32), this.workingLeather.position.set(0, 0.35, -0.32), this.huntCart.add(this.workingHide, this.workingLeather), this.ready = !0, this.update(0);
    } catch (error) {
      this.retryAt = this.clock + 10, console.warn("Settlement models", error);
    } finally {
      this.loading = !1;
    }
  }
  actor(actor, x, z, yaw, clip, dt) {
    let p = this.game.world.hero;
    actor.root.visible = Math.abs(x - p.x) < 15 && Math.abs(z - p.z) < 16, actor.root.position.set(x, 0, z), actor.body.rotation.y = yaw, actor.root.visible && ((clip !== "Idle" || actor.cur !== "PickUp") && actor.play(clip), actor.mixer.update(Math.min(dt, 0.12)));
  }
  cargoRoute(trip) {
    let nav = this.game.workers.nav, cached = this.routes[trip];
    if (cached && cached.grid === nav.builtFor) return cached;
    let hide = trip === "hide", pad = this.game.pads.get(hide ? "tan_hide" : "tan_out").spot, gate = [-45, -30], loading = [pad.x, pad.z], shop = SettlementLogic.spots.shop, from = hide ? gate : loading, to2 = hide ? loading : [shop.x, shop.z], path = nav.builtFor ? nav.path(...from, ...to2) : [], entry = hide ? [[-54.2, -35.86], [-54.72, -30.1], gate] : [loading];
    if (!path.length) {
      let road = [[-44.6, -22.1], [-30, -20.75], [-30, -10], [-20, -0.1], [-12, 0]];
      path.push(...hide ? road : road.reverse());
    }
    let points = [...entry, ...path, to2], segments = [], length = 0;
    for (let i = 1; i < points.length; i++) {
      let [x, z] = points[i - 1], dx2 = points[i][0] - x, dz = points[i][1] - z, span = Math.hypot(dx2, dz);
      span < 0.03 || (segments.push({ x, z, dx: dx2, dz, start: length, end: length + span, yaw: Math.atan2(dx2, dz) }), length += span);
    }
    return this.routes[trip] = { segments, length, grid: nav.builtFor };
  }
  crew(info, dt) {
    let t = this.clock;
    if (this.huntCart.visible = !1, !info.houseBuilt) {
      this.resident.root.visible = !1, this.ranger.root.visible = !1;
      return;
    }
    if (this.yardLife.arrive(info, dt)) return;
    if (info.craftingChair)
      this.actor(this.resident, -35.66, -26.4, 1.8, "Idle", dt), this.resident.root.visible && t > this.nextGesture && (this.resident.once("PickUp", "Idle"), this.nextGesture = t + 2.3);
    else {
      let sway = Math.sin(t / 7) * 0.12;
      this.actor(this.resident, -40.87, -21.31, -Math.PI / 2 + sway, "Idle", dt);
    }
    if (info.cordonBuilt && (info.assignment === "hunting" || info.crewWorking)) {
      let trip = info.crewTrip;
      if (trip === "hide" || trip === "leather") {
        let route = this.cargoRoute(trip), at = Math.min(0.999999, Math.max(0, info.tripPhase || 0)) * route.length, seg = route.segments.find((part) => part.end >= at);
        if (seg) {
          let k = (at - seg.start) / (seg.end - seg.start), x = seg.x + seg.dx * k, z = seg.z + seg.dz * k;
          this.actor(this.ranger, x, z, seg.yaw, "Walk", dt), this.huntCart.visible = this.ranger.root.visible, estateTowCart(this.huntCart, x, z, seg.yaw, 1.06, dt);
        }
      } else this.actor(this.ranger, -54.5, -35.35, -2.7, "Idle", dt);
      this.workingHide.visible = trip === "hide", this.workingLeather.visible = trip === "leather";
    } else {
      this.workingHide.visible = !1, this.workingLeather.visible = !1;
      let river = RiverLogic.info(this.game), v = river.cartActive ? Math.sin(Math.PI * Math.min(1, river.crewProgress || 0)) : 0, moving = river.cartActive && v > 0.02;
      this.actor(
        this.ranger,
        -37.6 + v * 6,
        -21.1 + v * 0.05,
        river.crewProgress > 0.5 ? -Math.PI / 2 : Math.PI / 2,
        moving ? "Walk" : "Idle",
        dt
      );
    }
  }
  update(dt) {
    if (this.clock += dt, !this.root) {
      if (this.clock < this.inspectAt || (this.inspectAt = this.clock + 0.25, !SettlementLogic.info(this.game).unlocked)) return;
      this.begin();
    }
    let info = SettlementLogic.info(this.game);
    if (info.houseBuilt && this.clearSitePines(), info.cordonBuilt && !this.openWest && this.extendHuntingGround(), info.cordonBuilt && !this.lastOutpost) {
      for (let x of [-52.3, -50.65, -49.15]) this.game.world.addObstacle({ x, z: -33.5, r: 1.23 });
      this.lastOutpost = !0;
    }
    let hero = this.game.world.hero, close = Math.abs(hero.x + 43) < 23 && Math.abs(hero.z + 29) < 22;
    if (this.root.visible = close || info.carryingChair, this.yardLife.step(info, dt, close), !this.root.visible) {
      this.ready && this.crew(info, dt);
      return;
    }
    if (this.west.visible = this.openWest, !this.ready) {
      !this.loading && this.clock >= this.retryAt && this.load();
      return;
    }
    let housePhase = info.houseBuilt ? 2 : 1;
    for (let part of this.housePhases) part.node.visible = part.phase <= housePhase;
    this.hut.visible = info.cordonBuilt;
    for (let part of this.hutPhases) part.node.visible = part.phase <= (info.cordonBuilt ? 2 : 1);
    this.outpostPegs.visible = !info.cordonBuilt;
    for (let k = 0; k < 2; k++) this.benches[k].visible = info.benches > k;
    this.homeTable.visible = info.homeTables > 0;
    let wood38 = campDepotState38(this.game);
    campTintChair38(this.chairReady, wood38.last), campTintChair38(this.carried, wood38.last), campTintChair38(this.chairDelivered, wood38.mounted), this.chairReady.visible = !!info.readyChair, this.chairDelivered.visible = info.chairsDelivered > 0, estateFreightModels(this, "chair", this.carried), this.carried.visible = !!info.carryingChair, info.carryingChair && (this.carried.position.set(hero.x, 1.08, hero.z), this.carried.rotation.y = hero.rot + Math.PI), this.trap.visible = !!info.cordonBuilt, this.hidePile.forEach((n, i) => {
      n.visible = info.cordonBuilt && i < info.hidesAtClearing;
    }), this.crew(info, dt);
  }
};
function ferryPose(d, trip) {
  let returning = d.side === "maple", s = returning ? -1 : 1, t = d.travel ? Math.max(0, Math.min(1, d.elapsed / trip)) : 0, a = Math.PI * riverEase(t), sn2 = Math.sin(a), cs2 = Math.cos(a);
  return { x: -32 + 3.65 * s * sn2, z: -44.73 + 3.28 * s * cs2, yaw: Math.atan2(s * 3.65 * cs2, -s * 3.28 * sn2) };
}
function ferryDrawSeries(root, batch, ends, name) {
  let mesh = batch.mesh(name);
  return root.add(mesh), mesh.geometry.setDrawRange(0, 0), mesh.userData.ends = ends, mesh;
}
function ferryShowPaid(mesh, n) {
  let stops = mesh.userData.ends, count = stops[Math.min(n, stops.length - 1)] || 0;
  mesh.visible = !!count, count !== mesh.geometry.drawRange.count && mesh.geometry.setDrawRange(0, count);
}
function campPierPaid253(view) {
  let slats = campTanneryBatch236("paid-jetty-deck"), de = slats.b, ends = [0], boards = ["#ae8459", "#b58b60", "#9a7653", "#c19669", "#a58058", "#b18863"], marks = (batch, ends2) => {
    let m = batch.mesh();
    return m.geometry.setDrawRange(0, 0), m.userData.ends = ends2, view.dockRoot.add(m), m;
  };
  for (let i = 0; i < 12; i++) {
    let z = 0.83 + (1.5 - i) * 0.2075, a = -1.258 + 0.014 * Math.sin(i * 2.401), u = 1.257 + 0.014 * Math.cos(i * 1.71), w = 0.098, y = 0.24 + Math.sin(i * 3.91) * 38e-4, c = boards[i % boards.length];
    slats.tag(0, 1), de.quad([a + 0.035, y, z - w], [a, y, z + w], [u - 0.02, y, z + w], [u, y, z - w], c, 1.03), de.quad([a, 0.126, z + w], [u - 0.02, 0.126, z + w], [u - 0.02, y, z + w], [a, y, z + w], c, 0.82), de.quad([u - 0.02, 0.126, z + w], [u, 0.126, z - w], [u, y, z - w], [u - 0.02, y, z + w], c, 0.86), de.quad([a + 0.035, 0.126, z - w], [a, 0.126, z + w], [a, y, z + w], [a + 0.035, y, z - w], c, 0.79), de.quad([u, 0.126, z - w], [a + 0.035, 0.126, z - w], [a + 0.035, y, z - w], [u, y, z - w], c, 0.78);
    for (let x of [-0.853, 0.853])
      slats.box(x, 0.085, z, 0.145, 0.156, 0.207, "#70513a", 0, 0), slats.box(x, y + 3e-3, z + 0.023, 0.027, 7e-3, 0.026, "#574f43", 3), i % 3 !== 0 && slats.box(x, y + 3e-3, z - 0.027, 0.022, 6e-3, 0.023, "#6a6557", 3);
    ends.push(de.ps.length / 3);
  }
  let iron = campTanneryBatch236("paid-jetty-fittings"), pairs = [0];
  for (let z of [1.17, -1.18]) for (let x of [-1.21, 1.21]) {
    iron.box(x, 0.434, z, 0.267, 0.052, 0.262, "#515955", 3), iron.box(x, 0.602, z, 0.23, 0.044, 0.228, "#5c6561", 3);
    let xi2 = x * 0.966, zi2 = z + (z < 0 ? -0.115 : 0.116);
    iron.tag(3);
    for (let i = 0; i < 9; i++) {
      let a = i * 6.2831853 / 9, b = (i + 1) * 6.2831853 / 9;
      campCookRod35(iron.b, [xi2 + 0.073 * Math.cos(a), 0.532 + 0.065 * Math.sin(a), zi2], [xi2 + 0.073 * Math.cos(b), 0.532 + 0.065 * Math.sin(b), zi2], 0.013, 0.013, "#717570", 5);
    }
    pairs.push(iron.b.ps.length / 3);
  }
  return { deck: marks(slats, ends), joints: marks(iron, pairs) };
}
function campPierFooting253() {
  let { b, tag, box, mesh, rand } = campTanneryBatch236("Timber piles · wet feet and diagonal braces"), stone = ["#807a69", "#8e8573", "#9b917c", "#797a70"];
  for (let z of [1.18, -1.18]) for (let x of [-1.21, 1.21]) {
    let wet = z < 0;
    tag(0, 1), campCookRod35(b, [x, wet ? -0.56 : -0.095, z], [x, 0.654, z], 0.148, 0.118, wet ? "#725845" : "#886549", 9), wet && (tag(0, 1), campCookRod35(b, [x, -0.4, z], [x, 0.11, z], 0.151, 0.138, "#5b5949", 9)), tag(0, 2);
    for (let i = 0; i < 9; i++) {
      let a = i * 6.2831853 / 9, k = (i + 1) * 6.2831853 / 9, outer = (t) => [x + 0.105 * Math.cos(t), 0.656, z + 0.105 * Math.sin(t)], prev = (t) => [x + 0.066 * Math.cos(t), 0.657, z + 0.066 * Math.sin(t)];
      b.quad(prev(a), prev(k), outer(k), outer(a), "#ba966e", 0.94);
    }
    if (!wet)
      for (let k = 0; k < 5; k++) {
        let a = rand() * 6.283, xx2 = x + Math.cos(a) * (0.15 + rand() * 0.12), zz = z + 0.15 + Math.sin(a) * (0.13 + rand() * 0.12), loft = 0.05 + 0.03 * rand();
        tag(1);
        let pts = [];
        for (let j = 0; j < 6; j++) {
          let t = a + j * 1.0472;
          pts.push([xx2 + 0.105 * Math.cos(t), 0.05, zz + 0.074 * Math.sin(t)]);
        }
        for (let j = 0; j < 6; j++) {
          let p = pts[j], q = pts[(j + 1) % 6];
          b.face(p, q, [xx2, 0.075 + loft, zz], stone[k % 4], 1.01);
        }
      }
  }
  for (let x of [-1.17, 1.17]) {
    tag(0, 1), campCookRod35(b, [x, 0.114, 1.12], [x, -0.24, -1.14], 0.067, 0.065, "#6c533f", 7);
    for (let z of [-1.18, 1.18]) box(x, 0.103, z, 0.148, 0.068, 0.135, "#55564d", 3);
  }
  box(0, 0.107, -1.233, 2.48, 0.113, 0.154, "#765b44", 0, 1);
  for (let x of [-0.92, 0.92]) box(x, 0.168, -1.314, 0.122, 0.076, 0.03, "#585c55", 3);
  return mesh();
}
function campPierApproach253() {
  let { b, tag, box, mesh, rand } = campTanneryBatch236("Shore approach · stone shoulders and tapered oak threshold"), grade = (z) => 0.043 + 0.184 * Math.max(0, Math.min(1, (2.3 - z) / 1.12)), edge = [];
  for (let i = 0; i <= 6; i++) {
    let z = 1.15 + i * 0.203, blend = i / 6, half = 1.23 + blend * 0.22;
    edge.push({ z, half, h: grade(z), n: 0.04 * Math.sin(i * 2.4) });
  }
  for (let i = 0; i < 6; i++) {
    let a = edge[i], c = edge[i + 1], z02 = a.z + 6e-3, z12 = c.z - 6e-3, w = 0.84 + 0.071 * (i / 6);
    tag(0, 1), b.quad(
      [-w, grade(z02) + 0.012, z02],
      [-w + 0.02, grade(z12) + 0.012, z12],
      [w - 0.016, grade(z12) + 0.012, z12],
      [w, grade(z02) + 0.012, z02],
      ["#b18b61", "#9e7955", "#b68e61"][i % 3],
      1.02
    ), b.quad(
      [-w + 0.02, grade(z12) - 0.024, z12],
      [w - 0.016, grade(z12) - 0.024, z12],
      [w - 0.016, grade(z12) + 0.012, z12],
      [-w + 0.02, grade(z12) + 0.012, z12],
      "#725b46",
      0.9
    );
    for (let x of [-w + 0.12, w - 0.12]) box(x, grade(z02 + 0.055) + 0.012, z02 + 0.055, 0.023, 6e-3, 0.023, "#5c574d", 3);
  }
  for (let i = 0; i < 22; i++) {
    let x = (i % 2 ? 1 : -1) * (1.01 + rand() * 0.45), z = 1.43 + rand() * 1.16, y = 0.045;
    for (let k = 0; k < 3; k++) {
      let a = rand() * 6.283, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face(
        [x - 0.014 * v, y, z + 0.018 * u],
        [x + 0.017 * v, y, z - 0.017 * u],
        [x + 0.063 * u, y + 0.04 + rand() * 0.055, z + 0.064 * v],
        ["#7b8b52", "#8a8d57", "#657844"][k]
      );
    }
  }
  tag(0, 0), b.quad(
    [-0.832, grade(1.15) - 8e-3, 1.15],
    [-0.897, grade(2.36) - 8e-3, 2.36],
    [0.897, grade(2.36) - 8e-3, 2.36],
    [0.832, grade(1.15) - 8e-3, 1.15],
    "#7b624a",
    0.92
  );
  let obj = new rt();
  return obj.add(mesh(), campPierVerge253(grade)), obj;
}
function campPierVerge253(grade) {
  let pos = [], fade = [], idx = [];
  for (let j = 0; j < 13; j++) for (let i = 0; i < 17; i++) {
    let x = -1.63 + 3.26 * i / 16, z = 1.2 + j * 1.54 / 12, f = Math.min(1, Math.max(0, (1.63 - Math.abs(x)) / 0.47)) * Math.min(1, Math.min(z - 1.2, 2.74 - z) / 0.23), t = Math.min(1, Math.max(0, (1.5 - Math.abs(x)) / 0.58));
    if (pos.push(x, 0.046 + (grade(z) - 0.046) * t * 0.83, z), fade.push(f), i && j) {
      let k = j * 17 + i;
      idx.push(k - 17 - 1, k - 1, k - 17, k - 17, k - 1, k);
    }
  }
  let g = new ke();
  g.setAttribute("position", new ce(pos, 3)), g.setAttribute("pierEdge253", new ce(fade, 1)), g.setIndex(idx), g.computeVertexNormals();
  let mat = new _s({ color: 16777215, transparent: !0, depthWrite: !1 });
  mat.customProgramCacheKey = () => "pier-verge253", mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float pierEdge253; varying float pe253; varying vec2 pv253;`).replace("#include <begin_vertex>", `#include <begin_vertex>
pe253=pierEdge253;pv253=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float pe253; varying vec2 pv253;`).replace("#include <color_fragment>", `#include <color_fragment>
      float soilNoise=sin(pv253.x*13.8+pv253.y*8.2)*cos(pv253.y*11.0-pv253.x*6.4);
      float grit=sin(pv253.x*54.+pv253.y*66.)*cos(pv253.y*63.-pv253.x*40.);
      float turf=smoothstep(.85,1.49,abs(pv253.x)+soilNoise*.13);
      diffuseColor.rgb=mix(vec3(.394,.307,.199),vec3(.282,.358,.122),turf)*(1.+.078*soilNoise+.112*grit*(1.-smoothstep(.60,1.65,length(fwidth(pv253*59.)))));
      diffuseColor.a*=pe253*(.9+.10*soilNoise);
    `);
  };
  let mesh = new Ft(g, mat);
  return mesh.name = "Pier · gravel breaking into grass", mesh.receiveShadow = !0, mesh.renderOrder = 1, mesh;
}
function ferryShipwright(view) {
  let { deck: planks, joints } = campPierPaid253(view), hull = new CampTimberBatch(), strakes = [0], iron = new CampTimberBatch(), bands = [0];
  for (let i = 0; i < 12; i++) {
    let side = i % 2 ? 1 : -1, row = Math.floor(i / 2), y = 0.18 + row * 0.08, radius = (z) => (0.5 + 0.077 * row) * (1 - 0.77 * Math.pow(Math.abs(z) / 2.05, 2.6));
    for (let k = 0; k < 8; k++) {
      let z02 = -2.05 + k * 0.5125, z12 = z02 + 0.5125, x02 = side * radius(z02), x12 = side * radius(z12), rise = (z) => 0.13 * Math.pow(Math.abs(z) / 2.05, 2), p02 = [x02, y + rise(z02), z02], p12 = [x12, y + rise(z12), z12], p22 = [x12 + side * 0.045, y + 0.074 + rise(z12), z12], p3 = [x02 + side * 0.045, y + 0.074 + rise(z02), z02], color = ["#896144", "#aa8058", "#be905d", "#936a47"][row % 4];
      hull.quad(p02, p12, p22, p3, color), hull.quad(p3, p22, [p22[0] - side * 0.055, p22[1], z12], [p3[0] - side * 0.055, p3[1], z02], color, 1.17);
    }
    strakes.push(hull.ps.length / 3);
  }
  for (let i = 0; i < 6; i++) {
    let z = -1.51 + i * 0.605;
    hull.box(0, 0.38, z, 1.28 - 0.22 * Math.abs(z), 0.08, 0.255, i % 2 ? "#b0855d" : "#c6986e"), strakes.push(hull.ps.length / 3);
  }
  for (let n = 0; n < 6; n++) {
    let z = -1.43 + n * 0.57, width = 0.77 * (1 - 0.5 * Math.pow(Math.abs(z) / 1.52, 2));
    for (let side of [-1, 1])
      iron.box(width * side, 0.58, z, 0.052, 0.24, 0.115, "#596260", side * -0.35), iron.box((width - 0.028) * side, 0.58, z, 0.079, 0.046, 0.04, "#898b76");
    bands.push(iron.ps.length / 3);
  }
  return { deck: planks, joints, hull: ferryDrawSeries(view.cradle, hull, strakes, "shipwright-strakes"), bands: ferryDrawSeries(view.cradle, iron, bands, "shipwright-ironwork") };
}
function ferryOar() {
  let root = new rt(), b = new CampTimberBatch();
  b.box(0.18, 0, 0, 1.68, 0.068, 0.068, "#ab8256"), b.box(-0.58, 0, 0, 0.21, 0.078, 0.081, "#72583f");
  let cross = [[0.96, -0.042], [1.34, -0.135], [1.98, -0.128], [2.06, 0], [1.98, 0.128], [1.34, 0.135], [0.96, 0.042]], edge = (v, y) => [v[0], y, v[1]];
  for (let k = 0; k < cross.length; k++) {
    let a = cross[k], c = cross[(k + 1) % cross.length];
    b.face([1.46, 0.033, 0], edge(c, 4e-3), edge(a, 4e-3), k % 3 ? "#ba905e" : "#d4a16b"), b.quad(edge(a, 4e-3), edge(c, 4e-3), edge(c, -0.026), edge(a, -0.026), "#845d41");
  }
  return root.add(b.mesh("ash-sweep-blade-and-shaft")), root.position.set(0.76, 0.8, -1.53), root;
}
function ferryLashed(onCart) {
  let root = new rt(), b = new CampTimberBatch(), form = onCart ? [[-0.305, 0.39], [-0.305, 0.64], [-0.186, 0.786], [0.186, 0.786], [0.305, 0.64], [0.305, 0.39]] : [[-0.304, 0.507], [-0.295, 0.621], [-0.174, 0.697], [0.174, 0.697], [0.295, 0.621], [0.304, 0.507]];
  for (let z of onCart ? [-0.55, -0.02] : [-1.17, 1.03]) {
    for (let k = 1; k < form.length; k++) {
      let [x02, y02] = form[k - 1], [x12, y12] = form[k];
      b.quad([x02, y02, z - 0.037], [x12, y12, z - 0.037], [x12, y12, z + 0.037], [x02, y02, z + 0.037], "#6b5140"), b.quad([x02, y02 + 1e-3, z + 0.018], [x12, y12 + 1e-3, z + 0.018], [x12, y12 + 1e-3, z + 0.027], [x02, y02 + 1e-3, z + 0.027], "#ccb384");
    }
    b.box(0.1, onCart ? 0.798 : 0.709, z, 0.08, 0.027, 0.081, "#997441");
  }
  return root.add(b.mesh("cargo-cinch-and-buckles")), root.visible = !1, root;
}
function ferryLineGeometry(count, color) {
  let geo = new ke(), points = new Float32Array(count * 3);
  geo.setAttribute("position", new re(points, 3)), geo.setDrawRange(0, 0);
  let mesh = new Ft(geo, new we({ color, side: oi }));
  return mesh.frustumCulled = !1, mesh;
}
var CampFerryRig = class {
  constructor(view) {
    this.v = view, this.media = matchMedia("(prefers-reduced-motion: reduce)"), this.hull = ferryShipwright(view), this.oar = ferryOar(), view.vessel.add(this.oar), this.straps = ferryLashed(!1), view.vessel.add(this.straps), this.wagonStraps = ferryLashed(!0), view.cart.add(this.wagonStraps), this.moor = ferryLineGeometry(192, "#ab9165"), this.moor.name = "mooring-warp", view.root.add(this.moor), this.trail = ferryLineGeometry(384, 16777215), this.trail.name = "displaced-water-wake", view.root.add(this.trail), this.trail.material.vertexColors = !0, this.trail.material.transparent = !0, this.trail.material.depthWrite = !1, this.trail.renderOrder = 2, this.trail.geometry.setAttribute("color", new re(new Float32Array(384 * 4), 4)), this.history = [], this.a = new T(), this.b = new T(), this.clock = 0, this.sample = 0;
  }
  addHand(source, look) {
    this.hand = new _n(source, { ...look.palette, Shirt: "#688b85", Hat: "#a66e46", Vest: "#5f6557" }, look.height, !1, { hide: look.hide }), this.hand.root.name = "ferry-boatman", this.hand.root.position.set(0.11, 0.33, -1.89), this.hand.body.rotation.y = 0.68, this.v.vessel.add(this.hand.root), this.grips = riverArmPair(this.hand);
  }
  lines(d, pose) {
    let node = this.moor;
    if (node.visible = !d.travel && d.stage === 2, !node.visible) return;
    let geo = node.geometry, out = geo.attributes.position.array, side = d.side === "maple" ? -1 : 1, bob = this.v.bob, k = this.moorKey204;
    if (k && k.x === pose.x && k.z === pose.z && k.bob === bob && k.side === side) return;
    this.moorKey204 = { x: pose.x, z: pose.z, bob, side };
    let offset = 0, vertex = (x, y, z) => {
      out[offset++] = x, out[offset++] = y, out[offset++] = z;
    };
    for (let end of [-1, 1]) {
      let x02 = pose.x + side * end * 1.57, y02 = 0.6 + this.v.bob, z02 = pose.z + side * 0.64, x12 = -32 + side * end * (side === 1 ? 1.21 : 0.92), y12 = 0.56, z12 = side === 1 ? -40.41 : -49.04;
      for (let j = 0; j < 8; j++) {
        let a = j / 8, b = (j + 1) / 8, ax2 = x02 + (x12 - x02) * a, az = z02 + (z12 - z02) * a, ay = y02 + (y12 - y02) * a - 0.08 * Math.sin(Math.PI * a), bx2 = x02 + (x12 - x02) * b, bz = z02 + (z12 - z02) * b, by = y02 + (y12 - y02) * b - 0.08 * Math.sin(Math.PI * b), r = 0.015;
        vertex(ax2 - r, ay, az), vertex(bx2 - r, by, bz), vertex(bx2 + r, by, bz), vertex(ax2 - r, ay, az), vertex(bx2 + r, by, bz), vertex(ax2 + r, ay, az), vertex(ax2, ay - r, az), vertex(bx2, by - r, bz), vertex(bx2, by + r, bz), vertex(ax2, ay - r, az), vertex(bx2, by + r, bz), vertex(ax2, ay + r, az);
      }
    }
    geo.attributes.position.needsUpdate = !0, geo.setDrawRange(0, offset / 3);
  }
  wake(d, pose, dt) {
    let samples = this.history, node = this.trail, gt2 = this.clock;
    if (this.media.matches || d.stage !== 2) {
      node.visible = !1, samples.length = 0;
      return;
    }
    let t = d.elapsed / HarborLogic.tripTime, flow = d.travel ? Math.sin(Math.PI * t) : 0;
    if (this.sample += dt, flow > 0.06 && this.sample > 0.054) {
      let sn2 = Math.sin(pose.yaw), cs2 = Math.cos(pose.yaw);
      samples.push({ x: pose.x - sn2 * 0.68, z: pose.z - cs2 * 0.68, rx: cs2, rz: -sn2, t: gt2, flow }), this.sample = 0;
    }
    for (; samples.length && (gt2 - samples[0].t > 1.55 || samples.length > 32); ) samples.shift();
    if (node.visible = samples.length > 1, !node.visible) return;
    let geo = node.geometry, pts = geo.attributes.position, cols = geo.attributes.color, i = 0, vertex = (s, side, inner) => {
      let age = gt2 - s.t, u = Math.min(1, age / 1.55), offset = side * (0.76 + age * 0.48 + inner * (0.095 + 0.045 * age));
      pts.setXYZ(i, s.x + s.rx * offset, 0.075, s.z + s.rz * offset), cols.setXYZW(i, 0.76, 0.9, 0.79, s.flow * (1 - u) * (inner ? 0.3 : 0.68) * (0.82 + 0.18 * Math.cos(s.t * 12))), i++;
    };
    for (let j = 1; j < samples.length; j++) for (let side of [-1, 1]) {
      let p = samples[j - 1], q = samples[j];
      vertex(p, side, 0), vertex(q, side, 0), vertex(q, side, 1), vertex(p, side, 0), vertex(q, side, 1), vertex(p, side, 1);
    }
    pts.needsUpdate = !0, cols.needsUpdate = !0, geo.setDrawRange(0, i);
  }
  step(d, dt, pose) {
    let v = this.v, reduce = this.media.matches;
    if (this.clock += dt, ferryShowPaid(this.hull.deck, d.stage ? 12 : d.beams), ferryShowPaid(this.hull.joints, d.stage ? 4 : d.brackets), ferryShowPaid(this.hull.hull, d.stage === 1 ? d.beams : 0), ferryShowPaid(this.hull.bands, d.stage === 1 ? d.brackets : 0), this.straps.visible = d.cargo === 4 && !!d.lashed && (d.side === "maple" || d.travel), this.wagonStraps.visible = d.cargo === 4 && !!d.lashed, this.lines(d, pose), this.wake(d, pose, dt), d.stage !== 2 || !v.vessel.visible) return;
    let flow = d.travel && !reduce ? Math.sin(Math.PI * d.elapsed / HarborLogic.tripTime) : 0, phase = this.clock * 4.6;
    this.oar.rotation.set(0, -0.98 + flow * (0.98 + 0.5 * Math.sin(phase)), -0.15 - flow * (0.17 + 0.24 * Math.cos(phase)));
    let hand = this.hand;
    hand && (hand.play("Idle"), reduce || hand.mixer.update(Math.min(dt, 0.1)), hand.root.rotation.x = 0.042 * flow * Math.sin(phase), hand.root.rotation.z = -0.038 * flow * Math.cos(phase), this.grips && (this.oar.localToWorld(this.a.set(-0.57, 0, 0.012)), this.oar.localToWorld(this.b.set(-0.23, 0, -0.015)), riverGrip(this.grips, this.grips.left, this.a.x, this.a.y, this.a.z), riverGrip(this.grips, this.grips.right, this.b.x, this.b.y, this.b.z)));
  }
};
function campMapleCabinet(view) {
  let root = new rt(), feet = new CampTimberBatch(), frame = new CampTimberBatch(), shelves = new CampTimberBatch();
  for (let x of [-0.45, 0.45]) for (let z of [-0.16, 0.16]) feet.box(x, 0.09, z, 0.14, 0.18, 0.13, "#93704c");
  feet.box(0, 0.175, 0, 1.23, 0.105, 0.55, "#af7950"), feet.box(0, 0.217, 0, 1.17, 0.037, 0.51, "#d1a069");
  let grain = ["#bd8f59", "#d1a468", "#ce9b5f", "#bd8a51"];
  for (let i = 0; i < 7; i++) frame.box(-0.48 + i * 0.16, 0.76, -0.201, 0.156, 1.11, 0.075, grain[i % 4]);
  for (let x of [-0.568, 0.568]) {
    frame.box(x, 0.755, -6e-3, 0.082, 1.09, 0.48, "#c0915c");
    for (let z of [-0.16, 0.185]) frame.box(x, 0.768, z, 0.088, 1.1, 0.064, "#a97649");
  }
  for (let y of [0.54, 0.88]) shelves.box(0, y, -5e-3, 1.085, 0.044, 0.39, "#d7ab74");
  shelves.box(0, 1.319, 0, 1.22, 0.095, 0.56, "#d4a36a"), shelves.box(0, 1.262, 8e-3, 1.175, 0.052, 0.52, "#9e744e");
  let shell = frame.mesh("maple-cabinet-carcass"), inside = shelves.mesh("maple-cabinet-shelves");
  root.add(feet.mesh("maple-cabinet-plinth"), shell, inside);
  let doors = [-1, 1].map((side) => {
    let plank = new CampTimberBatch(), toward = -side, center = toward * 0.263;
    plank.box(center, 0.74, 0, 0.527, 0.96, 0.046, "#cea16a");
    for (let y of [0.535, 0.939])
      plank.box(center, y, 0.03, 0.375, 0.315, 0.024, "#ad794d"), plank.box(center, y, 0.044, 0.324, 0.266, 0.02, "#c69760");
    for (let y of [0.294, 0.737, 1.18]) plank.box(center, y, 0.051, 0.508, 0.057, 0.038, "#d5ab75");
    for (let u of [0.035, 0.491]) plank.box(toward * u, 0.738, 0.046, 0.05, 0.937, 0.035, "#ca9a63");
    for (let y of [0.45, 1.04]) plank.box(toward * 0.025, y, 0.073, 0.057, 0.093, 0.025, "#71604a");
    plank.box(toward * 0.453, 0.755, 0.079, 0.052, 0.086, 0.042, "#70593f"), plank.box(toward * 0.453, 0.759, 0.112, 0.042, 0.053, 0.039, "#dfb36a");
    let node = plank.mesh("hinged-maple-door");
    return node.position.set(side * 0.535, 0, 0.247), root.add(node), node;
  });
  view.put(view.root, root, -38.55, 0, -23.1, -0.18), root.visible = !1, view.cabinetModel = root, view.mapleCabinet = { shell, inside, doors };
}
function campFitCabinet(view, d) {
  let cabinet = view.mapleCabinet, root = view.cabinetModel;
  if (root.visible = d.work > 0 || d.shipments > 0, !root.visible) return;
  let done = d.work <= 0, p = done ? 1 : Math.max(0, Math.min(1, 1 - d.work / 8)), reduced = view.ferryRig.media.matches;
  if (view.lastCabinetFit === p && view.lastCabinetMotion === reduced) return;
  view.lastCabinetFit = p, view.lastCabinetMotion = reduced;
  let t = (from, width) => Math.min(1, Math.max(0, (p - from) / width));
  cabinet.shell.visible = p >= 0.1, cabinet.inside.visible = p >= 0.35, cabinet.shell.position.y = reduced ? 0 : 0.16 * (1 - riverEase(t(0.1, 0.16))), cabinet.inside.position.y = reduced ? 0 : 0.19 * (1 - riverEase(t(0.35, 0.16)));
  for (let i = 0; i < 2; i++) {
    let door = cabinet.doors[i], start = 0.55 + i * 0.15;
    door.visible = p >= start, door.rotation.y = reduced ? 0 : (i ? 1 : -1) * 1.16 * (1 - riverEase(t(start, 0.27)));
  }
}
function campMapleLanding254() {
  let root = new rt(), { b, tag, box, mesh, rand } = campTanneryBatch236("Maple landing · planks, piles and grove marker"), boards = ["#a17750", "#b38b62", "#9b754e", "#bd9468", "#ad8058", "#a98160"];
  for (let i = 0; i < 10; i++) {
    let z = -0.914 + i * 0.2, v = 0.098, l = -0.982 + 0.019 * Math.sin(i * 1.82), r = 0.972 + 0.019 * Math.cos(i * 1.71), y = 0.24 + 7e-3 * Math.sin(i * 3.91), c3 = boards[i % boards.length];
    tag(0, 1), b.quad([l + 0.014, y, z - v], [l, y, z + v], [r - 0.012, y, z + v], [r, y, z - v], c3, 1.05), b.quad([l, 0.126, z + v], [r - 0.012, 0.126, z + v], [r - 0.012, y, z + v], [l, y, z + v], c3, 0.85), b.quad([r - 0.012, 0.126, z + v], [r, 0.126, z - v], [r, y, z - v], [r - 0.012, y, z + v], c3, 0.83), b.quad([l + 0.014, 0.126, z - v], [l, 0.126, z + v], [l, y, z + v], [l + 0.014, y, z - v], c3, 0.81), b.quad([r, 0.126, z - v], [l + 0.014, 0.126, z - v], [l + 0.014, y, z - v], [r, y, z - v], c3, 0.81);
    for (let x of [-0.637, 0.637])
      box(x, y + 2e-3, z + 0.028, 0.024, 7e-3, 0.024, "#595145", 3), i % 3 !== 1 && box(x, y + 2e-3, z - 0.031, 0.021, 6e-3, 0.02, "#6a6052", 3);
  }
  for (let x of [-0.64, 0.64]) box(x, 0.095, 0, 0.137, 0.157, 2.079, "#755943", 0, 0);
  for (let x of [-0.92, 0.92]) {
    for (let z of [-0.9, 0.9]) {
      let wet = z > 0;
      tag(0, 1), campCookRod35(b, [x, wet ? -0.52 : -0.1, z], [x, 0.642, z], 0.141, 0.112, wet ? "#7b6250" : "#89684b", 9), wet && (tag(0, 1), campCookRod35(b, [x, -0.4, z], [x, 0.135, z], 0.146, 0.131, "#5d594b", 9)), box(x, 0.45, z, 0.242, 0.062, 0.243, "#575d56", 3), box(x, 0.584, z, 0.225, 0.047, 0.227, "#696b5d", 3), tag(0, 2);
      for (let i = 0; i < 9; i++) {
        let a = i * 6.2831853 / 9, k = (i + 1) * 6.2831853 / 9, ring = (q, t) => [x + q * Math.cos(t), 0.648, z + q * Math.sin(t)];
        b.quad(ring(0.107, a), ring(0.107, k), ring(0.075, k), ring(0.075, a), "#b89468", 1.04);
      }
      if (wet) {
        tag(3);
        for (let i = 0; i < 9; i++) {
          let a = i * 6.2831853 / 9, k = (i + 1) * 6.2831853 / 9, eye = (t) => [x + 0.059 * Math.cos(t), 0.547 + 0.052 * Math.sin(t), z + 0.113];
          campCookRod35(b, eye(a), eye(k), 0.012, 0.012, "#86857a", 5);
        }
      }
    }
    tag(0, 1), campCookRod35(b, [x, 0.09, -0.88], [x, -0.23, 0.87], 0.059, 0.063, "#725942", 7);
  }
  box(0, 0.11, 1.018, 1.932, 0.111, 0.135, "#715842", 0, 1);
  for (let x of [-0.68, 0.68]) box(x, 0.133, 1.086, 0.11, 0.08, 0.026, "#575d57", 3);
  let sx2 = 1.31, sz = -1.97, signStart = b.ps.length;
  box(sx2, 0.475, sz, 0.114, 0.894, 0.111, "#7c5b40", 0, 1), box(sx2, 0.079, sz, 0.224, 0.106, 0.192, "#8e826b", 1), box(sx2, 1.03, sz, 0.497, 0.32, 0.073, "#72523c", 0, 1), box(sx2, 1.031, sz, 0.45, 0.284, 0.083, "#a46b43", 0, 1);
  let outline = [
    [0, 0.114],
    [0.032, 0.059],
    [0.079, 0.077],
    [0.066, 0.022],
    [0.127, 0.038],
    [0.105, -0.01],
    [0.073, -0.026],
    [0.082, -0.064],
    [0.019, -0.053],
    [6e-3, -0.107],
    [-8e-3, -0.107],
    [-0.017, -0.053],
    [-0.078, -0.061],
    [-0.073, -0.027],
    [-0.108, -0.013],
    [-0.126, 0.036],
    [-0.069, 0.023],
    [-0.078, 0.081],
    [-0.034, 0.061]
  ];
  for (let face of [-1, 1]) {
    tag(0, 1);
    let z = sz + face * 0.045;
    for (let i = 0; i < outline.length; i++) {
      let [u, v] = outline[i], [x, y] = outline[(i + 1) % outline.length];
      b.face([sx2, 1.033, z], [sx2 + u, 1.033 + v, z], [sx2 + x, 1.033 + y, z], i < 9 ? "#f0c687" : "#e6b778", 1.03);
    }
  }
  let c = Math.cos(-0.87), s = Math.sin(-0.87);
  for (let i = signStart; i < b.ps.length; i += 3) {
    let x = b.ps[i] - sx2, z = b.ps[i + 2] - sz;
    b.ps[i] = sx2 + c * x + s * z, b.ps[i + 2] = sz - s * x + c * z;
  }
  let leaves = ["#b9824b", "#c99556", "#a76b43", "#d4a36a"];
  for (let i = 0; i < 19; i++) {
    let x = (i % 2 ? 1 : -1) * (0.82 + 0.61 * rand()), z = -1.03 - 1.42 * rand(), s3 = 0.032 + 0.034 * rand(), a = rand() * 6.283, u = Math.cos(a) * s3, v = Math.sin(a) * s3, y = 0.052 + 0.01 * rand();
    tag(), b.quad([x + u, y, z + v], [x - v * 0.64, y + 3e-3, z + u * 0.64], [x - u, y, z - v], [x + v * 0.63, y + 1e-3, z - u * 0.63], leaves[i % 4]);
  }
  root.add(mesh());
  let incline = campPierApproach253();
  return incline.rotation.y = Math.PI, incline.scale.set(0.811, 1, 1.045), incline.position.set(0, 0, 0.184), root.add(incline), root;
}
var CAMP_MAPLE_SHAPES255 = [
  ["#96512b", "#b86b2e", "#ce8233", "#dc983f", "#e3ad52", "#ebbb66"],
  ["#994e2f", "#ad592e", "#c46636", "#d07a42", "#df9250", "#e8a45c"],
  ["#a47134", "#b48738", "#cb9d43", "#dab04f", "#dfb85f", "#ebc778"],
  ["#9a5830", "#b67433", "#ca8a3d", "#d5a047", "#e3b257", "#e8bb67"],
  ["#884a35", "#aa5e36", "#bc6b39", "#c68148", "#d88e50", "#e1a564"],
  ["#98552c", "#b77736", "#cb8b3a", "#d69e43", "#e4ae54", "#e7ba68"]
];
function campMapleTree255(id2) {
  let g = new rt(), batch = campTanneryBatch236("Maple · open crown and forked trunk"), { b, tag, mesh } = batch, rnd = campBirchRand204(6681 + id2 * 2513), palette = CAMP_MAPLE_SHAPES255[id2], softCores = [], wood = ["#68513c", "#795c42", "#8a6a4b", "#74543e", "#916c4c"], tube = (points, sides) => {
    let rings = [];
    for (let i = 0; i < points.length; i++) {
      let [x, y, z, rad] = points[i], P2 = points[Math.max(0, i - 1)], Q = points[Math.min(points.length - 1, i + 1)], d = new T(Q[0] - P2[0], Q[1] - P2[1], Q[2] - P2[2]).normalize(), u = new T().crossVectors(d, Math.abs(d.y) > 0.92 ? new T(0, 0, 1) : new T(0, 1, 0)).normalize(), v = new T().crossVectors(d, u), p = new T(x, y, z);
      rings.push(Array.from({ length: sides }, (_, k) => {
        let a = 6.283185307 * k / sides, kink = 1 + 0.1 * Math.sin(3 * a + i * 0.89);
        return p.clone().addScaledVector(u, Math.cos(a) * rad * kink).addScaledVector(v, Math.sin(a) * rad * kink).toArray();
      }));
    }
    for (let i = 1; i < rings.length; i++) for (let k = 0; k < sides; k++) {
      let n = (k + 1) % sides;
      tag(0, 2), b.quad(rings[i - 1][k], rings[i][k], rings[i][n], rings[i - 1][n], wood[k % 5], 0.9 + 0.035 * (i % 3));
    }
  }, major = 0.86 + rnd() * 0.23;
  tube([
    [0, 0.01, 0, 0.239 * major],
    [0.029, 0.28, 9e-3, 0.182 * major],
    [-0.016, 1.19, 0.095, 0.142 * major],
    [0.083, 2.18, 0.065, 0.114 * major],
    [0.19, 3.04, 0.01, 0.082 * major],
    [0.125, 3.91, 0.083, 0.045],
    [0.25, 4.67, 0.11, 0.015]
  ], 9);
  let leafOutline = [[0, -0.84], [0.16, -0.35], [0.47, -0.5], [0.4, -0.19], [0.81, -0.33], [0.65, 0.06], [0.35, 0.17], [0.48, 0.46], [0.13, 0.37], [0, 0.78], [-0.13, 0.37], [-0.48, 0.46], [-0.35, 0.17], [-0.65, 0.06], [-0.81, -0.33], [-0.4, -0.19], [-0.47, -0.5], [-0.16, -0.35]];
  function blade(x, y, z, s, az, tilt, k) {
    let u = Math.cos(az), v = Math.sin(az), P2 = [x, y + s * 0.12, z], pt2 = ([a, c]) => [x + (u * a - v * c) * s, y + (c * tilt - Math.abs(a) * 0.14) * s, z + (v * a + u * c) * s];
    tag(2);
    for (let j = 0; j < leafOutline.length; j += 1) b.face(P2, pt2(leafOutline[(j + 1) % leafOutline.length]), pt2(leafOutline[j]), palette[k], j < 8 ? 0.96 : 1.04);
  }
  function tassel(x, y, z, r, ry, q) {
    let layers = [], ang = rnd() * 6.283;
    for (let row = 0; row < 3; row++) {
      let v = [-0.49, -0.02, 0.52][row], w = [0.66, 1, 0.69][row];
      layers.push(Array.from({ length: 8 }, (_, k) => {
        let a = ang + k * 6.283 / 8 + 0.19 * row, rad = r * w * (0.79 + 0.31 * rnd());
        return [x + rad * Math.cos(a), y + ry * (v + (rnd() - 0.5) * 0.24), z + rad * 0.84 * Math.sin(a)];
      }));
    }
    let firstCore = b.ps.length / 3;
    for (let k = 0; k < 8; k++) {
      let n = (k + 1) % 8, lum = palette[q];
      tag(2), b.face([x, y - ry * 0.68, z], layers[0][n], layers[0][k], palette[Math.max(0, q - 1)], 0.91), b.quad(layers[0][k], layers[0][n], layers[1][n], layers[1][k], lum, 0.94), b.quad(layers[1][k], layers[1][n], layers[2][n], layers[2][k], lum, 1.02), b.face(layers[2][k], layers[2][n], [x + 0.11 * r, y + ry * 0.8, z - 0.12 * r], palette[Math.min(5, q + 1)], 1.03);
    }
    softCores.push([firstCore, b.ps.length / 3, x, y, z, r, ry]);
    for (let k = 0; k < 12; k++) {
      let [lx2, ly, lz] = layers[k % 3][k % 8], f = 0.97 + 0.36 * rnd();
      blade(x + (lx2 - x) * f, ly + (rnd() - 0.5) * 0.31, z + (lz - z) * f, 0.108 + 0.14 * rnd(), ang + k * 2.39, (rnd() - 0.5) * 1.8, Math.min(5, q + k % 3));
    }
  }
  for (let i = 0; i < 5; i++) {
    let a = i * 2.39996 + id2 * 0.43, u = Math.cos(a), v = Math.sin(a), high = i % 2 === 0, h = (high ? 2.36 : 2.79) + rnd() * 0.45, len = (high ? 1.13 : 0.93) + rnd() * 0.42;
    tube([[0.038, h, 0, 0.104], [u * 0.43, h + 0.29, v * 0.43, 0.07], [u * 0.81, h + 0.79, v * 0.81, 0.04], [u * len, h + 1.23, v * len, 0.014]], 6);
    for (let s of [-1, 1]) {
      let X = u * len - v * s * 0.4, Z = v * len + u * s * 0.4, Y = h + 1.11 + (s > 0 ? 0.3 : 0);
      tube([[u * 0.69, h + 0.64, v * 0.69, 0.041], [u * len * 0.86 - v * s * 0.26, Y - 0.28, v * len * 0.86 + u * s * 0.26, 0.023], [X, Y, Z, 9e-3]], 5), tassel(X, Y + 0.21, Z, 0.55 + 0.26 * rnd(), 0.49 + 0.3 * rnd(), 1 + (i + s + 3) % 3);
    }
  }
  tassel(0.19, 4.73, 0.11, 0.86, 0.72, 3), tassel(-0.48, 4.5, -0.22, 0.69, 0.66, 3), tassel(0.41, 4.46, 0.57, 0.73, 0.62, 3);
  let m = mesh(), norm = m.geometry.attributes.normal, P = m.geometry.attributes.position;
  for (let [a, b3, x, y, z, rx2, ry] of softCores) for (let k = a; k < b3; k++) {
    let X = (P.getX(k) - x) / rx2, Y = (P.getY(k) - y) / ry, Z = (P.getZ(k) - z) / (rx2 * 0.84), len = Math.hypot(X, Y, Z) || 1, u = norm.getX(k), v = norm.getY(k), w = norm.getZ(k), sign = X * u + Y * v + Z * w < 0 ? -1 : 1, ax2 = 0.29 * u + 0.71 * sign * X / len, ay = 0.29 * v + 0.71 * sign * Y / len, az = 0.29 * w + 0.71 * sign * Z / len, R = Math.hypot(ax2, ay, az) || 1;
    norm.setXYZ(k, ax2 / R, ay / R, az / R);
  }
  return norm.needsUpdate = !0, m.material.customProgramCacheKey = () => "camp-local-maple-leaf-grain255", m.material.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute vec4 depotFinish223; varying vec3 crownP255; varying float crownK255;`).replace("#include <begin_vertex>", `#include <begin_vertex>
crownP255=position;crownK255=depotFinish223.x;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 crownP255; varying float crownK255;`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 p=crownP255;
      float fl=step(1.0,crownK255);
      float ang=atan(p.x+.052,p.z+.078);
      float w=ang*18.+p.y*2.+1.1*sin(p.y*6.7+p.x*4.);
      float bark=sin(w)*.085+sin(w*2.7+.3*sin(p.y*18.))*.075*(1.-smoothstep(.85,2.1,fwidth(w*2.7)));
      float v=sin(p.x*62.+p.z*37.)*cos(p.y*45.+p.z*70.);
      float leaf=(sin(p.x*13.+p.y*15.)*sin(p.z*18.+p.y*28.))*.14+v*.106*(1.-smoothstep(.54,1.68,length(fwidth(p*65.))));
      diffuseColor.rgb*=1.+mix(bark-(1.-smoothstep(.02,.52,p.y))*.18,leaf,fl);
    `);
  }, g.add(m), g;
}
function campMapleFloor255(view, points) {
  let { b, tag, mesh } = campTanneryBatch236("Maple grove · surface roots and leaf litter"), rnd = campBirchRand204(19735), leaves = ["#966334", "#b57539", "#c38440", "#aa6e41", "#cba35d", "#8e5c40"], rootCols = ["#695340", "#7b5f43", "#8a6948", "#7d6041"], veg = ["#73894b", "#a49859", "#657e46", "#8a9550"];
  function marker(x, z, s, a, c) {
    let u = Math.cos(a), v = Math.sin(a), y = 0.053 + 4e-3 * rnd(), q = [[0, -1.1], [0.22, -0.31], [0.67, -0.51], [0.54, -0.05], [0.91, 0.14], [0.43, 0.3], [0.38, 0.66], [0, 0.49], [-0.36, 0.68], [-0.46, 0.3], [-0.91, 0.15], [-0.53, -0.07], [-0.67, -0.49], [-0.21, -0.31]], pt2 = ([a3, k]) => [x + (u * a3 - v * k) * s, y + Math.abs(a3) * 0.014 * s, z + (v * a3 + u * k) * s];
    tag();
    for (let j = 0; j < q.length; j++) b.face([x, y + 0.018 * s, z], pt2(q[(j + 1) % q.length]), pt2(q[j]), c, 1);
  }
  function fern(x, z, y, a, s, col) {
    let u = Math.cos(a), v = Math.sin(a);
    for (let n = 0; n < 3; n++) for (let d of [-1, 1]) {
      let f = 0.24 + n * 0.235, L = s * (0.22 - 0.045 * n), rise = y + s * (f - 0.26 * f * f), X = x + u * s * f, Z = z + v * s * f;
      tag(), b.face(
        [X - u * 0.024, rise - 0.017, Z - v * 0.024],
        [X + u * 0.026, rise + 0.016, Z + v * 0.026],
        [X + u * 0.058 + d * v * L, rise + 0.057, Z + v * 0.058 - d * u * L],
        col
      );
    }
  }
  for (let [i, p] of points.entries()) {
    for (let k = 0; k < 5; k++) {
      let a = k * 1.257 + i * 0.71 + rnd() * 0.31, L = 0.39 + 0.56 * rnd(), w = 0.09 + 0.052 * rnd(), h = 0.18 + 0.154 * rnd(), u = Math.cos(a), v = Math.sin(a), rings = [];
      for (let j = 0; j <= 5; j++) {
        let t = j / 5, ix2 = p.x + u * (0.12 + L * t) - v * 0.063 * Math.sin(t * 5.2 + k), iz = p.z + v * (0.12 + L * t) + u * 0.063 * Math.sin(t * 5.2 + k), d = w * (0.12 + 0.88 * (1 - t) ** 1.15), rise = 0.038 + h * (1 - t) ** 1.7;
        rings.push([-1, -0.6, 0, 0.6, 1].map((r, f) => [ix2 - v * d * r, [0.035, rise * 0.71, rise, rise * 0.71, 0.035][f], iz + u * d * r]));
      }
      for (let j = 0; j < 5; j++) for (let r = 0; r < 4; r++)
        tag(), b.quad(rings[j][r], rings[j][r + 1], rings[j + 1][r + 1], rings[j + 1][r], rootCols[r], 0.91 + 0.1 * (r % 2));
    }
    for (let k = 0; k < 36; k++) {
      let a = k * 2.39996 + i * 0.95, r = 0.25 + 1.64 * Math.sqrt(rnd()), x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
      marker(x, z, 0.036 + 0.072 * rnd(), a + k * 0.7, leaves[(i + k) % leaves.length]);
    }
    for (let k = 0; k < 8; k++) {
      let a = k * 2.39996 + i * 0.88, r = 0.6 + 1.23 * rnd(), x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
      if (!(Math.abs(x + 32.35) < 0.87 && z > -53.7))
        if (k % 3 === 0)
          for (let j = 0; j < 4; j++) fern(x, z, 0.043, a + j * 1.47, 0.16 + 0.15 * rnd(), veg[(i + j) % 4]);
        else for (let j = 0; j < 3; j++) {
          let q = a + 1.43 * j, u = Math.cos(q), v = Math.sin(q);
          tag(), b.face(
            [x - v * 0.018, 0.047, z + u * 0.015],
            [x + v * 0.022, 0.047, z - u * 0.022],
            [x + u * 0.097, 0.112 + 0.069 * rnd(), z + v * 0.089],
            veg[(k + j) % 4]
          );
        }
    }
  }
  let m = mesh();
  m.castShadow = !1, view.root.add(m);
}
var HarborView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.ready = !1, this.clock = 0, this.retryAt = 0, this.loading = !1, this.canopies = [], this.frames = [], this.logs = [], this.update(0);
  }
  put(group, obj, x, y, z, yaw = 0) {
    return obj.position.set(x, y, z), obj.rotation.y = yaw, group.add(obj), obj;
  }
  pole(group, a, b, r, color) {
    let p = new T(...a), q = new T(...b), v = q.sub(p), length = v.length(), pole = Ke(r, r * 1.06, length, color, 8);
    return pole.position.copy(p).addScaledVector(v, 0.5), pole.quaternion.setFromUnitVectors(new T(0, 1, 0), v.normalize()), group.add(pole), pole;
  }
  makeDocks() {
    let main = this.dockRoot = this.put(this.root, new rt(), -32, 0, -39.23);
    main.add(campPierFooting253()), this.shoreRamp253 = campPierApproach253(), main.add(this.shoreRamp253);
    let landing = this.put(this.root, campMapleLanding254(), -32, 0, -49.94);
    this.landing = landing, this.cradle = this.put(this.root, new rt(), -32, 0, -41.45, Math.PI / 2), this.put(this.cradle, se(0.12, 0.15, 4.15, "#745436", 0.039), 0, 0.18, 0);
    for (let i = 0; i < 5; i++) {
      let frame = new rt(), z = (i - 2) * 0.78, span = 0.78 - 0.081 * Math.abs(i - 2);
      this.pole(frame, [0, 0.19, z], [-span, 0.65, z], 0.065, "#be9564"), this.pole(frame, [0, 0.19, z], [span, 0.65, z], 0.065, "#aa824e"), this.cradle.add(frame), Kr(frame, { ns: "maple-ribs", minGroup: 2 }), this.frames.push(frame);
    }
  }
  terrain() {
    let mat = new _s({ color: 16777215 }), waterClock = { value: 0 };
    this.waterClock = waterClock, this.harborWakePose73 = { value: new Float32Array([0, 0, 0, 1]) }, this.harborWakeStrength73 = { value: 0 }, this.harborTrack199 = { value: new Float32Array(12) }, this.freightWakePose77 = { value: new Float32Array([0, 0, 0, 1]) }, this.freightWakeStrength77 = { value: 0 }, this.harborPiers77 = { value: 0 }, mat.onBeforeCompile = (shader) => {
      shader.uniforms.harborTime = waterClock, campWaterBind76(this, shader), shader.uniforms.harborWakePose = this.harborWakePose73, shader.uniforms.harborWakeStrength = this.harborWakeStrength73, shader.uniforms.harborTrack199 = this.harborTrack199, shader.uniforms.freightWakePose77 = this.freightWakePose77, shader.uniforms.freightWakeStrength77 = this.freightWakeStrength77, shader.uniforms.harborPiers77 = this.harborPiers77, shader.uniforms.corridorMap200 = { value: campCordonMap200() }, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 hWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
hWorld=(modelMatrix*vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 hWorld;uniform float harborTime;
        ${campWaterGLSL76}
        ${llCorridorGround200}
        uniform vec4 harborWakePose;uniform float harborWakeStrength;uniform vec4 harborTrack199[3];
        uniform vec4 freightWakePose77;uniform float freightWakeStrength77;uniform float harborPiers77;
        float hHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float hNoise(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(hHash(q),hHash(q+vec2(1.,0.)),f.x),mix(hHash(q+vec2(0.,1.)),hHash(q+vec2(1.)),f.x),f.y);}
        float hPath(vec2 v,vec2 a,vec2 b){vec2 d=b-a;return length(v-a-d*clamp(dot(v-a,d)/dot(d,d),0.,1.));}
      `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 p=hWorld;float n=hNoise(p*.39),f=hNoise(p*2.1);
        float dx=abs(p.x+32.);
        if(dx>16.+n*.7 || p.y < -61.0+n || p.y > -39.15+.35*n)discard;
        float nativeZ=-42.8+1.12*sin((p.x+34.)*.19);
        float width=1.-smoothstep(10.,16.,dx);
        float nearBank=mix(nativeZ+2.12,-40.36+.15*sin(p.x*.9),width);
        float farBank=mix(nativeZ-2.12,-49.15+.40*sin(p.x*.49),width);
        float edge=max(p.y-nearBank,farBank-p.y)+f*.15;
        float waterFootprint=max(length(dFdx(p)),length(dFdy(p)));
        vec3 water=vec3(0.);
        if(edge<.12){
          vec2 axis=normalize(vec2(1.,(1.-width)*1.12*.19*cos((p.x+34.)*.19)));
          water=llWater76(p,vec2(p.x,p.y-(nearBank+farBank)*.5),axis,harborTime,-edge,n,f,.041,waterFootprint);
          if(edge<-.13){
            water=llWaterBarge199(water,p,axis,harborWakePose,harborWakeStrength,harborTrack199,harborTime,-edge);
            water=llWaterWake76(water,p,freightWakePose77,freightWakeStrength77,harborTime);
          }
          if(abs(p.x+32.)<4.4){
            float foam=0.;
            if(abs(p.y+40.41)<2.5){
              foam=max(llWaterPost77(p,vec2(-33.21,-40.41),axis,.13,harborTime),llWaterPost77(p,vec2(-30.79,-40.41),axis,.13,harborTime));
            }
            if(harborPiers77>.5&&abs(p.y+49.04)<2.5){
              foam=max(foam,max(llWaterPost77(p,vec2(-32.92,-49.04),axis,.13,harborTime),llWaterPost77(p,vec2(-31.08,-49.04),axis,.13,harborTime)));
            }
            water=llWaterFoam77(water,foam*smoothstep(.01,.16,-edge));
          }
        }
        vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+f*.32);
        float trail=hPath(p,vec2(-32.,-49.6),vec2(-32.5,-52.8));
        trail=min(trail,hPath(p,vec2(-32.5,-52.8),vec2(-29.7,-54.)));
        trail=min(trail,hPath(p,vec2(-32.5,-52.8),vec2(-36.8,-54.2)));
        vec3 path=mix(vec3(.51,.33,.15),vec3(.65,.49,.26),n*.57+f*.43);
        vec3 soil=mix(path,grass,smoothstep(.35,.84,trail+f*.3));
        soil=mix(mix(vec3(.70,.54,.27),grass,.30*f),soil,smoothstep(.12,.92,edge));
        float floorMaple=0.;
        floorMaple=max(floorMaple,1.-smoothstep(.36,2.38,distance(p,vec2(-29.70,-54.00))));
        floorMaple=max(floorMaple,1.-smoothstep(.36,2.38,distance(p,vec2(-36.80,-54.20))));
        floorMaple=max(floorMaple,1.-smoothstep(.36,2.38,distance(p,vec2(-24.50,-55.70))));
        floorMaple=max(floorMaple,1.-smoothstep(.36,2.38,distance(p,vec2(-40.10,-57.70))));
        floorMaple=max(floorMaple,1.-smoothstep(.36,2.38,distance(p,vec2(-32.20,-58.60))));
        floorMaple=max(floorMaple,1.-smoothstep(.36,2.38,distance(p,vec2(-22.30,-58.50))));
        float preserveTrail=smoothstep(.33,1.16,trail);
        vec3 humus=mix(vec3(.337,.262,.148),vec3(.497,.352,.173),f*.71+n*.29);
        soil=mix(soil,humus,floorMaple*preserveTrail*(.63+.26*f));
        soil=llCordonGround200(p,soil,0.,f,smoothstep(.12,1.18,edge)*.78);
        vec4 diffuseColor=vec4(mix(water,llWaterWet199(soil,edge,f,p,waterFootprint),smoothstep(-.09,.12,edge)),1.);
      `);
    }, mat.customProgramCacheKey = () => "barge-maple-bank-water77";
    let land = new Ft(new Zi(34, 24).rotateX(-Math.PI / 2), mat);
    this.put(this.root, land, -32, 0.041, -49.87), land.receiveShadow = !0;
  }
  grove() {
    let decor = new rt(), points = [...HarborLogic.trees, { x: -40.1, z: -57.7 }, { x: -32.2, z: -58.6 }, { x: -22.3, z: -58.5 }];
    for (let i = 0; i < points.length; i++) {
      let p = points[i], model = campMapleTree255(i);
      if (this.put(i < 3 ? this.root : decor, model, p.x, 0, p.z, i * 2.01), model.scale.y = 0.94 + i % 3 * 0.1, i < 3) {
        let stump = this.put(this.root, Yi("q:N_StumpMoss", 0.61, {}, null), p.x, 0, p.z, i * 1.15);
        stump.visible = !1, this.canopies.push({ model, stump, height: model.scale.y });
      }
    }
    campMapleFloor255(this, points);
    let props = [
      ["N_LogMoss", 1.55, -38.2, -56, 0.32],
      ["N_RockMoss1", 1.12, -41.1, -52.2, 1.72],
      ["N_RockMoss2", 0.93, -25.4, -51.2, 0.49],
      ["N_StumpMoss", 0.73, -27.6, -57.2, 0.74]
    ];
    for (let [key, size, x, z, angle] of props) this.put(decor, Yi("q:" + key, size, {}, null), x, 0, z, angle);
    this.root.add(decor), Kr(decor, { ns: "harbor-grove-floor", minGroup: 2 });
  }
  cabinet() {
    campMapleCabinet(this);
  }
  cargo() {
    this.vessel = new rt(), this.root.add(this.vessel), this.vessel.visible = !1, this.cart = new rt(), this.root.add(this.cart), this.cart.add(estateOpenCart(Yi("q:P_MerchantCart", 1.6, {}, null))), this.cartLogs = [];
    for (let i = 0; i < 4; i++) {
      let g = new rt(), x = (i % 2 ? 1 : -1) * 0.149, z = i < 2 ? 1.02 : -1.15;
      this.pole(g, [x, 0.565, z - 0.43], [x, 0.58, z + 0.43], 0.12, "#996940"), this.pole(g, [x, 0.564, z + 0.425], [x, 0.58, z + 0.446], 0.107, "#e9bc7b"), this.pole(g, [x, 0.565, z - 0.446], [x, 0.567, z - 0.427], 0.106, "#d5a76c");
      for (let d of [-0.2, 0.2]) this.pole(g, [x, 0.568, z + d - 0.025], [x, 0.57, z + d + 0.025], 0.125, "#b49a6b");
      this.vessel.add(g), Kr(g, { ns: "barge-maple-cargo", minGroup: 2 }), this.logs.push(g);
      let onCart = g.clone(!0);
      onCart.position.set(0, i < 2 ? -0.155 : 0.083, (i < 2 ? -1.02 : 1.15) - 0.284), this.cart.add(onCart), this.cartLogs.push(onCart);
    }
  }
  reveal() {
    this.root = new EstateSceneGroup(), this.root.name = "maple-harbor", this.stage.scene.add(this.root), this.terrain(), this.makeDocks(), this.grove(), this.cabinet(), this.cargo(), this.ferryRig = new CampFerryRig(this);
    let matrix = new vt();
    this.stage.scene.traverse((obj) => {
      if (!(!obj.isInstancedMesh || !["river-pines", "spruce_edge", "oak_edge", "spruces_forest", "pines_forest"].includes(obj.name))) {
        for (let i = 0; i < obj.instanceMatrix.count; i++) {
          obj.getMatrixAt(i, matrix);
          let x = matrix.elements[12], z = matrix.elements[14];
          x > -44 && x < -20 && z < -40.23 && z > -59.8 && (matrix.elements[13] = -22, obj.setMatrixAt(i, matrix));
        }
        obj.instanceMatrix.needsUpdate = !0, obj.computeBoundingSphere();
      }
    }), this.stage.extraUpdates?.push(() => {
      HarborLogic.sailing(this.game) && (this.stage.hero.root.position.y = 0.415 + this.bob);
    });
  }
  async loadBoat() {
    this.loading = !0;
    try {
      let look = a1[this.game.heroKind] || a1.forester, [source, worker] = await Promise.all([Xe("q:RiverBarge"), Xe(look.key)]), model = source.scene.clone(!0);
      this.bargeHull = model, this.ferryRig.addHand(worker, look), model.traverse((o) => {
        o.isMesh && (o.castShadow = !0, o.receiveShadow = !0);
      }), this.vessel.add(model), this.ready = !0;
    } catch (error) {
      this.retryAt = this.clock + 10, console.warn("River barge model", error);
    }
    this.loading = !1;
  }
  update(dt) {
    this.clock += dt;
    let d = HarborLogic.visual(this.game);
    if (!d) return;
    this.root || this.reveal(), !this.ready && !this.loading && this.clock >= this.retryAt && this.loadBoat();
    let h = this.game.world.hero, nearDock = riverEase(1 - Math.max(0, Math.hypot((h.x + 32) * 0.7, h.z + 39.6) - 1.3) / 5), nearWharf = WharfLogic.siteState(this.game) ? riverEase(1 - Math.max(0, Math.hypot(h.x - WharfLogic.spots.site.x, h.z - WharfLogic.spots.site.z) - 1.25) / 3.25) : 0;
    if (this.stage.wharfFocus = nearWharf, this.stage.ferryPitch = Math.max(nearDock * 21, nearWharf * 26), this.root.visible = Math.abs(h.x + 33) < 33 && Math.abs(h.z + 43) < 32, !!this.root.visible) {
      campWaterTick76(this, this.clock), this.freightWakeStrength77.value = 0, this.harborPiers77.value = d.stage === 2 ? 1 : 0, estateHarborBoat(this, d, dt), campHarborWake73(this, d, dt), this.shoreRamp253.visible = d.stage > 0 || d.beams >= 3, this.cradle.visible = d.stage === 1;
      for (let i = 0; i < this.frames.length; i++) this.frames[i].visible = d.beams >= i * 3;
      if (this.landing.visible = d.stage === 2, campFitCabinet(this, d), this.cart.visible = d.stage === 2 && d.side === "valley" && !d.travel && d.cargo > 0, this.cart.visible) {
        estateTowCart(this.cart, h.x, h.z, h.rot, 1.03, dt);
        for (let i = 0; i < this.cartLogs.length; i++) this.cartLogs[i].visible = i < d.cargo;
      }
      if (this.vessel.visible = this.ready && d.stage === 2, this.vessel.visible) {
        let pose = HarborLogic.pose(d);
        this.bob = this.ferryRig.media.matches ? 0 : 0.018 * Math.sin(this.clock * 2.3) - d.cargo * 0.012, this.vessel.position.set(pose.x, this.bob, pose.z), this.vessel.rotation.y = pose.yaw, this.vessel.rotation.z = this.ferryRig.media.matches ? 0 : 0.01 * Math.sin(this.clock * 1.68);
        for (let i = 0; i < this.logs.length; i++) this.logs[i].visible = i < d.cargo && (d.side === "maple" || d.travel);
      } else this.bob = 0;
      this.ferryRig.step(d, dt, HarborLogic.pose(d));
      for (let i = 0; i < this.canopies.length; i++) {
        let { model, stump, height } = this.canopies[i], remain = d.trees[i], age = HarborLogic.regrow - remain, falling = !this.ferryRig.media.matches && remain > 0 && age < 0.6, size = falling ? 1 : Math.min(1, Math.max(2e-3, 1 - remain / 8));
        model.visible = remain === 0 || falling || remain < 8, stump.visible = remain > 0, model.rotation.z = falling ? Math.min(1.48, age * age * 4.9) : 0, model.scale.set(size, height * size, size);
      }
    }
  }
}, CAMP_HARBOR_WAKE_AGES199 = [0.12, 0.45, 0.86];
function campHarborWake73(view, d, dt) {
  let active = !!(d.stage === 2 && d.travel && view.ready && !view.ferryRig.media.matches);
  if (!view.harborWakeStrength73 || !view.harborWakePose73) return;
  let drive = view.harborWakeStrength73;
  if (!active) {
    drive.value = view.ferryRig.media.matches || !view.ready ? 0 : drive.value * Math.exp(-Math.max(0, Math.min(0.25, dt ?? 0)) * 4.6), drive.value < 6e-3 && (drive.value = 0);
    return;
  }
  let trip = HarborLogic.tripTime, phase = Math.max(0, Math.min(1, d.elapsed / trip)), pose = HarborLogic.pose(d), values = view.harborWakePose73.value;
  drive.value = phase > 0 ? 0.93 * Math.min(1, phase * 7) * (1 - 0.74 * phase ** 5) : 0, values[0] = pose.x, values[1] = pose.z, values[2] = Math.sin(pose.yaw), values[3] = Math.cos(pose.yaw);
  let track = view.harborTrack199.value, ages = CAMP_HARBOR_WAKE_AGES199;
  for (let i = 0; i < 3; i++) {
    let age = Math.min(d.elapsed, ages[i]), q = ferryPose({ side: d.side, travel: !0, elapsed: d.elapsed - age }, trip), stern = 1.13, ix2 = i * 4;
    track[ix2] = q.x - Math.sin(q.yaw) * stern + 0.38 * age, track[ix2 + 1] = q.z - Math.cos(q.yaw) * stern, track[ix2 + 2] = 0.22 + 0.44 * age, track[ix2 + 3] = (0.64 - 0.46 * age) * Math.min(1, age * 8);
  }
}
var CampWharfCarpenters = class {
  constructor(view, source, look) {
    this.view = view, this.root = new rt(), this.root.name = "wharf-warehouse-crew";
    let [cx2, cz] = view.centers[0];
    view.place(view.root, this.root, cx2, 0, cz), this.x = cx2, this.z = cz, this.reduced = matchMedia("(prefers-reduced-motion: reduce)"), this.parts = [], this.ends = [0];
    let all = new CampTimberBatch(), wood = ["#b68451", "#c29864", "#a97c51", "#b98b5c"], add = (x, y, z, length, height, width, col, yaw = 0, roll = 0) => {
      let offset = all.ps.length;
      all.box(0, 0, 0, length, height, width, col, roll);
      let c = Math.cos(yaw), s = Math.sin(yaw);
      for (let i = offset; i < all.ps.length; i += 3) {
        let u = all.ps[i], v = all.ps[i + 2];
        all.ps[i] = x + c * u + s * v, all.ps[i + 1] += y, all.ps[i + 2] = z - s * u + c * v;
      }
      this.parts.push({ x, y, z, length, height, width, col, yaw, roll }), this.ends.push(all.ps.length / 3);
    };
    for (let x of [-0.98, 0.98]) add(x, 0.095, 0, 2.1, 0.15, 0.17, "#805937", Math.PI / 2);
    for (let i = 0; i < 8; i++) add(0, 0.227, -0.97 + i * 0.277, 3.02, 0.105, 0.267, wood[i % 4]);
    for (let z of [-0.77, 0.77]) for (let x of [-1.08, 1.08]) add(x, 0.994, z, 1.43, 0.155, 0.16, "#a37042", 0, Math.PI / 2);
    for (let x of [-1.08, 1.08]) add(x, 1.78, 0, 1.9, 0.15, 0.19, "#b68851", Math.PI / 2);
    for (let z of [-0.77, 0.77]) add(0, 1.81, z, 2.43, 0.13, 0.14, "#bc925b");
    for (let z of [-0.77, 0.77]) for (let side of [-1, 1]) add(side * 0.59, 2.1, z, 1.43, 0.14, 0.14, "#bc8853", 0, -side * 0.46);
    add(0, 2.39, 0, 2, 0.12, 0.14, "#977045", Math.PI / 2), this.built = all.mesh("warehouse-installed-timbers"), this.root.add(this.built), this.built.geometry.setDrawRange(0, 0);
    let work = new CampTimberBatch();
    for (let x of [1.15, 1.91]) work.box(x, 0.16, 1.51, 0.13, 0.29, 0.51, "#714f3b");
    for (let i = 0; i < 3; i++) work.box(1.53, 0.33 + i * 0.073, 1.5, 1.67, 0.065, 0.23, wood[i]);
    work.box(1.46, 1.47, 0.73, 0.13, 3.02, 0.14, "#86613e", 0.13), work.box(1.84, 1.47, 0.73, 0.13, 3.02, 0.14, "#9a744b", -0.13), work.box(1.65, 2.91, 0.73, 0.2, 0.15, 0.18, "#51554b"), work.box(1.64, 0.89, 0.73, 0.57, 0.12, 0.13, "#a87c45"), this.gear = work.mesh("wharf-stock-and-shear-legs"), this.root.add(this.gear), this.carried = new Ft(viewedWharfBox(), pn("#b98b5c")), this.carried.name = "warehouse-timber-in-hand", this.carried.castShadow = this.carried.receiveShadow = !0, this.root.add(this.carried), this.line = new Ft(viewedWharfBox(), pn("#b69b65")), this.line.name = "warehouse-hoist-line", this.root.add(this.line), this.carpenter = new _n(source, { ...look.palette, Shirt: "#62918d", Hat: "#a46b43", Vest: "#5b6552" }, look.height, !1, { hide: look.hide }), this.carpenter.root.name = "wharf-working-carpenter", this.root.add(this.carpenter.root), this.arms = riverArmPair(this.carpenter), this.up = new T(0, 1, 0), this.hook = new T(), this.rope = new T(), this.grab = new T(), this.time = 0, this.root.visible = !1;
  }
  update(info, dt) {
    if (this.root.visible = info.stage === 0 && info.working, !this.root.visible) return;
    let pieces = this.parts.length, base = Math.max(0, Math.min(pieces - 1e-5, info.workProgress * pieces)), index = Math.floor(base), t = base - index, part = this.parts[index], set = index + (t >= 0.77 ? 1 : 0), draw = this.ends[set];
    this.built.geometry.drawRange.count !== draw && this.built.geometry.setDrawRange(0, draw);
    let actor = this.carpenter, still = this.reduced.matches, hero = this.view.game.world.hero, site = WharfLogic.spots.site, siteWork = Math.hypot(hero.x - site.x, hero.z - site.z) < 1.45 && !this.view.game.heroLocked();
    if (this.carried.visible = !still && siteWork && t < 0.77, this.line.visible = this.carried.visible && part.y > 1 && t >= 0.48, still || !siteWork) {
      actor.root.position.set(1.45, 0.04, 1.89), actor.body.rotation.set(0.05, Math.PI, 0), actor.play("Idle", 0.12), still || actor.mixer.update(Math.min(dt, 0.1));
      return;
    }
    let smooth = (x) => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), outward = smooth((t - 0.105) / 0.38), back = smooth((t - 0.77) / 0.23), travel = outward * (1 - back), gx2 = 1.53 + (part.x - 1.53) * outward, gz = 1.5 + (part.z - 1.5) * outward, dx2 = part.x - 1.53, dz = part.z - 1.5, standing = 0.035 + (0.285 - 0.035) * travel * Math.min(1, index / 8), ax2 = 1.53 + dx2 * travel, az = 1.5 + dz * travel + 0.35;
    actor.root.position.set(ax2, standing, az);
    let walking = t > 0.105 && t < 0.48 || t > 0.78 && t < 0.995, yaw = walking ? Math.atan2(dx2, dz) + (t > 0.78 ? Math.PI : 0) : Math.PI;
    if (actor.body.rotation.y = yaw, actor.body.rotation.x = walking ? 0 : 0.27 * (1 - smooth((t - 0.02) / 0.13)) + 0.15 * (t > 0.52 && t < 0.73 ? 1 : 0), actor.play(walking ? "Walk" : "Idle", 0.08), actor.mixer.update(Math.min(0.13, dt)), !this.carried.visible) return;
    let lift = smooth(t / 0.105), fit = smooth((t - 0.48) / 0.29), step = 0.04 * Math.sin(outward * Math.PI * 4), y = (0.54 + 0.26 * lift + standing + step * (1 - fit)) * (1 - fit) + part.y * fit, beam = this.carried;
    if (beam.position.set(gx2, y, gz), beam.scale.set(part.length, part.height, part.width), beam.rotation.order = "YXZ", beam.rotation.set(0, part.yaw * fit, part.roll * fit + 0.055 * Math.sin(outward * Math.PI) * (1 - fit), "YXZ"), this.line.visible && (this.hook.set(1.65, 2.91, 0.73), this.rope.copy(this.hook).sub(beam.position), this.line.position.copy(beam.position).addScaledVector(this.rope, 0.5), this.line.scale.set(0.017, this.rope.length(), 0.017), this.line.quaternion.setFromUnitVectors(this.up, this.rope.normalize())), this.arms)
      for (let [side, bone] of [[-1, this.arms.right], [1, this.arms.left]])
        this.line.visible && y > standing + 1.03 ? this.grab.set(ax2 + side * 0.085, standing + 0.89 + side * 0.1, az - 0.26) : this.grab.set(side * 0.24, 0, 0.045).applyQuaternion(beam.quaternion).add(beam.position), riverGrip(this.arms, bone, this.x + this.grab.x, this.grab.y, this.z + this.grab.z);
  }
}, wharfReusableCube;
function viewedWharfBox() {
  return wharfReusableCube ??= new Mi(1, 1, 1);
}
var WharfView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.ready = !1, this.loading = !1, this.time = 0, this.nextCheck = 0, this.retryAt = 0, this.levels = [], this.colliders = 0, this.centers = [[-27.03, -38.63], [-24.2, -39.35], [-19.92, -38.32]], this.update(0);
  }
  place(group, node, x, y, z, angle = 0) {
    return node.position.set(x, y, z), node.rotation.y = angle, group.add(node), node;
  }
  beam(group, from, to2, top, bottom, color, sides = 8) {
    let a = new T(...from), b = new T(...to2), d = b.clone().sub(a), node = Ke(top, bottom, d.length(), color, sides);
    return node.position.copy(a).lerp(b, 0.5), node.quaternion.setFromUnitVectors(new T(0, 1, 0), d.normalize()), group.add(node), node;
  }
  ring(group, r, t, x, y, z, color, arc = Math.PI * 2) {
    let mesh = new Ft(new Xn(r, t, 6, Math.max(12, Math.round(20 * arc / (Math.PI * 2))), arc), pn(color));
    return mesh.castShadow = !0, this.place(group, mesh, x, y, z);
  }
  deck(group, width, depth) {
    let count = Math.ceil(width / 0.38), step = width / count;
    for (let i = 0; i < count; i++) {
      let color = ["#946c46", "#af8558", "#9c744d", "#aa7c50"][i % 4];
      this.place(
        group,
        se(step - 0.015, 0.105, depth - i % 3 * 0.024, color, 0.018),
        -width / 2 + (i + 0.5) * step,
        0.14,
        0
      );
    }
    for (let z of [-depth * 0.38, depth * 0.38]) {
      this.place(group, se(width + 0.09, 0.17, 0.19, "#745337", 0.022), 0, 0.076, z);
      for (let x of [-width * 0.43, width * 0.43]) this.place(group, Ke(0.103, 0.135, 0.55, "#71513c", 8), x, 0, z);
    }
  }
  goods(group, kind, x, y, z, angle, size) {
    this.goodsGeo[kind] || (this.goodsGeo[kind] = Nq[kind]());
    let node = new Ft(this.goodsGeo[kind], this.goodsMaterial);
    node.castShadow = !0, node.receiveShadow = !0, node.scale.setScalar(size), this.place(group, node, x, y, z, angle);
  }
  storage(group) {
    this.deck(group, 3.62, 2.82), this.place(group, Yi("q:T_FwdWarehouse", 3.18, {}, null), -0.11, 0.18, -0.09);
    let pile = new rt();
    for (let i = 0; i < 4; i++) this.goods(pile, "plank_oak", 0, 0.08 + i * 0.075, 0, i % 2 * 0.04, 1.35);
    this.place(group, pile, 1.28, 0.2, 0.98, -0.2), Kr(group, { ns: "wharf-store", minGroup: 2 });
  }
  crane(group) {
    let timber = "#865d39", light = "#b68b56", iron = "#51575a", rope = "#ad946b";
    this.deck(group, 2.31, 1.88);
    let machine = new rt();
    this.place(group, machine, 0, 0.2, 0, 0.97);
    let mast = -0.48, tip = 1.89;
    for (let z of [-0.49, 0.49])
      this.place(machine, se(1.63, 0.18, 0.23, timber, 0.035), 0, 0.13, z), this.beam(machine, [-0.76, 0.21, z], [mast, 1.42, 0], 0.095, 0.11, light), this.beam(machine, [0.71, 0.21, z], [mast, 1.46, 0], 0.095, 0.11, timber), this.beam(machine, [mast, 1.15, z * 0.48], [tip, 2.88, z * 0.29], 0.105, 0.13, light), this.beam(machine, [mast, 3.24, z * 0.25], [tip, 2.88, z * 0.25], 0.028, 0.028, rope, 6);
    this.place(machine, Ke(0.16, 0.23, 3.26, timber, 10), mast, 1.65, 0);
    for (let h of [0.41, 1.15, 2.8, 3.2]) this.place(machine, Ke(h > 2 ? 0.19 : 0.235, h > 2 ? 0.19 : 0.235, 0.1, iron, 10), mast, h, 0);
    this.beam(machine, [mast, 2.21, 0], [0.82, 2.17, 0], 0.081, 0.108, timber), this.beam(machine, [0.32, 0.34, -0.39], [0.32, 1.08, -0.39], 0.084, 0.1, light), this.beam(machine, [0.32, 0.34, 0.39], [0.32, 1.08, 0.39], 0.084, 0.1, light), this.beam(machine, [0.32, 0.92, -0.57], [0.32, 0.92, 0.69], 0.066, 0.066, iron);
    let drum = Ke(0.207, 0.207, 0.61, "#8c673f", 12);
    drum.rotation.x = Math.PI / 2, drum.position.set(0.32, 0.92, 0), machine.add(drum);
    for (let i = 0; i < 7; i++) this.ring(machine, 0.213, 0.019, 0.32, 0.92, -0.19 + i * 0.061, rope);
    this.beam(machine, [0.4, 1.1, -0.09], [mast, 3.17, -0.09], 0.023, 0.023, rope, 6), this.beam(machine, [mast, 3.17, -0.09], [tip, 2.91, -0.09], 0.023, 0.023, rope, 6), this.ring(machine, 0.13, 0.049, tip, 2.87, 0, iron), this.ring(machine, 0.106, 0.031, mast, 3.16, -0.11, iron), Kr(machine, { ns: "wharf-crane-frame", minGroup: 2 }), Kr(group, { ns: "wharf-crane-deck", minGroup: 2, skip: (n) => n === machine }), this.handwheel = new rt(), this.place(machine, this.handwheel, 0.32, 0.92, 0.58), this.ring(this.handwheel, 0.4, 0.042, 0, 0, 0, timber);
    for (let i = 0; i < 4; i++) {
      let a = Math.PI * i / 4, x = 0.388 * Math.cos(a), y = 0.388 * Math.sin(a);
      this.beam(this.handwheel, [-x, -y, 0], [x, y, 0], 0.022, 0.025, iron, 6);
    }
    Kr(this.handwheel, { ns: "wharf-handwheel", minGroup: 2 }), this.fall = this.place(machine, Ke(0.022, 0.022, 1, rope, 6), tip, 2.06, -0.04), this.hook = new rt(), this.place(machine, this.hook, tip, 1.32, -0.04);
    let block = this.place(this.hook, se(0.19, 0.25, 0.15, light, 0.041), 0, 0.08, 0);
    block.castShadow = !0, this.ring(this.hook, 0.079, 0.023, 0, 0.105, 0.08, iron);
    let crook = this.ring(this.hook, 0.112, 0.028, 0.022, -0.126, 0.015, iron, Math.PI * 1.6);
    crook.rotation.z = 1.67, Kr(this.hook, { ns: "wharf-sheave", minGroup: 2 });
  }
  market(group) {
    this.deck(group, 4.26, 2.85);
    let stall = Yi("q:T_Till", 3.06, { canopy_mat: "#b68b58", canopyRidge_mat: "#82603f" }, null);
    this.place(group, stall, -0.4, 0.19, -0.22), this.goods(group, "leather", -0.87, 1.24, -0.03, 0.23, 1.21), this.goods(group, "fur", -0.45, 1.24, 0.01, -0.2, 1.16), this.goods(group, "ingot", -0.12, 1.24, -0.03, 0.38, 1.08);
    let stack = new rt();
    for (let i = 0; i < 4; i++) this.goods(stack, "plank_birch", 0, i * 0.1 + 0.08, 0, 0.035 * i, 1.63);
    this.place(group, stack, 1.28, 0.19, 0.34, 0.13);
    let barrel = new rt();
    this.place(barrel, Ke(0.25, 0.28, 0.33, "#8c6643", 12), 0, 0.17, 0), this.place(barrel, Ke(0.28, 0.25, 0.28, "#a78050", 12), 0, 0.465, 0);
    for (let h of [0.1, 0.37, 0.54]) this.place(barrel, Ke(0.267, 0.267, 0.038, "#535759", 12), 0, h, 0);
    this.place(group, barrel, 1.55, 0.19, -0.83), Kr(group, { ns: "wharf-market", minGroup: 2 });
  }
  makeWorks() {
    this.works = [];
    for (let [cx2, cz] of this.centers) {
      let pegs = new rt(), stock = new rt(), frame = new rt();
      for (let x of [-1.24, 1.24]) for (let z of [-0.7, 0.7])
        this.place(pegs, Ke(0.065, 0.088, 0.59, "#98704b", 7), x, 0.31, z), this.place(pegs, Ke(0.074, 0.074, 0.1, "#dbb06d", 7), x, 0.52, z);
      for (let i = 0; i < 5; i++) this.goods(stock, "plank_oak", -0.48, 0.1 + i * 0.086, 0.03, i % 2 * 0.045, 1.64);
      for (let x of [-0.93, 0.98])
        this.place(frame, Ke(0.098, 0.122, 1.25, "#98714a", 7), x, 0.65, -0.43), this.beam(frame, [x, 0.24, 0.62], [x, 1.02, -0.43], 0.056, 0.064, "#a57e50", 7);
      this.beam(frame, [-0.97, 1.17, -0.43], [1.04, 1.17, -0.43], 0.075, 0.085, "#8d6846");
      for (let set of [pegs, stock, frame])
        this.place(this.root, set, cx2, 0, cz), Kr(set, { ns: "wharf-works", minGroup: 2 });
      this.works.push({ pegs, stock, frame });
    }
  }
  clearPines() {
    let m = new vt();
    this.stage.scene.traverse((node) => {
      if (!(!node.isInstancedMesh || node.name !== "river-pines")) {
        for (let i = 0; i < node.count; i++) {
          node.getMatrixAt(i, m);
          let x = m.elements[12], z = m.elements[14];
          x > -28.7 && x < -17 && z > -40.4 && z < -37.8 && (m.elements[13] = -23, node.setMatrixAt(i, m));
        }
        node.instanceMatrix.needsUpdate = !0, node.computeBoundingSphere();
      }
    });
  }
  async load() {
    this.loading = !0;
    try {
      let look = a1[this.game.heroKind] || a1.forester, [, , hand] = await Promise.all([Xe("q:T_FwdWarehouse"), Xe("q:T_Till"), Xe(look.key)]);
      this.goodsGeo = {}, this.goodsMaterial = new Ue({ vertexColors: !0, roughness: 0.84 }), this.root = new EstateSceneGroup(), this.root.name = "trading-wharf", this.levels = this.centers.map(([x, z]) => this.place(this.root, new rt(), x, 0, z)), this.storage(this.levels[0]), this.crane(this.levels[1]), this.market(this.levels[2]), this.makeWorks(), this.carpenters = new CampWharfCarpenters(this, hand, look);
      let site = WharfLogic.spots.site, landing = new rt();
      this.deck(landing, 1.42, 0.97), this.place(this.root, landing, site.x, 0, site.z), Kr(landing, { ns: "wharf-materials-pad", minGroup: 2 }), this.clearPines(), this.stage.scene.add(this.root), this.ready = !0, this.update(0);
    } catch (error) {
      this.retryAt = this.time + 10, console.warn("Trading wharf", error);
    } finally {
      this.loading = !1;
    }
  }
  update(dt) {
    if (this.time += dt, !this.ready && this.time < this.nextCheck) return;
    let info = WharfLogic.info(this.game), hero = this.game.world.hero, close = Math.abs(hero.x + 25) < 19 && Math.abs(hero.z + 38) < 18;
    if (!this.ready) {
      this.nextCheck = this.time + 0.35, info.unlocked && close && !this.loading && this.time >= this.retryAt && this.load();
      return;
    }
    if (this.root.visible = close && info.unlocked, !!this.root.visible) {
      for (let i = 0; i < 3; i++) {
        this.levels[i].visible = i < info.stage;
        let current = i === info.stage;
        this.works[i].pegs.visible = current, this.works[i].stock.visible = current && (info.fundProgress > 0.05 || info.working), this.works[i].frame.visible = current && info.working && info.workProgress > 0.2;
      }
      for (this.carpenters.update(info, dt), this.carpenters.root.visible && (this.works[0].stock.visible = this.works[0].frame.visible = !1); this.colliders < info.stage; ) {
        let i = this.colliders++, [x, z] = this.centers[i];
        this.game.world.addObstacle({ x, z, r: [1.11, 0.63, 1.17][i] });
      }
      if (info.stage >= 2) {
        let wave = Math.sin(this.time * 0.48), length = 1.05 + 0.24 * wave;
        this.fall.scale.y = length, this.fall.position.y = 2.82 - length * 0.5, this.hook.position.y = 2.72 - length, this.handwheel.rotation.z = wave * 1.12;
      }
    }
  }
}, cedarRunningGear = {
  engine: { axles: [-0.89, -0.015, 0.9], radius: 0.315, count: 26106, ranges: [[2316, 3300, 3], [5616, 3300, 2], [8916, 3300, 1], [12216, 624, 4], [13068, 84, 6], [13152, 624, 5], [14004, 84, 7]] },
  wagon: { axles: [-0.786, 0.786, 0], radius: 0.24, count: 9180, ranges: [[588, 1512, 2], [2184, 1344, 2], [3696, 1512, 1], [5292, 1344, 1]] }
};
function cedarArticulate(root, kind) {
  let spec = cedarRunningGear[kind], mesh;
  if (root.traverse((node) => {
    node.isMesh && node.geometry.index?.count === spec.count && (mesh = node);
  }), !mesh) return null;
  let geo = mesh.geometry;
  if (!geo.getAttribute("railPart")) {
    let parts = new Uint8Array(geo.getAttribute("position").count), idx = geo.index.array;
    for (let [start, n, part] of spec.ranges) for (let i = start; i < start + n; i++) parts[idx[i]] = part;
    geo.setAttribute("railPart", new ce(parts, 1));
  }
  let cs2 = { value: new te(1, 0) }, axis = { value: new T(...spec.axles) }, radius = { value: spec.radius };
  function rig(mat) {
    return mat.onBeforeCompile = (sh2) => {
      sh2.uniforms.cedarTurn = cs2, sh2.uniforms.cedarAxles = axis, sh2.uniforms.cedarRadius = radius, sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
        attribute float railPart;
        uniform vec2 cedarTurn;
        uniform vec3 cedarAxles;
        uniform float cedarRadius;
        vec2 cedarRotate(vec2 v){ return vec2(cedarTurn.x*v.x-cedarTurn.y*v.y,cedarTurn.y*v.x+cedarTurn.x*v.y); }
      `).replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
        if(railPart>.5 && railPart<3.5)objectNormal.yz=cedarRotate(objectNormal.yz);
      `).replace("#include <begin_vertex>", `#include <begin_vertex>
        if(railPart>.5 && railPart<3.5){
          float axisZ=railPart<1.5?cedarAxles.x:(railPart<2.5?cedarAxles.y:cedarAxles.z);
          vec2 axle=vec2(cedarRadius,axisZ);
          transformed.yz=axle+cedarRotate(transformed.yz-axle);
        }else if(railPart>3.5){
          vec2 pin=vec2(.110,.095);
          vec2 shift=cedarRotate(pin)-pin;
          if(railPart<5.5)transformed.yz+=shift;
          else {
            float fraction=clamp((1.092-transformed.z)/.995,0.,1.);
            transformed.y+=fraction*shift.x;
            transformed.z+=shift.y;
          }
        }
      `);
    }, mat.customProgramCacheKey = () => "cedar-running-gear-v1", mat;
  }
  return mesh.material = rig(mesh.material.clone()), mesh.customDepthMaterial = rig(new Gx({ depthPacking: Vf })), { cs: cs2, radius: spec.radius };
}
function cedarTurn(gear, metres) {
  if (!gear) return;
  let a = metres / gear.radius;
  gear.cs.value.set(Math.cos(a), Math.sin(a));
}
function cedarUnit(v) {
  return Math.max(0, Math.min(1, v));
}
function cedarMove(v) {
  return v = cedarUnit(v), v * v * (3 - 2 * v);
}
function cedarLine(t, toWorks) {
  return toWorks ? t < 0.24 ? 20.35 * cedarMove(t / 0.24) : t < 0.32 ? 20.35 : t < 0.49 ? 20.35 + (30.9 - 20.35) * cedarMove((t - 0.32) / 0.17) : t < 0.64 ? 30.9 : 30.9 * (1 - cedarMove((t - 0.64) / 0.34)) : t < 0.405 ? 20.35 * cedarMove(t / 0.405) : t < 0.595 ? 20.35 : 20.35 * (1 - cedarMove((t - 0.595) / 0.38));
}
var CedarExhaust = class {
  constructor(view) {
    this.view = view, this.pose = new rt();
    let count = 8, pos = new Float32Array(count * 4 * 3), uv = [], index = [], data = new Float32Array(count * 4 * 3);
    for (let i = 0; i < count; i++) {
      let n = i * 4;
      uv.push(-1, -1, 1, -1, 1, 1, -1, 1), index.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    let geo = new ke();
    geo.setAttribute("position", new ce(pos, 3)), geo.setAttribute("uv", new ce(uv, 2)), geo.setAttribute("billow", new ce(data, 3)), geo.setIndex(index);
    let mat = new xn({ transparent: !0, depthWrite: !1, vertexShader: `
      attribute vec3 billow;
      varying vec2 q;varying vec2 state;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);p.xy+=uv*billow.x;
        q=uv;state=billow.yz;gl_Position=projectionMatrix*p;}
    `, fragmentShader: `
      varying vec2 q;varying vec2 state;
      void main(){float angle=atan(q.y,q.x),k=state.y;
        float edge=.81+.073*sin(3.*angle+k)+.046*sin(5.*angle-k)+.024*cos(8.*angle+k);
        float alpha=(1.-smoothstep(edge-.30,edge,length(q)))*state.x;
        if(alpha<.008)discard;
        float light=clamp(.42+.26*q.y-.15*q.x+.12*sin(3.*q.x+2.*q.y+k),0.,1.);
        gl_FragColor=vec4(mix(vec3(.43,.46,.44),vec3(.91,.89,.76),light),alpha);
        #include <colorspace_fragment>
      }` });
    this.mesh = new Ft(geo, mat), this.mesh.name = "cedar-steam-plume", this.mesh.frustumCulled = !1, this.mesh.renderOrder = 2, view.root.add(this.mesh), this.pos = geo.getAttribute("position"), this.data = geo.getAttribute("billow");
  }
  step(d, home, industrial, still) {
    let moving = d.cargo > 0, active = this.view.engine.visible && !still;
    if (this.mesh.visible = active, !active) return;
    let time = this.view.time, rate = moving ? 3.4 : 1.45, period = 8 / rate, clock = time / period, k = this.exhaustKey204;
    if (!(k && k.time === time && k.home === home && k.moving === moving && k.elapsed === d.elapsed && k.industrial === industrial)) {
      this.exhaustKey204 = { time, home, moving, elapsed: d.elapsed, industrial };
      for (let n = 0; n < 8; n++) {
        let phase = (clock + (7 - n) / 8) % 1, age = phase * period, when = Math.max(0, d.elapsed - age) / 30, distance = home + (moving ? cedarLine(when, industrial) : 0);
        this.view.placeOnTrack(this.pose, distance);
        let yaw = this.pose.rotation.y, x = this.pose.position.x + Math.sin(yaw) * 1.035 + age * 0.25, z = this.pose.position.z + Math.cos(yaw) * 1.035 + 0.1 * Math.sin(phase * 2.4 + n) * phase, y = 2.18 + phase * (moving ? 1.42 : 0.95), size = 0.075 + (moving ? 0.48 : 0.31) * phase, alpha = Math.min(1, phase * 16) * (1 - phase) * (moving ? 0.6 : 0.27);
        for (let c = 0; c < 4; c++) {
          let i = 4 * n + c;
          this.pos.setXYZ(i, x, y, z), this.data.setXYZ(i, size, alpha, n * 0.719 + phase * 0.46);
        }
      }
      this.pos.needsUpdate = this.data.needsUpdate = !0;
    }
  }
};
function cedarExhaustBeat(view, metres, active) {
  let beat = Math.floor(metres / (Math.PI * 0.315));
  if (view.lastExhaustBeat === beat) return;
  let old = view.lastExhaustBeat;
  if (view.lastExhaustBeat = beat, !active || old === void 0 || Math.abs(beat - old) > 2 || view.time < (view.nextExhaustSound || 0) || !pt.ctx || !pt.sound || pt.ctx.state !== "running") return;
  let loc = view.game.campTrainCamera?.active && !view.game.campTrainCamera.worker54 ? { gain: 0.86, pan: 0 } : campSoundPosition(view, view.engine.position, 1, 13);
  if (loc.gain < 0.06) return;
  let key = "rail_steam_exhaust";
  if (!pt.buf.has(key)) {
    let b = pt.ctx.createBuffer(1, Math.round(3969), 22050), out = b.getChannelData(0), noise = campNoise(411), low = 0, soft = 0;
    for (let i = 0; i < out.length; i++) {
      let t = i / 22050, v = noise();
      low += 0.06 * (v - low), soft += 0.43 * (v - soft), out[i] = Math.min(1, t / 9e-3) * Math.exp(-24 * t) * (0.7 * low + 0.39 * (soft - low) + 0.19 * Math.sin(2 * Math.PI * (95 - 122 * t) * t)) * Math.min(1, (0.18 - t) / 0.02);
    }
    pt.buf.set(key, b);
  }
  view.nextExhaustSound = view.time + 0.22, pt.play(key, { vol: 0.44 * loc.gain, pan: loc.pan });
}
function cedarCrownSight(view, crown) {
  view.sight || (view.sight = { front: { value: new T() }, rear: { value: new T() }, load: { value: new T() }, enabled: { value: 0 }, hoist: { value: 0 } });
  let rig = view.sight;
  crown.traverse((mesh) => {
    if (!mesh.isMesh) return;
    let mat = mesh.material.clone();
    mesh.material = mat, mat.onBeforeCompile = (sh2) => {
      sh2.uniforms.railFront = rig.front, sh2.uniforms.railRear = rig.rear, sh2.uniforms.railHeld = rig.load, sh2.uniforms.railSight = rig.enabled, sh2.uniforms.railInHoist = rig.hoist, sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
varying vec3 railLeaf;`).replace("#include <project_vertex>", `#include <project_vertex>
railLeaf=mvPosition.xyz;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 railLeaf;
        uniform vec3 railFront,railRear,railHeld;uniform float railSight,railInHoist;
        float railReveal(vec3 leaf,vec3 a,vec3 b,float width){
          vec2 projected=leaf.xy/(-leaf.z),p=a.xy/(-a.z),q=b.xy/(-b.z),axis=q-p;
          float along=clamp(dot(projected-p,axis)/max(.000001,dot(axis,axis)),0.,1.);
          float depth=mix(a.z,b.z,along);
          float distance=length(projected-mix(p,q,along))*(-depth);
          return (1.-smoothstep(width*.78,width,distance))*smoothstep(.10,.45,leaf.z-depth);
        }
      `).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
        if(railSight>.5 && railLeaf.z<-.01){
          float cover=railReveal(railLeaf,railFront,railRear,1.27);
          if(railInHoist>.5)cover=max(cover,railReveal(railLeaf,railHeld,railHeld,1.39));
          float dither=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.5625,.3125))+.03125);
          if(cover*.98>dither)discard;
        }`);
    }, mat.customProgramCacheKey = () => "cedar-siding-sight-v1", mesh.onBeforeRender = (_renderer, _scene, camera) => {
      let car = view.wagons[view.wagons[1]?.visible ? 1 : 0], engine = view.engine;
      if (rig.enabled.value = engine?.visible && car ? 1 : 0, !rig.enabled.value) return;
      let forward = engine.rotation.y, back = car.rotation.y, iv = camera.matrixWorldInverse;
      rig.front.value.set(engine.position.x + Math.sin(forward) * 1.33, 1.21, engine.position.z + Math.cos(forward) * 1.33).applyMatrix4(iv), rig.rear.value.set(car.position.x - Math.sin(back) * 0.99, 1.1, car.position.z - Math.cos(back) * 0.99).applyMatrix4(iv);
      let bundle = view.hoists[0].bundle;
      rig.hoist.value = bundle.visible ? 1 : 0, bundle.visible && rig.load.value.copy(bundle.position).setY(bundle.position.y + 1.06).applyMatrix4(iv);
    };
  });
}
function cedarStack(view) {
  let wood = new CampTimberBatch(), ends = [0];
  for (let i = 0; i < 18; i++) {
    let n = i % 9, row = n < 4 ? 0 : n < 7 ? 1 : 2, column = n - [0, 4, 7][row], x = -76.94 - 2.05 * Math.floor(i / 9), y = 0.23 + row * 0.252, z = -36.49 + (column - (3 - row) * 0.5) * 0.3, r = 0.156, len = 0.87 + 0.033 * (i % 3);
    for (let k = 0; k < 9; k++) {
      let a = k * 2 * Math.PI / 9, b = (k + 1) * 2 * Math.PI / 9, p = (end, angle, radius) => [x + end * len, y + radius * Math.cos(angle), z + radius * Math.sin(angle)];
      wood.quad(p(-1, a, r), p(1, a, r), p(1, b, r), p(-1, b, r), ["#8b6245", "#986849", "#805944"][k % 3]);
      for (let s of [-1, 1])
        wood.quad(p(s, a, r), p(s, a, r * 0.83), p(s, b, r * 0.83), p(s, b, r), "#a67c55"), wood.face([x + s * len, y, z], p(s, a, r * 0.83), p(s, b, r * 0.83), "#d5af79");
    }
    ends.push(wood.ps.length / 3);
  }
  let mesh = wood.mesh("rail-unreserved-log-pile");
  return view.root.add(mesh), { mesh, ends };
}
var CedarDerrick = class {
  constructor(v, x) {
    this.view = v, this.x = x, this.z = -34.91, this.siding = new rt();
    let base = new rt();
    v.place(v.root, base, x, 0.05, this.z), this.base = base;
    for (let side of [-1, 1])
      v.timber(base, side * 0.25, 0.1, 0, 0.15, 0.16, 0.8, "#71523c"), v.beam(base, [side * 0.27, 0.13, 0.3], [0, 0.88, 0], 0.105, 0.105, "#93704b"), v.beam(base, [side * 0.27, 0.13, -0.3], [0, 0.88, 0], 0.105, 0.105, "#93704b");
    v.timber(base, 0, 1.55, 0, 0.219, 3.04, 0.219, "#9a754d");
    for (let y of [0.67, 1.48, 2.89]) v.timber(base, 0, y, 0, 0.25, 0.11, 0.25, "#62635b");
    let drum = Ke(0.18, 0.18, 0.47, "#655c4d", 9);
    drum.rotation.z = Math.PI / 2, drum.position.set(0, 0.91, 0.22), base.add(drum), Kr(base, { ns: "cedar-winch-platform", minGroup: 2 }), this.arm = v.place(base, new rt(), 0, 0, 0), v.timber(this.arm, 0, 2.99, 1.025, 0.14, 0.16, 2.34, "#b58b5d"), v.beam(this.arm, [0, 1.86, 0.08], [0, 2.94, 1.83], 0.106, 0.12, "#8e6644");
    for (let y of [1.87, 2.99]) v.place(this.arm, Ke(0.162, 0.167, 0.085, "#555d53", 9), 0, y, 0);
    this.sheave = v.place(this.arm, Ke(0.123, 0.123, 0.116, "#645c48", 12), 0, 2.94, 2.09), this.sheave.rotation.z = Math.PI / 2, Kr(this.arm, { ns: "cedar-derrick-arm", minGroup: 2 }), this.hoist = v.place(this.arm, Ke(0.021, 0.021, 1, "#6d5d48", 6), 0, 0, 2.09), this.block = v.place(this.arm, Ke(0.072, 0.084, 0.145, "#676454", 8), 0, 0, 2.09), this.bundle = v.place(v.root, new rt(), 0, 0, 0, -Math.PI / 2);
    for (let [xx2, yy] of [[-0.3, 0.835], [0, 0.835], [0.3, 0.835], [0.04, 1.08]]) v.log(this.bundle, xx2, yy, 0, 2.16, 0.157);
    this.slings = v.place(this.bundle, new rt(), 0, 0, 0);
    for (let end of [-0.7, 0.7])
      for (let side of [-1, 1]) v.beam(this.slings, [side * 0.43, 0.845, end], [0, 1.56, 0], 0.038, 0.038, "#bdab80");
    Kr(this.slings, { ns: "cedar-hoist-slings", minGroup: 2 }), Kr(this.bundle, { ns: "cedar-four-logs", minGroup: 2, skip: (n) => n === this.slings });
  }
  step(usable, hasLoad, p, sidingDistance, rewind) {
    if (this.base.visible = usable, this.bundle.visible = hasLoad && p < 1, !usable) return;
    let release = p >= 1, empty = !hasLoad, turn = cedarMove((p - 0.24) / 0.49) * (1 - cedarMove(rewind)), lift = cedarMove(p / 0.24), lower = cedarMove((p - 0.73) / 0.27);
    this.sidingDistance !== sidingDistance && (this.view.placeOnTrack(this.siding, sidingDistance), this.sidingDistance = sidingDistance);
    let car = this.siding.position, dx2 = car.x - this.x, dz = car.z - this.z, dropYaw = Math.atan2(dx2, dz), length = Math.hypot(dx2, dz), parked = p <= 0 || empty, angle = parked ? -Math.PI * 0.53 : dropYaw * turn - Math.PI * 0.53 * (1 - turn);
    this.arm.rotation.y = angle;
    let extension = parked ? 2.09 : 2.09 + (length - 2.09) * turn;
    this.arm.scale.z = extension / 2.09;
    let height = empty ? 1.14 : release ? 2.25 - 1.15 * cedarMove(rewind) : -0.55 + 1.36 * lift - 0.61 * lower + 1.56, rope = Math.max(0.11, 2.99 - height);
    this.hoist.position.y = 2.99 - rope * 0.5, this.hoist.scale.y = rope, this.block.position.y = height + 0.02, this.bundle.visible && (this.bundle.position.set(this.x + Math.sin(angle) * extension, height - 1.56 + 0.05, this.z + Math.cos(angle) * extension), this.bundle.rotation.y = -Math.PI / 2 + (this.siding.rotation.y + Math.PI / 2) * turn);
  }
}, WorksFreightLift = class {
  constructor(v) {
    this.v = v, this.site = new rt(), this.dock = new rt(), this.pose = new rt(), this.rig = new rt(), this.site.name = "works-packing-siding", this.rig.name = "booked-furniture", v.root.add(this.site, this.rig), this.site.add(this.dock);
    let platform = new CampTimberBatch();
    for (let x of [-1.14, 1.14]) for (let z of [1.12, 2.08]) platform.box(x, 0.45, z, 0.13, 0.83, 0.14, "#785a41");
    for (let i = 0; i < 13; i++) platform.box(-1.22 + 0.203 * i, 0.86, 1.6, 0.195, 0.123, 1.28, i % 2 ? "#ad845b" : "#b89163");
    for (let z of [1.05, 2.14]) platform.box(0, 0.72, z, 2.65, 0.18, 0.13, "#8d694d");
    platform.box(1.4, 2.36, 0.97, 0.17, 4.58, 0.19, "#966e50");
    for (let y of [0.42, 3.77, 4.4]) platform.box(1.4, y, 0.97, 0.194, 0.11, 0.212, "#64665a");
    platform.box(0.62, 4.59, 0.97, 1.74, 0.17, 0.17, "#a07c56"), platform.box(0.03, 4.58, 0.89, 0.15, 0.16, 2.03, "#9a7958"), platform.box(1.08, 4.1, 0.97, 1.12, 0.12, 0.13, "#8f6b4b", 0.72), this.dock.add(platform.mesh("factory-loading-dock")), this.line = v.place(this.site, Ke(0.021, 0.021, 1, "#605344", 8), 0, 0, 0), this.block = v.place(this.site, Ke(0.085, 0.085, 0.13, "#655d48", 8), 0, 0, 0);
    let rack = new CampTimberBatch();
    for (let x of [-0.67, 0.67]) rack.box(x, 0.041, 0, 0.15, 0.082, 0.89, "#785941");
    for (let i = 0; i < 6; i++) rack.box(-0.75 + i * 0.3, 0.111, 0, 0.29, 0.06, 0.86, i % 2 ? "#c09a65" : "#ae8859");
    this.pallet = rack.mesh("freight-pallet"), this.rig.add(this.pallet);
    let cover = new CampTimberBatch();
    for (let i = 0; i < 4; i++) cover.box(0, 0.21 + i * 0.135, 0, 1.34, 0.128, 0.69, i % 2 ? "#b78e60" : "#aa8156");
    for (let x of [-0.48, 0.48]) cover.box(x, 0.427, 0, 0.08, 0.61, 0.73, "#675c48");
    cover.box(0, 0.738, 0, 1.39, 0.065, 0.73, "#c19b6e"), cover.box(0, 0.44, 0.355, 0.28, 0.18, 0.014, "#eee0b3"), cover.box(0, 0.44, 0.366, 0.138, 0.029, 0.014, "#438078"), this.case = cover.mesh("packed-furniture-case"), this.case.scale.set(0.48, 1, 1.16), this.rig.add(this.case);
    let belt = new CampTimberBatch();
    for (let side of [-1, 1]) {
      belt.box(side * 0.61, 2.205, -0.02, 0.054, 0.043, 0.68, "#b69865");
      for (let z of [-0.344, 0.334]) belt.box(side * 0.61, 1.205, z, 0.055, 2.01, 0.022, "#b39769");
      belt.box(side * 0.61, 0.65, 0.354, 0.085, 0.075, 0.025, "#77766a");
    }
    this.tie = belt.mesh("padded-cabinet-ties"), this.rig.add(this.tie), this.gilding = worksVeneerInlay("export", 1.088 + 0.145, 0.355), this.rig.add(this.gilding), this.slung = new rt(), this.rig.add(this.slung);
    for (let x of [-0.62, 0.62]) for (let z of [-0.37, 0.37]) v.beam(this.slung, [x, 2.2, z], [0, 2.53, 0], 0.022, 0.022, "#a48a63");
    Kr(this.slung, { ns: "works-lifting-straps", minGroup: 2 }), this.rig.visible = this.site.visible = !1;
  }
  async buffet() {
    this.loading = !0;
    try {
      let obj = (await Xe("q:CedarBuffet")).scene.clone(!0);
      obj.traverse((m) => {
        m.isMesh && (m.castShadow = m.receiveShadow = !0);
      }), obj.rotation.y = 0, obj.position.set(0, 0.145, 0), this.rig.add(obj), this.product = obj;
    } catch (e) {
      this.retry = this.v.time + 7, console.warn("Furniture lading", e);
    } finally {
      this.loading = !1;
    }
  }
  step(d, works, travel, home) {
    let v = this.v, goods = d.furniture, van = works?.stage >= 3, letter = works?.veneerOrder, packed = letter?.phase === "packed" ? letter.id : "", manifest = goods || packed, t = goods ? travel : 0;
    if (this.site.visible = !!works?.stage, this.rig.visible = this.site.visible && !!manifest, !this.site.visible) return;
    let car = van ? v.van : v.wagons[1], open = !van && manifest === "buffet";
    !van && !this.product && !this.loading && v.time >= (this.retry || 0) && this.buffet();
    let spot = home + 30.9 - (van ? 8.92 : 6.04);
    spot !== this.spot && (v.placeOnTrack(this.pose, spot), this.site.position.set(this.pose.position.x, 0.06, this.pose.position.z), this.spot = spot), this.product && (this.product.visible = open), this.case.visible = !open, this.pallet.scale.set(open ? 1 : 0.46, 1, open ? 1 : 1.04), this.tie.visible = open, this.gilding.visible = open && letter?.booked && (goods ? letter.phase === "aboard" && letter.id === goods : !!packed);
    let loaded = t >= 0.635, transfer = cedarMove((t - 0.502) / 0.081), lift = cedarMove((t - 0.435) / 0.064), lower = cedarMove((t - 0.584) / 0.05), returning = cedarMove((t - 0.64) / 0.11), onRack = this.site.position, atCar = car?.position || this.pose.position, deckHeight = van ? 0.548 : 0.678, final = loaded && car;
    this.rig.position.set(
      final ? atCar.x : onRack.x,
      final ? atCar.y + deckHeight : 0.984 + lift * (van ? 0 : 0.62) - lower * (0.984 + (van ? 0 : 0.62) - (0.25 + deckHeight)),
      final ? atCar.z : onRack.z + (1 - transfer) * 1.62
    ), this.rig.rotation.y = final ? car.rotation.y + Math.PI / 2 : 0, !van && open && !this.product && (this.case.visible = !0);
    let lineZ = (1 - (goods ? transfer * (1 - returning) : 0)) * 1.62;
    this.line.position.z = this.block.position.z = lineZ;
    let under = goods && t < 0.635 ? this.rig.position.y + (open ? 2.53 : 0.79) - onRack.y : 3.25, hoist = goods && t < 0.64 ? under : 3.25 - 0.27 * (1 - returning);
    this.block.position.y = hoist, this.line.scale.y = Math.max(0.04, 4.51 - hoist), this.line.position.y = hoist + this.line.scale.y * 0.5, this.slung.visible = !!goods && open && t < 0.635 && !v.railMedia.matches, van && v.van && (goods || v.van.userData.bay) && worksVanSlide(v.van, goods ? cedarMove((t - 0.445) / 0.055) * (1 - cedarMove((t - 0.59) / 0.05)) : 0);
  }
};
function worksVanSlide(van, open) {
  if (!van.userData.bay) {
    let src;
    if (van.traverse((o) => {
      o.isMesh && o.geometry.index && !src && (src = o);
    }), !src) return;
    let source = src.geometry, index = source.index.array, moving = [], fixed = [], runs = [[7578, 168], [7914, 168], [8166, 168], [8418, 84]];
    for (let i = 0, r = 0; i < index.length; i++) {
      for (; r < runs.length && i >= runs[r][0] + runs[r][1]; ) r++;
      (r < runs.length && i >= runs[r][0] ? moving : fixed).push(index[i]);
    }
    let shell = source.clone();
    shell.setIndex(fixed), src.geometry = shell;
    let panel = new ke();
    for (let [key, value] of Object.entries(source.attributes)) panel.setAttribute(key, value);
    panel.setIndex(moving);
    let door = new Ft(panel, src.material);
    src.add(door), door.castShadow = door.receiveShadow = !0, door.name = "sliding-van-door", van.userData.bay = door;
  }
  van.userData.bay.position.z = -0.89 * open;
}
function cedarRailStep(view, d, works) {
  let moving = d.cargo > 0, industrial = !!(d.factoryLogs || d.furniture), t = moving ? cedarUnit(d.elapsed / 30) : 0, home = works?.stage === 3 ? 9.62 : 8.72, metres = cedarLine(t, industrial), at = home + metres, still = view.railMedia.matches, craneTime = cedarUnit(industrial ? (t - 0.24) / 0.08 : (t - 0.405) / 0.19);
  view.engine.visible = d.stage >= 2, view.placeOnTrack(view.engine, at), cedarTurn(view.gear[0], metres), view.wagons.forEach((car, i) => {
    car.visible = d.stage >= 2 && (i === 0 || d.stage >= 3), view.placeOnTrack(car, at - (3.19 + i * 2.85)), cedarTurn(view.gear[i + 1], metres);
    let booked = moving && (i === 0 || d.cargo > 4), progress = cedarUnit(i ? (craneTime - 0.1) / 0.9 : craneTime / 0.91);
    view.loads[i].visible = booked && progress >= 1 && (i === 0 || !d.unloadedAtWorks), view.hoists[i].step(d.stage >= (i ? 3 : 1), booked, progress, home + 20.35 - (3.19 + i * 2.85), cedarUnit((t - (industrial ? 0.32 : 0.595)) / 0.12));
  }), works?.stage === 3 && !view.van && !view.vanLoading && view.time >= (view.vanRetry || 0) && view.loadVan(), view.van && view.placeOnTrack(view.van, at - 8.92), works?.stage && (view.freightLift32 || (view.freightLift32 = new WorksFreightLift(view)), view.freightLift32.step(d, works, t, home)), view.exhaust.step(d, home, industrial, still), cedarExhaustBeat(view, metres, moving && !document.hidden), view.signal.rotation.z = moving ? -0.74 : 0;
  let confirmed = d.signalTrip === d.trips + 1;
  view.signalLamp.material = confirmed ? view.signalClear : view.signalStop, view.signalLamp.visible = d.stage >= 2;
}
function campTrainBrake(v, d) {
  let run = d.trips, phase = d.elapsed / 30, at = d.factoryLogs || d.furniture ? 0.24 : 0.405, stopped = d.cargo > 0 && phase >= at, prior = v.brakeRun === run && v.brakeApproach === !0;
  if (v.brakeRun = run, v.brakeApproach = d.cargo > 0 && phase < at, !stopped || !prior || !pt.ctx || !pt.sound || pt.ctx.state !== "running" || document.hidden) return;
  let stereo = v.game.campTrainCamera?.active && !v.game.campTrainCamera.worker54 ? { gain: 0.86, pan: 0 } : campSoundPosition(v, v.engine.position, 2.1, 17.5);
  if (stereo.gain < 0.02) return;
  let key = "camp_train_brake";
  if (!pt.buf.has(key)) {
    let b = pt.ctx.createBuffer(1, Math.ceil(18081), 22050), out = b.getChannelData(0), noise = campNoise(31861), low = 0, air = 0;
    for (let i = 0; i < out.length; i++) {
      let t = i / 22050, n = noise();
      low += 0.048 * (n - low), air += 0.42 * (n - air), out[i] = Math.min(1, t / 0.043) * (0.51 * (air - low) + 0.16 * low) * Math.exp(-4.7 * t) * Math.min(1, (0.82 - t) / 0.018);
    }
    pt.buf.set(key, b);
  }
  pt.play(key, { vol: 0.62 * stereo.gain, pan: stereo.pan, group: key, gap: 0.8 });
}
var CampTrainCamera = class {
  constructor(game, stage, rail, parent, blocked) {
    this.game = game, this.stage = stage, this.rail = rail, this.blocked = blocked, this.active = !1, this.target = { x: 0, z: 0 }, this.shot = { distP: 18.1, distL: 10.9, lookY: 1.01, pitch: 34, yaw: -2.66 };
    let back = document.createElement("button");
    back.hidden = !0, back.type = "button", back.className = "camp-train-back", back.addEventListener("click", () => this.end(!0)), parent.appendChild(back), this.back = back, this.bindWorkerInput54(), game.campTrainCamera = this, game.campWatchTrain = () => this.start(), game.campCanWatchTrain = () => !!(this.rail.engine?.visible && this.rail.root?.visible), document.addEventListener("keydown", (e) => {
      this.active && e.key === "Escape" && (e.preventDefault(), e.stopImmediatePropagation(), this.end(!0));
    }, !0), document.addEventListener("visibilitychange", () => {
      document.hidden && this.active && this.end(!1);
    });
  }
  watchLumberjack54(workerId, hud, walk, stick) {
    return this.watchWorker56("lumberjack", workerId, hud, walk, stick);
  }
  watchWorker56(kind, workerId, hud, walk, stick) {
    let g = this.game, w = g.workers.list.find((v) => v.kind === kind && (workerId == null || v.id === workerId));
    if (!w || this.active || this.stage.lookAt || this.stage.selectCam || g.passenger39?.aboard || g.hearthView36 || g.bookLook37 || g.uf || HarborLogic.sailing(g) || this.blocked(!0) || (hud.sheetOpen && hud.closeSheet(), this.blocked())) return !1;
    walk.cancel(), stick.release(), stick.keys.clear();
    let hero = g.world.hero;
    return hero.vx = hero.vz = hero.speed = 0, this.worker54 = w, this.workShot54 ??= { yaw: nt.camera.yaw, pitch: 47, distP: 7.3, distL: 6.55, lookY: 0.78 }, this.back.classList.add("watch-worker54"), this.back.innerHTML = '<i aria-hidden="true"></i><span><b></b><small></small></span><em aria-hidden="true">↩︎</em>', this.back.firstChild.style.backgroundImage = 'url("' + campCrewFace(g, w.kind) + '")', this.back.querySelector("b").textContent = w.kind === "porter" ? estateWords("Носильщик", "Porter") : estateWords("Лесоруб", "Woodcutter"), this.workNote54 = this.back.querySelector("small"), this.back.setAttribute("aria-label", estateWords("Вернуться к герою", "Back to hero")), this.back.title = this.back.getAttribute("aria-label"), this.back.parentElement.classList.add("watching-worker54"), this.aimWorker54(), this.begin54(this.workShot54), !0;
  }
  aimWorker54() {
    let g = this.game, w = this.worker54, tree = w.state === "chop" && w.tree?.state === "grown" ? w.tree : null, pad = w.state === "unload" && g.pads.get(w.pad)?.spot, target = tree || pad, share = target && Math.hypot(target.x - w.x, target.z - w.z) < 2.8 ? tree ? 0.34 : 0.2 : 0;
    this.target.x = w.x + (share ? (target.x - w.x) * share : 0), this.target.z = w.z + (share ? (target.z - w.z) * share : 0);
    let shot = this.workShot54, wide = !!this.stage.overview40;
    shot.distP = wide ? 10.2 : 7.3, shot.distL = wide ? 8.9 : 6.55, shot.pitch = wide ? 51 : 47;
    let shift = g.firstShift41, label = w.kind === "lumberjack" && campShiftWorks41(g) && shift.delivered >= shift.orders * campShiftUnit41 ? estateWords("Смена завершена", "Shift complete") : campCrewActivity(g, w);
    this.workNote54.textContent !== label && (this.workNote54.textContent = label);
  }
  bindWorkerInput54() {
    this.stage.canvas.addEventListener("pointerdown", (e) => {
      !this.worker54 || !e.isPrimary || e.button !== 0 || (this.workTouch54 = { id: e.pointerId, x: e.clientX, y: e.clientY });
    }, !0), window.addEventListener("pointermove", (e) => {
      let touch = this.workTouch54;
      touch?.id === e.pointerId && Math.hypot(e.clientX - touch.x, e.clientY - touch.y) > 8 && this.end(!1);
    }, !0), window.addEventListener("pointerup", (e) => {
      this.workTouch54?.id === e.pointerId && this.end(!1);
    }, !0), window.addEventListener("pointercancel", () => {
      this.workTouch54 = null;
    }), window.addEventListener("keydown", (e) => {
      this.worker54 && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code) && this.end(!1);
    }, !0), window.addEventListener("pagehide", () => {
      this.worker54 && this.end(!1);
    });
  }
  begin54(shot) {
    this.active = !0, this.stage.lookAt = this.target, this.stage.selectCam = shot, this.stage.snapCamera(), this.back.hidden = !1, this.back.parentElement.classList.add("camp-train-watching"), this.back.focus({ preventScroll: !0 });
    let h = this.game.world.hero;
    this.originX = h.x, this.originZ = h.z;
  }
  aim() {
    let engine = this.rail.engine.position, car = this.rail.wagons[0].position;
    this.target.x = engine.x * 0.53 + car.x * 0.47, this.target.z = engine.z * 0.53 + car.z * 0.47;
    let d = RailLogic.visual(this.game), lift = this.rail.freightLift32;
    if (d?.furniture && lift?.rig.visible) {
      let track = cedarMove((d.elapsed / 30 - 0.39) / 0.09);
      this.target.x += (lift.rig.position.x - this.target.x) * track * 0.91, this.target.z += (lift.rig.position.z - this.target.z) * track * 0.91;
    }
  }
  start() {
    let run = RailLogic.visual(this.game);
    return this.active || this.blocked() || !run?.cargo || !this.rail.engine?.visible || !this.rail.root.visible ? !1 : (this.run = run.trips, this.aim(), this.back.textContent = estateWords("Вернуться к герою", "Back to hero"), this.begin54(this.shot), !0);
  }
  tick() {
    if (!this.active) return;
    let w = this.worker54;
    if (w) {
      let hero = this.game.world.hero;
      this.blocked() || !this.game.workers.list.includes(w) || this.stage.lookAt !== this.target || this.stage.selectCam !== this.workShot54 || this.game.passenger39?.aboard || this.game.hearthView36 || this.game.bookLook37 || this.game.uf || HarborLogic.sailing(this.game) || Math.hypot(hero.x - this.originX, hero.z - this.originZ) > 0.25 ? this.end(!1) : this.aimWorker54();
      return;
    }
    let d = RailLogic.visual(this.game), h = this.game.world.hero;
    if (this.blocked() || !d?.cargo || d.trips !== this.run || !this.rail.engine?.visible || this.stage.lookAt !== this.target || Math.hypot(h.x - this.originX, h.z - this.originZ) > 0.25) {
      this.end(!1);
      return;
    }
    this.aim();
  }
  end(focus) {
    if (!this.active) return;
    this.active = !1, this.stage.lookAt === this.target && (this.stage.lookAt = null);
    let worker = this.worker54;
    (this.stage.selectCam === this.shot || this.stage.selectCam === this.workShot54) && (this.stage.selectCam = null), worker && (this.worker54 = null, this.workTouch54 = null, this.workNote54 = null, this.back.classList.remove("watch-worker54"), this.back.parentElement.classList.remove("watching-worker54"), this.back.removeAttribute("aria-label"), this.back.removeAttribute("title"));
    let restoreFocus = focus || document.activeElement === this.back;
    if (this.stage.snapCamera(), this.back.hidden = !0, this.back.parentElement.classList.remove("camp-train-watching"), restoreFocus && (!worker || !this.blocked())) {
      let call = this.back.parentElement.querySelector(worker ? ".camp-journal-button" : "[data-telegraph-open]");
      call && !call.hidden && call.focus({ preventScroll: !0 });
    }
  }
}, RailView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.time = 0, this.retryAt = 0, this.inspectAt = 0, this.root = null, this.ready = !1, this.loading = !1, this.groundOpen = !1, this.sections = [], this.trees = [], this.wagons = [], this.update(0);
  }
  place(parent, node, x, y, z, yaw = 0) {
    return node.position.set(x, y, z), node.rotation.y = yaw, parent.add(node), node;
  }
  beam(parent, a, b, width, height, color) {
    let dx2 = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], length = Math.hypot(dx2, dy, dz), object = new Ft(this.cube, pn(color));
    return object.scale.set(width, height, length), object.quaternion.setFromUnitVectors(this.forward, new T(dx2 / length, dy / length, dz / length)), object.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), object.castShadow = object.receiveShadow = !0, parent.add(object), object;
  }
  timber(parent, x, y, z, w, h, d, color, yaw = 0) {
    let object = new Ft(this.cube, pn(color));
    return object.scale.set(w, h, d), object.castShadow = object.receiveShadow = !0, this.place(parent, object, x, y, z, yaw);
  }
  openGround(d) {
    let w = this.game.world;
    if (d.stage >= 1 && !this.groundOpen && (this.groundOpen = !0, w.areas.some((a) => a.id === "rail_trestle") || w.areas.push(
      { id: "rail_trestle", x0: -63, x1: -56.8, z0: -31.2, z1: -27.1 },
      { id: "rail_cedar", x0: -80.4, x1: -61.35, z0: -39.5, z1: -22.2 }
    )), d.stage >= 2 && !this.depotSolid) {
      this.depotSolid = !0;
      for (let x of [-67, -65.25, -63.5]) w.addObstacle({ x, z: -24.75, r: 1.12 });
    }
    if (d.stage === 3 && !this.lodgeSolid && LodgeLogic.visual(this.game)?.stage >= 1) {
      this.lodgeSolid = !0;
      for (let x of [-79.22, -77.55, -75.88]) w.addObstacle({ x, z: -26.65, r: 1.12 });
    }
  }
  terrain() {
    let mat = new _s({ color: 16777215 });
    this.waterClock = { value: 0 }, this.cedarSpans77 = { value: 0 }, mat.onBeforeCompile = (shader) => {
      shader.uniforms.cedarClock = this.waterClock, shader.uniforms.cedarSpans77 = this.cedarSpans77, campWaterBind76(this, shader), shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 cedarP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
cedarP=(modelMatrix*vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 cedarP;
        uniform float cedarClock;uniform float cedarSpans77;
        ${campWaterGLSL76}
        float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float rn(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(rh(q),rh(q+vec2(1,0)),f.x),mix(rh(q+vec2(0,1)),rh(q+vec2(1)),f.x),f.y);}
        float rp(vec2 v,vec2 a,vec2 b){vec2 d=b-a;return length(v-a-d*clamp(dot(v-a,d)/dot(d,d),0.,1.));}
      `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 p=cedarP;
        float n=rn(p*.39),f=rn(p*2.1);
        vec2 bounds=abs(p-vec2(-70.,-32.))-vec2(17.7,13.1);
        if(max(bounds.x,bounds.y)>n*1.35-.40)discard;
        float bankX=-59.75+.55*sin((p.y+29.15)*.35)+.19*sin((p.y+29.15)*.9);
        float bank=abs(p.x-bankX)-1.65+.19*f;
        float rail=-29.4-3.42*smoothstep(0.,1.,(-p.x-64.)/9.)+.56*smoothstep(0.,1.,(p.x+55.)/7.);
        float ballast=abs(p.y-rail);
        float trail=rp(p,vec2(-55.7,-28.5),vec2(-63.6,-27.8));
        trail=min(trail,rp(p,vec2(-64.,-27.7),vec2(-74.5,-25.2)));
        trail=min(trail,rp(p,vec2(-68.,-29.1),vec2(-71.4,-35.4)));
        vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+f*.32);
        vec3 earth=mix(vec3(.45,.31,.16),vec3(.62,.47,.26),n*.45+f*.55);
        vec3 land=mix(earth,grass,smoothstep(.46,.95,trail+.15*f));
        vec3 stone=mix(vec3(.26,.245,.19),vec3(.49,.46,.34),rn(p*10.)*.66+f*.34);
        land=mix(stone,land,smoothstep(.78,1.07,ballast+f*.2));
        vec3 shoal=mix(vec3(.46,.40,.24),vec3(.60,.55,.36),f);
        land=mix(shoal,land,smoothstep(.08,.95,bank));
        float waterFootprint=max(length(dFdx(p)),length(dFdy(p)));
        vec3 water=land;
        if(bank<.12){
          float bend=.55*.35*cos((p.y+29.15)*.35)+.19*.9*cos((p.y+29.15)*.9);
          vec2 axis=normalize(vec2(bend,1.));
          water=llWater76(p,vec2(p.y,bankX-p.x),axis,cedarClock,-bank,n,f,.043,waterFootprint);
          if(abs(p.y+28.945)<3.7&&cedarSpans77>.5){
            float foam=0.;
            for(int j=0;j<4;j++){
              if(float(j)>=cedarSpans77)break;
              float x=-58.72-float(j)*1.25;
              foam=max(foam,llWaterPost77(p,vec2(x,-30.37),axis,.10,cedarClock));
              foam=max(foam,llWaterPost77(p,vec2(x,-27.52),axis,.10,cedarClock));
            }
            water=llWaterFoam77(water,foam*smoothstep(.01,.16,-bank));
          }
        }
        vec4 diffuseColor=vec4(mix(water,llWaterWet199(land,bank,f,p,waterFootprint),smoothstep(-.03,.12,bank)),1.);
      `);
    }, mat.customProgramCacheKey = () => "cedar-rail-ground-water77";
    let ground = new Ft(new Zi(38, 29).rotateX(-Math.PI / 2), mat);
    ground.receiveShadow = !0, this.place(this.root, ground, -70, 0.043, -32);
    let forest = new rt(), pines = [
      [-82.5, -22.35],
      [-80.9, -20.2],
      [-76.4, -18.1],
      [-70.9, -19],
      [-66.2, -17.9],
      [-61.5, -20.1],
      [-82.6, -27.1],
      [-83.1, -31.4],
      [-82.6, -36.3],
      [-80.5, -41.2],
      [-76.8, -42.1],
      [-72.4, -41.4],
      [-68.1, -41.5],
      [-64.9, -40.9],
      [-61.8, -42.7]
    ].map(([x, z], i) => ({ x, z, rot: i * 2.17, s: 0.75 + i % 3 * 0.13 }));
    forest.add(Zu(pines.filter((p) => p.x > -81), "rail-border-pines")), this.westPines = Zu(pines.filter((p) => p.x <= -81), "rail-west-pines"), this.root.add(this.westPines);
    let rocks = [
      [-59.4, -23.5, 0.44],
      [-59.8, -24, 0.25],
      [-60.2, -33.1, 0.35],
      [-60.5, -33.4, 0.26],
      [-58.7, -37.3, 0.64],
      [-58.3, -37.6, 0.28],
      [-79.5, -23.1, 0.86],
      [-77.8, -37.9, 0.53],
      [-68.8, -38.2, 0.42]
    ], stone = new qi(1, 0);
    rocks.forEach(([x, z, r], i) => {
      let mesh = new Ft(stone, pn(["#8a8972", "#a7a186", "#869079"][i % 3]));
      mesh.scale.set(r, r * 0.62, r * 1.35), mesh.castShadow = mesh.receiveShadow = !0, this.place(forest, mesh, x, 0.05, z, i * 1.2);
    }), this.root.add(forest), Kr(forest, { ns: "rail-creek", minGroup: 2 });
    let matrix = new vt(), names = ["settlement-pines", "river-pines", "spruce_edge", "oak_edge", "spruces_forest", "pines_forest"];
    this.stage.scene.traverse((o) => {
      if (!o.isInstancedMesh || !names.includes(o.name)) return;
      let touched = !1;
      for (let i = 0; i < o.instanceMatrix.count; i++) {
        o.getMatrixAt(i, matrix);
        let x = matrix.elements[12], z = matrix.elements[14];
        x < -57 && x > -81 && z < -21.9 && z > -40.5 && (matrix.elements[13] = -25, o.setMatrixAt(i, matrix), touched = !0);
      }
      touched && (o.instanceMatrix.needsUpdate = !0, o.computeBoundingSphere());
    });
  }
  trackZ(x) {
    return campCedarTrackZ171(x);
  }
  trackPoint(x, offset = 0) {
    let z = this.trackZ(x), slope = (this.trackZ(x + 0.025) - this.trackZ(x - 0.025)) / 0.05, inv = 1 / Math.hypot(1, slope);
    return { x: x - slope * inv * offset, z: z + inv * offset, yaw: Math.atan2(-inv, -slope * inv) };
  }
  buildTrack() {
    let staticTrack = new rt(), palette = ["#73533d", "#886749", "#806047", "#936f4e"];
    this.root.add(staticTrack);
    for (let i = 0; i < 4; i++) {
      let group = new rt();
      group.name = "trestle-span-" + (i + 1), this.root.add(group), this.sections.push(group);
    }
    this.profile = [];
    let distance = 0, previous = null, start = -48.5, end = -79.7, segments = 77;
    for (let i = 0; i <= segments; i++) {
      let x = start + (end - start) * i / segments, p = this.trackPoint(x);
      previous && (distance += Math.hypot(x - previous.x, p.z - previous.z)), this.profile.push({ ...p, distance }), previous = p;
    }
    let cuts = [-57.5, -58.75, -60, -61.25, -62.5], way = campRailCedarRows177(this, start, end, cuts), ends = [start, ...cuts, end];
    for (let i = 0; i < ends.length - 1; i++) {
      let slice = way.filter((r) => r.u <= ends[i] + 1e-9 && r.u >= ends[i + 1] - 1e-9), span = i >= 1 && i <= 4;
      campRailBuild177(span ? this.sections[i - 1] : staticTrack, slice, "rail-cedar177-" + i, { bed: !span });
    }
    for (let i = 0; i < 4; i++) {
      let section = this.sections[i], east = -57.5 - i * 1.25, west = east - 1.25;
      for (let j = 0; j < 5; j++)
        this.timber(section, east - (j + 0.5) * 0.25, 0.092, -28.07, 0.236, 0.086, 0.97, palette[(i + j) % 4]);
      for (let z of [-30.37, -27.52]) {
        this.timber(section, east - 0.625, 0.122, z, 1.31, 0.18, 0.17, "#745339");
        let height = z > -28 ? 0.85 : 0.43;
        this.timber(section, west + 0.03, height / 2, z, 0.13, height, 0.13, "#7f5b40"), this.beam(section, [east - 0.04, height, z], [west + 0.03, height, z], 0.095, 0.075, "#bd9060"), this.beam(section, [east - 0.04, 0.18, z], [west + 0.03, height - 0.035, z], 0.069, 0.068, "#987046"), this.timber(section, west + 0.03, 0.33, z, 0.153, 0.071, 0.153, "#5c6258");
      }
      Kr(section, { ns: "rail-span", minGroup: 2 });
    }
    for (let x of [start - 0.02, end + 0.02]) {
      let p = this.trackPoint(x), buffer = new rt();
      this.root.add(buffer), x < -65 ? this.westBuffer = buffer : this.eastBuffer = buffer, this.timber(buffer, x, 0.39, p.z, 1.42, 0.23, 0.14, "#885f3b", p.yaw);
      for (let side of [-0.52, 0.52]) {
        let a = this.trackPoint(x, side), b = this.trackPoint(x + (x < -65 ? 0.53 : -0.53), side);
        this.beam(buffer, [a.x, 0.42, a.z], [b.x, 0.13, b.z], 0.11, 0.13, "#6a6252");
      }
      Kr(buffer, { ns: "rail-buffer", minGroup: 2 });
    }
    Kr(staticTrack, { ns: "rail-permanent-way", minGroup: 2 });
  }
  stationDetails() {
    let fixtures = new rt();
    this.root.add(fixtures);
    for (let [x, z] of [[-55.5, -27.95], [-75.4, -34.5]]) {
      let count = x < -65 ? 11 : 6;
      for (let i = 0; i < count; i++) this.timber(
        fixtures,
        x + (i - (count - 1) / 2) * 0.27,
        0.135,
        z,
        0.26,
        0.2,
        1.1,
        i % 2 ? "#9e7853" : "#af875c"
      );
    }
    for (let x of [-55.98, -55.06]) this.timber(fixtures, x, 0.36, -27.13, 0.1, 0.63, 0.1, "#72593d");
    this.timber(fixtures, -55.52, 0.6, -27.13, 1.18, 0.22, 0.095, "#987448"), this.timber(fixtures, -56.75, 1.08, -30.57, 0.12, 2.1, 0.12, "#946b43"), this.timber(fixtures, -56.75, 0.86, -30.57, 0.145, 0.16, 0.145, "#625a49"), this.place(fixtures, Ke(0.09, 0.18, 0.21, "#535c52", 9), -56.75, 2.17, -30.57), Kr(fixtures, { ns: "rail-yard-fittings", minGroup: 2 }), this.signal = this.place(this.root, new rt(), -56.75, 1.86, -30.57), this.timber(this.signal, 0.2, 0, 0, 0.59, 0.11, 0.075, "#9c4939"), this.timber(this.signal, 0.37, 0, 0.04, 0.09, 0.12, 0.027, "#e4d6b3"), Kr(this.signal, { ns: "rail-semaphore", minGroup: 2 });
    let counter = this.place(this.root, new rt(), -55.46, 0.235, -27.84);
    for (let x of [-0.3, 0.3]) for (let z of [-0.16, 0.16])
      this.timber(counter, x, 0.15, z, 0.073, 0.3, 0.078, "#775039");
    this.timber(counter, 0, 0.33, 0, 0.81, 0.08, 0.45, "#a97d50"), this.timber(counter, -0.1, 0.5, 0, 0.41, 0.24, 0.29, "#745840");
    for (let x of [-0.23, 0.03]) this.timber(counter, x, 0.5, 0, 0.041, 0.253, 0.301, "#60665c");
    this.timber(counter, -0.1, 0.63, 6e-3, 0.45, 0.053, 0.32, "#ad8960"), this.timber(counter, -0.1, 0.52, 0.154, 0.055, 0.077, 0.016, "#d2ad62"), Kr(counter, { ns: "rail-freight-counter", minGroup: 2 }), this.takings = this.place(this.root, new rt(), -55.2, 0.6, -27.84);
    for (let i = 0; i < 5; i++) this.place(
      this.takings,
      Ke(0.073, 0.073, 0.028, "#d9aa50", 9),
      i % 2 * 0.085,
      i < 3 ? 0.016 + i * 0.026 : 0.016 + (i - 3) * 0.027,
      i % 2 * 0.075
    );
    Kr(this.takings, { ns: "rail-fares", minGroup: 2 }), this.depotWorks = new rt(), this.root.add(this.depotWorks);
    for (let x of [-67.4, -63.1]) for (let z of [-23.9, -26.05])
      this.timber(this.depotWorks, x, 0.29, z, 0.13, 0.52, 0.14, "#a47e50"), this.timber(this.depotWorks, x, 0.5, z, 0.142, 0.085, 0.145, "#d4ac72");
    Kr(this.depotWorks, { ns: "rail-depot-pegs", minGroup: 2 }), this.siteCargo = this.place(this.root, new rt(), -65.8, 0, -26.52);
    for (let i = 0; i < 4; i++) this.log(
      this.siteCargo,
      0,
      0.17 + (i === 3 ? 0.23 : 0),
      i === 3 ? 0 : (i - 1) * 0.26,
      1.45,
      0.146,
      Math.PI / 2
    );
    Kr(this.siteCargo, { ns: "rail-depot-timber", minGroup: 2 }), this.bridgeCargo = this.place(this.root, new rt(), -56.74, 0, -26.95);
    for (let i = 0; i < 4; i++) this.timber(
      this.bridgeCargo,
      0,
      0.14 + i * 0.115,
      0,
      1.3,
      0.115,
      0.29,
      i % 2 ? "#9d7149" : "#ad8758",
      i % 2 * 0.016
    );
    Kr(this.bridgeCargo, { ns: "rail-head-timber", minGroup: 2 }), this.stockCrib = cedarStack(this), this.railMedia = window.matchMedia("(prefers-reduced-motion: reduce)"), this.hoists = [new CedarDerrick(this, -73.6), new CedarDerrick(this, -70.76)];
    for (let crane of this.hoists)
      crane.base.visible = !1, crane.bundle.visible = !1;
    this.signalClear = new _s({ color: "#9ad99a", emissive: "#519b60", emissiveIntensity: 0.54 }), this.signalStop = new _s({ color: "#a84d38", emissive: "#662c1c", emissiveIntensity: 0.21 });
    let casing = Ke(0.135, 0.139, 0.16, "#54564c", 10);
    casing.rotation.x = Math.PI / 2, this.place(this.signal, casing, -0.07, -0.18, 0.04), casing.rotation.x = Math.PI / 2, this.signalLamp = this.place(this.signal, new Ft(new qi(0.099, 1), this.signalStop), -0.07, -0.18, 0.145), this.signalLamp.scale.z = 0.44;
  }
  log(parent, x, y, z, length, r, yaw = 0) {
    let bundle = this.place(parent, new rt(), x, y, z, yaw), bark = Ke(r * 0.96, r, length, "#926344", 8);
    bark.rotation.x = Math.PI / 2, bundle.add(bark);
    for (let end of [-1, 1]) {
      let face = Ke(r * 0.86, r * 0.87, 0.012, "#d7a36c", 8);
      face.rotation.x = Math.PI / 2, face.position.z = end * (length / 2 + 3e-3), bundle.add(face);
    }
  }
  reveal() {
    this.root = new EstateSceneGroup(), this.root.name = "cedar-railway", this.stage.scene.add(this.root), this.cube = new Mi(), this.forward = new T(0, 0, 1), this.terrain(), this.buildTrack(), this.stationDetails();
  }
  async load() {
    this.loading = !0;
    try {
      let look = a1[this.game.heroKind] || a1.forester, [loco, wagon, depot, cedar, worker] = await Promise.all(
        ["q:TimberLocomotive", "q:LogWagon", "q:RailDepot", "q:CedarTree", look.key].map((key) => Xe(key))
      ), model = (asset, parent) => {
        let node = asset.scene.clone(!0);
        return node.traverse((mesh) => {
          mesh.isMesh && (mesh.castShadow = mesh.receiveShadow = !0);
        }), parent.add(node), node;
      };
      this.depot = model(depot, this.root), this.depot.position.set(-65.25, 0.047, -24.75), this.depot.rotation.y = 0.27, this.depotExtension = [], this.depot.traverse((n) => {
        n.name.startsWith("s2_") && this.depotExtension.push(n);
      }), this.engine = model(loco, this.root), this.loads = [];
      for (let i = 0; i < 2; i++) {
        let car = model(wagon, this.root);
        this.wagons.push(car);
        let load = new rt();
        car.add(load);
        for (let [x, y] of [[-0.3, 0.835], [0, 0.835], [0.3, 0.835], [0.04, 1.08]])
          this.log(load, x, y, 0, 2.16, 0.157);
        for (let z of [-0.68, 0.68])
          this.beam(load, [-0.455, 0.85, z], [-0.09, 1.23, z], 0.031, 0.031, "#c9ad79"), this.beam(load, [-0.09, 1.23, z], [0.456, 0.85, z], 0.031, 0.031, "#c9ad79");
        Kr(load, { ns: "rail-cedar-load", minGroup: 2 }), this.loads.push(load);
      }
      RailLogic.trees.forEach((point, i) => {
        let crown = model(cedar, this.root);
        cedarCrownSight(this, crown);
        let scale = [1.04, 0.95, 1.14, 1.02][i];
        crown.position.set(point.x, 0.046, point.z), crown.rotation.y = [0.16, 1.17, -0.72, 2.06][i];
        let stump = new rt();
        this.place(this.root, stump, point.x, 0.04, point.z), this.place(stump, Ke(0.22, 0.32, 0.4, "#875c41", 9), 0, 0.19, 0), this.place(stump, Ke(0.223, 0.221, 0.025, "#cfa271", 9), 0, 0.4, 0), Kr(stump, { ns: "rail-cedar-stump", minGroup: 2 }), this.trees.push({ crown, stump, scale });
      }), this.crewAsset = worker, this.crewLook = look, this.worker = new _n(worker, { ...look.palette, Shirt: "#6a7552", Hat: "#97683f" }, look.height, !1, { hide: look.hide }), this.worker.root.add(ui(0.33, 0.25)), this.root.add(this.worker.root), this.nextGesture = 0, this.gear = [cedarArticulate(this.engine, "engine"), ...this.wagons.map((car) => cedarArticulate(car, "wagon"))], this.exhaust = new CedarExhaust(this), this.ready = !0, this.update(0);
    } catch (error) {
      this.retryAt = this.time + 10, console.warn("Cedar railway models", error);
    } finally {
      this.loading = !1;
    }
  }
  placeOnTrack(node, distance) {
    let path = this.profile, last = path.length - 1, lo2 = 0, hi2 = last;
    for (; hi2 - lo2 > 1; ) {
      let mid = lo2 + hi2 >> 1;
      path[mid].distance < distance ? lo2 = mid : hi2 = mid;
    }
    let a = path[lo2], b = path[hi2], t = Math.max(0, Math.min(1, (distance - a.distance) / (b.distance - a.distance)));
    node.position.set(a.x + (b.x - a.x) * t, 0.25, a.z + (b.z - a.z) * t), node.rotation.y = a.yaw + (b.yaw - a.yaw) * t;
  }
  markLodge() {
    let pegs = new rt();
    this.root.add(pegs);
    for (let x of [-79.95, -75.12]) for (let z of [-27.72, -24.79])
      this.timber(pegs, x, 0.32, z, 0.11, 0.58, 0.12, "#9a7453"), this.timber(pegs, x, 0.55, z, 0.125, 0.076, 0.135, "#d5b281");
    Kr(pegs, { ns: "rail-guest-site", minGroup: 2 }), this.lodgePegs = pegs, this.lodgeMaterials = new rt(), this.root.add(this.lodgeMaterials);
    for (let i = 0; i < 5; i++) this.timber(
      this.lodgeMaterials,
      -77.45,
      0.12 + i * 0.1,
      -25.04,
      2.09,
      0.1,
      0.25,
      i % 2 ? "#9c7050" : "#b3845b",
      0.03 * (i % 2)
    );
    Kr(this.lodgeMaterials, { ns: "rail-guest-stock", minGroup: 2 });
  }
  async loadLodge() {
    this.lodgeLoading = !0;
    try {
      let [building, table, chair] = await Promise.all(["q:CedarLodge", "q:OakTable", "q:PaddedChair"].map((id2) => Xe(id2))), place = (source, x, y, z, yaw = 0) => {
        let group = source.scene.clone(!0);
        return group.traverse((n) => {
          n.isMesh && (n.castShadow = n.receiveShadow = !0);
        }), this.place(this.root, group, x, y, z, yaw);
      };
      this.lodge = place(building, -77.55, 0.045, -26.35), this.lodgePhases = [], this.lodge.traverse((node) => {
        let phase = /^s([123])_/.exec(node.name);
        phase && this.lodgePhases.push({ node, phase: Number(phase[1]) });
      }), this.guestTable = place(table, -79.1, 0.485, -24.92, 0.04), this.guestChair = place(chair, -76, 0.485, -24.9, -0.36), this.guests = [], this.guestArrivals = [], this.lodgeReady = !0, this.update(0);
    } catch (error) {
      this.lodgeRetryAt = this.time + 10, console.warn("Cedar guest lodge", error);
    } finally {
      this.lodgeLoading = !1;
    }
  }
  guestActor(index) {
    let look = this.crewLook, shirts = ["#597783", "#8e6452", "#6e8352", "#9a8354"], hats = ["#70513a", "#a78b52", "#756743", "#67685b"], actor = new _n(
      this.crewAsset,
      { ...look.palette, Shirt: shirts[index], Hat: hats[index] },
      look.height * (index % 2 ? 0.97 : 1.02),
      !1,
      { hide: look.hide }
    );
    return actor.root.add(ui(0.3, 0.23)), this.root.add(actor.root), actor;
  }
  guestHouse(d, dt) {
    if (this.lodgePegs || this.markLodge(), this.lodgePegs.visible = d.stage === 0, this.lodgeMaterials.visible = d.stage === 0 && d.beams > 0, !this.lodgeReady) {
      !this.lodgeLoading && this.time >= (this.lodgeRetryAt || 0) && this.loadLodge();
      return;
    }
    this.lodge.visible = d.stage >= 1, this.lodgePhases.forEach(({ node, phase }) => node.visible = phase <= d.stage), this.guestTable.visible = d.table, this.guestChair.visible = d.chair;
    let spots = [
      [-78.53, -24.86, 0.485, -1.44],
      [-76.55, -23.94, 0.047, 2.7],
      [-78.35, -23.31, 0.047, 1.7],
      [-75.73, -23.52, 0.047, -2.5]
    ];
    for (; this.guests.length < d.guests; ) {
      let i = this.guests.length;
      this.guests.push(this.guestActor(i)), this.guestArrivals[i] = this.lastGuestCount == null ? -30 : this.time;
    }
    this.lastGuestCount = d.guests, this.guests.forEach((actor, i) => {
      if (actor.root.visible = i < d.guests, !actor.root.visible) return;
      let [endX, endZ, h, yaw] = spots[i], walk = Math.min(1, (this.time - this.guestArrivals[i]) / 7), onPorch = Math.max(0, (walk - 0.86) / 0.14), x = -65.1 + (endX + 65.1) * walk, z = -27.8 + (endZ + 27.8) * walk + 1.16 * Math.sin(Math.PI * walk);
      actor.root.position.set(x, 0.047 + (h - 0.047) * onPorch, z), actor.body.rotation.y = walk < 1 ? -1.37 : yaw, actor.play(walk < 1 ? "Walk" : "Idle"), actor.mixer.update(Math.min(dt, 0.12));
    });
  }
  extendFactoryTrack() {
    let group = new rt();
    this.root.add(group), this.westBuffer.visible = !1;
    let last = this.profile[this.profile.length - 1];
    for (let n = 1; n <= 26; n++) {
      let p = this.trackPoint(-79.7 - n * 0.43), distance = last.distance + Math.hypot(p.x - last.x, p.z - last.z);
      last = { ...p, distance }, this.profile.push(last);
    }
    this.timber(group, last.x, 0.34, last.z, 1.51, 0.2, 0.16, "#946849", last.yaw);
    let path = campRailCedarRows177(this, -79.7, last.x), offset = this.profile[this.profile.length - 27].distance;
    path.forEach((r) => r.d += offset), campRailBuild177(group, path, "rail-factory177"), this.factoryTrack = !0;
  }
  async loadVan() {
    this.vanLoading = !0;
    try {
      let source = await Xe("q:FurnitureVan");
      this.van = source.scene.clone(!0), this.van.traverse((m) => {
        m.isMesh && (m.castShadow = m.receiveShadow = !0);
      }), this.root.add(this.van);
    } catch (e) {
      console.warn("Furniture van", e), this.vanRetry = this.time + 10;
    } finally {
      this.vanLoading = !1;
    }
  }
  rollingStock(d, works) {
    cedarRailStep(this, d, works);
  }
  update(dt) {
    if (this.time += dt, !this.unlocked) {
      if (this.time < this.inspectAt || (this.inspectAt = this.time + 0.26, !RailLogic.visual(this.game))) return;
      this.unlocked = !0;
    }
    let d = RailLogic.visual(this.game);
    if (!d) return;
    this.openGround(d);
    let hero = this.game.world.hero, works = FactoryLogic.visual(this.game), near = hero.x > (works ? -104 : -91) && hero.x < -37 && Math.abs(hero.z + 30.5) < 19.5;
    if (!this.root) {
      if (!near) return;
      this.reveal();
    }
    if (this.root.visible = near, !near) return;
    this.westPines.visible = !works, works?.stage > 0 && !this.factoryTrack && this.extendFactoryTrack(), campWaterTick76(this, this.time);
    let fund = d.paid, spans = d.stage > 0 ? 4 : Math.min(3, Math.floor(Math.min(fund.beams / 16, fund.brackets / 6) * 4 + 0.04));
    if (this.sections.forEach((section, i) => section.visible = i < spans), this.cedarSpans77.value = spans, this.depotWorks.visible = d.stage === 1, this.siteCargo.visible = (d.stage === 1 || d.stage === 2) && fund.cedar > 0, this.bridgeCargo.visible = d.stage === 0 && (fund.beams > 0 || fund.brackets > 0), this.takings.visible = d.bank > 0, campDrawRange67(this.stockCrib.mesh.geometry, this.stockCrib.ends[Math.min(18, d.stock)] || 0), this.stockCrib.mesh.visible = d.stock > 0, !this.ready) {
      !this.loading && this.time >= this.retryAt && this.load();
      return;
    }
    this.depot.visible = d.stage >= 2, this.depotExtension.forEach((n) => n.visible = d.stage >= 3), this.rollingStock(d, works), campTrainBrake(this, d);
    for (let i = 0; i < this.trees.length; i++) {
      let tree = this.trees[i], remaining = d.trees[i], age = Math.max(0, 60 - remaining), falling = remaining > 0 && age < 0.48, growth = Math.max(0, 1 - remaining / 8);
      tree.crown.visible = falling || growth > 0, tree.stump.visible = remaining > 0, tree.crown.scale.setScalar(tree.scale * (falling ? 1 : Math.max(1e-3, growth))), tree.crown.rotation.z = falling ? Math.min(1.46, age * age * 7) : 0;
    }
    if (this.worker.root.visible = d.stage >= 2 && d.crew, this.worker.root.visible) {
      let point = RailLogic.trees[Math.max(0, d.crewTree) % RailLogic.trees.length];
      this.worker.root.position.set(point.x + 0.87, 0.05, point.z + 0.49), this.worker.body.rotation.y = -2.1, this.time >= this.nextGesture && (this.worker.once("PickUp", "Idle"), this.nextGesture = this.time + 2.35), this.worker.mixer.update(Math.min(dt, 0.12));
    }
    if (d.stage === 3) {
      let lodge = LodgeLogic.visual(this.game);
      lodge && this.guestHouse(lodge, dt);
    }
  }
}, worksAssemblyBands = { buffet: [[1152, 1], [252, 2], [84, 3], [336, 11], [336, 12], [84, 3], [168, 5], [336, 6], [1548, 13], [1548, 14], [252, 8], [330, 9]], desk: [[2112, 1], [84, 2], [336, 4], [84, 2], [336, 4], [84, 2], [252, 5], [252, 8], [504, 6], [132, 8], [372, 9]], chair: [[252, 1], [84, 6], [168, 8], [252, 1], [84, 6], [168, 8], [252, 3], [486, 8], [402, 6], [168, 8]], secretary: [[1152, 1], [84, 3], [252, 2], [1512, 4], [84, 3], [168, 5], [84, 6], [84, 8], [84, 6], [84, 8], [840, 6], [108, 8], [168, 6], [1374, 9]] };
function worksKit(source, id2) {
  let obj = source.clone(!0), spec = worksAssemblyBands[id2], clock = { value: 1 }, quiet = { value: 0 };
  return obj.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.geometry.index) return;
    let src = mesh.geometry, seq = src.index.array, end = spec.reduce((n, s) => n + s[0], 0);
    if (seq.length !== end) return;
    let geo = src.clone(), bands = new Float32Array(geo.getAttribute("position").count), pos = 0;
    for (let [size, band] of spec)
      for (let k = 0; k < size; k++) bands[seq[pos++]] = band;
    geo.setAttribute("worksBand", new ce(bands, 1)), mesh.geometry = geo;
    let shade = (mat) => (mat.onBeforeCompile = (sh2) => {
      sh2.uniforms.jobClock = clock, sh2.uniforms.jobQuiet = quiet, sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
          attribute float worksBand;uniform float jobClock;uniform float jobQuiet;varying float fitting;
          float bandStart(float b){
            if (b>12.5) return .705+.041*(b-13.);
            if (b>10.5) return .365+.042*(b-11.);
            return b<1.5?.105:b<2.5?.173:b<3.5?.25:b<4.5?.367:b<5.5?.482:b<6.5?.570:b<7.5?.67:b<8.5?.835:.925;
          }
          float fittingAt(float b){return smoothstep(bandStart(b),bandStart(b)+.075,jobClock);}
          float hingeAngle(float b){return (b==11.||b==13.?-1.:1.)*(1.-fittingAt(b))*1.06*(1.-jobQuiet);}
          vec2 hingeTurn(vec2 p,float a){return vec2(cos(a)*p.x+sin(a)*p.y,-sin(a)*p.x+cos(a)*p.y);}
        `).replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
          if(worksBand>10.5)objectNormal.xz=hingeTurn(objectNormal.xz,hingeAngle(worksBand));
        `).replace("#include <begin_vertex>", `#include <begin_vertex>
          fitting=step(bandStart(worksBand)-.0001,jobClock);
          if(worksBand>10.5){
            bool leftDoor=worksBand==11.||worksBand==13.;
            vec2 pivot=vec2(leftDoor?-.695:.695,worksBand<12.5?.272:.138);
            transformed.xz=pivot+hingeTurn(position.xz-pivot,hingeAngle(worksBand));
          }else{
            float slide=(1.-fittingAt(worksBand))*(1.-jobQuiet);
            if(worksBand==4.)transformed.z+=slide*.45;
            else {transformed.y+=slide*(worksBand<3.?.17:.39); transformed.x-=slide*.09;}
          }
        `), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
varying float fitting;`).replace("void main() {", `void main() {
 if(fitting<.5)discard;`);
    }, mat.customProgramCacheKey = () => "works-piece-joints-1", mat);
    mesh.material = shade(mesh.material.clone()), mesh.customDepthMaterial = shade(new Gx({ depthPacking: Vf })), mesh.castShadow = mesh.receiveShadow = !0;
  }), { obj, clock, quiet };
}
function worksVeneerInlay(market, y, z) {
  let m = new CampTimberBatch(), dark = market === "export";
  m.box(0, y, z, 1.47, 0.08, 0.012, dark ? "#513c32" : "#b1824f");
  for (let i = -2; i <= 2; i++) for (let side of [-1, 1]) {
    let x = i * 0.252 + side * 0.045;
    m.box(x, y + (dark ? 0.02 : 0), z + 0.01, 0.099, 0.016, 9e-3, dark ? "#e3bd7a" : "#f0d094", side * 0.42), dark && m.box(x, y - 0.02, z + 0.01, 0.099, 0.015, 9e-3, "#d7ae73", -side * 0.42);
  }
  return m.mesh(dark ? "walnut-diamond-marquetry" : "honey-chevron-marquetry");
}
var WorksAssemblyBench = class {
  constructor(v, site = null) {
    this.view = v, this.kits = {}, this.reduced = matchMedia("(prefers-reduced-motion: reduce)"), this.x = site?.x ?? -84.48, this.z = site?.z ?? -30.98, this.progress = 0, this.stroke = 0, this.root = new rt(), this.root.name = "works-assembly-bench", v.place(v.root, this.root, this.x, 0.072, this.z);
    let bench = new CampTimberBatch();
    for (let x of [-0.88, 0.88]) {
      for (let z of [-0.39, 0.39]) bench.box(x, 0.164, z, 0.139, 0.32, 0.135, "#805d40");
      bench.box(x, 0.315, 0, 0.18, 0.095, 0.96, "#a78053");
    }
    for (let z of [-0.32, 0, 0.32]) bench.box(0, 0.386, z, 2.57, 0.07, 0.299, z ? "#a77b51" : "#c09260");
    bench.box(0, 0.21, -0.32, 1.9, 0.07, 0.095, "#846247"), this.root.add(bench.mesh("cabinetmaker-low-trestle")), this.add("buffet", v.buffet), this.add("desk", v.desk), this.add("chair", v.chair);
    let rough = new CampTimberBatch();
    for (let i = 0; i < 4; i++) rough.box(-0.1 + 0.04 * i, 0.46 + Math.floor(i / 2) * 0.09, -0.29 + i % 2 * 0.23, 1.88, 0.086, 0.214, i % 2 ? "#aa7851" : "#c9955d");
    this.blanks = rough.mesh("glued-cedar-blanks"), this.root.add(this.blanks);
    let tools = new CampTimberBatch();
    tools.box(0, 0.026, 0, 0.33, 0.052, 0.138, "#59615c"), tools.box(0, 0.076, 0, 0.3, 0.072, 0.125, "#98754c"), tools.box(-0.09, 0.137, 0, 0.062, 0.11, 0.074, "#775437", -0.29), tools.box(0.046, 0.102, 0, 0.038, 0.068, 0.101, "#78837b", -0.41), this.plane = tools.mesh("iron-and-beech-plane"), this.root.add(this.plane), this.hand = new T(), this.arms = riverArmPair(v.workers[0]);
    let shavings = new CampTimberBatch();
    for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) {
      let p = (n, side) => {
        let a = n * 0.65;
        return [n * 0.022 + j * 0.014, 0.037 * Math.sin(a) + j * 0.011, 0.038 * Math.cos(a) + side * 0.012 + j * 0.035];
      };
      shavings.quad(p(i, -1), p(i + 1, -1), p(i + 1, 1), p(i, 1), j ? "#e9c182" : "#dbac71");
    }
    this.curl = shavings.mesh("plane-shaving"), this.root.add(this.curl), this.inlays = {};
    for (let market of ["local", "export"]) {
      let mark = worksVeneerInlay(market, 1.088, 0.355);
      this.root.add(mark), mark.position.y = 0.428, this.inlays[market] = mark;
    }
  }
  add(id2, src) {
    if (this.kits[id2]) return;
    let kit = worksKit(src, id2);
    this.root.add(kit.obj), kit.obj.visible = !1, this.kits[id2] = kit;
  }
  grip(arm, x, y, z) {
    if (this.view.empireBench75) {
      let point = this.view.root.localToWorld(new T(x, y, z));
      riverGrip(this.arms, arm, point.x, point.y, point.z);
    } else riverGrip(this.arms, arm, x, y, z);
  }
  update(d, dt) {
    let v = this.view, quiet = this.reduced.matches, order = d.veneerOrder;
    this.root.visible = d.stage >= 1;
    let worker = v.workers[0];
    if (worker.root.visible = this.root.visible, !this.root.visible) return;
    v.secretary && !this.kits.secretary && this.add("secretary", v.secretary);
    let job = d.job, hold = order && order.phase === "bench" ? order.id : "", product = job || hold, firstSample = !product && d.stage === 1 && d.sampleBuffet;
    firstSample && (product = "buffet"), this.progress = job ? Number.isFinite(d.empireProgress75) ? cedarUnit(d.empireProgress75) : cedarUnit(1 - (d.craftAt - meadowNow()) / (6e4 * FactoryLogic.recipes[job].minutes)) : 1, this.stroke = v.time * 0.98 % 1;
    for (let [key, kit] of Object.entries(this.kits)) {
      let show = key === product || product === "study" && (key === "desk" || key === "chair");
      kit.obj.visible = show, show && (kit.clock.value = this.progress, kit.quiet.value = quiet ? 1 : 0, kit.obj.scale.setScalar(product === "study" ? 0.84 : 1), kit.obj.position.set(key === "chair" ? 0.61 : 0, 0.428, key === "chair" ? 0.47 : 0), kit.obj.rotation.y = key === "chair" ? -0.48 : 0);
    }
    firstSample && (v.buffet.visible = !1);
    let p = this.progress, planing = !!job && p < 0.2, forward = this.stroke < 0.64;
    this.blanks.visible = planing, this.plane.visible = planing, this.curl.visible = planing && forward && !quiet;
    let cut = quiet ? 0.45 : forward ? cedarMove(this.stroke / 0.64) : 1 - cedarMove((this.stroke - 0.64) / 0.36);
    this.plane.position.set(-0.51 + 0.93 * cut, 0.595 + (forward || quiet ? 0 : 0.045 * Math.sin((this.stroke - 0.64) / 0.36 * Math.PI)), 0.037), this.curl.visible && (this.curl.position.copy(this.plane.position), this.curl.position.x += 0.085, this.curl.position.y += 0.075, this.curl.scale.setScalar(Math.sin(cut * Math.PI)));
    for (let market of ["local", "export"]) {
      let own = job ? order?.phase === "craft" : !!hold;
      this.inlays[market].visible = !!(own && order.booked && order.market === market && product === order.id && product === "buffet" && p > 0.83);
    }
    let x = this.x + (planing ? this.plane.position.x - 0.1 : job ? -0.77 : -0.96), z = this.z + (planing ? 0.47 : job ? 0.6 : 0.39);
    if (worker.root.position.set(x, 0.076, z), worker.body.rotation.y = planing ? Math.PI : 2.47, worker.body.rotation.x = quiet ? 0 : planing ? 0.1 + 0.07 * cut : job && p < 0.87 ? 0.08 + 0.045 * Math.sin(v.time * 4) : 0.02, worker.play("Idle", 0.11), quiet || worker.mixer.update(Math.min(0.13, dt)), !(!this.arms || !planing && !job || quiet))
      if (planing) {
        let y = 0.072 + this.plane.position.y + 0.11, px2 = this.x + this.plane.position.x;
        this.grip(this.arms.right, px2 - 0.1, y + 8e-3, this.z + 0.04), this.grip(this.arms.left, px2 + 0.097, y - 0.025, this.z + 0.055);
      } else {
        let y = 0.63 + Math.min(1, p) * 0.75 + 0.08 * Math.sin(v.time * 2), z3 = this.z + 0.3;
        this.grip(this.arms.left, this.x - 0.6, y, z3), this.grip(this.arms.right, this.x - 0.48, y + 0.055 + 0.044 * Math.sin(v.time * 5), z3 + 0.03);
      }
  }
};
function campAtelierSample(ctx, key) {
  let seconds = key === "payment" ? 0.86 : key === "plane" ? 0.55 : key === "rub" ? 0.34 : 0.21, b = ctx.createBuffer(1, Math.ceil(22050 * seconds), 22050), samples = b.getChannelData(0), noise = campNoise(key === "plane" ? 25301 : 15583), wood = 0, fibre = 0;
  for (let i = 0; i < samples.length; i++) {
    let t = i / 22050, x = t / seconds, n = noise();
    wood += 0.09 * (n - wood), fibre += 0.51 * (n - fibre);
    let edge = Math.min(1, t / 7e-3, (seconds - t) / 0.018);
    if (key === "payment") {
      let sum = 0;
      for (let [delay, pitch] of [[0, 610], [0.112, 762], [0.247, 918]]) {
        let k = t - delay;
        k < 0 || (sum += (Math.sin(2 * Math.PI * pitch * k) + 0.25 * Math.sin(2 * Math.PI * pitch * 2.38 * k)) * 0.19 * Math.min(1, k / 8e-3) * Math.exp(-8.5 * k));
      }
      samples[i] = sum * edge;
    } else if (key === "peg")
      samples[i] = edge * Math.exp(-37 * t) * (0.37 * wood + 0.29 * Math.sin(2 * Math.PI * 286 * t) + 0.17 * Math.sin(2 * Math.PI * 577 * t));
    else {
      let envelope = Math.sin(Math.PI * x) ** (key === "plane" ? 1.3 : 1.85), grain = 0.79 + 0.21 * Math.sin(t * (key === "plane" ? 96 : 69) + 3 * Math.sin(x * 4.2));
      samples[i] = edge * envelope * grain * (key === "plane" ? 0.63 * (fibre - wood) + 0.42 * wood : 0.27 * (fibre - wood) + 0.17 * wood);
    }
  }
  return b;
}
var campAtelierEmitter = { x: -84.48, z: -30.98 };
function campAtelierAudio(view, dt) {
  if (!view.open || dt <= 0) return;
  let d = FactoryLogic.visual(view.game);
  if (!d) return;
  let more = view.previousExportCount !== void 0 && d.exports > view.previousExportCount;
  if (view.previousExportCount = d.exports, !pt.sound || !pt.ctx || pt.ctx.state !== "running" || document.hidden) return;
  function play(id2, vol, pan, rate = 1) {
    let key = "works_" + id2;
    pt.buf.has(key) || pt.buf.set(key, campAtelierSample(pt.ctx, id2)), pt.play(key, { vol, pan, rate, group: key, gap: 0.2 });
  }
  if (more && play("payment", 0.62, 0), !d.job || !view.root?.visible || !view.bench32) {
    view.atelierBeat = null;
    return;
  }
  let beat = Math.floor(view.time * 0.98 + 0.89);
  if (beat === view.atelierBeat) return;
  let last = view.atelierBeat;
  if (view.atelierBeat = beat, last == null || beat - last > 1) return;
  let loc = campSoundPosition(view, campAtelierEmitter, 1.7, 11.3);
  if (loc.gain < 0.03) return;
  let progress = view.bench32.progress, kind = progress < 0.2 ? "plane" : progress >= 0.87 ? "rub" : "peg";
  kind === "peg" && beat % 2 === 0 || play(kind, 0.73 * loc.gain, loc.pan, 1 + (beat % 3 - 1) * 0.045);
}
var FurnitureWorksView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.time = 0, this.retryAt = 0, this.solid = 0, this.open = !1, this.origin = { x: -87, z: -37.1 }, this.update(0);
  }
  place(parent, model, x, y, z, yaw = 0) {
    return model.position.set(x, y, z), model.rotation.y = yaw, parent.add(model), model;
  }
  box(p, x, y, z, w, h, d, color) {
    return this.place(p, se(w, h, d, color, 0.023), x, y, z);
  }
  board(p, a, b, width, height, color) {
    let v = new T(...a), end = new T(...b), delta = end.sub(v), mesh = se(width, height, delta.length(), color, 0.015);
    mesh.quaternion.setFromUnitVectors(new T(0, 0, 1), delta.clone().normalize()), mesh.position.copy(v.addScaledVector(delta, 0.5)), p.add(mesh);
  }
  openYard() {
    let world = this.game.world;
    world.areas.some((a) => a.id === "furniture_works") || world.areas.push({ id: "furniture_works", x0: -99.4, x1: -78.5, z0: -41.5, z1: -21.8 }), this.open = !0;
  }
  setSolids(stage) {
    let centers = [[-89, -87.6, -86], [-84.8, -83.2, -81.9], [-94.3, -92.6, -91]];
    for (; this.solid < stage; ) {
      for (let x of centers[this.solid]) this.game.world.addObstacle({ x, z: this.origin.z, r: 1.45 });
      this.solid++;
    }
  }
  terrain() {
    let material = new _s({ color: 16777215 });
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 worksPos;`).replace("#include <begin_vertex>", `#include <begin_vertex>
worksPos=(modelMatrix*vec4(position,1.0)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 worksPos;
        float worksHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float worksNoise(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(worksHash(a),worksHash(a+vec2(1.,0.)),f.x),mix(worksHash(a+vec2(0.,1.)),worksHash(a+vec2(1.)),f.x),f.y);}
        float worksSegment(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}`), shader.fragmentShader = shader.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 p=worksPos;float n=worksNoise(p*.39),f=worksNoise(p*2.1);
        vec2 bounds=abs(p-vec2(-90.,-31.5))-vec2(12.60,11.11);
        if(max(bounds.x,bounds.y)>n*.8-.18)discard;
        float trail=worksSegment(p,vec2(-77.2,-32.),vec2(-84.,-30.1));
        trail=min(trail,worksSegment(p,vec2(-84.,-30.1),vec2(-94.4,-30.)));
        float hard=abs(p.y+32.82);
        vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+f*.32);
        vec3 soil=mix(vec3(.45,.31,.16),vec3(.62,.47,.26),n*.62+f*.38);
        vec3 land=mix(soil,grass,smoothstep(.60,1.18,trail+.20*f));
        if(p.x> -91.)land=mix(vec3(.34,.33,.26)*(.83+f*.42),land,smoothstep(.64,1.06,hard+f*.19));
        vec4 diffuseColor=vec4(land,1.);
      `);
    }, material.customProgramCacheKey = () => "furniture-ground-v1";
    let ground = new Ft(new Zi(26.2, 22.8).rotateX(-Math.PI / 2), material);
    ground.receiveShadow = !0, this.place(this.root, ground, -90, 0.054, -31.5);
    let trees = [
      [-100.7, -23.5],
      [-101, -28.5],
      [-100.4, -33.2],
      [-100.9, -38.8],
      [-97.3, -42.4],
      [-90.7, -42.8],
      [-84.4, -41.9],
      [-96.1, -20.8],
      [-90.8, -20.4],
      [-86.3, -21.4]
    ].map(([x, z], i) => ({ x, z, s: 0.82 + i % 3 * 0.11, rot: i * 1.91 }));
    this.gateTrees = Zu(trees.slice(1, 3), "works-forest-gate"), this.root.add(this.gateTrees, Zu([trees[0], ...trees.slice(3)], "works-border"));
  }
  fixtures() {
    let p = new rt();
    this.root.add(p);
    let { site, supplies, shipping } = FactoryLogic.spots;
    for (let pt2 of [site, supplies, shipping])
      for (let i = 0; i < 5; i++) this.box(p, pt2.x + (i - 2) * 0.29, 0.095, pt2.z, 0.27, 0.08, 0.78, i % 2 ? "#b69267" : "#a17d55");
    let x = site.x + 1, z = site.z - 0.72;
    for (let dx2 of [-0.44, 0.44]) this.board(p, [x + dx2, 0.08, z + 0.15], [x + dx2, 1.07, z - 0.14], 0.085, 0.085, "#6e4f38");
    let back = this.box(p, x, 0.916, z, 1.06, 0.095, 0.61, "#805f41");
    back.rotation.x = -0.23;
    let plan = this.box(p, x, 0.966, z, 0.86, 0.031, 0.43, "#88a29b");
    plan.rotation.x = -0.23;
    for (let i = 0; i < 3; i++) this.box(p, x - 0.25 + i * 0.22, 0.989, z - 0.04, 0.034, 0.03, 0.2, "#e1d4ae");
    this.box(p, x, 0.996, z + 0.068, 0.67, 0.035, 0.023, "#e1d4ae");
    let rx2 = supplies.x + 0.41, rz = supplies.z - 1.18;
    for (let dx2 of [-0.88, 0.88]) for (let dz of [-0.26, 0.26])
      this.box(p, rx2 + dx2, 0.49, rz + dz, 0.11, 0.88, 0.12, "#74553d");
    for (let y of [0.25, 0.68]) this.box(p, rx2, y, rz, 1.95, 0.09, 0.64, "#ae8557");
    this.oakPile = [];
    for (let i = 0; i < 4; i++) this.oakPile.push(this.box(this.root, rx2 - 0.05, 0.79 + i * 0.07, rz, 1.56, 0.06, 0.27, i % 2 ? "#ba9767" : "#ad8454"));
    let sx2 = shipping.x - 0.75, sz = shipping.z - 0.58;
    this.box(p, sx2, 0.18, sz, 0.78, 0.19, 0.53, "#59635b"), this.box(p, sx2 - 0.26, 0.75, sz + 0.05, 0.085, 1.1, 0.085, "#8c794e"), this.box(p, sx2, 0.99, sz + 0.05, 0.61, 0.055, 0.095, "#a88a4e"), this.place(p, Ke(0.3, 0.23, 0.045, "#c0a572", 10), sx2 + 0.18, 0.6, sz);
    for (let [dx2, dz] of [[0, 0.23], [0.2, -0.12], [-0.2, -0.12]]) this.board(p, [sx2 + 0.18, 0.97, sz + 0.05], [sx2 + 0.18 + dx2, 0.63, sz + dz], 0.022, 0.022, "#817455");
    for (let dx2 of [-3.05, 1.45]) for (let dz of [-1.48, 1.48])
      this.box(p, this.origin.x + dx2, 0.4, this.origin.z + dz, 0.12, 0.73, 0.12, "#8e6a49");
    Kr(p, { ns: "works-yard", minGroup: 2 }), this.crates = [];
    for (let i = 0; i < 6; i++) {
      let crate = new rt();
      this.place(this.root, crate, shipping.x - 0.2 + i % 3 * 0.74, 0.1 + Math.floor(i / 3) * 0.48, shipping.z - 1.15, 0.028 * (i % 3 - 1));
      for (let j = 0; j < 3; j++) this.box(crate, 0, 0.09 + j * 0.134, 0, 0.66, 0.127, 0.5, j % 2 ? "#ae835b" : "#b89267");
      for (let xx2 of [-0.24, 0.24]) this.box(crate, xx2, 0.25, 0, 0.055, 0.48, 0.54, "#72694e");
      this.board(crate, [-0.28, 0.08, 0.262], [0.26, 0.43, 0.262], 0.049, 0.047, "#98774e"), Kr(crate, { ns: "works-crate", minGroup: 2 }), this.crates.push(crate);
    }
    this.frames = [];
    for (let [a, b] of [[-3.05, 1.45], [1.62, 5.4], [-8, -3.3]]) {
      let work = new rt();
      this.place(this.root, work, this.origin.x, 0, this.origin.z);
      for (let xx2 of [a, b]) for (let zz of [-1.45, 1.45])
        this.box(work, xx2, 1.03, zz, 0.15, 1.93, 0.16, "#957052"), this.board(work, [xx2, 0.46, zz], [xx2 + (xx2 === a ? 0.69 : -0.69), 1.59, zz], 0.09, 0.09, "#715439");
      for (let zz of [-1.45, 1.45]) this.box(work, (a + b) / 2, 1.88, zz, b - a + 0.18, 0.16, 0.18, "#a77b52");
      for (let i = 0; i < 4; i++) this.box(work, (a + b) / 2, 0.11 + i * 0.095, 1.92, b - a - 0.3, 0.089, 0.23, i % 2 ? "#ab8358" : "#bf986b");
      Kr(work, { ns: "works-scaffold", minGroup: 2 }), this.frames.push(work);
    }
  }
  async load() {
    this.loading = !0;
    try {
      let look = a1[this.game.heroKind] || a1.forester, [building, buffet, desk, chair, actor] = await Promise.all(
        ["q:FurnitureWorks", "q:CedarBuffet", "q:WritingDesk", "q:PaddedChair", look.key].map((key) => Xe(key))
      ), model = (src, x, y, z, yaw = 0) => {
        let obj = src.scene.clone(!0);
        return obj.traverse((m) => {
          m.isMesh && (m.castShadow = m.receiveShadow = !0);
        }), this.place(this.root, obj, x, y, z, yaw);
      };
      this.shop = model(building, this.origin.x, 0.075, this.origin.z), this.phases = [], this.shop.traverse((n) => {
        let m = /^s([1-3])_/.exec(n.name);
        m && this.phases.push({ node: n, level: Number(m[1]) }), n.name === "s1_flywheel" && (this.rotor = n);
      }), this.buffet = model(buffet, 0, 0, 0, -0.1), this.desk = model(desk, 0, 0, 0, 0.04), this.chair = model(chair, 0, 0, 0, 0.28), this.workers = [];
      for (let i = 0; i < 2; i++) {
        let actorView = new _n(actor, { ...look.palette, Shirt: i ? "#6e7f68" : "#98704a", Hat: i ? "#a98662" : "#748369" }, look.height * (i ? 0.94 : 1), !1, { hide: look.hide });
        this.root.add(actorView.root), actorView.root.add(ui(0.31, 0.23)), actorView.play("Idle"), this.workers.push(actorView);
      }
      this.bench32 = new WorksAssemblyBench(this), this.ready = !0;
    } catch (e) {
      console.warn("Furniture works models", e), this.retryAt = this.time + 10;
    } finally {
      this.loading = !1;
    }
  }
  async loadSecretary() {
    this.loadingSecretary = !0;
    try {
      let glb = await Xe("q:WalnutSecretary"), piece = glb.scene.clone(!0);
      piece.traverse((m) => {
        m.isMesh && (m.castShadow = m.receiveShadow = !0);
      }), this.secretary = this.place(this.root, piece, -92.72, 0.075, -34.26, -0.04);
    } catch (e) {
      console.warn("Walnut secretary", e), this.retrySecretary = this.time + 10;
    } finally {
      this.loadingSecretary = !1;
    }
  }
  update(dt) {
    this.time += dt;
    let d = FactoryLogic.visual(this.game);
    if (!d) return;
    d.stage && !this.open && this.openYard(), this.setSolids(d.stage);
    let h = this.game.world.hero, near = Math.abs(h.x + 88) < 24 && Math.abs(h.z + 33) < 17;
    if (this.stage.worksFocus = d.stage >= 1 ? cedarMove(1 - Math.max(0, Math.hypot(h.x + 82.95, h.z + 30) - 0.96) / 2.2) : 0, !this.root) {
      if (!near) return;
      this.root = new EstateSceneGroup(), this.root.name = "furniture-works", this.stage.scene.add(this.root), this.terrain(), this.fixtures();
    }
    if (this.root.visible = near, !near) return;
    this.gateTrees.visible = !ForestLogic.visual(this.game);
    for (let i = 0; i < 3; i++) this.frames[i].visible = i === d.stage && (d.buildAt > 0 || d.paid.beams > 0 || d.paid.brackets > 0);
    if (this.crates.forEach((n, i) => n.visible = i < d.ready.length), this.oakPile.forEach((n, i) => n.visible = i < Math.ceil(d.oak / 6)), !this.ready) {
      !this.loading && this.time >= this.retryAt && this.load();
      return;
    }
    (d.sampleSecretary || d.job === "secretary") && !this.secretary && !this.loadingSecretary && this.time >= (this.retrySecretary || 0) && this.loadSecretary(), this.secretary && (this.secretary.visible = d.sampleSecretary);
    for (let part of this.phases) part.node.visible = d.stage >= part.level;
    this.rotor && d.job && !this.bench32.reduced.matches && (this.rotor.rotation.z += dt * 3.8);
    let gallery = d.stage === 3;
    this.buffet.visible = d.sampleBuffet, this.desk.visible = this.chair.visible = d.sampleStudy, this.buffet.position.set(d.sampleSecretary ? -94.75 : gallery ? -94.2 : -89.9, 0.07, -34.5), this.desk.position.set(d.sampleSecretary ? -90.65 : gallery ? -91.5 : -85.7, 0.07, -34.7), this.chair.position.set(this.desk.position.x + 0.75, 0.07, -33.99), this.bench32.update(d, dt), this.workers.forEach((worker, i) => {
      if (i === 0 || (worker.root.visible = d.stage >= i + 1, !worker.root.visible)) return;
      let t = this.time * 0.5 + i * 1.7, phase = d.job ? Math.min(1, Math.max(0, (Math.sin(t) + 0.45) * 1.1)) : 0;
      worker.root.position.set((i ? -83.4 : -87.7) + phase * 0.49, 0.065, (i ? -34.43 : -34.52) + phase * 0.23), worker.body.rotation.y = i ? -1.8 : 2.69, d.job && this.time >= (worker.nextLift || 0) && (worker.once("PickUp", "Idle"), worker.nextLift = this.time + 2.3 + i * 0.35), worker.mixer.update(Math.min(dt, 0.12));
    });
  }
}, ForestryView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.time = 0, this.retryAt = 0, this.lastDue = [], this.falls = [], this.update(0);
  }
  openLand(d) {
    let w = this.game.world;
    if (d.stage && !this.open && (this.open = !0, w.areas.some((a) => a.id === "walnut_forestry") || w.areas.push({ id: "walnut_forestry", x0: -126.6, x1: -98, z0: -41.2, z1: -20.1 })), d.stage && !this.houseSolid) {
      this.houseSolid = !0;
      for (let x of [-109.3, -107.6, -105.9]) w.addObstacle({ x, z: -34.3, r: 1.23 });
      for (let p of ForestLogic.trees.slice(0, 4)) w.addObstacle({ x: p.x, z: p.z, r: 0.28 });
    }
    if ((d.stage === 2 || d.buildAt) && !this.towerSolid) {
      this.towerSolid = !0, w.addObstacle({ x: -119.8, z: -32.7, r: 1.2 });
      for (let p of ForestLogic.trees.slice(4)) w.addObstacle({ x: p.x, z: p.z, r: 0.28 });
    }
  }
  terrain() {
    let mat = new _s({ color: 16777215 });
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec2 woodPos;`).replace("#include <begin_vertex>", `#include <begin_vertex>
woodPos=(modelMatrix*vec4(position,1.)).xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 woodPos;
        float woodHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float woodNoise(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(woodHash(a),woodHash(a+vec2(1.,0.)),f.x),mix(woodHash(a+vec2(0.,1.)),woodHash(a+vec2(1.)),f.x),f.y);}
        float woodPath(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}
      `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 p=woodPos;float n=woodNoise(p*.39),f=woodNoise(p*2.1);
        vec2 b=abs(p-vec2(-114.,-31.0))-vec2(16.40,13.15);
        if(max(b.x,b.y)>n*.9-.2)discard;
        float trail=woodPath(p,vec2(-97.,-30.),vec2(-104.6,-29.3));
        trail=min(trail,woodPath(p,vec2(-104.6,-29.3),vec2(-110.4,-30.3)));
        trail=min(trail,woodPath(p,vec2(-110.4,-30.3),vec2(-120.2,-29.1)));
        trail=min(trail,woodPath(p,vec2(-111.4,-30.),vec2(-112.,-37.0))+.37);
        vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+f*.32);
        float herbs=woodNoise(p*.64+9.2);grass=mix(grass,vec3(.29,.405,.126),smoothstep(.49,.84,herbs)*.56);
        vec3 earth=mix(vec3(.45,.31,.16),vec3(.62,.47,.26),n*.62+f*.38);
        vec4 diffuseColor=vec4(mix(earth,grass,smoothstep(.53,1.27,trail+.16*f)),1.);
      `);
    }, mat.customProgramCacheKey = () => "walnut-meadow-v1";
    let terrain = new Ft(new Zi(34.2, 27.8).rotateX(-Math.PI / 2), mat);
    terrain.position.set(-114, 0.062, -31), terrain.receiveShadow = !0, this.root.add(terrain);
    let rim = [
      [-128, -37],
      [-129, -32],
      [-128, -26],
      [-126, -21],
      [-124, -19],
      [-118, -18.4],
      [-114, -18.2],
      [-109.5, -18.6],
      [-104, -18.5],
      [-102.1, -42.4],
      [-108, -43.6],
      [-114, -43.3],
      [-120, -43.7],
      [-126, -41.6]
    ];
    this.root.add(Zu(rim.map(([x, z], i) => ({ x, z, rot: i * 1.23, s: 0.79 + 0.12 * (i % 4) })), "forestry-fringe"));
  }
  plantFittings() {
    this.rows = [];
    for (let i = 0; i < ForestLogic.trees.length; i++) {
      let p = ForestLogic.trees[i], group = new rt();
      group.position.set(p.x, 0.072, p.z), this.root.add(group);
      let bed = Ke(0.68, 0.61, 0.07, i % 2 ? "#977e52" : "#8b7752", 11);
      bed.scale.z = 0.83, bed.receiveShadow = !0, group.add(bed);
      for (let sign of [-1, 1]) {
        let stake = se(0.05, 0.64, 0.052, "#b39160", 8e-3);
        stake.position.set(sign * 0.4, 0.32, 0.1), stake.rotation.z = sign * -0.055, group.add(stake);
        let cap = se(0.063, 0.073, 0.066, "#d9bd83", 9e-3);
        cap.position.set(sign * 0.417, 0.62, 0.1), group.add(cap);
      }
      Kr(group, { ns: "walnut-bed", minGroup: 2 }), this.rows.push(group);
    }
  }
  async load() {
    this.loading = !0;
    try {
      let look = a1.forester || a1[this.game.heroKind], [yard, walnut, actor, desk, chair] = await Promise.all(["q:ForestNursery", "q:WalnutTree", look.key, "q:WritingDesk", "q:PaddedChair"].map((key) => Xe(key)));
      this.parts = {};
      let positions = {
        nursery_sign: [-104.1, -30.48],
        nursery_cart: [-104.1, -30.48],
        forestry_plan: [-107.8, -31.15],
        nursery_house: [-107.8, -34.3],
        lookout_footings: [-119.8, -32.7],
        lookout_trestle: [-119.8, -32.7],
        lookout_stairs: [-119.8, -32.7],
        lookout_cabin: [-119.8, -32.7]
      };
      for (let [key, [x, z]] of Object.entries(positions)) {
        let o = yard.scene.getObjectByName(key).clone(!0);
        o.position.set(x, 0.08, z), o.traverse((m) => {
          m.isMesh && (m.castShadow = m.receiveShadow = !0);
        }), this.parts[key] = o, this.root.add(o);
      }
      let mesh = walnut.scene.getObjectByName("walnut_tree");
      this.pose = new rt(), this.crowns = new ze(mesh.geometry, mesh.material, ForestLogic.trees.length), this.crowns.castShadow = this.crowns.receiveShadow = !0, this.crowns.frustumCulled = !1, this.root.add(this.crowns), this.suite = new rt(), this.root.add(this.suite);
      for (let [src, x, z, yaw] of [[desk, -109.22, -32.4, -0.1], [chair, -108.18, -32.02, 0.29]]) {
        let o = src.scene.clone(!0);
        o.position.set(x, 0.09, z), o.rotation.y = yaw, o.traverse((m) => {
          m.isMesh && (m.castShadow = m.receiveShadow = !0);
        }), this.suite.add(o);
      }
      this.logs = [];
      for (let i = 0; i < 8; i++) {
        let log = Ke(0.139, 0.156, 1.23, "#705039", 8);
        log.rotation.x = Math.PI / 2, log.position.set((i % 3 - 1) * 0.285, 0.754 + Math.floor(i / 3) * 0.252, 0);
        let tip = Ke(0.11, 0.115, 0.019, "#b58b61", 8);
        tip.position.y = 0.62, log.add(tip), this.parts.nursery_cart.add(log), this.logs.push(log);
      }
      this.worker = new _n(actor, { ...look.palette, Shirt: "#5c7152", Hat: "#b29263" }, look.height, !1, { hide: look.hide }), this.worker.root.add(ui(0.3, 0.24)), this.root.add(this.worker.root), this.worker.play("Idle"), this.ready = !0, this.update(0);
    } catch (err) {
      console.warn("Walnut forestry models", err), this.retryAt = this.time + 9;
    } finally {
      this.loading = !1;
    }
  }
  updateTrees(d, now) {
    let count = 0;
    for (let i = 0; i < ForestLogic.trees.length; i++) {
      let p = ForestLogic.trees[i], due = d.due[i], prior = this.lastDue[i], pose = this.pose, exists = !!due || i === 0;
      if (this.rows[i].visible = !!due, prior && due > prior && due - now > ForestLogic.growth - 6e3 && (this.falls[i] = this.time), this.lastDue[i] = due, !exists) continue;
      let f = due ? 1 - Math.min(1, Math.max(0, (due - now) / ForestLogic.growth)) : 1, scale = (0.145 + 0.855 * Math.pow(f, 0.76)) * (0.92 + 0.055 * (i % 4)), lean = 0;
      if (this.falls[i] !== void 0) {
        let phase = (this.time - this.falls[i]) / 0.68;
        phase >= 1 ? delete this.falls[i] : (lean = Math.min(1, phase / 0.78) ** 1.6 * 1.18, scale = (0.92 + 0.055 * (i % 4)) * (1 - Math.max(0, (phase - 0.62) / 0.38) * 0.84));
      }
      pose.position.set(p.x, 0.09, p.z), pose.rotation.set(0, i * 2.36, lean), pose.scale.setScalar(scale), pose.updateMatrix(), campForestMat203(this.crowns, count++, pose.matrix);
    }
    this.crowns.count = count, campForestFlush203(this.crowns.instanceMatrix);
  }
  update(dt) {
    this.time += dt;
    let d = ForestLogic.visual(this.game);
    if (!d) return;
    this.openLand(d);
    let h = this.game.world.hero, trip = this.game.estateTransport, near = h.x > -141 && h.x < (trip?.walnut || trip?.walnutReturn ? -74.8 : -88.8) && Math.abs(h.z + 31) < 23;
    if (!this.root) {
      if (!near) return;
      this.root = new EstateSceneGroup(), this.root.name = "walnut-forestry", this.stage.scene.add(this.root), this.terrain(), this.plantFittings();
    }
    if (this.root.visible = near, !near) return;
    if (!this.ready) {
      !this.loading && this.time >= this.retryAt && this.load();
      return;
    }
    let now = meadowNow(), parts = this.parts;
    parts.nursery_house.visible = !!d.stage, this.suite.visible = d.fieldSet, parts.forestry_plan.visible = d.stage < 2;
    let freight = this.game.estateTransport, load = freight?.walnut || 0, sub = this.game.estateFreightTime || 0, back = Math.max(0, (freight?.walnutReturn || 0) - sub), left = Math.max(0, (freight?.walnutLeft || 0) - sub), ratio = back ? back / 12 : load ? 1 - Math.min(1, left / (freight.walnutLeg || 18)) : 0, cart = parts.nursery_cart;
    cart.position.set(-104.1 + 20.65 * ratio, 0.064, -30.48 + 0.54 * ratio), cart.rotation.y = Math.atan2(20.65, 0.54), this.cartFeet || (this.cartFeet = cart.getObjectByName("nursery_feet")), this.cartFeet && (this.cartFeet.position.y = load && left || back ? 0.28 : 0), estateRollCart(cart, dt), d.stage === 1 && parts.forestry_plan.position.set(-119.3, 0.08, -30.3), parts.lookout_footings.visible = !!d.stage, parts.lookout_trestle.visible = d.stage === 2 || !!d.buildAt, parts.lookout_stairs.visible = d.stage === 2 || !!d.buildAt && d.buildAt - now <= ForestLogic.buildTime * 2 / 3, parts.lookout_cabin.visible = d.stage === 2, this.logs.forEach((m, i) => m.visible = i < (back ? 0 : load || Math.ceil(d.stock / 3))), (this.nextTrees === void 0 || this.time >= this.nextTrees || this.lastDue.some((n, i) => n !== d.due[i])) && (this.updateTrees(d, now), this.nextTrees = this.time + (this.falls.some((t) => t !== void 0) ? 0 : 4));
    let worker = this.worker;
    if (worker.root.visible = !!d.stage, worker.root.visible) {
      let route = [[-118.3, -30.4], [-115.6, -28.7], [-111, -29.35], [-106.2, -30.05], [-111, -29.35], [-115.6, -28.7]], step = d.stage === 2 ? this.time * 0.21 % route.length : 0, k = Math.floor(step), f = step - k, a = route[k], b = route[(k + 1) % route.length];
      if (load || back) {
        let hd2 = cart.rotation.y, moving = !!(back || left);
        worker.root.position.set(cart.position.x + Math.sin(hd2) * 1.73, 0.072, cart.position.z + Math.cos(hd2) * 1.73), worker.body.rotation.y = hd2 + (back ? Math.PI : 0), worker.play(moving ? "Walk" : "Idle");
      } else d.stage === 2 ? (worker.root.position.set(a[0] + (b[0] - a[0]) * f, 0.08, a[1] + (b[1] - a[1]) * f), worker.body.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]), worker.play("Walk")) : (worker.root.position.set(-106, 0.08, -32.7), worker.body.rotation.y = 2.7, worker.play("Idle"));
      worker.mixer.update(Math.min(dt, 0.12));
    }
  }
}, RiverChapterHud = class {
  constructor(game, parentElement) {
    this.game = game, this.parent = parentElement, this.elapsed = 1, this.open = !1, this.tracking = !1, this.suppressed = !1, this.route = null, this.chapter = "settlement", this.portGoal = "wharf", this.railGoal = "lodge", this.worksRoute = "", this.railOpened = !1, this.routeToCash = !1, this.railReturn = null, this.onAction = null;
  }
  mount() {
    let element = document.createElement("section");
    element.className = "river-hud", element.innerHTML = `
      <button type="button" class="river-summary" aria-expanded="false" aria-controls="river-chapter-details">
        <span class="river-mill-icon" aria-hidden="true">${it.plank}</span>
        <span class="river-summary-copy"><span class="river-name"></span><small class="river-glance" hidden></small></span>
        <span class="river-bearing" hidden>
          <span class="river-arrow" aria-hidden="true">
            <svg viewBox="0 0 20 20"><path fill="currentColor" d="M10 1 17.5 17.5 10 14 2.5 17.5Z"/></svg>
          </span>
          <span class="river-distance"></span>
        </span>
        <span class="river-chevron" aria-hidden="true">⌄</span>
      </button>
      <div class="river-details" id="river-chapter-details" hidden>
        <div class="river-choices river-tabs" role="group" hidden>
          <button type="button" data-chapter="settlement"></button>
          <button type="button" data-chapter="mill"></button>
          <button type="button" data-chapter="rail" hidden></button>
        </div>
        <div class="river-choices river-port-tabs" role="group" hidden>
          <button type="button" data-port-goal="wharf"></button>
          <button type="button" data-port-goal="boat"></button>
        </div>
        <div class="river-choices river-lodge-tabs" role="group" hidden>
          <button type="button" data-rail-goal="forest" hidden></button>
          <button type="button" data-rail-goal="works" hidden></button>
          <button type="button" data-rail-goal="lodge"></button>
          <button type="button" data-rail-goal="freight"></button>
        </div>
        <div class="river-objective"></div>
        <p class="river-detail"></p>
        <p class="river-progress"></p>
        <p class="river-return" hidden></p>
        <p class="river-project-status" hidden></p>
        <p class="river-next"></p>
        <div class="river-crew" hidden>
          <div class="river-crew-label" id="river-crew-label"></div>
          <div class="river-choices" role="group" aria-labelledby="river-crew-label">
            <button type="button" data-job="supply"></button>
            <button type="button" data-job="hunting"></button>
          </div>
          <p class="river-crew-hint" hidden></p>
        </div>
        <div class="river-rail-work" hidden>
          <div class="river-crew-label" id="river-rail-work-label"></div>
          <div class="river-choices" role="group" aria-labelledby="river-rail-work-label">
            <button type="button" data-rail-mode="on"></button>
            <button type="button" data-rail-mode="off"></button>
          </div>
        </div>
        <button type="button" class="river-cash" hidden></button>
        <div class="river-works" hidden>
          <div class="river-crew-label" data-works-label="rail"></div>
          <div class="river-choices">
            <button type="button" data-routing="works"></button><button type="button" data-routing="sale"></button>
          </div>
          <div class="river-works-recipe">
            <div class="river-crew-label" data-works-label="product"></div>
            <div class="river-choices">
              <button type="button" data-recipe="buffet"></button><button type="button" data-recipe="study"></button><button type="button" data-recipe="secretary" hidden></button>
            </div>
          </div>
          <p class="river-works-inventory"></p>
          <div class="river-choices">
            <button type="button" data-works-route="supplies"></button><button type="button" data-works-route="shipping"></button>
          </div>
        </div>
        <button type="button" class="river-cash forest-recipe" hidden></button>
        <button type="button" class="river-cash forest-plan-open" hidden></button>
        <button type="button" class="river-follow" aria-pressed="false"></button>
      </div>
      <dialog class="forest-plan" aria-labelledby="forest-plan-title">
        <header><h2 id="forest-plan-title"></h2><button type="button" class="forest-plan-close">×</button></header>
        <img class="forest-panorama" width="1000" height="578" alt="">
        <ol><li></li><li></li><li></li></ol>
      </dialog>`;
    let find = (selector) => element.querySelector(selector);
    this.element = element, this.summary = find(".river-summary"), this.name = find(".river-name"), this.glance = find(".river-glance"), this.plan = find(".forest-plan"), this.planOpen = find(".forest-plan-open"), this.planHeading = find("#forest-plan-title"), this.planImage = find(".forest-panorama"), this.planClose = find(".forest-plan-close"), this.planSteps = [...this.plan.querySelectorAll("li")], this.planOpen.addEventListener("click", () => {
      this.planImage.hasAttribute("src") || (this.planImage.src = campSceneArt("forest-panorama")), this.updatePlan(qa() === "ru"), this.plan.showModal(), this.planClose.focus({ preventScroll: !0 });
    }), this.planClose.addEventListener("click", () => this.plan.close()), this.plan.addEventListener("close", () => this.planOpen.focus({ preventScroll: !0 })), this.forestRecipe = find(".forest-recipe"), this.forestRecipe.addEventListener("click", () => {
      FactoryLogic.setRecipe(this.game, "secretary") && this.onAction?.(), this.elapsed = 1, this.update(0);
    }), this.bearing = find(".river-bearing"), this.arrow = find(".river-arrow"), this.distance = find(".river-distance"), this.details = find(".river-details"), this.objective = find(".river-objective"), this.detail = find(".river-detail"), this.progress = find(".river-progress"), this.returnReport = find(".river-return"), this.follow = find(".river-follow"), this.tabs = find(".river-tabs"), this.tabButtons = Array.from(this.tabs.querySelectorAll("[data-chapter]")), this.portTabs = find(".river-port-tabs"), this.portButtons = Array.from(this.portTabs.querySelectorAll("[data-port-goal]")), this.lodgeTabs = find(".river-lodge-tabs"), this.railGoalButtons = Array.from(this.lodgeTabs.querySelectorAll("[data-rail-goal]")), this.projectStatus = find(".river-project-status"), this.next = find(".river-next"), this.crew = find(".river-crew"), this.crewLabel = find(".river-crew-label"), this.crewHint = find(".river-crew-hint"), this.jobButtons = Array.from(this.crew.querySelectorAll("[data-job]")), this.railWork = find(".river-rail-work"), this.railWorkLabel = find("#river-rail-work-label"), this.railModeButtons = Array.from(this.railWork.querySelectorAll("[data-rail-mode]")), this.cash = find(".river-cash"), this.worksPanel = find(".river-works"), this.worksRecipe = find(".river-works-recipe"), this.worksInventory = find(".river-works-inventory"), this.routingLabel = find('[data-works-label="rail"]'), this.recipeLabel = find('[data-works-label="product"]'), this.worksButtons = Array.from(this.worksPanel.querySelectorAll("button"));
    for (let button of this.worksButtons) button.addEventListener("click", () => {
      let { routing, recipe, worksRoute } = button.dataset;
      worksRoute ? (this.worksRoute = this.worksRoute === worksRoute ? "" : worksRoute, this.tracking = !0, this.setOpen(!1), this.summary.focus({ preventScroll: !0 })) : ((routing ? FactoryLogic.setRouting(this.game, routing === "works") : FactoryLogic.setRecipe(this.game, recipe)) && this.onAction?.(), this.worksRoute = ""), this.route = null, this.elapsed = 1, this.update(0);
    });
    for (let button of this.tabButtons)
      button.addEventListener("click", () => {
        this.chapter = button.dataset.chapter, this.worksRoute = "", this.routeToCash = !1, this.route = null, this.elapsed = 1, this.update(0);
      });
    for (let button of [...this.portButtons, ...this.railGoalButtons])
      button.addEventListener("click", () => {
        button.dataset.railGoal ? (this.railGoal = button.dataset.railGoal, this.worksRoute = "", this.routeToCash = !1) : this.portGoal = button.dataset.portGoal, this.route = null, this.elapsed = 1, this.update(0);
      });
    for (let button of this.jobButtons)
      button.addEventListener("click", () => {
        SettlementLogic.setAssignment(this.game, button.dataset.job) && this.onAction?.(), this.elapsed = 1, this.update(0);
      });
    for (let button of this.railModeButtons)
      button.addEventListener("click", () => {
        let rail = RailLogic.info(this.game), enabled = button.dataset.railMode === "on", changed = !1;
        rail.canReserve ? changed = RailLogic.setReserve(this.game, enabled) : rail.canAssign && (changed = RailLogic.setCrew(this.game, enabled)), changed && this.onAction?.(), this.elapsed = 1, this.update(0);
      });
    this.cash.addEventListener("click", () => {
      this.routeToCash = !this.routeToCash, this.tracking = !0, this.route = null, this.setOpen(!1), this.elapsed = 1, this.update(0), this.summary.focus({ preventScroll: !0 });
    }), this.summary.addEventListener("click", () => {
      let id2 = campForestRegion40(this.game);
      if (id2 && this.game.openNorthern40) {
        this.setOpen(!1), this.game.openNorthern40(id2);
        return;
      }
      this.setOpen(!this.open);
    }), this.follow.addEventListener("click", () => {
      this.tracking = !this.tracking, this.route = null, this.setOpen(!1), this.elapsed = 1, this.update(0), this.summary.focus({ preventScroll: !0 });
    }), element.addEventListener("keydown", (event) => {
      event.key === "Escape" && this.open && !this.plan.open && (this.setOpen(!1), this.summary.focus({ preventScroll: !0 }));
    });
    let atlas = document.createElement("button");
    atlas.type = "button", atlas.className = "atlas-open", this.atlasOpen = atlas, atlas.addEventListener("click", () => this.showAtlas(atlas)), this.details.prepend(atlas), this.parent.appendChild(element);
  }
  setOpen(open) {
    this.open = open, this.element.classList.toggle("is-open", open), this.summary.setAttribute("aria-expanded", String(open)), this.details.hidden = !open;
  }
  update(dt) {
    if (this.suppressed) {
      this.element && (this.element.hidden = !0), this.elapsed = 1;
      return;
    }
    if (this.elapsed += dt, this.elapsed < 0.2) return;
    this.elapsed = 0;
    let mill = RiverLogic.info(this.game);
    if (!mill.unlocked) {
      this.element && (this.element.hidden = !0);
      return;
    }
    this.element || this.mount(), this.element.hidden = !1;
    let ruLang = qa() === "ru";
    this.setText(this.atlasOpen, ruLang ? "Атлас хозяйства" : "Estate atlas");
    let town = SettlementLogic.info(this.game), port = town.unlocked ? HarborLogic.info(this.game) : null, wharf = port?.unlocked ? WharfLogic.info(this.game) : null, rail = wharf?.stage >= 1 ? RailLogic.info(this.game) : null, lodge = rail?.stage === 3 ? LodgeLogic.info(this.game) : null, works = rail?.stage === 3 ? FactoryLogic.info(this.game) : null, grove = works ? ForestLogic.info(this.game) : null, forest = grove && this.trailMode && TrailLogic.info(this.game) || grove;
    rail?.unlocked && !this.railOpened && (this.railOpened = !0, this.chapter = "rail", this.route = null), works?.unlocked && !this.firstWorks && (this.firstWorks = !0, this.chapter = "rail", this.railGoal = "works", this.route = null), forest && !this.firstForest && (this.firstForest = !0, (!ForestLogic.visual(this.game).stage || this.game.world.hero.x < -98) && (this.chapter = "rail", this.railGoal = "forest", this.route = null)), rail?.unlocked && !rail.treasury && (this.routeToCash = !1, this.railReturn = null);
    let inTown = town.unlocked && this.chapter === "settlement", onRail = rail?.unlocked && this.chapter === "rail", onLodge = onRail && lodge?.unlocked && this.railGoal === "lodge", onWorks = onRail && works?.unlocked && this.railGoal === "works", onForest = onRail && forest && this.railGoal === "forest", onPier = inTown && port?.unlocked, state = onForest ? forest : onWorks ? works : onLodge ? lodge : onRail ? rail : inTown ? town : mill;
    onPier && (state = wharf?.unlocked && this.portGoal === "wharf" ? wharf : port), town.carryingChair ? state = onLodge && lodge.needsChair ? lodge : town : mill.carryingTable ? onLodge && lodge.needsTable ? state = lodge : SettlementLogic.needsTable(this.game) ? state = town : port?.needsTable ? state = port : state = mill : (port?.sailing || port?.mapleCargo > 0 || !onRail && port?.side === "maple") && (state = port);
    let millTitle = ruLang ? "Пилорама" : "Sawmill", townTitle = ruLang ? "Посёлок" : "Settlement", railTitle = ruLang ? "Узкоколейка" : "Railway", summaryTitle = ruLang ? "Речная долина" : "River Valley";
    town.unlocked && (summaryTitle = inTown ? townTitle : millTitle), state === town && (summaryTitle = townTitle), state === mill && town.unlocked && (summaryTitle = millTitle), state === port && (summaryTitle = ruLang ? "Баркас" : "Riverboat"), state === wharf && (summaryTitle = ruLang ? "Торговая пристань" : "Trading wharf"), state === rail && (summaryTitle = railTitle), state === lodge && (summaryTitle = lodge.title), works && state === works && (summaryTitle = works.title), forest && state === forest && (summaryTitle = forest.title), port?.sailing && (summaryTitle = ruLang ? "На переправе" : "Crossing");
    let notice = state.notice || inTown && (wharf?.notice || town.notice), district40 = campForestRegion40(this.game), northName40 = district40 === "inn44" ? estateWords("Лесная гостиница", "Woodland inn") : district40 === "raft43" ? estateWords("Верхняя запань", "Upper log boom") : district40 === "raftMill43" ? estateWords("Водяная пилорама", "Watermill") : district40 === "sloboda42" ? estateWords("Хлебная слобода", "Bakers’ hamlet") : district40 === "concession40" ? estateWords("Дальний бор", "Far Forest") : district40 === "ridge38" ? estateWords("Ключевой бор", "Springwood") : district40 === "north38" ? estateWords("Сосновый разъезд", "Pine siding") : "";
    if (this.setText(this.name, northName40 || notice || summaryTitle), this.glance.hidden = !(forest && state === forest), this.glance.hidden || this.setText(this.glance, forest.glance), this.tabs.hidden = !town.unlocked, town.unlocked) {
      this.tabs.setAttribute("aria-label", ruLang ? "Район" : "District");
      for (let button of this.tabButtons) {
        let chapter = button.dataset.chapter;
        button.hidden = chapter === "rail" && !rail?.unlocked, this.setText(button, chapter === "rail" ? railTitle : chapter === "settlement" ? townTitle : millTitle), button.setAttribute("aria-pressed", String(chapter === this.chapter));
      }
    }
    if (this.portTabs.hidden = !onPier || !wharf?.unlocked, !this.portTabs.hidden) {
      this.portTabs.setAttribute("aria-label", ruLang ? "Цель на реке" : "River objective");
      for (let button of this.portButtons) {
        let wharfButton = button.dataset.portGoal === "wharf";
        this.setText(button, wharfButton ? ruLang ? "Пристань" : "Wharf" : ruLang ? "Баркас" : "Riverboat"), button.setAttribute("aria-pressed", String(this.portGoal === button.dataset.portGoal));
      }
    }
    if (this.lodgeTabs.hidden = !onRail || !lodge?.unlocked, !this.lodgeTabs.hidden) {
      this.lodgeTabs.setAttribute("aria-label", ruLang ? "Цель на узкоколейке" : "Railway objective");
      for (let button of this.railGoalButtons) {
        let goal = button.dataset.railGoal;
        button.hidden = goal === "works" && !works?.unlocked || goal === "forest" && !forest, this.setText(button, goal === "forest" ? ruLang ? "Лесничество" : "Forestry" : goal === "works" ? ruLang ? "Фабрика" : "Works" : goal === "lodge" ? ruLang ? "Заимка" : "Guest lodge" : ruLang ? "Перевозки" : "Freight"), button.setAttribute("aria-pressed", String(this.railGoal === button.dataset.railGoal));
      }
    }
    if (this.projectStatus.hidden = !inTown || !wharf?.unlocked || state === wharf, !this.projectStatus.hidden) {
      let built = wharf.stage, text = (ruLang ? "Пристань · этапы " : "Wharf · stages ") + built + "/3";
      if (wharf.working && wharf.remainingSec > 0) {
        let minutes = Math.ceil(wharf.remainingSec / 60), h = Math.floor(minutes / 60), m = minutes % 60;
        text += " · " + (h ? h + (ruLang ? " ч " : "h ") : "") + m + (ruLang ? " мин" : "m");
      }
      this.setText(this.projectStatus, text);
    }
    let next = onForest ? forest.timeline : onWorks ? works.timeline : this.nextChapter(mill, town, port, wharf, rail, lodge, ruLang);
    if (this.next.hidden = !next, this.setText(this.next, next), this.crew.hidden = !inTown || !town.crewUnlocked, !this.crew.hidden) {
      this.setText(this.crewLabel, ruLang ? "Вторая бригада" : "Second crew");
      for (let button of this.jobButtons) {
        let hunting = button.dataset.job === "hunting";
        this.setText(button, hunting ? ruLang ? "Охота" : "Hunting" : ruLang ? "Снабжение" : "Supply"), button.disabled = hunting && !town.huntingUnlocked, button.setAttribute("aria-pressed", String(town.assignment === button.dataset.job));
      }
      this.crewHint.hidden = !!town.huntingUnlocked, this.crewHint.hidden || this.setText(this.crewHint, ruLang ? "Для охоты достройте кордон." : "Finish the outpost to assign hunters.");
    }
    let railSelected = onRail && state === rail;
    this.updateRailControls(railSelected ? rail : null, ruLang);
    let showWorks = onWorks && state === works && works.stage > 0;
    this.worksPanel.hidden = !showWorks, showWorks && this.updateWorks(FactoryLogic.visual(this.game), ruLang), this.forestRecipe.hidden = !(onForest && state === forest && forest.canChoose), this.forestRecipe.hidden || this.setText(this.forestRecipe, ruLang ? "Запустить секретер на фабрике" : "Make a secretary at the works"), this.planOpen.hidden = !(onForest || onWorks && ForestLogic.visual(this.game)), this.planOpen.hidden || this.setText(this.planOpen, ruLang ? "План лесничества" : "Forestry plan"), this.plan.open && this.updatePlan(ruLang), this.updateTrailUi(!!onForest && state === forest, ruLang);
    let returns = onRail && this.railReturn;
    this.returnReport.hidden = !returns?.trips || !returns.coins, this.returnReport.hidden || this.setText(this.returnReport, (ruLang ? "Пока вас не было · рейсов " + returns.trips + " · +" + returns.coins + " монет в кассе станции" : "While you were away · " + returns.trips + " trips · +" + returns.coins + " coins at the station") + (returns.wholesale ? (ruLang ? " · за мебель +" : " · furniture sales +") + returns.wholesale : ""));
    let gettingCash = railSelected && this.routeToCash;
    if (showWorks && this.worksRoute) {
      let stop = FactoryLogic.spots[this.worksRoute], hero = this.game.world.hero;
      Math.hypot(stop.x - hero.x, stop.z - hero.z) < 1.03 && (this.worksRoute = "");
    }
    let worksStop = showWorks && this.worksRoute, toRack = worksStop === "supplies", target = worksStop ? FactoryLogic.spots[worksStop] : gettingCash ? RailLogic.spots.head : state.target, objective = worksStop ? toRack ? ruLang ? "Пополнить материалы" : "Restock supplies" : ruLang ? "Отгрузить готовую мебель" : "Sell finished furniture" : gettingCash ? ruLang ? "Забрать выручку" : "Collect rail earnings" : state.objective;
    this.setText(this.objective, objective), this.setText(this.detail, gettingCash ? ruLang ? "Подойдите к станции у кордона. Кассир выдаст выручку за перевезённый кедр." : "Walk to the station by the hunting outpost to collect the cedar freight earnings." : worksStop ? toRack ? ruLang ? "У стеллажа рабочие примут доски и кожу. Кедр привозит поезд." : "The rack accepts planks and leather. The train delivers cedar." : ruLang ? "Встаньте у весов. Покупатель оплатит готовую партию." : "Stand by the scales to sell the finished batch." : state.detail);
    let progress = gettingCash ? (ruLang ? "В кассе " : "At the desk · ") + rail.treasury + (ruLang ? " монет" : " coins") : state.progressText;
    this.setText(this.progress, progress), this.progress.hidden = !progress;
    let hasTarget = Number.isFinite(target?.x) && Number.isFinite(target?.z);
    this.follow.hidden = !hasTarget, this.follow.setAttribute("aria-pressed", String(this.tracking)), this.setText(this.follow, this.tracking ? ruLang ? "Скрыть маршрут" : "Hide route" : ruLang ? "Показать маршрут" : "Show route"), this.bearing.hidden = !this.tracking || !hasTarget || !!port?.sailing, this.bearing.hidden || this.showBearing(target, ruLang), this.summary.title = objective;
  }
  updatePlan(ru2) {
    let forest = ForestLogic.visual(this.game), works = FactoryLogic.visual(this.game), stage = forest?.stage || 0, w = (a, b) => ru2 ? a : b;
    this.setText(this.planHeading, w("Дальнее лесничество", "Walnut forestry")), this.planClose.setAttribute("aria-label", w("Закрыть план", "Close plan")), this.planImage.alt = w("Взрослая ореховая роща, теплица и смотровая вышка в лесничестве.", "The completed walnut grove, greenhouse and lookout.");
    let rows = [
      [!!stage, w("Дом и теплица", "Nursery and greenhouse"), stage ? w("Гарнитур установлен. Первая делянка засажена.", "The study suite is installed and the first grove planted.") : w("Первая оплата мебели с пристани откроет землю. Для дома нужны гарнитур, 16 балок, 5 скоб и 2 400 монет.", "The first furniture payout opens the land. The house needs a study suite, 16 beams, 5 brackets and 2,400 coins.")],
      [works?.sampleSecretary, w("Ореховый секретер", "Walnut secretary"), works?.sampleSecretary ? w("Первый образец выставлен. Пристань платит 4 200 монет за следующие.", "The first piece is on display. Each subsequent piece earns 4,200 coins at the wharf.") : w("Один орех можно срубить сразу. На секретер идут 3 ореховые заготовки, 4 кедра, 2 дуба и кожа.", "One mature walnut can be felled immediately. A secretary uses 3 walnut blanks, 4 cedar, 2 oak and 1 leather.")],
      [stage === 2, w("Пост лесничего", "Ranger lookout"), stage === 2 ? w("Обе делянки в работе. Лесничий рубит и сажает деревья, пока в телеге есть место.", "Both plots are working. The ranger cuts and replants while the cart has space.") : forest?.buildAt ? w("Шесть деревьев посажены. До открытия вышки — ", "Six trees planted. Lookout opens in ") + Math.max(1, Math.ceil((forest.buildAt - meadowNow()) / 36e5)) + w(" ч.", "h.") : w("Первые посадки вырастут за 18 ч. После своего первого урожая и выставки секретера можно начать стройку вышки на 30 ч.", "Your first plantings mature in 18h. Harvest one and exhibit a secretary to start the 30-hour lookout build.")]
    ];
    forest?.fieldBuffet && (rows[0] = [!!stage, w("Мебель для сторожки", "Furniture for the cabin"), stage ? w("Кедровый буфет установлен, ореховая роща открыта.", "The cabin is furnished with a cedar buffet and the walnut grove is open.") : w("Доставьте готовый буфет со склада фабрики. Для сторожки нужны 16 балок, 5 скоб и 2 400 монет.", "Bring a finished buffet from the works. The cabin costs 16 beams, 5 brackets and 2,400 coins.")], rows[1] = [forest.fieldBlanks === 6, w("Ореховые перила", "Walnut rails"), w("Срубите первый орех и вырастите второй. У телеги отдайте плотнику шесть заготовок.", "Harvest the mature walnut, tend the second planting, then fit all six blanks at the field cart.")], rows[2] = [stage === 2, w("Пост лесничего", "Ranger lookout"), stage === 2 ? w("Пост открыт. За рощей начинаются угодья.", "The lookout is open. The wildlife grounds lie beyond the grove.") : w("После установки перил внесите 24 балки, 9 скоб и 4 400 монет. Помогите бригаде поднять вышку.", "After fitting the rails, supply 24 beams, 9 brackets and 4,400 coins. Help the crew raise the lookout.")]);
    for (let i = 0; i < rows.length; i++) {
      let li2 = this.planSteps[i], [done, title, detail] = rows[i];
      li2.firstChild || li2.append(document.createElement("strong"), document.createElement("span")), li2.classList.toggle("done", !!done), this.setText(li2.firstChild, title), this.setText(li2.lastChild, detail);
    }
  }
  updateRailControls(rail, ru2) {
    if (this.railWork.hidden = !rail || !(rail.canAssign || rail.canReserve), !this.railWork.hidden) {
      let crew = rail.canAssign;
      this.setText(this.railWorkLabel, crew ? ru2 ? "Лесорубы депо" : "Depot loggers" : ru2 ? "Куда отправлять кедр" : "Where to send cedar");
      for (let button of this.railModeButtons) {
        let on2 = button.dataset.railMode === "on", label;
        crew ? label = on2 ? ru2 ? "На делянку" : "Cut timber" : ru2 ? "Отозвать" : "Stand down" : label = on2 ? ru2 ? "В стройку" : "Depot expansion" : ru2 ? "В вагоны" : "Load freight", this.setText(button, label), button.setAttribute("aria-pressed", String(on2 === (crew ? rail.crew : rail.reserve)));
      }
    }
    this.cash.hidden = !rail || rail.treasury <= 0, this.cash.hidden || this.setText(this.cash, this.routeToCash ? ru2 ? "Вернуться к основной цели" : "Return to main objective" : ru2 ? "Маршрут к кассе" : "Route to cash desk");
  }
  updateWorks(d, ru2) {
    this.setText(this.routingLabel, ru2 ? "Второй вагон с кедром" : "Second cedar wagon"), this.setText(this.recipeLabel, ru2 ? "Следующая партия" : "Next batch"), this.worksRecipe.hidden = d.stage < 2;
    let recipe = FactoryLogic.recipes[d.recipe], price = d.stage === 3 ? Math.round(recipe.price * 1.2) : recipe.price, minutes = d.job ? Math.max(1, Math.ceil((d.craftAt - meadowNow()) / 6e4)) : 0, line = (ru2 ? "В цехе · кедр " : "At works · cedar ") + d.cedar + (ru2 ? ", дуб " : ", oak ") + d.oak + (d.stage >= 2 ? (ru2 ? ", кожа " : ", leather ") + d.leather : "");
    d.knowsWalnut && (line += (ru2 ? ", орех " : ", walnut ") + d.walnut), d.job && (line += (ru2 ? ". На верстаке · " : ". On bench · ") + FactoryLogic.productName(d.job, ru2) + (ru2 ? ", ещё " : ", ") + minutes + (ru2 ? " мин" : " min")), line += (d.stage === 3 ? ru2 ? ". Оптовая цена · " : ". Wholesale · " : ru2 ? ". Цена · " : ". Price · ") + price, this.setText(this.worksInventory, line);
    for (let b of this.worksButtons) {
      let { routing, recipe: recipe2, worksRoute } = b.dataset;
      if (routing)
        this.setText(b, routing === "works" ? ru2 ? "На фабрику" : "To works" : ru2 ? "На продажу" : "Sell timber"), b.setAttribute("aria-pressed", String(d.useRail === (routing === "works")));
      else if (recipe2)
        b.hidden = recipe2 === "secretary" && !d.knowsWalnut, this.setText(b, recipe2 === "secretary" ? ru2 ? "Секретер" : "Secretary" : recipe2 === "study" ? ru2 ? "Гарнитур" : "Study suite" : ru2 ? "Буфет" : "Buffet"), b.setAttribute("aria-pressed", String(recipe2 === d.recipe));
      else {
        let count = d.ready.length;
        this.setText(b, worksRoute === "supplies" ? ru2 ? "К стеллажу" : "Supply rack" : (ru2 ? "К отгрузке · " : "Shipping · ") + count), b.setAttribute("aria-pressed", String(worksRoute === this.worksRoute));
      }
    }
  }
  setText(el2, value) {
    let text = value || "";
    el2.textContent !== text && (el2.textContent = text);
  }
  nextChapter(mill, town, port, wharf, rail, lodge, ru2) {
    if (lodge?.stage >= 1) return ru2 ? "У дальнего разъезда можно построить мебельную фабрику." : "Build the furniture works by the far siding.";
    if (rail?.unlocked)
      return rail.stage === 0 ? ru2 ? "За мостом — кедровая делянка и место под депо." : "Across the trestle are a cedar stand and a site for the depot." : rail.stage === 1 ? ru2 ? "Паровоз повезёт кедр. Расширенное депо откроет стройку гостевой заимки." : "The locomotive will haul cedar. An expanded depot unlocks a guest lodge." : rail.stage === 2 && rail.shipments < 4 ? ru2 ? "Четыре рейса откроют расширение депо под второй вагон." : "Four freight trips unlock a depot extension for a second wagon." : rail.stage === 2 ? ru2 ? "После второго вагона можно построить гостевую заимку в кедровнике." : "Once the second wagon is coupled, you can build a guest lodge among the cedars." : lodge?.stage === 0 ? ru2 ? "Сруб строится 8 ч. Для гостевой комнаты понадобятся деревянный стол и обитое кресло." : "The lodge takes 8h to build. Its guest room needs an wooden table and an upholstered chair." : "";
    if (wharf?.unlocked)
      return ru2 ? "Склад 3 ч · грузовая стрела 12 ч · торговый двор 24 ч. За двором откроется лесная узкоколейка." : "Warehouse 3h · cargo derrick 12h · trading yard 24h. The completed yard unlocks the forest railway.";
    let label = ru2 ? "Дальше · " : "Up next · ";
    return port?.unlocked ? label + (ru2 ? "торговая пристань со складом, грузовой стрелой и крытым двором." : "a trading wharf with a warehouse, cargo derrick and covered market.") : town.unlocked && town.houseBuilt ? label + (ru2 ? "речной баркас и заготовка клёна на другом берегу." : "a riverboat and maple logging on the far bank.") : mill.stage >= 4 || town.unlocked ? label + (ru2 ? "дом для второй бригады и охотничий кордон." : "a bunkhouse for the second crew and a hunting outpost.") : label + (ru2 ? "пилорама с сушильней и столярный цех для деревянной мебели." : "a sawmill with a kiln and a joinery for wooden furniture.");
  }
  getRoute(hero, target) {
    if (hero.z > -45 && target.z > -45 && this.game.world.inAreas(target.x, target.z)) return estateWorkerNav(this.game.workers).path(hero.x, hero.z, target.x, target.z);
    if (hero.z < -45) return [[target.x, target.z]];
    let inside = (h) => h.x < -98.05, gate = { x: -97.7, z: -30 };
    if (inside(hero) || inside(target)) {
      let spur = (p) => {
        let x = p.x;
        return p.z < -33.5 && Math.abs(x + 119.8) < 2 && (x = -116.9), p.z < -33.5 && Math.abs(x + 107.8) < 3.1 && (x = p.x < -107.8 ? -111.6 : -104), p.z < -33.5 ? [[x, -29.7], [x, p.z]] : [[x, -29.7]];
      }, approach = inside(hero) ? spur(hero).reverse() : this.getRoute(hero, gate);
      return inside(target) ? approach.concat(spur(target), [[target.x, target.z]]) : approach.concat([[gate.x, gate.z]], this.getRoute(gate, target));
    }
    let threshold = -80.7;
    if (hero.x < threshold != target.x < threshold) {
      let entering = target.x < threshold, inner = entering ? hero : target, aroundLodge = inner.x < -72 && inner.z > -26.2, gate2 = aroundLodge ? { x: -80.6, z: -23.4 } : { x: -80.6, z: -30.3 }, outside = aroundLodge ? [-82.2, -24] : [-82.2, -30.15];
      return entering ? this.getRoute(hero, gate2).concat([outside, [target.x, target.z]]) : [outside, [gate2.x, gate2.z]].concat(this.getRoute(gate2, target));
    }
    let beyondCordon = -58.4;
    if (hero.x >= beyondCordon && target.x >= beyondCordon) return this.valleyRoute(hero, target);
    let station = [-55.7, -28.5], center = [-60, -29.1], west = [-63, -28.5];
    if (target.x < beyondCordon) {
      let viaStation = hero.x >= beyondCordon && (hero.x > station[0] + 0.4 || Math.abs(hero.z - station[1]) > 1.4), route2 = [];
      return viaStation && (hero.x >= -46 && route2.push(...this.valleyRoute(hero, { x: -47.3, z: -27.45 })), hero.x > -52.8 && route2.push([-53.5, -27.45]), route2.push(station)), hero.x > center[0] + 0.6 && route2.push(center), hero.x > west[0] + 0.6 && route2.push(west), route2.push([target.x, target.z]), route2;
    }
    let route = [];
    return hero.x < west[0] - 0.6 && route.push(west), hero.x < center[0] - 0.6 && route.push(center), route.push(station), route.concat(this.valleyRoute({ x: station[0], z: station[1] }, target));
  }
  valleyRoute(hero, target) {
    let gate = [-45, -28], westTrail = [-54.7, -29.9], nav = this.game.workers.nav, basePath = (x, z, tx2, tz) => {
      let path = nav.builtFor ? nav.path(x, z, tx2, tz) : [];
      return path.length ? path : [[tx2, tz]];
    }, outside = hero.x < -46, targetOutside = target.x < -46;
    if (!outside && !targetOutside) return basePath(hero.x, hero.z, target.x, target.z);
    if (outside && !targetOutside)
      return (hero.z < -32 ? [westTrail, gate] : [gate]).concat(basePath(gate[0], gate[1], target.x, target.z));
    let points = outside ? [] : basePath(hero.x, hero.z, gate[0], gate[1]), toFarGlade = target.z < -32 && (!outside || hero.x > -53.3 && hero.z > -32), fromFarGlade = outside && hero.z < -32 && target.z >= -32;
    return (toFarGlade || fromFarGlade) && points.push(westTrail), points.push([target.x, target.z]), points;
  }
  showBearing(target, ruLang) {
    let world = this.game.world, hero = world.hero, hereOnIsland = hero.z < -45, goalOnIsland = target.z < -45;
    hereOnIsland !== goalOnIsland && (target = hereOnIsland ? HarborLogic.spots.landing : HarborLogic.spots.dock);
    let direct = Math.hypot(target.x - hero.x, target.z - hero.z);
    if (this.arrow.hidden = direct < 1.05, this.arrow.hidden) {
      let atFerry = hereOnIsland !== goalOnIsland;
      this.setText(this.distance, atFerry ? ruLang ? "У парома" : "At ferry" : ruLang ? "На месте" : "Here"), this.route = null;
      return;
    }
    if (!this.route || this.route.x !== target.x || this.route.z !== target.z || this.route.areas !== world.areas.length || Math.hypot(hero.x - this.route.fromX, hero.z - this.route.fromZ) > 2) {
      let points = this.getRoute(hero, target);
      this.route = { x: target.x, z: target.z, fromX: hero.x, fromZ: hero.z, areas: world.areas.length, points, step: 0 };
    }
    let path = this.route.points, i = this.route.step;
    for (; i + 1 < path.length && Math.hypot(path[i][0] - hero.x, path[i][1] - hero.z) < 1.15; ) i++;
    this.route.step = i;
    let next = path[i] || [target.x, target.z], dx2 = next[0] - hero.x, dz = next[1] - hero.z, yaw = nt.camera.yaw, right = dx2 * Math.cos(yaw) - dz * Math.sin(yaw), depth = dx2 * Math.sin(yaw) + dz * Math.cos(yaw);
    this.arrow.style.transform = `rotate(${Math.atan2(right, -depth * Math.sin(nt.camera.pitchDeg * Math.PI / 180))}rad)`;
    let length = Math.hypot(dx2, dz);
    for (let j = i + 1; j < path.length; j++) length += Math.hypot(path[j][0] - path[j - 1][0], path[j][1] - path[j - 1][1]);
    this.setText(this.distance, Math.ceil(length) + (ruLang ? " м" : " m"));
  }
};
function campModelBytes(buffer) {
  let packed = new Uint8Array(buffer);
  if (packed[0] === 103 && packed[1] === 108 && packed[2] === 84 && packed[3] === 70) return buffer;
  let v = new DataView(buffer), head = 12, row = 12;
  if (packed.length < head || v.getUint32(0, !1) !== 1128738865) throw Error("Invalid embedded model");
  let length = v.getUint32(4, !0), sections = v.getUint32(8, !0), input = head + row * sections, output = 0;
  if (length > 32 * 1024 * 1024 || input > packed.length) throw Error("Invalid embedded model size");
  let bytes = new Uint8Array(length);
  for (let section = 0; section < sections; section++) {
    let pos = head + row * section, mode = packed[pos], stride = packed[pos + 1], width = packed[pos + 2], size = v.getUint32(pos + 4, !0), dictionary = v.getUint32(pos + 8, !0), count = size / stride;
    if (!stride || size % stride || output + size > length) throw Error("Invalid model segment");
    if (mode === 0) {
      if (input + size > packed.length) throw Error("Incomplete model");
      bytes.set(packed.subarray(input, input + size), output), input += size;
    } else if (mode === 1 || mode === 2) {
      if (input + size > packed.length) throw Error("Incomplete model data");
      for (let channel = 0; channel < stride; channel++) {
        let value = 0;
        for (let n = 0, at = output + channel; n < count; n++, at += stride) {
          let sample = packed[input++];
          value = mode === 2 ? value + sample & 255 : sample, bytes[at] = value;
        }
      }
    } else if (mode === 3) {
      let indices = input + stride * dictionary, end = indices + width * count;
      if (![1, 2, 4].includes(width) || !dictionary || end > packed.length) throw Error("Invalid model dictionary");
      for (let n = 0; n < count; n++) {
        let index = packed[indices + n];
        if (width >= 2 && (index += packed[indices + count + n] * 256), width === 4 && (index += packed[indices + 2 * count + n] * 65536 + packed[indices + 3 * count + n] * 16777216), index >= dictionary) throw Error("Invalid vertex index");
        let at = output + n * stride;
        for (let c = 0; c < stride; c++) bytes[at + c] = packed[input + c * dictionary + index];
      }
      input = end;
    } else throw Error("Unknown model filter");
    output += size;
  }
  if (input !== packed.length || output !== length) throw Error("Incomplete model");
  return bytes.buffer;
}
async function loadRiverAsset(key) {
  let packed = await campFetchBytes("assets/models/" + key.slice(2) + ".bin");
  return bd().parseAsync(campModelBytes(await campInflateBlock(packed)), "");
}
var CAMP_PORT_ORIGIN160 = Object.freeze({ x: 48, z: -206 }), CAMP_PORT_OFFICE160 = Object.freeze({ x: 82, z: -203 }), CAMP_PORT_AREAS160 = [
  { id: "coast160-approach", x0: 38, x1: 54, z0: -211, z1: -199 },
  { id: "coast160-land", x0: 48, x1: 110, z0: -244, z1: -168 },
  { id: "coast160-pier", x0: 108, x1: 124, z0: -209, z1: -203 }
];
function campPortGround160(g) {
  if (!campPortReady160(g) || !g.world) return;
  let w = g.world, { x, z } = CAMP_PORT_ORIGIN160, level = campPortLevel172(g.port160), dirty = !1;
  for (let area of CAMP_PORT_AREAS160) (area.id !== "coast160-pier" || level >= 1) && !w.areas.some((s) => s.id === area.id) && (w.areas.push({ ...area }), dirty = !0);
  w.portAreas160 = !0;
  let obstacle = (stage, points) => {
    let key = "portSolids172_" + stage;
    if (!(level < stage || w[key])) {
      w[key] = !0, dirty = !0;
      for (let [lx2, lz, r] of points) w.addObstacle({ x: x + lx2, z: z + lz, r, port160: !0 });
    }
  };
  obstacle(1, [[34, 7.5, 2.2], [37, 7.5, 1.5], [37, -16, 3.4], [43, -16, 3.4], [45, 15, 3.1], [49, 15, 2.6], [61, 6, 1.6]]), obstacle(2, [[52.73, -10.48, 0.4], [52.73, -1.62, 0.4], [50.54, -10.48, 0.4], [50.54, -1.62, 0.4]]), obstacle(3, [[29.25, 9.4, 1.25]]), dirty && g.workers && (g.workers.estateNavKey = null);
}
function campPortNear160(g) {
  let o = g.world.hero, p = CAMP_PORT_ORIGIN160;
  return campPortReady160(g) && o.x >= p.x && o.x <= p.x + 65 && Math.abs(o.z - p.z) <= 38;
}
function campPortInView160(g) {
  let p = CAMP_PORT_ORIGIN160, o = g.world.hero;
  return o.x > p.x - 19 && o.x < p.x + 100 && Math.abs(o.z - p.z) < 57;
}
function campPortOfficeMarker160(h, g, root) {
  let button = document.createElement("button");
  return button.type = "button", button.className = "port160-open", button.hidden = !0, button.innerHTML = campEstateIcon46("barge") + "<span></span>", button.querySelector("span").textContent = estateWords("Морской порт", "Sea port"), button.onclick = () => {
    campPortNear160(g) && h.openSeaPort160();
  }, root.append(button), button;
}
var campPortKinds160 = ["pine", "birch", "oak", "spruce"], campPortOrders160 = { 500: { coins: 16e3, seconds: 26 }, 1e3: { coins: 34750, seconds: 36 }, 5e3: { coins: 192500, seconds: 60 } }, campPortCrewCost160 = [0, 4200, 7800, 12600], campPortCap160 = 5400, campPortCommonCap160 = 240, campPortGrovePlans160 = [
  { name: "Смоляная делянка", kind: "pine", stems: 16, haul: 14, cut: 4.6, regen: 290 },
  { name: "Светлая делянка", kind: "birch", stems: 16, haul: 18, cut: 5.2, regen: 340 },
  { name: "Каменный склон", kind: "oak", stems: 15, haul: 22, cut: 6.2, regen: 420 },
  { name: "Дальняя ель", kind: "spruce", stems: 17, haul: 24, cut: 5.8, regen: 360 }
], campPortEmpty160 = () => ({ pine: 0, birch: 0, oak: 0, spruce: 0 }), campPortInt160 = (v, max = 1e9) => Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0, campPortTime160 = (v, max = 600) => Number.isFinite(v) ? Math.max(0, Math.min(max, v)) : 0, campPortTotal160 = (m) => campPortKinds160.reduce((n, k) => n + (m?.[k] || 0), 0), campPortMix160 = (raw, max = campPortCap160) => {
  let result = campPortEmpty160(), left = max;
  for (let k of campPortKinds160)
    result[k] = campPortInt160(raw?.[k], left), left -= result[k];
  return result;
};
function campPortMove160(a, b, n) {
  let done = 0;
  for (let k of campPortKinds160) {
    let take = Math.min(n - done, a[k]);
    if (a[k] -= take, b[k] += take, done += take, done >= n) break;
  }
  return done;
}
var CAMP_PORT_RAIL_LOAD_SEC164 = 7, CAMP_PORT_APRON_CAP165 = 120, CAMP_PORT_SHUTTLE_CAP165 = 24, CAMP_PORT_SHUTTLE_TIME165 = Object.freeze({ pick: 1.3, haul: 6, drop: 1.7, return: 5.6 });
function campPortApronRestore165(raw) {
  let mix = campPortMix160(raw?.mix, CAMP_PORT_APRON_CAP165), old = raw?.shuttle, carried = campPortMix160(old?.mix, CAMP_PORT_SHUTTLE_CAP165), cargo = campPortTotal160(carried), op2 = old?.phase, phase = cargo ? ["pick", "haul", "drop"].includes(op2) ? op2 : "drop" : op2 === "return" ? "return" : "idle", elapsed = phase === op2 ? campPortTime160(old?.elapsed, CAMP_PORT_SHUTTLE_TIME165[phase] || 0) : 0;
  return {
    mix,
    stock: campPortTotal160(mix),
    capacity: CAMP_PORT_APRON_CAP165,
    shuttle: {
      phase,
      cargo,
      mix: carried,
      elapsed,
      progress: CAMP_PORT_SHUTTLE_TIME165[phase] ? elapsed / CAMP_PORT_SHUTTLE_TIME165[phase] : 0,
      blocked: phase === "drop" && old?.blocked === !0 && elapsed === CAMP_PORT_SHUTTLE_TIME165.drop
    }
  };
}
function campPortApronCommitted165(s) {
  return campPortTotal160(s.inbound) + (s.train.direction === "in" ? campPortTotal160(s.train.mix) : 0) + campPortTotal160(s.apron.mix) + campPortTotal160(s.apron.shuttle.mix);
}
function campPortApronUpdate165(a) {
  let f = a.shuttle;
  a.stock = campPortTotal160(a.mix), f.cargo = campPortTotal160(f.mix), f.progress = Math.min(1, f.elapsed / (CAMP_PORT_SHUTTLE_TIME165[f.phase] || 1));
}
function campPortYield166(g, f) {
  let h = g.world?.hero, move = f.phase === "haul" || f.phase === "return";
  if (!h || !move || !Number.isFinite(h.x) || !Number.isFinite(h.z) || g.passenger39?.aboard) return !1;
  let { x: ax2, z: az } = CAMP_PORT_ORIGIN160, x = h.x - ax2, z = h.z - az;
  if (x < 40 || x > 55.7 || z < -3.7 || z > 7.4) return !1;
  let trip = Math.max(0, Math.min(1, f.elapsed / CAMP_PORT_SHUTTLE_TIME165[f.phase])), d = f.phase === "haul" ? 1 : -1, t = d === 1 ? trip : 1 - trip, reach = f.yielding ? 0.132 : 0.1, r = f.yielding ? 1.73 : 1.49, p = campPortApronPath165(t);
  for (let i = 1; i <= 3; i++) {
    let q = campPortApronPath165(Math.max(0, Math.min(1, t + d * reach * i / 3))), a = q[0] - p[0], b = q[1] - p[1], s = Math.max(0, Math.min(1, ((x - p[0]) * a + (z - p[1]) * b) / (a * a + b * b || 1)));
    if ((x - p[0] - a * s) ** 2 + (z - p[1] - b * s) ** 2 < r * r) return !0;
    p = q;
  }
  return !1;
}
function campPortCrossingPaint166(b) {
  for (let i = 0; i < 9; i++) {
    let x = 49.55 + i * 0.49, z = 2.59 + 0.032 * Math.sin(i * 1.2), l = 1.69 + 0.16 * Math.sin(i * 0.91), lighten = i % 3 === 0 ? "#d4bf90" : "#c2b088";
    b.quad([x - 0.116, 0.042, z - l * 0.5], [x - 0.116, 0.042, z + l * 0.5], [x + 0.116, 0.042, z + l * 0.5], [x + 0.116, 0.042, z - l * 0.5], lighten, 0.9 + 0.08 * Math.sin(i * 2));
  }
  for (let i = 0; i < 4; i++) {
    let x = 50.88 + i * 0.3, z = 1.42 + 0.06 * i;
    b.quad([x, 0.044, z], [x - 0.08, 0.044, z + 0.11], [x + 0.13, 0.044, z + 0.25], [x + 0.22, 0.044, z + 0.1], "#c9a453");
  }
}
function campPortApronTick165(g, s, dt) {
  let a = s.apron, f = a.shuttle;
  if (f.yielding = campPortYield166(g, f), f.yielding) return;
  if (f.phase === "idle") {
    if (!campPortTotal160(a.mix) || campPortTotal160(s.warehouses) >= campPortCap160) return;
    campPortMove160(a.mix, f.mix, CAMP_PORT_SHUTTLE_CAP165) && (f.phase = "pick", f.elapsed = 0, f.blocked = !1, campPortDirty160(g));
    return;
  }
  let duration = CAMP_PORT_SHUTTLE_TIME165[f.phase];
  if (f.elapsed = Math.min(duration, f.elapsed + dt), !(f.elapsed < duration)) {
    if (f.phase === "drop") {
      if (campPortMove160(f.mix, s.warehouses, Math.max(0, campPortCap160 - campPortTotal160(s.warehouses))) && campPortDirty160(g), campPortTotal160(f.mix)) {
        f.blocked = !0;
        return;
      }
      f.phase = "return", f.elapsed = 0, f.blocked = !1, campPortDirty160(g);
      return;
    }
    f.phase = f.phase === "pick" ? "haul" : f.phase === "haul" ? "drop" : "idle", f.elapsed = 0, f.blocked = !1, campPortDirty160(g);
  }
}
function campPortRestore160(raw) {
  let phases = ["idle", "out", "cut", "haul", "wait"], s = {
    open: raw?.open === !0,
    works172: campPortBuildRestore172(raw, raw?.open === !0),
    route: raw?.route === "common" ? "common" : "port",
    warehouses: campPortMix160(raw?.warehouses),
    common: campPortMix160(raw?.common, campPortCommonCap160),
    inbound: campPortMix160(raw?.inbound, 120),
    apron: campPortApronRestore165(raw?.apron),
    order: null,
    ship: { phase: "moored", progress: 0, elapsed: 0 },
    train: { phase: "idle", cargo: 0, progress: 0, elapsed: 0, mix: campPortEmpty160(), direction: "in" },
    forklift: { phase: "idle", cargo: 0, progress: 0, elapsed: 0, mix: campPortEmpty160() },
    done: campPortInt160(raw?.done),
    shipped: campPortInt160(raw?.shipped),
    gross: campPortInt160(raw?.gross, Number.MAX_SAFE_INTEGER),
    localDelivered: campPortInt160(raw?.localDelivered),
    imported: campPortInt160(raw?.imported),
    harvest: campPortInt160(raw?.harvest),
    largest: campPortOrders160[+raw?.largest] ? +raw.largest : 0,
    last: null,
    crews: []
  };
  if (s.done && campPortOrders160[+raw?.last?.qty]) {
    let qty2 = +raw.last.qty;
    s.last = { qty: qty2, coins: campPortOrders160[qty2].coins };
  }
  s.crews = campPortGrovePlans160.map((d, i) => {
    let p = raw?.crews?.[i], hired = !!(i === 0 ? s.open : p?.hired === !0), phase2 = hired && phases.includes(p?.phase) ? p.phase : "idle", cargo = hired && ["haul", "wait"].includes(phase2) ? campPortInt160(p?.cargo, 32) : 0;
    !cargo && ["haul", "wait"].includes(phase2) && (phase2 = "idle");
    let maxTrees = d.stems, regrow = Array.from({ length: maxTrees }, (_, k) => campPortTime160(p?.regrow?.[k], d.regen));
    return {
      hired,
      kind: d.kind,
      phase: phase2,
      cargo,
      route: p?.route === "common" ? "common" : p?.route === "port" ? "port" : null,
      destination: p?.destination === "common" ? "common" : "port",
      tree: campPortInt160(p?.tree, maxTrees - 1),
      regrow,
      elapsed: campPortTime160(p?.elapsed, 60),
      progress: 0,
      x: 0,
      z: 0,
      angle: 0,
      swing: 0
    };
  });
  let a = raw?.order, qty = campPortOrders160[+a?.qty] ? +a.qty : 0;
  if (qty) {
    let mix = campPortMix160(a.mix, qty), loading = campPortTotal160(mix) < qty, state = a.state === "sailing" && !loading ? "sailing" : loading ? "loading" : "ready";
    s.order = { qty, mix, loaded: campPortTotal160(mix), state }, state === "sailing" && (s.ship.phase = "sailing", s.ship.elapsed = campPortTime160(raw?.ship?.elapsed, campPortOrders160[qty].seconds), s.ship.progress = s.ship.elapsed / campPortOrders160[qty].seconds);
  }
  !s.order && raw?.ship?.phase === "return" && (s.ship.phase = "return", s.ship.elapsed = campPortTime160(raw?.ship?.elapsed, 14), s.ship.progress = s.ship.elapsed / 14);
  let tr2 = raw?.train, phase = tr2?.phase;
  if (["approach", "unload", "load", "depart"].includes(phase)) {
    let direction = tr2.direction === "out" ? "out" : "in", mix = campPortMix160(tr2.mix, 120);
    (direction === "out" ? phase === "depart" || phase === "load" && campPortTotal160(mix) > 0 : phase === "approach" || phase === "unload" || phase === "depart" && !campPortTotal160(mix)) && (s.train = { phase, cargo: campPortTotal160(mix), mix, direction, elapsed: campPortTime160(tr2.elapsed, phase === "load" ? CAMP_PORT_RAIL_LOAD_SEC164 : 20), progress: 0 });
  }
  let fk = raw?.forklift, fp2 = fk?.phase;
  if (s.order?.state === "loading" && ["pick", "haul", "drop"].includes(fp2) || fp2 === "return") {
    let mix = campPortMix160(fk.mix, fp2 === "return" ? 0 : Math.min(48, s.order.qty - s.order.loaded));
    s.forklift = { phase: fp2, cargo: campPortTotal160(mix), mix, elapsed: campPortTime160(fk.elapsed, CAMP_PORT_LIFT_TIME167[fp2]), progress: 0, lastLanded: fp2 === "return" ? campPortInt160(fk.lastLanded, 48) : 0 };
  }
  return campPortUpdate160(s), s;
}
function campPortState160(g) {
  return g.port160 ??= campPortRestore160();
}
function campPortReady160(g) {
  return !!(g.port160?.open || g.forestLine38?.rail && (g.estateEmpire70?.regions?.length || 0) >= 9);
}
function campPortDirty160(g) {
  g.estateCommitted = !0;
}
function campPortNativeStock160(g, from, k, qty) {
  return from ? typeof campDepotTake38 == "function" ? campDepotTake38(g, "log_" + k, qty) : 0 : typeof campDepotReceive38 == "function" ? campDepotReceive38(g, "log_" + k, qty) : 0;
}
var campPortDefaultLayout160 = {
  crews: [
    { yard: [31, -10], trees: [9, -22] },
    { yard: [39, -10], trees: [23, -22] },
    { yard: [36, 12], trees: [9, 22] },
    { yard: [46, 11], trees: [23, 22] }
  ]
};
function campPortBerth160() {
  return typeof CAMP_PORT_LAYOUT160 < "u" ? CAMP_PORT_LAYOUT160 : campPortDefaultLayout160;
}
function campPortCrewEndpoints160(i, w) {
  let p = campPortBerth160().crews?.[i], yard = p?.yard || [9 + i * 4, 13], woods = p?.trees || [4 + i * 8, 4], row = Math.floor(w.tree / 4), col = w.tree % 4, n = w.tree + 1 + i * 31, jx2 = 0.18 * Math.sin(n * 4.231), jz = 0.18 * Math.cos(n * 3.371), target = p?.targets?.[w.tree] || [woods[0] + (col - 1.5) * 1.05 + jx2, woods[1] + (row - 1.5) * 1.15 + jz];
  return { yard, target };
}
function campPortEase160(t) {
  return t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t);
}
function campPortUpdate160(s) {
  s.stock = campPortTotal160(s.warehouses), s.waiting = campPortTotal160(s.common), s.queued = campPortTotal160(s.inbound), campPortApronUpdate165(s.apron);
  for (let [i, w] of s.crews.entries()) {
    let d = campPortGrovePlans160[i], { yard, target } = campPortCrewEndpoints160(i, w), outward = w.phase === "out" || w.phase === "cut", returning = w.phase === "haul" || w.phase === "wait", at = outward ? w.phase === "cut" ? 1 : campPortEase160(w.elapsed / (d.haul * 0.52)) : returning ? w.phase === "wait" ? 0 : 1 - campPortEase160(w.elapsed / d.haul) : 0;
    w.x = yard[0] + (target[0] - yard[0]) * at, w.z = yard[1] + (target[1] - yard[1]) * at, w.angle = Math.atan2((target[0] - yard[0]) * (outward ? 1 : -1), (target[1] - yard[1]) * (outward ? 1 : -1)), w.progress = w.phase === "cut" ? Math.min(1, w.elapsed / d.cut) : outward ? at : returning ? 1 - at : 0, w.swing = w.phase === "cut" ? w.elapsed * 2.05 % 1 : 0;
  }
  let t = s.train, f = s.forklift;
  t.cargo = campPortTotal160(t.mix), t.progress = Math.min(1, t.elapsed / ({ approach: 18, unload: 7, load: CAMP_PORT_RAIL_LOAD_SEC164, depart: 18 }[t.phase] || 1)), f.cargo = campPortTotal160(f.mix), f.progress = Math.min(1, f.elapsed / (CAMP_PORT_LIFT_TIME167[f.phase] || 1)), s.order && (s.order.loaded = campPortTotal160(s.order.mix));
}
function campPortCrewTick160(g, s, i, dt) {
  let w = s.crews[i], d = campPortGrovePlans160[i];
  if (!w.hired) return;
  for (let n = 0; n < w.regrow.length; n++) w.regrow[n] > 0 && (w.regrow[n] = Math.max(0, w.regrow[n] - dt));
  let dest = w.destination === "common" ? s.common : s.warehouses, cap = w.destination === "common" ? campPortCommonCap160 : campPortCap160;
  if (w.phase === "idle") {
    let route = w.route || s.route;
    if (campPortTotal160(route === "common" ? s.common : s.warehouses) >= (route === "common" ? campPortCommonCap160 : campPortCap160) - 8) return;
    for (let n = 1; n <= d.stems; n++) {
      let j = (w.tree + n) % d.stems;
      if (!(w.regrow[j] > 0)) {
        w.tree = j, w.destination = route, w.phase = "out", w.elapsed = 0;
        return;
      }
    }
    return;
  }
  if (w.phase === "wait" || w.phase === "haul" && w.elapsed >= d.haul) {
    let incoming = w.destination === "port" ? campPortApronCommitted165(s) : 0, got = Math.min(w.cargo, Math.max(0, cap - campPortTotal160(dest) - incoming));
    got && (dest[w.kind] += got, w.cargo -= got, campPortDirty160(g)), w.phase = w.cargo ? "wait" : "idle", w.elapsed = 0;
    return;
  }
  if (w.elapsed += dt, w.phase === "out" && w.elapsed >= d.haul * 0.52) {
    w.phase = "cut", w.elapsed = 0;
    return;
  }
  w.phase === "cut" && w.elapsed >= d.cut && (w.cargo = 12 + (i * 3 + w.tree * 7) % 9, w.regrow[w.tree] = d.regen, s.harvest += w.cargo, w.phase = "haul", w.elapsed = 0, campPortDirty160(g));
}
function campPortTrainTick160(g, s, dt) {
  let t = s.train, native = g.pads?.get?.("pad_wood");
  if (t.phase === "idle") {
    campPortTotal160(s.inbound) ? (t.direction = "in", t.phase = "approach", campPortMove160(s.inbound, t.mix, 120), t.elapsed = 0, campPortDirty160(g)) : native?.built && native.cap > native.stock.length && campPortTotal160(s.common) && (t.direction = "out", t.phase = "load", campPortMove160(s.common, t.mix, Math.min(72, native.cap - native.stock.length)), t.elapsed = 0, campPortDirty160(g));
    return;
  }
  if (t.elapsed += dt, t.phase === "approach" && t.elapsed >= 18) {
    t.phase = "unload", t.elapsed = 0, campPortDirty160(g);
    return;
  }
  if (t.phase === "load" && t.elapsed >= CAMP_PORT_RAIL_LOAD_SEC164) {
    t.phase = "depart", t.elapsed = 0, campPortDirty160(g);
    return;
  }
  if (t.phase === "unload" && t.elapsed >= 7) {
    campPortMove160(t.mix, s.apron.mix, Math.max(0, CAMP_PORT_APRON_CAP165 - campPortTotal160(s.apron.mix))) && campPortDirty160(g), campPortTotal160(t.mix) ? t.elapsed = 7 : (t.phase = "depart", t.elapsed = 0, campPortDirty160(g));
    return;
  }
  if (t.phase === "depart" && t.elapsed >= 18) {
    if (t.direction === "out") {
      for (let k of campPortKinds160) {
        if (!t.mix[k]) continue;
        let n = campPortNativeStock160(g, !1, k, t.mix[k]);
        t.mix[k] -= n, s.localDelivered += n;
      }
      if (campPortTotal160(t.mix)) {
        t.elapsed = 18;
        return;
      }
    }
    t.phase = "idle", t.elapsed = 0, campPortDirty160(g);
  }
}
function campPortLoadTick160(g, s, dt) {
  let f = s.forklift, a = s.order;
  if (f.phase === "idle") {
    if (a?.state !== "loading" || !campPortTotal160(s.warehouses)) return;
    campPortMove160(s.warehouses, f.mix, Math.min(48, a.qty - campPortTotal160(a.mix))), campPortTotal160(f.mix) && (f.phase = "pick", f.elapsed = 0, campPortDirty160(g));
    return;
  }
  f.elapsed += dt;
  let d = CAMP_PORT_LIFT_TIME167[f.phase];
  f.elapsed < d || (f.elapsed = 0, f.phase === "pick" ? f.phase = "haul" : f.phase === "haul" ? f.phase = "drop" : f.phase === "drop" ? (a && (f.lastLanded = campPortMove160(f.mix, a.mix, a.qty - campPortTotal160(a.mix)), campPortTotal160(a.mix) >= a.qty && (a.state = "ready")), campPortTotal160(f.mix) && campPortMove160(f.mix, s.warehouses, campPortTotal160(f.mix)), f.phase = "return", campPortDirty160(g)) : f.phase = "idle");
}
function campPortShipTick160(g, s, dt) {
  let t = s.ship, a = s.order;
  if (t.phase === "moored") return;
  t.elapsed += dt;
  let duration = t.phase === "sailing" ? campPortOrders160[a?.qty]?.seconds : 14;
  if (!duration) {
    t.phase = "moored", t.elapsed = t.progress = 0;
    return;
  }
  if (t.progress = Math.min(1, t.elapsed / duration), !(t.elapsed < duration))
    if (t.phase === "sailing" && a?.state === "sailing" && campPortTotal160(a.mix) === a.qty) {
      let coin = campPortOrders160[a.qty].coins, newTier = a.qty > s.largest;
      s.order = null, s.done++, s.shipped += a.qty, s.gross += coin, s.largest = Math.max(s.largest, a.qty), s.last = { qty: a.qty, coins: coin }, t.phase = "return", t.progress = t.elapsed = 0, g.table = (g.table || 0) + coin, newTier && CampRevealQueue195.add(g, "port.paid" + a.qty, { paid: coin, cargo: a.qty }), g.stats && (g.stats.earned = (g.stats.earned || 0) + coin, g.stats.lastProgress = Math.max(g.stats.lastProgress || 0, g.time || 0)), campPortDirty160(g);
    } else
      t.phase = "moored", t.progress = t.elapsed = 0, campPortDirty160(g);
}
function campPortTick160(g, dt) {
  if (!g.port160 || !Number.isFinite(dt) || dt <= 0) return;
  let s = g.port160;
  if (campPortBuildTick172(g, s, Math.min(dt, 2)), !s.open) return;
  let left = Math.min(dt, 2);
  for (; left > 1e-6; ) {
    let slice = Math.min(0.12, left);
    left -= slice;
    for (let i = 0; i < s.crews.length; i++) campPortCrewTick160(g, s, i, slice);
    campPortLevel172(s) >= 2 && (campPortTrainTick160(g, s, slice), campPortApronTick165(g, s, slice)), campPortLoadTick160(g, s, slice), campPortShipTick160(g, s, slice);
  }
  campPortUpdate160(s);
}
function campPortAction160(g, action, arg) {
  let s = campPortState160(g);
  if (action === "deposit173") return campPortDeposit173(g, s);
  if (action === "build172" || action === "open" && !s.open) return campPortBuildStart172(g, s);
  if (action === "open") return s.open;
  if (!s.open) return !1;
  if (action === "crew" || action === "hire") {
    let i = Number(arg), w = s.crews[i], cost = campPortCrewCost160[i];
    if (!Number.isInteger(i) || !w || w.hired || i >= 2 && campPortLevel172(s) < 3 || g.coins < cost) return !1;
    g.coins -= cost, w.hired = !0;
  } else if (action === "route")
    if (Array.isArray(arg)) {
      let [i, route] = arg, w = s.crews[i];
      if (!w || !["port", "common", null].includes(route) || route === "common" && campPortLevel172(s) < 2) return !1;
      w.route = route;
    } else {
      if (!["port", "common"].includes(arg) || arg === "common" && campPortLevel172(s) < 2) return !1;
      s.route = arg;
    }
  else if (action === "contract" || action === "order") {
    let qty = Number(arg);
    if (!campPortOrders160[qty] || s.order || s.ship.phase !== "moored" || qty > 500 && campPortLevel172(s) < 3 || qty === 1e3 && s.largest < 500 || qty === 5e3 && s.largest < 1e3) return !1;
    s.order = { qty, state: "loading", mix: campPortEmpty160(), loaded: 0 };
  } else if (action === "launch" || action === "ship") {
    let a = s.order;
    if (!a || a.state !== "ready" || a.loaded !== a.qty || s.ship.phase !== "moored" || !campPortClear167(s)) return !1;
    a.state = "sailing", s.ship.phase = "sailing", s.ship.elapsed = s.ship.progress = 0, s.done || CampRevealQueue195.add(g, "port.voyage");
  } else if (action === "cancel") {
    let a = s.order;
    if (!a || a.state === "sailing") return !1;
    let recover = campPortTotal160(a.mix) + campPortTotal160(s.forklift.mix);
    if (campPortTotal160(s.warehouses) + recover + campPortApronCommitted165(s) > campPortCap160) return !1;
    campPortMove160(a.mix, s.warehouses, recover), campPortMove160(s.forklift.mix, s.warehouses, recover), s.order = null, s.forklift.phase = "idle", s.forklift.elapsed = 0;
  } else if (action === "import") {
    if (campPortLevel172(s) < 2) return !1;
    let queue = campPortTotal160(s.inbound), left = Math.min(72, 120 - queue, campPortCap160 - campPortTotal160(s.warehouses) - campPortApronCommitted165(s));
    if (left <= 0) return !1;
    let before = left;
    for (let k of campPortKinds160) {
      let got = campPortNativeStock160(g, !0, k, left);
      if (s.inbound[k] += got, left -= got, left <= 0) break;
    }
    if (left === before) return !1;
    s.imported += before - left;
  } else return !1;
  return campPortUpdate160(s), campPortDirty160(g), !0;
}
function campPortInfo160(g) {
  return campPortState160(g);
}
var CAMP_PORT_BUILD172 = Object.freeze([
  { name: ["Причал", "Wharf"], benefit: ["Откроет рейс на 500 брёвен", "Opens the 500-log contract"], coins: 3200, boards: 10, seconds: 12 },
  { name: ["Грузовая станция", "Freight terminal"], benefit: ["Поезд сможет возить брёвна в обе стороны", "Railway carries timber both ways"], coins: 4600, boards: 14, seconds: 16 },
  { name: ["База делянок", "Logging base"], benefit: ["Ещё две бригады и заказы на 1 000 и 5 000", "Two more crews and 1,000 / 5,000-log contracts"], coins: 6e3, boards: 18, seconds: 19, delivery: !0 }
]);
function campPortBuildRestore172(raw, open) {
  let q = raw?.works172;
  if (!q) return { level: open ? 3 : 0, left: 0, boards: 0 };
  let lv = campPortInt160(q.level, 3), level = open ? Math.max(1, lv) : 0, d = CAMP_PORT_BUILD172[level], left = campPortTime160(q.left, d?.seconds || 0);
  return { level, left, boards: left > 0 ? d.boards : campPortInt160(q.boards, d?.boards || 0) };
}
function campPortLevel172(s) {
  return s?.works172?.level ?? (s?.open ? 3 : 0);
}
function campPortAtPlan172(g) {
  let h = g.world?.hero;
  return !!h && Math.hypot(h.x - CAMP_PORT_OFFICE160.x, h.z - CAMP_PORT_OFFICE160.z) <= 3.8;
}
function campPortBuildPlan172(g, take = 1 / 0) {
  let removals = /* @__PURE__ */ new Map(), total = 0, gather = (list, id2, cap) => {
    if (!list || cap <= 0) return;
    let picked = removals.get(list) || [];
    removals.set(list, picked);
    for (let i = list.length - 1; i >= 0 && cap > 0 && total < take; i--) list[i] === id2 && (picked.push(i), total++, cap--);
  };
  for (let id2 of campYardPlankIds38(g))
    if (campYardTimber38.includes(id2) && (gather(g.bag, id2, campYardBagFree38(g, id2)), total < take && gather(campDepotPad38(g, id2)?.stock, id2, campDepotFree38(g, id2)), total >= take))
      break;
  return { total, removals };
}
function campPortDeposit173(g, s) {
  let level = campPortLevel172(s), d = CAMP_PORT_BUILD172[level], site = s.works172;
  if (!d || !site || !campPortReady160(g) || !campPortAtPlan172(g) || site.left > 0 || d.delivery && s.largest < 500) return !1;
  let missing = d.boards - site.boards;
  if (missing <= 0) return !1;
  let p = campPortBuildPlan172(g, missing);
  if (!p.total) return !1;
  for (let [list, indices] of p.removals) for (let n of indices.sort((a, b) => b - a)) list.splice(n, 1);
  return site.boards += p.total, campPortDirty160(g), !0;
}
function campPortBlueprintProgress173(s, d) {
  return !s?.works172 || !d ? 0 : s.works172.left > 0 ? 0.48 + 0.52 * (1 - s.works172.left / d.seconds) : 0.48 * s.works172.boards / d.boards;
}
function campPortBuildStart172(g, s) {
  let level = campPortLevel172(s), d = CAMP_PORT_BUILD172[level];
  return !d || !campPortReady160(g) || !campPortAtPlan172(g) || s.works172.left > 0 || g.coins < d.coins || d.delivery && s.largest < 500 || s.works172.boards < d.boards ? !1 : (g.coins -= d.coins, s.works172.left = d.seconds, campPortDirty160(g), !0);
}
function campPortBuildTick172(g, s, dt) {
  let w = s.works172;
  !w || w.left <= 0 || (w.left = Math.max(0, w.left - dt), !(w.left > 1e-7) && (w.left = 0, w.boards = 0, w.level = Math.min(3, w.level + 1), w.level === 1 && (s.open = !0, s.crews[0].hired = !0, s.route = "port"), CampRevealQueue195.add(g, "port.build" + w.level), campPortGround160(g), campPortDirty160(g)));
}
function campPortWorkLabel172(s, w) {
  let l = campPortLevel172(s), d = CAMP_PORT_BUILD172[l];
  return d ? w(...d.name) + " · " + l + "/3" : w("Бухта построена", "Harbor complete");
}
function campPortCrossingPaint172() {
  let b = new CampTimberBatch();
  return campPortCrossingPaint166(b), b.mesh("Rail yard · painted pedestrian crossing");
}
function campPortBlueprint172(root) {
  let v = new rt(), physical = new CampTimberBatch(), ink = new CampTimberBatch();
  v.name = "Чертёж строительства Соляной бухты", v.position.set(34, 0.04, 3.72), root.add(v);
  let mint = "#91edd0", line = "#6dc7bb", fine = "#41877e", amber = "#e2b86d";
  function trace(b, ax2, ay, az, bx2, by, bz, col, w = 0.028) {
    let dx2 = bx2 - ax2, dy = by - ay, dz = bz - az, m = Math.hypot(dx2, dz), ox2 = m > w ? -dz / m * w : w, oz = m > w ? dx2 / m * w : 0;
    m < w && Math.abs(dy) > w ? (b.quad([ax2 - w, ay, az], [ax2 + w, ay, az], [bx2 + w, by, bz], [bx2 - w, by, bz], col), b.quad([ax2, ay, az - w], [ax2, ay, az + w], [bx2, by, bz + w], [bx2, by, bz - w], col)) : (b.quad([ax2 - ox2, ay, az - oz], [ax2 + ox2, ay, az + oz], [bx2 + ox2, by, bz + oz], [bx2 - ox2, by, bz - oz], col), m > w && b.quad([ax2, ay - w, az], [ax2, ay + w, az], [bx2, by + w, bz], [bx2, by - w, bz], col));
  }
  function rect(b, x, y, z, w, d, c, lineWidth = 0.025) {
    for (let side of [-1, 1])
      trace(b, x - w / 2, y, z + side * d / 2, x + w / 2, y, z + side * d / 2, c, lineWidth), trace(b, x + side * w / 2, y, z - d / 2, x + side * w / 2, y, z + d / 2, c, lineWidth);
  }
  physical.box(0, 0.011, 0, 3.96, 0.022, 1.64, "#4e5e54"), physical.box(0, 0.037, 0, 3.78, 0.034, 1.45, "#52695e");
  for (let x of [-1.8, 1.8]) for (let z of [-0.66, 0.66])
    physical.box(x, 0.1, z, 0.2, 0.11, 0.18, "#6c6250"), physical.box(x, 0.165, z, 0.18, 0.035, 0.16, "#c5a267");
  for (let x of [-0.47, 0.47]) for (let z of [0.86, 1.14]) physical.box(x, 0.37, z, 0.115, 0.65, 0.1, "#786646");
  physical.box(0, 0.72, 1, 1.24, 0.095, 0.56, "#977850"), physical.box(0, 0.775, 0.98, 1.09, 0.019, 0.446, "#c0b48d");
  for (let i = 0; i < 5; i++) physical.box(-0.32 + i * 0.15, 0.788, 0.978, 0.012, 8e-3, 0.322, "#83958a");
  for (let i = 0; i < 4; i++) physical.box(-0.015, 0.788, 0.853 + i * 0.081, 0.78, 8e-3, 0.011, "#83958a");
  physical.box(0.32, 0.807, 0.95, 0.4, 0.021, 0.033, "#5d7b74"), physical.box(0.15, 0.807, 1.015, 0.035, 0.021, 0.145, "#5d7b74"), rect(ink, 0, 0.078, 0, 3.62, 1.32, mint, 0.024);
  for (let x = -1.6; x <= 1.61; x += 0.2) trace(ink, x, 0.071, -0.62, x, 0.071, 0.62, fine, 8e-3);
  for (let z = -0.6; z <= 0.61; z += 0.2) trace(ink, -1.79, 0.071, z, 1.79, 0.071, z, fine, 8e-3);
  for (let x of [-1, 1]) for (let z of [-1, 1])
    trace(ink, x * 1.58, 0.083, z * 0.62, x * 1.8, 0.083, z * 0.62, amber, 0.03), trace(ink, x * 1.75, 0.083, z * 0.62, x * 1.75, 0.083, z * 0.38, amber, 0.03);
  let plans = [new CampTimberBatch(), new CampTimberBatch(), new CampTimberBatch()], pier = plans[0], rail = plans[1], woods = plans[2];
  rect(pier, 0, 0.37, 0, 2.7, 0.8, mint, 0.02);
  for (let i = 0; i < 11; i++) {
    let x = -1.29 + i * 0.258;
    if (trace(pier, x, 0.37, -0.39, x, 0.37, 0.39, line, 0.012), i % 2 === 0) for (let z of [-0.38, 0.38]) trace(pier, x, 0.09, z, x, 0.37, z, mint, 0.014);
  }
  for (let z of [-0.38, 0.38]) trace(pier, -1.33, 0.21, z, 1.33, 0.21, z, line, 0.015);
  for (let z of [-0.25, 0.25]) trace(rail, -1.4, 0.14, z, 1.4, 0.14, z, mint, 0.023);
  for (let x = -1.36; x < 1.38; x += 0.23) trace(rail, x, 0.095, -0.38, x, 0.095, 0.38, line, 0.016);
  for (let x of [-0.85, 0.84]) {
    for (let z of [-0.42, 0.42]) trace(rail, x, 0.09, z, x, 0.72, z, mint, 0.018);
    trace(rail, x, 0.72, -0.45, x, 0.72, 0.45, mint, 0.022);
  }
  for (let z of [-0.42, 0.42]) trace(rail, -0.85, 0.72, z, 0.84, 0.72, z, mint, 0.022);
  trace(rail, 0.1, 0.72, 0, 0.1, 0.31, 0, line, 0.015), rect(rail, 0.1, 0.31, 0, 0.34, 0.19, amber, 0.014);
  for (let [x, z, h] of [[-1.09, -0.14, 0.57], [-0.42, 0.17, 0.7], [0.25, -0.17, 0.66], [0.97, 0.15, 0.74]]) {
    trace(woods, x, 0.08, z, x, h + 0.08, z, line, 0.019);
    for (let i = 0; i < 2; i++) {
      let r = i ? 0.217 : 0.286, y = 0.18 + i * 0.19, k = h + 0.17 - (1 - i) * 0.22, loop = [[x - r, z], [x, z - r], [x + r, z], [x, z + r]];
      loop.forEach(([a, b], j) => {
        let [c, d] = loop[(j + 1) % 4];
        trace(woods, a, y, b, c, y, d, mint, 0.014), trace(woods, a, y, b, x, k, z, mint, 0.014);
      });
    }
  }
  function glow(batch, name, opacity) {
    let m = batch.mesh(name);
    m.castShadow = m.receiveShadow = !1, m.renderOrder = 12;
    let a = m.material;
    return a.transparent = !0, a.opacity = opacity, a.depthWrite = !1, a.emissive?.set("#328a7c"), m;
  }
  for (let [x, z] of [[-2.85, 0.83], [2.75, 1.08]]) {
    for (let dx2 of [-0.34, 0.34]) physical.box(x + dx2, 0.057, z, 0.11, 0.09, 0.48, "#806443");
    for (let layer = 0; layer < 3; layer++) for (let row = 0; row < 3; row++) physical.box(x, 0.126 + layer * 0.074, z + (row - 1) * 0.146, 0.94 - (layer === 2 ? 0.13 : 0), 0.066, 0.125, layer === 2 ? "#b28c5e" : "#9e7549");
    for (let m = 0; m < 4; m++) physical.box(x + (m - 1.5) * 0.25, 0.037, z - 0.48 - 0.1 * Math.sin(m * 2.1), 0.096, 0.045, 0.12, ["#9d937c", "#77796a", "#887d67", "#aaa088"][m], 0.13 * m);
  }
  for (let [x, z] of [[-2.42, -0.77], [2.49, -0.77], [-2.47, 1.38], [2.48, 1.38]])
    physical.box(x, 0.2, z, 0.078, 0.39, 0.081, "#785e3e"), physical.box(x, 0.345, z, 0.086, 0.105, 0.09, "#e5bb63"), physical.box(x, 0.039, z, 0.23, 0.057, 0.23, "#696d53");
  let track = new CampTimberBatch(), fill = new CampTimberBatch(), scan = new CampTimberBatch();
  track.box(0, 0.095, -0.78, 3.6, 0.032, 0.088, "#384a43"), fill.box(0.5, 0.105, 0, 1, 0.028, 0.057, "#dcb675"), scan.box(0, 0.078, 0, 0.048, 0.018, 1.29, mint);
  let progress = glow(fill, "Ход строительства", 0.93), cursor = glow(scan, "Сканирующая линия", 0.3), layers = plans.map((p, i) => glow(p, ["Контур причала", "Контур ж/д терминала", "Контур делянок"][i], 0.85));
  return v.add(physical.mesh("Планшет на козлах и строительная плита"), track.mesh("Шкала стройки"), glow(ink, "Разметка фундамента", 0.72), progress, cursor, ...layers), v.userData.portBlueprint172 = { layers, progress, cursor }, campPortBlueprintPaint172(v, 0, 0, 0), v;
}
function campPortBlueprintPaint172(group, phase, progress, clock) {
  if (!group) return;
  phase = Number(phase);
  let d = group.userData.portBlueprint172;
  if (group.visible = Number.isInteger(phase) && phase >= 0 && phase < 3, !group.visible) return;
  let p = Math.max(0, Math.min(1, Number(progress) || 0)), t = Number(clock) || 0;
  d.progress.scale.x = 3.52 * p, d.progress.position.set(-1.76, 0, -0.78), d.progress.visible = p > 1e-3, d.cursor.position.x = -1.76 + (t > 0 ? t * 0.53 % 3.52 : 1.76), d.cursor.material.opacity = t > 0 ? 0.36 : 0.18, d.layers.forEach((m, i) => {
    m.visible = phase === i, m.visible && (m.material.opacity = 0.68 + p * 0.24, m.position.y = t > 0 ? Math.sin(t * 1.6) * 0.015 : 0);
  });
}
function campPortPalette160(i, a) {
  return a[(i % a.length + a.length) % a.length];
}
function campPortHash160(x, z) {
  let v = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return v - Math.floor(v);
}
function campPortCylinder160(b, x, y, z, r, len, k, col, end) {
  let p = (i, side) => [x + Math.cos(i * Math.PI / 4) * r, y + Math.sin(i * Math.PI / 4) * r, z + side * len * 0.5];
  for (let i = 0; i < 8; i++) {
    let u = p(i, -1), v = p(i + 1, -1), w = p(i + 1, 1), q = p(i, 1);
    b.quad(u, v, w, q, col, 0.84 + 0.2 * Math.max(0, Math.sin((i + 0.5) * Math.PI / 4))), b.face([x, y, z - len / 2], v, u, end || col, 0.96), b.face([x, y, z + len / 2], q, w, end || col, 1.06);
  }
}
function campPortPallet160(b, x, z, width = 1.6, depth = 1.2, y = 0) {
  for (let i = -1; i <= 1; i++) b.box(x + i * width * 0.31, y + 0.055, z, 0.115, 0.11, depth, "#654630");
  for (let i = 0; i < 6; i++) b.box(x, y + 0.13, z + (i - 2.5) * depth / 6, width, 0.09, depth / 6 - 0.021, i % 2 ? "#ab784c" : "#977046");
}
function campPortTimber160(b, x, z, n = 4, len = 2.4, y = 0.19) {
  for (let i = 0; i < n; i++) for (let k = 0; k < Math.max(1, 4 - i); k++)
    campPortCylinder160(b, x + 0.39 * (k - (3 - i) * 0.5), y + 0.17 + i * 0.28, z + 0.04 * Math.sin(i * 11 + k), 0.181, len + 0.08 * Math.sin(k * 4 + i), 8, campPortPalette160(k + i, ["#8c5e39", "#97704b", "#775234"]), i % 2 ? "#d1a46b" : "#c3935b");
  for (let dz of [-len * 0.33, len * 0.33]) b.box(x, y + 0.12 + n * 0.27, z + dz, Math.max(0.48, (4 - n) * 0.4), 0.035, 0.076, "#665642");
}
function campPortShed160(b, x, z, w, d, green = !1) {
  let wall = green ? "#597360" : "#8c6650", trim = green ? "#324d40" : "#563930", roof = green ? "#557360" : "#72635a";
  b.box(x, 0.16, z, w + 0.28, 0.29, d + 0.24, "#8d8174");
  for (let q of [-1, 1]) for (let i = 0; i < Math.ceil(d / 0.32); i++) {
    let zz = z - d / 2 + 0.16 + i * 0.32;
    zz > z + d / 2 || b.box(x + q * (w / 2 - 0.06), 3.65 / 2, zz, 0.12, 3.65 - 0.13, 0.306, i % 4 === 0 ? trim : wall);
  }
  for (let q of [-1, 1]) for (let i = 0; i < Math.ceil(w / 0.29); i++) {
    let xx2 = x - w / 2 + 0.145 + i * 0.29;
    (q < 0 || Math.abs(xx2 - x) > 1.61) && b.box(xx2, 3.65 / 2, z + q * (d / 2 - 0.05), 0.282, 3.65 - 0.12, 0.1, i % 5 ? wall : trim);
  }
  for (let dx2 of [-w / 2, -1.64, 1.64, w / 2]) b.box(x + dx2, 3.65 * 0.49, z + d / 2, 0.15, 3.65, 0.16, trim);
  b.box(x, 3.65 - 0.17, z + d / 2, 3.4, 0.25, 0.22, trim);
  for (let side of [-1, 1]) {
    let ax2 = x + side * (w / 2 + 0.32), z02 = z - d / 2 - 0.32, z12 = z + d / 2 + 0.32, line = (p, zz, dy = 0) => [x + (ax2 - x) * p, 5.2 + (3.65 - 5.2) * p + dy, zz];
    b.quad(line(0, z02), line(1, z02), line(1, z12), line(0, z12), roof);
    for (let v = z02; v < z12; v += 0.32) b.quad(line(0, v, 0.02), line(1, v, 0.02), line(1, Math.min(v + 0.25, z12), 0.02), line(0, Math.min(v + 0.25, z12), 0.02), campPortPalette160(Math.floor(v * 9), [roof, "#6b7263", "#596a5b"]), 0.95);
    b.box(ax2, 3.65 - 0.03, z, 0.15, 0.16, d + 0.32 * 2 + 0.08, trim);
  }
  b.box(x, 5.2 + 0.04, z, 0.19, 0.095, d + 0.32 * 2, trim);
  for (let dx2 of [-1, 1]) {
    let zz = z + d / 2 + 0.05;
    b.box(x + dx2 * 1.63, 0.17, zz, 0.13, 0.13, 0.125, "#c2a675"), b.box(x + dx2 * 1.94, 2.62, zz, 0.57, 0.78, 0.045, "#2c403c"), b.box(x + dx2 * 1.94, 2.62, zz + 0.034, 0.48, 0.668, 0.024, "#8ea7a0"), b.box(x + dx2 * 1.94, 2.62, zz + 0.059, 0.036, 0.67, 0.025, trim), b.box(x + dx2 * 1.94, 2.62, zz + 0.06, 0.48, 0.034, 0.025, trim);
  }
  for (let i = 0; i < 3; i++)
    campPortPallet160(b, x + (i - 1) * 1.34, z + d / 2 + 1.4, 1.18, 1.06), b.box(x + (i - 1) * 1.34, 0.55, z + d / 2 + 1.4, 0.98, 0.71, 0.88, i % 2 ? "#b98b53" : "#8f6947");
}
function campPortCoastDressing162(coast, woods, shore) {
  for (let sign of [-1, 1])
    for (let i = 0; i < 50; i++) {
      let r = campPortHash160(i, 71 + sign), seed = campPortHash160(i, 141 - sign), z = sign * (7.2 + i * 0.59 + (r - 0.5) * 0.55), x = shore(z) + (0.42 + r * 0.76) * (i % 4 === 0 ? -1 : 1), scale = 0.16 + 0.48 * seed, tint = ["#6a7168", "#81877a", "#969688", "#777c70"][(i + sign + 5) % 4];
      for (let j = 0; j < (i % 7 === 0 ? 3 : 1); j++)
        campNorthCone38(coast, x - j * 0.2, z + j * 0.27, -0.155 + i % 4 * 0.034, scale * (0.37 + r * 0.22), scale * (1 - j * 0.16), tint, seed * 6.28 + j, 7);
    }
  for (let i = 0; i < 250; i++) {
    let a = campPortHash160(i, 63), q = campPortHash160(i, 141), r = campPortHash160(i, 285), x = 2 + a * 56, z = (i % 2 ? -1 : 1) * (11 + 26 * q);
    if (x > shore(z) - 3 || x > 25 && Math.abs(z) < 25.8 || a > 0.45 && Math.abs(z) < 15.8) continue;
    let size = 0.2 + 0.37 * r, turn = a * 6.28, base = 0.047, shades = ["#4f6951", "#657c54", "#758354", "#82905c", "#726d4a"];
    for (let j = 0; j < 5; j++) {
      let theta = turn + j * 2.4, reach = size * (0.31 + j * 0.1), dx2 = Math.cos(theta), dz = Math.sin(theta), ww = 0.023 + j * 3e-3, leaf = [x + dx2 * reach, base + size * (0.61 + 0.32 * Math.sin(j + r)), z + dz * reach];
      woods.face([x - dz * ww, base, z + dx2 * ww], [x + dz * ww, base, z - dx2 * ww], leaf, shades[(i + j) % 5]), woods.face([x + dz * ww, base, z - dx2 * ww], [x - dz * ww, base, z + dx2 * ww], leaf, shades[(i + j) % 5], 0.92);
    }
  }
}
function campPortRoadCenter163(x) {
  return 2.32 + 0.32 * Math.sin(x * 0.18) - 0.17 * Math.sin(x * 0.39);
}
function campPortApproach163(b) {
  let half = [-4.35, -3.05, -1.97, -1.15, 0, 1.15, 1.97, 3.05, 4.35], green = new lt("#8c986f"), gravel = new lt("#a09983"), mid = new lt("#9e927b"), make = (i, j) => {
    let x = -9 + 0.5 * i, z = campPortRoadCenter163(x) + half[j] * (1 + 0.095 * Math.sin(i * 0.42)), width = Math.abs(half[j]), strength = Math.max(0, Math.min(1, (4.35 - width) / 2.05)), join = Math.max(0, Math.min(1, (x + 9) / 3.4)), t = (0.76 + 0.1 * campPortHash160(i, j)) * strength * join, c = [green.r + (gravel.r - green.r) * t, green.g + (gravel.g - green.g) * t, green.b + (gravel.b - green.b) * t], core = (1 - Math.min(1, width / 2.3)) * 0.13 * join;
    return [[x, 0.027, z], c.map((v, k) => v + (mid[["r", "g", "b"][k]] - v) * core)];
  }, f = (...vs2) => {
    for (let [p, c] of vs2)
      b.ps.push(...p), b.cs.push(...c);
  };
  for (let i = 0; i < 18; i++) for (let j = 0; j < half.length - 1; j++) {
    let a = make(i, j), v = make(i + 1, j), u = make(i, j + 1), d = make(i + 1, j + 1);
    f(a, u, d), f(a, d, v);
  }
}
function campPortEdgeNature165(coast, woods, shore) {
  for (let patch = 0; patch < 25; patch++) {
    let r = campPortHash160(patch, 901), q = campPortHash160(patch, 947), x = 4 + 24 * r, z = (patch % 2 ? -1 : 1) * (15.6 + 19 * q);
    if (!((x > 8 && x < 11 || x > 22 && x < 25) && Math.abs(z) < 27))
      for (let leaf = 0; leaf < 4; leaf++) {
        let seed = campPortHash160(leaf, patch + 73), angle = leaf * 1.57 + r * 6.28, cx2 = x + 0.84 * Math.cos(angle), cz = z + 0.86 * Math.sin(angle), height = 0.07 + 0.12 * seed, len = 0.34 + 0.32 * seed, shades = ["#4c6650", "#68834e", "#789453", "#8b9b59"];
        for (let k = 0; k < 5; k++) {
          let w = angle + k * 1.28, dx2 = Math.cos(w), dz = Math.sin(w), vx2 = -dz, vz = dx2, foot = [cx2, 0.055, cz], stem = [cx2 + dx2 * len * 0.57, 0.12 + height, cz + dz * len * 0.57], tip = [cx2 + dx2 * len, 0.12 + height * 0.72, cz + dz * len];
          woods.face(foot, [stem[0] + vx2 * 0.042, stem[1], stem[2] + vz * 0.042], tip, shades[k % 4]), woods.face(tip, [stem[0] - vx2 * 0.038, stem[1], stem[2] - vz * 0.038], foot, shades[(k + 1) % 4], 0.92);
          for (let n = 1; n <= 3; n++) {
            let u = n / 4, y = 0.07 + Math.sin(u * 2.9) * height, l = 0.13 * (1 - u) + 0.053, c = [cx2 + dx2 * len * u, y, cz + dz * len * u];
            for (let s of [-1, 1]) {
              let a = [c[0] + vx2 * l * s + dx2 * 0.067, c[1] - 0.012, c[2] + vz * l * s + dz * 0.067], b = [c[0] + dx2 * 0.091, c[1] + 0.012, c[2] + dz * 0.091];
              woods.face(c, a, b, shades[(k + n) % 4], 0.9 + 0.09 * seed), woods.face(b, a, c, shades[(k + n + 1) % 4], 0.85);
            }
          }
        }
      }
  }
  for (let i = 0; i < 34; i++) {
    let r = campPortHash160(i, 738), z = (i % 2 ? -1 : 1) * (19.5 + i * 0.51 + (r - 0.5) * 0.48), x = shore(z) - 0.62 - r * 0.85;
    for (let j = 0; j < 5; j++) {
      let q = campPortHash160(i, j + 811), r22 = 0.048 + 0.16 * q;
      campNorthCone38(coast, x - 0.3 + q * 0.55, z + (j - 2) * 0.15, 0.021, r22 * 0.44, r22, ["#777568", "#777c6a", "#9d967f", "#888373"][j % 4], j * 0.71, 6);
    }
    i % 9 === 4 && (campCookRod35(coast, [x, 0.12, z - 0.51], [x - 0.32, 0.17, z + 0.5], 0.088, 0.047, "#776448", 7), campCookRod35(coast, [x - 0.12, 0.14, z - 0.04], [x - 0.46, 0.22, z + 0.11], 0.035, 0.011, "#79694f", 5));
  }
}
function campPortLand160(b, W, D, shore) {
  let C = /* @__PURE__ */ new Map(), color = (k) => {
    if (!C.has(k)) {
      let c = new lt(k);
      C.set(k, [c.r, c.g, c.b]);
    }
    return C.get(k);
  }, forest = color("#758064"), yard = color("#a69b87"), beach = color("#baa98d"), clamp = (x) => Math.max(0, Math.min(1, x)), mix = (a, b3, t) => a.map((x, i) => x + (b3[i] - x) * t), point = (i, k) => {
    let z = -D + 2 * D * k / 38, join = Math.min(1, Math.max(0, (Math.abs(z - 2.32) - 5.3) / 3.2)), side = -(0.7 + 0.55 * Math.sin(z * 0.46) + 0.32 * Math.sin(z * 0.93)) * join, x = side + (shore(z) - side) * i / 31, distance = shore(z) - x, edge = 1 - clamp(distance / 4.1), damp = (1 - clamp(distance / 1.24)) * 0.58, lane = 1 - clamp((Math.abs(z - campPortRoadCenter163(x)) - 2.08) / 2.4), apron = clamp((x - 27) / 14) * clamp((23 - Math.abs(z)) / 15), timberlip = clamp((Math.abs(z) - 9) / 15) * clamp((30 - x) / 12), relief = 0.14 * timberlip * (0.5 + 0.5 * Math.sin(x * 0.34 + z * 0.57) * Math.cos(z * 0.41)) * clamp((Math.abs(z) - 10) / 4) * clamp(distance / 6), dark = mix(forest, color("#565f42"), timberlip * (0.3 + 0.15 * Math.sin(x * 0.72 - z * 0.61))), woodland = mix(color("#8c986f"), dark, clamp((x + 1.4) / 9.5)), c = mix(mix(mix(woodland, yard, Math.max(lane * 0.84, apron)), beach, edge), color("#847d6a"), damp), micro = 0.96 + campPortHash160(i, k) * 0.077;
    return [[x, 0.025 + relief, z], c.map((t) => t * micro)];
  }, f = (...vertices) => {
    for (let [p, c] of vertices)
      b.ps.push(...p), b.cs.push(...c);
  };
  for (let i = 0; i < 31; i++) for (let k = 0; k < 38; k++) {
    let a = point(i, k), u = point(i, k + 1), d = point(i + 1, k + 1), v = point(i + 1, k);
    f(a, u, d), f(a, d, v);
  }
  for (let k = 0; k < 2 * D; k += 1.3) {
    let z = -D + k, z12 = Math.min(D, z + 1.3), x = shore(z), x12 = shore(z12);
    b.quad([x - 0.075, 0.03, z], [x12 - 0.075, 0.03, z12], [x12 + 1.22, -0.13, z12], [x + 1.22, -0.13, z], "#978c75", 0.92 + 0.1 * campPortHash160(k, 1));
  }
}
function campPortGroundShade160(material) {
  material.customProgramCacheKey = () => "native-port-gravel-v3", material.onBeforeCompile = (sh2) => {
    sh2.vertexShader = `varying vec2 vPortGravel160;
` + sh2.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
vPortGravel160=position.xz;`), sh2.fragmentShader = `varying vec2 vPortGravel160;
     float pHash160(vec2 p){p=fract(p*vec2(123.34,324.51));p+=dot(p,p+19.19);return fract(p.x*p.y);}
     float pSoft160(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
       return mix(mix(pHash160(i),pHash160(i+vec2(1,0)),u.x),mix(pHash160(i+vec2(0,1)),pHash160(i+1.),u.x),u.y);}
   ` + sh2.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
     vec2 px160=vPortGravel160*12.;float f160=1.-smoothstep(.30,.95,length(fwidth(px160)));
     vec2 d160=fract(px160)-.5;float edge160=1.-smoothstep(.032,.14,length(d160));
     float dust160=pSoft160(vPortGravel160*.77);float grit160=pHash160(floor(px160));
     vec2 road163=vPortGravel160;float lane163=2.32+.32*sin(road163.x*.18)-.17*sin(road163.x*.39);
     float cross163=abs(road163.y-lane163),travel163=smoothstep(-9.,-5.45,road163.x)*(1.-smoothstep(40.,58.,road163.x));
     float grain163=pSoft160(road163*vec2(1.8,3.3));
     float track163=(1.-smoothstep(.13,.51,abs(cross163-(1.44+.16*sin(road163.x*.61)))))*travel163;
     float damp163=(.33+.67*pSoft160(road163*vec2(.57,2.6)))*track163;
     float shoulder163=smoothstep(2.1,3.32,cross163)*(1.-smoothstep(3.1,4.35,cross163))*travel163;
     diffuseColor.rgb*=.86+dust160*.22+edge160*(grit160-.43)*f160*.57;
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.73,.66),damp163*(.30+.34*grain163));
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.74,.84,.72),shoulder163*(.19+.39*grain163));
     float work165=smoothstep(30.,38.,road163.x)*(1.-smoothstep(56.,60.,road163.x));
     float yard165=work165*smoothstep(3.65,5.8,abs(road163.y-1.9))*(1.-smoothstep(15.5,23.,abs(road163.y-1.9)));
     float comp165=pSoft160(road163*vec2(.43,.77));
     float wear165=yard165*smoothstep(.46,.81,comp165);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.81,.79,.74),wear165*.57);
     float moss165=work165*smoothstep(18.,26.,abs(road163.y+1.3))*pSoft160(road163*.51);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.74,.86,.68),moss165*.39);
   `);
  };
}
function campPortSea160(x, D) {
  let g = new ke(), points = [], uv = [], sz = 360;
  for (let [a, b] of [[0, -sz], [155, -sz], [155, sz], [0, -sz], [155, sz], [0, sz]])
    points.push(x + a, -0.158, b), uv.push(a, b);
  g.setAttribute("position", new ce(points, 3)), g.setAttribute("uv", new ce(uv, 2)), g.computeBoundingSphere();
  let uniforms = { clock160: { value: 0 }, wharf220: { value: 0 }, deep: { value: new lt("#224a60") }, surf: { value: new lt("#6da898") }, sun: { value: new lt("#efe6c7") } }, M = new xn({ uniforms, side: oi, vertexShader: "varying vec2 w;varying float dist160;void main(){w=uv;vec4 p=modelViewMatrix*vec4(position,1.0);dist160=length(p.xyz);gl_Position=projectionMatrix*p;}", fragmentShader: `
  varying vec2 w;varying float dist160;uniform float clock160,wharf220;uniform vec3 deep,surf,sun;
  void main(){
   float boundary=1.50+.91*sin(w.y*.182)+.23*sin(w.y*.395);
   float d=max(0.,w.x-boundary);
   float a=sin(w.x*.52+w.y*.17-clock160*.82);
   float b=.55*sin(w.x*1.23-w.y*.43+clock160*.69)+.30*sin(w.y*.78+w.x*.24-clock160*.39);
   float ripple=sin(w.x*4.1+w.y*1.8 + b*1.6 - clock160*1.45);
   float sand=1.-smoothstep(.28,4.7,d);
   float shallow=1.-smoothstep(.5,15.5,d);
   float chop=.62*a+.49*b;
   float valley=smoothstep(.16,.78,-chop);
   float farWash=smoothstep(55.,162.,dist160);
   vec3 c=mix(deep,surf,clamp(shallow*.88+.10+a*.045+b*.034,0.,1.));
   c=mix(c,vec3(.37,.40,.28),sand*(.37+.085*a));
   c*=1.-valley*(.070-.031*shallow);
   float edge=d-1.46-.31*sin(clock160*.71+w.y*.24)-.11*b;
   float pockets=.30+.70*smoothstep(-.64,.46,sin(w.y*.52+clock160*.35)+b*.72);
   float foam=(1.-smoothstep(.035,.34,abs(edge)))*pockets;
   float washing=(1.-smoothstep(.035,.26,abs(edge-1.32)))*pockets*.22;
   float gloss=smoothstep(.60,1.09,chop+.11*ripple);
   float pinLight=smoothstep(.68,1.04,chop+.22*ripple)*gloss;
   c=mix(c,vec3(.21,.36,.35),gloss*.085*(1.-farWash));
   float portFoam220=0.;
   if(wharf220>.5&&w.x<19.&&abs(w.y)<4.25){
    float rim=max(abs(w.y)-2.825,w.x-16.67);
    float sheltered=1.-smoothstep(-.30,1.65,rim);
    float contact=1.-smoothstep(.10,.94,abs(rim+.04));
    float spill=1.-smoothstep(.08,.81,abs(rim-.28-.11*b));
    float broken=smoothstep(-.16,.71,.63*ripple+.62*b+.21*a);
    float waveVisible=1.-sheltered*.86;
    c=mix(c,vec3(.023,.055,.064),(.43*sheltered+.24*contact)*(1.-.68*farWash));
    portFoam220=spill*broken*.77*(1.-farWash);
    foam*=waveVisible;
    washing*=waveVisible;
    gloss*=waveVisible;
    pinLight*=waveVisible;
   }
   c=mix(c,sun,clamp(foam*.71+washing*.47+(gloss*.148+pinLight*.098)*(1.-.62*farWash),0.,.74));
   c=mix(c,vec3(.53,.69,.65),portFoam220);
   c=mix(c,deep,smoothstep(66.,200.,dist160)*.42);
   gl_FragColor=vec4(c,1.0);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }` }), m = new Ft(g, M);
  return m.name = "Saltwind · layered seawater", m;
}
function campPortShip160() {
  let root = new rt(), hull = new CampTimberBatch(), deck = new CampTimberBatch(), cargo = [];
  root.name = "Береговой рейс · лесовоз БЛ-04";
  let sections = [[-10, 0.46], [-9.45, 1.05], [-8.65, 1.62], [-7.25, 2.16], [-6, 2.36], [-3.9, 2.36], [0, 2.36], [4.5, 2.35], [6, 2.35], [7.35, 2.02], [8.45, 1.55], [9.35, 0.84], [10, 0.12]], belts = [
    [-0.62, 0.52, "#64352e"],
    [-0.14, 0.78, "#87483c"],
    [0.035, 0.82, "#a75844"],
    [0.2, 0.87, "#373f3a"],
    [0.37, 0.91, "#354e4b"],
    [0.67, 0.96, "#3e5b56"],
    [0.83, 0.985, "#53756a"],
    [0.98, 1, "#d5c294"],
    [1.045, 1, "#4f6a5e"],
    [1.18, 1, "#627565"]
  ], tips = (z, y) => Math.max(0, (Math.abs(z) - 7) / 3) * 0.14 * Math.max(0, y);
  function profile(section, band, side = 1) {
    return [side * section[1] * band[1], band[0] + tips(section[0], band[0]), section[0]];
  }
  for (let i = 0; i < sections.length - 1; i++) {
    let a = sections[i], b = sections[i + 1], wa2 = a[1], wb2 = b[1], za2 = a[0], zb2 = b[0], ya2 = 1.178 + tips(za2, 1.178), yb2 = 1.178 + tips(zb2, 1.178);
    deck.quad([-wa2, ya2, za2], [-wb2, yb2, zb2], [wb2, yb2, zb2], [wa2, ya2, za2], i % 3 ? "#686959" : "#6d6c5c"), hull.quad([-wa2 * 0.52, -0.62, za2], [wa2 * 0.52, -0.62, za2], [wb2 * 0.52, -0.62, zb2], [-wb2 * 0.52, -0.62, zb2], "#54332c");
    for (let side of [-1, 1]) for (let j = 1; j < belts.length; j++)
      hull.quad(profile(a, belts[j - 1], side), profile(b, belts[j - 1], side), profile(b, belts[j], side), profile(a, belts[j], side), belts[j][2], (side < 0 ? 0.95 : 1) * (i % 5 === 3 ? 0.94 : 1));
  }
  for (let section of [sections[0], sections.at(-1)]) for (let j = 1; j < belts.length; j++)
    hull.quad(profile(section, belts[j - 1], -1), profile(section, belts[j - 1], 1), profile(section, belts[j], 1), profile(section, belts[j], -1), belts[j][2], 0.88);
  for (let i = 0; i < 10; i++) {
    let x = (i - 4.5) * 0.405;
    for (let j = 0; j < 3; j++) deck.box(x, 1.192, -3.92 + j * 3.42 + i % 2 * 0.025, 0.392, 0.036, 3.39, (i + j * 2) % 4 === 0 ? "#8c8067" : "#7c725e");
  }
  for (let side of [-1, 1]) {
    let xx2 = side * 1.82;
    for (let j = 0; j < 15; j++) deck.box(xx2, 1.218, -5.34 + j * 0.67, 0.052, 0.015, 0.4, j % 2 ? "#c8a869" : "#b6985f");
    for (let j = 0; j < 17; j++) {
      let z = -5.86 + j * 0.74;
      deck.box(side * 2.275, 1.457, z, 0.061, 0.55, 0.063, "#8d9681"), j < 16 && (deck.box(side * 2.275, 1.715, z + 0.37, 0.071, 0.058, 0.75, "#b5b097"), deck.box(side * 2.275, 1.48, z + 0.37, 0.041, 0.036, 0.75, "#839181"));
    }
    for (let z of [-7.24, 6.62]) for (let dx2 of [-0.15, 0.15])
      deck.box(side * (Math.abs(z) > 7 ? 1.62 : 1.83) + dx2, 1.35, z, 0.116, 0.32, 0.12, "#454e46"), deck.box(side * (Math.abs(z) > 7 ? 1.62 : 1.83) + dx2, 1.53, z, 0.158, 0.068, 0.155, "#697064");
  }
  for (let z of [-4.95, -2.68, 0, 2.66, 5.01]) {
    for (let i = 0; i < 12; i++) {
      let a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, sector = (x, r, t) => [x, 0.68 + r * Math.sin(t), z + r * Math.cos(t)];
      hull.quad(sector(-2.46, 0.303, a), sector(-2.46, 0.303, b), sector(-2.46, 0.161, b), sector(-2.46, 0.161, a), i % 3 ? "#333832" : "#404541"), hull.quad(sector(-2.46, 0.303, a), sector(-2.46, 0.303, b), sector(-2.28, 0.303, b), sector(-2.28, 0.303, a), "#292e2c"), hull.quad(sector(-2.46, 0.161, a), sector(-2.46, 0.161, b), sector(-2.28, 0.161, b), sector(-2.28, 0.161, a), "#252b27");
    }
    hull.box(-2.368, 1.02, z, 0.044, 0.22, 0.036, "#92866d");
  }
  deck.box(0, 1.25, -6.7, 3.84, 0.11, 3.43, "#454f49"), deck.box(0, 1.658, -6.65, 3.51, 0.82, 3.29, "#a8aa96"), deck.box(0, 1.567, -4.99, 3.56, 0.24, 0.05, "#60776a"), deck.box(0, 2.13, -6.75, 3.35, 0.21, 2.8, "#527164"), deck.box(0, 2.53, -6.87, 3.2, 0.69, 2.42, "#b9b8a2"), deck.box(0, 2.941, -6.86, 3.53, 0.16, 2.74, "#475c55"), deck.box(0, 3.035, -6.8, 3.22, 0.045, 2.42, "#647b6c");
  for (let k = -3; k <= 3; k++) {
    let x = k * 0.425;
    deck.box(x, 2.565, -5.643, 0.37, 0.401, 0.051, "#55665f"), deck.box(x, 2.571, -5.608, 0.294, 0.326, 0.017, k % 2 ? "#36565c" : "#3d6064"), deck.box(x + 0.05, 2.668, -5.596, 0.17, 0.033, 0.01, "#759391");
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      deck.box(s * 1.613, 2.57, -6.14 - i * 0.62, 0.038, 0.44, 0.5, "#647368"), deck.box(s * 1.638, 2.57, -6.14 - i * 0.62, 0.024, 0.345, 0.4, "#355354");
    deck.box(s * 1.771, 1.71, -6.98, 0.027, 0.67, 0.63, "#717f71"), deck.box(s * 1.79, 1.72, -6.98, 0.021, 0.53, 0.5, "#9fa391"), deck.box(s * 1.813, 1.69, -6.75, 0.018, 0.033, 0.076, "#575d50");
    for (let j = 0; j < 2; j++) deck.box(s * 1.766, 1.721, -5.48 - j * 0.43, 0.039, 0.206, 0.304, "#557171");
  }
  deck.box(1.09, 3.375, -7.6, 0.48, 0.76, 0.58, "#60514a"), deck.box(1.09, 3.704, -7.6, 0.52, 0.14, 0.64, "#343e3a"), deck.box(1.09, 3.786, -7.6, 0.45, 0.049, 0.58, "#879184"), deck.box(-0.83, 3.25, -6.92, 0.09, 0.67, 0.094, "#727664"), deck.box(-0.83, 3.579, -6.91, 1.37, 0.067, 0.081, "#a29f82"), deck.box(-1.39, 3.657, -6.9, 0.24, 0.074, 0.1, "#615e52"), deck.box(-1.58, 2.03, -5.022, 0.048, 1.61, 0.049, "#7d846e"), deck.box(-1.28, 2.03, -5.022, 0.048, 1.61, 0.049, "#7d846e");
  for (let j = 0; j < 7; j++) deck.box(-1.43, 1.32 + j * 0.212, -5.016, 0.31, 0.046, 0.046, "#8a8d77");
  deck.box(-1.7, 2.83, -6.21, 0.17, 0.126, 0.136, "#a64c3c"), deck.box(1.7, 2.83, -6.21, 0.17, 0.126, 0.136, "#608c66"), deck.box(0, 1.32, 7.19, 1.82, 0.23, 0.87, "#727868"), deck.box(0, 1.56, 7.22, 1.3, 0.36, 0.45, "#484f47");
  for (let i = 0; i < 6; i++) deck.box((i - 2.5) * 0.18, 1.65, 7.22, 0.064, 0.295, 0.46, "#68614e");
  deck.box(0, 1.29, 8.15, 0.075, 0.05, 1.45, "#635e4d"), deck.box(0, 2.39, 8.57, 0.13, 2.12, 0.125, "#706e56"), deck.box(0, 3.065, 8.57, 1.18, 0.058, 0.073, "#a3a27f"), deck.box(0.55, 3.135, 8.57, 0.18, 0.13, 0.17, "#c7b17e");
  for (let [i, z] of CAMP_PORT_BAYS167.entries()) {
    for (let zz of [-0.44, 0.44]) deck.box(0, 1.201, z + zz, 2.6, 0.048, 0.103, "#655644");
    for (let x of [-0.8, 0.8]) deck.box(x, 1.31, z, 0.065, 0.25, 1.39, "#5b6254");
    for (let n = 0; n < 2; n++) {
      let mesh = campPortLiftCargo167().clone();
      mesh.position.set(0, 1.21 + n * CAMP_PORT_TIER_Y167, z), mesh.name = "Deck pallet " + (i * 2 + n + 1), mesh.visible = !1, root.add(mesh), cargo.push(mesh);
    }
  }
  let skin = hull.mesh("Vessel · welded hull, boot stripe and rubber fenders");
  return campPortHullCoat168(skin), root.add(skin, deck.mesh("Vessel · bridge, winch and cargo deck")), { root, cargo };
}
var campWheelMesh168, campPortSteel168;
function campPortPrism168(b, profile, y02, y12, col, edge) {
  let top = profile.map(([x, z]) => [x, y12, z]), low = profile.map(([x, z]) => [x, y02, z]);
  for (let i = 1; i + 1 < top.length; i++)
    b.face(top[0], top[i + 1], top[i], col, 1.06), b.face(low[0], low[i], low[i + 1], col, 0.72);
  for (let i = 0; i < top.length; i++) {
    let j = (i + 1) % top.length;
    b.quad(low[i], top[i], top[j], low[j], i % 2 ? edge : col);
  }
}
function campPortRing168(b, x, y, z, r02, r12, d, color, light) {
  let P = (i, r, face) => [x + Math.cos(i * Math.PI * 2 / 16) * r, y + Math.sin(i * Math.PI * 2 / 16) * r, z + face * d / 2];
  for (let i = 0; i < 16; i++) {
    let j = i + 1, h = 0.86 + 0.14 * Math.max(0, Math.sin(i * Math.PI / 8));
    b.quad(P(i, r12, -1), P(j, r12, -1), P(j, r12, 1), P(i, r12, 1), color, h), b.quad(P(i, r02, -1), P(i, r12, -1), P(j, r12, -1), P(j, r02, -1), light, h), b.quad(P(i, r02, 1), P(j, r02, 1), P(j, r12, 1), P(i, r12, 1), light, h);
  }
}
function campPortWheel168() {
  if (campWheelMesh168) return campWheelMesh168;
  let w = new CampTimberBatch();
  campPortRing168(w, 0, 0, 0, 0.153, 0.28, 0.278, "#333a36", "#444a43"), campPortRing168(w, 0, 0, 0, 0.245, 0.29, 0.206, "#242b29", "#3e4139");
  for (let sz of [-1, 1]) {
    let depth = sz * 0.145;
    campPortRing168(w, 0, 0, depth, 0.108, 0.172, 0.014, "#424848", "#62685c"), campPortRing168(w, 0, 0, sz * 0.155, 0.045, 0.123, 0.035, "#55584a", "#8c8875"), campPortCylinder160(w, 0, 0, sz * 0.183, 0.049, 0.032, 8, "#4f5553", "#777a69");
    for (let i = 0; i < 5; i++) {
      let a = i * Math.PI * 2 / 5;
      campPortCylinder160(w, 0.079 * Math.cos(a), 0.079 * Math.sin(a), sz * 0.177, 0.016, 0.02, 8, "#656b65", "#9a9b87");
    }
  }
  for (let i = 0; i < 16; i++) {
    let a = i * Math.PI * 2 / 16;
    for (let side of [-1, 1]) w.box(0.287 * Math.cos(a), 0.287 * Math.sin(a), side * 0.05, 0.012, 0.069, 0.079, "#333a33", a + side * 0.17);
  }
  return campWheelMesh168 = w.mesh("Solid rubber forklift wheel · tread and recessed steel hub"), campWheelMesh168.material.roughness = 0.9, campWheelMesh168;
}
function campPortCoat168(mesh) {
  if (campPortSteel168)
    mesh.material.dispose(), mesh.material = campPortSteel168;
  else {
    let m = mesh.material;
    m.roughness = 0.63, m.metalness = 0.14, m.customProgramCacheKey = () => "port168-paint-wear", m.onBeforeCompile = (s) => {
      s.vertexShader = `varying vec3 portLocal168;
` + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
portLocal168=position;`), s.fragmentShader = `varying vec3 portLocal168;
    float hashPort168(vec3 p){p=fract(p*0.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
   ` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    vec3 pv168=portLocal168;vec3 pp168=pv168*vec3(23.,11.,25.);
    float aa168=1.-smoothstep(.42,1.45,length(fwidth(pp168)));
    float grain168=hashPort168(floor(pp168));
    float dust168=1.-smoothstep(.24,.66,pv168.y);
    float fleck168=aa168*smoothstep(.91,1.,grain168)*.18;
    diffuseColor.rgb*=.97+(grain168-.48)*.16*aa168-dust168*.10;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.24,.16),fleck168*dust168);
   `);
    }, campPortSteel168 = m;
  }
}
function campPortForkMark168(b, side, y, z, heavy) {
  b.box(side * 0.642, y, z, 0.023, 0.132, 0.33, heavy ? "#ddd9b7" : "#e9d7a7"), b.box(side * 0.656, y, z - 0.089, 0.01, 0.083, 0.031, "#555d50"), b.box(side * 0.656, y, z + 0.074, 0.01, 0.083, 0.027, "#555d50"), b.box(side * 0.656, y + 0.027, z - 3e-3, 0.01, 0.03, 0.108, "#555d50"), b.box(side * 0.656, y - 0.028, z - 3e-3, 0.01, 0.025, 0.108, "#555d50");
}
function campPortLift160(heavy = !1) {
  let root = new rt(), skin = new CampTimberBatch(), body = new CampTimberBatch(), fork = new CampTimberBatch(), coat = heavy ? "#6c897a" : "#c79c46", edge = heavy ? "#587365" : "#a68140", lip = heavy ? "#94a696" : "#e1b762", cast = "#4b5350", rail = "#525c56", iron = "#747e73", light = "#929582", black = "#323932";
  root.name = heavy ? "Yard No. 02 · log-clamp forklift" : "Wharf No. 01 · pallet forklift", body.box(0, 0.255, -0.09, 1.05, 0.222, 1.87, "#414b42"), campPortPrism168(skin, [[-0.45, -1.05], [0.45, -1.05], [0.6, -0.92], [0.625, -0.7], [0.61, -0.39], [0.49, -0.27], [-0.49, -0.27], [-0.61, -0.39], [-0.625, -0.7], [-0.6, -0.92]], 0.31, 0.83, coat, edge), campPortPrism168(skin, [[-0.42, -1.025], [0.42, -1.025], [0.59, -0.81], [0.56, -0.43], [0.45, -0.32], [-0.45, -0.32], [-0.56, -0.43], [-0.59, -0.81]], 0.83, 0.907, lip, coat), campPortPrism168(skin, [[-0.52, 0.48], [0.52, 0.48], [0.615, 0.68], [0.59, 0.88], [0.44, 1.02], [-0.44, 1.02], [-0.59, 0.88], [-0.615, 0.68]], 0.31, 0.61, coat, edge), body.box(0, 0.62, -0.06, 1.22, 0.114, 0.84, "#424b44"), body.box(0, 0.702, -0.12, 0.71, 0.042, 0.65, "#393f38"), body.box(0, 0.53, -1.067, 1, 0.145, 0.12, cast), body.box(0, 0.75, -1.058, 0.55, 0.242, 0.019, "#494d41");
  for (let i = 0; i < 6; i++) body.box(0, 0.669 + i * 0.033, -1.075, 0.48, 0.013, 0.013, i % 2 ? "#7c806e" : "#323a32");
  body.box(0, 0.715, -1.088, 0.16, 0.084, 0.017, "#857f66"), body.box(0, 0.719, -1.102, 0.08, 0.042, 9e-3, "#444b42");
  for (let side of [-1, 1]) {
    skin.box(side * 0.57, 0.56, -0.047, 0.17, 0.075, 0.72, lip), body.box(side * 0.6, 0.422, 0.025, 0.21, 0.065, 0.37, cast);
    for (let i = 0; i < 4; i++) body.box(side * 0.617, 0.456, -0.103 + i * 0.082, 0.19, 0.017, 0.039, i % 2 ? "#75796a" : "#5a655a");
    skin.box(side * 0.603, 0.64, -0.458, 0.056, 0.183, 0.37, edge), campPortForkMark168(body, side, 0.65, -0.459, heavy), skin.box(side * 0.609, 0.535, 0.745, 0.066, 0.094, 0.35, lip);
    for (let z of [-0.66, 0.61])
      for (let i = 0; i < 5; i++) {
        let a = 0.29 + i * 0.641, aa2 = a + 0.62, f = (xx2, t, r) => [xx2, 0.285 + Math.sin(t) * r, z + Math.cos(t) * r];
        skin.quad(f(side * 0.51, a, 0.342), f(side * 0.77, a, 0.342), f(side * 0.77, aa2, 0.342), f(side * 0.51, aa2, 0.342), coat, 1.03), skin.quad(f(side * 0.77, a, 0.315), f(side * 0.77, a, 0.342), f(side * 0.77, aa2, 0.342), f(side * 0.77, aa2, 0.315), edge);
      }
    body.box(side * 0.442, 0.738, -1.049, 0.223, 0.116, 0.043, "#464a40"), body.box(side * 0.442, 0.745, -1.075, 0.162, 0.065, 0.017, "#a24b37"), body.box(side * 0.493, 0.747, -1.083, 0.061, 0.061, 9e-3, "#d5ad59"), body.box(side * 0.511, 1.55, 0.439, 0.165, 0.128, 0.114, black), body.box(side * 0.511, 1.556, 0.501, 0.124, 0.089, 0.022, "#d6d6ba");
    for (let [z, dy] of [[-0.826, 0], [0.345, 0.045]])
      body.box(side * 0.58, 1.309, z, 0.066, 1.092 + dy, 0.071, cast), body.box(side * 0.58, 0.825, z, 0.114, 0.141, 0.131, rail), body.box(side * 0.58, 1.823, z, 0.113, 0.104, 0.122, rail);
    body.box(side * 0.568, 1.82, -0.23, 0.078, 0.075, 1.25, cast), body.box(side * 0.641, 1.699, 0.387, 0.089, 0.046, 0.076, iron), body.box(side * 0.69, 1.724, 0.389, 0.071, 0.135, 0.105, cast), body.box(side * 0.704, 1.731, 0.335, 0.05, 0.077, 0.015, "#8a9f92");
  }
  body.box(0, 0.8, -0.41, 0.28, 0.18, 0.32, rail), body.box(0, 0.921, -0.41, 0.42, 0.09, 0.43, "#464f45"), body.box(0, 1.115, -0.59, 0.405, 0.35, 0.13, "#46504a"), body.box(0, 1.121, -0.615, 0.361, 0.304, 0.14, "#405047"), body.box(0, 1.31, 0.355, 0.65, 0.102, 0.225, cast);
  for (let i = 0; i < 3; i++) body.box(-0.19 + i * 0.119, 1.37, 0.32, 0.067, 0.018, 0.09, i === 2 ? "#c2a465" : "#818d80");
  body.box(8e-3, 1.14, 0.237, 0.072, 0.273, 0.069, rail), campPortRing168(body, 8e-3, 1.286, 0.212, 0.098, 0.132, 0.036, black, "#5f685c"), body.box(8e-3, 1.282, 0.213, 0.184, 0.025, 0.038, iron), body.box(0.308, 1.184, 0.179, 0.027, 0.207, 0.028, iron, 0.27), body.box(0.283, 1.29, 0.179, 0.066, 0.046, 0.064, black);
  for (let i = 0; i < 4; i++) body.box(0, 1.838, -0.761 + i * 0.325, 1.19, 0.061, 0.069, cast);
  campPortPrism168(skin, [[-0.59, -0.91], [0.59, -0.91], [0.677, -0.82], [0.677, 0.3], [0.58, 0.41], [-0.58, 0.41], [-0.677, 0.3], [-0.677, -0.82]], 1.859, 1.928, edge, cast);
  for (let x of [-0.32, 0, 0.32]) skin.box(x, 1.938, -0.247, 0.04, 0.018, 1.192, lip);
  body.box(heavy ? 0.39 : -0.39, 1.965, -0.68, 0.155, 0.05, 0.151, cast), body.box(heavy ? 0.39 : -0.39, 2.025, -0.68, 0.135, 0.086, 0.132, "#d89e46"), body.box(heavy ? 0.39 : -0.39, 2.078, -0.68, 0.14, 0.023, 0.137, "#876640");
  for (let side of [-1, 1]) {
    body.box(side * 0.493, 1.064, 0.868, 0.106, 1.7, 0.14, cast), body.box(side * 0.452, 1.078, 0.932, 0.038, 1.583, 0.044, iron), body.box(side * 0.541, 1.078, 0.881, 0.035, 1.56, 0.076, rail), body.box(side * 0.328, 0.621, 0.788, 0.071, 0.83, 0.068, "#505952"), body.box(side * 0.328, 1.306, 0.788, 0.038, 0.58, 0.037, "#9caa99"), body.box(side * 0.268, 1.001, 0.782, 0.024, 1.48, 0.035, black), body.box(side * 0.268, 1.001, 0.758, 0.022, 1.205, 0.016, "#606952");
    let x = side * (heavy ? 0.362 : 0.319);
    fork.box(x, 0.032, 1.263, 0.117, 0.066, 0.94, rail), fork.box(x, 0.059, 1.267, 0.085, 0.015, 0.899, iron), fork.box(x, 0.033, 1.766, 0.114, 0.058, 0.08, light), fork.box(x, 0.247, 0.884, 0.111, 0.429, 0.108, cast), fork.box(x, 0.252, 0.944, 0.071, 0.345, 0.027, iron);
  }
  body.box(0, 1.866, 0.862, 1.103, 0.131, 0.149, cast), body.box(0, 0.192, 0.858, 1.01, 0.116, 0.151, cast), fork.box(0, 0.314, 0.812, 1.133, 0.117, 0.106, rail), fork.box(0, 0.479, 0.814, 1.088, 0.07, 0.087, cast);
  for (let x of [-0.413, -0.276, -0.138, 0, 0.138, 0.276, 0.413]) fork.box(x, 0.586, 0.806, 0.027, 0.223, 0.032, iron);
  root.add(body.mesh("Forklift · steel cage, operator cab and hydraulics"));
  let panels = skin.mesh("Forklift · weathered enamel with rolled edges");
  campPortCoat168(panels), root.add(panels);
  let mast = fork.mesh("Hydraulic forklift carriage · steel forks and backrest");
  root.add(mast);
  let timber = campPortLiftCargo167().clone();
  timber.position.z = 1.35, mast.add(timber);
  let wheels = [];
  for (let xx2 of [-0.65, 0.65]) for (let zz of [-0.65, 0.61]) {
    let m = campPortWheel168().clone();
    m.position.set(xx2, 0.271, zz), m.rotation.y = Math.PI / 2, root.add(m), wheels.push(m);
  }
  return { root, mast, timber, wheels };
}
function campPortClamp168(mast) {
  let brackets = new CampTimberBatch();
  brackets.box(0, 0.845, 0.723, 0.91, 0.108, 0.146, "#56625a"), brackets.box(0, 0.903, 1.321, 0.216, 0.139, 1.22, "#596c60"), brackets.box(0, 0.929, 1.33, 1.645, 0.128, 0.15, "#4c5e53"), brackets.box(0, 0.991, 1.33, 1.605, 0.036, 0.13, "#7d8b72"), brackets.box(0, 1.035, 1.324, 0.69, 0.072, 0.104, "#393e36");
  for (let side of [-1, 1])
    brackets.box(side * 0.55, 1.033, 1.327, 0.36, 0.054, 0.057, "#a0a594"), brackets.box(side * 0.74, 0.936, 1.328, 0.164, 0.201, 0.213, "#697c6c");
  mast.add(brackets.mesh("Grapple head · structural beam and cylinder housings"));
  let jaws = [];
  for (let side of [-1, 1]) {
    let c = new CampTimberBatch(), outline = [[0, 0.084], [0.138, 0.064], [0.249, -0.069], [0.315, -0.212], [0.277, -0.382], [0.162, -0.509], [-0.016, -0.543], [-0.074, -0.517], [0.065, -0.424], [0.137, -0.324], [0.16, -0.183], [0.068, -0.061]].map(([x, y]) => [x * side, y]);
    for (let i = 1; i + 1 < outline.length; i++) for (let z of [-0.071, 0.071]) {
      let a = outline[0], b = outline[i], d = outline[i + 1];
      c.face([a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], z > 0 ? "#58675b" : "#4e5d51");
    }
    for (let i = 0; i < outline.length; i++) {
      let [x, y] = outline[i], [xx2, yy] = outline[(i + 1) % outline.length];
      c.quad([x, y, -0.071], [xx2, yy, -0.071], [xx2, yy, 0.071], [x, y, 0.071], i >= 5 && i <= 8 ? "#828b75" : "#424e46");
    }
    campPortCylinder160(c, 0, 0, 0, 0.113, 0.195, 8, "#4a574f", "#788775"), campPortCylinder160(c, 0, 0, 0.113, 0.065, 0.034, 8, "#707d72", "#a0a38b");
    let jaw = c.mesh("Log grapple · forged articulated jaw");
    jaw.position.set(side * 0.78, 0.93, 1.34), mast.add(jaw), jaws.push(jaw);
  }
  return jaws;
}
function campPortHullCoat168(mesh) {
  let m = mesh.material;
  m.roughness = 0.69, m.metalness = 0.11, m.customProgramCacheKey = () => "vessel168-salt-and-oxide", m.onBeforeCompile = (s) => {
    s.vertexShader = `varying vec3 hullLocal168;
` + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
hullLocal168=position;`), s.fragmentShader = `varying vec3 hullLocal168;
    float hullHash168(vec2 q){q=fract(q*vec2(.1031,.11369));q+=dot(q,q.yx+19.19);return fract(q.x*q.y);}
  ` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    vec3 hull168=hullLocal168;
    float low168=1.-smoothstep(.07,.54,hull168.y);
    vec2 plates168=vec2(hull168.z*.57,hull168.y*3.4);
    float weld168=(1.-smoothstep(.024,.066,abs(fract(plates168.x)-.5)))*(1.-smoothstep(.045,.15,fwidth(plates168.x)));
    float salt168=pow(hullHash168(vec2(floor(hull168.z*18.),sign(hull168.x))),4.8);
    float splash168=(1.-smoothstep(.015,.22,abs(hull168.y-.085)))*salt168;
    float fade168=smoothstep(.9,1.9,abs(hull168.x));
    diffuseColor.rgb*=1.-fade168*(.12*low168+.14*weld168);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.30,.20),splash168*.18*fade168);
  `);
  };
}
var campPortPalletMesh167;
function campPortLiftCargo167() {
  if (!campPortPalletMesh167) {
    let b = new CampTimberBatch();
    campPortPallet160(b, 0, 0, 1.12, 1.06, 0.04), campPortTimber160(b, 0, 0.02, 2, 1.2, 0.2), campPortPalletMesh167 = b.mesh("Sling pallet · lashed timber");
  }
  return campPortPalletMesh167;
}
function campPortPier160(b) {
  let oak = ["#ae875e", "#9e7a54", "#bc946a", "#a78057", "#aa8359"];
  for (let i = 0; i < 59; i++) {
    let x = 59.2 + i * 0.29, col = oak[i % oak.length];
    if (b.box(x, 0.067, 0, 0.283, 0.115, 5.65, col), i % 14 === 0) for (let z of [-2.44, 2.44])
      b.box(x, -0.3075, z, 0.26, 0.395, 0.28, "#3f4537"), b.box(x, -0.04, z, 0.26, 0.14, 0.28, i % 28 ? "#5c5644" : "#666248"), b.box(x, 0.1275, z, 0.26, 0.195, 0.28, "#715641"), b.box(x, 0.32, z, 0.245, 0.52, 0.267, "#765845"), b.box(x, 0.57, z, 0.272, 0.07, 0.288, "#aa895f");
  }
  for (let z of [-2.69, 2.69]) {
    b.box(67.6, -0.012, z, 17.2, 0.162, 0.19, "#6a5343");
    for (let i = 0; i < 18; i++) {
      let x = 59.6 + i * 0.94;
      b.box(x, 0.144, z * 0.96, 0.58, 0.028, 0.09, i % 2 ? "#d7af6c" : "#ceb080");
    }
  }
  for (let [x, z] of [[62, 2.57], [68, 2.57], [74, 2.57], [63, -2.57], [70, -2.57]])
    b.box(x, 0.25, z, 0.44, 0.35, 0.26, "#494c42"), b.box(x, 0.466, z, 0.33, 0.11, 0.23, "#5d594c");
}
function campPortQuay160(b) {
  for (let z of [-8.5, 7.7]) {
    b.box(57, 0.1, z, 5.9, 0.19, 3.4, "#8d8172");
    for (let i = 0; i < 5; i++) {
      let zz = z - 1.35 + i * 0.67;
      b.box(60, 0.14, zz, 0.73, 0.31, 0.6, "#aca18a"), b.box(60.33, 0.36, zz, 0.22, 0.54, 0.29, "#5c4e3f");
    }
  }
  for (let n = 0; n < 12; n++) {
    let x = 38.3 + n % 4 * 3.7, z = 7.1 + Math.floor(n / 4) * 2.55;
    campPortPallet160(b, x, z, n % 3 === 2 ? 1.84 : 1.68, 1.35);
    for (let k of [-1, 1]) b.box(x + k * 0.65, 0.08, z - 1, 0.58, 0.025, 0.08, "#d0b179");
  }
  for (let [x, z] of [[37, -9.6], [40, -9.6], [43, -9.6], [46, -9.6], [49, -9.6], [51, 10], [54, 10.2], [56, -11]]) {
    b.box(x, 0.07, z, 2.5, 0.1, 2.95, "#8a8172");
    for (let d of [-1, 1]) b.box(x + d * 1.18, 0.15, z, 0.14, 0.18, 2.84, "#736149");
  }
  for (let [x, z] of [[34, -2.5], [40, 4.78], [52, -11.5], [56, 10.4], [58, -3.1], [59, 4.55]])
    b.box(x, 0.13, z, 0.34, 0.25, 0.34, "#777665"), b.box(x, 1.94, z, 0.13, 3.84, 0.13, "#605d4a"), b.box(x, 3.73, z - 0.26, 0.098, 0.102, 0.62, "#68634f"), b.box(x, 3.62, z - 0.57, 0.28, 0.1, 0.35, "#eccb83");
  for (let i = 0; i < 9; i++) b.box(44 + i * 1.49, 0.052, -0.97, 0.96, 0.026, 0.09, "#d9bc80");
}
function campPortDecor160(b, W, D, shore, root) {
  let groups = /* @__PURE__ */ new Map();
  for (let x = 1.7; x < W - 2; x += 2.93) for (let z = -D + 2; z < D - 1; z += 2.82) {
    let s = campPortHash160(x, z), j = campPortHash160(z, x), xx2 = x + (s - 0.5) * 1.84, zz = z + (j - 0.5) * 1.74;
    if (xx2 > shore(zz) - 2.4 || Math.abs(zz) < 9.1 || xx2 > 28 && Math.abs(zz) < 25.9 || xx2 > 3.8 && xx2 < 28 && Math.abs(zz) > 12.7 && Math.abs(zz) < 29.3 || s < 0.21) continue;
    let h = 4.2 + j * 4.85, type = s > 0.31 ? "pine" : "spruce", sector = (zz > 0 ? 1 : 0) + (xx2 > 28 ? 2 : 0), k = type + sector;
    if (groups.has(k) || groups.set(k, { type, rows: [] }), groups.get(k).rows.push({ x: xx2, z: zz, s: h / 4.63, rot: s * 12.7 }), j > 0.3 && campNorthCone38(b, xx2, zz, 0.026, 0.16, 0.36 + j * 0.21, "#6d7357", s * 3, 7), s > 0.55) {
      let r = 0.34 + s * 0.38;
      campNorthCone38(b, xx2 - 0.21, zz + 0.44, 0.035, 0.29, r, "#677456", s, 6), campNorthCone38(b, xx2 + 0.52, zz - 0.29, 0.032, 0.15, 0.26, "#7b7860", s * 2, 6);
    }
  }
  for (let [k, { type, rows }] of groups) root.add(campNeedleStand202(rows, "Saltwind native " + k, type));
  for (let i = 0; i < 126; i++) {
    let x = 0.5 + W * campPortHash160(i, 4), z = D * (campPortHash160(i, 11) * 2 - 1);
    if (x > shore(z) + 0.36 || Math.abs(z) < 4.95 || x > 32 && Math.abs(z) < 22) continue;
    let r = 0.12 + 0.39 * campPortHash160(i, 33);
    campNorthCone38(b, x, z, 0.03, r * 0.36, r, i % 2 ? "#8b8570" : "#787e68", i * 0.5, 5);
  }
}
function campPortRailGantry164() {
  let root = new rt(), steel = new CampTimberBatch(), yard = new CampTimberBatch(), cars = [], iron = "#464e4a", shade = "#59615b", ochre = "#b28c4c", bright = "#c5a56b", z02 = -10.48, z12 = -1.62;
  root.name = "Rail terminal · twin transfer gantry";
  for (let [i, x] of [52.73, 50.54].entries()) {
    for (let z of [z02, z12]) {
      steel.box(x, 0.14, z, 0.74, 0.25, 0.77, "#8d8272"), steel.box(x, 2.5, z, 0.24, 4.68, 0.28, iron), steel.box(x, 2.5, z, 0.39, 4.57, 0.095, shade);
      for (let y of [0.45, 1.72, 3, 4.51]) steel.box(x, y, z, 0.45, 0.11, 0.33, iron);
      steel.box(x, 4.83, z, 0.61, 0.26, 0.78, ochre);
      for (let k = 0; k < 5; k++)
        steel.box(x, 0.25 + k * 0.103, z + 0.14, 0.235, 0.065, 0.024, k % 2 ? iron : bright);
    }
    steel.box(x, 4.92, (z02 + z12) * 0.5, 0.58, 0.3, z12 - z02 + 0.17, ochre), steel.box(x, 4.7, (z02 + z12) * 0.5, 0.63, 0.1, z12 - z02 + 0.2, iron);
    for (let dz of [-0.135, 0.135]) steel.box(x + dz, 4.99, (z02 + z12) * 0.5, 0.052, 0.072, z12 - z02, bright);
    let apronZ = -2.2;
    yard.box(x, 0.042, apronZ, 2.06, 0.047, 1.98, "#898376");
    for (let dx2 of [-0.94, 0.94]) yard.box(x + dx2, 0.074, apronZ, 0.12, 0.04, 1.85, "#d9b875");
    campPortPallet160(yard, x, apronZ, 1.73, 1.44, 0.05);
    let gear = new CampTimberBatch(), wire = new CampTimberBatch(), sling = new CampTimberBatch(), cargo = new CampTimberBatch();
    gear.box(0, 4.66, 0, 0.74, 0.27, 0.59, shade), gear.box(0, 4.45, 0, 0.53, 0.27, 0.42, iron), gear.box(-0.16, 4.49, 0.236, 0.17, 0.15, 0.05, "#887c54"), gear.box(0.16, 4.49, 0.236, 0.17, 0.15, 0.05, "#887c54");
    for (let dx2 of [-0.18, 0.18]) wire.box(dx2, 0, 0, 0.022, 1, 0.022, "#2b332f");
    sling.box(0, 0.245, 0, 0.64, 0.067, 0.095, iron), sling.box(0, 0.185, 0, 0.12, 0.135, 0.15, "#80745c");
    for (let dx2 of [-0.25, 0.25]) sling.box(dx2, 0.099, 0, 0.042, 0.24, 0.091, "#3d4540", dx2 * 0.58);
    campPortTimber160(cargo, 0, 0, 2, 1.46, 0.036);
    let trolley = gear.mesh("Bridge trolley " + (i + 1)), line = wire.mesh("Hoist twin cables " + (i + 1)), clamp = sling.mesh("Load sling " + (i + 1)), packet = cargo.mesh("Handled timber packet " + (i + 1)), apron = packet.clone();
    apron.name = "Staged apron packet " + (i + 1), root.add(trolley, line, clamp, packet, apron), trolley.position.x = line.position.x = clamp.position.x = packet.position.x = apron.position.x = x, packet.rotation.y = apron.rotation.y = Math.PI / 2, apron.position.y = 0.218, apron.position.z = apronZ, cars.push({ x, apronZ, trolley, line, clamp, packet, apron });
  }
  root.add(steel.mesh("Rail gantry · supported box beams and safety steel"), yard.mesh("Rail receiving apron · storage cradles and line markings"));
  let signal = new CampTimberBatch(), lamp = new CampTimberBatch();
  signal.box(46.9, 0.13, -2.7, 0.32, 0.26, 0.32, "#817565"), signal.box(46.9, 0.94, -2.7, 0.12, 1.64, 0.13, "#555e53"), signal.box(46.9, 1.8, -2.7, 0.39, 0.35, 0.22, "#454b46"), signal.box(46.9, 1.98, -2.69, 0.44, 0.075, 0.28, "#555943"), lamp.box(46.9, 1.81, -2.57, 0.23, 0.14, 0.025, "#fff8dc");
  let light = lamp.mesh("Rail handling status lamp");
  return light.material.color.set("#bf633b"), light.material.emissive.set("#321609"), light.castShadow = !1, root.add(signal.mesh("Loading track safety signal"), light), { root, cars, light, last: "" };
}
function campPortRailGantryPaint164(g, t, p) {
  let phase = t?.phase || "idle", out = t?.direction === "out", moving = phase === "approach" || phase === "depart", handling = phase === "unload" || phase === "load", amount = Number(t?.cargo) || 0, q = Math.max(0, Math.min(1, p || 0)), ease = (v) => (v = Math.max(0, Math.min(1, v)), v * v * (3 - 2 * v)), groups = amount > 56 ? 2 : amount > 0 ? 1 : 0, status = moving ? "closed" : handling ? "handling" : "ready";
  if (g.last !== status) {
    g.last = status;
    let [c, e] = status === "closed" ? ["#d95741", "#661907"] : status === "handling" ? ["#f4b852", "#674007"] : ["#8ebc79", "#274f24"];
    g.light.material.color.set(c), g.light.material.emissive.set(e);
  }
  for (let i = 0; i < g.cars.length; i++) {
    let v = g.cars[i], active = handling && i < groups, travel = active ? ease((q - 0.24) / 0.52) : 0, from = out ? v.apronZ : -5, to2 = out ? -5 : v.apronZ, y02 = out ? 0.22 : 0.72, y12 = out ? 0.72 : 0.22, zz = active ? from + (to2 - from) * travel : v.apronZ, y = 3;
    active && (y = q < 0.24 ? y02 + (2.02 - y02) * ease(q / 0.24) : q < 0.76 ? 2.02 : 2.02 + (y12 - 2.02) * ease((q - 0.76) / 0.24));
    let yClamp = active ? y + 0.62 : 3;
    v.trolley.position.z = v.line.position.z = v.clamp.position.z = zz, v.line.position.y = (4.4 + yClamp + 0.245) * 0.5, v.line.scale.y = Math.max(0.04, 4.4 - yClamp - 0.245), v.clamp.position.y = yClamp, v.packet.position.set(v.x, y, zz), v.packet.visible = active && (out ? q > 0.045 && q < 0.89 : q > 0.14 && q < 0.94), v.apron.visible = active && (out ? q <= 0.045 : q >= 0.94);
  }
}
function campPortApronPath165(t) {
  let b = 1 - t, x = 52.73 * b * b * b + 52.73 * 3 * b * b * t + 49.8 * 3 * b * t * t + 43 * t * t * t, z = -0.84 * b * b * b + 4.4 * 3 * b * b * t + 4.35 * 3 * b * t * t + 4.35 * t * t * t, dx2 = 3 * (-2.93 * 2 * b * t - 6.8 * t * t), dz = 3 * (5.24 * b * b - 0.1 * b * t);
  return [x, z, Math.atan2(-dx2, -dz)];
}
function campPortApronView165() {
  let root = new rt(), b = new CampTimberBatch();
  root.name = "Rail receiving lane · dedicated warehouse forklift", b.box(51.5, 0.05, -2.53, 6.2, 0.08, 1.98, "#878477"), b.box(51.5, 0.073, -3.51, 6.2, 0.082, 0.13, "#706c62");
  for (let x of [48.63, 54.37]) for (let i = 0; i < 4; i++) b.box(x, 0.098, -3.23 + i * 0.46, 0.13, 0.028, 0.26, i % 2 ? "#c99c4e" : "#947845");
  b.box(44.48, 0.054, 4.35, 2.3, 0.078, 1.93, "#898579");
  for (let z of [3.48, 5.26]) for (let i = 0; i < 4; i++) b.box(43.55 + i * 0.61, 0.097, z, 0.35, 0.01, 0.055, i % 2 ? "#bb9c57" : "#c2a86a");
  for (let z of [3.8, 4.9]) for (let i = 0; i < 3; i++) b.box(43.33 + i * 0.43, 0.095, z, 0.32, 8e-3, 0.075, "#747264");
  for (let x of [43.45, 45.5]) for (let z of [3.42, 5.28])
    b.box(x, 0.104, z, 0.17, 0.078, 0.19, "#746e5d");
  for (let x of [50.54, 52.73]) for (let dx2 of [-0.69, 0.69]) b.box(x + dx2, 0.114, -2.21, 0.13, 0.108, 1.21, "#725945");
  root.add(b.mesh("Receiving concrete, worn guides and tyre scuffs"));
  let shuttle = campPortLift160(!0);
  shuttle.timber.name = "Shuttle carried timber", root.add(shuttle.root);
  let bundle = new rt(), jaws = campPortClamp168(shuttle.mast);
  bundle.position.z = 1.37, shuttle.mast.add(bundle), shuttle.timber.position.z = 0, bundle.add(shuttle.timber);
  let stacks = [];
  for (let [i, x] of [52.73, 50.54, 48.91].entries()) {
    let t = new CampTimberBatch();
    campPortTimber160(t, 0, 0, i === 2 ? 1 : 2, 1.55, 0.032);
    let packet = t.mesh("Rail receipt staging packet " + (i + 1));
    packet.position.set(x, 0.224, -2.2), packet.rotation.y = Math.PI / 2, root.add(packet), stacks.push(packet);
  }
  let received = new CampTimberBatch();
  campPortPallet160(received, 46.47, 4.35, 1.28, 0.84, 0.025);
  let deck = received.mesh("Transfer pallet · warehouse side");
  deck.rotation.y = 0, root.add(deck);
  let landed = shuttle.timber.clone();
  landed.position.z = 0;
  let landedRig = new rt();
  return landedRig.position.set(43, 0.162, 4.35), landedRig.rotation.y = Math.PI / 2, landedRig.add(landed), landedRig.name = "Warehouse batch landed", root.add(landedRig), { root, shuttle, stacks, landed: landedRig, bundle, jaws };
}
function campPortApronPaint165(v, state, gantry, low) {
  let a = state?.apron, s = a?.shuttle, phase = s?.phase || "idle", p = low(s?.progress || 0), trip = phase === "haul" ? p : phase === "drop" ? 1 : phase === "return" ? 1 - p : 0, [x, z, yaw] = campPortApronPath165(trip), sh2 = v.shuttle, cargo = Number(s?.cargo) || 0, carry = cargo > 0 && (phase === "haul" || phase === "pick" && p >= 0.38 || phase === "drop" && (p < 0.81 || s?.blocked)), ease = (q) => (q = low(q), q * q * (3 - 2 * q)), lift = phase === "pick" ? 0.106 + 0.25 * ease((p - 0.26) / 0.72) : phase === "haul" ? 0.356 : phase === "drop" ? 0.356 - 0.24 * ease(p / 0.81) : 0.106;
  sh2.root.position.set(x, 0.045, z), sh2.root.rotation.y = yaw, sh2.mast.position.y = lift, sh2.timber.visible = carry, phase === "pick" && carry ? v.bundle.rotation.y = Math.PI / 2 * (1 - ease((p - 0.38) / 0.47)) : v.bundle.rotation.y = 0;
  let clamp = phase === "haul" ? 1 : phase === "pick" ? ease((p - 0.18) / 0.3) : phase === "drop" ? s?.blocked ? 1 : 1 - ease((p - 0.7) / 0.25) : 0;
  v.jaws.forEach((jaw, i) => {
    jaw.rotation.z = (i === 0 ? -1 : 1) * (0.78 * (1 - clamp) - 0.14);
  });
  for (let w of sh2.wheels) w.rotation.z = Math.hypot(x - 52.73, z + 0.84) / 0.286 * (w.position.x < 0 ? 1 : -1);
  v.landed.visible = cargo > 0 && phase === "drop" && p >= 0.81 && !s?.blocked;
  let queued = (Number(a?.stock) || 0) + (phase === "pick" && p < 0.38 ? cargo : 0);
  v.stacks.forEach((m, i) => {
    m.visible = queued > i * 36 && !gantry?.cars[i]?.apron.visible;
  });
}
function campPortTiles178(parent, batch, tag, columns, rows, shadow) {
  let bins = /* @__PURE__ */ new Map(), p = batch.ps, c = batch.cs, index = (v, edges) => {
    let i = 0;
    for (; i < edges.length && v >= edges[i]; ) i++;
    return i;
  };
  for (let i = 0; i < p.length; i += 9) {
    let x = (p[i] + p[i + 3] + p[i + 6]) / 3, z = (p[i + 2] + p[i + 5] + p[i + 8]) / 3, k = index(x, columns) + index(z, rows) * (columns.length + 1), bin = bins.get(k);
    bin || (bin = new CampTimberBatch(), bins.set(k, bin));
    for (let j = i; j < i + 9; j++)
      bin.ps.push(p[j]), bin.cs.push(c[j]);
  }
  let root = new rt();
  root.name = tag, root.userData.portTile178 = tag, parent.add(root);
  let material = null;
  for (let [n, b] of bins) {
    let m = b.mesh(tag + " · " + n);
    m.castShadow = shadow, material ? (m.material.dispose(), m.material = material) : material = m.material, m.userData.portTile178 = tag, root.add(m);
  }
}
function campPortView160(stage, game) {
  if (stage.campPortView160) return stage.campPortView160;
  let origin = CAMP_PORT_ORIGIN160, root = new rt();
  root.name = "Saltwind Harbor · coastal timber terminal", root.position.set(origin.x, 0, origin.z), stage.scene.add(root);
  let main = new CampTimberBatch(), coast = new CampTimberBatch(), woods = new CampTimberBatch(), pier172 = new rt(), rail172 = new rt(), groves172 = new rt();
  root.add(pier172, rail172, groves172);
  let W = 62, D = 38, shore = (z) => W - 1 + Math.sin(z * 0.182) * 0.91 + Math.sin(z * 0.395) * 0.23;
  campPortLand160(main, W, D, shore), campPortApproach163(main), campPortDecor160(woods, W, D, shore, root), campPortCoastDressing162(coast, woods, shore), campPortEdgeNature165(coast, woods, shore);
  for (let i = 0; i < 34; i++) {
    let m = 1 + i * 0.896, sz = (i % 2 ? 1 : -1) * (D - 1.4 - m % 24), x = shore(sz) + 0.37 + campPortHash160(i, 58) * 0.42, rr2 = 0.29 + campPortHash160(i, 91) * 0.62;
    campNorthCone38(coast, x, sz, -0.2, rr2 * 0.73, rr2, i % 3 ? "#7d7a69" : "#979084", i * 0.37, 6), i % 4 === 0 && campNorthCone38(coast, x - 0.35, sz + 0.28, -0.04, rr2 * 0.58, rr2 * 0.77, "#888979", i * 0.3, 6);
  }
  let ground = main.mesh("Sea terrace terrain · sand and gravel");
  ground.castShadow = !1, campPortGroundShade160(ground.material), root.add(ground), campPortTiles178(root, woods, "Saltwind forest · mossy stems and rocks", [29], [-12, 12], !0), campPortTiles178(root, coast, "Wharf deck · timbers and mooring cleats", [], [-12, 12], !0);
  let sea = campPortSea160(59.5, D);
  root.add(sea);
  let blueprint172 = campPortBlueprint172(root);
  pier172.name = "Wharf · built stage 1", rail172.name = "Rail terminal · built stage 2", groves172.name = "Logging base · built stage 3";
  let view = { pier172, rail172, groves172, blueprint172, portPose169: {}, root, origin, sea, stock: [], groves: campPortGroveMeshes160(root), actors: /* @__PURE__ */ new Map(), quiet: matchMedia("(prefers-reduced-motion: reduce)"), low: (x) => Math.max(0, Math.min(1, x)) };
  return stage.campPortView160 = view, view;
}
var CAMP_PORT_PILES177 = [0, 125, 500, 1350, 3e3];
function campPortWharf177(v) {
  if (v.ship) return;
  let pier172 = v.pier172, yard = new CampTimberBatch(), dock = new CampTimberBatch();
  campPortPier160(dock), campPortQuay160(yard);
  for (let [x, z, w, d, g] of [[40, -16, 9.5, 9.5, !1], [47, 15, 7.6, 8.2, !0], [34, 7.55, 5.8, 3.8, !0]]) campPortShed160(yard, x, z, w, d, g);
  for (let [x, z] of [[56, -0.46], [58.5, -0.46], [50, 5.65], [53, 6.62], [56, 7.55], [30, -11], [32, -11.3], [28, -33], [25, 33], [48, 24]])
    campPortPallet160(yard, x, z, 1.68, 1.39), campPortTimber160(yard, x, z, 3, 2.36, 0.188);
  campPortTiles178(pier172, yard, "Receiving yard · warehouses, pallets and crane", [39], [-8, 12], !0), pier172.add(dock.mesh("Finished wharf · deck boards and supports"));
  let ship = campPortShip160(), lift = campPortLift160();
  pier172.add(ship.root, lift.root);
  let stock = [];
  for (let [i, x] of [44.1, 46.95, 49.75, 52.65, 55.5].entries()) {
    let batch = new CampTimberBatch();
    campPortTimber160(batch, x, 8.85, 3, 2.85, 0.192);
    let mesh = batch.mesh("Live export timber pile " + (i + 1));
    pier172.add(mesh), stock.push(mesh);
  }
  let crane = campPortCraneGeometry167();
  crane.payload = campPortLiftCargo167().clone(), crane.root.add(crane.payload), pier172.add(crane.root);
  let wake = campPortWake169();
  pier172.add(wake);
  let lines169 = [campPortRope169(), campPortRope169()];
  pier172.add(campPortMoorPosts169(), ...lines169.map((r) => r.m)), Object.assign(v, { ship, lift, crane, wake, stock, lines169 });
}
function campPortRail177(v) {
  if (v.train) return;
  let rail172 = v.rail172;
  rail172.add(campPortCrossingPaint172());
  let rr2 = campRailFrames177(-10, 58, (x) => ({ x, z: -5, y: 0.225, yaw: Math.PI / 2 }), 125);
  campRailBuild177(rail172, rr2, "Saltwind rail · loading line", {});
  let branch = campRailFrames177(14, 54, (x) => {
    let p = Math.max(0, Math.min(1, (x - 14) / 16)), s = p * p * (3 - 2 * p);
    return { x, z: -5 - 3.2 * s, y: 0.201, g: 0.52 };
  }, 76);
  for (let r of branch)
    r.separation = Math.abs(r.z + 5), r.branchSide = 1;
  campRailBuild177(rail172, branch, "Saltwind rail · wagon spur", { branch: !0, hideBed: !0 });
  let end = new CampTimberBatch();
  for (let [x, z] of [[57.8, -5], [53.95, -8.2]]) {
    for (let s of [-1, 1])
      end.box(x, 0.3, z + s * 0.44, 0.14, 0.58, 0.15, "#69513d"), end.box(x - 0.18, 0.2, z + s * 0.44, 0.63, 0.147, 0.14, "#896b51", -0.45);
    end.box(x, 0.5, z, 0.17, 0.2, 1.46, "#94694a");
  }
  let bump = end.mesh("Rail terminal · twin buffer stops");
  rail172.add(bump);
  let train = campNorthVehicle38(!0), wagonA = campNorthVehicle38(!0, !0), wagonB = campNorthVehicle38(!0, !0);
  rail172.add(train.root, wagonA.root, wagonB.root);
  let railGantry = campPortRailGantry164(), receivingApron = campPortApronView165();
  rail172.add(railGantry.root, receivingApron.root), Object.assign(v, { train, wagons: [wagonA, wagonB], railGantry, receivingApron });
}
function campPortBase177(v) {
  if (v.groves172.children.length) return;
  let extension = new CampTimberBatch();
  campPortShed160(extension, 29.25, 9.4, 3.1, 2.8, !0), v.groves172.add(extension.mesh("Logging base · crew shelter"));
}
function campPortWorkerPaint160(stage, g, v, c, index, dt) {
  let p = c?.hired ? { ...c, x: c.x + v.origin.x, z: c.z + v.origin.z } : null;
  if (!Number.isFinite(p?.x) || !Number.isFinite(p?.z)) return;
  let hero = g.world.hero, d = Math.hypot(hero.x - p.x, hero.z - p.z), actor = v.actors.get(index);
  if (d > 37) {
    actor && (actor.root.visible = !1, actor.carrier.visible = !1, actor.rig && (actor.rig.axe.visible = !1));
    return;
  }
  if (!actor) {
    if (typeof iA != "function") return;
    let a = new iA();
    a.root.name = "Saltwind logging crew " + (index + 1), a.root.visible = !1, a.root.scale.setScalar(0.9);
    let b = new CampTimberBatch();
    campPortTimber160(b, 0, 0, 2, 1.25, 0.46);
    let cart = new CampTimberBatch();
    cart.box(0, 0.29, 0, 1.03, 0.24, 1.29, "#936e4b"), cart.box(0, 0.11, 0.09, 1.42, 0.07, 0.065, "#544d43");
    for (let x of [-0.61, 0.61])
      cart.box(x, 0.41, 0, 0.15, 0.14, 1.29, "#7a5e42"), campPortCylinder160(cart, x, 0.24, 0.1, 0.224, 0.09, 8, "#4d4f45", "#817564");
    cart.box(0, 0.26, 0.84, 0.1, 0.083, 0.53, "#705a44");
    let box = cart.mesh("Saltwind crew · timber handcart"), logs = b.mesh("Actual logs on handcart"), carrier = new rt();
    carrier.add(box, logs), carrier.visible = !1, v.root.add(carrier), actor = { a, root: a.root, carrier, logs }, v.actors.set(index, actor), stage.scene.add(a.root), a.load(g.heroKind === "goblin" ? "goblin" : "forester").then(() => {
      a.setOutline(!1);
      let fist = a.char?.skinMesh?.skeleton.bones.find((x) => x.name === "FistR");
      if (fist) {
        let axe = campCrewAxe();
        axe.visible = !1, stage.scene.add(axe), actor.rig = { fist, axe, grip: new T(), toolScale: 0.9, yaw: 0 };
      }
    }).catch(() => {
    });
  }
  let hauling = p.phase === "haul" || p.phase === "wait" && Number(p.cargo) > 0, cut = p.phase === "cut", angle = p.angle ?? 0, motion = hauling || p.phase === "out", worker = { ...p, tree: null, rot: angle, bag: hauling ? ["log_" + p.kind] : [], max: 4.1, speed: motion ? 1.82 : 0, walking: motion, moving: motion, workTree: cut ? { x: p.x + Math.sin(angle) * 0.63, z: p.z + Math.cos(angle) * 0.63, r: 0.22, idx: p.tree || 0 } : null, workPhase: p.swing ?? 0, state: cut ? "chop" : motion ? "walk" : "idle" };
  actor.root.visible = !0, actor.a.update(dt, worker, g.time), actor.root.position.y = 0.034, actor.rig && (actor.rig.yaw = angle, actor.rig.axe.visible = cut, campCrewPlaceTool(actor.rig, worker, cut ? worker.workPhase : -1)), actor.carrier.visible = hauling, actor.logs.visible = hauling && Number(p.cargo) > 0, hauling && (actor.carrier.position.set(p.x - v.origin.x - Math.sin(angle) * 1.22, 0.035, p.z - v.origin.z - Math.cos(angle) * 1.22), actor.carrier.rotation.y = angle);
}
function campPortPaint160(stage, game, dt) {
  let state = game.port160, hero = game.world.hero, origin = CAMP_PORT_ORIGIN160, near = hero.x > origin.x - 48 && hero.x < origin.x + 122 && Math.abs(hero.z - origin.z) < 88, unlocked = campPortReady160(game), view = stage.campPortView160 || (near && unlocked ? campPortView160(stage, game) : null);
  if (!view) return;
  if (view.root.visible = !!(near && unlocked), !view.root.visible) {
    for (let a of view.actors.values())
      a.root.visible = !1, a.rig && (a.rig.axe.visible = !1);
    return;
  }
  let low = view.low, quiet = view.quiet.matches, clock = quiet ? 0 : game.time;
  view.sea.material.uniforms.clock160.value = clock;
  let level172 = campPortLevel172(state), plan172 = CAMP_PORT_BUILD172[level172];
  if (level172 >= 1 && !view.ship && campPortWharf177(view), level172 >= 2 && !view.train && campPortRail177(view), level172 >= 3 && !view.groves172.children.length && campPortBase177(view), view.pier172.visible = level172 >= 1, view.sea.material.uniforms.wharf220.value = level172 >= 1 ? 1 : 0, view.rail172.visible = level172 >= 2, view.groves172.visible = level172 >= 3, campPortBlueprintPaint172(view.blueprint172, level172, campPortBlueprintProgress173(state, plan172), clock), level172 >= 1) {
    campPortShipPaint169(view, state, clock);
    let trolley = state?.forklift, phase = trolley?.phase ?? "idle", p = low(trolley?.progress ?? 0), degrees = { pick: 0, haul: p, drop: 1, return: 1 - p }, fraction = degrees[phase] ?? 0;
    view.lift.root.position.set(55 + fraction * 16.6, 0.033, 3 - fraction * 2.7), view.lift.root.rotation.y = 1.79, view.lift.mast.position.y = phase === "pick" ? 0.04 + 0.27 * campPortEase160(p) : phase === "haul" ? 0.31 : phase === "drop" ? 0.31 - 0.28 * campPortEase160((p - 0.21) / 0.2) : 0.03, campPortCranePaint167(view, state);
    for (let w of view.lift.wheels) w.rotation.z = fraction * 60;
  }
  if (level172 >= 2) {
    let tr2 = state?.train, trp = low(tr2?.progress ?? 0), tx2 = tr2?.phase === "approach" ? -10 + trp * 65 : tr2?.phase === "depart" ? 55 - trp * 65 : 55;
    view.train.root.visible = !!tr2 && tr2.phase !== "idle", view.train.root.position.set(tx2, 0.043, -5), view.train.root.rotation.y = Math.PI / 2;
    for (let w of view.train.wheels) w.rotation.x = tx2 / 0.24;
    campPortRailGantryPaint164(view.railGantry, tr2, trp), campPortApronPaint165(view.receivingApron, state, view.railGantry, low), view.wagons.forEach((wagon, i) => {
      wagon.root.visible = view.train.root.visible, wagon.root.position.set(tx2 - 2.27 - i * 2.19, 0.04, -5), wagon.root.rotation.y = Math.PI / 2;
      for (let w of wagon.wheels) w.rotation.x = tx2 / 0.24;
      let amount = Array.isArray(tr2?.cargo) ? tr2.cargo.length : Number(tr2?.cargo) || 0, groups = amount > 56 ? 2 : amount > 0 ? 1 : 0, carried = i < groups && !(tr2?.phase === "unload" && trp > 0.14) && !(tr2?.phase === "load" && trp < 0.89), fill = Math.max(1, Math.ceil(Math.min(1, amount / (groups === 2 ? 112 : 56)) * wagon.loads.length));
      for (let j = 0; j < wagon.loads.length; j++) wagon.loads[j].visible = carried && j < fill;
    });
  }
  let warehouse = state?.stock ?? 0;
  view.stock.forEach((m, i) => m.visible = warehouse > CAMP_PORT_PILES177[i]), campPortGrovePaint160(view, state);
  for (let i = 0; i < (state?.crews?.length ?? 0); i++) campPortWorkerPaint160(stage, game, view, state.crews[i], i, Math.min(0.12, dt || 0.016));
}
function campPortCoastFence161(g, p, runs) {
  if (!g.world.portAreas160) return runs;
  for (let a of CAMP_PORT_AREAS160) {
    let a02 = p.vertical ? a.x0 : a.z0, a12 = p.vertical ? a.x1 : a.z1;
    if (Math.abs(p.line - a02) > 1e-4 && Math.abs(p.line - a12) > 1e-4) continue;
    let u = p.vertical ? a.z0 : a.x0, v = p.vertical ? a.z1 : a.x1;
    runs = runs.flatMap(([x, y]) => v <= x || u >= y ? [[x, y]] : [[x, Math.min(y, u)], [Math.max(x, v), y]].filter(([lo2, hi2]) => hi2 - lo2 > 0.06));
  }
  return runs;
}
function campPortLeafClump161(b, x, y, z, rx2, ry, rz, seed, colors) {
  let rings = [-0.83, -0.48, -0.02, 0.42, 0.8], N = 9, vertex = (i, j) => {
    let a = (j + seed * 0.47) * Math.PI * 2 / N, h = rings[i], r = Math.sqrt(1 - h * h), wobble = 0.89 + 0.23 * campPortHash160(seed * 17 + i, j % N);
    return [x + Math.cos(a) * rx2 * r * wobble, y + ry * h + 0.042 * Math.sin(a * 3 + seed), z + Math.sin(a) * rz * r * wobble];
  };
  for (let j = 0; j < N; j++) {
    for (let i = 1; i < rings.length; i++) b.quad(vertex(i - 1, j), vertex(i, j), vertex(i, j + 1), vertex(i - 1, j + 1), colors[(i + (j % 4 === 0 ? 1 : 0)) % colors.length], 0.94 + 0.11 * campPortHash160(j, seed + i));
    b.face([x, y - ry, z], vertex(0, j), vertex(0, j + 1), colors[0]), b.face([x, y + ry, z], vertex(rings.length - 1, j + 1), vertex(rings.length - 1, j), colors.at(-1));
  }
}
function campPortBirch160(b, h) {
  let col = ["#c6bd9f", "#d8cfb4", "#a9a792"];
  for (let k = 0; k < 9; k++) {
    let u = k / 9, v = (k + 1) / 9, y02 = u * h * 0.85, y12 = v * h * 0.85, r = 0.14 - u * 0.09;
    for (let i = 0; i < 7; i++) {
      let a = i * 2 * Math.PI / 7, c = (i + 1) * 2 * Math.PI / 7;
      b.quad(
        [Math.cos(a) * r, y02, Math.sin(a) * r],
        [Math.cos(c) * r, y02, Math.sin(c) * r],
        [Math.cos(c) * (r - 0.01) + v * 0.1, y12, Math.sin(c) * (r - 0.01)],
        [Math.cos(a) * (r - 0.01) + v * 0.1, y12, Math.sin(a) * (r - 0.01)],
        k % 4 === 1 && i % 3 > 0 ? "#686b55" : col[(i + k) % 3]
      );
    }
  }
  for (let j = 0; j < 7; j++) {
    let a = j * 2.399, r = (1 - j * 0.07) * 0.81, x = 0.12 + Math.cos(a) * r, z = Math.sin(a) * r, y = h * (0.63 + j * 0.04), size = 0.96 - j * 0.044;
    campCookRod35(b, [0.08, y - 0.48, 0], [x, y, z], 0.046, 0.014, "#998d72", 5), campPortLeafClump161(b, x, y, z, size, 0.69 + j * 0.022, size * 0.86, j + 13, ["#5b744f", "#6e875c", "#819961", "#9aab70"]);
  }
}
function campPortGroveMeshes160(root) {
  let groves = [];
  for (let i = 0; i < 4; i++) {
    let d = campPortGrovePlans160[i], n = d.stems, model = new CampTimberBatch(), stump = new CampTimberBatch();
    if (i === 1) campPortBirch160(model, 5.65);
    else if (i === 2) {
      model.box(0, 1.32, 0, 0.34, 2.64, 0.39, "#7b5e46"), model.box(0.31, 2.24, 0.07, 0.25, 1.3, 0.19, "#74583e", -0.67);
      for (let j = 0; j < 8; j++) {
        let a = j * 2.399, r = (1 - j * 0.09) * 1.44, x = Math.cos(a) * r, z = Math.sin(a) * r, y = 2.99 + j * 0.171, sz = 1.28 - j * 0.056;
        campCookRod35(model, [0, y - 0.63, 0], [x, y, z], 0.105, 0.029, "#73543e", 6), campPortLeafClump161(model, x, y, z, sz, 0.93 - j * 0.041, sz * 0.88, j + 33, ["#3c573e", "#526f4b", "#647f55", "#7e9562"]);
      }
    }
    campNorthCone38(stump, 0, 0, 0.035, 0.29, 0.2, "#88735a", i, 7);
    let native = i === 0 || i === 3, type = i === 0 ? "pine" : "spruce", m = native ? { geometry: campCordonTreeArt202(type), material: campNeedleMaterial202() } : model.mesh(d.name), p = stump.mesh(d.name + " · stumps"), standing = new ze(m.geometry, m.material, n), down = new ze(p.geometry, p.material, n);
    standing.name = d.name + " · real harvest trees", down.name = d.name + " · regenerating stumps", standing.frustumCulled = !1, down.frustumCulled = !1, standing.castShadow = !0, standing.receiveShadow = !0, standing.count = down.count = 0, standing.visible = down.visible = !1, root.add(standing, down), groves.push({ d, n, standing, down, tmp: new rt(), stamp: null });
  }
  return groves;
}
function campPortGroveBounds176(g, points) {
  let minX = 1 / 0, minZ = 1 / 0, maxX = -1 / 0, maxZ = -1 / 0, scale = 0;
  for (let p of points)
    minX = Math.min(minX, p.x), maxX = Math.max(maxX, p.x), minZ = Math.min(minZ, p.z), maxZ = Math.max(maxZ, p.z), scale = Math.max(scale, p.size);
  if (!points.length) return;
  let halfSpan = Math.hypot(maxX - minX, maxZ - minZ) * 0.5;
  for (let m of [g.standing, g.down]) {
    m.geometry.boundingSphere || m.geometry.computeBoundingSphere();
    let source = m.geometry.boundingSphere, region = source.clone();
    region.radius = halfSpan + scale * (source.radius + source.center.length()) + 0.9, region.center.set((minX + maxX) * 0.5, 0.035, (minZ + maxZ) * 0.5), m.boundingSphere = region, m.frustumCulled = !0;
  }
}
function campPortGrovePaint160(view, state) {
  for (let i = 0; i < view.groves.length; i++) {
    let g = view.groves[i], w = state?.crews?.[i];
    if (!w) continue;
    let points = g.sites175 ??= Array.from({ length: g.n }, (_, k) => {
      let at = campPortCrewEndpoints160(i, { tree: k }).target, seed = campPortHash160(at[0], at[1]);
      return { x: at[0], z: at[1], yaw: seed * 6.28, size: (0.83 + seed * 0.27) * (i === 0 || i === 3 ? 1.37 : 1) };
    });
    g.standing.boundingSphere || campPortGroveBounds176(g, points);
    let codes = g.codes175 ??= new Int32Array(g.n).fill(-3), change = !1;
    for (let k = 0; k < g.n; k++) {
      let r = w.regrow[k] || 0, code = r > g.d.regen - 1.05 ? Math.round(r * 12) : r > 0 ? -1 : 0;
      codes[k] !== code && (codes[k] = code, change = !0);
    }
    if (!change) continue;
    let full = 0, cut = 0, t = g.tmp;
    for (let k = 0; k < g.n; k++) {
      let p = points[k], r = w.regrow[k] || 0, falling = r > g.d.regen - 1.05;
      if (!r || falling) {
        let t02 = falling ? (g.d.regen - r) / 1.05 : 0;
        t.position.set(p.x, 0.035, p.z), t.rotation.set(0, p.yaw, falling ? Math.min(1, t02 * t02 * 1.48) * 1.64 : 0), t.scale.setScalar(p.size), t.updateMatrix(), campPortInstance175(g.standing, full++, t.matrix);
      }
      r > 0 && (t.position.set(p.x, 0.035, p.z), t.rotation.set(0, p.yaw, 0), t.scale.setScalar(p.size), t.updateMatrix(), campPortInstance175(g.down, cut++, t.matrix));
    }
    g.standing.visible = full > 0, g.standing.count = full, g.down.visible = cut > 0, g.down.count = cut, campForestFlush203(g.standing.instanceMatrix), campForestFlush203(g.down.instanceMatrix);
  }
}
function campPortInstance175(mesh, slot, m) {
  let attr = mesh.instanceMatrix, at = slot * 16, to2 = attr.array, b = m.elements;
  for (let k = 0; k < 16; k++) if (to2[at + k] !== Math.fround(b[k])) {
    to2.set(b, at), campForestMark203(attr, at, 16);
    return;
  }
}
function campPortPlan170(s) {
  let a = s.order, loaded = a?.loaded ?? 0, staging = s.stock + (s.forklift?.cargo ?? 0), incoming = s.queued + (s.train.direction === "in" ? s.train.cargo : 0) + (s.apron?.stock ?? 0) + (s.apron?.shuttle?.cargo ?? 0), crews = 0, common = 0, redirectable = 0;
  for (let unit of s.crews) unit.hired && ((unit.route || s.route) === "port" ? crews++ : (common++, unit.route || redirectable++), unit.destination === "port" && (incoming += unit.cargo));
  return { need: Math.max(0, (a?.qty ?? 0) - loaded - staging - incoming), staging, incoming, crews, common, redirectable };
}
function campPortJob170(s, q, clear) {
  let a = s.order;
  return a ? a.state === "sailing" ? "voyage" : a.state === "ready" ? clear ? "send" : "clearing" : s.forklift?.cargo || s.stock ? "loading" : q.incoming ? "incoming" : !q.crews && q.common ? "redirect" : "gather" : s.ship.phase === "return" ? "receipt" : "choose";
}
function campPortGuide174(s, w, f) {
  let stage = campPortLevel172(s), d = CAMP_PORT_BUILD172[stage], a = s?.order, largest = s?.largest ?? 0, left = s?.works172?.left ?? 0, mooring = s?.ship?.phase === "return", row = (pane, key, label, detail = "", qty2 = 0) => ({ pane, key, label, detail, qty: qty2 }), construction = () => {
    let have = s?.works172?.boards ?? 0, main = left ? w("Строится: ", "Building: ") : w("Построить: ", "Build: "), value = left ? Math.ceil(left) + w(" с", " s") : w("Доски ", "Boards ") + f(have) + " / " + f(d.boards);
    return row("build", "build-" + stage, main + w(...d.name), value);
  };
  if (!stage) return construction();
  if (a?.state === "sailing") return row("orders", "sailing", w("Судно в рейсе", "Shipment underway"), f(a.qty) + w(" брёвен", " logs"));
  if (a?.state === "ready") return campPortClear167(s) ? row("orders", "launch", w("Отправить лесовоз", "Send the vessel"), f(a.loaded) + " / " + f(a.qty)) : row("orders", "clear", w("Кран отводит стрелу", "Crane clearing the deck"), f(a.loaded) + " / " + f(a.qty));
  if (left || stage === 1 && (a || largest >= 500) || stage === 2 && largest >= 500) return construction();
  if (mooring) return row("orders", "home", w("Лесовоз возвращается", "Vessel returning"), s.last?.coins ? "+" + f(s.last.coins) + w(" мон.", " coins") : "");
  if (a) return row("orders", "load", w("Собрать груз", "Assemble the cargo"), f(a.loaded) + " / " + f(a.qty));
  let qty = largest < 500 ? 500 : largest < 1e3 ? 1e3 : largest < 5e3 ? 5e3 : 0;
  return qty ? row("orders", "order-" + qty, qty === 500 ? w("Взять первый заказ", "Accept the first contract") : w("Взять следующий заказ", "Accept the next contract"), f(qty) + w(" брёвен", " logs"), qty) : row("orders", "complete", w("Соляная бухта развита", "Saltwind Bay complete"), w("Рейсы до 5 000 брёвен", "Voyages up to 5,000 logs"));
}
function campPortJournal174(j) {
  let el2 = j.el?.querySelector("[data-cj=port172]");
  if (!el2 || !el2.isConnected) return;
  let g = j.g, on2 = campPortReady160(g);
  if (el2.hidden = !on2, !on2) return;
  let w = estateWords, f = (n) => (Number(n) || 0).toLocaleString(qa() === "ru" ? "ru-RU" : "en-US"), task = campPortGuide174(g.port160, w, f), detail = el2.querySelector("[data-q174=count]");
  campTownText46(el2.querySelector("[data-q174=title]"), w("Соляная бухта", "Saltwind Bay")), campTownText46(el2.querySelector("[data-q174=step]"), task.label), campTownText46(detail, task.detail), detail.hidden = !task.detail, el2.dataset.target174 = task.pane, el2.dataset.task174 = task.key;
}
function campOpenSeaPort160(h, g, save, navigate, startPane174) {
  let w = estateWords, f = (n) => (Number(n) || 0).toLocaleString(qa() === "ru" ? "ru-RU" : "en-US"), title = w("Соляная бухта", "Saltwind Bay"), art = campEstateIcon46("barge"), size = [500, 1e3, 5e3], crewNames = [w("Смоляная", "Resin pines"), w("Светлая", "Silver birches"), w("Каменный склон", "Stone oaks"), w("Дальняя ель", "Far spruces")], btn = (action, arg, label, cls = "") => '<button type="button" class="' + cls + '" data-p160="' + action + '" data-arg="' + arg + '">' + label + "</button>", summary = (key, label) => "<span>" + label + '<b data-v160="' + key + '"></b></span>', navMarkup171 = (key, ico, label) => '<button type="button" class="port171-tab" data-pane171="' + key + '" aria-pressed="false">' + campEstateIcon46(ico) + "<span>" + label + "</span></button>", body = '<div class="port160-body port171-body"><header class="port171-cover"><img src="assets/images/ui/img-bd1b562f96.webp" alt="" decoding="async" width="1050" height="700"><div class="port171-title">' + title + '</div><button class="port171-q" type="button" aria-expanded="false" aria-controls="port171-help" aria-label="' + w("Подсказка", "Help") + '">?</button></header><div class="port171-gate" data-v160="gate"><p data-v160="heading" class="port160-caption"></p><div class="port160-toggles">' + btn("walk", "", w("К конторе порта", "To port office"), "port160-green") + '</div></div><nav class="port171-nav port172-nav4" data-v160="tabs" aria-label="' + w("Разделы порта", "Port sections") + '" hidden>' + navMarkup171("orders", "barge", w("Рейсы", "Voyages")) + navMarkup171("rails", "train", w("Поезд", "Train")) + navMarkup171("crews", "log", w("Бригады", "Crews")) + navMarkup171("build", "home", w("Стройка", "Build")) + '</nav><aside id="port171-help" class="port171-help" hidden><strong>' + w("Подсказка", "Help") + '</strong><p data-v160="hint"></p><div class="port171-counts" data-v160="manifest" hidden>' + summary("staging", w("К погрузке", "For loading")) + summary("incoming", w("К порту", "To port")) + summary("need", w("Не хватает", "Missing")) + '</div></aside><section class="port171-panel" data-s160="build"><div class="port171-order"><div class="port171-order-top"><b data-v160="build-title"></b><span class="port171-coins" data-v160="build-stage"></span></div><p class="port171-status" data-v160="build-benefit"></p><div class="port172-cost" data-v160="build-cost"><span>' + campEstateIcon46("coin") + '<b data-v160="build-coins"></b></span><span>' + campEstateIcon46("plank") + '<b data-v160="build-boards"></b></span></div><progress data-v160="build-progress" value="0" max="1" aria-label="' + w("Ход стройки", "Construction progress") + '" hidden></progress><p class="port172-complete" data-v160="build-note" hidden></p><div class="port171-commands">' + btn("walkplan", "", w("К чертежу", "To the blueprint"), "port160-green") + btn("deposit173", "", w("Внести доски", "Deliver boards"), "port160-green") + btn("build172", "", w("Начать стройку", "Start building"), "port160-green") + btn("guide174", "", w("К рейсам", "To voyages"), "port174-next") + '</div></div></section><section class="port171-panel" data-s160="orders"><div class="port171-order"><div class="port171-order-top"><b data-v160="run"></b><span class="port171-coins" data-v160="reward" hidden></span></div><p class="port171-status" data-v160="order"></p><progress data-v160="progress" max="1" value="0" aria-label="' + w("Выполнение заказа", "Contract progress") + '"></progress><div class="port171-sub" data-v160="shortage" hidden></div><div class="port171-commands">' + btn("redirect", "", w("Везти в порт", "Send timber to port"), "port160-green") + btn("launch", "", w("Отправить судно", "Send the ship"), "port160-green") + '</div></div><div class="port160-orders">' + size.map((n) => btn("contract", n, campEstateIcon46("log") + "<b>" + f(n) + "</b><small>" + f(campPortOrders160[n].coins) + w(" мон.", " coins") + "</small>")).join("") + '</div><div class="port171-tertiary">' + btn("cancel", "", w("Снять заказ", "Cancel contract")) + '</div></section><section class="port171-panel" data-s160="rails" hidden><div class="port171-order"><div class="port171-order-top"><b>' + w("Грузовая станция", "Freight terminal") + '</b></div><div class="port171-counts">' + summary("stock", w("В порту", "At port")) + summary("train", w("Поезд", "Railway")) + summary("common", w("В лагерь", "To camp")) + '</div><p class="port171-status" data-v160="railphase"></p><div class="port165-handoff" data-v160="handoff" hidden></div><progress data-v160="railprogress" max="1" value="0" aria-label="' + w("Ход перевалки", "Freight transfer progress") + '"></progress></div><div class="port171-commands">' + btn("import", "", w("Подать брёвна", "Send logs"), "port160-green") + btn("walkrail", "", w("К грузовому пути", "To the siding")) + '</div></section><section class="port171-panel" data-s160="crews" hidden><div class="port160-crews">' + crewNames.map((name, i) => btn("crew", i, campEstateIcon46("log") + "<span>" + name + '<small data-crew160="' + i + '"></small></span>')).join("") + '</div><div class="port171-order port171-destination"><div class="port171-order-top"><b>' + w("Маршрут брёвен", "Log destination") + '</b></div><div class="port160-toggles">' + btn("route", "port", w("В порт", "To port")) + btn("route", "common", w("В лагерь", "To camp")) + '</div></div></section><p class="port160-copy" role="status"></p></div>', sheet = h.mountSheet("seaPort160", art, w("Морской порт", "Sea port"), body, "port160-sheet port171-sheet"), frame171 = sheet.querySelector(".port171-sheet");
  frame171.setAttribute("aria-label", title);
  let close171 = frame171.querySelector("[data-k=close]");
  close171.textContent = "×", frame171.querySelector(".port171-cover").append(close171);
  let v = (key) => sheet.querySelector('[data-v160="' + key + '"]'), text = campTownText46, names = { idle: w("Ждёт", "Waiting"), out: w("Идёт на делянку", "To the grove"), cut: w("Рубит дерево", "Felling"), haul: w("Везёт брёвна", "Hauling"), wait: w("Ждёт места", "Waiting for space") }, actions = Array.from(sheet.querySelectorAll("[data-p160]")), query = (a) => actions.find((x) => x.dataset.p160 === a), note = sheet.querySelector(".port160-copy"), contractList170 = sheet.querySelector(".port160-orders"), nav171 = [...sheet.querySelectorAll("[data-pane171]")], help171 = sheet.querySelector("#port171-help"), helpKey171 = sheet.querySelector(".port171-q"), pane171 = ["orders", "build"].includes(startPane174) && g.port160?.open ? startPane174 : !g.port160?.open || campPortAtPlan172(g) && campPortLevel172(g.port160) < 3 ? "build" : "orders", cached = "";
  for (let tab of nav171) tab.onclick = () => {
    pane171 = tab.dataset.pane171, help171.hidden = !0, helpKey171.setAttribute("aria-expanded", "false"), cached = "", draw();
  };
  helpKey171.onclick = () => {
    help171.hidden = !help171.hidden, helpKey171.setAttribute("aria-expanded", String(!help171.hidden));
  };
  function draw() {
    if (!sheet.isConnected) return;
    let s = campPortInfo160(g), a = s.order, near = campPortNear160(g), ready = campPortReady160(g), on2 = ready && s.open, mode169 = campPortShipMode169(s.ship), berth = campPortCranePhase167(s.forklift), clear = campPortClear167(s), plan170 = campPortPlan170(s), stage170 = campPortJob170(s, plan170, clear), hint174 = campPortGuide174(s, w, f), level172 = campPortLevel172(s), quote172 = CAMP_PORT_BUILD172[level172], atPlan172 = campPortAtPlan172(g), left172 = s.works172.left, stocked173 = s.works172.boards, missing173 = Math.max(0, (quote172?.boards ?? 0) - stocked173), boards172 = pane171 === "build" && atPlan172 && missing173 && !left172 ? campPortBuildPlan172(g, missing173).total : 0, key = JSON.stringify([pane171, level172, Math.ceil(left172), atPlan172, stocked173, boards172, stage170, plan170.need, plan170.staging, plan170.incoming, plan170.crews, plan170.common, plan170.redirectable, mode169, berth, clear, near, ready, on2, s.stock, s.queued, s.train.phase, s.train.direction, s.train.cargo, Math.floor(s.train.progress * 20), s.apron?.stock, s.apron?.shuttle?.phase, s.apron?.shuttle?.cargo, s.apron?.shuttle?.blocked, s.apron?.shuttle?.yielding, s.waiting, s.route, s.ship.phase, Math.floor(s.ship.progress * 100), a?.qty, a?.loaded, a?.state, s.largest, s.done, s.shipped, s.last, g.coins, s.crews.map((c) => [c.hired, c.phase, c.cargo])]);
    if (key === cached) return;
    cached = key, v("gate").hidden = ready && near, text(v("heading"), ready ? near ? "" : w("Подойдите к порту.", "Go to the port.") : w("Нужны железная дорога и 9-й район.", "Requires the railway and district 9.")), v("heading").hidden = ready && near, v("tabs").hidden = !on2, nav171.find((t) => t.dataset.pane171 === "rails").disabled = level172 < 2;
    for (let tab of nav171) tab.setAttribute("aria-pressed", String(tab.dataset.pane171 === pane171));
    text(v("stock"), f(s.stock)), text(v("train"), f(s.queued + s.train.cargo)), text(v("common"), f(s.waiting));
    let tr2 = s.train, held = tr2.direction === "out" && tr2.phase === "depart" && tr2.progress >= 1 && tr2.cargo > 0, inbound = tr2.direction === "in", terminal = {
      idle: s.queued ? w("Брёвна ждут состава", "Logs waiting for the train") : w("Путь свободен", "Siding clear"),
      approach: w("Состав подходит к платформе", "Train approaching the platform"),
      unload: w("Кран снимает брёвна с вагонов", "Crane unloading the wagons"),
      load: w("Кран грузит брёвна в вагоны", "Crane loading the wagons"),
      depart: held ? w("Общий склад полон. Груз в вагонах", "Depot full. Logs remain on the train") : inbound ? w("Порожний состав уходит", "Empty train departing") : w("Состав идёт к общему складу", "Train heading to the common depot")
    };
    text(v("railphase"), (terminal[tr2.phase] || terminal.idle) + (tr2.cargo ? " · " + f(tr2.cargo) + " " + w("брёвен", "logs") : ""));
    let tp2 = v("railprogress");
    tp2.hidden = !(tr2.phase === "load" || tr2.phase === "unload"), tp2.value = tr2.progress;
    let ap2 = s.apron, shown = v("handoff"), driver = ap2?.shuttle;
    if (shown.hidden = !(ap2?.stock || driver?.cargo || driver?.yielding), !shown.hidden) {
      let waiting = w("На настиле: ", "On apron: ") + f(ap2.stock), carrying = driver?.cargo ? (driver.blocked ? w(" · Склад полон, в погрузчике: ", " · Yard full; on loader: ") : driver.yielding ? w(" · Уступает дорогу. В захвате: ", " · Yielding. In grapple: ") : w(" · К складу: ", " · To warehouse: ")) + f(driver.cargo) : driver?.yielding ? w(" · Погрузчик уступает дорогу", " · Loader yielding") : "";
      text(shown, waiting + carrying);
    }
    query("walk").hidden = !ready || near;
    for (let part of sheet.querySelectorAll("[data-s160]")) part.hidden = part.dataset.s160 !== pane171 || !(part.dataset.s160 === "build" ? ready : on2);
    let due = quote172?.delivery && s.largest < 500;
    text(v("build-title"), quote172 ? w(...quote172.name) : w("Бухта построена", "Harbor complete")), text(v("build-stage"), level172 + "/3"), text(v("build-benefit"), quote172 ? w(...quote172.benefit) : w("Причал, станция и база работают.", "Wharf, railway and crews operational.")), v("build-cost").hidden = !quote172 || !!left172, quote172 && (text(v("build-coins"), f(quote172.coins) + w(" мон.", " coins")), text(v("build-boards"), w("Доски ", "Boards ") + f(stocked173) + " / " + f(quote172.boards)), v("build-coins").parentElement.toggleAttribute("data-short172", g.coins < quote172.coins), v("build-boards").parentElement.toggleAttribute("data-short172", missing173 > 0));
    let bp2 = v("build-progress");
    bp2.hidden = !left172, left172 && (bp2.value = 1 - left172 / quote172.seconds);
    let bn = v("build-note");
    bn.hidden = !due && !left172, text(bn, left172 ? w("Строится · ", "Building · ") + Math.ceil(left172) + w(" с", " s") : due ? w("Сначала отправьте 500 брёвен", "Ship 500 logs first") : ""), query("walkplan").hidden = !quote172 || atPlan172 || !!left172 || !!due;
    let deposit173 = query("deposit173");
    deposit173.hidden = !quote172 || !atPlan172 || !!left172 || !!due || !missing173, deposit173.disabled = !boards172, text(deposit173, w("Внести доски", "Deliver boards") + (boards172 ? " · " + f(boards172) : "")), query("build172").hidden = !quote172 || !atPlan172 || !!left172 || !!due || !!missing173, query("build172").disabled = !quote172 || !atPlan172 || g.coins < quote172.coins, query("guide174").hidden = !(on2 && hint174.pane === "orders");
    for (let el2 of actions) {
      let k = el2.dataset.p160, i = +el2.dataset.arg;
      if (k === "crew") {
        let c = s.crews[i];
        el2.disabled = !near || c.hired || g.coins < campPortCrewCost160[i] || i >= 2 && level172 < 3, el2.setAttribute("aria-pressed", String(c.hired)), text(el2.querySelector("small"), c.hired ? (names[c.phase] || names.idle) + (c.cargo ? " · " + f(c.cargo) : "") : i >= 2 && level172 < 3 ? w("После базы", "Build the logging base") : w("Нанять · ", "Hire · ") + f(campPortCrewCost160[i]));
      }
      if (k === "contract") {
        let locked = i > 500 && level172 < 3 || i === 1e3 && s.largest < 500 || i === 5e3 && s.largest < 1e3;
        el2.disabled = !near || !!a || locked || s.ship.phase !== "moored", el2.title = locked ? level172 < 3 ? w("Сначала постройте базу делянок", "Build the logging base first") : w("Сначала выполните предыдущий заказ", "Complete the previous contract first") : "", el2.toggleAttribute("data-locked171", locked), el2.toggleAttribute("data-next174", hint174.qty === i);
      }
      k === "route" && (el2.disabled = !near || el2.dataset.arg === "common" && level172 < 2, el2.setAttribute("aria-pressed", String(s.route === el2.dataset.arg))), k === "launch" && (el2.hidden = a?.state !== "ready", el2.disabled = !near || !clear), k === "cancel" && (el2.hidden = !a || a.state === "sailing", el2.disabled = !near), k === "redirect" && (el2.hidden = !(a?.state === "loading" && plan170.need > 0 && !plan170.crews && plan170.redirectable && s.route === "common"), el2.disabled = !near), k === "import" && (el2.disabled = !near || level172 < 2 || s.queued >= 120);
    }
    let receipt = !a && s.last && s.ship.phase === "return", shortStatus = a?.state === "sailing" ? mode169 === "casting" ? w("Снимают швартовы", "Casting off") : w("В рейсе · ", "At sea · ") + Math.floor(s.ship.progress * 100) + "%" : a?.state === "ready" ? clear ? w("Весь груз на борту", "All cargo aboard") : w("Кран отходит", "Crane clearing the deck") : a ? w("На борту ", "Aboard ") + f(a.loaded) + " / " + f(a.qty) : receipt ? w("Судно возвращается", "Ship returning") : s.last ? w("Последний рейс: +", "Last voyage: +") + f(s.last.coins) + w(" мон.", " coins") : w("Выберите заказ", "Choose a contract");
    text(v("order"), shortStatus);
    let p = v("progress");
    p.hidden = !a, a && (p.value = a.state === "sailing" ? s.ship.progress : a.loaded / a.qty);
    let shortage = v("shortage");
    shortage.hidden = !(a?.state === "loading" && plan170.need), text(shortage, w("Не хватает: ", "Missing: ") + f(plan170.need)), contractList170.hidden = !!a || s.ship.phase !== "moored", text(v("run"), a ? w("Заказ на ", "Order for ") + f(a.qty) : receipt ? w("Груз доставлен", "Cargo delivered") : s.last ? w("Следующий рейс", "Next voyage") : w("Первый рейс", "First voyage"));
    let reward = a ? campPortOrders160[a.qty]?.coins : receipt ? s.last.coins : 0;
    v("reward").hidden = !reward, text(v("reward"), reward ? (receipt ? "+" : "") + f(reward) + w(" мон.", " coins") : ""), v("manifest").hidden = a?.state !== "loading" || pane171 !== "orders", text(v("staging"), f(plan170.staging)), text(v("incoming"), f(plan170.incoming)), text(v("need"), f(plan170.need));
    let guide = {
      choose: s.last ? w("Выберите новый контракт. Крупные заказы открываются после предыдущих рейсов.", "Choose a new contract. Larger jobs unlock after previous voyages.") : w("Возьмите заказ на 500 брёвен. Бригада будет рубить, а порт сам подаст груз на судно.", "Take the 500-log contract. Your crew cuts timber and the port loads the vessel."),
      gather: w("Бригады пополняют запас. Ускорить сбор можно наймом или подачей свободных брёвен поездом.", "Crews build stock. Hire more workers or send spare timber by train."),
      redirect: w("Бригады везут брёвна на общий склад. Для заказа переключите маршрут в порт.", "Crews are hauling to the common depot. Switch their route to the port."),
      incoming: plan170.need ? w("Часть партии уже в пути. Сверху видно, сколько ещё нужно собрать.", "Some of the load is already coming. The tally shows how much is still missing.") : w("Груза уже хватит. Дождитесь доставки к причалу и погрузки.", "Enough timber is inbound. Wait for delivery to the wharf and loading."),
      loading: plan170.need ? w("Погрузка идёт, пока бригады собирают остальное.", "Loading continues while crews gather the rest.") : w("Брёвен достаточно. Отправить судно можно после укладки последней связки.", "Enough timber is available. Send the ship once the final bundle is secured."),
      clearing: w("Заказ на борту. Подождите, пока кран отведёт стрелу.", "The order is aboard. Wait for the crane to clear the deck."),
      send: w("Груз на борту. Можно отправлять судно.", "All cargo aboard. The ship can now depart."),
      voyage: w("Выручка начислится сама, когда судно доставит груз.", "Payment is automatic when the ship delivers the load."),
      receipt: w("Выручка начислена. Новый заказ откроется после швартовки.", "Payment credited. The next order opens once the ship is moored.")
    };
    text(v("hint"), pane171 === "build" && ready ? w("Вносите свободные доски из ранца и общего склада по частям. Когда соберёте все, оплатите стройку.", "Deliver spare boards in batches from the backpack and common depot, then pay to start building.") : on2 ? pane171 === "rails" ? w("Свободные брёвна из лагеря поступают поездом. Состав и погрузчики отвозят их на портовый склад.", "Spare timber arrives by train and forklifts take it to the port yard.") : pane171 === "crews" ? w("Бригады рубят самостоятельно. Для морского заказа направьте их в порт, для стройки в лагерь.", "Crews cut timber automatically. Send them to the port for voyages or to camp for construction.") : guide[stage170] || "" : w("Откройте железную дорогу и девятый район Лесной империи, затем подойдите к конторе.", "Open the railway and district nine, then visit the port office."));
  }
  for (let el2 of actions) el2.onclick = () => {
    let k = el2.dataset.p160, arg = el2.dataset.arg;
    if (k === "guide174") {
      nav171.find((t) => t.dataset.pane171 === "orders").click();
      return;
    }
    if (k === "walk" || k === "walkrail" || k === "walkplan") {
      let target = k === "walkrail" ? { x: CAMP_PORT_ORIGIN160.x + 52, z: CAMP_PORT_ORIGIN160.z + 1.9 } : CAMP_PORT_OFFICE160;
      if (navigate({ spot: target })) {
        h.closeSheet();
        return;
      }
      text(note, w("Не удалось проложить путь. Подойдите со стороны восточного промдвора.", "Approach from the east industrial yard."));
      return;
    }
    campPortNear160(g) && (campPortAction160(g, k === "redirect" ? "route" : k, k === "redirect" ? "port" : k === "crew" || k === "contract" ? Number(arg) : arg) ? (text(note, k === "import" ? w("Брёвна переданы на погрузку поезда.", "Logs queued for rail loading.") : k === "launch" ? w("Начали отход от причала.", "Departure started.") : ""), save()) : text(note, k === "import" ? w("На общем складе нет свободных брёвен или состав уже заполнен.", "No free logs at the common depot, or the train is full.") : k === "cancel" ? w("На складе не хватает места для возврата груза.", "Not enough space to return the cargo.") : w("Действие пока недоступно.", "Not available yet.")), draw());
  };
  h.refreshSeaPort160 = draw, draw();
}
var CAMP_PORT_LIFT_TIME167 = Object.freeze({ pick: 1.1, haul: 3.4, drop: 4.5, return: 3.4 }), CAMP_PORT_CLEAR167 = 1.16, CAMP_PORT_BAYS167 = [-0.8, 2.25, -3.9, 5.28], CAMP_PORT_PALLET_TIERS167 = 8, CAMP_PORT_TIER_Y167 = 0.84;
function campPortClear167(s) {
  return s.forklift.phase !== "return" || s.forklift.elapsed >= CAMP_PORT_CLEAR167;
}
function campPortPalletTier167(loaded, qty) {
  return loaded > 0 ? Math.max(1, Math.min(CAMP_PORT_PALLET_TIERS167, Math.floor(loaded * CAMP_PORT_PALLET_TIERS167 / Math.max(1, qty)))) : 0;
}
function campPortClamped167(x) {
  return Math.max(0, Math.min(1, x));
}
function campPortLerp167(a, b, t) {
  return a + (b - a) * t;
}
function campPortCranePhase167(f) {
  if (f.phase !== "drop") return f.phase;
  let p = f.progress;
  return p < 0.17 ? "attach" : p < 0.36 ? "hoist" : p < 0.69 ? "slew" : "lower";
}
function campPortCraneGeometry167() {
  let root = new rt(), tower = new CampTimberBatch(), boom = new CampTimberBatch(), line = new CampTimberBatch(), shoe = new CampTimberBatch(), yoke = new CampTimberBatch();
  root.position.set(74.08, 0.02, -2.4), root.name = "Pier · freight-transfer crane", tower.box(0, 0.25, 0, 1.14, 0.38, 1.16, "#6e7062"), tower.box(0, 2.68, 0, 0.42, 4.96, 0.45, "#a97a41");
  for (let side of [-1, 1]) {
    tower.box(side * 0.38, 2.65, 0, 0.096, 4.92, 0.105, "#665b43");
    for (let i = 0; i < 8; i++) tower.box(side * 0.2, 0.65 + i * 0.53, 0, 0.62, 0.079, 0.098, "#84653f", side * 0.64);
    tower.box(side * 0.49, 0.49, 0.39, 0.19, 0.21, 0.19, "#4d5149");
  }
  for (let i = 0; i < 10; i++) tower.box(-0.27, 0.65 + i * 0.42, -0.265, 0.29, 0.04, 0.04, "#9f9269");
  tower.box(0, 5.28, 0, 0.79, 0.3, 0.71, "#70664b"), tower.box(0, 5.5, 0, 0.6, 0.23, 0.54, "#927445"), root.add(tower.mesh("Quayside slewing tower"));
  let arm = new rt();
  root.add(arm), boom.box(4.07, 5.49, 0, 10.67, 0.24, 0.25, "#b8934c"), boom.box(4.06, 5.17, 0, 10.66, 0.124, 0.22, "#967348");
  for (let i = 0; i < 22; i++) boom.box(-1.07 + i * 0.48, 5.32, 0, 0.52, 0.068, 0.13, "#80643d", i % 2 ? -0.52 : 0.52);
  boom.box(-1, 5.17, 0, 0.59, 0.5, 0.65, "#5f604f"), boom.box(9.32, 5.3, 0, 0.14, 0.47, 0.29, "#8c643e"), arm.add(boom.mesh("Long slewing jib · rail and counterweight")), shoe.box(0, 5.14, 0, 0.35, 0.22, 0.35, "#555a4c");
  let trolley = shoe.mesh("Crane trolley");
  arm.add(trolley), line.box(0, 0, 0, 0.035, 1, 0.035, "#41473e");
  let cable = line.mesh("Crane · taut steel cable");
  arm.add(cable), yoke.box(0, 1.105, 0, 0.22, 0.13, 0.22, "#5a5d4f"), yoke.box(0, 0.965, 0, 1.07, 0.08, 0.16, "#736d54");
  for (let side of [-1, 1])
    yoke.box(side * 0.43, 0.85, 0, 0.034, 0.26, 0.031, "#4d5045", side * 0.24), yoke.box(side * 0.46, 0.72, 0, 0.11, 0.046, 0.14, "#6c6550");
  let hook = yoke.mesh("Cargo spreader and slings");
  return root.add(hook), { root, arm, trolley, cable, hook };
}
function campPortCranePaint167(v, s) {
  let f = s?.forklift, phase = f?.phase ?? "idle", p = f?.progress ?? 0, a = s?.order, deck = campPortPalletTier167(a?.loaded ?? 0, a?.qty ?? 1);
  for (let i = 0; i < v.ship.cargo.length; i++) v.ship.cargo[i].visible = i < deck;
  let x02 = 71.6 + Math.sin(1.79) * 1.35, z02 = 0.3 + Math.cos(1.79) * 1.35, y02 = 0.323, c = v.crane, base = c.root.position, radius0 = Math.hypot(x02 - base.x, z02 - base.z), angle0 = Math.atan2(base.z - z02, x02 - base.x), radius = radius0, angle = angle0, y = y02 + 1.55, yaw = 1.79, carry = !1, wants = !1, drop = phase === "drop" && a?.state === "loading" && f.cargo > 0 && s.ship.phase === "moored", retract = phase === "return" && !campPortClear167(s) && a && s.ship.phase === "moored";
  if (drop || retract) {
    let slot = Math.max(0, campPortPalletTier167(a.loaded + (drop ? f.cargo : 0), a.qty) - 1), bay = slot >> 1, tier = slot % 2, dz = CAMP_PORT_BAYS167[bay], dx2 = 78.8 - base.x, angle1 = Math.atan2(base.z - dz, dx2), r12 = Math.hypot(dx2, dz - base.z), delta = Math.atan2(Math.sin(angle1 - angle0), Math.cos(angle1 - angle0)), deckTop = 1.21 + v.ship.root.position.y + tier * CAMP_PORT_TIER_Y167 - base.y, sameSlot = drop ? deck > slot : campPortPalletTier167(a.loaded - (f.lastLanded || 0), a.qty) > slot, toY = deckTop + (sameSlot ? CAMP_PORT_TIER_Y167 : 0), high = 3.34, swing = 0;
    if (drop)
      wants = !0, p < 0.17 ? y = campPortLerp167(y02 + 1.55, y02, campPortEase160(p / 0.17)) : p < 0.36 ? (carry = !0, y = campPortLerp167(y02, high, campPortEase160((p - 0.17) / 0.19))) : p < 0.69 ? (carry = !0, y = high, swing = campPortEase160((p - 0.36) / 0.33)) : (carry = !0, swing = 1, y = campPortLerp167(high, toY, campPortEase160((p - 0.69) / 0.31)));
    else {
      let t = f.elapsed / CAMP_PORT_CLEAR167;
      swing = 1 - campPortEase160((t - 0.27) / 0.73), y = t < 0.27 ? campPortLerp167(toY, high, campPortEase160(t / 0.27)) : campPortLerp167(high, y02 + 1.55, campPortEase160((t - 0.58) / 0.42));
    }
    radius = campPortLerp167(radius0, r12, swing), angle = angle0 + delta * swing, yaw = campPortLerp167(yaw, 0, swing);
  }
  v.lift.timber.visible = (phase === "pick" || phase === "haul" || wants && !carry) && (f?.cargo ?? 0) > 0, c.payload.visible = carry;
  let x = Math.cos(angle) * radius, z = -Math.sin(angle) * radius;
  c.payload.position.set(x, y, z), c.payload.rotation.y = yaw, c.hook.position.set(x, y, z), c.hook.rotation.y = yaw, c.arm.rotation.y = angle, c.trolley.position.x = radius;
  let bottom = y + 1.16;
  c.cable.scale.y = Math.max(0.04, 5.08 - bottom), c.cable.position.set(radius, (5.08 + bottom) * 0.5, 0);
}
var CAMP_PORT_BERTH169 = 78.8, CAMP_PORT_OFFSHORE169 = 159, CAMP_PORT_LEAD169 = 16, CAMP_PORT_TURN169 = 15, CAMP_PORT_TIE169 = 1.2, CAMP_PORT_ARC169 = Math.PI * CAMP_PORT_TURN169 / 2, CAMP_PORT_STRAIGHT169 = CAMP_PORT_OFFSHORE169 - CAMP_PORT_BERTH169 - CAMP_PORT_TURN169, CAMP_PORT_SHORT169 = CAMP_PORT_LEAD169 + CAMP_PORT_ARC169 + CAMP_PORT_STRAIGHT169, CAMP_PORT_OFFARC169 = Math.PI * (CAMP_PORT_LEAD169 + CAMP_PORT_TURN169), CAMP_PORT_PIER_LINK169 = [[75.55, 0.48, -2.28], [75.55, 0.48, 2.28]], CAMP_PORT_DECK_LINK169 = [[-1.62, 1.51, -7.24], [-1.83, 1.51, 6.62]];
function campPortShipMode169(s) {
  return s?.phase === "sailing" ? s.elapsed < CAMP_PORT_TIE169 ? "casting" : "voyage" : s?.phase === "return" ? s.elapsed >= 14 - CAMP_PORT_TIE169 ? "tying" : s.elapsed > 10 ? "approach" : "return" : "tied";
}
function campPortRoute169(ship, qty, out) {
  let mode = campPortShipMode169(ship), going = ship?.phase === "sailing", back = ship?.phase === "return", secs = going ? campPortOrders160[qty]?.seconds || 26 : 14, elapsed = ship?.elapsed || 0, x = CAMP_PORT_BERTH169, z = 0, yaw = 0, throttle = 0, turn = 0, rope = mode === "tied" ? 1 : 0;
  if (going)
    if (mode === "casting") rope = 1 - campPortEase160((elapsed - 0.15) / (CAMP_PORT_TIE169 - 0.15));
    else {
      let t = campPortClamped167((elapsed - CAMP_PORT_TIE169) / (secs - CAMP_PORT_TIE169)), d = CAMP_PORT_SHORT169 * t * t * (2 - t);
      if (throttle = campPortEase160(t * 7), d < CAMP_PORT_LEAD169)
        z = d;
      else if (d < CAMP_PORT_LEAD169 + CAMP_PORT_ARC169) {
        let a = (d - CAMP_PORT_LEAD169) / CAMP_PORT_TURN169;
        x += CAMP_PORT_TURN169 * (1 - Math.cos(a)), z = CAMP_PORT_LEAD169 + CAMP_PORT_TURN169 * Math.sin(a), yaw = a, turn = Math.sin(a * 2);
      } else
        x += CAMP_PORT_TURN169 + d - CAMP_PORT_LEAD169 - CAMP_PORT_ARC169, z = CAMP_PORT_LEAD169 + CAMP_PORT_TURN169, yaw = Math.PI / 2;
    }
  else if (back) {
    let t = campPortClamped167(elapsed / (14 - CAMP_PORT_TIE169)), d = (CAMP_PORT_SHORT169 + CAMP_PORT_OFFARC169) * (1 - Math.pow(1 - t, 2.3));
    if (throttle = campPortEase160((1 - t) * 5), mode === "tying" && (rope = campPortEase160((elapsed - 14 + CAMP_PORT_TIE169) / CAMP_PORT_TIE169)), d < CAMP_PORT_OFFARC169) {
      let a = d / (CAMP_PORT_LEAD169 + CAMP_PORT_TURN169);
      x = CAMP_PORT_OFFSHORE169 + (CAMP_PORT_LEAD169 + CAMP_PORT_TURN169) * Math.sin(a), z = (CAMP_PORT_LEAD169 + CAMP_PORT_TURN169) * Math.cos(a), yaw = Math.PI / 2 + a;
    } else {
      let remaining = Math.max(0, CAMP_PORT_SHORT169 + CAMP_PORT_OFFARC169 - d);
      if (remaining < CAMP_PORT_LEAD169)
        z = -remaining;
      else if (remaining < CAMP_PORT_LEAD169 + CAMP_PORT_ARC169) {
        let a = (remaining - CAMP_PORT_LEAD169) / CAMP_PORT_TURN169;
        x += CAMP_PORT_TURN169 * (1 - Math.cos(a)), z = -CAMP_PORT_LEAD169 - CAMP_PORT_TURN169 * Math.sin(a), yaw = -a, turn = -Math.sin(a * 2);
      } else
        x += CAMP_PORT_TURN169 + remaining - CAMP_PORT_LEAD169 - CAMP_PORT_ARC169, z = -CAMP_PORT_LEAD169 - CAMP_PORT_TURN169, yaw = -Math.PI / 2;
    }
  }
  return out.x = x, out.z = z, out.yaw = yaw, out.turn = turn, out.throttle = throttle, out.rope = rope, out;
}
function campPortMoorPosts169() {
  let b = new CampTimberBatch();
  for (let [x, y, z] of CAMP_PORT_PIER_LINK169) {
    b.box(x, 0.163, z, 0.53, 0.103, 0.56, "#706f5d");
    for (let s of [-1, 1]) for (let t of [-1, 1]) b.box(x + s * 0.183, 0.224, z + t * 0.206, 0.069, 0.032, 0.069, "#9c9980");
    b.box(x, 0.331, z, 0.225, 0.317, 0.235, "#434e47"), b.box(x, 0.473, z, 0.4, 0.115, 0.227, "#515b4c"), b.box(x, 0.541, z, 0.365, 0.055, 0.234, "#798171");
    for (let i = 0; i < 3; i++) b.box(x - 0.37 - i * 0.12, 0.134, z, 0.045, 0.012, 0.37, i % 2 ? "#8b774f" : "#c2a36a", -0.08);
    b.box(x + 0.36, 0.03, z, 0.2, 0.36, 0.46, "#343f36"), b.box(x + 0.455, 0.02, z, 0.058, 0.32, 0.38, "#414c40");
  }
  return b.mesh("Mooring bollards and dock fenders");
}
function campPortRope169() {
  let geo = new ke(), pts = new Float32Array(252), faces = [];
  for (let i = 0; i < 13; i++) for (let j = 0; j < 6; j++) {
    let a = i * 6 + j, b = i * 6 + (j + 1) % 6, c = b + 6, d = a + 6;
    faces.push(a, c, b, a, d, c);
  }
  geo.setIndex(faces), geo.setAttribute("position", new ce(pts, 3));
  let mat = new _s({ color: "#bb9b65", side: oi }), m = new Ft(geo, mat);
  return m.name = "Mooring line · braided hemp", m.visible = !1, m.frustumCulled = !1, m.receiveShadow = !0, m.castShadow = !1, { m, slices: 13, sides: 6, x: 0 };
}
function campPortRopesPaint169(v, amount) {
  let ship = v.ship.root.position;
  for (let i = 0; i < v.lines169.length; i++) {
    let r = v.lines169[i], m = r.m;
    if (m.visible = amount > 0.012, !m.visible || r.x === amount) continue;
    r.x = amount;
    let [aX, aY, aZ] = CAMP_PORT_PIER_LINK169[i], [sx2, sy, sz] = CAMP_PORT_DECK_LINK169[i], bx2 = ship.x + sx2, by = ship.y + sy, bz = ship.z + sz, ax2 = campPortLerp167(bx2, aX, amount), ay = campPortLerp167(by, aY, amount), az = campPortLerp167(bz, aZ, amount), dx2 = bx2 - ax2, dz = bz - az, n = Math.max(0.01, Math.hypot(dx2, dz)), px2 = dz / n, pz = -dx2 / n, attr = m.geometry.attributes.position;
    for (let j = 0; j <= r.slices; j++) {
      let t = j / r.slices, sag = 0.25 * Math.sin(t * Math.PI) * amount + 0.42 * (1 - amount) * Math.sin(t * Math.PI), x = ax2 + dx2 * t, y = ay + (by - ay) * t - sag, z = az + dz * t;
      for (let k = 0; k < r.sides; k++) {
        let a = k * Math.PI * 2 / r.sides, cs2 = Math.cos(a) * 0.042;
        attr.setXYZ(j * r.sides + k, x + px2 * cs2, y + Math.sin(a) * 0.042, z + pz * cs2);
      }
    }
    attr.needsUpdate = !0, m.geometry.computeVertexNormals();
  }
}
function campPortShipPaint169(v, s, clock) {
  let pose = campPortRoute169(s?.ship, s?.order?.qty, v.portPose169), ship = v.ship.root, brew = pose.throttle;
  ship.position.set(pose.x, -0.075 + Math.sin(clock * 0.71) * 0.082 * brew, pose.z), ship.rotation.set(Math.sin(clock * 0.47) * 0.014 * brew, pose.yaw, (Math.sin(clock * 0.66) * 0.018 + pose.turn * 0.023) * brew), campPortRopesPaint169(v, pose.rope);
  let w = v.wake;
  w.visible = brew > 0.022 && pose.x < 176, w.position.copy(ship.position), w.position.y = -0.141, w.rotation.y = pose.yaw, w.scale.x = 0.72 + brew * 0.28, w.material.uniforms.strength169.value = 0.6 * brew, w.material.uniforms.clock169.value = clock;
}
function campPortWake169() {
  let g = new ke();
  g.setAttribute("position", new ce([-8, 0, -8.85, 8, 0, -8.85, 8, 0, -24, -8, 0, -24], 3)), g.setIndex([0, 1, 2, 0, 2, 3]), g.computeBoundingSphere();
  let m = new xn({
    transparent: !0,
    depthWrite: !1,
    side: oi,
    uniforms: { strength169: { value: 0 }, clock169: { value: 0 } },
    vertexShader: `varying vec2 seaFoam169;
 void main(){seaFoam169=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec2 seaFoam169;uniform float strength169,clock169;
 void main(){
   float x=seaFoam169.x,d=clamp((-seaFoam169.y-8.85)/15.15,0.,1.);
   float drift=.16*sin(d*11.+clock169*.66)+.11*sin(d*29.-clock169*.94);
   float flare=1.08+5.46*d+.77*d*d;
   float edge=abs(abs(x+drift)-flare);
   float foam=(1.-smoothstep(.05,.39+d*.46,edge));
   float cross=(1.-smoothstep(.08,.98+1.24*d,abs(x+.12*sin(clock169+d*30.))))*(1.-smoothstep(.33,.79,d));
   float rip=.50+.50*sin(d*56.-clock169*4.15+abs(x)*3.8+.62*sin(d*32.+x*5.));
   float bubbles=.58+.42*sin(x*9.1+d*76.-clock169*3.1)*sin(x*13.3-d*91.-clock169*3.7);
   float fade=smoothstep(.008,.102,d)*(1.-smoothstep(.59,1.,d));
   float opacity=strength169*fade*(foam*(.26+.69*rip)*bubbles+cross*(.14+.40*rip));
   if(opacity<.005)discard;
   gl_FragColor=vec4(.54,.74,.70,opacity);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`
  }), wake = new Ft(g, m);
  return wake.name = "Stern foam and spreading wake", wake.visible = !1, wake.castShadow = wake.receiveShadow = !1, wake;
}
function campRestoreRuntime(save, seed = (Date.now() & 65535) + 1) {
  meadowStartClock(save);
  let game = new QA(seed);
  return game.fromSave(bS(save)), game.workers.sync(), RiverLogic.init(game, save.river), SettlementLogic.init(game, save.settlement), HarborLogic.init(game, save.harbor), WharfLogic.init(game, save.wharf), RailLogic.init(game, save.rail), LodgeLogic.init(game, save.lodge), FactoryLogic.init(game, save.works), ForestLogic.init(game, save.forest), Meadow.init(game, save.pastures), Object.assign(game.world.hero, { x: save.hero_pos.x, z: save.hero_pos.z, rot: save.hero_pos.rot }), De(game.world.hero.x, game.world.hero.z, Oe.sign.x, Oe.sign.z) <= Oe.sign.r + 0.22 && (game.signVisit158 = "reenter"), estateRestore(game, save), estateSavedActor(game), game.workers.sync(), estateRestoreTeam(game, save.estate?.team), campRestoreFelling(game, save.progress), game;
}
function openRiverSave() {
  return iu(campRestoreRuntime);
}
function estateVisitLinks() {
  return "";
}
function settleRailReturn(game, seconds) {
  let state = RailLogic.visual(game);
  if (!state) return null;
  let bank = state.bank, trips = state.trips, works = FactoryLogic.visual(game), wholesale = works?.tradeIncome || 0;
  return RailLogic.offline(game, seconds), state.trips > trips && state.bank > bank ? { trips: state.trips - trips, coins: state.bank - bank, wholesale: (works?.tradeIncome || 0) - wholesale } : null;
}
function campVillageCue(presentation, stage, event) {
  let home = event === "home", source = home ? SettlementLogic.spots.home : estateFront.cordon, pos = campSoundPosition(presentation, source, 2, 18);
  if (pos.gain < 0.015 || (pos.gain > 0.8 && stage.hero.cheer(), !pt.ctx || !pt.sound || pt.ctx.state !== "running")) return;
  let name = home ? "camp_porch_bell" : "camp_gate_latch";
  if (!pt.buf.has(name)) {
    let length = home ? 1.43 : 0.86, data = pt.ctx.createBuffer(1, Math.ceil(22050 * length), 22050), out = data.getChannelData(0), noise = campNoise(home ? 13421 : 12745), tones = home ? [[642, 0.27, 3.7], [1302, 0.11, 5.1], [1727, 0.08, 6.2], [2401, 0.034, 8.7]] : [[147, 0.25, 19], [297, 0.17, 26], [792, 0.19, 13], [1295, 0.12, 16]];
    for (let [at, amp] of home ? [[0, 0.95], [0.28, 0.6]] : [[0, 0.5], [0.25, 1], [0.3, 0.46]]) {
      let low = 0, prior = 0, offset = Math.round(at * 22050);
      for (let i = 0; i < out.length - offset; i++) {
        let t = i / 22050, n = noise();
        low += 0.21 * (n - low);
        let s = (n - prior) * Math.exp(-t * 146) * 0.1;
        prior = n, home || (s += low * Math.exp(-t * 33) * 0.6);
        for (let [freq, gain, decay] of tones) s += gain * Math.sin(2 * Math.PI * freq * t) * Math.exp(-decay * t);
        out[offset + i] += amp * s * Math.min(1, t / 2e-3) * Math.min(1, (out.length - offset - i) / (22050 * 0.022));
      }
    }
    pt.buf.set(name, data);
  }
  pt.play(name, { vol: pos.gain * (home ? 0.68 : 0.79), pan: pos.pan });
}
function campHarborSound(presentation, event) {
  let info = HarborLogic.visual(presentation.game);
  if (!info || !pt.ctx || !pt.sound || pt.ctx.state !== "running") return;
  let at = event === "maple" ? presentation.game.world.hero : info.side === "valley" ? HarborLogic.spots.dock : HarborLogic.spots.landing, loc = campSoundPosition(presentation, at, 2, 17);
  if (loc.gain < 0.012) return;
  let key = "harbor_" + event;
  if (!pt.buf.has(key)) {
    let len = event === "land" ? 1.09 : event === "maple" ? 0.87 : 0.72, b = pt.ctx.createBuffer(1, Math.ceil(22050 * len), 22050), out = b.getChannelData(0), noise = campNoise(event === "maple" ? 821 : 1821), low = 0, mid = 0, step = 0;
    for (let i = 0; i < out.length; i++) {
      let t = i / 22050, n = noise();
      low += 0.056 * (n - low), mid += 0.37 * (n - mid);
      let splash = Math.min(1, t / 0.045) * Math.exp(-t * 4), v = 0;
      if (event === "land") {
        let j = Math.max(0, t - 0.17);
        v = 0.33 * (mid - low + 0.69 * low) * splash + 0.4 * Math.min(1, j / 6e-3) * Math.exp(-17 * j) * (Math.sin(j * 662) + 0.42 * Math.sin(j * 1288)), t > 0.27 && (v += 0.075 * Math.sin(2300 * (t - 0.27)) * Math.exp(-(t - 0.27) * 12));
      } else if (event === "depart")
        step += 2 * Math.PI * (97 + 47 * t / len) / 22050, v = (mid - low) * 0.23 * splash + 0.12 * Math.sin(step) * (0.5 + 0.5 * Math.sin(3 * step)) ** 3 * Math.sin(Math.PI * t / len) ** 2 + 0.23 * low * Math.sin(Math.PI * t / len);
      else {
        let j = Math.max(0, t - 0.29);
        v = (mid - low) * 0.27 * Math.exp(-t * 9) + 0.21 * Math.sin(1370 * t) * Math.exp(-t * 34) + Math.min(1, j / 0.014) * Math.exp(-j * 8) * (0.33 * Math.sin(j * 586) + 0.2 * low);
      }
      out[i] = v * Math.min(1, t / 3e-3) * Math.min(1, (len - t) / 0.027);
    }
    pt.buf.set(key, b);
  }
  pt.play(key, { vol: loc.gain * (event === "maple" ? 0.74 : 0.79), pan: loc.pan });
}
function playEstateEvent(event, stage, presentation, hero) {
  switch (event) {
    case "railBridge":
    case "railDepot":
    case "railDouble":
      stage.hero.cheer(), presentation.vfx.confetti(hero.x, hero.z, 1.2), event === "railBridge" ? pt.play("hologram_complete") : soundTimberWhistle();
      break;
    case "railCut":
    case "walnutCut":
      pt.play("tree_fall", { vol: 0.5 }), presentation.vfx.chips(hero.x, 0.78, hero.z);
      break;
    case "home":
    case "cordon":
      campVillageCue(presentation, stage, event);
      break;
    case "phase":
    case "road":
    case "pier":
    case "vessel":
    case "wharfBuilt":
    case "lodgeOpen":
    case "worksOpen":
    case "worksWing":
    case "worksGallery":
    case "worksSample":
    case "nurseryOpen":
    case "lookoutBuild":
    case "rangerOn":
      pt.play("hologram_complete"), presentation.vfx.confetti(hero.x, hero.z, 1.2), stage.hero.cheer();
      break;
    case "delivered":
    case "chair":
    case "trade":
    case "wharfTrade":
    case "railCash":
    case "lodgeCash":
    case "worksSale":
      pt.play("till"), stage.hero.cheer();
      break;
    case "depart":
    case "land":
    case "maple":
      campHarborSound(presentation, event);
      break;
    case "table":
    case "packed":
    case "walnutLoad":
      pt.play("pickup_log");
      break;
  }
}
function soundTimberWhistle() {
  let ctx = pt.ctx;
  if (!pt.sound || !pt.bus || ctx?.state !== "running") return;
  let now = ctx.currentTime;
  for (let [pitch, volume] of [[554.4, 0.095], [659.3, 0.065]]) {
    let tone = ctx.createOscillator(), level = ctx.createGain();
    tone.type = "sine", tone.frequency.setValueAtTime(pitch * 0.91, now), tone.frequency.exponentialRampToValueAtTime(pitch, now + 0.1), tone.frequency.exponentialRampToValueAtTime(pitch * 0.97, now + 0.73), level.gain.setValueAtTime(1e-4, now), level.gain.exponentialRampToValueAtTime(volume, now + 0.11), level.gain.setValueAtTime(volume * 0.82, now + 0.46), level.gain.exponentialRampToValueAtTime(1e-4, now + 0.76), tone.connect(level).connect(pt.bus), tone.onended = () => {
      tone.disconnect(), level.disconnect();
    }, tone.start(now), tone.stop(now + 0.77);
  }
}
function settleCampAbsence(g, seconds) {
  if (!(seconds > 0)) return { earned: 0, rail: null, notes: [] };
  let counters = () => ({ guestShop51: g.outings39?.retail51?.orders || 0, stocked50: g.forestLine38?.plank50?.delivered || 0, kits50: g.joinery41?.made || 0, orders50: g.benchOrders41?.orders || 0, freightSaw: g.timberDepot38?.receiving49?.saw || 0, freightStored: g.timberDepot38?.receiving49?.stored || 0, nursery: g.forestLine38?.concession40?.nursery48?.logCount || 0, trees: g.outings39?.avenue48?.planted || 0, shop: g.yard38?.shop47?.orders || 0, income: g.stats.earned, boards: (g.township38?.mill?.produced || 0) + (g.raft43?.produced || 0), guests: (g.inn44?.guests || 0) + (g.yard38?.guests || 0), served: (g.inn44?.fed || 0) + (g.yard38?.guests || 0) }), before46 = counters();
  g.awayGoods46 = { baseBoards: 0, meals: 0, retail51: campRetailShift51() };
  let births = (g.estateBirthsOnLoad || 0) + (Meadow.advance(g) || 0);
  g.estateBirthsOnLoad = 0;
  let yard = g.estateTimberOnLoad || estateTimberMilestones(g.timber);
  delete g.estateTimberOnLoad;
  let transfer = { built: estateTransferFinish(g), delivered: estateTransferAdvance(g, seconds) };
  estateTimberSettle(g);
  let stocked = estateOfflineHerd(g, seconds), before = ForestLogic.visual(g)?.trail, prior = before?.stage === 2 ? 1 + before.expansions : 0, booked = before?.total || 0, prepaid54 = campShiftAway41(g, seconds), mill55 = campMillOrderAway55(g, seconds), provision = campSortAway52(g, seconds, campFoodAway53(g, seconds), mill55);
  g.offline(seconds, prepaid54, mill55);
  let kiln = estateKilnOffline(g, seconds);
  RiverLogic.offline(g, seconds), SettlementLogic.offline(g, seconds), HarborLogic.offline(g, seconds), WharfLogic.offline(g, seconds);
  let priorWorks = FactoryLogic.visual(g), priorIncome = priorWorks?.tradeIncome || 0, priorSample = priorWorks?.sampleBuffet, localOrder = priorWorks?.veneerOrder?.market === "local" && priorWorks.veneerOrder.booked, rail = settleRailReturn(g, seconds);
  LodgeLogic.offline(g, seconds), FactoryLogic.offline(g), ForestLogic.offline(g);
  let notes = seconds >= 60 ? estateAwayNotes(g, births, stocked, prior, booked, yard, kiln, transfer) : [], factory = FactoryLogic.visual(g), income = (factory?.tradeIncome || 0) - priorIncome;
  income > 0 && notes.unshift(estateWords("Перевод за экспорт мебели · +", "Furniture export payment · +") + income + estateWords(" монет", " coins")), localOrder && !factory?.veneerOrder && factory?.veneerLast?.market === "local" && notes.unshift(estateWords("Заказ трактира оплачен · +", "Inn order paid · +") + factory.veneerLast.paid + estateWords(" монет", " coins")), !priorSample && factory?.sampleBuffet && notes.push(estateWords("Первый кедровый буфет выставлен у мастерской.", "Your first cedar buffet is on display at the works."));
  let cashClock45 = { elapsed: 0, paid: 0 }, towns = campTownAway38(g, seconds, cashClock45, provision);
  towns && notes.push(towns);
  let northCappedSeconds = g.isBuilt("gate_oak") && cashClock45.elapsed < seconds ? cashClock45.elapsed : 0, earned = campRetailFinish51(g, seconds, g.awayGoods46.retail51, cashClock45), banked = cashClock45.paid + campCashTransfer45(g, Math.max(0, seconds - cashClock45.elapsed), !0);
  earned && g.table && notes.push(estateWords("Монеты на прилавке · ", "Coins on the counter · ") + g.table), banked && notes.push(estateWords("Кассир перевёл со стола · +", "Cashier transferred from the till · +") + banked);
  let after46 = counters(), report = { seconds, northCappedSeconds, guestShop51: Math.max(0, after46.guestShop51 - before46.guestShop51), stocked50: Math.max(0, after46.stocked50 - before46.stocked50), kits50: Math.max(0, after46.kits50 - before46.kits50), orders50: Math.max(0, after46.orders50 - before46.orders50), freightSaw: Math.max(0, after46.freightSaw - before46.freightSaw), freightStored: Math.max(0, after46.freightStored - before46.freightStored), nurseryLogs: Math.max(0, after46.nursery - before46.nursery), avenueTrees: Math.max(0, after46.trees - before46.trees), shopSales: Math.max(0, after46.shop - before46.shop), income: Math.max(0, after46.income - before46.income), boards: Math.max(0, after46.boards - before46.boards) + g.awayGoods46.baseBoards, guests: Math.max(0, after46.guests - before46.guests), meals: Math.max(0, after46.served - before46.served), pantry: g.awayGoods46.meals };
  return delete g.awayGoods46, { earned, rail, notes, report };
}
var meadowPause = null, meadowOffset = 0;
function meadowNow() {
  return (meadowPause ?? Date.now()) - meadowOffset;
}
function meadowElapsedOffset() {
  return Math.round(meadowOffset + (meadowPause === null ? 0 : Math.max(0, Date.now() - meadowPause)));
}
function meadowStartClock(save) {
  meadowPause = null, meadowOffset = Number.isSafeInteger(save.fieldPauseMs) && save.fieldPauseMs >= 0 ? Math.min(Date.now(), save.fieldPauseMs) : 0;
}
function meadowPauseClock() {
  meadowPause === null && (meadowPause = Date.now());
}
function meadowResumeClock() {
  meadowOffset = meadowElapsedOffset(), meadowPause = null;
}
var Meadow = {
  field: { x: -9, z: 22, nx: 10, nz: 8, cell: 2 },
  breeds: {
    sheep: { gate: "sawmill", title: ["Муфлоны", "Mouflons"], goods: ["Шерсть", "Wool"], item: "wool", base: 90, land: 12, space: 2, min: 4, growth: 480, maturity: 2700, storage: 24, color: "#dfc893" },
    pig: { gate: "lodge", title: ["Кабаны", "Boars"], goods: ["Мясо", "Meat"], item: "meat", base: 160, land: 18, space: 3, min: 4, growth: 720, maturity: 5400, storage: 18, color: "#ac8b6d" },
    deer: { gate: "gate_oak", title: ["Олени", "Deer"], goods: ["Шкуры", "Hides"], item: "hide", base: 370, land: 26, space: 4, min: 6, growth: 1200, maturity: 14400, storage: 12, color: "#ac825b" }
  },
  enabled(g) {
    return g.isBuilt("sawmill");
  },
  valid(r) {
    return !!r && Object.hasOwn(estateFields, estateFieldId(r)) && [r.x, r.z, r.w, r.h].every(Number.isInteger) && r.x >= 0 && r.z >= 0 && r.w >= 2 && r.h >= 2 && r.x + r.w <= this.field.nx && r.z + r.h <= this.field.nz;
  },
  overlap(a, b) {
    return estateFieldId(a) === estateFieldId(b) && a.x < b.x + b.w && b.x < a.x + a.w && a.z < b.z + b.h && b.z < a.z + a.h;
  },
  cost(r, k) {
    let b = this.breeds[k];
    return b.base + b.land * r.w * r.h + 6 * (r.w + r.h);
  },
  capacity(r, k) {
    let b = this.breeds[k];
    return Math.max(0, 2 + Math.floor((r.w * r.h - b.min) / b.space));
  },
  founders(r, k = r.kind) {
    return Math.max(1, Math.ceil(this.capacity(r, k) * 0.4));
  },
  arrival(p, heads) {
    let n = heads - this.founders(p);
    if (n <= 0) return 0;
    let b = this.breeds[p.kind], later = n - 1, room = this.capacity(p, p.kind) - this.founders(p);
    return b.growth + b.maturity * (later + 0.5 * later * n / Math.max(1, room));
  },
  carryGrowth(p, heads, fraction, extra) {
    let cap = this.capacity(p, p.kind), count = Math.min(cap, Math.max(this.founders(p), heads + extra));
    p.age = this.arrival(p, count), count < cap && (p.age += Math.max(0, Math.min(1, fraction)) * (this.arrival(p, count + 1) - p.age));
  },
  extend(p, r) {
    let count = this.herd(p), base = this.founders(p), next = this.arrival(p, count + 1), start = this.arrival(p, count), fraction = count < this.capacity(p, p.kind) ? (p.age - start) / Math.max(1, next - start) : 0;
    Object.assign(p, { x: r.x, z: r.z, w: r.w, h: r.h }), p.grazingSpots = null, this.carryGrowth(p, count, fraction, this.founders(p) - base);
  },
  storage(p) {
    return this.capacity(p, p.kind) * this.breeds[p.kind].storage;
  },
  bounds(r) {
    let f = estateField(r), k = f.cell, margin = 0.66;
    return { x0: f.x + r.x * k + margin, z0: f.z + r.z * k + margin, x1: f.x + (r.x + r.w) * k - margin, z1: f.z + (r.z + r.h) * k - margin };
  },
  outline(r) {
    let { x0: x02, x1: x12, z0: z02, z1: z12 } = this.bounds(r), cx2 = (x02 + x12) * 0.5, door = 0.79;
    return [[x02, z02, cx2 - door, z02], [cx2 + door, z02, x12, z02], [x12, z02, x12, z12], [x12, z12, x02, z12], [x02, z12, x02, z02]];
  },
  openGround(g) {
    estateFieldGround(g);
  },
  state(g) {
    return g.pastures ?? { pens: [] };
  },
  init(g, raw) {
    let real = meadowNow(), saved = Number.isFinite(raw?.clock) && raw.clock > 0 ? Math.min(real, raw.clock) : real, pens = [], number = (v, hi2) => Number.isFinite(v) ? Math.max(0, Math.min(v, hi2)) : 0;
    for (let r of (Array.isArray(raw?.pens) ? raw.pens : []).slice(0, 60)) {
      if (!this.valid(r) || !Object.hasOwn(this.breeds, r.kind) || r.w * r.h < this.breeds[r.kind].min || pens.some((p3) => this.overlap(p3, r))) continue;
      let b = this.breeds[r.kind], cap = this.capacity(r, r.kind), p = {
        field: estateFieldId(r),
        x: r.x,
        z: r.z,
        w: r.w,
        h: r.h,
        kind: r.kind,
        age: number(r.age, this.arrival(r, cap)),
        until: Array.from({ length: cap }, (_, i) => number(r.until?.[i], real + estateBreeding[r.kind].again * 1e3)),
        work: 0,
        stock: Math.floor(number(r.stock, this.storage(r)))
      };
      if (raw.herdRule !== 2) {
        let oldArrival = (n) => n <= 1 ? 0 : b.growth + b.maturity * (n - 2) * (n - 1) / 2, age = number(r.age, oldArrival(cap)), heads = 1;
        for (; heads < cap && age >= oldArrival(heads + 1); ) heads++;
        let fraction = (age - oldArrival(heads)) / Math.max(1, oldArrival(heads + 1) - oldArrival(heads));
        this.carryGrowth(p, heads, fraction, this.founders(p) - 1);
      }
      pens.push(p);
    }
    g.pastures = { pens, clock: saved, layout: 0 }, g.world.meadowHerd = g.pastures, estateReadPenProject(raw?.project, g), this.openGround(g), this.fittings(g), g.estateBirthsOnLoad = this.advance(g, real) || 0;
  },
  herd(p, age = p.age) {
    let low = this.founders(p), high = this.capacity(p, p.kind);
    for (; low < high; ) {
      let mid = Math.ceil((low + high) / 2);
      age >= this.arrival(p, mid) ? low = mid : high = mid - 1;
    }
    return low;
  },
  gain(p, seconds) {
    let cap = this.capacity(p, p.kind);
    p.age = Math.min(p.age + Math.max(0, seconds), this.arrival(p, cap));
  },
  advance(g, at = meadowNow()) {
    let s = g.pastures;
    if (!s) return;
    if (at < s.clock) {
      s.clock = at;
      return;
    }
    let sec = (at - s.clock) / 1e3;
    if (!sec) return;
    let additions = 0;
    for (let p of s.pens) {
      if (sec < 20) {
        this.gain(p, sec);
        continue;
      }
      p.estateAwayAge = p.age + Math.max(0, sec - 8 * 3600);
      let before = this.herd(p);
      this.gain(p, sec), additions += this.herd(p) - before;
    }
    return s.clock = at, additions;
  },
  nextArrival(p) {
    let count = this.herd(p);
    return count === this.capacity(p, p.kind) ? 0 : Math.max(1, Math.ceil(this.arrival(p, count + 1) - p.age));
  },
  harvestWait(p, now = meadowNow()) {
    let first = 1 / 0, size = this.herd(p);
    for (let i = 0; i < size; i++) {
      let due = p.until[i] || 0;
      if (due <= now) return 0;
      first = Math.min(first, due);
    }
    return Number.isFinite(first) ? Math.ceil((first - now) / 1e3) : 0;
  },
  fittings(g) {
    let world = g.world;
    world.obstacles = world.obstacles.filter((o) => !o.meadowTrough);
    for (let p of g.pastures.pens) {
      let b = this.bounds(p);
      world.addObstacle({ x: b.x1 - 0.34, z: b.z1 - 0.64, r: 0.28, meadowTrough: !0 });
    }
    world.contactCache = null, world.meadowRails && (world.meadowRails.k = -1), g.workers.estateNavKey = null, g.estatePoseAt = -1 / 0;
  },
  export(g) {
    return g.pastures ? (this.advance(g), { herdRule: 2, clock: Math.round(g.pastures.clock), project: g.pastures.project ? { ...g.pastures.project } : null, pens: g.pastures.pens.map((p) => ({ field: estateFieldId(p), x: p.x, z: p.z, w: p.w, h: p.h, kind: p.kind, age: p.age, work: 0, stock: p.stock, until: [...p.until || []] })) }) : null;
  },
  check(g, r, kind, extend = -1) {
    let b = this.breeds[kind];
    if (!b || !this.enabled(g) || !g.isBuilt(b.gate) || r && !estateFieldEnabled(g, estateFieldId(r))) return "locked";
    if (!this.valid(r) || r.w * r.h < b.min) return "size";
    let pens = this.state(g).pens, old = pens[extend];
    return extend !== -1 && (!Number.isInteger(extend) || !old || old.kind !== kind || estateFieldId(r) !== estateFieldId(old) || r.x > old.x || r.z > old.z || r.x + r.w < old.x + old.w || r.z + r.h < old.z + old.h || r.w * r.h <= old.w * old.h) ? "extend" : pens.some((p) => p !== old && this.overlap(p, r)) ? "overlap" : g.pastures?.project ? "project" : "";
  },
  build(g, r, kind, extend = -1) {
    return estatePlanPen(g, r, kind, extend);
  },
  collect(g, p, limit = 1 / 0) {
    if (!g.pastures?.pens.includes(p)) return 0;
    this.advance(g);
    let n = Math.max(0, Math.min(p.stock, g.cap - g.bag.length, limit));
    if (n) {
      let item = this.breeds[p.kind].item;
      for (let i = 0; i < n; i++) g.bag.push(item);
      p.stock -= n, g.itemSeen[item] ??= g.time;
    }
    return n;
  }
};
function meadowWaitText(seconds) {
  let ru2 = qa() === "ru", m = Math.ceil(seconds / 60);
  return seconds < 60 ? Math.ceil(seconds) + (ru2 ? " с" : " s") : m < 60 ? m + (ru2 ? " мин" : " min") : Math.floor(m / 60) + (ru2 ? " ч" : " h") + (m % 60 ? " " + m % 60 + (ru2 ? " мин" : " min") : "");
}
function meadowEdges(areas) {
  let result = [];
  for (let vertical of [!1, !0]) {
    let lo2 = vertical ? "x0" : "z0", hi2 = vertical ? "x1" : "z1", a = vertical ? "z0" : "x0", b = vertical ? "z1" : "x1", lines = [...new Set(areas.flatMap((r) => [r[lo2], r[hi2]]))];
    for (let line of lines) {
      let near = areas.filter((r) => r[lo2] <= line && r[hi2] >= line), stops = [...new Set(near.flatMap((r) => [r[a], r[b]]))].sort((m, n) => m - n), run = null;
      for (let i = 1; i < stops.length; i++) {
        let mid = (stops[i - 1] + stops[i]) * 0.5, minus = near.some((r) => r[lo2] < line && r[a] < mid && r[b] > mid), plus = near.some((r) => r[hi2] > line && r[a] < mid && r[b] > mid), side = Number(plus) - Number(minus);
        if (run && run.side === side) {
          run.to = stops[i];
          continue;
        }
        run && result.push(run), run = side ? { vertical, line, from: stops[i - 1], to: stops[i], side } : null;
      }
      run && result.push(run);
    }
  }
  return result;
}
function meadowFenceCache(world) {
  let cache = world.meadowRails, pens = world.meadowHerd?.pens || [], flags = world.railWalkFlags179 || 0;
  if (cache && cache.areas === world.areas && cache.n === world.areas.length && cache.k === pens.length && cache.flags179 === flags) return cache;
  let borders = cache?.areas === world.areas && cache.n === world.areas.length ? cache.borders : meadowEdges(world.areas), bins = /* @__PURE__ */ new Map(), step = 8;
  function insert(w) {
    let x = w.vertical ? w.line : w.from, z = w.vertical ? w.from : w.line, X = w.vertical ? w.line : w.to, Z = w.vertical ? w.to : w.line;
    for (let i = Math.floor((x - 0.55) / step); i <= Math.floor((X + 0.55) / step); i++)
      for (let j = Math.floor((z - 0.55) / step); j <= Math.floor((Z + 0.55) / step); j++) {
        let key = i + ":" + j;
        bins.has(key) || bins.set(key, []), bins.get(key).push(w);
      }
  }
  let footBorders = borders.flatMap((p) => campRailWorldFences179(p, flags).flatMap((q) => campMineFence185(world, q, [[q.from, q.to]]).map(([from, to2]) => ({ ...q, from, to: to2 }))));
  footBorders.forEach(insert);
  for (let p of pens) for (let [x, z, X, Z] of Meadow.outline(p)) {
    let v = x === X;
    insert({ vertical: v, line: v ? x : z, from: Math.min(v ? z : x, v ? Z : X), to: Math.max(v ? z : x, v ? Z : X), side: 0 });
  }
  return world.meadowRails = { areas: world.areas, n: world.areas.length, k: pens.length, borders, bins, footBorders, flags179: flags };
}
function meadowFenceContact(world) {
  let h = world.hero, c = meadowFenceCache(world), parts = c.bins.get(Math.floor(h.x / 8) + ":" + Math.floor(h.z / 8));
  if (!parts) return;
  let radius = nt.hero.radius + 0.055;
  for (let p of parts) {
    let t = p.vertical ? h.z : h.x, v = p.vertical ? h.x : h.z;
    if (t < p.from - radius || t > p.to + radius || Math.abs(v - p.line) >= radius) continue;
    let u = t - Math.max(p.from, Math.min(p.to, t)), d = v - p.line, len = Math.hypot(d, u);
    if (len >= radius) continue;
    let normal = len > 1e-5 ? d / len : p.side || 1, along = len > 1e-5 ? u / len : 0;
    p.side && normal * p.side < 0 && Math.abs(u) < 1e-6 && (normal = p.side);
    let nx2 = p.vertical ? normal : along, nz = p.vertical ? along : normal, delta = radius - len;
    h.x += nx2 * delta, h.z += nz * delta;
    let vn2 = h.vx * nx2 + h.vz * nz;
    vn2 < 0 && (h.vx -= vn2 * nx2, h.vz -= vn2 * nz);
  }
}
var meadowWoodPalette = /* @__PURE__ */ new Map(), campFenceWood209;
function campFenceMaterial209() {
  if (campFenceWood209) return campFenceWood209;
  let w = 256, h = 128, canvas = document.createElement("canvas");
  canvas.width = w, canvas.height = h;
  let c = canvas.getContext("2d"), r = campBirchRand204(209358);
  c.fillStyle = "#c3c3c3", c.fillRect(0, 0, w, h);
  let knots = [[46, 22, 12, 4.4], [119, 43, 19, 4.9], [210, 71, 18, 4.4], [162, 85, 12, 3.2], [77, 72, 8, 2.6], [233, 21, 8, 2.9]];
  c.save(), c.beginPath(), c.rect(0, 0, w, 94), c.clip();
  for (let j = 0; j < 181; j++) {
    let y = r() * 94, tone = 125 + Math.round(r() * 104), k = r() * 9.283, ph2 = r() * 6.28, bend = (r() - 0.5) * 3;
    c.beginPath(), c.lineWidth = 0.2 + r() * 0.58, c.strokeStyle = "rgba(" + tone + "," + tone + "," + tone + "," + (0.3 + r() * 0.44) + ")";
    for (let x = 0; x <= w; x += 3) {
      let yy = y + 0.75 * Math.sin(x * 0.071 + k) + bend * Math.sin(x * 0.029 + ph2);
      for (let [a, b, rx2, ry] of knots) {
        let u = (x - a) / rx2, v = (y - b) / ry;
        yy += (v < 0 ? -1 : 1) * ry * 0.83 * Math.exp(-u * u * 0.75 - v * v * 0.25);
      }
      x === 0 ? c.moveTo(x, yy) : c.lineTo(x, yy);
    }
    c.stroke();
  }
  for (let [x, y, rx2, ry] of knots) {
    for (let j = 5; j >= 1; j--) {
      let t = j / 5;
      c.save(), c.translate(x, y), c.rotate((r() - 0.5) * 0.09), c.beginPath(), c.ellipse(0, 0, rx2 * t, Math.max(0.4, ry * t), 0, 0, Math.PI * 2), c.strokeStyle = j % 2 ? "rgba(78,78,78,.48)" : "rgba(230,230,230,.44)", c.lineWidth = 0.55 + t * 0.56, c.stroke(), c.restore();
    }
    c.fillStyle = "#626262", c.beginPath(), c.ellipse(x, y, rx2 * 0.23, 0.93, -0.04, 0, Math.PI * 2), c.fill();
  }
  for (let i = 0; i < 238; i++) {
    let x = r() * w, y = r() * 94, L = 3 + r() ** 2 * 27;
    c.lineWidth = 0.22 + r() * 0.49, c.strokeStyle = i % 3 ? "rgba(105,105,105,.24)" : "rgba(238,238,238,.26)", c.beginPath(), c.moveTo(x, y), c.quadraticCurveTo(x + 0.39 * L, y + 0.4 - r() * 0.8, x + L, y + (r() - 0.5) * 1.3), c.stroke();
  }
  c.restore();
  for (let j = 0; j < 4; j++) {
    let x = 32 + 64 * j, y = 111, dx2 = (r() - 0.5) * 4, dz = (r() - 0.5) * 3;
    c.save(), c.beginPath(), c.rect(x - 24, 96, 48, 31), c.clip(), c.fillStyle = ["#cacaca", "#c0c0c0", "#cccccc", "#bebebe"][j], c.fillRect(x - 24, 96, 48, 31);
    for (let k = 1; k < 12; k++) {
      let rx2 = 1.8 + k * 2.6, rz = 1.35 + k * 1.65;
      c.beginPath();
      for (let v = 0; v <= 36; v++) {
        let a = v * Math.PI / 18, warp = 1 + 0.061 * Math.sin(a * 3 + j + k * 0.4) + 0.032 * Math.cos(a * 5 - j), X = x + dx2 + rx2 * warp * Math.cos(a), Y = y + dz + rz * warp * Math.sin(a);
        v === 0 ? c.moveTo(X, Y) : c.lineTo(X, Y);
      }
      c.closePath(), c.lineWidth = 0.54 + k * 0.034, c.strokeStyle = k % 3 === 0 ? "rgba(101,101,101,.58)" : "rgba(142,142,142,.48)", c.stroke();
    }
    let angle = r() * 6.28, ux2 = Math.cos(angle), uy = Math.sin(angle);
    c.beginPath(), c.moveTo(x + dx2 + ux2 * 5, y + dz + uy * 5), c.lineTo(x + dx2 + ux2 * 11 - uy * 1.1, y + dz + uy * 11 + ux2 * 1.1), c.lineTo(x + dx2 + ux2 * 24, y + dz + uy * 21), c.strokeStyle = "#777777", c.lineWidth = 0.88, c.stroke(), c.restore();
  }
  let atlas = new _o(canvas);
  atlas.name = "Fence timber · grain and end-cut", atlas.colorSpace = Qe, atlas.anisotropy = 3;
  let mat = campFenceWood209 = new _s({ vertexColors: !0, map: atlas });
  return mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying float campFenceY209;`).replace("#include <begin_vertex>", `#include <begin_vertex>
campFenceY209=position.y;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float campFenceY209;`).replace("#include <map_fragment>", `
#ifdef USE_MAP
  float grain209=texture2D(map,vMapUv).r;
  float fine209=1.-smoothstep(.021,.13,length(fwidth(vMapUv)));
  float tone209=mix(1.,.56+grain209*.88,.48+.52*fine209);
  float damp209=(1.-smoothstep(.04,.28,campFenceY209))*(.75+.25*grain209);
  vec3 wet209=mix(vec3(1.),vec3(.66,.64,.48),damp209*.72);
  float timber209=step(.009,vMapUv.x);
  diffuseColor.rgb*=mix(vec3(1.),tone209*wet209,timber209);
  float end209=1.-step(.245,vMapUv.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.20,1.15,1.06),end209*.86*timber209);
#endif`);
  }, mat.customProgramCacheKey = () => "native-fence-timber-209", mat;
}
var MeadowTimber = class _MeadowTimber {
  constructor(wood = !1) {
    this.positions = [], this.colors = [], this.indices = [], this.wood = wood, this.uvs = [];
  }
  face(points, hex, brightness = 1, mapping = null) {
    meadowWoodPalette.has(hex) || meadowWoodPalette.set(hex, new lt(hex));
    let c = meadowWoodPalette.get(hex), first = this.positions.length / 3;
    for (let p of points)
      this.positions.push(p.x, p.y, p.z), this.colors.push(c.r * brightness, c.g * brightness, c.b * brightness);
    if (this.wood) for (let j = 0; j < points.length; j++) this.uvs.push(...mapping?.[j] ?? [1e-3, 1e-3]);
    for (let j = 1; j < points.length - 1; j++) this.indices.push(first, first + j, first + j + 1);
  }
  pole(from, to2, base, tip, color, n = 6, twist = 0.21) {
    let a = new T(...from), b = new T(...to2), dir = b.clone().sub(a).normalize(), u = new T(0, Math.abs(dir.y) > 0.9 ? 0 : 1, Math.abs(dir.y) > 0.9 ? 1 : 0).cross(dir).normalize(), v = dir.clone().cross(u), ring = (o, r) => Array.from({ length: n }, (_, i) => o.clone().addScaledVector(u, r * Math.cos(Math.PI * 2 * i / n + twist)).addScaledVector(v, r * Math.sin(Math.PI * 2 * i / n + twist))), A = ring(a, base), B3 = ring(b, tip), u02 = 0, u12 = 1, cap = 0, flip = 1, grain = this.wood && color !== "#635f54" && color !== "#6c6756" && color !== "#544834";
    if (grain) {
      let w = campBirchRand204(Math.round(a.x * 5133 + a.z * 8461 + a.y * 9899 + b.x * 455 + b.z * 323)), span = Math.min(0.91, 0.32 + a.distanceTo(b) * 0.27 + w() * 0.13);
      u02 = 0.035 + w() * (0.93 - span), u12 = u02 + span, cap = Math.floor(w() * 4), flip = w() < 0.5 ? -1 : 1, flip < 0 && ([u02, u12] = [u12, u02]);
    }
    for (let i = 0; i < n; i++) {
      let j = (i + 1) % n, v02 = 0.285 + 0.67 * i / n, v12 = 0.285 + 0.67 * (i + 1) / n;
      this.face(
        [A[i], A[j], B3[j], B3[i]],
        color,
        0.92 + 0.036 * (i % 4),
        grain ? [[u02, v02], [u02, v12], [u12, v12], [u12, v02]] : null
      );
    }
    let faceUV = (flipRing = !1) => grain ? Array.from({ length: n }, (_, i) => {
      let a3 = (flipRing ? n - 1 - i : i) * Math.PI * 2 / n + twist;
      return [(32 + 64 * cap + 13.5 * Math.cos(a3) * flip) / 256, (17 + 11.5 * Math.sin(a3)) / 128];
    }) : null;
    this.face(B3, color, 1.06, faceUV()), this.face(A.reverse(), color, 0.83, faceUV(!0));
  }
  post(x, z, h, key, pen) {
    let r = pen ? 0.102 : 0.113, tint = key % 3 === 0 ? "#977854" : "#866747", ground = CAMP_START_FLOOR_238.offsetAt(x, z) + campWoodlandY202(x, z), foot = this.wood ? Math.min(0.02, ground - 0.075) : 0.02;
    this.pole([x, foot, z], [x, h - 0.095, z], r * 1.12, r, tint, 7), this.wood && (this.feet210 ??= []).push({ x, z, ground, foot }), this.pole([x, h - 0.095, z], [x + 0.013, h, z - 0.013], r, 0.055, "#b29871", 7);
  }
  join210(x, z, dx2, dz, height, pen) {
    if (!this.wood) return;
    this.joinKeys210 ??= /* @__PURE__ */ new Set(), this.joints210 ??= [];
    let norm = Math.max(1e-5, Math.hypot(dx2, dz)), u = -dz / norm, v = dx2 / norm;
    (u < -1e-5 || Math.abs(u) < 1e-5 && v < 0) && (u = -u, v = -v);
    let key = [Math.round(x * 100), Math.round(z * 100), Math.round(u * 10), Math.round(v * 10), height > 0.55 ? 1 : 0].join(":");
    if (this.joinKeys210.has(key)) return;
    this.joinKeys210.add(key);
    let rng = campBirchRand204(21017 + Math.round(x * 786 + z * 6251 + height * 3411)), y = height + (rng() - 0.5) * 0.025, cap = (pen ? 0.014 : 0.017) + rng() * 5e-3, outer = pen ? 0.111 : 0.123, off = this.positions.length / 3;
    for (let side of [-1, 1]) {
      let head = (depth, scale) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => new T(x + side * (u * depth + v * i * cap * scale), y + j * cap * scale, z + side * (v * depth - u * i * cap * scale))), buried = head(outer - 0.032, 1), tip = head(outer, 0.74);
      for (let i = 0; i < 4; i++) {
        let j = (i + 1) % 4;
        this.face([buried[i], buried[j], tip[j], tip[i]], "#50483e", 0.83 + i * 0.075);
      }
      this.face(tip, "#786d5b", 0.99);
    }
    this.joints210.push({ x, z, y, count: this.positions.length / 3 - off });
  }
  rails(x, z, X, Z, index, pen = !1) {
    let dy = (Math.sin(x * 0.51 + z * 0.27) + Math.cos(X * 0.36 - Z * 0.41)) * 0.024, H = pen ? 0.84 : 0.89;
    for (let [y, r, col] of [[0.36, 0.062, "#aa8b61"], [H - 0.13, 0.078, pen ? "#c0a175" : "#b79a71"]])
      this.pole([x, y + dy, z], [X, y - dy, Z], r, r * 0.92, col, 5, 0.38), this.join210(x, z, X - x, Z - z, y + dy, pen), this.join210(X, Z, X - x, Z - z, y - dy, pen);
    index % 4 === 1 && !pen && this.pole([x, 0.34, z], [X, H - 0.14, Z], 0.042, 0.045, "#907550", 5);
  }
  mesh() {
    let g = new ke();
    g.setAttribute("position", new ce(this.positions, 3)), g.setAttribute("color", new ce(this.colors, 3)), g.setIndex(this.indices), g.computeVertexNormals(), g.computeBoundingSphere(), this.wood && g.setAttribute("uv", new ce(this.uvs, 2));
    let m = new Ft(g, this.wood ? campFenceMaterial209() : _MeadowTimber.material ??= new _s({ vertexColors: !0 }));
    return m.receiveShadow = m.castShadow = !0, this.wood && (m.userData.fenceFeet210 = this.feet210 ?? [], m.userData.fenceJoints210 = this.joints210 ?? []), m;
  }
};
function meadowVisibleRuns(p, westGate, dock) {
  let cuts = [];
  !p.vertical && p.line === -15 && (cuts = [[-1.78, 1.78]]), westGate && p.vertical && p.line === -15 && (cuts = [[-1.78, 1.78]]), dock && !p.vertical && (p.line === -49 || p.line === -40.2) && (cuts = [[-33.38, -30.62]]);
  let runs = [[p.from, p.to]];
  for (let [a, b] of cuts) runs = runs.flatMap(([u, v]) => b <= u || a >= v ? [[u, v]] : [[u, Math.min(v, a)], [Math.max(u, b), v]].filter(([k, l]) => l - k > 0.06));
  return runs;
}
var CAMP_FENCE_SOIL211 = [{ x: -48, z: -47, w: 80, h: 92, n: 512, i: 0, j: 0 }, { x: -77, z: -28, w: 29, h: 32, n: 256, i: 512, j: 0 }, { x: -126, z: -24, w: 30, h: 30, n: 256, i: 512, j: 256 }], campFenceSoilCache211 = null, fenceEase211 = (a, b, t) => {
  let q = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return q * q * (3 - 2 * q);
};
function campFenceGround211() {
  if (campFenceSoilCache211) return campFenceSoilCache211;
  let buf = new Uint8Array(1024 * 512 * 4), tex = new Nu(buf, 1024, 512, vi, gn);
  return tex.name = "Fence & pasture · damp contact and worn ground", tex.magFilter = 1006, tex.minFilter = 1008, tex.generateMipmaps = !0, tex.needsUpdate = !0, campFenceSoilCache211 = { tex, buf, segments: [], feet: [], updates: 0 };
}
function campFencePenKey211(world) {
  return (world.meadowHerd?.pens ?? []).map((p) => [estateFieldId(p), p.x, p.z, p.w, p.h].join("/")).join(";");
}
function campFencePaint211(sectors, world, tracks) {
  let field = campFenceGround211(), { buf, tex } = field, ds2 = [], fs2 = [];
  buf.fill(0);
  let append = (x, z, X, Z, pen) => {
    ds2.push([x, z, X, Z, pen]);
  };
  for (let logs of sectors.values()) for (let c of logs)
    c[0] === 0 ? fs2.push([c[1], c[2], 0]) : append(c[1], c[2], c[3], c[4], 0);
  let ids = /* @__PURE__ */ new Set();
  for (let p of world.meadowHerd?.pens ?? []) for (let [x, z, X, Z] of Meadow.outline(p)) {
    append(x, z, X, Z, 1);
    let n = Math.ceil(Math.hypot(X - x, Z - z) / 2.02);
    for (let i = 0; i <= n; i++) {
      let t = i / n, U = x + (X - x) * t, V = z + (Z - z) * t, key = U.toFixed(2) + ":" + V.toFixed(2);
      ids.has(key) || (ids.add(key), fs2.push([U, V, 1]));
    }
  }
  let apply = (x, z, X, Z, rad, fn2) => {
    for (let f of CAMP_FENCE_SOIL211) {
      let xd2 = f.w / f.n, zd2 = f.h / f.n, a = Math.max(0, Math.floor((Math.min(x, X) - rad - f.x) / xd2)), b = Math.min(f.n - 1, Math.ceil((Math.max(x, X) + rad - f.x) / xd2)), c = Math.max(0, Math.floor((Math.min(z, Z) - rad - f.z) / zd2)), d = Math.min(f.n - 1, Math.ceil((Math.max(z, Z) + rad - f.z) / zd2));
      for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) {
        let u = f.x + (i + 0.5) * xd2, v = f.z + (j + 0.5) * zd2, k = ((j + f.j) * 1024 + i + f.i) * 4;
        tracks.some((t) => u >= t.x0 - 1.4 && u <= t.x1 + 1.4 && v >= t.z0 - 1.4 && v <= t.z1 + 1.4) && campFenceDistance171(u, v, tracks).m < 1.23 || fn2(u, v, k);
      }
    }
  };
  for (let [x, z, X, Z, pen] of ds2) {
    let dx2 = X - x, dz = Z - z, l = Math.hypot(dx2, dz);
    l < 1e-3 || apply(x, z, X, Z, 0.68, (u, v, k) => {
      let along = Math.max(0, Math.min(1, ((u - x) * dx2 + (v - z) * dz) / (l * l))), d = Math.hypot(u - x - along * dx2, v - z - along * dz), flow = 0.64 + 0.23 * Math.sin(u * 3.87 + v * 2.53) + 0.11 * Math.cos(u * 5.11 - v * 3.99), radius = (pen ? 0.44 : 0.345) + 0.17 * flow, fade = (1 - fenceEase211(0.075, radius, d)) * (0.24 + 0.62 * flow);
      buf[k + 1] = Math.max(buf[k + 1], Math.round(255 * fade * (pen ? 0.92 : 0.77))), buf[k + 2] = Math.max(buf[k + 2], Math.round(117 * fade));
    });
  }
  for (let [x, z, pen] of fs2) apply(x, z, x, z, 0.64, (u, v, k) => {
    let d = Math.hypot(u - x, v - z), a = Math.atan2(v - z, u - x), rim = 0.43 + 0.085 * Math.sin(3 * a + x) + 0.065 * Math.cos(a * 5 + z), worn = 1 - fenceEase211(0.15, rim, d), shadow = 1 - fenceEase211(0.075, 0.315, d);
    buf[k] = Math.max(buf[k], Math.round(shadow * 255)), buf[k + 1] = Math.max(buf[k + 1], Math.round(worn * (pen ? 213 : 192))), buf[k + 2] = Math.max(buf[k + 2], Math.round(worn * 136));
  });
  tex.needsUpdate = !0, field.segments = ds2, field.feet = fs2, field.updates++;
}
var fenceVergeMaterial212;
function campFenceVerge212(view, tracks) {
  let stage = view.stage, g = stage.gameRef, world = view.world, soil = campFenceGround211(), old = view.verge212, main = stage.scene.getObjectByName("ground"), pos = main?.geometry.attributes.position;
  if (!pos) return;
  let paths = campFloorRoads175(g), pens = (world.meadowHerd?.pens ?? []).map((p) => Meadow.bounds(p)), lanes = estateFieldValues.map((f) => f.lane);
  lanes.push([4.25, 7.75, 14, 20.9]);
  let pads = [...g.pads.values()].filter((p) => p.built).map((p) => p.spot), row = (() => {
    let i = 1;
    for (; i < pos.count && pos.getZ(i) === pos.getZ(0); ) i++;
    return i;
  })(), at = (x, z) => {
    let a = 0, b = row - 1;
    for (; b - a > 1; ) {
      let m = a + b >> 1;
      pos.getX(m) <= x ? a = m : b = m;
    }
    let c = 0, d = pos.count / row - 1;
    for (; d - c > 1; ) {
      let m = c + d >> 1;
      pos.getZ(m * row) <= z ? c = m : d = m;
    }
    let i = c * row + a, u = (x - pos.getX(a)) / (pos.getX(b) - pos.getX(a)), v = (z - pos.getZ(c * row)) / (pos.getZ(d * row) - pos.getZ(c * row)), y = pos.getY(i), Y = pos.getY(i + row + 1), r = pos.getY(i + 1), s = pos.getY(i + row), surface = u >= v ? y + (r - y) * u + (Y - r) * v : y + (Y - s) * u + (s - y) * v, drift = CAMP_MEADOW_RELIEF224.offset(x, z);
    return drift > 1e-3 ? Math.max(surface, 5e-3 + drift) : surface;
  }, safe = (x, z, r, pen) => {
    let local = x > -48 && x < 32 && z > -47 && z < 44.8, remote = pen && estateFieldValues.slice(1).some((f) => {
      let [a, b, c, d] = f.land;
      return x > a + 0.24 && x < b - 0.24 && z > c + 0.24 && z < d - 0.24;
    });
    if (!local && !remote || pens.some((p) => x > p.x0 - r - 0.02 && x < p.x1 + r + 0.02 && z > p.z0 - r - 0.02 && z < p.z1 + r + 0.02) || lanes.some(([a, b, c, d]) => x > a - r && x < b + r && z > c - r && z < d + r) || paths.some((a) => campFloorLine175(x, z, a.p) < a.r + r + 0.12) || pads.some((a) => Math.abs(x - a.x) < (a.hw || 0.9) + r + 0.3 && Math.abs(z - a.z) < (a.hd || 0.9) + r + 0.3) || world.obstacles.some((a) => (x - a.x) ** 2 + (z - a.z) ** 2 < (a.r + r + 0.12) ** 2)) return !1;
    let gap = 1.52 + r;
    for (let t of tracks)
      if (!(x < t.x0 - gap || x > t.x1 + gap || z < t.z0 - gap || z > t.z1 + gap) && campFenceDistance171(x, z, [t]).m < gap)
        return !1;
    return !0;
  }, parts = /* @__PURE__ */ new Map(), samples = [], batch = (x, z) => {
    let key = Math.floor(x / 16) + ":" + Math.floor(z / 16);
    return parts.has(key) || parts.set(key, new CampTimberBatch()), parts.get(key);
  };
  function tuft(b, x, z, r, h, rand, pen) {
    let palette = z > 18 ? ["#647943", "#819450", "#6b803d", "#89904f"] : ["#4a6339", "#637d48", "#7b884a", "#526e3b"], turn = rand() * 6.283;
    for (let i = 0; i < (pen ? 5 : 3); i++) {
      let a = turn + i * 2.399, dx2 = Math.cos(a), dz = Math.sin(a), s = 0.37 + rand() * 0.45, U = x + dx2 * r * 0.16, V = z + dz * r * 0.16, y = at(U, V) - 8e-3, H = h * (0.56 + rand() * 0.44), w = 9e-3 + rand() * 0.013, col = palette[(i + Math.floor(rand() * 4)) % 4], l = [U - dz * w, y, V + dx2 * w], q = [U + dz * w, y, V - dx2 * w], u = [U + dx2 * r * s * 0.47 - dz * w * 0.43, y + H * 0.66, V + dz * r * s * 0.47 + dx2 * w * 0.43], v = [U + dx2 * r * s * 0.47 + dz * w * 0.43, y + H * 0.66, V + dz * r * s * 0.47 - dx2 * w * 0.43], tip = [U + dx2 * r * s, y + H, V + dz * r * s];
      b.quad(l, q, v, u, col, 0.82), b.face(u, v, tip, col, 1.14);
    }
  }
  function stone(b, x, z, r, rand) {
    let spin = rand() * 6.283, k = 0.55 + rand() * 0.35, H = 0.027 + rand() * 0.027, ring = [], shoulder = [];
    for (let j = 0; j < 6; j++) {
      let a = spin + j * 1.0472, s = r * (0.82 + rand() * 0.25), u = Math.cos(a) * s, v = Math.sin(a) * s * k;
      ring.push([x + u, at(x + u, z + v) - 0.017, z + v]), shoulder.push([x + u * 0.61, at(x + u * 0.61, z + v * 0.61) + H * (0.65 + rand() * 0.35), z + v * 0.61]);
    }
    let top = [x + r * 0.12, at(x, z) + H, z - r * 0.14], tones = ["#797568", "#8e8776", "#96907f"];
    for (let j = 0; j < 6; j++) {
      let k3 = (j + 1) % 6;
      b.quad(ring[j], shoulder[j], shoulder[k3], ring[k3], tones[j % 3], 0.87), b.face(shoulder[k3], shoulder[j], top, tones[(j + 1) % 3]);
    }
  }
  for (let [x, z, X, Z, pen] of soil.segments) {
    let dx2 = X - x, dz = Z - z, len = Math.hypot(dx2, dz);
    if (len < 1.05 || !pen && (Math.max(x, X) < -48 || Math.min(x, X) > 32 || Math.max(z, Z) < -47 || Math.min(z, Z) > 45)) continue;
    let rand = campFloorSeed175("fence-verge-" + [x, z, X, Z].map((v) => v.toFixed(2)).join("/") + ":" + pen), count = Math.min(7, Math.ceil(len / (pen ? 1 : 1.48)));
    for (let i = 0; i < count; i++) {
      let d = (i + 0.3 + rand() * 0.38) * len / count, t = d / len;
      if (d < 0.35 || len - d < 0.35 || rand() < (pen ? 0.13 : 0.29)) continue;
      let side = rand() < 0.5 ? -1 : 1;
      for (let j = 0; j < (pen ? 2 : 1); j++) {
        let s = j ? -side : side, off = (0.27 + rand() * 0.34) * s, U = x + dx2 * t - dz / len * off, V = z + dz * t + dx2 / len * off, rock = rand() < 0.25, r = rock ? 0.043 + rand() * 0.066 : 0.115 + rand() * 0.12;
        if (!safe(U, V, r, pen)) continue;
        let b = batch(U, V);
        rock ? stone(b, U, V, r, rand) : tuft(b, U, V, r, 0.077 + rand() * 0.108, rand, pen), samples.push({ x: U, z: V, r, pen, rock });
      }
    }
  }
  if (old) {
    for (let m of [...old.children])
      m.removeFromParent(), m.geometry.dispose();
    old.removeFromParent();
  }
  let root = new rt();
  root.name = "fence-verge-212", root.userData.samples = samples, view.verge212 = root, fenceVergeMaterial212 ??= new _s({ vertexColors: !0, side: oi });
  for (let b of parts.values()) {
    let geo = new ke();
    geo.setAttribute("position", new ce(b.ps, 3)), geo.setAttribute("color", new ce(b.cs, 3)), geo.computeVertexNormals(), geo.computeBoundingSphere();
    let mesh = new Ft(geo, fenceVergeMaterial212);
    mesh.receiveShadow = !0, root.add(mesh);
  }
  stage.scene.add(root);
}
var MeadowBorders = class {
  constructor(stage, world) {
    this.stage = stage, this.world = world, this.root = new rt(), this.root.name = "estate-boundaries", stage.scene.add(this.root);
  }
  sync() {
    let g = this.stage.gameRef;
    !this.dock && (this.checkDockAt === void 0 || g.time >= this.checkDockAt) && (this.canBoard = HarborLogic.visual(g)?.stage === 2, this.checkDockAt = g.time + 0.45);
    let c = meadowFenceCache(this.world), dock = this.canBoard === !0, m3 = !!this.stage.m3?.on;
    (this.railFlags === void 0 || c.borders !== this.last || g.time >= this.checkRailAt171) && (this.railFlags = campRailFenceFlags171(g), this.checkRailAt171 = g.time + 0.35);
    let penKey211 = campFencePenKey211(this.world);
    if (c.borders === this.last && dock === this.dock && m3 === this.m3 && this.railFlags === this.lastRail171 && this.penKey211 === penKey211) return;
    this.penKey211 = penKey211, this.last = c.borders, this.dock = dock, this.m3 = m3, this.lastRail171 = this.railFlags;
    let tracks = campRailFenceSamples171(this.railFlags), sectors = /* @__PURE__ */ new Map(), posts = /* @__PURE__ */ new Set(), record = (x, z, command) => {
      let k = Math.floor(x / 18) + "," + Math.floor(z / 18);
      sectors.has(k) || sectors.set(k, []), sectors.get(k).push(command);
    };
    for (let p of c.borders) for (let [a, b] of campMineFence185(this.world, p, campPortCoastFence161(g, p, campRailFenceRuns171(p, meadowVisibleRuns(p, m3, dock), tracks)))) {
      let n = Math.max(1, Math.ceil((b - a) / 2.55));
      for (let i = 0; i <= n; i++) {
        let f = a + (b - a) * i / n, x = p.vertical ? p.line : f, z = p.vertical ? f : p.line, key = x.toFixed(3) + ":" + z.toFixed(3);
        if (posts.has(key) || (record(x, z, [0, x, z, 0.92 + 0.045 * Math.sin(x - z), i]), posts.add(key)), i === n) continue;
        let t = a + (b - a) * (i + 1) / n, X = p.vertical ? p.line : t, Z = p.vertical ? t : p.line;
        record((x + X) / 2, (z + Z) / 2, [1, x, z, X, Z, i]);
      }
    }
    campFencePaint211(sectors, this.world, tracks), campFenceVerge212(this, tracks), this.sectors ??= /* @__PURE__ */ new Map();
    for (let [key, old] of this.sectors) sectors.has(key) || (old.mesh.removeFromParent(), old.mesh.geometry.dispose(), this.sectors.delete(key));
    for (let [key, logs] of sectors) {
      let signature = JSON.stringify(logs), old = this.sectors.get(key);
      if (old?.signature === signature) continue;
      old && (old.mesh.removeFromParent(), old.mesh.geometry.dispose());
      let b = new MeadowTimber(!0);
      for (let [kind, ...args] of logs)
        kind ? b.rails(...args) : b.post(...args);
      let mesh = b.mesh();
      mesh.name = "hedgerow-rails", this.root.add(mesh), this.sectors.set(key, { signature, mesh });
    }
  }
}, meadowForms = {
  sheep: { asset: "q:A_Mouflon", height: On, palette: c1 },
  shorn: { asset: "q:A_MouflonSheared", height: On * 0.97, palette: h1 },
  pig: { asset: u1.boar, height: $r.boar, palette: {} },
  deer: { asset: u1.deer, height: $r.deer, palette: {} }
};
function meadowWildGeometry(rig) {
  let pos = [], norm = [], col = [], joints = [], weights = [], indices = [], bones = [], v = new T(), n = new T();
  function bone(node, inverse) {
    let found = bones.findIndex((b) => b.node === node && (!inverse && !b.inverse || inverse && b.inverse && inverse.equals(b.inverse)));
    return found >= 0 ? found : (bones.push({ node, inverse }), bones.length - 1);
  }
  let flat = !1;
  rig.model.traverse((mesh) => {
    if (!mesh.isMesh) return;
    let g = mesh.geometry, a = g.attributes, base = pos.length / 3, color = mesh.material.color, skin = mesh.isSkinnedMesh ? mesh.skeleton : null, palette = skin ? skin.bones.map((b, i) => bone(b, skin.boneInverses[i])) : [bone(mesh, null)];
    a.normal || (flat = !0);
    for (let i = 0; i < a.position.count; i++) {
      v.fromBufferAttribute(a.position, i), skin && v.applyMatrix4(mesh.bindMatrix), pos.push(v.x, v.y, v.z), a.normal ? (n.fromBufferAttribute(a.normal, i), skin && n.transformDirection(mesh.bindMatrix)) : n.set(0, 1, 0), norm.push(n.x, n.y, n.z), a.color && mesh.material.vertexColors ? col.push(color.r * a.color.getX(i), color.g * a.color.getY(i), color.b * a.color.getZ(i)) : col.push(color.r, color.g, color.b);
      for (let k = 0; k < 4; k++)
        joints.push(skin ? palette[a.skinIndex.getComponent(i, k)] : palette[0]), weights.push(skin ? a.skinWeight.getComponent(i, k) : +(k === 0));
    }
    let count = g.index ? g.index.count : a.position.count;
    for (let i = 0; i < count; i++) indices.push(base + (g.index ? g.index.getX(i) : i));
  });
  let geo = new ke();
  for (let [key, data, stride] of [["position", pos, 3], ["normal", norm, 3], ["color", col, 3], ["herdJoint", joints, 4], ["herdWeight", weights, 4]])
    geo.setAttribute(key, new ce(data, stride));
  return geo.setIndex(indices), { geo, bones, flat };
}
function meadowBakeMotion(rig, bones) {
  let clips = {}, matrix = new vt(), columns = 4 * bones.length, height = 0;
  for (let key of ["Idle", "Walk", "Dig", "Forage", "Graze"]) {
    let action = rig.actions.get(key);
    if (!action) continue;
    let duration = action.getClip().duration, frames = Math.max(12, Math.ceil(duration * 12));
    clips[key] = { first: height, frames, duration }, height += frames;
  }
  let data = new Float32Array(columns * height * 4);
  for (let [key, clip] of Object.entries(clips)) {
    rig.mixer.stopAllAction(), rig.actions.get(key).reset().setEffectiveWeight(1).play();
    for (let i = 0; i < clip.frames; i++) {
      rig.mixer.setTime(clip.duration * i / clip.frames), rig.root.updateMatrixWorld(!0);
      let at = (clip.first + i) * columns * 4;
      for (let b of bones)
        matrix.copy(b.node.matrixWorld), b.inverse && matrix.multiply(b.inverse), matrix.toArray(data, at), at += 16;
    }
  }
  let texture = new Nu(data, columns, height, vi, Qi);
  return texture.needsUpdate = !0, { texture, clips };
}
function meadowSkinMaterial(material, texture) {
  return material.onBeforeCompile = (shader) => {
    shader.uniforms.herdBones = { value: texture }, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
      uniform highp sampler2D herdBones;
      attribute vec4 herdJoint;
      attribute vec4 herdWeight;
      attribute vec3 herdFrame;
      mat4 pastureBone(int joint,int frame){
        ivec2 p=ivec2(joint*4,frame);
        return mat4(texelFetch(herdBones,p,0),texelFetch(herdBones,p+ivec2(1,0),0),
                    texelFetch(herdBones,p+ivec2(2,0),0),texelFetch(herdBones,p+ivec2(3,0),0));
      }
      mat4 pastureJoint(float index){
        int joint=int(index+.5);
        return pastureBone(joint,int(herdFrame.x+.5))*(1.-herdFrame.z)
             + pastureBone(joint,int(herdFrame.y+.5))*herdFrame.z;
      }`).replace("void main() {", `void main() {
        mat4 pastureSkin=herdWeight.x*pastureJoint(herdJoint.x);
        if(herdWeight.y>0.)pastureSkin+=herdWeight.y*pastureJoint(herdJoint.y);
        if(herdWeight.z>0.)pastureSkin+=herdWeight.z*pastureJoint(herdJoint.z);
        if(herdWeight.w>0.)pastureSkin+=herdWeight.w*pastureJoint(herdJoint.w);`).replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
objectNormal=mat3(pastureSkin)*objectNormal;`).replace("#include <begin_vertex>", `#include <begin_vertex>
transformed=(pastureSkin*vec4(transformed,1.)).xyz;`);
  }, material.customProgramCacheKey = () => "meadow-native-skin-1", material;
}
var MeadowHerd = class {
  constructor(root, kind, model, game) {
    this.game = game, this.kind = kind;
    let form = meadowForms[kind], rig = $l(new _n(model, form.palette, form.height), form.height);
    rig.root.updateMatrixWorld(!0);
    let { geo, bones, flat } = meadowWildGeometry(rig), bake = meadowBakeMotion(rig, bones);
    this.clips = bake.clips, rig.dispose(), Hl.delete(rig);
    let max = Object.keys(estateFields).length * Meadow.field.nx * Meadow.field.nz, material = meadowSkinMaterial(new Ue({ vertexColors: !0, flatShading: flat, roughness: kind === "sheep" || kind === "shorn" ? 0.62 : 0.85 }), bake.texture);
    this.frame = new Ql(new Float32Array(max * 3), 3), geo.setAttribute("herdFrame", this.frame), this.mesh = new ze(geo, material, max), this.mesh.count = 0, this.mesh.castShadow = this.mesh.receiveShadow = !0, this.mesh.customDepthMaterial = meadowSkinMaterial(new Gx({ depthPacking: Vf }), bake.texture), this.mesh.frustumCulled = !1, this.mesh.name = "pasture-" + kind;
    let radius = kind === "deer" ? 0.7 : kind === "pig" ? 0.55 : 0.5, blob = ui(radius, 0.32);
    this.shadow = new ze(blob.geometry, blob.material, max), this.shadow.count = 0, this.shadow.renderOrder = 1, this.shadow.frustumCulled = !1, this.root = new EstateSceneGroup(), this.root.add(this.mesh, this.shadow), root.add(this.root), this.transform = new Xt(), this.motion = /* @__PURE__ */ new WeakMap(), this.sphere = new Ri(new T(), 1.85);
  }
  draw(poses, dt, frustum, now) {
    let used = 0;
    for (let o of poses) {
      let p = o.pen, ready = (p.until[o.slot] || 0) <= now;
      if ((p.kind === "sheep" && !ready ? "shorn" : p.kind) !== this.kind || p.kind !== "sheep" && !ready || (this.sphere.center.set(o.x, 0.85, o.z), frustum && !frustum.intersectsSphere(this.sphere))) continue;
      let herd = this.motion.get(p);
      herd || (herd = [], this.motion.set(p, herd));
      let key = o.tended ? "Idle" : o.drinking ? "Drink" : o.speed > 0.05 ? "Walk" : o.roots && this.clips.Forage ? "Forage" : this.clips.Graze ? "Graze" : "Idle", clip = key === "Drink" ? this.clips.Graze || this.clips.Forage : this.clips[key], state = herd[o.slot] ??= { key, time: o.phase % clip.duration, yaw: o.angle, previous: -1, blend: 1, last: clip.first };
      key !== state.key && (state.previous = state.last, state.key = key, state.time = 0, state.blend = 0), state.time = (state.time + dt * (key === "Walk" ? estateGaitRate(this.kind, o.speed / Math.max(0.4, o.scale)) : 1)) % clip.duration;
      let sample = key === "Drink" ? (0.155 + 0.014 * Math.sin(state.time * 3)) * clip.frames : state.time * clip.frames / clip.duration, frame = Math.floor(sample), first = clip.first + frame, second = clip.first + (frame + 1) % clip.frames, blend = sample - frame;
      state.last = blend < 0.5 ? first : second, state.blend < 1 && (state.blend = Math.min(1, state.blend + dt / 0.18), first = state.previous, second = state.last, blend = state.blend), this.frame.setXYZ(used, first, second, blend);
      let turn = o.angle - state.yaw;
      state.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 7);
      let t = this.transform;
      t.position.set(o.x, 0.014, o.z), t.rotation.y = state.yaw, t.scale.setScalar(o.scale), t.updateMatrix(), this.mesh.setMatrixAt(used, t.matrix), t.position.y = 0.035, t.updateMatrix(), this.shadow.setMatrixAt(used, t.matrix), used++;
    }
    this.root.visible = used > 0, this.mesh.count = this.shadow.count = used, used && (this.mesh.instanceMatrix.needsUpdate = this.shadow.instanceMatrix.needsUpdate = this.frame.needsUpdate = !0);
  }
};
function meadowReserveForest(x, z) {
  return estateOtherFields.some((f) => x > f.land[0] - 1 && x < f.land[1] + 1 && z > f.land[2] - 1 && z < f.land[3] + 1 || x > f.lane[0] - 1 && x < f.lane[1] + 1 && z >= f.lane[2] && z <= f.lane[3]) || z > 18 && z < 42 && x > -13 && x < 15 || x > 3.5 && x < 8.5 && z >= 13.7 && z < 21.5;
}
function meadowSpray() {
  let b = new MeadowTimber(), v = (x, y, z) => new T(x, y, z);
  function leaf(base, mid, tip, w, color) {
    let d = tip.clone().sub(base), n = new T(-d.z, 0, d.x).normalize().multiplyScalar(w), l = mid.clone().add(n), r = mid.clone().sub(n), ridge = mid.clone();
    ridge.y += w * 0.48, b.face([base, l, ridge], color), b.face([ridge, l, tip], color, 1.08), b.face([base, ridge, r], color, 0.9), b.face([ridge, tip, r], color, 0.96);
  }
  for (let j = 0; j < 14; j++) {
    let a = j * 2.3999, c = Math.cos(a), s = Math.sin(a), h = 0.22 + 0.14 * (j * 17 % 7) / 6;
    leaf(v(c * 0.03, 0.01, s * 0.03), v(c * 0.09, h * 0.8, s * 0.09), v(c * 0.26, h, s * 0.26), 0.021, j % 3 ? "#8d9e5d" : "#a8b972");
  }
  for (let k = 0; k < 4; k++) {
    let x = Math.sin(k * 2.6) * 0.19, z = Math.cos(k * 2.6) * 0.17, h = 0.31 + 0.09 * (k % 2);
    b.pole([x * 0.62, 0, z * 0.62], [x, h, z], 0.012, 8e-3, "#72874a", 4);
    let ctr = v(x, h, z);
    for (let j = 0; j < 6; j++) {
      let a = j * Math.PI / 3 + 0.3 * k, c = Math.cos(a), s = Math.sin(a), w = 0.034, left = v(x + c * 0.047 - s * w, h + 0.018, z + s * 0.047 + c * w), right = v(x + c * 0.047 + s * w, h + 0.018, z + s * 0.047 - c * w), tip = v(x + c * 0.093, h + 0.036, z + s * 0.093);
      b.face([ctr, left, tip, right], k === 1 ? "#e7c878" : "#f3e2bf");
    }
    b.pole([x, h - 4e-3, z], [x, h + 0.034, z], 0.034, 0.023, "#cf9e4f", 7);
  }
  let g = b.mesh().geometry;
  return g.computeBoundingSphere(), g;
}
var meadowSoils = /* @__PURE__ */ new Map();
function meadowFloor(kind, box) {
  if (!meadowSoils.has(kind)) {
    let mat = new _s({ color: 16777215, transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1 });
    mat.onBeforeCompile = (sh2) => {
      sh2.uniforms.fenceSoil211 = { value: campFenceGround211().tex }, sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
varying vec2 paddockUV;varying vec2 paddockWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
paddockUV=vec2(uv.x,1.-uv.y);paddockWorld=(modelMatrix*vec4(position,1.)).xz;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 paddockUV;varying vec2 paddockWorld;uniform sampler2D fenceSoil211;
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

        float fieldHash(vec2 p){return fract(sin(dot(p,vec2(43.71,87.19)))*41377.23);}
        float fieldNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fieldHash(i),fieldHash(i+vec2(1,0)),f.x),mix(fieldHash(i+vec2(0,1)),fieldHash(i+1.),f.x),f.y);}
      `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 uvp=paddockUV;float clump=fieldNoise(paddockWorld*1.25),detail=fieldNoise(paddockWorld*4.2);
        float gate=length((uvp-vec2(.5,.02))*vec2(3.9,2.35)),trough=length((uvp-vec2(.91,.87))*vec2(3.8,3.5));
        float rest=length((uvp-vec2(.40,.67))*vec2(2.05,3.45))+(clump-.5)*.31;
        float foot=1.-smoothstep(.13,.95,min(gate,trough)+(clump-.5)*.27);
        float edge=smoothstep(0.,.09,min(min(uvp.x,1.-uvp.x),min(uvp.y,1.-uvp.y)));
        float hollow=1.-smoothstep(.48,1.04,rest);
        vec3 soil=${kind === "pig" ? "mix(vec3(.245,.155,.098),vec3(.41,.285,.152),clump*.65+detail*.35)" : kind === "sheep" ? "mix(vec3(.33,.255,.11),vec3(.55,.44,.22),clump*.63+detail*.37)" : "mix(vec3(.30,.235,.112),vec3(.46,.36,.19),clump*.66+detail*.34)"};
        float alpha=edge*max(foot*.74,hollow*${kind === "pig" ? ".90" : kind === "sheep" ? ".51" : ".31"});
        {
          vec3 worn211=fenceCells211(fenceSoil211,paddockWorld);
          vec3 rim211=mix(vec3(.195,.144,.087),vec3(.36,.273,.147),clump*.58+detail*.42);
          float grain212=fieldNoise(paddockWorld*15.8);
          rim211*=.77+.39*grain212;
          float earth212=smoothstep(.045,.51,worn211.g+(clump-.5)*.11);
          soil=mix(soil,rim211,earth212*.74)*(1.-worn211.r*.40);
          alpha=max(alpha,worn211.g*.10*edge);
        }
        vec4 diffuseColor=vec4(soil,alpha);`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <shadowmap_pars_fragment>", `#include <shadowmap_pars_fragment>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
vec4 campSoilCubic207(float f){
  float q=1.0-f,ff=f*f,fff=ff*f;
  return vec4(q*q*q, 4.0-6.0*ff+3.0*fff, 1.0+3.0*f+3.0*ff-3.0*fff, fff)/6.0;
}
float campSoilShadow207(sampler2D map, vec2 size, float intensity, float bias, float radius, vec4 coord){
  vec2 p=paddockWorld;
  float bank=smoothstep(14.2,16.0,p.x)*(1.0-smoothstep(26.7,28.6,p.x))
    *smoothstep(-15.8,-14.0,p.y)*(1.0-smoothstep(-2.1,-0.4,p.y));
  float meadow=smoothstep(-13.5,-11.6,p.x)*(1.0-smoothstep(13.6,15.3,p.x))
     *smoothstep(18.0,19.6,p.y)*(1.0-smoothstep(40.6,42.4,p.y));
  float ranger=smoothstep(-76.,-74.,p.x)*(1.0-smoothstep(-51.,-49.5,p.x))
     *smoothstep(-20.4,-18.8,p.y)*(1.0-smoothstep(1.,2.8,p.y));
  float nuts=smoothstep(-126.,-123.6,p.x)*(1.0-smoothstep(-100.,-98.4,p.x))
     *smoothstep(-19.,-17.0,p.y)*(1.0-smoothstep(3.0,4.8,p.y));
  bank=max(max(bank,meadow),max(ranger,nuts));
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
    }, mat.customProgramCacheKey = () => "meadow-floor-211-" + kind, meadowSoils.set(kind, mat);
  }
  let mesh = new Ft(new Zi(box.x1 - box.x0, box.z1 - box.z0).rotateX(-Math.PI / 2), meadowSoils.get(kind));
  return mesh.receiveShadow = !0, mesh.renderOrder = 0, mesh.position.set((box.x0 + box.x1) / 2, 0.018, (box.z0 + box.z1) / 2), mesh.name = "grazed-earth", mesh;
}
var CAMP_MEADOW_RELIEF224 = (() => {
  let strips = [
    { x0: -18, x1: -12.18, z0: 22.5, z1: 44, nx: 6, nz: 20, c: [[-15, 29, 1.05, 3.4], [-15.7, 37.5, 0.91, 3.95]] },
    { x0: 14.18, x1: 20.4, z0: 23, z1: 45, nx: 6, nz: 20, c: [[16.7, 33.1, 0.8, 4.8], [18, 39.7, 0.43, 2.9]] },
    { x0: -12.18, x1: 14.18, z0: 41.05, z1: 47.2, nx: 22, nz: 6, c: [[-6.8, 43.4, 0.85, 3.9], [4.7, 44.6, 1.06, 4.8]] }
  ], step = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
  function shape(s, x, z) {
    let edge = step(Math.min(x - s.x0, s.x1 - x, z - s.z0, s.z1 - z) / 1.45);
    if (!edge) return 0;
    let h = 0;
    for (let [a, b, v, r] of s.c) h += v * Math.exp(-(((x - a) / (r * 0.67)) ** 2 + ((z - b) / r) ** 2));
    return edge * h * (0.93 + 0.07 * Math.sin(x * 0.78 + z * 0.66));
  }
  for (let s of strips) {
    s.dx = (s.x1 - s.x0) / s.nx, s.dz = (s.z1 - s.z0) / s.nz, s.row = s.nx + 1, s.h = new Float32Array(s.row * (s.nz + 1));
    for (let j = 0; j <= s.nz; j++) for (let i = 0; i <= s.nx; i++) s.h[j * s.row + i] = shape(s, s.x0 + i * s.dx, s.z0 + j * s.dz);
  }
  function offset(x, z) {
    for (let s of strips) {
      if (x <= s.x0 || x >= s.x1 || z <= s.z0 || z >= s.z1) continue;
      let X = (x - s.x0) / s.dx, Z = (z - s.z0) / s.dz, i = Math.floor(X), j = Math.floor(Z), u = X - i, v = Z - j, p = j * s.row + i, a = s.h[p], b = s.h[p + 1], c = s.h[p + s.row], d = s.h[p + s.row + 1];
      return u >= v ? a + (b - a) * u + (d - b) * v : a + (d - c) * u + (c - a) * v;
    }
    return 0;
  }
  function mesh(material) {
    let p = [], idx = [];
    for (let s of strips) {
      let o = p.length / 3;
      for (let j = 0; j <= s.nz; j++) for (let i = 0; i <= s.nx; i++)
        p.push(s.x0 + i * s.dx, 5e-3 + s.h[j * s.row + i], s.z0 + j * s.dz);
      for (let j = 0; j < s.nz; j++) for (let i = 0; i < s.nx; i++) {
        let a = o + j * s.row + i, b = a + 1, c = a + s.row, d = c + 1;
        idx.push(a, c, d, a, d, b);
      }
    }
    let g = new ke();
    g.setAttribute("position", new ce(p, 3)), g.setIndex(idx), g.computeVertexNormals(), g.computeBoundingSphere();
    let m = new Ft(g, material);
    return m.name = "meadow-perimeter-hills224", m.receiveShadow = !0, m;
  }
  return { mesh, offset };
})(), MeadowView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.borders = new MeadowBorders(stage, game.world), this.root = new EstateSceneGroup(), this.root.name = "southern-meadow", this.root.visible = !1, stage.scene.add(this.root), this.ground = stage.scene.getObjectByName("ground")?.material.userData, this.models = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Set(), this.retry = /* @__PURE__ */ new Map(), this.gates = [], this.decor = [], this.time = 0, this.tick = 0, this.count = -1, this.layout = -1, this.fieldSphere = new Ri(new T(1, 1, 30), 14), this.frustum = new Zo(), this.cameraMatrix = new vt(), this.fieldViews = {};
  }
  place(parent, node, x, y, z, yaw = 0) {
    return node.position.set(x, y, z), node.rotation.y = yaw, parent.add(node), node;
  }
  ticks() {
    return this.game.pastures?.pens || [];
  }
  scenery() {
    if (this.mounted) return;
    this.mounted = !0;
    let seed = 7634, rand = () => (seed = seed * 16807 % 2147483647, seed / 2147483647), wild = [], shrubs = [], flowers = [], saplings = [], stones = [], fringe = [];
    for (let i = 0; i < 70; i++) {
      let x = -10.7 + rand() * 23.4, z = 21.25 + rand() * 17.8, v = { x, z, s: 0.6 + rand() * 0.46, rot: rand() * 6.28 };
      i % 10 === 3 && saplings.push({ ...v, s: 0.33 + 0.08 * (i % 3) }), i % 6 === 2 && stones.push({ ...v, s: 0.68 + 0.25 * (i % 3) }), i % 8 === 0 && shrubs.push({ ...v, s: v.s * 0.66 }), i % 3 === 0 && wild.push({ ...v, x: x + 0.25, z: z - 0.18, s: v.s * 0.78 });
      for (let k = 0; k < 1 + i % 3; k++) flowers.push({ ...v, x: x + 0.65 * (rand() - 0.5), z: z + 0.65 * (rand() - 0.5), s: v.s * (1 + k * 0.12) });
    }
    for (let i = 0; i < 38; i++) {
      let side = i % 4, along = i / 4 % 10, offset = rand() * 1.55, x = side === 0 ? -15.4 - offset : side === 1 ? 17.7 + offset : -15 + along * 3.57, z = side === 2 ? 43 + offset : side === 3 ? 17.45 - offset : 18 + along * 2.78;
      side === 3 && x > -3 && x < 10 || fringe.push({ x, z, s: 0.82 + rand() * 0.49, rot: rand() * 6.28 });
    }
    let landscape = this.stage.scene.getObjectByName("ground");
    landscape && (this.relief224 = CAMP_MEADOW_RELIEF224.mesh(landscape.material), this.root.add(this.relief224));
    let fringeMesh = Zu(fringe, "meadow-spruce"), mx224 = new vt();
    fringe.forEach((v, i) => {
      let lift = CAMP_MEADOW_RELIEF224.offset(v.x, v.z);
      lift && (fringeMesh.getMatrixAt(i, mx224), mx224.elements[13] += 5e-3 + lift, fringeMesh.setMatrixAt(i, mx224));
    }), fringeMesh.instanceMatrix.needsUpdate = !0, fringeMesh.computeBoundingSphere(), this.root.add(fringeMesh);
    let flowersMesh = new ze(meadowSpray(), new _s({ vertexColors: !0, side: oi }), flowers.length);
    flowersMesh.name = "meadow-blossoms", flowersMesh.receiveShadow = !0;
    let rock = new qi(1, 0).scale(0.37, 0.2, 0.27).translate(0, 0.1, 0), rockMesh = new ze(rock, new _s({ color: "#9d9b83", flatShading: !0 }), stones.length);
    rockMesh.castShadow = rockMesh.receiveShadow = !0, rockMesh.name = "meadow-stones";
    for (let [mesh, items] of [[Xu(wild), wild], [vc(shrubs), shrubs], [flowersMesh, flowers], [Zu(saplings, "young-spruce"), saplings], [rockMesh, stones]])
      this.root.add(mesh), this.decor.push({ mesh, items });
    let timber = new MeadowTimber();
    for (let x of [3.95, 8.05])
      timber.post(x, 17.5, 1.38, 1, !0), timber.pole([x - 0.15, 1.16, 17.5], [x + 0.15, 1.16, 17.5], 0.083, 0.083, "#b69868", 6);
    let sign = new rt();
    this.place(sign, se(0.99, 0.48, 0.11, "#697f6a", 0.045), 0, 0, 0);
    for (let [x, y, X, Y] of [[-0.25, -0.07, 0.23, -0.07], [0.23, -0.07, 0.12, 0.08], [0.23, -0.07, 0.05, -0.13]]) timber.pole([3.94 + x, 1.49 + y, 17.58], [3.94 + X, 1.49 + Y, 17.58], 0.027, 0.027, "#eee0ae", 6);
    this.place(this.root, sign, 3.94, 1.49, 17.49), this.root.add(timber.mesh());
    for (let [x, z, r] of [[-10.27, 21.33, 0.19], [-7.63, 21.56, 0.19], [-10.15, 19.48, 0.35], [-9.52, 19.52, 0.35], [-8.85, 19.57, 0.35], [-8.18, 19.61, 0.35], [-7.58, 19.65, 0.3]]) this.game.world.addObstacle({ x, z, r });
    this.clearDecor(), this.load("shelter");
  }
  load(kind) {
    if (this.models.has(kind) || this.pending.has(kind) || this.time < (this.retry.get(kind) || 0)) return;
    this.pending.add(kind);
    let key = kind === "shelter" ? "MeadowShelter" : meadowForms[kind].asset;
    (kind === "shelter" ? trailModel(key) : Xe(key)).then((model) => {
      if (kind === "shelter") {
        let node = model.scene.clone(!0);
        node.traverse((n) => {
          n.isMesh && (n.castShadow = n.receiveShadow = !0);
        }), this.place(this.root, node, -8.9, 0.025, 20.52, -0.065), this.models.set(kind, node);
      } else this.models.set(kind, new MeadowHerd(this.root, kind, model, this.game));
      this.dirty = !0, this.onReady?.();
    }).catch((e) => {
      console.warn("Meadow model", key, e), this.retry.set(kind, this.time + 8);
    }).finally(() => this.pending.delete(kind));
  }
  clearDecor() {
    let boxes = this.ticks().map((p) => Meadow.bounds(p)), tr2 = new vt(), v = new T(), q = new pe(), s = new T();
    for (let { mesh, items } of this.decor) {
      let n = 0;
      for (let p of items) {
        if (boxes.some((b) => p.x >= b.x0 - 0.4 && p.x <= b.x1 + 0.4 && p.z >= b.z0 - 0.4 && p.z <= b.z1 + 0.4)) continue;
        let m = tr2.compose(v.set(p.x, 0.026, p.z), q.setFromAxisAngle(Xt.DEFAULT_UP, p.rot), s.setScalar(p.s));
        mesh.setMatrixAt(n++, m);
      }
      mesh.count = n, mesh.visible = n > 0, mesh.instanceMatrix.needsUpdate = !0, n && mesh.computeBoundingSphere();
    }
  }
  addPen(p, index) {
    let group = new rt();
    this.root.add(group);
    let b = new MeadowTimber(!0), posts = /* @__PURE__ */ new Set(), box = Meadow.bounds(p), cx2 = (box.x1 + box.x0) / 2, cz = box.z0;
    for (let [x, z, X, Z] of Meadow.outline(p)) {
      let count = Math.ceil(Math.hypot(X - x, Z - z) / 2.02);
      for (let i = 0; i <= count; i++) {
        let k = i / count, rx2 = x + (X - x) * k, rz = z + (Z - z) * k, id2 = rx2.toFixed(2) + "," + rz.toFixed(2);
        posts.has(id2) || (b.post(rx2, rz, 0.9 + 0.032 * Math.sin(rx2 - rz), i, !0), posts.add(id2)), i < count && b.rails(rx2, rz, x + (X - x) * (i + 1) / count, z + (Z - z) * (i + 1) / count, i, !0);
      }
    }
    let gate = new MeadowTimber(!0), len = 1.53;
    for (let end2 of [0.07, len - 0.07]) gate.pole([end2, 0.16, 0], [end2, 0.77, 0], 0.047, 0.048, "#8b6a47", 6);
    for (let y of [0.27, 0.68]) gate.pole([0.015, y, 0], [len, y, 0], 0.056, 0.056, "#b69266", 5);
    gate.pole([0.07, 0.29, 0], [len - 0.07, 0.66, 0], 0.04, 0.042, Meadow.breeds[p.kind].color, 5);
    for (let y of [0.26, 0.7]) b.pole([cx2 - 0.78, y - 0.035, cz], [cx2 - 0.78, y + 0.035, cz], 0.11, 0.11, "#635f54", 7);
    let door = this.place(group, gate.mesh(), cx2 - 0.79, 0, cz);
    group.add(meadowFloor(p.kind, box));
    let gx2 = cx2 + 1.04, gz = cz + 0.26;
    b.pole([gx2, 0.055, gz], [gx2, 0.32, gz], 0.19, 0.235, "#a17d53", 11);
    for (let y of [0.12, 0.29]) b.pole([gx2, y, gz], [gx2, y + 0.03, gz], 0.201 + y * 0.12, 0.201 + y * 0.12, "#6c6756", 11);
    b.pole([gx2, 0.322, gz], [gx2, 0.33, gz], 0.191, 0.19, "#544834", 11);
    let bundles = new rt();
    this.place(group, bundles, gx2, 0.326, gz);
    let fiber = p.kind === "sheep" ? "#e4d7b7" : p.kind === "pig" ? "#b48e6c" : "#9b6e4c";
    for (let j = 0; j < 3; j++) {
      let bale = new Ft(new qi(1, 1), pn(fiber));
      bale.scale.set(0.115, 0.082, 0.09), bale.castShadow = !0, this.place(bundles, bale, j === 2 ? 0 : (j - 0.5) * 0.163, j === 2 ? 0.106 : 0.034, j === 2 ? 0.02 : -0.03);
    }
    Kr(bundles, { ns: "meadow-produce", minGroup: 2 }), bundles.visible = !1, this.gates[index] = { group, door, x: cx2, z: cz, open: 0, bundles, pen: p, shape: [p.x, p.z, p.w, p.h].join() };
    let pan = new rt(), edge = box.x1 - 0.34, end = box.z1 - 0.64, place = (n, x, y, z) => this.place(pan, n, x, y, z);
    place(se(0.48, 0.12, 0.87, "#816347", 0.043), edge, 0.13, end);
    for (let sign of [-1, 1]) {
      let side = place(se(0.075, 0.25, 0.96, "#ac8c65", 0.025), edge + sign * 0.205, 0.27, end);
      side.rotation.z = -sign * 0.16, place(se(0.46, 0.25, 0.067, "#927350", 0.018), edge, 0.27, end + sign * 0.435);
    }
    place(se(0.339, 0.027, 0.8, "#789d9a", 0.012), edge, 0.302, end), Kr(pan, { ns: "meadow-water", minGroup: 2 }), group.add(pan);
    let rails = b.mesh();
    rails.name = "pasture-fence", group.add(rails);
  }
  removePen(gate) {
    gate.group.removeFromParent(), gate.group.traverse((m) => {
      m.isMesh && (m.name === "pasture-fence" || m.name === "grazed-earth" || m === gate.door || m.userData.batch) && m.geometry.dispose();
    });
  }
  update(dt, editing = !1) {
    let g = this.game, h = g.world.hero;
    Meadow.openGround(g), this.borders.sync(), this.ground?.meadowOpen && (this.ground.meadowOpen.value = editing && (!this.previewField || this.previewField === "meadow") || g.world.areas.some((a) => a.id === "meadow") ? 1 : 0), this.ground?.oakRoad && (this.ground.oakRoad.value = g.world.areas.some((a) => a.id === "oak_river_lane") ? 1 : 0), this.ground?.birchOpen && (this.ground.birchOpen.value = g.isBuilt("trail_birch") ? 1 : 0), this.ground?.gateOpen182 && (this.ground.gateOpen182.value = g.isBuilt("gate_oak") ? 1 : 0), this.ground?.spruceFloor193 && (this.ground.spruceFloor193.value = g.isBuilt("gate_spruce") ? 1 : 0), this.ground?.railApron182 && (this.ground.railApron182.value = g.world.railWalkFlags179 & 2 ? 1 : 0);
    let open = Meadow.enabled(g);
    if (this.root.visible = open && (editing || estateFieldNear(h.x, h.z, 25)), !this.root.visible) return;
    let south = editing ? !this.previewField || this.previewField === "meadow" : h.x > -36 && h.x < 39 && h.z > -5 && h.z < 66;
    south && this.scenery(), this.relief224 && (this.relief224.visible = south);
    for (let id2 of ["outfield", "nutfield"]) {
      let f = estateFields[id2], cx2 = f.x + 10, cz = f.z + 8, near = editing ? this.previewField === id2 : Math.abs(h.x - cx2) < 35 && Math.abs(h.z - cz) < 32;
      near && !this.fieldViews[id2] && estateFieldEnabled(g, id2) && (this.fieldViews[id2] = estateFieldScenery(this, id2)), this.fieldViews[id2] && (this.fieldViews[id2].visible = near);
    }
    this.time += dt;
    let pens = this.ticks();
    if (this.count !== pens.length || this.layout !== g.pastures.layout) {
      for (let i = 0; i < pens.length; i++) {
        let p = pens[i], old = this.gates[i];
        old && old.pen === p && old.shape === [p.x, p.z, p.w, p.h].join() || (old && this.removePen(old), this.addPen(p, i));
      }
      for (let gate of this.gates.splice(pens.length)) this.removePen(gate);
      this.count = pens.length, this.layout = g.pastures.layout, this.clearDecor(), this.dirty = !0;
    }
    if (south && !this.models.has("shelter") && this.load("shelter"), this.tick += dt, !editing && !this.dirty && this.tick < (this.stage.level === "low" || this.stage.level === "lite" ? 1 / 18 : 1 / 30)) return;
    let elapsed = this.tick;
    this.tick = 0, this.dirty = !1;
    let frustum = null;
    if (!editing && this.stage.camera) {
      let c = this.stage.camera;
      frustum = this.frustum.setFromProjectionMatrix(this.cameraMatrix.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse));
    }
    let existing = pens.length ? estatePoses(g) : [], preview = editing && this.penPreview46, poses = preview ? existing.concat(preview.poses) : existing, now = meadowNow();
    for (let key of Object.keys(meadowForms)) {
      let kind = key === "shorn" ? "sheep" : key;
      if (!this.models.has(key)) {
        (preview?.kind === key || pens.some((p) => p.kind === kind && (key !== "shorn" || p.until.some((at) => at > now)))) && this.load(key);
        continue;
      }
      this.models.get(key).draw(poses, elapsed, frustum, now);
    }
    for (let gate of this.gates) {
      gate.bundles.visible = gate.pen.stock > 0;
      let goal = Math.hypot(gate.x - h.x, gate.z - h.z) < 2.65 || g.workers.list.some((w) => Math.abs(gate.x - w.x) < 2 && Math.abs(gate.z - w.z) < 2.5) ? 1 : 0;
      goal ? gate.hold = 0.56 : gate.hold = Math.max(0, (gate.hold || 0) - elapsed);
      let target = goal || gate.hold > 0 ? 1 : 0, duration = Math.min(0.12, elapsed);
      for (let left = duration; left > 1e-5; left -= 1 / 60) {
        let t = Math.min(left, 0.016666666666666666);
        gate.velocity = ((gate.velocity || 0) + (target - gate.open) * (target ? 109 : 62) * t) * Math.exp(-(target ? 15 : 11) * t), gate.open = Math.min(1.035, Math.max(0, gate.open + gate.velocity * t));
      }
      gate.door.rotation.y = -gate.open * 1.43;
    }
  }
}, MeadowPlanner = class {
  constructor(game, stage, view, hud, joy, save, parent) {
    this.game = game, this.stage = stage, this.view = view, this.hud = hud, this.joy = joy, this.save = save, this.camera = new mc(-12, 12, 12, -12, 0.1, 105), this.camera.up.set(0, 0, -1), this.kind = "sheep", this.active = !1, this.pointer = null, this.entry = document.createElement("button"), this.entry.type = "button", this.entry.className = "meadow-context", this.entry.hidden = !0, this.entry.addEventListener("click", () => this.show(this.entry)), parent.appendChild(this.entry), this.view.onReady = () => {
      this.active && (this.dirty = !0);
    };
  }
  word(ru2, en2) {
    return qa() === "ru" ? ru2 : en2;
  }
  get pens() {
    return Meadow.state(this.game).pens;
  }
  tick(blocked) {
    let g = this.game, h = g.world.hero, near = estateFieldPost(g), visible = Meadow.enabled(g) && near && !g.pastures.project && !blocked && !this.active;
    if (this.entry.hidden = !visible, visible) {
      let text = this.word("Разметить загон", "Mark a pen");
      this.entry.textContent !== text && (this.entry.textContent = text);
    }
  }
  harvest(dt) {
    let g = this.game, h = g.world.hero;
    if (!this.pens.length || !estateFieldNear(h.x, h.z, 1) || h.speed > 0.36 || g.bagFull())
      return this.atPen = null, !1;
    let target = this.view.gates.find((gate) => gate.pen.stock > 0 && Math.hypot(gate.x - h.x, gate.z - h.z) < 1.25);
    if (!target)
      return this.atPen = null, !1;
    if (this.atPen !== target && (this.atPen = target, this.wait = 0.48), this.wait -= dt, this.wait > 0) return !1;
    this.wait = 0.18;
    let item = Meadow.breeds[target.pen.kind].item;
    return Meadow.collect(g, target.pen, 1) ? (g.events.push({ type: "toBag", item, x: target.x + 1.04, y: 0.53, z: target.z + 0.26, slot: g.bag.length - 1 }), g.bagFull() || target.pen.stock === 0) : !1;
  }
  announce() {
    this.announceUntil = this.game.time + 14;
  }
  mount() {
    let d = document.createElement("dialog");
    d.className = "meadow-plan", d.setAttribute("aria-labelledby", "meadow-title"), d.innerHTML = '<header class="meadow-head"><h2 id="meadow-title"></h2><span class="meadow-wallet"></span><button type="button" class="meadow-exit"></button></header><div class="meadow-surface" tabindex="0" role="group"><div class="meadow-grid" aria-hidden="true"><div class="meadow-origin" hidden></div><div class="meadow-mark"></div><div class="meadow-cursor" hidden></div></div></div><footer class="meadow-tools"><div class="meadow-species" role="group"></div><div class="meadow-readout" aria-live="polite" aria-atomic="true"><strong></strong><span></span></div><button type="button" class="meadow-action"></button></footer>', document.body.appendChild(d), this.dialog = d;
    let el2 = (q) => d.querySelector(q);
    this.surface = el2(".meadow-surface"), this.grid = el2(".meadow-grid"), this.mark = el2(".meadow-mark"), this.origin = el2(".meadow-origin"), this.cursor = el2(".meadow-cursor"), this.heading = el2("h2"), this.balance = el2(".meadow-wallet"), this.exit = el2(".meadow-exit"), this.title = el2(".meadow-readout strong"), this.detail = el2(".meadow-readout span"), this.costRow = document.createElement("div"), this.costRow.className = "wild46-pen-cost", this.detail.after(this.costRow), this.markLabel = document.createElement("span"), this.markLabel.className = "wild46-mark-size", this.mark.append(this.markLabel), this.action = el2(".meadow-action"), this.buttons = {};
    let group = el2(".meadow-species");
    for (let [kind, b] of Object.entries(Meadow.breeds)) {
      let btn = document.createElement("button");
      btn.type = "button", btn.className = "meadow-breed";
      let img = document.createElement("img");
      img.src = campSceneArt("meadow-card-" + kind), img.alt = "";
      let title = document.createElement("span");
      btn.dataset.kind = kind, btn.append(img, title), group.appendChild(btn), btn.addEventListener("click", () => {
        this.kind = kind, this.selected = null, this.extending = -1, this.draft = null, this.tap = null, this.notice = "", this.paint();
      }), this.buttons[kind] = { btn, title, b };
    }
    this.exit.addEventListener("click", () => this.hide()), d.addEventListener("cancel", (e) => {
      e.preventDefault(), this.hide();
    }), d.addEventListener("close", () => {
      this.active && this.hide();
    }), this.action.addEventListener("click", () => this.commit()), this.surface.addEventListener("pointerdown", (e) => this.down(e)), this.surface.addEventListener("pointermove", (e) => this.move(e)), this.surface.addEventListener("pointerup", (e) => this.up(e));
    for (let type of ["pointercancel", "lostpointercapture"]) this.surface.addEventListener(type, (e) => this.cancelDrag(e));
    this.surface.addEventListener("keydown", (e) => this.key(e)), typeof ResizeObserver == "function" && (this.observer = new ResizeObserver(() => {
      this.active && (this.dirty = !0);
    }), this.observer.observe(this.surface)), window.addEventListener("resize", () => {
      this.active && (this.dirty = !0);
    });
  }
  show(button) {
    let field = estateFieldPost(this.game);
    this.active || !field || this.game.pastures.project || HarborLogic.sailing(this.game) || (this.field = field, this.view.previewField = field, this.dialog || this.mount(), this.invoker = button || document.activeElement, this.hud.sheetOpen && this.hud.closeSheet(), document.body.classList.add("meadow-planning"), Meadow.advance(this.game), meadowPauseClock(), this.joy.keys.clear(), this.joy.release(), this.active = !0, this.announceUntil = 0, this.entry.hidden = !0, this.selected = null, this.draft = null, this.tap = null, this.pointer = null, this.notice = "", this.keyboard = null, this.extending = -1, this.kind = "sheep", this.dirty = !0, this.dialog.showModal(), this.view.update(0, !0), this.paint(), this.draw(), this.exit.focus({ preventScroll: !0 }));
  }
  hide() {
    if (!this.active) return;
    this.releasePointer(), this.active = !1, this.view.previewField = null, this.view.penPreview46 = null, this.view.dirty = !0, document.body.classList.remove("meadow-planning"), meadowResumeClock(), this.joy.keys.clear(), this.joy.release(), this.dialog.open && this.dialog.close(), this.view.update(0, !1), this.stage.snapCamera(), this.stage.nextDrawAt = 0, this.stage.lastDrawAt = null, this.save(), (this.invoker?.isConnected && !this.invoker.hidden ? this.invoker : document.querySelector('[data-k="settings"]'))?.focus({ preventScroll: !0 });
  }
  draw() {
    if (!this.active || !this.dirty) return;
    this.dirty = !1, this.view.update(0, !0);
    let c = this.stage.canvas.getBoundingClientRect(), s = this.surface.getBoundingClientRect(), f = estateFields[this.field || "meadow"];
    if (!s.width || !s.height || !c.width || !c.height) {
      this.dirty = !0;
      return;
    }
    let w = f.nx * f.cell, h = f.nz * f.cell, scale = Math.max((w + 1.9) / s.width, (h + 1.9) / s.height), sw = w / scale, sh2 = h / scale, left = (s.width - sw) * 0.5, top = (s.height - sh2) * 0.5;
    Object.assign(this.grid.style, { width: sw + "px", height: sh2 + "px", left: left + "px", top: top + "px" }), this.boardRect = { left: s.left + left, top: s.top + top, width: sw, height: sh2 };
    let x = f.x + w / 2 + (c.left + c.width / 2 - s.left - s.width / 2) * scale, z = f.z + h / 2 + (c.top + c.height / 2 - s.top - s.height / 2) * scale, cam = this.camera;
    cam.left = -c.width * scale / 2, cam.right = -cam.left, cam.top = c.height * scale / 2, cam.bottom = -cam.top, cam.position.set(x, 28, z), cam.lookAt(x, 0, z), cam.updateProjectionMatrix(), cam.updateMatrixWorld();
    let sun = this.stage.sun;
    sun && (sun.target.position.set(f.x + w / 2, 0, f.z + h / 2), sun.position.copy(Yd).normalize().multiplyScalar(30).add(sun.target.position)), this.stage.renderer.render(this.stage.scene, cam);
  }
  cell(e, clamp) {
    let r = this.boardRect;
    if (!r) return null;
    let f = estateFields[this.field || "meadow"], x = Math.floor((e.clientX - r.left) * f.nx / r.width), z = Math.floor((e.clientY - r.top) * f.nz / r.height);
    return !clamp && (x < 0 || z < 0 || x >= f.nx || z >= f.nz) ? null : { x: Math.max(0, Math.min(f.nx - 1, x)), z: Math.max(0, Math.min(f.nz - 1, z)) };
  }
  rect(a, b) {
    let old = this.pens[this.extending], x = Math.min(a.x, b.x, old?.x ?? 1 / 0), z = Math.min(a.z, b.z, old?.z ?? 1 / 0);
    return { field: this.field, x, z, w: Math.max(a.x + 1, b.x + 1, old ? old.x + old.w : 0) - x, h: Math.max(a.z + 1, b.z + 1, old ? old.z + old.h : 0) - z };
  }
  hit(c) {
    return this.pens.find((p) => estateFieldId(p) === this.field && c.x >= p.x && c.x < p.x + p.w && c.z >= p.z && c.z < p.z + p.h);
  }
  down(e) {
    if (!this.active || this.pointer !== null || e.isPrimary === !1 || e.button > 0) return;
    let cell = this.cell(e, !1);
    cell && (e.preventDefault(), this.pointer = e.pointerId, this.start = cell, this.anchor = this.tap || cell, this.last = cell, this.dragged = !1, this.previous = { draft: this.draft, selected: this.selected, tap: this.tap, notice: this.notice }, this.notice = "", this.keyboard = null, this.surface.setPointerCapture?.(e.pointerId), this.selected = null, this.draft = this.rect(this.anchor, cell), this.paint());
  }
  move(e) {
    if (this.pointer !== e.pointerId) return;
    let c = this.cell(e, !0);
    c.x === this.last.x && c.z === this.last.z || (this.dragged = !0, this.last = c, this.draft = this.rect(this.anchor, c), this.paint());
  }
  releasePointer() {
    let id2 = this.pointer;
    this.pointer = null, id2 !== null && this.surface?.hasPointerCapture?.(id2) && this.surface.releasePointerCapture(id2);
  }
  cancelDrag(e) {
    this.pointer === e.pointerId && (this.releasePointer(), Object.assign(this, this.previous), this.paint());
  }
  up(e) {
    if (this.pointer !== e.pointerId) return;
    let c = this.cell(e, !0), oldTap = this.previous.tap, dragged = this.dragged || c.x !== this.start.x || c.z !== this.start.z;
    this.releasePointer(), this.tap = null, this.extending < 0 && !dragged && !oldTap && this.hit(c) ? (this.selected = this.hit(c), this.kind = this.selected.kind, this.draft = null) : (this.draft = this.rect(this.anchor, c), this.selected = null, this.extending < 0 && !dragged && !oldTap && (this.tap = c)), this.paint();
  }
  key(e) {
    let v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!v && e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    let f = estateFields[this.field || "meadow"], c = this.keyboard ??= { x: 0, z: 0 };
    this.notice = "", v ? (c.x = Math.max(0, Math.min(f.nx - 1, c.x + v[0])), c.z = Math.max(0, Math.min(f.nz - 1, c.z + v[1])), this.tap && (this.selected = null, this.draft = this.rect(this.tap, c))) : this.tap ? (this.selected = null, this.draft = this.rect(this.tap, c), this.tap = null) : this.extending < 0 && this.hit(c) ? (this.selected = this.hit(c), this.kind = this.selected.kind, this.draft = null) : (this.tap = { ...c }, this.selected = null, this.draft = this.rect(c, c)), this.paint();
  }
  commit() {
    if (!(!this.active || this.pointer !== null)) {
      if (this.selected) {
        this.extending = this.pens.indexOf(this.selected), this.draft = { field: this.field, x: this.selected.x, z: this.selected.z, w: this.selected.w, h: this.selected.h }, this.selected = null, this.tap = null, this.paint(), this.surface.focus({ preventScroll: !0 });
        return;
      }
      if (this.draft && Meadow.build(this.game, this.draft, this.kind, this.extending)) {
        this.game.estateFollow === this.field && (this.game.estateFollow = "", this.game.estateWaypoint = null), this.hide(), pt.play("ui_click");
        return;
      }
      this.dirty = !0, this.paint();
    }
  }
  setBox(node, r) {
    if (node.hidden = !r, !r) return;
    let f = estateFields[this.field || "meadow"];
    Object.assign(node.style, { left: r.x / f.nx * 100 + "%", top: r.z / f.nz * 100 + "%", width: r.w / f.nx * 100 + "%", height: r.h / f.nz * 100 + "%" });
  }
  paint() {
    let g = this.game, ru2 = qa() === "ru", idx = ru2 ? 0 : 1, w = (a, b) => ru2 ? a : b, breed = Meadow.breeds[this.kind], p = this.selected, r = p || this.draft;
    this.heading.textContent = w("Разметка загона", "Pen layout"), this.heading.title = w(...estateFields[this.field || "meadow"].name), this.balance.textContent = g.coins.toLocaleString(ru2 ? "ru-RU" : "en-US") + " " + w("мон.", "coins"), this.exit.textContent = "×", this.exit.setAttribute("aria-label", w("К игре", "Back to camp")), this.surface.setAttribute("aria-label", w("План луга. Стрелки перемещают курсор, пробел отмечает углы.", "Meadow plan. Move with the arrow keys and mark corners with Space.")), this.dialog.querySelector(".meadow-species").setAttribute("aria-label", w("Животные в загоне", "Pasture animals"));
    for (let [k, { btn, title, b }] of Object.entries(this.buttons))
      title.textContent = b.title[idx], btn.setAttribute("aria-pressed", String(k === this.kind)), btn.classList.toggle("is-locked", !g.isBuilt(b.gate));
    this.setBox(this.mark, r), this.setBox(this.cursor, this.keyboard ? { ...this.keyboard, w: 1, h: 1 } : null);
    let old = this.pens[this.extending], error = Meadow.check(g, this.draft, this.kind, this.extending);
    this.setBox(this.origin, old), this.mark.classList.toggle("bad", !p && !!this.draft && !!error), this.mark.classList.toggle("owned", !!p);
    let locked = w(this.kind === "deer" ? "Откройте ворота в дубраву" : "Постройте охотничий домик", this.kind === "deer" ? "Open the oak gate" : "Build the hunting lodge");
    if (wild46PenPreview(this, !p && !error && this.extending < 0 ? r : null), this.mark.classList.toggle("at-top", r?.z === 0), this.costRow.hidden = !0, this.markLabel.hidden = !r || !!error && !p, r && (this.markLabel.textContent = r.w + " × " + r.h + " · " + Meadow.capacity(r, this.kind) + " " + w("мест", "slots")), p) {
      let cap = Meadow.capacity(p, p.kind), herd = Meadow.herd(p), ready = Array.from({ length: herd }, (_, i) => estateAnimalReady(p, i)).filter(Boolean).length;
      this.title.textContent = breed.title[idx] + " · " + herd + " / " + cap;
      let next = Meadow.nextArrival(p), recover = Meadow.harvestWait(p);
      this.detail.textContent = w("Готово к сбору: ", "Ready to gather: ") + ready + (recover ? w(" · Следующий сбор через ", " · Next harvest in ") + meadowWaitText(recover) : "") + (next ? w(" · Пополнение через ", " · Next arrival in ") + meadowWaitText(next) : w(" · Стадо выросло", " · Herd at capacity")), this.action.disabled = p.w === estateFields[this.field || "meadow"].nx && p.h === estateFields[this.field || "meadow"].nz, this.action.textContent = w("Расширить загон", "Expand pen");
    } else {
      let dims = r ? r.w + " × " + r.h : "", sizeOk = Meadow.valid(r) && r.w * r.h >= breed.min, heads = sizeOk ? Math.min(Meadow.capacity(r, this.kind), Meadow.founders(r, this.kind) + (old ? Meadow.herd(old) - Meadow.founders(old) : 0)) : 0;
      this.title.textContent = r ? dims + (sizeOk ? " · " + (old ? w("После стройки ", "After building ") : w("При заселении ", "On arrival ")) + heads + w(" из ", " of ") + Meadow.capacity(r, this.kind) : "") : w("Выберите участок", "Choose a plot");
      let msg;
      if (error === "project") msg = w("Сначала закончите текущую стройку.", "Finish the current project first.");
      else if (error === "locked") msg = locked;
      else if (error === "overlap") msg = w("Здесь уже есть загон", "Land already occupied");
      else if (error === "extend") msg = w("Выберите землю за оградой", "Select land beyond the fence");
      else if (r && !sizeOk) msg = this.kind === "deer" ? w("От 2 × 2 и 6 клеток для оленей", "At least 2 × 2 and 6 cells for deer") : w("Минимум 2 × 2 клетки", "At least 2 × 2 cells");
      else if (r) {
        let c = estatePenCost(r, this.kind, old);
        this.costRow.hidden = !1, this.costRow.innerHTML = '<span><i class="wild46-plank"></i>' + c.wood + '</span><span><i class="wild46-coin"></i>' + c.price + "</span>", this.costRow.setAttribute("aria-label", c.wood + " " + w("досок", "planks") + " · " + c.price + " " + w("монет", "coins")), msg = w("Стройка у входа на луг", "Build at the meadow entrance");
      } else msg = w("Проведите от угла до угла", "Drag between two corners");
      this.detail.textContent = msg, this.action.disabled = !!error || this.pointer !== null, this.action.textContent = old ? w("Расширить сюда", "Mark extension") : w("Разметить участок", "Mark the plot");
    }
  }
}, estateFields = {
  meadow: { x: -9, z: 22, nx: 10, nz: 8, cell: 2, post: { x: 6, z: 13.5 }, name: ["Южный луг", "South meadow"], land: [-12, 14, 19.2, 40.8], lane: [4.05, 7.95, 14, 20.4] },
  outfield: { x: -73, z: -17, nx: 10, nz: 8, cell: 2, post: { x: -55.5, z: -26.1 }, name: ["Егерский выгон", "Ranger pasture"], land: [-75, -50.8, -19.3, 1.4], lane: [-57, -54, -26.2, -18.2] },
  nutfield: { x: -122, z: -15, nx: 10, nz: 8, cell: 2, post: { x: -111.5, z: -21.1 }, name: ["Ореховый луг", "Walnut meadow"], land: [-124, -99.8, -17.4, 3.5], lane: [-112.98, -110.02, -21.5, -16.5] }
}, estateFieldValues = Object.values(estateFields), estateOtherFields = estateFieldValues.slice(1);
function estateFieldId(r) {
  return r?.field ?? "meadow";
}
function estateField(r) {
  return estateFields[estateFieldId(r)];
}
function estateFieldEnabled(g, id2) {
  return Meadow.enabled(g) ? id2 === "meadow" ? !0 : id2 === "outfield" ? !!SettlementLogic.info(g).cordonBuilt : id2 === "nutfield" && !!ForestLogic.visual(g)?.stage : !1;
}
function estateFieldPost(g) {
  let h = g.world.hero;
  for (let [id2, f] of Object.entries(estateFields)) if (Math.hypot(h.x - f.post.x, h.z - f.post.z) <= 2.8 && estateFieldEnabled(g, id2)) return id2;
  return null;
}
function estateFieldNear(x, z, margin = 0) {
  for (let f of estateFieldValues) {
    let [a, b, c, d] = f.land;
    if (x >= a - margin && x <= b + margin && z >= c - margin && z <= d + margin) return !0;
  }
  return !1;
}
function estateFieldGround(g) {
  let pens = g.pastures?.pens;
  if (pens?.length) {
    for (let [id2, f] of Object.entries(estateFields))
      if (!(g.world.areas.some((a) => a.id === id2) || !pens.some((p) => estateFieldId(p) === id2) || !estateFieldEnabled(g, id2)))
        for (let [key, [x02, x12, z02, z12]] of [[id2 + "_lane", f.lane], [id2, f.land]]) g.world.areas.push({ id: key, x0: x02, x1: x12, z0: z02, z1: z12 });
  }
}
function estateFieldScenery(view, id2) {
  let f = estateFields[id2], [x02, x12, z02, z12] = f.land, ranger = id2 === "outfield", group = new EstateSceneGroup();
  group.name = id2 + "-grassland", view.root.add(group);
  let soil = new _s({ color: 16777215, polygonOffset: !0, polygonOffsetFactor: -1 });
  soil.onBeforeCompile = (sh2) => {
    sh2.uniforms.fenceSoil211 = { value: campFenceGround211().tex }, sh2.vertexShader = sh2.vertexShader.replace("#include <common>", `#include <common>
varying vec2 grazingPoint;`).replace("#include <begin_vertex>", `#include <begin_vertex>
grazingPoint=(modelMatrix*vec4(position,1.)).xz;`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <common>", `#include <common>
      varying vec2 grazingPoint;uniform sampler2D fenceSoil211;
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

      float pastureSeed(vec2 p){return fract(sin(dot(p,vec2(37.3,88.7)))*43264.31);}
      float pastureNoise(vec2 p){vec2 a=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(pastureSeed(a),pastureSeed(a+vec2(1.,0.)),q.x),mix(pastureSeed(a+vec2(0.,1.)),pastureSeed(a+1.),q.x),q.y);}`).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `vec2 p=grazingPoint;
      float n=.64*pastureNoise(p*.32)+.36*pastureNoise(p*1.6);
      vec3 grass=mix(${ranger ? "vec3(.21,.34,.12),vec3(.43,.53,.20)" : "vec3(.22,.32,.09),vec3(.53,.54,.19)"},n);
      float lane=abs(p.x-(${f.post.x.toFixed(2)})-.64*sin(p.y*.39));
      float worn=(1.-smoothstep(.45,1.45,lane+n*.33))*(1.-smoothstep(${z02.toFixed(2)},${(z02 + 4).toFixed(2)},p.y));

      vec3 soil211=mix(grass,vec3(.46,.34,.20),worn*.84);
      vec3 contact211=fenceCells211(fenceSoil211,p);
      vec3 earth211=mix(vec3(.156,.113,.065),vec3(.341,.265,.151),.56*n+.44*pastureNoise(p*5.30));
      float grain212=pastureNoise(p*15.8);
      earth211*=.76+.42*grain212;
      soil211=mix(soil211,earth211,smoothstep(.045,.52,contact211.g+(n-.5)*.10)*.82);
      soil211*=1.-contact211.r*.36;
      vec4 diffuseColor=vec4(soil211,opacity);`), sh2.fragmentShader = sh2.fragmentShader.replace("#include <shadowmap_pars_fragment>", `#include <shadowmap_pars_fragment>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
vec4 campSoilCubic207(float f){
  float q=1.0-f,ff=f*f,fff=ff*f;
  return vec4(q*q*q, 4.0-6.0*ff+3.0*fff, 1.0+3.0*f+3.0*ff-3.0*fff, fff)/6.0;
}
float campSoilShadow207(sampler2D map, vec2 size, float intensity, float bias, float radius, vec4 coord){
  vec2 p=grazingPoint;
  float bank=smoothstep(14.2,16.0,p.x)*(1.0-smoothstep(26.7,28.6,p.x))
    *smoothstep(-15.8,-14.0,p.y)*(1.0-smoothstep(-2.1,-0.4,p.y));
  float meadow=smoothstep(-13.5,-11.6,p.x)*(1.0-smoothstep(13.6,15.3,p.x))
     *smoothstep(18.0,19.6,p.y)*(1.0-smoothstep(40.6,42.4,p.y));
  float ranger=smoothstep(-76.,-74.,p.x)*(1.0-smoothstep(-51.,-49.5,p.x))
     *smoothstep(-20.4,-18.8,p.y)*(1.0-smoothstep(1.,2.8,p.y));
  float nuts=smoothstep(-126.,-123.6,p.x)*(1.0-smoothstep(-100.,-98.4,p.x))
     *smoothstep(-19.,-17.0,p.y)*(1.0-smoothstep(3.0,4.8,p.y));
  bank=max(max(bank,meadow),max(ranger,nuts));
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
  }, soil.customProgramCacheKey = () => id2 + "-pasture";
  let floor = ([a, b, c, d]) => {
    let n = new Ft(new Zi(b - a, d - c).rotateX(-Math.PI / 2), soil);
    n.position.set((a + b) / 2, 9e-3, (c + d) / 2), n.receiveShadow = !0, group.add(n);
  };
  floor(f.land), floor([f.lane[0], f.lane[1], f.lane[2], z02]);
  let seed = ranger ? 1447 : 5883, rand = () => (seed = seed * 16807 % 2147483647) / 2147483647, flowers = [], saplings = [], bush = [], fringe = [];
  for (let i = 0; i < 67; i++) {
    let p = { x: x02 + 1 + rand() * (x12 - x02 - 2), z: z02 + 0.8 + rand() * (z12 - z02 - 2), rot: rand() * 6.28, s: 0.47 + 0.63 * rand() };
    i % 12 === 0 ? saplings.push({ ...p, s: 0.43 }) : i % 7 === 0 ? bush.push(p) : flowers.push(p);
  }
  for (let i = 0; i < 19; i++) {
    let x3 = i % 3 === 0 ? x02 - 1.45 : i % 3 === 1 ? x12 + 1.6 : x02 + rand() * (x12 - x02), z3 = i % 3 < 2 ? z02 + 2 + rand() * (z12 - z02 - 3) : z12 + 1.6;
    fringe.push({ x: x3, z: z3, rot: rand() * 6.28, s: 0.61 + rand() * 0.42 });
  }
  group.add(Zu(fringe, id2 + "-fringe"));
  let blooms = new ze(meadowSpray(), new _s({ vertexColors: !0, side: oi }), flowers.length);
  for (let [mesh, items] of [[blooms, flowers], [Xu(bush), bush], [Zu(saplings, id2 + "-saplings"), saplings]])
    group.add(mesh), view.decor.push({ mesh, items });
  let gate = new MeadowTimber(!0), x = f.post.x, z = f.post.z;
  for (let sign of [-1, 1])
    gate.post(x + sign * 1.63, z, 1.34, 0, !0), gate.pole([x + sign * 1.64, 1.17, z], [x + sign * 2.5, 0.88, z + 0.28], 0.083, 0.086, "#95704d", 7), gate.post(x + sign * 2.5, z + 0.28, 0.97, 1, !0);
  return gate.pole([x - 1.94, 1.11, z], [x - 1.39, 1.11, z], 0.12, 0.12, ranger ? "#70917f" : "#c08b52", 6), group.add(gate.mesh()), view.clearDecor(), group;
}
var estateTimberStake = { x: -41.9, z: -38.55 }, estateTimberDock = { x: -38.7, z: -40.7 }, estateTimberStages = [
  { name: ["Сортировочная эстакада", "Sorting deck"], cost: { beams: 12, brackets: 4, coins: 900 }, ms: 0 },
  { name: ["Вторая пильная рама", "Second saw frame"], cost: { beams: 20, brackets: 8, plank_birch: 6, coins: 2400 }, ms: 2 * 36e5 },
  { name: ["Погрузочный кран", "Loading crane"], cost: { beams: 28, brackets: 12, leather: 6, coins: 5200 }, ms: 6 * 36e5 },
  { name: ["Первая сушильная секция", "First drying bay"], cost: { beams: 24, brackets: 8, plank_birch: 12, coins: 4800 }, ms: 12 * 36e5 },
  { name: ["Вторая сушильная секция", "Second drying bay"], cost: { beams: 32, brackets: 12, plank_birch: 16, coins: 7200 }, ms: 24 * 36e5 },
  { name: ["Третья сушильная секция", "Third drying bay"], cost: { beams: 40, brackets: 16, plank_birch: 20, coins: 9600 }, ms: 48 * 36e5 }
], estateTimberOrders = [
  { name: ["Строевой лес", "Construction timber"], items: { plank_pine: 6, plank_spruce: 2 }, minutes: 20, coins: 480 },
  { name: ["Мебельные заготовки", "Furniture blanks"], items: { plank: 10 }, minutes: 38, coins: 920 },
  { name: ["Пролёты для моста", "Bridge spans"], items: { plank_spruce: 8, plank_oak: 6, ingot: 2 }, minutes: 65, coins: 1780 }
];
function estateTimberKeys58(order) {
  let items = estateTimberOrders[order].items;
  return items.plank ? campWoodKinds38 : Object.keys(items);
}
function estateTimberCount58(stock, item) {
  return item === "plank" ? campWoodKinds38.reduce((sum, id2) => sum + (stock[id2] || 0), 0) : stock[item] || 0;
}
function estateTimberMaterials58(order, stock) {
  return Object.entries(estateTimberOrders[order].items).map(([id2, n]) => estateItem(id2) + " " + estateTimberCount58(stock, id2) + "/" + n).join(" · ");
}
function estateTimberStock58(order, raw) {
  let items = estateTimberOrders[order].items, stock = {}, left = items.plank || 0;
  for (let item of estateTimberKeys58(order)) {
    let qty = raw?.[item];
    if (!Number.isFinite(qty) || qty < 1) continue;
    let kept = Math.min(Math.floor(qty), items.plank ? left : items[item]);
    kept && (stock[item] = kept, items.plank && (left -= kept));
  }
  return stock;
}
function estateTimberMix58(order, raw) {
  if (!estateTimberOrders[order].items.plank) return null;
  let stock = estateTimberStock58(order, raw);
  return estateTimberPacked(order, stock) ? stock : null;
}
function estateTimberFlexible58(intake, item) {
  return !!intake && !!estateTimberOrders[intake.order].items.plank && campWoodKinds38.includes(item);
}
function estateTimberHeld58(g, item) {
  let contract = campRiverHeld(g, item), m = g.merchant, merchant = m?.state === "wait" && m.item === item && m.got > 0 ? m.need - m.got : 0;
  return contract + Math.max(0, merchant);
}
function estateTimberShelf58(g, pad, item) {
  let pledged = Math.max(0, estateTimberHeld58(g, item) - g.bagCount(item));
  return Math.max(0, Math.min(CampStock.forWork(g, pad, item), CampStock.free(g, pad, item) - pledged));
}
function estateTimberInbound58(g, item, except = null) {
  return estateTimberFlexible58(estateTimberIntake(g), item) ? campWoodKinds38.reduce((n, id2) => n + estateInbound(g, "@timber", id2, except), 0) : estateInbound(g, "@timber", item, except);
}
function estateTimberCart58(g, item, intake) {
  return estateTimberFlexible58(intake, item) ? campWoodKinds38.reduce((n, id2) => n + estateTransferReserved(g, id2, intake), 0) : estateTransferReserved(g, item, intake);
}
function estateTimberFetch58(claims) {
  let n = 0;
  for (let [w, qty] of claims.amounts) w.estateJob?.dest === "@timber" && campWoodKinds38.includes(w.estateJob.item) && (n += qty);
  return n;
}
function estateTimberWorks58(g) {
  let need = {}, add = (key, n) => {
    n > 0 && (key === "plank" || campWoodKinds38.includes(key)) && (need[key] = (need[key] || 0) + n);
  };
  for (let build of g.builds.values())
    if (build.state === "holo" && !(build.id !== g.journeySite && !build.paidCoins && !Object.values(build.paidItems || {}).some(Boolean)))
      for (let [key, n] of Object.entries(g.remaining(build.id).items)) add(key, n);
  for (let site of [estateTimberSite(g), estateBufferSite(g), estateProjectSite(g, "cordon"), estateProjectSite(g, "mill")])
    if (!(!site || site.deadline || !Object.keys(site.cost).some((key) => site.paid[site.fields[key] || key] > 0)))
      for (let key of Object.keys(site.cost)) add(key, estateSiteDue(site, key));
  let project = g.pastures?.project;
  return project && add("plank", project.wood - project.paidWood), need;
}
function estateTimberPackFree58(g, item, need) {
  let spare = (id2) => CampStock.count(g, id2) + g.bagCount(id2) - estateTimberHeld58(g, id2) - (need[id2] || 0);
  return spare(item) > 0 && (!need.plank || campWoodKinds38.reduce((sum, id2) => sum + Math.max(0, spare(id2)), 0) > need.plank);
}
function estateTimberBag58(g, item, visit = {}) {
  let intake = estateTimberIntake(g);
  if (!estateTimberFlexible58(intake, item))
    return estateTimberRoom(g, item) ? campWoodKinds38.includes(item) ? (visit.works ??= estateTimberWorks58(g), campPlankBagQty59(g, item, null, visit.works) > 0) : !0 : !1;
  if (campYardBagFree38(g, item) < 1 || g.bagCount(item) <= estateTimberHeld58(g, item)) return !1;
  if (visit.room === void 0) {
    let beforeFetch = estateTransferRoom(g, item) - estateTimberInbound58(g, item);
    visit.room = beforeFetch > 0 ? beforeFetch - estateTimberFetch58(estateFetchClaims(g.workers)) : 0;
  }
  return visit.room <= 0 ? !1 : (visit.works ??= estateTimberWorks58(g), estateTimberPackFree58(g, item, visit.works));
}
function estateTimberBagSlot58(g) {
  let visit = {};
  for (let item of new Set(g.bag)) if (estateTimberBag58(g, item, visit)) return g.bag.indexOf(item);
  return -1;
}
function estateTimberAllocation58(g, intake) {
  let pad = g.pads.get("saw_out"), saw = g.pads.get("saw_in"), store = g.pads.get("pad_wood"), rows = campWoodKinds38.map((item) => {
    let bag = g.bagCount(item), spareBag = Math.max(0, Math.min(campYardBagFree38(g, item), bag - estateTimberHeld58(g, item))), log = ns[item], queued = saw?.stock.filter((x) => x === log).length || 0;
    return { item, free: estateTimberShelf58(g, pad, item) + spareBag, queued, logs: CampStock.free(g, store, log) };
  }), room = estateTimberRoom(g, campWoodKinds38[0]), left = Math.max(0, room - estateTimberCart58(g, campWoodKinds38[0], intake) - estateTimberInbound58(g, campWoodKinds38[0])), allocation = {};
  rows.sort((a, b) => b.free - a.free);
  for (let row of rows) {
    let n = Math.min(left, row.free);
    n && (allocation[row.item] = n, left -= n);
  }
  if (left) {
    rows.sort((a, b) => b.queued - a.queued || b.logs - a.logs);
    let row = rows[0];
    allocation[row.item] = (allocation[row.item] || 0) + left;
  }
  return allocation;
}
function estateTimberDemand58(g, item) {
  let intake = estateTimberIntake(g);
  return estateTimberFlexible58(intake, item) ? estateTimberAllocation58(g, intake)[item] || 0 : estateTimberRoom(g, item);
}
function estateQuestBase58(g, record) {
  let base = Number.isFinite(record.base) ? record.base : 0;
  return record.kind !== "sellPlanks" || record.allWoods58 === !0 ? base : base + (g.stats.soldBy.plank_spruce || 0) + (g.stats.soldBy.plank_oak || 0);
}
function estateTimberRestore(g, raw = {}, defer = !1) {
  raw = raw || {};
  let count = (v, limit) => Number.isFinite(v) ? Math.min(limit, Math.max(0, Math.floor(v))) : 0, level = count(raw.level, 3), cycle = count(raw.cycle, 1e9), order = count(raw.order, Math.max(0, level - 1)), next = Number.isInteger(raw.next) && raw.next >= 0 && raw.next < level ? raw.next : -1, racks = level === 3 ? count(raw.racks, 3) : 0, d = g.timber = {
    level,
    racks,
    drying: [],
    cycle,
    order,
    next,
    stock: {},
    paid: {},
    bank: count(raw.bank, 1e12),
    finish: 0,
    build: 0,
    buffer: estateBufferRead(raw.buffer, level, racks)
  };
  if (d.stock = estateTimberStock58(order, raw.stock), d.wood58 = raw.finish ? estateTimberMix58(order, raw.wood58) : null, Array.isArray(raw.drying)) for (let lot of raw.drying.slice(0, 12)) {
    if (d.drying.length === racks) break;
    if (!lot || !Number.isInteger(lot.order) || lot.order < 0 || lot.order >= level) continue;
    let finish = count(lot.finish, meadowNow() + estateTimberOrders[lot.order].minutes * 6e4);
    if (!finish) continue;
    let bay = Number.isInteger(lot.bay) && lot.bay >= 0 && lot.bay < racks && !d.drying.some((other) => other.bay === lot.bay) ? lot.bay : estateTimberFreeBay(d);
    d.drying.push({ order: lot.order, finish, bay, wood58: estateTimberMix58(lot.order, lot.wood58) });
  }
  let stage = estateTimberStages[level + racks];
  if (stage) for (let [k, v] of Object.entries(stage.cost)) d.paid[k] = count(raw.paid?.[k], v);
  level && (d.finish = count(raw.finish, meadowNow() + estateTimberOrders[order].minutes * 6e4)), stage?.ms && estateTimberFunded(d) && (d.build = count(raw.build, meadowNow() + stage.ms));
  let before = estateTimberMilestones(d);
  d.level && estateTimberOpen(g), d.buffer.built && estateBufferGround(g), defer || estateTimberSettle(g);
  let after = estateTimberMilestones(d);
  defer || after.built !== before.built || after.shipped !== before.shipped || after.buffer !== before.buffer ? g.estateTimberOnLoad = before : delete g.estateTimberOnLoad;
}
function estateTimberMilestones(d) {
  return { built: (d?.level || 0) + (d?.racks || 0), shipped: d?.cycle || 0, buffer: !!d?.buffer?.built };
}
function estateTimberSave(g) {
  let d = g.timber;
  if (!d) return null;
  let buffer = d.buffer ? { ...d.buffer, paid: { ...d.buffer.paid }, stock: { ...d.buffer.stock } } : null;
  return { level: d.level, racks: d.racks, drying: d.drying.map((lot) => ({ ...lot })), cycle: d.cycle, order: d.order, next: d.next, stock: { ...d.stock }, wood58: d.wood58 ? { ...d.wood58 } : null, paid: { ...d.paid }, bank: d.bank, finish: d.finish, build: d.build, buffer };
}
function estateExtraHands(g) {
  return g.timber?.level === 3 ? 2 : g.timber?.level ? 1 : 0;
}
function estateTimberEligible(g) {
  let d = RiverLogic.siteState(g);
  return d?.stage === 5 && d.delivered >= 1;
}
function estateTimberOpen(g) {
  g.world.areas.some((a) => a.id === "timber_quay") || g.world.areas.push({ id: "timber_quay", x0: -46.1, x1: -35.9, z0: -44.05, z1: -38.6 });
  let w = g.world;
  for (let i = w.timberSolids || 0; i < g.timber.level; i++) {
    let blocks = [
      [[-44.48, -42.45, 0.91], [-38.32, -39.84, 0.35]],
      [[-42.5, -42.38, 0.53], [-41.72, -42.38, 0.54], [-40.9, -42.38, 0.55]],
      [[-39.78, -41.79, 0.18], [-39.78, -43.32, 0.18], [-36.6, -41.79, 0.18], [-36.6, -43.32, 0.18]]
    ][i];
    for (let [x, z, r] of blocks) w.addObstacle({ x, z, r });
  }
  if (w.timberSolids = g.timber.level, !w.riverStockShed && g.timber.level) {
    let { x, z } = estateRiverStockAt;
    for (let offset of [-1.51, -0.51, 0.51, 1.51]) w.addObstacle({ x: x + offset, z, r: 0.6 });
    w.riverStockShed = !0;
  }
  for (let i = w.timberBays || 0; i < g.timber.racks; i++)
    for (let offset of [-0.45, 0.45]) w.addObstacle({ x: -45.17 + i * 1.87 + offset, z: -39.52, r: 0.4 });
  w.timberBays = g.timber.racks, g.workers && g.workers.sync();
}
function estateTimberFunded(d) {
  let stage = estateTimberStages[d.level + d.racks];
  return stage && Object.entries(stage.cost).every(([k, v]) => (d.paid[k] || 0) >= v);
}
function estateTimberSite(g) {
  let d = g.timber, stage = d && estateTimberStages[d.level + d.racks];
  return !stage || !estateTimberEligible(g) ? null : { id: "timber", stage: d.level + d.racks, at: estateTimberStake, cost: stage.cost, fields: {}, paid: d.paid, deadline: d.build, duration: stage.ms };
}
function estateTimberFinishLevel(g) {
  let d = g.timber;
  d.level < 3 ? (d.level++, !d.finish && d.next < 0 && !Object.values(d.stock).some(Boolean) && (d.order = d.level - 1)) : d.racks++, d.build = 0, d.paid = {}, estateTimberOpen(g), g.estateCommitted = !0, g.events.push({ type: "penBuilt", at: estateTimberStake });
}
function estateTimberSelectedNext(d, buffer = !1) {
  return d.next >= 0 && d.next < d.level ? d.next : (d.cycle + d.drying.length + Number(buffer)) % d.level;
}
function estateTimberPacked(order, stock) {
  let items = estateTimberOrders[order].items;
  for (let item in items) if (estateTimberCount58(stock, item) < items[item]) return !1;
  return !0;
}
function estateTimberCompleteDeck(d, at) {
  d.wood58 = estateTimberMix58(d.order, d.stock), d.stock = {}, d.finish = at + estateTimberOrders[d.order].minutes * 6e4;
}
function estateTimberNext(d, at) {
  let buffer = d.buffer;
  if (d.finish = 0, d.wood58 = null, buffer?.built && buffer.order >= 0) {
    d.order = buffer.order, d.stock = buffer.stock, buffer.order = -1, buffer.stock = {}, estateTimberPacked(d.order, d.stock) && estateTimberCompleteDeck(d, at);
    return;
  }
  d.order = estateTimberSelectedNext(d), d.next = -1, d.stock = {};
}
function estateTimberFreeBay(d) {
  for (let bay = 0; bay < d.racks; bay++) if (!d.drying.some((lot) => lot.bay === bay)) return bay;
  return -1;
}
function estateTimberUseBay(d, at) {
  for (; d.finish && d.drying.length < d.racks; ) {
    let bay = estateTimberFreeBay(d);
    if (bay < 0) return;
    d.drying.push({ order: d.order, finish: d.finish, bay, wood58: d.wood58 }), estateTimberNext(d, at);
  }
}
function estateTimberDeadline(d) {
  let at = Math.min(d.build || 1 / 0, d.buffer?.build || 1 / 0, d.finish || 1 / 0);
  for (let lot of d.drying) lot.finish < at && (at = lot.finish);
  return at;
}
function estateTimberSettle(g, now = meadowNow()) {
  let d = g.timber;
  if (d) {
    for (let at = estateTimberDeadline(d); at <= now; at = estateTimberDeadline(d)) {
      d.build && d.build === at && estateTimberFinishLevel(g), estateBufferFinish(g, at);
      for (let i = d.drying.length - 1; i >= 0; i--) {
        let lot = d.drying[i];
        lot.finish === at && (d.bank += estateTimberOrders[lot.order].coins, d.cycle++, d.drying.splice(i, 1), g.estateCommitted = !0);
      }
      d.finish && d.finish === at && (d.bank += estateTimberOrders[d.order].coins, d.cycle++, estateTimberNext(d, at), g.estateCommitted = !0), estateTimberUseBay(d, at);
    }
    estateTimberUseBay(d, now);
  }
}
function estateTimberIntake(g) {
  let d = g.timber;
  if (!d?.level) return null;
  if (!d.finish) return { order: d.order, stock: d.stock, kind: "deck" };
  let buffer = d.buffer;
  if (!buffer?.built) return null;
  let order = buffer.order >= 0 ? buffer.order : estateTimberSelectedNext(d, !0);
  return estateTimberPacked(order, buffer.stock) ? null : { order, stock: buffer.stock, kind: "buffer" };
}
function estateTimberRoom(g, item) {
  let intake = estateTimberIntake(g);
  if (!intake) return 0;
  let items = estateTimberOrders[intake.order].items, key = estateTimberFlexible58(intake, item) ? "plank" : item;
  return key === "plank" && item === key ? 0 : Object.hasOwn(items, key) ? Math.max(0, items[key] - estateTimberCount58(intake.stock, key)) : 0;
}
function estateTimberReceive(g, item, at = meadowNow()) {
  let intake = estateTimberIntake(g);
  if (!intake || !estateTimberRoom(g, item)) return !1;
  let d = g.timber;
  return intake.stock[item] = (intake.stock[item] || 0) + 1, g.estateCommitted = !0, intake.kind === "buffer" ? (d.buffer.order < 0 && (d.buffer.order = intake.order, d.next = -1), g.estateCommitted = !0) : (g.estateTimberWorkAt = g.time, estateTimberPacked(d.order, d.stock) && (estateTimberCompleteDeck(d, at), estateTimberUseBay(d, at), g.estateCommitted = !0)), !0;
}
function estateTimberTick(g, dt) {
  let d = g.timber;
  if (!d || !(dt > 0)) return;
  estateTimberSettle(g);
  let h = g.world.hero;
  if (g.heroLocked() || HarborLogic.sailing(g) || h.speed > 0.4) {
    g.timberStand = g.timberWork = 0;
    return;
  }
  if (Math.hypot(h.x - estateTimberStake.x, h.z - estateTimberStake.z) < 1.28) {
    let site = estateTimberSite(g);
    site && !d.build && (g.timberStand = (g.timberStand || 0) + dt, g.timberWork = (g.timberWork || 0) + dt, g.timberStand >= B.holo.standDelay && g.timberWork >= B.holo.itemGap && (estateFund(g, site, Math.min(0.36, g.timberWork)), g.timberWork = 0, estateTimberFunded(d) && (site.duration ? (d.build = meadowNow() + site.duration, g.estateCommitted = !0) : estateTimberFinishLevel(g))));
  } else g.timberStand = g.timberWork = 0;
  if (!d.level) return;
  let atScales = Math.hypot(h.x - estateTimberDock.x, h.z - estateTimberDock.z) <= 1.4;
  atScales && d.bank && (g.coins += d.bank, g.stats.earned += d.bank, d.bank = 0, g.estateCommitted = !0, g.events.push({ type: "timberCash", at: estateTimberDock }), pt.play("coin"));
  let intake = estateTimberIntake(g), drop = intake?.kind === "buffer" ? estateBufferStake : estateTimberDock;
  if (!intake || (intake.kind === "buffer" ? Math.hypot(h.x - drop.x, h.z - drop.z) > 1.3 : !atScales) || (g.timberUnload = (g.timberUnload || 0) - dt) > 0) return;
  g.timberUnload = 0.18;
  let slot = estateTimberBagSlot58(g);
  if (slot >= 0) {
    let item = g.bag[slot];
    estateTimberReceive(g, item) && (g.bag.splice(slot, 1), g.events.push({ type: "sitePayment", at: drop, key: item, unit: { slot, item } }));
  }
}
function estateTimberInfo(g) {
  let w = estateWords, d = g.timber || { level: 0, racks: 0, stock: {}, paid: {}, order: 0 }, stage = estateTimberStages[d.level + d.racks], o = estateTimberOrders[d.order], at = d.bank ? estateTimberDock : stage ? estateTimberStake : estateTimberDock, progress = "";
  return stage && (progress = Object.entries(stage.cost).map(([k, v]) => estateItem(k) + " " + (d.paid[k] || 0) + "/" + v).join(" · ")), d.build && (progress = w("До открытия ", "Opens in ") + meadowWaitText(Math.max(0, (d.build - meadowNow()) / 1e3))), {
    target: at,
    objective: d.bank ? w("Заберите выручку у весов", "Collect earnings at the scales") : w(...stage ? stage.name : o.name),
    progressText: progress,
    detail: stage && d.level === 3 ? w("Ещё одна партия сможет сохнуть одновременно. Всего мест после стройки — ", "Dry one more shipment at the same time. Capacity after construction: ") + (d.racks + 2) : stage ? [w("Носильщик и первые лесоматериалы на продажу.", "A porter and the first timber shipments."), w("Распил балок ускорится в полтора раза. Откроются мебельные заготовки.", "Cut beams 50% faster and unlock furniture blanks."), w("Второй носильщик и отгрузка мостовых пролётов.", "A second porter and bridge-span shipments.")][d.level] : w("Рабочие снабжают двор со складов лагеря.", "Workers supply the yard from camp stores.")
  };
}
function estateTimberStatus(g) {
  let w = estateWords, d = g.timber;
  if (!d?.level) return "";
  let o = estateTimberOrders[d.order], cargo = estateTimberMaterials58(d.order, d.stock), intake = estateTimberIntake(g), carried = estateTimberKeys58(intake?.order ?? d.order).map((item) => [item, estateInbound(g, "@timber", item)]).filter(([, n]) => n > 0).map(([item, n]) => estateItem(item) + " × " + n).join(" · ");
  return w(...o.name) + " · " + o.coins + w(" мон.", " coins") + " · " + (d.finish ? w("отгрузка через ", "dispatch in ") + meadowWaitText(Math.max(0, (d.finish - meadowNow()) / 1e3)) : cargo) + (carried ? w(". Носильщики везут · ", ". Porters bringing · ") + carried : "") + (estateTransferEnRoute(g) ? ". " + estateTransferStatus(g) : "") + (d.racks ? w(". Занято мест для сушки: ", ". Drying spaces in use: ") + (d.drying.length + +!!d.finish) + "/" + (d.racks + 1) + (d.drying.length ? w(" · ближайшая отгрузка через ", " · next dispatch in ") + meadowWaitText(Math.max(0, (Math.min(...d.drying.map((lot) => lot.finish), d.finish || 1 / 0) - meadowNow()) / 1e3)) : "") : "") + (d.finish && d.buffer?.built ? w(". Сборочный навес · ", ". Staging shed · ") + estateBufferStatus(g) : "") + (d.bank ? w(". У весов ", ". At the scales ") + d.bank + w(" мон.", " coins") : "");
}
var EstateTimberView = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.clock = 0;
  }
  async load() {
    this.loading = !0;
    try {
      let glb = await trailModel("TimberQuay"), root = new EstateSceneGroup();
      root.name = "river-timber-quay", this.parts = {};
      let model = glb.scene.clone(!0);
      model.traverse((n) => {
        n.isMesh && (n.castShadow = n.receiveShadow = !0, this.parts[n.name] = n);
      }), root.add(model), this.stack = this.parts.board_stack, this.stack.position.set(-3.49, 0.55, -1.08), this.stacks = [this.stack];
      for (let i = 1; i < 3; i++) {
        let p = this.stack.clone();
        p.position.y += i * 0.54, root.add(p), this.stacks.push(p);
      }
      this.bays = [];
      for (let i = 0; i < 3; i++) {
        let frame = i ? this.parts.airing_rack.clone() : this.parts.airing_rack;
        i && (frame.position.x += 1.87 * i, root.add(frame));
        let load = this.stack.clone();
        load.position.set(frame.position.x, 0.36, frame.position.z), root.add(load), this.bays.push({ frame, load });
      }
      this.hook = this.parts.slung_timbers, this.sled = this.parts.feeding_cant, this.fly = this.parts.belt_flywheel, this.blade = this.parts.reciprocating_blade, this.trolley = this.parts.crane_trolley, this.rope = this.parts.crane_fall, this.takings = new EstateSceneGroup();
      for (let i = 0; i < 9; i++) {
        let coin = Ke(0.074, 0.077, 0.034, "#d3a449", 12), column = i % 3;
        coin.position.set(2.48 + 0.13 * column, 0.22 + 0.034 * Math.floor(i / 3), 1.72 + (column === 1 ? 0.06 : 0)), this.takings.add(coin);
      }
      Kr(this.takings, { ns: "timber-receipts", minGroup: 2 }), root.add(this.takings), this.chips = new ze(new qi(0.04, 0).scale(0.78, 0.37, 1.36), pn("#d5ac74"), 12), this.chips.frustumCulled = !1, this.dummy = new Xt(), root.add(this.chips), root.position.set(-41, 5e-3, -41.39), this.root = root, this.stage.scene.add(root), this.update(0);
    } catch (err) {
      console.warn("Timber quay", err), this.retry = this.clock + 8;
    } finally {
      this.loading = !1;
    }
  }
  update(dt) {
    let d = this.g.timber, h = this.g.world.hero, near = !!d?.level && Math.abs(h.x + 41) < 25 && Math.abs(h.z + 41) < 23;
    if (this.clock += dt, this.root && (this.root.visible = near), !near) return;
    if (!this.root) {
      !this.loading && this.clock >= (this.retry || 0) && this.load();
      return;
    }
    let saw = d.level >= 2, crane = d.level >= 3;
    this.takings.visible = d.bank > 0;
    for (let n of [this.parts.frame_house, this.blade, this.fly, this.sled]) n.visible = saw;
    for (let n of [this.parts.crane_gantry, this.trolley, this.rope, this.hook]) n.visible = crane;
    let items = Object.values(d.stock).reduce((a, b) => a + b, 0), tagged = campYardStack58(this.root, this.stack, d.order === 1 ? d.finish ? d.wood58 : d.stock : null, !0);
    this.stacks.forEach((m, i) => m.visible = !tagged && i < (d.finish ? 2 : Math.ceil(items / 4)));
    let occupied = 0;
    for (let lot of d.drying) occupied |= 1 << lot.bay;
    for (let i = 0; i < this.bays.length; i++) {
      let slot = this.bays[i], lot = d.drying.find((l) => l.bay === i);
      slot.frame.visible = i < d.racks, slot.load.visible = !campYardStack58(this.root, slot.load, lot?.wood58) && !!(occupied & 1 << i);
    }
    let active = this.g.time - (this.g.estateTimberWorkAt ?? -1 / 0) < 5.5, step = Math.min(dt, 0.08);
    this.speed = (this.speed || 0) + (Number(active) - (this.speed || 0)) * (1 - Math.exp(-step * 4));
    let v = this.speed;
    if (this.turn = (this.turn || 0) + step * v * 9, saw) {
      let angle = this.turn;
      this.fly.rotation.z = -angle, this.blade.position.y = 1.39 + 0.143 * Math.sin(angle), this.sled.position.x = -0.9 + 0.52 * Math.sin(angle * 0.066), this.sled.visible = active || items > 0, this.chips.count = active && v > 0.25 ? 12 : 0;
      for (let i = 0; i < this.chips.count; i++) {
        let age = (angle * 0.14 + i * 0.61803) % 1, fly = age * 0.37, a = i * 2.3999;
        this.dummy.position.set(-0.49 + Math.cos(a) * fly, 0.99 + fly * 1.43 - 4.905 * fly * fly, -1 + Math.sin(a) * fly), this.dummy.rotation.set(i + age * 5, a, age * 7), this.dummy.scale.setScalar((1 - age) * 0.78), this.dummy.updateMatrix(), this.chips.setMatrixAt(i, this.dummy.matrix);
      }
      this.chips.count && (this.chips.instanceMatrix.needsUpdate = !0);
    } else this.chips.count = 0;
    if (crane) {
      let phase = this.turn * 0.046 % (2 * Math.PI), travel = Math.cos(phase), x = 2.76 + 0.71 * travel, vel = -0.71 * Math.sin(phase) * 0.414 * v;
      this.swingV = (this.swingV || 0) + (-13 * (this.swing || 0) - 3.6 * (this.swingV || 0) - (vel - (this.velocity || 0)) / Math.max(step, 0.016)) * step, this.swing = Math.max(-0.16, Math.min(0.16, (this.swing || 0) + this.swingV * step)), this.velocity = vel;
      let lift = 0.57 + 0.34 * (1 - travel * travel);
      this.hook.visible = active;
      let end = active ? lift + 0.46 : 0.72, len = 2.73 - end, ang = this.swing;
      this.trolley.position.x = x, this.rope.position.x = x, this.rope.scale.y = len, this.rope.rotation.z = ang, this.hook.position.set(x + Math.sin(ang) * len, 2.73 - Math.cos(ang) * len - 0.46, -1.12), this.hook.rotation.z = ang;
    }
  }
}, estateBufferStake = { x: -40.9, z: -33.3 }, estateBufferCost = { beams: 22, brackets: 8, plank_birch: 12, coins: 3200 }, estateBufferHours = 6 * 36e5;
function estateBufferRead(raw, level, racks) {
  let buffer = { built: !1, build: 0, paid: {}, order: -1, stock: {} };
  if (level !== 3 || !racks || !raw || typeof raw != "object") return buffer;
  if (raw.built === !0) {
    buffer.built = !0;
    let order = raw.order;
    if (!Number.isInteger(order) || order < 0 || order >= level) return buffer;
    buffer.stock = estateTimberStock58(order, raw.stock), Object.keys(buffer.stock).length && (buffer.order = order);
  } else {
    for (let [item, qty] of Object.entries(estateBufferCost)) {
      let contributed = raw.paid?.[item];
      Number.isFinite(contributed) && contributed >= 1 && (buffer.paid[item] = Math.min(qty, Math.floor(contributed)));
    }
    estateBufferFunded(buffer) && Number.isFinite(raw.build) && (buffer.build = Math.max(0, Math.min(raw.build, meadowNow() + estateBufferHours)));
  }
  return buffer;
}
function estateBufferFunded(buffer) {
  return Object.entries(estateBufferCost).every(([item, qty]) => (buffer.paid[item] || 0) >= qty);
}
function estateBufferSite(g) {
  let d = g.timber, buffer = d?.buffer;
  return d?.level !== 3 || !d.racks || !g.estateTransfer?.built || !buffer || buffer.built ? null : { id: "buffer", stage: 0, at: estateBufferStake, cost: estateBufferCost, fields: {}, paid: buffer.paid, deadline: buffer.build, duration: estateBufferHours };
}
function estateBufferFinish(g, now = meadowNow()) {
  let buffer = g.timber?.buffer;
  return !buffer?.build || buffer.build > now ? !1 : (buffer.built = !0, buffer.paid = {}, buffer.build = 0, estateBufferGround(g), g.events.push({ type: "penBuilt", at: estateBufferStake }), g.estateCommitted = !0, !0);
}
function estateBufferTick(g, dt) {
  if (!(dt > 0)) return;
  let site = estateBufferSite(g);
  if (!site || site.deadline) return;
  let h = g.world.hero;
  if (g.heroLocked() || HarborLogic.sailing(g) || h.speed > 0.38 || Math.hypot(h.x - site.at.x, h.z - site.at.z) > 1.12) {
    g.bufferStand = g.bufferPay = 0;
    return;
  }
  g.bufferStand = (g.bufferStand || 0) + dt, g.bufferPay = (g.bufferPay || 0) + dt, !(g.bufferStand < B.holo.standDelay || g.bufferPay < B.holo.itemGap) && (estateFund(g, site, Math.min(0.34, g.bufferPay)), g.bufferPay = 0, estateBufferFunded(g.timber.buffer) && (g.timber.buffer.build = meadowNow() + estateBufferHours, g.estateCommitted = !0));
}
function estateBufferInfo(g) {
  let buffer = g.timber?.buffer, w = estateWords;
  return {
    target: estateBufferStake,
    objective: buffer?.built ? w("Навес собирает следующую партию", "The shed stages the next shipment") : buffer?.build ? w("Идёт строительство", "Under construction") : w("Внесите материалы у метки за двором", "Contribute at the site behind the yard"),
    progressText: buffer?.build ? meadowWaitText(Math.max(0, (buffer.build - meadowNow()) / 1e3)) : ""
  };
}
function estateBufferStatus(g) {
  let d = g.timber, buffer = d?.buffer, w = estateWords;
  if (!buffer?.built) return "";
  if (!d.finish) return w("Навес свободен. Он понадобится, когда заполнится сушка.", "The shed is clear. It is used when drying space fills up.");
  let index = buffer.order >= 0 ? buffer.order : estateTimberSelectedNext(d, !0), order = estateTimberOrders[index], done = estateTimberPacked(index, buffer.stock);
  return w(...order.name) + " · " + (done ? w("Собрано. Ждёт места на сушке.", "Packed. Waiting for a drying space.") : estateTimberMaterials58(index, buffer.stock));
}
var estateBufferAt = { x: -40.9, z: -34.73 };
function estateBufferGround(g) {
  let world = g.world;
  if (!world.estateBufferSolids) {
    for (let offset of [-1.02, 0, 1.02]) world.addObstacle({ x: estateBufferAt.x + offset, z: estateBufferAt.z, r: 0.43 });
    world.estateBufferSolids = !0;
  }
}
var EstateBufferView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.clock = 0;
  }
  async load() {
    this.loading = !0;
    try {
      let asset = await trailModel("TimberBuffer"), root = new EstateSceneGroup();
      root.name = "timber-assembly-shelter";
      let copy = (name) => {
        let mesh = asset.scene.getObjectByName(name).clone();
        return mesh.castShadow = mesh.receiveShadow = !0, mesh;
      };
      this.boards = copy("buffer_boards"), this.metal = copy("buffer_ingots"), root.add(copy("buffer_shelter"), this.boards, this.metal), root.position.set(estateBufferAt.x, 0.023, estateBufferAt.z), this.root = root, this.stage.scene.add(root), this.update(0);
    } catch (error) {
      console.warn("Timber assembly shelter", error), this.retryAt = this.clock + 8;
    } finally {
      this.loading = !1;
    }
  }
  update(dt) {
    this.clock += dt;
    let d = this.game.timber?.buffer, h = this.game.world.hero, near = d?.built && Math.hypot(h.x - estateBufferAt.x, h.z - estateBufferAt.z) < 27;
    if (this.root && (this.root.visible = !!near), !!near) {
      if (!this.root) {
        !this.loading && this.clock >= (this.retryAt || 0) && this.load();
        return;
      }
      this.boards.visible = !campYardStack58(this.root, this.boards, d.order === 1 ? d.stock : null) && Object.keys(d.stock).some((item) => item !== "ingot" && d.stock[item] > 0), this.metal.visible = (d.stock.ingot || 0) > 0;
    }
  }
}, estateRiverStockAt = { x: -37.65, z: -35.65 }, estateRiverStockBatches = [
  { key: "beams", name: "store_beam", cap: 48, at: (i) => [-1.01, 0.194 + Math.floor(i / 6) * 0.201, (i % 6 - 2.5) * 0.227] },
  { key: "boards", name: "store_board", cap: 24, at: (i) => [1.01, 0.128 + Math.floor(i / 4) * 0.074, (i % 4 - 1.5) * 0.247] },
  { key: "brackets", name: "store_bracket", cap: 36, at: (i) => [0.36 + i % 5 * 0.316, 0.597 + Math.floor(i / 15) * 0.095, 0.4 - Math.floor(i % 15 / 5) * 0.129] },
  { key: "ingots", name: "store_ingot", cap: 8, at: (i) => [0.46 + i % 4 * 0.34, 0.654 + Math.floor(i / 4) * 0.1, -0.314] }
], EstateRiverStockView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.time = 0;
  }
  async load() {
    this.loading = !0;
    try {
      let glb = await trailModel("RiverStockShed"), root = new EstateSceneGroup();
      root.name = "river-supply-shed", root.position.set(estateRiverStockAt.x, 0.025, estateRiverStockAt.z);
      let shelter = glb.scene.getObjectByName("store_shelter").clone();
      shelter.castShadow = shelter.receiveShadow = !0, root.add(shelter);
      let matrix = new vt(), bins = estateRiverStockBatches.map(({ key, name, cap, at }) => {
        let model = glb.scene.getObjectByName(name), mesh = new ze(model.geometry, model.material, cap);
        mesh.name = name + "s", mesh.castShadow = mesh.receiveShadow = !0;
        for (let i = 0; i < cap; i++) mesh.setMatrixAt(i, matrix.makeTranslation(...at(i)));
        return mesh.computeBoundingSphere(), mesh.count = 0, root.add(mesh), { key, mesh, cap };
      });
      this.bins = bins, this.root = root, this.stage.scene.add(root), this.update(0);
    } catch (error) {
      console.warn("River stock shed", error), this.retryAt = this.time + 8;
    } finally {
      this.loading = !1;
    }
  }
  update(dt) {
    this.time += dt;
    let h = this.game.world.hero, near = this.game.timber?.level > 0 && Math.hypot(h.x - estateRiverStockAt.x, h.z - estateRiverStockAt.z) < 26;
    if (this.root && (this.root.visible = near), !near) return;
    if (!this.root) {
      !this.loading && this.time >= (this.retryAt || 0) && this.load();
      return;
    }
    let stock = RiverLogic.siteState(this.game)?.reserve;
    if (stock)
      for (let { key, mesh, cap } of this.bins)
        mesh.count = Math.min(cap, stock[key] || 0), mesh.visible = mesh.count > 0;
  }
};
function estateConnectGrid(nav) {
  let width = nav.nx, total = nav.blocked.length, areas = new Uint16Array(total), queue = new Int32Array(total), component = 0;
  for (let seed = 0; seed < total; seed++) {
    if (nav.blocked[seed] || areas[seed]) continue;
    areas[seed] = ++component, queue[0] = seed;
    let end = 1;
    for (let head = 0; head < end; head++) {
      let cell = queue[head], col = cell % width;
      for (let direction = 0; direction < 4; direction++) {
        let next = direction === 0 ? col ? cell - 1 : -1 : direction === 1 ? col + 1 < width ? cell + 1 : -1 : direction === 2 ? cell - width : cell + width;
        next < 0 || next >= total || areas[next] || nav.blocked[next] || (areas[next] = component, queue[end++] = next);
      }
    }
  }
  nav.regions = areas;
}
function estateApproach(team, w, x, z, tolerance) {
  let nav = estateWorkerNav(team), world = team.g.world;
  if (!world.inAreas(x, z)) return [];
  let col = nav.ci(w.x), row = nav.cj(w.z);
  nav.blocked[row * nav.nx + col] && ([col, row] = nav.nearestFree(col, row));
  let region = nav.regions[row * nav.nx + col];
  if (!region) return [];
  let valid = (px2, pz) => nav.regions[nav.cj(pz) * nav.nx + nav.ci(px2)] === region, body = team.P(w).bodyR, clear = (px2, pz) => !world.obstacles.some((o) => (o.x - px2) ** 2 + (o.z - pz) ** 2 < (o.r + body) ** 2);
  if (valid(x, z) && clear(x, z)) return nav.path(w.x, w.z, x, z);
  let cx2 = x, cz = z, radius = tolerance;
  if (w.estateJob) radius = w.estateJob.pen && !w.estateJob.crate && w.estateJob.phase === "fetch" ? 1.15 : 0.87;
  else if (w.state === "toTree" && w.tree)
    cx2 = w.tree.x, cz = w.tree.z, radius = w.tree.r + nt.workers.lumberjack.radius - 0.04;
  else if (w.state === "toJob" && w.job) {
    let pos = team.jobPos(w);
    pos && ([cx2, cz] = pos, radius = pos[2] + nt.workers[w.kind].reach - 0.04);
  } else if (w.pad) {
    let p = team.g.pads.get(w.pad)?.spot;
    p && (radius = Math.min(p.hw, p.hd) + 0.07);
  } else (w.state === "tea" || w.state === "toTea") && (radius = 1.4);
  let best = null, score = 1 / 0;
  for (let j = nav.cj(cz - radius); j <= nav.cj(cz + radius); j++) for (let i = nav.ci(cx2 - radius); i <= nav.ci(cx2 + radius); i++) {
    if (nav.regions[j * nav.nx + i] !== region) continue;
    let at = nav.center(i, j), gap = Math.hypot(at[0] - cx2, at[1] - cz);
    if (gap > radius || !clear(...at) || w.estateJob?.pen && !w.estateJob.crate && w.estateJob.phase === "fetch" && !estateInside(w.estateJob.pen, ...at)) continue;
    let cost = Math.hypot(at[0] - w.x, at[1] - w.z) + gap * 0.25;
    cost < score && (score = cost, best = at);
  }
  return best ? nav.path(w.x, w.z, ...best) : [];
}
function estateSkipTarget(w, target, time) {
  return target && (w.estateUnreachable?.get(target) || 0) > time;
}
function estateRecoverGatherer(team, w) {
  if (w.estateJob || !(w.estateNoPath > 3) || !["hunter", "picker", "miner", "lumberjack"].includes(w.kind)) return;
  let target = w.tree || w.job && w.job[w.job.type];
  target && (w.estateUnreachable ??= /* @__PURE__ */ new WeakMap()).set(target, team.g.time + 15), w.tree = null, w.job = null, w.recheck = 0, estateResetRoute(w), w.bag.length && !(w.kind === "lumberjack" && campShiftWorker54(team.g, w)) && (w.estateJob = { phase: "deliver", wait: 0 });
}
function estateSite(g, id2, d) {
  if (!d) return null;
  let stage = d.stage || 0, site = (at, cost, fields = {}, paid = d, deadline = 0, duration = 0) => ({ id: id2, stage, at, cost, fields, paid, deadline, duration });
  if (id2 === "pen") return site(estateField(d).post, { plank: d.wood, coins: d.price }, { plank: "paidWood", coins: "paidCoins" });
  if (id2 === "mill") {
    if (!d.roadBuilt) return site(estateFront.road, { plank: 12, coins: 180 }, { plank: "roadBoards", coins: "roadCoins" });
    let phase = RiverLogic.stages[stage];
    return phase ? site(RiverLogic.spots.build, { beams: phase[2], brackets: phase[3] }, { beams: "paidBeams", brackets: "paidBrackets" }) : null;
  }
  if (id2 === "cordon") {
    let c = SettlementLogic.cost;
    return !d.homeTables || d.homeBirch < c.birch ? site(SettlementLogic.spots.home, { plank_birch: c.birch, table: 1 }, { plank_birch: "homeBirch", table: "homeTables" }) : d.beamPaid < c.beams || d.bracketPaid < c.brackets ? site(estateFront.cordon, { beams: c.beams, brackets: c.brackets }, { beams: "beamPaid", brackets: "bracketPaid" }) : null;
  }
  if (id2 === "port") return stage < 2 ? site(HarborLogic.spots.dock, { ...HarborLogic.costs[stage], table: stage === 1 ? 1 : 0 }) : null;
  if (id2 === "wharf") {
    let c = WharfLogic.costs[stage];
    return c && HarborLogic.info(g).shipments >= c.shipments ? site(WharfLogic.spots.site, { beams: c.beams, brackets: c.brackets, coins: c.coins }, {}, d, d.finishAt, c.hours * 36e5) : null;
  }
  if (id2 === "rail")
    return stage === 3 || stage === 2 && (d.trips < 4 || !d.reserve && d.paid.cedar < RailLogic.costs[2].cedar) ? null : site(stage ? RailLogic.spots.depot : RailLogic.spots.head, RailLogic.costs[stage], {}, d.paid);
  if (id2 === "lodge") {
    if (stage === 2) return site(LodgeLogic.spots.site, { table: 1, chair: 1 });
    if (stage >= 2) return null;
    let lodge = site(LodgeLogic.spots.site, LodgeLogic.buildCost, {}, d, d.finishAt, LodgeLogic.buildMs);
    return !stage && d.fundedAt && RailLogic.visual(g)?.trips < 8 && (lodge.extra = estateWords("Рейсы поезда", "Train trips") + " " + (RailLogic.visual(g)?.trips || 0) + "/8"), lodge;
  }
  if (id2 === "works") {
    let c = FactoryLogic.costs[stage];
    return c && (!stage || stage === 1 && d.sampleBuffet || stage === 2 && d.sampleStudy) ? site(stage ? FactoryLogic.spots.site : estateFront.works, { beams: c.beams, brackets: c.brackets, coins: c.coins }, {}, d.paid, d.buildAt, c.hours * 36e5) : null;
  }
  if (id2 === "forest") {
    if (stage >= 2 || stage === 1 && (!d.ownCut || !(d.fieldBuffet ? d.fieldBlanks === 6 : FactoryLogic.visual(g)?.sampleSecretary))) return null;
    let field = site(stage ? ForestLogic.spots.tower : estateFront.forest, ForestLogic.costs[stage], {}, d.paid, d.buildAt, ForestLogic.buildTime);
    return !stage && !d.fieldSet && (field.extra = d.fieldBuffet ? estateWords("Кедровый буфет", "Cedar buffet") : estateWords("Полевой комплект", "Field set")), field;
  }
  if (id2 === "trail" && (stage !== 1 || d.total >= 3)) {
    let hall = site(stage ? TrailLogic.spots.hall : estateFront.trail, TrailLogic.costFor(d), {}, d.paid, d.finish, stage === 2 ? TrailLogic.expansionMs : TrailLogic.buildMs);
    return hall.expansions = d.expansions, hall;
  }
  return null;
}
function estateProjectSite(g, id2) {
  switch (id2) {
    case "timber":
      return estateTimberSite(g);
    case "transfer":
      return estateTransferSite(g);
    case "buffer":
      return estateBufferSite(g);
    case "kiln":
      return estateKilnSite(g);
    case "mill":
      return estateSite(g, id2, RiverLogic.siteState(g));
    case "cordon":
      return estateSite(g, id2, SettlementLogic.siteState(g));
    case "bank":
      return estateSite(g, "port", HarborLogic.visual(g)) || estateSite(g, "wharf", WharfLogic.siteState(g));
    case "rail":
      return estateSite(g, "lodge", LodgeLogic.visual(g)) || estateSite(g, "rail", RailLogic.visual(g));
    case "works":
      return estateSite(g, id2, FactoryLogic.visual(g));
    case "forest":
      return estateSite(g, id2, ForestLogic.visual(g));
    case "trail":
      return estateSite(g, id2, TrailLogic.get(g));
    default:
      return null;
  }
}
function estateSiteDue(site, key) {
  return site && !site.deadline ? Math.max(0, (site.cost[key] || 0) - (Number(site.paid[site.fields[key] || key]) || 0)) : 0;
}
function estateSiteStock(g, key) {
  if (key === "coins") return g.coins;
  if (key === "beams" || key === "brackets") return RiverLogic.info(g).reserve[key] || 0;
  if (key === "cedar") return RailLogic.visual(g)?.stock || 0;
  if (key === "table") {
    let r = RiverLogic.info(g);
    return r.readyTables + Number(r.carryingTable);
  }
  if (key === "chair") {
    let s = SettlementLogic.info(g);
    return Number(s.readyChair) + Number(s.carryingChair);
  }
  return CampStock.count(g, key) + g.bagCount(key) + (key === "leather" && SettlementLogic.info(g).leatherRack || 0);
}
function estateSiteTake(g, key, id2) {
  if (key === "plank" && id2 === "mill") return campRiverRoadBoards(g, !0);
  if (id2 === "cordon" && key === "plank_birch") return campHomeBirch(g, !0);
  if (key === "beams" || key === "brackets") {
    if (id2 !== "mill") return RiverLogic.takeParts(g, key, 1) ? {} : null;
    let yard = RiverLogic.siteState(g);
    return yard?.reserve[key] ? (yard.reserve[key]--, {}) : null;
  }
  if (key === "cedar") {
    let rail = RailLogic.visual(g);
    return rail?.stock ? (rail.stock--, {}) : null;
  }
  return key === "table" ? RiverLogic.transferTable(g) && {} : key === "chair" ? SettlementLogic.transferChair(g) && {} : key === "plank" || campWoodKinds38.includes(key) ? campPlankSiteTake59(g, key) : CampStock.take(g, key) || (key === "leather" && SettlementLogic.takeLeather(g, 1) ? {} : null);
}
function estateFund(g, site, seconds) {
  if (!site || site.deadline) return !1;
  let { paid, fields, cost, at } = site, moved = !1, flight = (key, unit) => g.events.push({ type: "sitePayment", at, key, unit });
  if (cost.coins) {
    let field = fields.coins || "coins", due = cost.coins - (paid[field] || 0), rate = Math.max(B.holo.coinRate, cost.coins / B.holo.payMaxSec), amount = Math.min(g.coins, due, Math.max(1, Math.round(seconds * rate)));
    amount > 0 && (g.coins -= amount, paid[field] = (paid[field] || 0) + amount, flight("coins", null), moved = !0);
  }
  let budget = Math.max(1, Math.round(seconds / B.holo.itemGap));
  for (let [key, total] of Object.entries(cost)) {
    if (key === "coins") continue;
    let field = fields[key] || key;
    for (; budget && Number(paid[field] || 0) < total; ) {
      let unit = estateSiteTake(g, key, site.id);
      if (!unit) break;
      paid[field] = typeof paid[field] == "boolean" ? !0 : (paid[field] || 0) + 1, flight(key, unit), budget--, moved = !0;
    }
  }
  return moved;
}
var estateSiteIcons = { coins: ["coin", "Монеты", "Coins"], beams: ["plank", "Балки", "Beams"], brackets: ["ingot", "Скобы", "Brackets"], cedar: ["log", "Кедр", "Cedar"], table: ["hammer", "Стол", "Table"], chair: ["hammer", "Кресло", "Chair"], plank: ["plank", "Доски", "Planks"], plank_birch: ["plank", "Берёза", "Birch"], leather: ["leather", "Кожа", "Leather"] };
function estateLocalSites(g) {
  let h = g.world.hero, sites = [], add = (id2, data) => {
    let site = estateSite(g, id2, data);
    site && Math.hypot(h.x - site.at.x, h.z - site.at.z) < 23 && sites.push(site);
  };
  add("pen", g.pastures?.project);
  let timber = estateTimberSite(g);
  timber && Math.hypot(h.x - timber.at.x, h.z - timber.at.z) < 23 && sites.push(timber);
  let transfer = estateTransferSite(g);
  transfer && Math.hypot(h.x - transfer.at.x, h.z - transfer.at.z) < 18 && sites.push(transfer);
  let buffer = estateBufferSite(g);
  buffer && Math.hypot(h.x - buffer.at.x, h.z - buffer.at.z) < 18 && sites.push(buffer);
  let kiln = estateKilnSite(g);
  return kiln && Math.hypot(h.x - kiln.at.x, h.z - kiln.at.z) < 14 && sites.push(kiln), h.z < -7 && h.x < 4 && (add("mill", RiverLogic.siteState(g)), add("cordon", SettlementLogic.siteState(g)), add("port", HarborLogic.visual(g)), add("wharf", WharfLogic.siteState(g)), add("rail", RailLogic.visual(g)), add("lodge", LodgeLogic.visual(g)), add("works", FactoryLogic.visual(g)), add("forest", ForestLogic.visual(g)), add("trail", TrailLogic.get(g))), sites;
}
var estateBuildNames = {
  pen: [["Загон", "Livestock pen"]],
  port: [["Причал", "Jetty"], ["Баркас", "Barge"]],
  rail: [["Железнодорожный мост", "Railway bridge"], ["Кедровое депо", "Cedar depot"], ["Второй вагон", "Second wagon"]],
  lodge: [["Лесная заимка", "Woodland lodge"], ["Лесная заимка", "Woodland lodge"], ["Обстановка заимки", "Lodge furnishings"]],
  works: [["Мебельная фабрика", "Furniture works"], ["Отделочный цех", "Finishing shop"], ["Выставочный зал", "Showroom"]],
  forest: [["Ореховый питомник", "Walnut nursery"], ["Пожарная вышка", "Lookout tower"]],
  trail: [["Ворота тропы", "Trail gate"], ["Гостевой зал", "Guest hall"]]
};
function estateBuildName(site) {
  let w = estateWords;
  return site.id === "timber" ? w(...estateTimberStages[site.stage].name) : site.id === "transfer" ? w("Перегрузочная линия", "Loading line") : site.id === "buffer" ? w("Сборочный навес", "Assembly shelter") : site.id === "kiln" ? w("Щепная печь", "Offcut kiln") : site.id === "pen" && site.paid.extend >= 0 ? w("Расширение загона", "Pen extension") : site.id === "trail" && site.stage === 2 ? w("Гостевой дом · расширение ", "Guest hall · expansion ") + (site.expansions + 1) : site.id === "mill" ? site.at === estateFront.road ? w("Лесовозная дорога", "Logging road") : w(...RiverLogic.stages[site.stage].slice(0, 2)) : site.id === "wharf" ? w(...WharfLogic.costs[site.stage].name) : site.id === "cordon" ? site.at === estateFront.cordon ? w("Охотничий кордон", "Hunting outpost") : w("Дом бригады", "Bunkhouse") : w(...estateBuildNames[site.id][site.stage]);
}
function estateSiteDisplay(g, site) {
  let due = [], en2 = qa() === "en", total = 0, remaining = 0;
  for (let [key, cost] of Object.entries(site.cost)) {
    let left = Math.max(0, cost - Number(site.paid[site.fields[key] || key] || 0));
    if (total += cost, remaining += left, !left) continue;
    let [icon, ru2, label] = estateSiteIcons[key], has = estateSiteStock(g, key) >= left;
    due.push('<span class="pp' + (has ? "" : " no") + '" title="' + (en2 ? label : ru2) + '"><span class="ic">' + (it[icon] || Mt[icon]) + '</span><b class="num">' + left + "</b>" + (["brackets", "beams", "table", "chair", "cedar"].includes(key) ? "<small>" + (en2 ? label : ru2) + "</small>" : "") + "</span>");
  }
  let penBusy = site.id === "pen" && !remaining, building = !!site.deadline || penBusy, progress = building ? penBusy ? site.paid.buildSec / 2.5 : 1 - (site.deadline - meadowNow()) / site.duration : 1 - remaining / Math.max(1, total), frontage = ["pen", "trail", "rail"].includes(site.id) || site.at === estateFront.road || site.at === estateFront.cordon || site.at === estateFront.works || site.at === estateFront.forest, model = site.id === "kiln" ? "charcoal" : frontage ? "gate_oak" : ["mill", "works", "timber"].includes(site.id) ? "sawmill" : ["port", "wharf", "transfer", "buffer"].includes(site.id) ? "warehouse2" : "hut";
  site.extra && due.push('<span class="pp no"><small>' + site.extra + "</small></span>");
  let hint = site.extra && !remaining ? site.extra : estateWords("Встаньте в круг стройки", "Stand in the construction circle");
  if (building && (hint = estateWords("Идёт строительство", "Under construction"), site.deadline)) {
    let min = Math.max(1, Math.ceil((site.deadline - meadowNow()) / 6e4)), hours = Math.floor(min / 60);
    hint += " · " + (hours ? hours + estateWords(" ч ", " h ") : "") + min % 60 + estateWords(" мин", " min");
  }
  return { at: site.at, id: site.id, model, hint: estateBuildName(site) + " · " + hint, building, price: due.join(""), progress: Math.max(0, Math.min(1, progress)) };
}
function estateSiteLabels(g, ui2) {
  campCuringLabel(g, ui2);
  for (let site of g.estateSiteLabels || []) {
    let { at: at2, price, id: id2, progress, building } = site;
    Math.hypot(at2.x - g.world.hero.x, at2.z - g.world.hero.z) > 13 || (building ? ui2.put("estate-timer-" + id2, at2.x, 2.7, at2.z, "timer", String(Math.round(progress * 100)), () => '<i style="--k:' + Math.round(progress * 100) + '%"></i><span class="ic">' + it.hammer + "</span>") : price && ui2.put("estate-price-" + id2, at2.x, 2.7, at2.z, id2 === "trail" ? "price trail-due33" : "price", price, () => price));
  }
  let bank = g.timber?.bank, at = estateTimberDock, h = g.world.hero;
  if (bank && Math.hypot(at.x - h.x, at.z - h.z) < 9) {
    let label = '<span class="pp"><span class="ic">' + it.coin + '</span><b class="num">' + bank + "</b></span>";
    ui2.put("estate-timber-takings", at.x, 1.75, at.z, "price", String(bank), () => label);
  }
  let shed = estateRiverStockAt;
  if (g.timber?.level && Math.hypot(shed.x - h.x, shed.z - h.z) < 7) {
    let stock = RiverLogic.siteState(g)?.reserve;
    if (stock) {
      let label = '<span class="pp"><span class="ic">' + it.plank + '</span><b class="num">' + stock.beams + '</b></span><span class="pp" title="' + estateWords("Скобы", "Brackets") + '"><span class="ic">' + Mt.ingot + '</span><b class="num">' + stock.brackets + "</b></span>";
      ui2.put("estate-river-components", shed.x, 2.8, shed.z, "price", label, () => label);
    }
  }
}
function campRiverHouseHold(d, due, homeNeedsTable) {
  let forTable = homeNeedsTable && !d.ready && !d.carry ? 1 : 0;
  return Math.min(due, Math.max(0, d.reserve.brackets - forTable));
}
function estateRiverPlan(g, d) {
  if (d.stage !== 5 || !d.delivered) return null;
  let goal = g.estateFollow || "", key = [goal, g.timber?.level, g.timber?.racks, g.timber?.buffer?.built].join("|"), cached = g.estateRiverSupply;
  if (cached?.river === d && cached.key === key && g.time < cached.until) return cached.plan;
  let tracked = estateProjectSite(g, goal), useTracked = estateSiteDue(tracked, "beams") > 0 || estateSiteDue(tracked, "brackets") > 0, home = SettlementLogic.knownSite(g), local = home && (!goal || goal === "mill" || goal === "cordon") ? estateSite(g, "cordon", home) : null, ship = !goal || goal === "mill" || goal === "bank" || goal === "cordon" ? campShipBill(g, d) : null, shipSite = ship && estateSite(g, "port", ship.port), site = useTracked ? tracked : local || shipSite || (!goal || ["mill", "cordon", "bank", "rail"].includes(goal)) && campFreightSite(g) || estateTimberSite(g) || estateBufferSite(g), houseTableDue = ship ? !ship.port.table : !!local && !home.homeTables, houseBrackets = ship ? ship.due : local ? SettlementLogic.cost.brackets - home.bracketPaid : 0, baseHold = Math.min(80, Math.max(ship && site?.id === "port" ? 0 : estateSiteDue(site, "brackets"), TrailLogic.reserveFor(g, "brackets"))), hold = Math.max(baseHold, campRiverHouseHold(d, houseBrackets, houseTableDue)), holdBeams = Math.min(80, Math.max(estateSiteDue(site, "beams"), TrailLogic.reserveFor(g, "beams"))), plan = {
    site,
    hold,
    holdBeams,
    baseHold,
    houseBrackets,
    houseTableDue,
    beams: Math.max(g.timber?.level >= 2 ? 32 : 12, holdBeams),
    brackets: Math.max(12, hold + 4),
    sawSeconds: g.timber?.level >= 2 ? 4 / 3 : 2
  };
  return g.estateRiverSupply = { river: d, key, until: g.time + 0.25, plan }, plan;
}
function estateRiverCargoNeed(d, plan, key) {
  let stock = d.reserve;
  if (key === "boards") {
    let beams = Math.max(0, plan.beams - stock.beams - stock.larch);
    return Math.max(0, Math.min(24, beams * 2) - stock.boards - d.cargo.boards);
  }
  return key === "oak" ? Math.max(0, 12 - stock.oak - stock.dryOak - d.cargo.oak) : Math.max(0, Math.min(8, Math.ceil((plan.brackets - stock.brackets) / 2)) - stock.ingots - d.cargo.ingots);
}
function estateRiverDispatch(g, d, plan, automatic) {
  let need = {
    boards: estateRiverCargoNeed(d, plan, "boards"),
    oak: estateRiverCargoNeed(d, plan, "oak"),
    ingots: estateRiverCargoNeed(d, plan, "ingots")
  }, claims = estateFetchClaims(g.workers), sources = (need.ingots && d.reserve.brackets <= plan.hold + 1 ? "smelt_out" : "saw_out") === "saw_out" ? ["saw_out", "smelt_out"] : ["smelt_out", "saw_out"];
  for (let id2 of sources) {
    let pad = g.pads.get(id2);
    if (!pad?.built || !pad.stock.length) continue;
    let limit = id2 === "saw_out" ? 12 : 3, load = [], remaining = { ...need };
    for (let item of new Set(pad.stock)) {
      let key = campWoodCargo38(g, d, item, remaining.boards, remaining.oak);
      if (!key || !remaining[key]) continue;
      let available = automatic ? CampStock.forWork(g, pad, item) : CampStock.free(g, pad, item);
      id2 === "saw_out" && (claims.planks59 ??= campPlankShelf59(g), available = Math.min(available, claims.planks59[item].free));
      let pledged = estateDispatchHold(g, id2, item, claims), amount = Math.min(remaining[key], limit - load.length, Math.max(0, available - pledged));
      for (let i = 0; i < amount; i++) load.push({ item, key });
      remaining[key] -= amount;
    }
    if (!load.length) continue;
    let path = estateCartLine(g, id2, RiverLogic.spots.depot);
    if (!(path.length < 2)) {
      for (let { item, key } of load)
        pad.stock.splice(pad.stock.lastIndexOf(item), 1), d.cargo[key]++;
      return d.cartFrom = id2, d.cartLeg = Math.max(12, estateRouteLength(path) / 3.65), d.cartTime = d.cartLeg, g.estateCommitted = !0, !0;
    }
  }
  return !1;
}
function estateDispatchHold(g, source, item, claims) {
  let promised = 0, yard = 0;
  for (let [w, qty] of claims.amounts) {
    let job = w.estateJob;
    job.source !== source || job.item !== item || (job.dest === "@timber" ? yard += qty : promised += qty);
  }
  let order = estateTimberFlexible58(estateTimberIntake(g), item) ? estateTimberDemand58(g, item) : Math.max(0, estateTimberRoom(g, item) - estateInbound(g, "@timber", item));
  return promised + Math.max(yard, order);
}
var estateTransferStake = { x: -36.98, z: -39.3 }, estateTransferTrack = { x: -38.3, z: -42.54 }, estateTransferUnload = { x: -39.55, z: -40.72 }, estateTransferCost = { beams: 18, brackets: 9, coins: 1600 }, estateTransferDuration = 4 * 36e5, estateTransferRailTime = 4, estateTransferSources = ["saw_out", "smelt_out"];
function estateTransferState(g) {
  return g.estateTransfer ??= { built: !1, build: 0, paid: {}, phase: "idle", cargo: [], source: "", landing: "deck", order: -1, leg: 0, left: 0, prefer: !0, enabled: !0 };
}
function estateTransferFunded(d) {
  return Object.entries(estateTransferCost).every(([item, qty]) => d.paid[item] >= qty);
}
function estateTransferRestore(g, raw) {
  delete g.estateTransfer;
  let d = estateTransferState(g);
  if (g.timber?.level !== 3 || !raw || typeof raw != "object") return;
  let n = (value, max) => Number.isFinite(value) ? Math.max(0, Math.min(value, max)) : 0;
  if (d.prefer = raw.prefer !== !1, d.enabled = raw.enabled !== !1, d.built = raw.built === !0, !d.built) {
    for (let [item, cost] of Object.entries(estateTransferCost)) d.paid[item] = Math.floor(n(raw.paid?.[item], cost));
    estateTransferFunded(d) && (d.build = n(raw.build, meadowNow() + estateTransferDuration));
    return;
  }
  !estateTransferSources.includes(raw.source) || !["out", "rail", "back"].includes(raw.phase) || (d.phase = raw.phase, d.source = raw.source, d.leg = Math.max(12, n(raw.leg, 60) || 14), d.landing = raw.landing === "buffer" && g.timber?.buffer?.built ? "buffer" : "deck", d.order = Number.isInteger(raw.order) && estateTimberOrders[raw.order] ? raw.order : -1, d.left = n(raw.left, d.phase === "rail" ? estateTransferRailTime : d.leg), d.cargo = Array.isArray(raw.cargo) ? raw.cargo.slice(0, 10).filter((item) => typeof item == "string" && (d.source === "smelt_out" ? item === "ingot" : Object.hasOwn(ns, item))).slice(0, d.source === "smelt_out" ? 3 : 10) : [], !d.cargo.length && d.phase !== "back" && (d.phase = "back"));
}
function estateTransferSave(g) {
  let d = g.estateTransfer;
  return d ? { ...d, paid: { ...d.paid }, cargo: [...d.cargo] } : null;
}
function estateTransferSite(g) {
  if (g.timber?.level !== 3) return null;
  let d = estateTransferState(g);
  return d.built ? null : { id: "transfer", stage: 0, at: estateTransferStake, cost: estateTransferCost, fields: {}, paid: d.paid, deadline: d.build, duration: estateTransferDuration };
}
function estateTransferFinish(g) {
  let d = g.estateTransfer;
  return !d?.build || d.build > meadowNow() ? !1 : (d.built = !0, d.paid = {}, d.build = 0, g.events.push({ type: "penBuilt", at: estateTransferStake }), g.estateCommitted = !0, !0);
}
function estateTransferBusy(g) {
  return !!g.estateTransfer?.built && g.estateTransfer.phase !== "idle";
}
function estateTransferEnRoute(g, item) {
  let d = g.estateTransfer;
  return !d || d.phase !== "out" && d.phase !== "rail" ? 0 : item ? d.cargo.filter((unit) => unit === item).length : d.cargo.length;
}
function estateTransferReserved(g, item, intake = estateTimberIntake(g)) {
  let order = g.estateTransfer?.order;
  return !intake || order >= 0 && order !== intake.order ? 0 : estateTransferEnRoute(g, item);
}
function estateTransferRoom(g, item) {
  return Math.max(0, estateTimberRoom(g, item) - estateTimberCart58(g, item, estateTimberIntake(g)));
}
function estateTransferDispatch(g) {
  let d = g.estateTransfer;
  if (!d?.built || !d.enabled || d.phase !== "idle") return !1;
  let intake = estateTimberIntake(g);
  if (!intake) return !1;
  let river = RiverLogic.siteState(g);
  if (!river?.roadBuilt || river.cartTime > 0 || river.cartBack > 0 || Object.values(river.cargo).some(Boolean)) return !1;
  let destination = intake.kind === "buffer" ? estateBufferStake : estateTransferUnload, claims = estateFetchClaims(g.workers);
  for (let source of estateTransferSources) {
    let pad = g.pads.get(source);
    if (!pad?.built || !pad.stock.length) continue;
    let cargo = [], limit = source === "saw_out" ? 10 : 3;
    for (let item of estateTimberKeys58(intake.order)) {
      if (source === "smelt_out" ? item !== "ingot" : !Object.hasOwn(ns, item)) continue;
      let shared = estateTimberFlexible58(intake, item), need = estateTransferRoom(g, item) - estateTimberInbound58(g, item);
      if (shared && (need -= cargo.length + estateTimberFetch58(claims)), need <= 0) continue;
      let free = CampStock.forWork(g, pad, item);
      source === "saw_out" && (claims.planks59 ??= campPlankShelf59(g), free = Math.min(free, claims.planks59[item].free));
      let available = free - estatePlannedPickup(g, source, item, null, claims), pool = shared ? estateFetchFree(g, claims, "plank") - cargo.length : 1 / 0, count = Math.min(need, limit - cargo.length, available, pool);
      for (let i = 0; i < count; i++) cargo.push(item);
    }
    if (!cargo.length) continue;
    let path = estateCartLine(g, source, destination);
    if (!(path.length < 2)) {
      for (let item of cargo) pad.stock.splice(pad.stock.lastIndexOf(item), 1);
      return d.leg = Math.min(60, Math.max(12, estateRouteLength(path) / 3.65)), d.left = d.leg, d.cargo = cargo, d.source = source, d.phase = "out", d.landing = intake.kind, d.order = intake.order, d.prefer = !1, g.estateCommitted = !0, !0;
    }
  }
  return !1;
}
function estateTransferAdvance(g, seconds) {
  let d = g.estateTransfer;
  if (!estateTransferBusy(g) || !(seconds > 0)) return 0;
  let delivered = 0;
  for (; d.phase !== "idle" && seconds >= d.left; ) {
    if (seconds -= d.left, d.phase === "out")
      d.phase = "rail", d.left = estateTransferRailTime;
    else if (d.phase === "rail") {
      let at = meadowNow() - seconds * 1e3;
      estateTimberSettle(g, at);
      let intake = estateTimberIntake(g), returned = [];
      for (let item of d.cargo)
        intake && (d.order < 0 || intake.order === d.order) && estateTimberIntake(g)?.stock === intake.stock && estateTimberReceive(g, item, at) ? delivered++ : returned.push(item);
      d.cargo = returned, d.phase = "back", d.left = d.leg;
    } else {
      let pad = g.pads.get(d.source);
      pad?.built && pad.stock.push(...d.cargo);
      let river = RiverLogic.siteState(g);
      river && (river.cartFrom = d.source), d.cargo = [], d.phase = "idle", d.left = 0, d.source = "";
    }
    g.estateCommitted = !0;
  }
  return d.phase !== "idle" && (d.left -= seconds), delivered;
}
function estateTransferTick(g, dt) {
  if (g.timber?.level !== 3 || !(dt > 0)) return;
  let d = estateTransferState(g);
  if (estateTransferFinish(g), d.built) {
    estateTransferAdvance(g, dt);
    return;
  }
  if (d.build || g.heroLocked() || HarborLogic.sailing(g)) return;
  let h = g.world.hero;
  if (h.speed > 0.38 || Math.hypot(h.x - estateTransferStake.x, h.z - estateTransferStake.z) > 1.12) {
    g.transferStand = g.transferPay = 0;
    return;
  }
  g.transferStand = (g.transferStand || 0) + dt, g.transferPay = (g.transferPay || 0) + dt, !(g.transferStand < B.holo.standDelay || g.transferPay < B.holo.itemGap) && (estateFund(g, estateTransferSite(g), Math.min(0.34, g.transferPay)), g.transferPay = 0, estateTransferFunded(d) && (d.build = meadowNow() + estateTransferDuration, g.estateCommitted = !0));
}
function estateTransferStatus(g) {
  let d = g.estateTransfer, w = estateWords;
  if (!d?.built) return "";
  if (d.phase === "idle") {
    if (!d.enabled) return w("Автоподвоз выключен. Партию снабжают носильщики.", "Automatic deliveries are paused. Porters supply the shipment.");
    if (!estateTimberIntake(g)) return w("Места для новых материалов пока нет. Подвоз возобновится при сборе партии.", "There is no room for more materials. Deliveries resume when the next lot starts.");
    let river = RiverLogic.siteState(g);
    return river && (river.cartTime > 0 || river.cartBack > 0) ? w("Подвода занята снабжением речной пилорамы.", "The wagon is supplying the river mill.") : w("Подвода ждёт свободный материал для текущей партии.", "The wagon is waiting for unreserved goods for the current shipment.");
  }
  if (d.phase === "back") return w("Подвода возвращается на склад.", "The wagon is returning to storage.");
  let cargo = [...new Set(d.cargo)].map((item) => estateItem(item) + " × " + estateTransferEnRoute(g, item)).join(" · "), loading = d.landing === "buffer" ? w("Подвода разгружается у навеса · ", "Wagon unloading at the shelter · ") : w("Тележка подаёт груз · ", "Rail trolley transferring · ");
  return (d.phase === "rail" ? loading : w("Подвода в пути · ", "Wagon in transit · ")) + cargo;
}
function estateTransferInfo(g) {
  let d = estateTransferState(g), w = estateWords;
  return {
    target: d.built ? estateTimberDock : estateTransferStake,
    objective: d.built ? w("Перегрузочная линия работает автоматически", "The loading line works automatically") : d.build ? w("Идёт строительство", "Under construction") : w("Внесите материалы у метки на настиле", "Contribute at the site marker on the deck"),
    progressText: d.build ? meadowWaitText(Math.max(0, (d.build - meadowNow()) / 1e3)) : ""
  };
}
function estateTransferWagonPose(g) {
  if (!estateTransferBusy(g)) return null;
  let d = g.estateTransfer, rail = d.phase === "rail", back = d.phase === "back";
  return {
    source: d.source,
    target: d.landing === "buffer" ? estateBufferStake : estateTransferUnload,
    fraction: rail ? 1 : back ? d.left / d.leg : 1 - d.left / d.leg,
    moving: !rail,
    back,
    cargo: {
      boards: rail ? 0 : d.cargo.filter((item) => item !== "plank_oak" && item !== "ingot").length,
      oak: rail ? 0 : d.cargo.filter((item) => item === "plank_oak").length,
      ingots: rail ? 0 : d.cargo.filter((item) => item === "ingot").length
    }
  };
}
var EstateTransferView = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.time = 0;
  }
  async load() {
    this.loading = !0;
    try {
      let asset = await trailModel("TimberTransfer"), root = new EstateSceneGroup(), cart = new EstateSceneGroup();
      root.name = "timber-transfer-line", cart.name = "timber-transfer-motion";
      let copy = (name) => {
        let mesh = asset.scene.getObjectByName(name).clone();
        return mesh.castShadow = mesh.receiveShadow = !0, mesh;
      };
      root.add(copy("transfer_track"), cart);
      let body = copy("transfer_cart"), load = copy("transfer_load"), axles = [copy("transfer_wheels_front"), copy("transfer_wheels_rear")];
      cart.add(body, load, ...axles), this.metal = [];
      for (let i = 0; i < 3; i++) {
        let ingot = se(0.23, 0.11, 0.32, "#92988b", 0.022);
        ingot.position.set((i - 1) * 0.24, 0.415, 0.018), cart.add(ingot), this.metal.push(ingot);
      }
      root.position.set(estateTransferTrack.x, 0.027, estateTransferTrack.z), this.root = root, this.cart = cart, this.loadMesh = load, this.axles = axles, this.stage.scene.add(root), this.update(0);
    } catch (error) {
      console.warn("Timber transfer model", error), this.retryAt = this.time + 8;
    } finally {
      this.loading = !1;
    }
  }
  update(dt) {
    this.time += dt;
    let d = this.g.estateTransfer, h = this.g.world.hero, near = d?.built && Math.hypot(h.x - estateTransferTrack.x, h.z - estateTransferTrack.z) < 26;
    if (this.root && (this.root.visible = !!near), !near) return;
    if (!this.root) {
      !this.loading && this.time >= (this.retryAt || 0) && this.load();
      return;
    }
    let hauling = d.phase === "rail" && d.landing !== "buffer", progress = hauling ? 1 - d.left / estateTransferRailTime : 0, f = progress < 0.62 ? progress / 0.62 : 1 - (progress - 0.62) / 0.38, travel = f * f * (3 - 2 * f);
    this.cart.position.x = -1.25 + 2.5 * travel;
    let loaded = hauling && progress < 0.62, metal = d.source === "smelt_out";
    this.loadMesh.visible = loaded && !metal, this.metal.forEach((ingot, i) => ingot.visible = loaded && metal && i < d.cargo.length);
    for (let axle of this.axles) axle.rotation.z = -this.cart.position.x / 0.111;
  }
}, estateMillModes = ["auto", "construction", "freight"];
function estateMillManaged(g) {
  return g.isBuilt("hut") && g.isBuilt("sawmill2");
}
function estateMillState(g) {
  return g.estateMill ??= { mode: "auto", log: "", priority: !1 };
}
function campMillRunEarly55(g, dt) {
  let input = g.pads.get("saw_in"), out = g.pads.get("saw_out"), state = estateMillState(g);
  if (state.log && !input.stock.includes(state.log) && (state.log = "", state.priority = !1, g.sawT = 0), !input.stock.length || dt <= 0) return;
  let pick = g.sawPick(), kind = input.stock[pick.i];
  if (!estateMillHasRoom(g, pick.need) || (state.log = kind, state.priority = pick.need, g.sawT += dt, g.sawT < g.sawSecFor(kind))) return;
  input.stock.splice(pick.i, 1);
  let board = Yc[kind];
  out.stock.push(board), g.itemSeen[board] ??= g.time, g.events.push({ type: "saw", item: board, slot: out.stock.length - 1 }), state.log = "", state.priority = !1, g.sawT = 0, g.estateMillPlan = null;
}
function campMillBenchAway55(g, seconds, eff) {
  let input = g.pads.get("saw_in"), out = g.pads.get("saw_out"), state = estateMillState(g), left = seconds * eff, count = 0;
  for (state.log && !input.stock.includes(state.log) && (state.log = "", state.priority = !1, g.sawT = 0); left > 0 && input.stock.length && out.stock.length < out.cap; ) {
    let pick = g.sawPick(), kind = input.stock[pick.i], total = g.sawSecFor(kind), elapsed = state.log === kind ? g.sawT : 0, needed = Math.max(0, total - elapsed);
    if (state.log = kind, state.priority = pick.need, left < needed) {
      g.sawT = elapsed + left, left = 0;
      break;
    }
    left -= needed, input.stock.splice(pick.i, 1);
    let board = Yc[kind];
    out.stock.push(board), g.itemSeen[board] ??= g.time, state.log = "", state.priority = !1, g.sawT = 0, g.estateMillPlan = null, count++;
  }
  return { count, busy: Math.max(0, seconds - left / eff) };
}
function estateMillRestore(g, raw) {
  let state = estateMillState(g);
  state.mode = estateMillModes.includes(raw?.mode) ? raw.mode : "auto", state.log = g.isBuilt("sawmill") && Object.hasOwn(Yc, raw?.log) && g.pads.get("saw_in").stock.includes(raw.log) ? raw.log : "", state.priority = !!state.log && raw?.priority === !0, g.sawT = state.log && Number.isFinite(raw.elapsed) ? Math.max(0, Math.min(g.sawSecFor(state.log), raw.elapsed)) : 0, g.estateMillPlan = null, estateKilnRestore(g, raw?.kiln);
}
function estateMillSave(g) {
  let state = estateMillState(g);
  return { mode: state.mode, log: state.log, priority: state.priority, elapsed: state.log ? g.sawT : 0, kiln: { ...estateKilnState(g), paid: { ...estateKilnState(g).paid } } };
}
function estateMillChooseMode(g, mode) {
  return !estateMillManaged(g) || !estateMillModes.includes(mode) || estateMillState(g).mode === mode ? !1 : (g.estateMill.mode = mode, g.estateMillPlan = null, !0);
}
function estateMillPlan(g) {
  let state = estateMillState(g), goal = g.estateFollow || "", cached = g.estateMillPlan;
  if (cached && cached.goal === goal && g.time < cached.until) return cached;
  let orders = /* @__PURE__ */ new Map(), common = 0, order = (item, qty) => {
    if (item === "plank") {
      common = Math.max(common, qty);
      return;
    }
    ns[item] && orders.set(item, Math.max(orders.get(item) || 0, qty));
  };
  for (let b of g.visibleHolos()) for (let [item, qty] of Object.entries(g.remaining(b.id).items)) order(item, qty);
  let yard = estateTimberSite(g), selected = estateMillManaged(g) ? estateProjectSite(g, goal) : null;
  for (let site of [yard, estateBufferSite(g), selected]) for (let item of Object.keys(site?.cost || {})) order(item, estateSiteDue(site, item));
  let pen = g.pastures?.project;
  pen && order("plank", pen.wood - pen.paidWood), g.isBuilt("gate_oak") && !RiverLogic.info(g).roadBuilt && order("plank", 12 - (g.estateRoadPaid || 0)), order("plank_birch", SettlementLogic.buildingNeed(g, "plank_birch"));
  let wood = g.pads.get("saw_in"), general = Math.max(0, common - CampStock.count(g, "plank") - CampStock.carried(g, "plank")), rows = [], intake58 = estateTimberIntake(g), shared58 = estateTimberFlexible58(intake58, "plank_pine") ? estateTimberAllocation58(g, intake58) : null;
  for (let [item, log] of Object.entries(ns)) {
    let build = Math.max(0, orders.get(item) || 0), exportNeed = shared58 ? shared58[item] || 0 : estateTimberRoom(g, item), river = Math.max(0, RiverLogic.stockNeed(g, item)), shops = item === campWoodPlan38(g) ? Math.max(0, FactoryLogic.workerRoom(g, item)) + Math.max(0, SettlementLogic.workerRoom(g, item)) : 0, merchant = g.merchant.state === "wait" && g.merchant.item === item ? Math.max(0, g.merchant.need - g.merchant.got) : 0, reserved = Math.max(build, merchant), stock = CampStock.count(g, item) + CampStock.carried(g, item), buildMissing = Math.max(0, build - stock, item === "plank_pine" ? general : 0), supply = exportNeed + river + shops, deficit = Math.max(0, reserved + supply - stock, item === "plank_pine" ? general : 0), supplyMissing = Math.max(0, supply - Math.max(0, stock - reserved)), score = deficit + Math.min(12, buildMissing) + Math.min(8, supplyMissing);
    state.mode === "construction" && buildMissing && (score += 100), state.mode === "freight" && supplyMissing && (score += 100), state.mode === "auto" && buildMissing && estateSiteDue(selected, item) > 0 && (score += 32);
    let atMill = wood.stock.filter((unit) => unit === log).length;
    rows.push({ item, log, buildMissing, supplyMissing, stock, deficit, atMill, score });
  }
  let ranked = rows.filter((r) => r.deficit > 0);
  estateMillManaged(g) && ranked.sort((a, b) => b.score - a.score);
  let wanted = new Set(ranked.map((r) => r.log));
  return g.estateMillPlan = { goal, until: g.time + 0.28, rows, ranked, wanted };
}
function estateMillCut(g) {
  let { stock } = g.pads.get("saw_in"), state = estateMillState(g), want = g.sawWant();
  if (state.log && stock.includes(state.log)) return { log: state.log, priority: state.priority || want.has(state.log) };
  for (let log of want) if (stock.includes(log)) return { log, priority: !0 };
  return { log: stock.at(-1), priority: !1 };
}
function estateMillHasRoom(g, priority) {
  let out = g.pads.get("saw_out");
  return out.stock.length < out.cap + (priority ? B.sawmill.needOver : 0);
}
function estateRunMill(g, dt) {
  let state = estateMillState(g), input = g.pads.get("saw_in"), out = g.pads.get("saw_out");
  state.log && !input.stock.includes(state.log) && (state.log = "", state.priority = !1, g.sawT = 0);
  let choice = estateMillCut(g);
  if (!choice.log || !estateMillHasRoom(g, choice.priority)) return;
  state.log || (state.log = choice.log, state.priority = choice.priority, g.sawT = 0);
  let sec = g.sawSecFor(state.log);
  if (g.sawT += dt, g.sawT < sec) return;
  input.stock.splice(input.stock.lastIndexOf(state.log), 1);
  let board = Yc[state.log];
  out.stock.push(board), g.itemSeen[board] ??= g.time, g.events.push({ type: "saw", item: board, slot: out.stock.length - 1 }), g.sawT = 0, state.log = "", state.priority = !1, estateKilnRecord(g), g.estateMillPlan = null;
}
function estateMillUnblock(g, pad) {
  return pad.spot.id === "saw_out" && estateMillManaged(g) && pad.stock.length >= pad.cap && estateMillPlan(g).ranked.length > 0;
}
function estateMillDirect(team, w) {
  let g = team.g, item = w.bag[0];
  if (!item || w.pending.length || w.tree || !["toPad", "unload", "tea", "toTea"].includes(w.state) || !estateMillManaged(g)) return;
  let input = g.pads.get("saw_in");
  if (!g.sawWant().has(item) || input.stock.filter((unit) => unit === item).length + estateInbound(g, "saw_in", item, w) >= 3 || estateInputScore(g, input, item) < 0 || estateHaulRoom(g, "saw_in", item, w) <= 0) return;
  let job = { phase: "deliver", dest: "saw_in", item, wait: 0 };
  w.estateBlocked?.get(estateJobKey(job)) > g.time || (w.estateJob = job, estateResetRoute(w));
}
var estateKilnStake = { x: 11.45, z: -7.85 }, estateKilnAt = { x: 13.24, z: -7.25 }, estateOffcutsAt = { x: -4.9, z: 8.6 }, estateKilnIntake = { x: 12.38, z: -8.08 }, estateKilnCost = { beams: 16, brackets: 6, coins: 2600 }, estateKilnTime = 36e5, estateKilnCutCap = 18, estateKilnFuelCap = 15, estateKilnBatch = 3, estateKilnSeconds = 7, estateKilnHaul = 6;
function estateKilnState(g) {
  return g.estateKiln ??= { built: !1, build: 0, paid: {}, cuttings: 0, fuel: 0, heat: 0, made: 0 };
}
function estateKilnEligible(g) {
  return estateMillManaged(g) && g.timber?.level >= 2 && g.isBuilt("charcoal");
}
function estateKilnFunded(d) {
  return Object.entries(estateKilnCost).every(([item, qty]) => (d.paid[item] || 0) >= qty);
}
function estateKilnRestore(g, raw) {
  let n = (v, cap) => Number.isFinite(v) ? Math.max(0, Math.min(cap, Math.floor(v))) : 0, d = g.estateKiln = { built: !1, build: 0, paid: {}, cuttings: 0, fuel: 0, heat: 0, made: 0 };
  if (estateKilnEligible(g))
    if (d.built = raw?.built === !0, d.built)
      d.cuttings = n(raw.cuttings, estateKilnCutCap), d.fuel = n(raw.fuel, estateKilnFuelCap), d.heat = Number.isFinite(raw.heat) ? Math.max(0, Math.min(estateKilnSeconds, raw.heat)) : 0, d.made = n(raw.made, 1e9), estateKilnGround(g);
    else {
      for (let [item, qty] of Object.entries(estateKilnCost)) d.paid[item] = n(raw?.paid?.[item], qty);
      estateKilnFunded(d) && (d.build = n(raw?.build, meadowNow() + estateKilnTime));
    }
}
function estateKilnGround(g) {
  let w = g.world;
  if (!w.estateKilnObstacles) {
    for (let offset of [-0.41, 0.43]) w.addObstacle({ x: estateKilnAt.x + offset, z: estateKilnAt.z, r: 0.46 });
    w.addObstacle({ ...estateOffcutsRack, r: 0.38 }), w.estateKilnObstacles = !0;
  }
}
function estateKilnSite(g) {
  if (!estateKilnEligible(g)) return null;
  let d = estateKilnState(g);
  return d.built ? null : { id: "kiln", stage: 0, at: estateKilnStake, cost: estateKilnCost, fields: {}, paid: d.paid, deadline: d.build, duration: estateKilnTime };
}
function estateKilnFinish(g) {
  let d = estateKilnState(g);
  return d.built || !d.build || d.build > meadowNow() ? !1 : (d.built = !0, d.build = 0, d.paid = {}, estateKilnGround(g), g.events.push({ type: "penBuilt", at: estateKilnStake }), g.estateCommitted = !0, !0);
}
function estateKilnRecord(g) {
  let d = estateKilnState(g);
  d.built && d.cuttings < estateKilnCutCap && d.cuttings++;
}
function estateKilnTick(g, dt) {
  if (!estateKilnEligible(g)) return;
  let d = estateKilnState(g);
  if (estateKilnFinish(g), d.built) {
    estateKilnFire(g, dt, !0);
    return;
  }
  if (d.build || g.heroLocked() || HarborLogic.sailing(g)) return;
  let h = g.world.hero;
  if (h.speed > 0.35 || Math.hypot(h.x - estateKilnStake.x, h.z - estateKilnStake.z) > 1.14) {
    g.kilnStand = g.kilnPay = 0;
    return;
  }
  g.kilnStand = (g.kilnStand || 0) + dt, g.kilnPay = (g.kilnPay || 0) + dt, !(g.kilnStand < B.holo.standDelay || g.kilnPay < B.holo.itemGap) && (estateFund(g, estateKilnSite(g), Math.min(0.36, g.kilnPay)), g.kilnPay = 0, estateKilnFunded(d) && (d.build = meadowNow() + estateKilnTime, g.estateCommitted = !0));
}
function estateKilnFire(g, seconds, visual = !1) {
  let d = estateKilnState(g), out = g.pads.get("coal_out");
  if (!d.built || !out?.built || d.fuel < estateKilnBatch || out.stock.length >= out.cap) return 0;
  d.heat += seconds;
  let made = Math.min(Math.floor(d.heat / estateKilnSeconds), Math.floor(d.fuel / estateKilnBatch), out.cap - out.stock.length);
  if (!made) return 0;
  d.heat -= made * estateKilnSeconds, d.fuel -= made * estateKilnBatch, d.made += made, d.fuel < estateKilnBatch ? d.heat = 0 : d.heat >= estateKilnSeconds && (d.heat %= estateKilnSeconds);
  for (let i = 0; i < made; i++) out.stock.push("coal");
  return g.itemSeen.coal ??= g.time, g.stats.crafted.coal = (g.stats.crafted.coal || 0) + made, visual && g.events.push({ type: "craft", id: "charcoal", item: "coal" }), made;
}
function estateKilnOffline(g, seconds) {
  return { built: estateKilnFinish(g), coal: estateKilnFire(g, seconds) };
}
function estateKilnPickup(g) {
  let d = g.estateKiln;
  if (!d?.built) return 0;
  let out = g.pads.get("coal_out");
  if (!out.built || out.stock.length >= out.cap) return 0;
  let amount = Math.min(estateKilnHaul, d.cuttings, estateKilnFuelCap - d.fuel);
  return amount >= estateKilnBatch ? amount : 0;
}
function estateKilnStatus(g) {
  let w = estateWords, d = estateKilnState(g), out = g.pads.get("coal_out");
  if (!d.built) return "";
  let carrying = 0;
  for (let worker of g.workers.list) carrying += worker.estateOffcuts || 0;
  return (out.stock.length >= out.cap ? w("Склад угля заполнен.", "Coal store full.") : d.fuel >= estateKilnBatch ? w("Печь работает.", "Kiln firing.") : carrying ? w("Носильщик в пути.", "Porter on the way.") : w("Ждём обрезки.", "Waiting for offcuts.")) + " " + w("У пилорамы ", "At the mill ") + d.cuttings + "/" + estateKilnCutCap + (carrying ? w(" · в пути ", " · on the way ") + carrying : "") + w(" · в печи ", " · at the kiln ") + d.fuel + "/" + estateKilnFuelCap + w(" · уголь ", " · coal ") + out.stock.length + "/" + out.cap;
}
function estateKilnPorter(team, w, dt) {
  let g = team.g, d = estateKilnState(g), j = w.estateJob, load = w.estateOffcuts || 0;
  if (!load && !estateKilnPickup(g)) {
    w.estateJob = null;
    return;
  }
  if (j.retryAt > g.time) {
    w.moving = !1, w.speed = 0;
    return;
  }
  load && w.estateNoPath > 4 && (j.returning = !j.returning, estateResetRoute(w)), load && d.fuel + load > estateKilnFuelCap && (j.returning = !0);
  let putBack = load && j.returning, at = load && !putBack ? estateKilnIntake : estateOffcutsAt;
  if (w.state = load ? "toPad" : "toSrc", Math.hypot(w.x - at.x, w.z - at.z) > 0.9) {
    team.move(w, at.x, at.z, 0.25, dt);
    return;
  }
  if (w.moving = !1, w.speed = 0, load) {
    if (putBack && d.cuttings + load > estateKilnCutCap) {
      j.returning = !1, j.retryAt = g.time + 0.9, estateResetRoute(w);
      return;
    }
    putBack ? (d.cuttings += load, (w.estateBlocked ??= /* @__PURE__ */ new Map()).set(estateJobKey(j), g.time + 12)) : d.fuel += load, w.estateOffcuts = 0, w.estateLoad = "", w.estateJob = null, estateResetRoute(w), g.estateCommitted = !0;
  } else {
    let amount = estateKilnPickup(g);
    if (!amount) {
      w.estateJob = null;
      return;
    }
    d.cuttings -= amount, w.estateOffcuts = amount, w.estateLoad = "offcuts", j.phase = "deliver", estateResetRoute(w), g.estateCommitted = !0;
  }
}
var estateOffcutsRack = { x: -5.56, z: 8.96 }, EstateKilnView = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.time = 0;
  }
  async load() {
    this.loading = !0;
    try {
      let glb = await trailModel("MillFuel"), root = new EstateSceneGroup(), kiln = new EstateSceneGroup(), source = new EstateSceneGroup();
      root.name = "mill-fuel-workshop", kiln.name = "offcut-kiln", source.name = "offcut-source", kiln.position.set(estateKilnAt.x, 0.014, estateKilnAt.z), source.position.set(estateOffcutsRack.x, 0.014, estateOffcutsRack.z);
      let part = (name) => {
        let mesh = glb.scene.getObjectByName(name).clone();
        return mesh.castShadow = mesh.receiveShadow = !0, mesh;
      };
      kiln.add(part("kiln_brickwork")), source.add(part("offcut_rack")), this.embers = part("kiln_embers"), this.embers.material = this.embers.material.clone(), this.embers.material.emissive.set("#c84e13"), this.embers.material.emissiveIntensity = 0.36, this.embers.castShadow = !1, kiln.add(this.embers), this.baskets = [];
      for (let i = 0; i < 3; i++) {
        let box = part("offcut_basket");
        box.position.set((i % 2 - 0.5) * 0.57, 0.14 + Math.floor(i / 2) * 0.3, 0), box.rotation.y = (i - 1) * 0.07, source.add(box), this.baskets.push(box);
      }
      this.carried = part("offcut_basket"), this.carried.name = "offcuts-in-transit", this.carried.scale.setScalar(0.86), root.add(this.carried), this.smoke = new ze(new qi(0.18, 0), new _s({ color: "#c9c3ad", transparent: !0, opacity: 0.22, depthWrite: !1, flatShading: !0 }), 7), this.smoke.name = "kiln-draft", this.smoke.frustumCulled = !1, this.smokeDummy = new Xt(), kiln.add(this.smoke), this.kiln = kiln, this.source = source, root.add(kiln, source), this.root = root, this.stage.scene.add(root), this.update(0);
    } catch (error) {
      console.warn("Offcut kiln", error), this.retry = this.time + 8;
    } finally {
      this.loading = !1;
    }
  }
  update(dt) {
    this.time += dt;
    let d = this.game.estateKiln, h = this.game.world.hero, near = d?.built && Math.abs(h.x) < 31 && Math.abs(h.z) < 29;
    if (this.root && (this.root.visible = !!near), !near) return;
    if (!this.root) {
      !this.loading && this.time >= (this.retry || 0) && this.load();
      return;
    }
    this.source.visible = Math.hypot(h.x - estateOffcutsAt.x, h.z - estateOffcutsAt.z) < 22, this.kiln.visible = Math.hypot(h.x - estateKilnAt.x, h.z - estateKilnAt.z) < 22, this.baskets.forEach((box, i) => box.visible = i < Math.ceil(d.cuttings / estateKilnHaul));
    let worker = this.game.workers.list.find((w) => w.estateOffcuts > 0);
    this.carried.visible = !!worker, worker && (this.carried.position.set(worker.x + 0.36 * Math.sin(worker.rot), 0.81 + 0.03 * Math.sin(this.time * 11) * Number(worker.moving), worker.z + 0.36 * Math.cos(worker.rot)), this.carried.rotation.y = worker.rot);
    let out = this.game.pads.get("coal_out"), active = this.kiln.visible && d.fuel >= estateKilnBatch && out.stock.length < out.cap;
    if (this.embers.visible = active, this.smoke.visible = active, !!active) {
      this.embers.material.emissiveIntensity = 0.38 + 0.1 * Math.sin(this.time * 12) + 0.08 * Math.sin(this.time * 19);
      for (let i = 0; i < this.smoke.count; i++) {
        let age = (this.time * 0.55 + i / this.smoke.count) % 1;
        this.smokeDummy.position.set(0.43 + age * 0.62 + 0.08 * Math.sin(age * 6 + i), 2.59 + age * 1.5, -0.17 + age * 0.19), this.smokeDummy.scale.setScalar(Math.sin(Math.PI * age) * (0.7 + age * 2.4)), this.smokeDummy.updateMatrix(), this.smoke.setMatrixAt(i, this.smokeDummy.matrix);
      }
      this.smoke.instanceMatrix.needsUpdate = !0;
    }
  }
}, estateMillModeText = {
  auto: ["Авто", "Auto"],
  construction: ["Стройки", "Construction"],
  freight: ["Цеха и отгрузки", "Workshops and shipments"]
}, estateMillModeInfo = {
  auto: ["Бригада смотрит, каких досок больше всего не хватает.", "The crew checks where planks are most needed."],
  construction: ["Сначала нужны доски для открытых строек.", "Planks for open construction sites go first."],
  freight: ["Сначала нужны доски для действующих цехов и партий.", "Planks for active workshops and shipments go first."]
}, estateMillDoors = {
  log_birch: { id: "trail_birch", hint: ["Откройте берёзовую тропу", "Open the birch trail"] },
  log_oak: { id: "gate_oak", hint: ["Откройте Дубраву", "Open the oak grove"] },
  log_spruce: { id: "gate_spruce", hint: ["Откройте Ельник", "Open the spruce wood"] }
}, estateMillRoutes = {
  mill: ["Речная пилорама", "River mill"],
  timber: ["Лесопромышленный двор", "Timber yard"]
};
function estateMillText(node, value) {
  node.textContent !== value && (node.textContent = value);
}
function estateMillSources(g) {
  let sources = ["pad_wood", "fwd_oak", "fwd_spruce"].map((id2) => g.pads.get(id2)), raw = /* @__PURE__ */ Object.create(null), incoming = /* @__PURE__ */ Object.create(null), total = 0, collecting = !1, clearing = !1;
  for (let log of Object.values(ns)) {
    let stock = sources.reduce((count, p) => count + CampStock.free(g, p, log), 0);
    raw[log] = stock ? Math.max(0, stock - CampStock.reserveForBuild(g, log)) : 0;
  }
  for (let worker of g.workers.list) {
    let job = worker.estateJob;
    if (job) {
      if (job.dest === "saw_in") {
        job.phase === "fetch" && (collecting = !0);
        for (let item of worker.bag)
          item in raw && (incoming[item] = (incoming[item] || 0) + 1, total++);
      }
      job.source === "saw_out" && job.dest === "@till" && (clearing = !0);
    }
  }
  return { raw, incoming, total, collecting, clearing };
}
function campFeedControls56(panel) {
  let order = panel.dialog.querySelector(".mill55-order"), toggle = document.createElement("button");
  toggle.type = "button", toggle.className = "mill56-feed", toggle.setAttribute("role", "switch"), toggle.setAttribute("aria-describedby", "mill56-feed-note"), toggle.innerHTML = '<span><strong></strong><small id="mill56-feed-note"></small></span><i aria-hidden="true"><em></em></i>', toggle.onclick = () => {
    let state = campMillFeedInfo56(panel.game);
    campMillFeedSet56(panel.game, !state.on) && panel.save(), panel.refresh();
  };
  let outlet = document.createElement("button");
  outlet.type = "button", outlet.className = "mill56-depot", outlet.hidden = !0, outlet.innerHTML = campEstateIcon46("plank") + '<span></span><i aria-hidden="true">›</i>', outlet.onclick = () => panel.openRack56();
  let portrait = document.createElement("button");
  portrait.type = "button", portrait.className = "mill56-watch", portrait.hidden = !0, portrait.innerHTML = '<i aria-hidden="true"></i><small></small>';
  let header = order.querySelector(".mill55-order-head");
  header.firstElementChild.after(portrait), portrait.onclick = () => panel.watchPorter56?.(), order.append(toggle, outlet), panel.feed56 = { toggle, portrait, cart: header.firstElementChild, note: toggle.querySelector("small"), outlet };
}
function campFeedPaint56(panel, order, output) {
  let g = panel.game, feed = campMillFeedInfo56(g), ui2 = panel.feed56, w = estateWords, status = {
    locked: ["После первой поставки", "After the first delivery"],
    off: ["Оставлять 3 бревна для продажи", "Keep 3 logs for sale"],
    carrying: ["Носильщик занят партией", "Porter on the job"],
    ready: ["Можно брать следующую партию", "Ready for the next batch"],
    reserve: ["Ждём свободные брёвна", "Waiting for spare logs"],
    porter: ["Ждём носильщика", "Waiting for a porter"],
    inlet: ["На подаче есть брёвна", "Logs queued at the saw"],
    outlet: ["Мало места для досок", "Plank rack is nearly full"]
  }, label = status[feed.status] || status[feed.on ? "ready" : "off"];
  ui2.toggle.disabled = !feed.unlocked, ui2.toggle.setAttribute("aria-checked", String(feed.on)), estateMillText(ui2.note, w(...label)), ui2.toggle.dataset.state = feed.status;
  let staffed = !!order.worker;
  ui2.portrait.hidden = !staffed, ui2.cart.hidden = staffed;
  let face = g.heroKind || "forester";
  if (staffed && ui2.portrait.dataset.hero !== face) {
    let src = campCrewFace(g, "porter");
    ui2.portrait.dataset.hero = face, src && (ui2.portrait.firstChild.style.backgroundImage = 'url("' + src + '")');
  }
  return feed.on && (panel.book55.hidden = !0), ui2.outlet.hidden = feed.status !== "outlet" && output.stock.length < output.cap, feed;
}
function campFeedFocus56(mill) {
  let card = mill.dialog.querySelector(".mill55-order"), button = card.querySelector(".mill56-feed:not(:disabled)") || card.querySelector("[data-mill55=book]:not(:disabled):not([hidden])");
  requestAnimationFrame(() => {
    mill.dialog.open && (card.scrollIntoView({ block: "nearest" }), button?.focus({ preventScroll: !0 }));
  });
}
function campMillPulse207(input, output, working, flow, order, resupply) {
  return !working && input.stock.length ? "full" : working ? "sawing" : flow.total > 0 ? "incoming" : flow.collecting || order.worker && order.rack > 0 ? "loading" : order.rack > 0 ? order.blocked ? "inletWait" : "porterWait" : resupply > 0 ? "stock" : Object.values(flow.raw).some((n) => n > 0) ? "spare" : "empty";
}
var campMillPulseWords207 = {
  full: ["Стеллаж заполнен. Заберите доски, чтобы распил продолжился.", "The rack is full. Collect planks to resume sawing."],
  sawing: ["Бревно на станке. Доски выходят на соседний стеллаж.", "A log is on the saw. Planks go to the rack beside it."],
  incoming: ["Брёвна уже у носильщика. Он доставит их на подачу.", "Logs are in a worker’s pack, headed to the inlet."],
  loading: ["Брёвна ещё на настиле: носильщик идёт за ними.", "Logs are still on the landing. A porter is collecting them."],
  inletWait: ["Носильщик ждёт свободного места для партии.", "The porter is waiting for room for this batch."],
  porterWait: ["Партия отложена. Её заберёт свободный носильщик.", "The batch is set aside for the next free porter."],
  stock: ["На настиле есть брёвна. Нажмите «В распил» или принесите их сами.", "Logs are on the landing. Send them to the saw or carry them yourself."],
  spare: ["Есть запас на складах, но сейчас нет партии для ручной отправки.", "Logs are in storage, but no batch is available to dispatch right now."],
  empty: ["Нет свободных брёвен для подачи. Проверьте запасы или принесите свежие.", "No spare logs are available for the inlet. Check stock or bring fresh logs."]
};
function campMillPulseMount207(panel) {
  let line = panel.dialog.querySelector(".mill55-line"), a = document.createElement("section");
  a.className = "mill65-flow", a.dataset.state = "empty", a.innerHTML = "<dl><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div></dl><p></p><details><summary></summary><ul></ul></details>", line.appendChild(a), panel.flow207 = { a, labels: [...a.querySelectorAll("dt")], values: [...a.querySelectorAll("dd")], text: a.querySelector("p"), details: a.querySelector("details"), summary: a.querySelector("summary"), rows: a.querySelector("ul"), sig: "" };
}
function campMillPulsePaint207(panel, input, output, working, flow, order, feed) {
  let v = panel.flow207, g = panel.game, w = estateWords, t = estateMillText, s = campMillPulse207(input, output, working, flow, order, order.available), store = /* @__PURE__ */ Object.create(null);
  for (let id2 of ["pad_wood", "fwd_oak", "fwd_spruce"]) {
    let pad = g.pads.get(id2);
    if (pad?.built)
      for (let item of pad.stock) Object.hasOwn(Yc, item) && (store[item] = (store[item] || 0) + 1);
  }
  let available = Object.values(store).reduce((n, q) => n + q, 0);
  v.a.dataset.state = s, [w("На складах", "In storage"), w("Уже везут", "In transit"), w("На стеллаже", "On rack")].forEach((name, i) => t(v.labels[i], name)), [available, flow.total, output.stock.length].forEach((n, i) => t(v.values[i], String(n)));
  let copy = s === "stock" && feed.on ? w("Брёвна есть. Автоподвоз возьмёт партию, когда сможет.", "Logs are available. Auto supply will book a batch when ready.") : w(...campMillPulseWords207[s]);
  t(v.text, copy), t(v.summary, w("Остатки по породам", "Stock by species"));
  let entries = Object.entries(ns).map(([item, log]) => {
    let at = input.stock.reduce((n, id2) => n + (id2 === log), 0), carried = flow.incoming[log] || 0, raw = store[log] || 0, boards = output.stock.reduce((n, id2) => n + (id2 === item), 0);
    return { name: w(...{ log_pine: ["Сосна", "Pine"], log_birch: ["Берёза", "Birch"], log_oak: ["Дуб", "Oak"], log_spruce: ["Ель", "Spruce"] }[log]), raw, carried, at, boards };
  }).filter((r) => r.raw || r.carried || r.at || r.boards);
  v.details.hidden = !entries.length;
  let sig = qa() + JSON.stringify(entries);
  if (sig === v.sig) return;
  v.sig = sig;
  let nodes = entries.map((r) => {
    let li2 = document.createElement("li"), name = document.createElement("b"), line = document.createElement("small");
    return name.textContent = r.name, line.textContent = [[r.raw, w("на складе", "stored")], [r.carried, w("везут", "en route")], [r.at, w("на подаче", "at inlet")], [r.boards, w("досок", "planks")]].filter((x) => x[0]).map(([n, label]) => n + " " + label).join(" · "), li2.append(name, line), li2;
  });
  v.rows.replaceChildren(...nodes);
}
function campMillMount55(panel) {
  let d = panel.dialog, stage = (id2, art) => '<div class="mill55-step" data-stage55="' + id2 + '"><span>' + campEstateIcon46(art) + "</span><b></b><small></small></div>", arrow = '<i class="mill55-arrow" aria-hidden="true">›</i>', line = d.querySelector(".mill55-line");
  line.innerHTML = '<div class="mill55-line-head"><b></b><small></small></div><div class="mill55-steps">' + stage("input", "log") + arrow + stage("saw", "saw") + arrow + stage("output", "plank") + '</div><progress max="1" value="0"></progress>';
  let order = d.querySelector(".mill55-order"), metric = (key) => '<div data-count55="' + key + '"><dt></dt><dd></dd></div>';
  order.innerHTML = '<div class="mill55-order-head">' + campEstateIcon46("cart") + "<div><h3></h3><p></p></div></div><dl>" + metric("rack") + metric("carried") + metric("delivered") + '</dl><button type="button" data-mill55="book"></button>', campFeedControls56(panel), campMillPulseMount207(panel), panel.book55 = order.querySelector("[data-mill55=book]"), panel.book55.addEventListener("click", () => {
    campMillOrderBook55(panel.game) && panel.save(), panel.refresh();
  });
}
function campMillLocalize55(panel) {
  let q = (selector) => panel.dialog.querySelector(selector), w = estateWords;
  for (let [selector, ru2, en2] of [
    ["[data-stage55=input] b", "Подача", "Inlet"],
    ["[data-stage55=saw] b", "Пила", "Saw"],
    ["[data-stage55=output] b", "Доски", "Planks"],
    [".mill55-order-head h3", "Партия с настила", "Batch from the landing"],
    ["[data-count55=rack] dt", "Отложено", "Set aside"],
    ["[data-count55=carried] dt", "В пути", "In transit"],
    ["[data-count55=delivered] dt", "Принято", "Received"],
    [".mill56-feed strong", "Автоподвоз", "Auto supply"],
    [".mill56-depot span", "К стеллажу досок", "Open the plank rack"],
    [".mill56-watch small", "Найти", "Find"]
  ]) q(selector).textContent = w(ru2, en2);
  q(".mill55-line").setAttribute("aria-label", w("Пильная линия", "Saw line")), q(".mill55-line progress").setAttribute("aria-label", w("Текущий распил", "Current cut")), q(".mill56-feed").setAttribute("aria-label", q(".mill56-feed strong").textContent);
  let watch = q(".mill56-watch");
  watch.title = w("Найти носильщика", "Find the porter"), watch.setAttribute("aria-label", watch.title);
  let nav = q(".p45-switch");
  nav && (nav.setAttribute("aria-label", w("Лесопильный двор", "Sawmill yard")), nav.querySelector("[data-p45=crew]").textContent = w("Бригада", "Crew"), nav.querySelector("[data-p45=mill]").textContent = w("Пилорама", "Sawmill"));
  let back = q(".eh46-back");
  back && (back.title = w("Назад в хозяйство", "Back to the estate"), back.setAttribute("aria-label", back.title));
}
function campMillPaint55(panel, input, output, working, cut, flow) {
  let g = panel.game, d = panel.dialog, w = estateWords, t = estateMillText, order = campMillOrderInfo55(g), line = d.querySelector(".mill55-line"), card = d.querySelector(".mill55-order"), label = working ? w("Идёт распил", "Sawing") : input.stock.length ? w("Выход заполнен", "Outlet full") : w("Ждём брёвна", "Waiting for logs");
  t(line.querySelector(".mill55-line-head b"), label);
  let species = working && cut.log ? estateItem(Yc[cut.log]) : flow.total ? w("Везут", "En route") + " · " + flow.total : "";
  t(line.querySelector(".mill55-line-head small"), species), line.dataset.working = String(working), t(line.querySelector("[data-stage55=input] small"), input.stock.length + " / " + input.cap), t(line.querySelector("[data-stage55=output] small"), output.stock.length + " / " + (output.stock.length > output.cap ? output.cap + B.sawmill.needOver : output.cap));
  let bar = line.querySelector("progress");
  bar.hidden = !working, bar.value = Math.min(1, g.sawProgress || 0), t(line.querySelector("[data-stage55=saw] small"), working ? Math.round(bar.value * 100) + "%" : "—");
  let active = order.phase !== "idle" && order.phase !== "done" && order.phase !== "locked", phase = order.phase, status;
  phase === "waiting" ? status = order.blocked ? w("Ждём место на подаче", "Waiting for inlet space") : w("Ждём носильщика", "Waiting for a porter") : phase === "carrying" ? status = w("Носильщик везёт груз", "Porter en route") : phase === "rack" ? status = order.worker ? w("Носильщик на погрузке", "Porter collecting") : w("Ожидает на настиле", "Ready at the landing") : phase === "done" ? status = w("Партия принята", "Batch received") : status = w("Брёвен на настиле", "Logs on the landing") + " · " + order.pile, t(card.querySelector("p"), status);
  let counts = card.querySelector("dl");
  if (counts.hidden = !order.total, order.total)
    for (let key of ["rack", "carried", "delivered"])
      t(counts.querySelector('[data-count55="' + key + '"] dd'), key === "delivered" ? order.delivered + " / " + order.total : String(order[key]));
  let button = panel.book55;
  button.hidden = active, button.disabled = order.available <= 0;
  let offer = order.available;
  t(button, offer ? w("В распил", "Send to mill") + " · " + offer : w("Нужны свободные брёвна", "Waiting for spare logs"));
  let hint = offer ? w("В распил", "Send to mill") + " · " + offer + w(". На настиле останется бревно для продажи.", ". One log remains for sale.") : button.textContent;
  button.setAttribute("aria-label", hint), campMillPulsePaint207(panel, input, output, working, flow, order, campFeedPaint56(panel, order, output));
}
var EstateMillPanel = class {
  constructor(game, parent, joy, save, openDistrict) {
    this.game = game, this.joy = joy, this.save = save, this.openDistrict = openDistrict, this.timer = 0;
    let entry = document.createElement("button");
    entry.type = "button", entry.className = "estate-mill-entry", entry.hidden = !0, entry.addEventListener("click", () => this.show(entry)), parent.appendChild(entry), this.entry = entry;
  }
  get open() {
    return !!this.dialog?.open;
  }
  tick(dt, blocked) {
    let g = this.game, h = g.world.hero, p = g.pads.get("saw_in").spot;
    if (this.entry.hidden = blocked || this.open || !g.isBuilt("sawmill") || Math.hypot(h.x - p.x, h.z - p.z) > 5.1, !this.entry.hidden) {
      let label = estateWords("Пилорама", "Sawmill");
      this.entry.textContent !== label && (this.entry.textContent = label);
    }
    this.open && (this.timer -= dt) <= 0 && (this.timer = 0.27, this.refresh());
  }
  mount() {
    let d = document.createElement("dialog");
    d.className = "estate-mill-panel", d.setAttribute("aria-labelledby", "estate-mill-title"), d.innerHTML = '<header><h2 id="estate-mill-title"></h2><button type="button" class="estate-mill-close">×</button></header><div class="estate-mill-body"><section class="estate-mill-run mill55-line"></section><section class="mill55-order"></section><section class="estate-mill-priority"><b></b><div role="group"></div><p></p></section><section class="estate-mill-demand"><b></b><ul></ul></section><section class="estate-mill-dispatch" hidden><h3></h3></section><section class="estate-mill-kiln"><b></b><p></p><button type="button"></button></section></div>', document.body.appendChild(d), this.dialog = d, this.openCrew45 && campMillSwitch45(d.querySelector("header"), "mill", () => this.openCrew45());
    let group = d.querySelector('.estate-mill-priority [role="group"]');
    this.modes = {};
    for (let mode of estateMillModes) {
      let b = document.createElement("button");
      b.type = "button", b.setAttribute("aria-pressed", "false"), b.addEventListener("click", () => {
        estateMillChooseMode(this.game, mode) && (this.refresh(), this.save());
      }), group.appendChild(b), this.modes[mode] = b;
    }
    d.querySelector(".estate-mill-close").addEventListener("click", () => d.close());
    let open = (district) => {
      d.close(), this.openDistrict(district);
    };
    d.querySelector(".estate-mill-kiln button").addEventListener("click", () => open("kiln")), this.dispatch = d.querySelector(".estate-mill-dispatch"), this.routes = {};
    for (let route of Object.keys(estateMillRoutes)) {
      let row = document.createElement("div"), title = document.createElement("b"), body = document.createElement("p"), button = document.createElement("button");
      button.type = "button", row.className = "estate-mill-route", row.hidden = !0, button.addEventListener("click", () => open(route)), row.append(title, body, button), this.dispatch.appendChild(row), this.routes[route] = { row, title, body, button };
    }
    d.addEventListener("close", () => {
      (this.invoker?.isConnected && !this.invoker.hidden ? this.invoker : document.querySelector(".estate-compass:not([hidden])"))?.focus({ preventScroll: !0 });
    }), campMillMount55(this);
  }
  show(invoker) {
    if (!(!this.game.isBuilt("sawmill") || this.open)) {
      if (this.dialog || this.mount(), this.invoker = invoker, this.joy?.keys.clear(), this.joy?.release(), this.game.estateLessons) {
        let seen = this.game.estateLessons.seen, save = !seen.millControl || this.game.estateLessonKey === "millSupply" && !seen.millSupply;
        seen.millControl = !0, this.game.estateLessonKey === "millSupply" && (seen.millSupply = !0), save && this.save();
      }
      this.refresh(), this.dialog.showModal(), this.dialog.querySelector(".estate-mill-close").focus({ preventScroll: !0 });
    }
  }
  refreshDispatch() {
    let g = this.game, w = estateWords, lines = {
      mill: RiverLogic.info(g).roadBuilt && (estateSupplyStatus(g, "mill") || w("Дорога открыта. Подвода готовится к рейсу.", "Road open. The wagon is waiting to depart.")),
      timber: g.timber?.level && estateTimberStatus(g)
    }, transfer = typeof estateTransferStatus == "function" ? estateTransferStatus(g) : "";
    transfer && lines.timber && !lines.timber.includes(transfer) && (lines.timber += " · " + transfer), estateMillText(this.dispatch.firstChild, w("Куда идут материалы", "Where supplies go"));
    for (let [id2, { row, title, body, button }] of Object.entries(this.routes))
      row.hidden = !lines[id2], !row.hidden && (estateMillText(title, w(...estateMillRoutes[id2])), estateMillText(body, lines[id2]), estateMillText(button, w("На карте", "On the map")), button.setAttribute("aria-label", w("Открыть на карте. ", "Open on the map. ") + title.textContent));
    this.dispatch.hidden = !Object.values(lines).some(Boolean);
  }
  refresh() {
    let g = this.game, d = this.dialog, w = estateWords, use = estateMillManaged(g);
    this.labelsLang55 !== qa() && (campMillLocalize55(this), this.labelsLang55 = qa());
    let el2 = (q) => d.querySelector(q), input = g.pads.get("saw_in"), output = g.pads.get("saw_out"), state = estateMillState(g), plan = estateMillPlan(g), working = g.sawWorking(), cut = use ? estateMillCut(g) : { log: input.stock[g.sawPick().i] }, flow = estateMillSources(g);
    estateMillText(el2("h2"), w("Пилорама лагеря", "Camp sawmill")), el2(".estate-mill-close").setAttribute("aria-label", w("Закрыть пилораму", "Close sawmill")), campMillPaint55(this, input, output, working, cut, flow), el2(".estate-mill-priority").dataset.locked56 = String(!use), estateMillText(el2(".estate-mill-priority b"), w("Приоритет распила", "Sawing priority"));
    for (let [mode, button] of Object.entries(this.modes))
      estateMillText(button, w(...estateMillModeText[mode])), button.disabled = !use, button.setAttribute("aria-pressed", String(state.mode === mode));
    estateMillText(el2(".estate-mill-priority p"), use ? w(...estateMillModeInfo[state.mode]) : w("Пилорама II · Дом лесорубов", "Sawmill II · Lumberjacks’ hut"));
    let needs = el2(".estate-mill-demand"), rows = plan.ranked;
    if (needs.hidden = !rows.length, rows.length) {
      estateMillText(needs.querySelector("b"), w("Каких досок не хватает", "Planks needed"));
      let demandHint = (row) => {
        let door = estateMillDoors[row.log];
        return door && !g.isBuilt(door.id) && !row.atMill && !flow.incoming[row.log] && !flow.raw[row.log] ? w(...door.hint) : row.buildMissing && row.supplyMissing ? w("Стройки и цеха", "Construction and production") : row.buildMissing ? w("Стройки", "Construction") : row.supplyMissing ? w("Цеха и отгрузки", "Workshops and shipments") : w("Заказ торговца", "Merchant order");
      }, supplyHint = (row) => {
        let stock = [];
        return row.atMill && stock.push(w("На подаче ", "At the inlet ") + row.atMill), flow.incoming[row.log] && stock.push(w("Везут ", "En route ") + flow.incoming[row.log]), flow.raw[row.log] && stock.push(w("Свободные брёвна на складах ", "Available logs in storage ") + flow.raw[row.log]), stock.join(" · ") || w("Нет брёвен этой породы", "No logs of this species");
      }, needsRows = rows.map((row) => ({ name: estateItem(row.item), qty: row.deficit, target: demandHint(row), supply: supplyHint(row) })), list = needs.querySelector("ul"), key = qa() + JSON.stringify(needsRows);
      if (list.dataset.stock !== key) {
        list.dataset.stock = key, list.innerHTML = "";
        for (let row of needsRows) {
          let li2 = document.createElement("li"), title = document.createElement("span"), amount = document.createElement("b"), hint = document.createElement("small");
          hint.textContent = row.target + " · " + row.supply, title.textContent = row.name, amount.textContent = String(row.qty), li2.append(title, amount, hint), list.appendChild(li2);
        }
      }
    }
    this.refreshDispatch();
    let kiln = el2(".estate-mill-kiln"), k = estateKilnState(g);
    if (kiln.hidden = !g.isBuilt("charcoal") && !g.timber?.level, kiln.hidden) return;
    estateMillText(kiln.querySelector("b"), w("Щепная печь", "Offcut kiln"));
    let eligible = estateKilnEligible(g), text = k.built ? estateKilnStatus(g) : k.build ? w("Строится. Готово через ", "Under construction. Ready in ") + meadowWaitText(Math.max(0, (k.build - meadowNow()) / 1e3)) : eligible ? w("Носильщики будут возить обрезки, из трёх печь сделает один уголь.", "Porters bring the offcuts. The kiln turns three into one coal.") : w("Откроется после второй пильной рамы у реки и углежогни в лагере.", "Unlocks after the second river saw frame and the camp charcoal kiln.");
    estateMillText(kiln.querySelector("p"), text);
    let route = kiln.querySelector("button");
    route.hidden = !eligible, estateMillText(route, w("Печь на карте", "Kiln on the map"));
  }
}, campSortSpot52 = { x: -3.75, z: -1.92 }, campSortSource52 = "@sort52";
function campSortRestore52(raw) {
  let count = (n) => Number.isSafeInteger(n) && n > 0 ? n : 0, stock = Array.isArray(raw?.stock) ? raw.stock.filter(is).slice(0, 72) : [], keep = {};
  for (let [k, n] of Object.entries(raw?.keep || {})) is(k) && count(n) && (keep[k] = Math.min(n, 96));
  return { stock, keep, received: count(raw?.received), recovered: count(raw?.recovered), delivered: count(raw?.delivered) };
}
function campSortState52(g) {
  return g.sort52 ??= campSortRestore52(null);
}
function campSortOpen52(g) {
  return g.stats.firstSale >= 0 && g.stats.unloads > (g.sort52?.received || 0);
}
function campSortNear52(g) {
  return !g.passenger39?.aboard && Math.hypot(g.world.hero.x - campSortSpot52.x, g.world.hero.z - campSortSpot52.z) <= 0.96;
}
function campSortCapacity52(g) {
  return g.isBuilt("warehouse4") ? 72 : g.isBuilt("warehouse3") ? 48 : g.isBuilt("warehouse2") ? 24 : 12;
}
function campSortUsed52(g) {
  return (g.sort52?.stock.length || 0) + g.workers.list.reduce((n, w) => n + (w.estateJob?.source === campSortSource52 ? w.bag.length : 0), 0);
}
function campSortFree52(g) {
  return campSortOpen52(g) ? Math.max(0, campSortCapacity52(g) - campSortUsed52(g)) : 0;
}
function campSortRescue52(g, item) {
  return typeof campLootRescue52 == "function" ? campLootRescue52(g, item) : !g.salePads().some((p) => p.spot.accepts.includes(item) || estateProductPad(item) === p.spot.id);
}
function campSortInfo52(g) {
  let s = campSortState52(g), open = campSortOpen52(g), porters = g.workers.list.filter((w) => w.kind === "porter"), active = porters.filter((w) => w.estateJob?.source === campSortSource52), worker = active.find((w) => w.bag.length) || active[0] || null;
  return {
    open,
    rescue: !open && (!!s.stock.length || g.bag.some((id2) => campSortRescue52(g, id2))),
    near: campSortNear52(g),
    capacity: campSortCapacity52(g),
    stock: s.stock,
    carried: active.flatMap((w) => w.bag),
    porters: porters.length,
    worker,
    item: worker?.estateJob.item || "",
    dest: worker?.estateJob.dest || "",
    phase: worker?.estateJob.phase || "",
    received: s.received + s.recovered,
    delivered: s.delivered
  };
}
function campSortWithdraw52(g, item) {
  let s = campSortState52(g), slot = s.stock.indexOf(item);
  if (slot < 0 || !campSortNear52(g) || g.bag.length + g.pending.length >= g.cap) return !1;
  let protectedBefore = Math.min(g.bagCount(item), Math.max(s.keep[item] || 0, campRiverHeld(g, item)));
  return s.stock.splice(slot, 1), s.keep[item] = protectedBefore + 1, g.bag.push(item), g.estateCommitted = !0, g.events.push({ type: "sortWithdraw52", item, fromSlot: slot, slot: g.bag.length - 1 }), !0;
}
function campSortOffer52(g, item) {
  if (!g.bagCount(item) || campSortUsed52(g) >= campSortCapacity52(g) || !campSortOpen52(g) && !campSortRescue52(g, item)) return !1;
  let protectedQty = Math.max(g.sort52?.keep[item] || 0, campRiverHeld(g, item));
  if (g.bagCount(item) <= protectedQty || campRangerReserve(g, item)) return !1;
  let recipe = campKitchenRecipes[g.journeyWalk?.kitchenRecipe];
  return !recipe?.[item] || g.bagCount(item) > recipe[item];
}
function campSortHero52(g, dt) {
  let s = campSortState52(g);
  if (!campSortNear52(g)) {
    (s.stood || Object.keys(s.keep).length) && (s.stood = 0, s.wait = 0, s.keep = {});
    return;
  }
  if (s.stood = (s.stood || 0) + dt, s.stood < B.pads.standDelay || !g.bag.length) return;
  let limit = campSortCapacity52(g) - campSortUsed52(g);
  if (!(limit <= 0)) {
    s.wait = Math.max(-dt, (s.wait || 0) - dt);
    for (let n = 0; n < limit && s.wait <= 0; n++) {
      let slot = g.bag.findIndex((item2) => campSortOffer52(g, item2));
      if (slot < 0) {
        s.wait = 0;
        return;
      }
      let [item] = g.bag.splice(slot, 1);
      s.stock.push(item), s.wait += 0.13, s.received++, g.stats.unloads++, g.estateCommitted = !0, g.events.push({ type: "sortDeposit52", item, fromSlot: slot, slot: s.stock.length - 1 });
    }
  }
}
function campSortLanding52(g, id2) {
  return id2 === "@yard52" || id2 === "@kitchen53" ? campYardSpot38 : id2 === "@bench52" ? Cn : id2 === campSortSource52 ? campSortSpot52 : g.pads.get(id2)?.spot || null;
}
function campFoodYield53(item) {
  return item === "meat" ? 3 : item === "berry" ? 2 : 0;
}
function campFoodOrder53(g, except = null) {
  let yard = g.yard38, active = !!yard?.cook && campYardReady38(g), stock = yard?.stock, meals = stock?.meals || 0, ingredients = (stock?.meat || 0) * 3 + (stock?.berry || 0) * 2, cooking = campFoodYield53(yard?.pot?.item), incoming = 0, target = 0;
  if (active) {
    let town = g.township38, inn = g.inn44, crates = town?.auto && g.forestLine38?.rail && g.isBuilt("gate_oak") ? Math.max(0, Math.min(2 - town.wagon.meals, campTownDemand38(town).meals - town.paid.meals - town.hand.meals - town.wagon.meals)) : 0, guestMeals = inn?.trip?.phase === "waitCamp" && g.forestLine38?.rail && (!inn.host || g.coins >= 2) ? inn.trip.size + Number(inn.host && !inn.credit) : 0;
    target = Math.min(9, 2 + campYardBeds38(g) + crates + guestMeals), yard.ranger && !g.awayGoods46 && (incoming += yard.trip.load.meat * 3 + yard.trip.load.berry * 2), incoming += yard.garden39.carrier.qty * 2, yard.host && !g.awayGoods46 && (incoming += g.campKitchen?.benchMeals45 || 0, yard.porter.phase === "returnMeals" && (incoming += yard.porter.qty));
    for (let w of g.workers.list) {
      let j = w.estateJob;
      w === except || j?.source !== campSortSource52 || j.dest !== "@kitchen53" && j.dest !== "@yard52" || (incoming += campFoodYield53(j.item) * (j.phase === "fetch" ? Math.max(w.bag.length, j.batch || 1) : w.bag.length));
    }
  }
  return { active, target, meals, ingredients, cooking, incoming, missing: Math.max(0, target - meals - ingredients - cooking - incoming) };
}
function campFoodRoom53(g, item, worker) {
  let yieldPerItem = campFoodYield53(item);
  if (!yieldPerItem || !g.yard38?.cook) return 0;
  let missing = campFoodOrder53(g, worker).missing;
  return Math.min(Math.ceil(missing / yieldPerItem), Math.max(0, campYardCapacity38(g) - g.yard38.stock[item]));
}
function campFoodItems53(g, items, w) {
  let distinct = [...new Set(items)];
  if (!g.yard38?.cook || !distinct.some(campFoodYield53)) return distinct;
  let { missing } = campFoodOrder53(g, w);
  return missing ? (missing <= 2 ? ["berry", "meat"] : ["meat", "berry"]).filter((id2) => distinct.includes(id2)).concat(distinct.filter((id2) => !campFoodYield53(id2))) : distinct;
}
function campFoodAway53(g, seconds) {
  return seconds < 6 || !g.yard38?.cook || !campYardReady38(g) ? !1 : !!g.sort52?.stock.some(campFoodYield53) || g.workers.list.some((w) => w.estateJob?.source === campSortSource52 && campFoodYield53(w.estateJob.item));
}
function campSortRoom52(g, id2, item, w, claims) {
  if (id2 === "@kitchen53") return campFoodRoom53(g, item, w);
  let promised = g.workers.list.reduce((sum, other) => other === w || other.estateJob?.dest !== id2 ? sum : other.estateJob.source === campSortSource52 && other.estateJob.phase === "fetch" ? sum + Math.max(other.bag.length, other.estateJob.batch || 1) : sum + other.bag.length, 0) + (claims?.space.get(id2) || 0);
  if (id2 === "@yard52") return campYardReady38(g) && ["meat", "berry"].includes(item) ? Math.max(0, campYardCapacity38(g) - g.yard38.stock[item] - promised) : 0;
  if (id2 === "@bench52") {
    let r = g.rifleHunt, plan = r?.level && campRifles[r.level];
    return item === "hide" && g.isBuilt("workbench") && plan ? Math.max(0, plan.hide - r.benchHides - promised) : 0;
  }
  let pad = g.pads.get(id2);
  if (!estatePadCanStore(pad, item)) return 0;
  let process = !!estateMillEnd[id2];
  if (process && estateInputScore(g, pad, item) < 0) return 0;
  let cap = process ? Math.min(pad.cap, estateInputLimit(g, pad, item)) : pad.cap;
  return Math.max(0, cap - pad.stock.length - promised);
}
function campSortRoute52(g, item, w, claims) {
  if (campFoodRoom53(g, item, w) > 0) return "@kitchen53";
  if (g.rifleHunt?.keepHides && campSortRoom52(g, "@bench52", item, w, claims)) return "@bench52";
  let best = "", rank = -1 / 0, protectedItem = CampStock.reserveForBuild(g, item) > CampStock.count(g, item);
  for (let [id2, p] of g.pads) {
    if (!p.built || id2.startsWith("fwd_") || !estatePadCanStore(p, item) || !campSortRoom52(g, id2, item, w, claims)) continue;
    let score = !!estateMillEnd[id2] ? protectedItem ? 4 : estateInputScore(g, p, item) : 30;
    score > rank && (best = id2, rank = score);
  }
  return best || (campSortRoom52(g, "@bench52", item, w, claims) ? "@bench52" : campSortRoom52(g, "@yard52", item, w, claims) ? "@yard52" : "");
}
function campSortAssign52(team, w) {
  let g = team.g, s = g.sort52;
  if (!s?.stock.length || w.kind !== "porter" || w.bag.length || w.pending.length || w.estateLoad || w.estateJob) return !1;
  let preference = campCrewRoute(w);
  if (preference !== "auto") {
    let regular = estateJobs(team, w, team.list.find((a) => a.kind === "porter") === w);
    if (regular && (preference === "mill" && regular.dest === "saw_in" || preference === "trade" && regular.crewSale)) return !1;
  }
  let claims = estateFetchClaims(team), booked = /* @__PURE__ */ new Map();
  for (let other of team.list) {
    let j = other.estateJob;
    j?.source !== campSortSource52 || j.phase !== "fetch" || booked.set(j.item, (booked.get(j.item) || 0) + Math.max(0, (j.batch || 1) - other.bag.length));
  }
  for (let item of campFoodItems53(g, s.stock, w)) {
    let free = s.stock.filter((x) => x === item).length - (booked.get(item) || 0);
    if (free <= 0) continue;
    let dest = campSortRoute52(g, item, w, claims);
    if (!dest) continue;
    let batch = Math.min(free, estateWorkerCapacity(team, w), campSortRoom52(g, dest, item, w, claims));
    return w.estateJob = { source: campSortSource52, item, dest, batch, phase: "fetch", wait: 0 }, w.tree = null, w.job = null, w.pad = null, estateResetRoute(w), !0;
  }
  return !1;
}
function campSortDone52(w) {
  w.estateJob = null, w.sortCheck52 = 2, w.estateCheck = 0, w.speed = 0, w.moving = !1, estateResetRoute(w);
}
function campSortStranded52(team, w, j, dt) {
  let g = team.g, s = campSortState52(g), item = w.bag[0], at = campSortSpot52;
  return !item || campSortUsed52(g) >= campSortCapacity52(g) || !campSortOpen52(g) && campLootReceiver52(g, item) ? !1 : (w.state = "toPad", w.pad = null, Math.hypot(w.x - at.x, w.z - at.z) > 0.94 ? (team.move(w, at.x, at.z, 0.29, dt), !0) : (w.state = "unload", w.moving = !1, w.speed = 0, w.rot = Math.atan2(at.x - w.x, at.z - w.z), (j.wait -= dt) > 0 || (j.wait = 0.16, g.events.push({ type: "estateDrop", worker: w, item, x: at.x, z: at.z, dest: campSortSource52 }), s.stock.push(w.bag.shift()), s.recovered++, w.carried++, g.estateCommitted = !0, w.bag.length || campSortDone52(w)), !0));
}
function campSortWorker52(team, w, dt) {
  if (w.kind !== "porter") return !1;
  let g = team.g, s = g.sort52;
  if (w.estateJob?.source !== campSortSource52 && (!s?.stock.length || w.estateJob || w.bag.length || w.pending.length || w.estateLoad || (w.sortCheck52 = (w.sortCheck52 || 0) - dt, w.sortCheck52 > 0) || (w.sortCheck52 = 1, !campSortAssign52(team, w))))
    return !1;
  let j = w.estateJob, fetch2 = j.phase === "fetch";
  if (fetch2 && (!s.stock.includes(j.item) || w.estateNoPath > 4))
    return w.bag.length ? (j.phase = "deliver", estateResetRoute(w), !0) : (campSortDone52(w), !0);
  let claims = fetch2 ? null : estateFetchClaims(team);
  if (!fetch2) {
    if (!w.bag.length)
      return campSortDone52(w), !0;
    if (j.dest !== campSortSource52 && (!campSortRoom52(g, j.dest, j.item, w, claims) || w.estateNoPath > 4)) {
      let dest = w.estateNoPath > 4 ? "" : campSortRoute52(g, j.item, w, claims);
      j.dest !== dest && (j.dest = dest || campSortSource52, estateResetRoute(w));
    }
  }
  let at = fetch2 ? campSortSpot52 : campSortLanding52(g, j.dest);
  if (w.state = fetch2 ? "toSrc" : "toPad", w.pad = !fetch2 && g.pads.has(j.dest) ? j.dest : null, Math.hypot(w.x - at.x, w.z - at.z) > 0.94)
    return team.move(w, at.x, at.z, 0.29, dt), !0;
  if (w.speed = 0, w.moving = !1, w.state = fetch2 ? "take" : "unload", w.rot = Math.atan2(at.x - w.x, at.z - w.z), (j.wait -= dt) > 0) return !0;
  j.wait = 0.17;
  let item = j.item;
  if (fetch2) {
    let idx = s.stock.indexOf(item);
    if (idx < 0) return !0;
    s.stock.splice(idx, 1), g.events.push({ type: "wToBag", worker: w, item, x: at.x, z: at.z, slot: w.bag.length }), w.bag.push(item), (w.bag.length >= j.batch || !s.stock.includes(item)) && (j.phase = "deliver", estateResetRoute(w));
  } else {
    if (j.dest === "@yard52" || j.dest === "@kitchen53") {
      if (!campYardReceive38(g, item, 1)) return !0;
    } else if (j.dest === "@bench52") g.rifleHunt.benchHides++;
    else if (j.dest === campSortSource52) s.stock.push(item);
    else {
      let p = g.pads.get(j.dest);
      p.stock.push(item), g.itemSeen[item] ??= g.time, g.events.push({ type: "wToPad", worker: w, item, pad: j.dest, fromSlot: 0, slot: p.stock.length - 1 });
    }
    j.dest.startsWith("@") && g.events.push({ type: "estateDrop", worker: w, item, x: at.x, z: at.z, dest: j.dest }), w.bag.shift(), j.dest !== campSortSource52 && (s.delivered++, w.carried++), w.bag.length || campSortDone52(w);
  }
  return g.estateCommitted = !0, !0;
}
function campSortAway52(g, seconds, alongsideKitchen = !1, worked55 = 0) {
  let s = g.sort52;
  if (seconds < 5 || !s) return;
  let stranded = new Set(g.workers.list.filter((w) => {
    let item = w.bag[0], j = w.estateJob || {};
    return item && !w.pending.length && !w.estateLoad && !j.product && j.source !== campSortSource52 && j.source !== campMillOrderSource55 && (j.phase === "deliver" || ["hunter", "porter"].includes(w.kind)) && !estateDeliveryPoint(g, j, item, j.dest) && !estateDestination(g, item, !0, (id2) => estateHaulRoom(g, id2, item, w) > 0) && !estateStorageDestination(g, item, j.source);
  })), crew = g.workers.list.filter((w) => w.kind === "porter" || stranded.has(w));
  if (!crew.length) return;
  let elapsed = 0, advance = (step) => {
    if (elapsed < worked55) {
      let overlap = Math.min(step, worked55 - elapsed);
      if (step -= overlap, elapsed += overlap, step <= 0) return;
    }
    if (!s.stock.length && !crew.some((w) => w.estateJob?.source === campSortSource52 || stranded.has(w) && w.bag.length)) {
      elapsed += step;
      return;
    }
    let start = g.time, eventCount = g.events.length, base = elapsed;
    elapsed += step;
    for (let used = 0; used < step - 1e-6 && !(!crew.some((w) => w.estateJob?.source === campSortSource52 || stranded.has(w) && w.bag.length && campSortUsed52(g) < campSortCapacity52(g)) && ![...new Set(s.stock)].some((item) => campSortRoute52(g, item, null, null))); ) {
      let dt = Math.min(0.2, step - used);
      used += dt, g.time = start + base + used;
      let working = !1;
      for (let w of crew)
        w.pending.length || stranded.has(w) && w.bag.length && campSortUsed52(g) >= campSortCapacity52(g) || !w.estateJob && !w.bag.length && !campSortAssign52(g.workers, w) || (estateWorkerStep(g.workers, w, dt), working = !0);
      if (!working) break;
    }
    g.time = start, g.events.length = eventCount;
  };
  if (alongsideKitchen) return advance;
  advance(Math.min(1800, seconds));
}
var campMillFeedReserve56 = 3;
function campMillFeedLearned56(g) {
  let s = g.millOrder55;
  return g.isBuilt("sawmill") && !!s?.kinds.length && (s.orders > 1 || s.delivered >= s.kinds.length);
}
function campMillFeedRestore56(raw) {
  let n = raw?.autoOrders;
  return { on: raw?.on === !0, autoOrders: Number.isSafeInteger(n) && n > 0 ? n : 0 };
}
function campMillFeedOn56(g) {
  return g.millFeed56?.on === !0 && campMillFeedLearned56(g);
}
function campMillFeedSet56(g, on2) {
  if (typeof on2 != "boolean" || !campMillFeedLearned56(g)) return !1;
  let s = g.millFeed56 ??= campMillFeedRestore56();
  if (s.on === on2) return !1;
  if (s.on = on2, g.feedNext56 = 0, on2) for (let w of g.workers.list) {
    let job = w.estateJob;
    w.kind === "porter" && job?.phase === "fetch" && job.source === "pad_wood" && job.dest === "saw_in" && estateFinishFetch(w);
  }
  return g.estateCommitted = !0, !0;
}
function campMillFeedPlan56(g) {
  if (!campMillFeedLearned56(g)) return { status: "locked" };
  if (!g.millFeed56?.on) return { status: "off" };
  if (campMillOrderActive55(g)) return { status: "carrying" };
  let input = g.pads.get("saw_in"), out = g.pads.get("saw_out"), incoming = estateInbound(g, "saw_in") + estatePlannedHaul(g, "saw_in"), pending = input.stock.length + incoming, boardRoom = out.cap - out.stock.length - pending;
  if (boardRoom <= 0) return { status: "outlet" };
  if (pending >= Math.min(6, input.cap)) return { status: "inlet" };
  let room = Math.min(boardRoom, input.cap - pending), kinds = campMillOrderOffer55(g, !0).slice(0, room);
  if (!kinds.length) return { status: "reserve" };
  let worker = g.workers.list.find((w) => w.kind === "porter" && !w.estateJob && !w.bag.length && !w.pending.length && !w.estateLoad && !(w.millRetry55 > g.time));
  return worker ? { status: "ready", kinds, worker } : { status: "porter" };
}
function campMillFeedInfo56(g) {
  let { status } = campMillFeedPlan56(g);
  return { unlocked: status !== "locked", on: status !== "off" && status !== "locked", status, reserve: campMillFeedReserve56, autoOrders: g.millFeed56?.autoOrders || 0 };
}
function campMillFeedBook56(g, plan) {
  return plan.status !== "ready" ? !1 : (campMillOrderCommit55(g, plan.kinds), campMillOrderAssign55(g, plan.worker), g.millFeed56.autoOrders++, !0);
}
function campMillFeedTick56(g) {
  !g.millFeed56?.on || g.time < (g.feedNext56 || 0) || campMillOrderActive55(g) || (g.feedNext56 = g.time + 0.8, campMillFeedBook56(g, campMillFeedPlan56(g)));
}
var campMillOrderSource55 = "@mill55";
function campMillOrderRestore55(raw) {
  let logs = (a) => Array.isArray(a) ? a.filter((id2) => Object.hasOwn(Yc, id2)).slice(0, 3) : [], kinds = logs(raw?.kinds);
  return {
    orders: kinds.length && Number.isSafeInteger(raw?.orders) ? Math.max(1, raw.orders) : 0,
    kinds,
    rack: logs(raw?.rack),
    delivered: Number.isSafeInteger(raw?.delivered) ? Math.max(0, Math.min(kinds.length, raw.delivered)) : 0
  };
}
function campMillOrderActive55(g) {
  let s = g.millOrder55;
  return !!s?.kinds.length && s.delivered < s.kinds.length;
}
function campMillOrderCarrier55(g) {
  return g.workers.list.find((w) => w.estateJob?.source === campMillOrderSource55);
}
function campMillOrderOffer55(g, feed = !1) {
  if (!g.isBuilt("sawmill") || campMillOrderActive55(g)) return [];
  let p = g.pads.get("pad_wood"), eligible = [], claims = estateFetchClaims(g.workers), native = (w) => w.kind === "porter" && !w.bag.length && !w.pending.length && !w.estateLoad && w.estateJob?.phase === "fetch" && w.estateJob.source === "pad_wood" && w.estateJob.dest === "saw_in", reassigned = g.workers.list.find(native), free = 0;
  for (let id2 of new Set(p.stock)) {
    if (!Object.hasOwn(Yc, id2)) continue;
    let claimed = 0;
    for (let w of g.workers.list) {
      let j = w.estateJob;
      w !== reassigned && j?.phase === "fetch" && j.source === "pad_wood" && j.item === id2 && (claimed += claims.amounts.get(w) ?? Math.max(0, estateWorkerCapacity(g.workers, w) - w.bag.length));
    }
    let orderNeed = Math.max(0, campRiverHeld(g, id2) - g.bagCount(id2)), qty = Math.max(0, CampStock.forWork(g, p, id2) - claimed - orderNeed);
    if (free += qty, !feed || campMillOrderRoom55(g, id2, null)) for (let i = 0; i < Math.min(3, qty); i++) eligible.push(id2);
  }
  let common = CampStock.count(g, "log") - CampStock.reserveForBuild(g, "log"), available = feed ? Math.min(free, common) - campMillFeedReserve56 : Math.min(free - 1, common);
  return eligible.slice(0, Math.max(0, Math.min(3, available)));
}
function campMillOrderBook55(g) {
  let kinds = campMillOrderOffer55(g);
  return kinds.length ? campMillOrderCommit55(g, kinds) : !1;
}
function campMillOrderCommit55(g, kinds) {
  let p = g.pads.get("pad_wood");
  for (let id2 of kinds) p.stock.splice(p.stock.lastIndexOf(id2), 1);
  g.millOrder55 = { orders: (g.millOrder55?.orders || 0) + 1, kinds, rack: kinds.slice(), delivered: 0 };
  let w = g.workers.list.find((w3) => w3.kind === "porter" && !w3.bag.length && !w3.pending.length && !w3.estateLoad && w3.estateJob?.phase === "fetch" && w3.estateJob.source === "pad_wood" && w3.estateJob.dest === "saw_in");
  return w && (w.estateJob = null, w.estateCheck = 0, estateResetRoute(w), campMillOrderAssign55(g, w)), g.estateCommitted = !0, !0;
}
function campMillOrderRoom55(g, item, w, fetching = !1) {
  let inlet = g.pads.get("saw_in");
  return g.padRoom(inlet, item) && estateInputScore(g, inlet, item) >= 0 && estateHaulRoom(g, "saw_in", item, w) > (fetching && w?.bag.length || 0);
}
function campMillOrderInfo55(g) {
  let s = g.millOrder55, inlet = g.pads.get("saw_in"), out = g.pads.get("saw_out"), worker = campMillOrderCarrier55(g) || null, open = g.isBuilt("sawmill"), active = campMillOrderActive55(g), rack = s?.rack || [], bag = worker?.bag || [], blocked = active && ![...rack, ...bag].some((id2) => campMillOrderRoom55(g, id2, worker)), phase = open ? active ? blocked ? "waiting" : bag.length ? "carrying" : "rack" : s?.orders ? "done" : "idle" : "locked";
  return {
    open,
    phase,
    blocked,
    available: campMillOrderOffer55(g).length,
    orders: s?.orders || 0,
    kinds: s?.kinds || [],
    total: s?.kinds.length || 0,
    pile: g.pads.get("pad_wood").stock.length,
    rack: rack.length,
    carried: bag.length,
    delivered: s?.delivered || 0,
    inlet: inlet.stock.length,
    boards: out.stock.length,
    worker
  };
}
function campMillOrderFinish55(w) {
  w.estateJob = null, w.pad = null, w.state = "tea", w.estateCheck = 0, w.speed = 0, w.moving = !1, estateResetRoute(w);
}
function campMillOrderAssign55(g, w) {
  if (w.estateJob || w.bag.length || w.pending.length || w.estateLoad || w.millRetry55 > g.time || campMillOrderCarrier55(g)) return !1;
  let item = g.millOrder55.rack.find((id2) => campMillOrderRoom55(g, id2, w));
  return item ? (w.estateJob = { source: campMillOrderSource55, dest: "saw_in", phase: "fetch", item, wait: 0 }, w.tree = null, w.job = null, estateResetRoute(w), !0) : !1;
}
function campMillOrderWorker55(team, w, dt) {
  let g = team.g, s = g.millOrder55;
  if (w.kind !== "porter" || !campMillOrderActive55(g) || w.estateJob?.source !== campMillOrderSource55 && !campMillOrderAssign55(g, w)) return !1;
  let j = w.estateJob, fetch2 = j.phase === "fetch", index = fetch2 ? s.rack.findIndex((id2) => campMillOrderRoom55(g, id2, w, !0)) : -1;
  if (fetch2 && (index < 0 || w.bag.length >= estateWorkerCapacity(team, w) || w.estateNoPath > 4))
    return w.bag.length ? (j.phase = "deliver", j.item = w.bag[0], estateResetRoute(w), !0) : (w.millRetry55 = g.time + 4, campMillOrderFinish55(w), !0);
  if (!fetch2 && !w.bag.length)
    return campMillOrderFinish55(w), !0;
  !fetch2 && !j.returning && (!campMillOrderRoom55(g, w.bag[0], w) || w.estateNoPath > 4) && (j.returning = !0, j.dest = campMillOrderSource55, estateResetRoute(w));
  let rack = fetch2 || j.returning, p = g.pads.get(rack ? "pad_wood" : "saw_in"), at = rack ? { x: p.spot.x - 0.98, z: p.spot.z + 0.44 } : p.spot;
  if (w.state = fetch2 ? "toSrc" : "toPad", w.pad = fetch2 ? null : p.spot.id, Math.hypot(w.x - at.x, w.z - at.z) > 0.93)
    return team.move(w, at.x, at.z, 0.24, dt), !0;
  if (w.state = fetch2 ? "take" : "unload", w.speed = 0, w.moving = !1, w.rot = Math.atan2(at.x - w.x, at.z - w.z), (j.wait -= dt) > 0) return !0;
  if (j.wait = 0.16, fetch2) {
    let [item] = s.rack.splice(index, 1);
    j.item = item, g.events.push({ type: "wToBag", worker: w, item, x: p.spot.x - 1.33, z: p.spot.z + 0.03, y: 0.48, slot: w.bag.length }), w.bag.push(item), (!s.rack.length || w.bag.length >= estateWorkerCapacity(team, w)) && (j.phase = "deliver", j.item = w.bag[0], estateResetRoute(w));
  } else {
    let item = w.bag.shift();
    j.returning ? (s.rack.push(item), g.events.push({ type: "estateDrop", worker: w, item, x: p.spot.x - 1.33, z: p.spot.z + 0.03, y: 0.48, dest: campMillOrderSource55 })) : (p.stock.push(item), g.itemSeen[item] ??= g.time, s.delivered++, w.carried++, g.events.push({ type: "wToPad", worker: w, item, pad: "saw_in", fromSlot: 0, slot: p.stock.length - 1 })), w.bag.length ? j.item = w.bag[0] : (j.returning && (w.millRetry55 = g.time + 2), campMillOrderFinish55(w));
  }
  return g.estateCommitted = !0, !0;
}
function campMillOrderAway55(g, seconds) {
  if (seconds < 5 || !campMillOrderActive55(g) && !campMillFeedOn56(g)) return 0;
  let porters = g.workers.list.filter((w) => w.kind === "porter");
  if (!porters.length) return 0;
  let clock = g.time, events = g.events.length, used = 0, max = Math.min(120, seconds), canSaw = seconds >= B.offline.minSec;
  try {
    for (; used + 1e-6 < max; ) {
      if (!campMillOrderActive55(g)) {
        let plan = campMillFeedPlan56(g);
        if (!campMillFeedBook56(g, plan) && !(plan.status === "inlet" && canSaw && g.sawWorking()) && plan.status !== "porter") break;
      }
      let current = campMillOrderCarrier55(g);
      if (campMillOrderActive55(g) && !current && !g.millOrder55.rack.some((id2) => campMillOrderRoom55(g, id2, null)) && !(canSaw && g.sawWorking())) break;
      let dt = Math.min(0.2, max - used);
      if (used += dt, g.time = clock + used, canSaw) {
        let out = g.pads.get("saw_out"), before = out.stock.length;
        g.stepSawmill(dt * B.offline.eff), g.awayGoods46 && (g.awayGoods46.baseBoards += out.stock.length - before);
      }
      for (let w of porters)
        w.pending.length || campMillOrderWorker55(g.workers, w, dt) || (w.estateJob || w.bag.length || w.estateLoad || campSortAssign52(g.workers, w)) && estateWorkerStep(g.workers, w, dt);
    }
  } finally {
    for (let w of porters) w.millRetry55 > 0 && (w.millRetry55 = clock + Math.max(0, w.millRetry55 - g.time));
    g.time = clock, g.events.length = events;
  }
  return used;
}
var CampStock = {
  sources: ["pad_wood", "saw_out", "pad_meat", "pad_wool", "pad_fur", "pad_hide", "pad_berry", "pad_ore", "tan_out", "coal_out", "smelt_out", "spin_out", "lodge_out", "jam_out", "fwd_oak", "fwd_spruce"],
  matches(want, item) {
    return want === item || want === "log" && item.startsWith("log_") || want === "plank" && item.startsWith("plank_");
  },
  free(g, pad, item) {
    if (!pad?.built) return 0;
    let n = 0;
    for (let unit of pad.stock) unit === item && n++;
    for (let c of g.customers) c.pad === pad.spot.id && c.want === item && (c.state === "take" || c.state === "walk" && c.after === "take") && (n -= Math.max(0, c.n - c.got.length));
    return Math.max(0, n);
  },
  find(g, want) {
    for (let id2 of this.sources) {
      let p = g.pads.get(id2);
      if (!p?.built || !p.stock.length) continue;
      let keys = Array.from(new Set(p.stock)).filter((k) => this.matches(want, k)).sort((a, b) => (nt.prices[a] || 0) - (nt.prices[b] || 0));
      for (let item of keys) if (this.free(g, p, item) > 0) return { p, item };
    }
    return null;
  },
  count(g, want) {
    let n = 0;
    for (let id2 of this.sources) {
      let p = g.pads.get(id2);
      if (p?.built) for (let item of new Set(p.stock)) this.matches(want, item) && (n += this.free(g, p, item));
    }
    return n;
  },
  forWork(g, pad, item) {
    let free = this.free(g, pad, item);
    if (!free) return 0;
    let reserved = this.reserveForBuild(g, item);
    return reserved ? Math.max(0, Math.min(free, this.count(g, item) - reserved)) : free;
  },
  carried(g, want) {
    let total = g.bagCount(want);
    for (let worker of g.workers.list) for (let item of worker.bag) this.matches(want, item) && total++;
    return total;
  },
  take(g, want, bag = !0) {
    if (bag) {
      let slot2 = g.bag.findIndex((item) => this.matches(want, item));
      if (slot2 >= 0) return { item: g.bag.splice(slot2, 1)[0], slot: slot2 };
    }
    let found = this.find(g, want);
    if (!found) return null;
    let slot = found.p.stock.lastIndexOf(found.item);
    return found.p.stock.splice(slot, 1), { item: found.item, pad: found.p.spot.id, slot };
  },
  reserveForBuild(g, item, fromPack = 0) {
    let keep = 0, claim = (key, amount) => {
      if (amount <= 0 || !this.matches(key, item)) return;
      let other = 0;
      key !== item && (other = Math.max(0, this.count(g, key) - this.count(g, item))), keep = Math.max(keep, amount - g.bagCount(key) + fromPack - other);
    };
    for (let p of g.visibleHolos()) {
      let r = g.remaining(p.id);
      for (let [key, n] of Object.entries(r.items)) claim(key, n);
    }
    let tim = estateTimberSite(g);
    if (tim) for (let k of ["plank_birch", "leather"]) tim.cost[k] && claim(k, tim.cost[k] - (tim.paid[k] || 0));
    claim("plank_birch", estateSiteDue(estateBufferSite(g), "plank_birch"));
    let q = g.pastures?.project;
    if (q && claim("plank", q.wood - q.paidWood), claim("plank_birch", SettlementLogic.buildingNeed(g, "plank_birch")), item === "leather" && claim("leather", TrailLogic.reserveFor(g, "leather")), g.isBuilt("gate_oak") && item.startsWith("plank_")) {
      let r = RiverLogic.info(g);
      r.unlocked && !r.roadBuilt && claim("plank", Math.max(0, 12 - (g.estateRoadPaid || 0)));
    }
    return Math.max(0, keep);
  },
  forSale(g, p, item, strict = !1) {
    let free = this.free(g, p, item);
    if (!g.isBuilt("sawmill") && !(g.builds.get("sawmill")?.state === "holo" && g.coins >= g.remaining("sawmill").coins)) return free;
    let protectedCount = this.reserveForBuild(g, item);
    return item.startsWith("plank_") && (protectedCount += estateProductionBoards(g, item)), item === "ingot" && (protectedCount += Math.max(0, RiverLogic.stockNeed(g, item) + estateTimberRoom(g, item) - CampStock.carried(g, item))), p.spot.id === "pad_wood" && campMillOrderActive55(g) && (protectedCount = Math.max(protectedCount, campRiverHeld(g, item) - g.bagCount(item))), p.spot.id === "pad_wood" && !campMillOrderActive55(g) && !campMillFeedOn56(g) && g.isBuilt("sawmill") && g.pads.get("saw_in").stock.length < 3 && g.pads.get("saw_out").stock.length < 16 && (protectedCount = Math.max(protectedCount, 3)), !strict && g.coins < 30 && !g.table && (protectedCount = Math.min(protectedCount, Math.floor(free * 0.75))), p.spot.id === "pad_wood" && campMillFeedOn56(g) && (protectedCount = Math.max(protectedCount, campRiverHeld(g, item) - g.bagCount(item))), Math.max(0, free - protectedCount);
  }
};
function estateProductionBoards(g, item) {
  let needed = RiverLogic.stockNeed(g, item) + estateTimberDemand58(g, item);
  return item === campWoodPlan38(g) && (needed += FactoryLogic.workerRoom(g, item) + SettlementLogic.workerRoom(g, item)), Math.max(0, needed - CampStock.carried(g, item));
}
function estateSawWant(g) {
  return estateMillPlan(g).wanted;
}
function estatePlayerNeed(g, item) {
  return CampStock.reserveForBuild(g, item) > 0 ? !0 : RiverLogic.stockNeed(g, item) + estateTimberDemand58(g, item) + FactoryLogic.workerRoom(g, item) + SettlementLogic.workerRoom(g, item) > g.bagCount(item);
}
function estateFieldFreight(g, dt) {
  !(dt > 0) || !g.isBuilt("sawmill") || (g.estateFreightTime = (g.estateFreightTime || 0) + dt, !(g.estateFreightTime < 6) && (g.estateFreightTime %= 6, g.isBuilt("hut") && RiverLogic.callCart(g), g.isBuilt("porter_hire") && (g.estateTransport ??= { walnut: 0, walnutLeft: 0, mapleTime: 0 }, ForestLogic.crewSend(g, 6), HarborLogic.crewRun(g, 6))));
}
function estateWorkerNav(team) {
  let w = team.g.world, a = w.areas, pens = team.g.pastures?.pens || [], signature = a.length + ":" + w.obstacles.length + ":" + pens.length + ":" + (w.railWalkFlags179 || 0);
  if (team.estateNavKey === signature) return team.nav;
  team.estateNavKey = signature;
  let box = { x0: Math.floor(Math.min(...a.map((r) => r.x0))) - 1, x1: Math.ceil(Math.max(...a.map((r) => r.x1))) + 1, z0: Math.floor(Math.min(...a.map((r) => r.z0))) - 1, z1: Math.ceil(Math.max(...a.map((r) => r.z1))) + 1 }, n = new lu(box), R = 0.36, c = n.cell;
  n.estateNetwork = !0, n.estateWorld = w, n.blocked.fill(1);
  let cells = (x02, z02, x12, z12, visit) => {
    for (let j = n.cj(z02); j <= n.cj(z12); j++) for (let i = n.ci(x02); i <= n.ci(x12); i++) {
      let x = n.x0 + (i + 0.5) * c, z = n.z0 + (j + 0.5) * c;
      x >= x02 && x <= x12 && z >= z02 && z <= z12 && visit(i + j * n.nx, x, z);
    }
  };
  for (let r of a) cells(r.x0, r.z0, r.x1, r.z1, (k) => n.blocked[k] = 0);
  for (let edge of meadowFenceCache(w).footBorders) {
    let x = edge.vertical ? edge.line : edge.from, X = edge.vertical ? edge.line : edge.to, z = edge.vertical ? edge.from : edge.line, Z = edge.vertical ? edge.to : edge.line;
    cells(x - R, z - R, X + R, Z + R, (k) => n.blocked[k] = 1);
  }
  for (let pen of pens) for (let [x, z, X, Z] of Meadow.outline(pen)) cells(Math.min(x, X) - R, Math.min(z, Z) - R, Math.max(x, X) + R, Math.max(z, Z) + R, (k) => n.blocked[k] = 1);
  for (let ob2 of w.obstacles) {
    let r = ob2.r + R;
    cells(ob2.x - r, ob2.z - r, ob2.x + r, ob2.z + r, (k, x, z) => {
      (x - ob2.x) ** 2 + (z - ob2.z) ** 2 < r * r && (n.blocked[k] = 1);
    });
  }
  estateConnectGrid(n), team.nav = n;
  for (let member of team.list)
    member.path = [], member.repathT = 0;
  return n;
}
function estateStorageGuide(g) {
  for (let p of g.visibleHolos()) {
    let r = g.remaining(p.id), keys = Object.keys(r.items).filter((k) => r.items[k] > 0);
    if (!(!keys.length || !(g.coins >= r.coins || r.coins === 0)) && keys.every((k) => g.bagCount(k) + CampStock.count(g, k) >= r.items[k])) {
      let at = Oe[p.id];
      return { x: at.x, z: at.z, kind: "holo", id: p.id };
    }
  }
  return null;
}
var estateMillEnd = { saw_in: "saw_out", spin_in: "spin_out", lodge_log: "lodge_out", lodge_meat: "lodge_out", tan_hide: "tan_out", tan_log: "tan_out", jam_log: "jam_out", jam_berry: "jam_out", coal_in: "coal_out", smelt_coal: "smelt_out", smelt_ore: "smelt_out" }, estateSupplyLanes = [
  ...sr,
  ...["fwd_oak", "fwd_spruce"].flatMap((source) => Object.keys(estateMillEnd).map((dest) => [dest, source])),
  ...["trap_o1", "trap_o2", "trap_o3", "trap_s1", "trap_s2", "trap_s3"].flatMap((source) => ["lodge_meat", "tan_hide"].map((dest) => [dest, source]))
];
function estateInside(p, x, z) {
  let b = Meadow.bounds(p);
  return x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1;
}
function estateInputLimit(g, p, item) {
  let standard = Math.min(p.cap, 10);
  if (p.spot.id !== "saw_in" || !g.timber?.level) return standard;
  let needed = g.sawWant();
  if (!needed.size) return standard;
  if (!needed.has(item)) return Math.min(Math.max(0, p.cap - 2), standard);
  let capacity = Math.min(p.cap, 14), first = estateMillPlan(g).ranked[0], held = first && first.log !== item ? Math.max(0, 2 - first.atMill) : 0;
  return Math.max(0, capacity - held);
}
function estateInputScore(g, p, item) {
  if (!p?.built || !p.spot.accepts.includes(item) || p.stock.length >= p.cap) return -1;
  let id2 = p.spot.id, out = g.pads.get(estateMillEnd[id2]);
  if (!out) return p.spot.sale ? 24 - 18 * p.stock.length / p.cap : -1;
  let wanted = id2 === "saw_in" && g.sawWant().has(item);
  if (out.stock.length >= out.cap + (wanted ? nt.sawmill.needOver : 0)) return -1;
  let target = estateInputLimit(g, p, item);
  if (p.stock.length >= target) return -1;
  let partners = zA[id2], pair = partners?.some((k) => g.pads.get(k)?.stock.length);
  return 82 - 42 * p.stock.length / target + (partners ? pair ? 18 : -16 : 3) + (wanted ? 26 : 0);
}
function estateDestination(g, item, allowSale = !0, allowed = () => !0) {
  let best = null, score = -1;
  for (let p of g.pads.values()) {
    if (p.spot.id.startsWith("fwd_") || !allowed(p.spot.id) || !allowSale && p.spot.sale) continue;
    let n = estateInputScore(g, p, item);
    n > score && (score = n, best = p.spot.id);
  }
  let factory = FactoryLogic.workerNeed(g, item);
  factory > score && allowed("@factory") && (score = factory, best = "@factory");
  let shop = SettlementLogic.workerNeed(g, item);
  return shop > score && allowed("@shop") && (score = shop, best = "@shop"), estateTimberRoom(g, item) && score < 84 && allowed("@timber") ? { id: "@timber", score: 84 } : best ? { id: best, score } : null;
}
function estateInbound(g, dest, item = null, except = null) {
  let total = 0;
  for (let worker of g.workers.list)
    if (!(worker === except || worker.estateJob?.dest !== dest))
      for (let unit of worker.bag) (item === null || unit === item || ["@shop", "@factory"].includes(dest) && campWoodKinds38.includes(item) && campWoodKinds38.includes(unit)) && total++;
  return total;
}
function estateHaulRoom(g, dest, item, worker) {
  let room = {
    "@timber": estateTransferRoom,
    "@factory": FactoryLogic.workerRoom,
    "@shop": SettlementLogic.workerRoom
  }[dest];
  if (dest === "@timber") return Math.max(0, room(g, item) - estateTimberInbound58(g, item, worker));
  if (room) return Math.max(0, room(g, item) - estateInbound(g, dest, item, worker));
  let p = g.pads.get(dest);
  if (!p) return 1 / 0;
  let target = estateMillEnd[dest] ? estateInputLimit(g, p, item) : p.cap;
  return Math.max(0, target - p.stock.length - estateInbound(g, dest, null, worker));
}
function estateWorkerCapacity(team, w) {
  let cap = team.stat(w.kind, "cap");
  return w.kind === "porter" && team.list.find((a) => a.kind === "porter") === w ? Math.min(4, cap) : cap;
}
function estateFetchProcessing(job) {
  return (estateMillEnd[job.dest] || ["@factory", "@shop", "@timber"].includes(job.dest)) && CampStock.sources.includes(job.source);
}
function estateFetchStock(g, job, pad) {
  if (!pad?.built) return 0;
  if (campPlankShelfJob59(job)) {
    let free = campPlankShelf59(g)[job.item].free;
    return job.dest === "@till" ? Math.min(free, job.crewSale ? campCrewMarketStock(g, pad, job.item) : Math.max(0, CampStock.forSale(g, pad, job.item, job.relief) - (job.relief ? 0 : 5))) : Math.min(free, CampStock.forWork(g, pad, job.item));
  }
  return job.crewSale ? campCrewMarketStock(g, pad, job.item) : job.dest === "@till" ? Math.max(0, CampStock.forSale(g, pad, job.item, job.relief) - (job.relief ? 0 : 5)) : job.dest === "@timber" && estateTimberFlexible58(estateTimberIntake(g), job.item) ? estateTimberShelf58(g, pad, job.item) : estateFetchProcessing(job) ? CampStock.forWork(g, pad, job.item) : CampStock.free(g, pad, job.item);
}
function estateFetchGroup(item) {
  return item.startsWith("plank_") ? "plank" : item.startsWith("log_") ? "log" : null;
}
function estateFetchFree(g, claims, item) {
  return claims.free.has(item) || claims.free.set(item, CampStock.count(g, item) - CampStock.reserveForBuild(g, item)), claims.free.get(item) - (claims.work.get(item) || 0);
}
function estateFetchBudget(team, w, job, claims) {
  let g = team.g, from = g.pads.get(job.source), to2 = g.pads.get(job.dest);
  if (!from?.built || to2 && estateInputScore(g, to2, job.item) < 0) return 0;
  let source = job.source + "|" + job.item, processing = estateFetchProcessing(job), offerKey = source + "|" + (processing ? "work" : job.dest === "@till" ? "sale:" + (job.crewSale ? "crew" : !!job.relief) : "free");
  claims.offers.has(offerKey) || claims.offers.set(offerKey, processing ? CampStock.free(g, from, job.item) : estateFetchStock(g, job, from));
  let available = claims.offers.get(offerKey);
  campPlankShelfJob59(job) && available > 0 && (claims.planks59 ??= campPlankShelf59(g), available = Math.min(available, claims.planks59[job.item].free)), available -= claims.stock.get(source) || 0;
  let receiver = to2 ? job.dest : campSharedReceiver38(g, job.dest, job.item), room = estateHaulRoom(g, job.dest, job.item, w) - w.bag.length - (claims.space.get(receiver) || 0), amount = Math.min(available, room, estateWorkerCapacity(team, w) - w.bag.length);
  if (processing && amount > 0) {
    amount = Math.min(amount, estateFetchFree(g, claims, job.item));
    let group = estateFetchGroup(job.item);
    group && (amount = Math.min(amount, estateFetchFree(g, claims, group)));
  }
  return Math.max(0, amount);
}
function estateFetchClaims(team) {
  let claims = { amounts: /* @__PURE__ */ new Map(), stock: /* @__PURE__ */ new Map(), space: /* @__PURE__ */ new Map(), work: /* @__PURE__ */ new Map(), offers: /* @__PURE__ */ new Map(), free: /* @__PURE__ */ new Map() }, g = team.g, managed = estateMillManaged(g);
  for (let worker of team.list) {
    let job = worker.estateJob;
    if (job?.phase !== "fetch" || !job.source || !job.dest || !job.item || !managed && !campPlankShelfJob59(job)) continue;
    let amount = estateFetchBudget(team, worker, job, claims);
    if (claims.amounts.set(worker, amount), !amount) continue;
    let from = job.source + "|" + job.item, to2 = g.pads.has(job.dest) ? job.dest : campSharedReceiver38(g, job.dest, job.item);
    if (claims.stock.set(from, (claims.stock.get(from) || 0) + amount), claims.space.set(to2, (claims.space.get(to2) || 0) + amount), estateFetchProcessing(job)) {
      let group = estateFetchGroup(job.item);
      claims.work.set(job.item, (claims.work.get(job.item) || 0) + amount), group && claims.work.set(group, (claims.work.get(group) || 0) + amount);
    }
  }
  return claims;
}
function estatePlannedPickup(g, source, item, exceptReceiver = null, claims = estateFetchClaims(g.workers)) {
  let units = 0;
  for (let [worker, n] of claims.amounts) {
    let job = worker.estateJob;
    job.source === source && job.item === item && job.dest !== exceptReceiver && (units += n);
  }
  return units;
}
function estatePlannedHaul(g, dest, item = null) {
  let units = 0;
  for (let [worker, n] of estateFetchClaims(g.workers).amounts) {
    let job = worker.estateJob;
    job.dest === dest && (item === null || job.item === item) && (units += n);
  }
  return units;
}
function estateJobs(team, w, hand) {
  let g = team.g, others = team.list.filter((a) => a !== w && a.estateJob).map((a) => a.estateJob), receiving = /* @__PURE__ */ new Map(), claims = estateMillManaged(g) ? estateFetchClaims(team) : null, best = null, score = -1 / 0, add = (job, base, at, distance = Math.hypot(at.x - w.x, at.z - w.z)) => {
    if (w.estateBlocked?.get(estateJobKey(job)) > g.time) return;
    let s = base - Math.min(13, distance * 0.16);
    if (w.kind === "porter" && campCrewRoute(w) === "mill" && job.dest === "saw_in" && (s += 90), (claims || campPlankShelfJob59(job)) && job.source && job.item) {
      let quantity = estateFetchBudget(team, w, job, claims || estateFetchClaims(team));
      if (!quantity) return;
      let receiver = estateDeliveryPoint(g, job, job.item, job.dest);
      if (!receiver) return;
      let loadedLeg = Math.hypot(receiver.x - at.x, receiver.z - at.z);
      s += Math.min(6, (quantity - 1) * 1.5) - Math.min(10, loadedLeg * 0.13);
    } else if (job.item) {
      let key = job.dest + "|" + job.item;
      if (receiving.has(key) || receiving.set(key, estateHaulRoom(g, job.dest, job.item, w)), receiving.get(key) === 0) return;
    }
    s > score && (best = job, score = s);
  };
  if (w.kind === "porter") {
    if (!others.some((j) => j.product === "offcuts") && estateKilnPickup(g)) {
      let coal = g.pads.get("smelt_coal");
      add({ product: "offcuts", phase: "fetch" }, coal.built && coal.stock.length < 2 ? 93 : 62, estateOffcutsAt);
    }
    for (let [product, service, at] of [["table", RiverLogic, RiverLogic.spots.output], ["chair", SettlementLogic, SettlementLogic.spots.shop]])
      !others.some((j) => j.product === product) && service.staffFreight(g, "available") && add({ product, phase: "fetch" }, hand && g.isBuilt("porter_hire") ? 93 : 114, at);
    let offers = /* @__PURE__ */ new Map(), ranked = claims ? estateMillPlan(g).ranked : null;
    for (let [dest, src] of estateSupplyLanes) {
      if (src === "pad_wood" && dest === "saw_in" && campMillFeedOn56(g) || !claims && others.some((j) => j.dest === dest && j.source === src)) continue;
      let from = g.pads.get(src), to2 = g.pads.get(dest);
      if (!(!from?.built || !to2?.built || !from.stock.length))
        for (let item of new Set(from.stock)) {
          let s = estateInputScore(g, to2, item);
          if (s < 0) continue;
          if (!claims) {
            let processing = estateMillEnd[dest] && CampStock.sources.includes(src), key = src + "|" + item + "|" + !!processing;
            if (offers.has(key) || offers.set(key, processing ? CampStock.forWork(g, from, item) : CampStock.free(g, from, item)), !offers.get(key)) continue;
          }
          let priority = dest === "saw_in" && ranked ? ranked.findIndex((row) => row.log === item) : -1, bonus = priority < 0 ? 0 : 15 - priority * 3;
          add({ source: src, item, dest, phase: "fetch" }, s + bonus + (src.startsWith("fwd_") ? 8 : 0) + (hand && dest === "saw_in" ? 8 : 0), from.spot);
        }
    }
    let intake = estateTimberIntake(g);
    if (intake) {
      let reserved = g.workers.list.filter((a) => a !== w && a.estateJob?.dest === "@timber");
      for (let item of estateTimberKeys58(intake.order)) {
        let need = estateTransferRoom(g, item);
        if (!need || !claims && reserved.some((a) => a.estateJob.item === item && a.estateJob.phase === "fetch") || estateTimberInbound58(g, item, w) >= need) continue;
        let src = item === "ingot" ? "smelt_out" : "saw_out", p = g.pads.get(src);
        p?.built && p.stock.includes(item) && (claims || CampStock.forWork(g, p, item) > 0) && add({ source: src, item, dest: "@timber", phase: "fetch" }, 91, p.spot);
      }
    }
    for (let item of [...campWoodKinds38, "leather"])
      for (let [dest, need] of [["@shop", SettlementLogic.workerNeed(g, item)], ["@factory", FactoryLogic.workerNeed(g, item)]]) {
        if (need <= 0 || !claims && others.some((j) => j.dest === dest && j.item === item)) continue;
        let priority = need + (dest === "@factory" ? 29 : 17) - (hand && g.isBuilt("porter_hire") ? 5 : 0);
        for (let source of CampStock.sources) {
          let pad = g.pads.get(source);
          !pad?.built || !pad.stock.includes(item) || !claims && CampStock.forWork(g, pad, item) <= 0 || add({ source, item, dest, phase: "fetch" }, priority, pad.spot);
        }
      }
  }
  let hunter = team.list.find((a) => a.kind === "hunter"), hunterAvailable = hunter && !hunter.estateJob && !hunter.bag.length && !hunter.pending.length && hunter.state !== "job";
  {
    let poses = estatePoses(g), offers = [], start = 0, hunterChoice = null, hunterPriority = -1 / 0, herdReceivers = /* @__PURE__ */ new Map();
    for (let p of g.pastures?.pens || []) {
      let count = Meadow.herd(p), first = start;
      start += count;
      let item = Meadow.breeds[p.kind].item;
      herdReceivers.has(item) || herdReceivers.set(item, estateDestination(g, item));
      let dest = herdReceivers.get(item) || (p.stock < 4 ? { id: "@pen", score: 22 } : null);
      if (!dest || dest.id === "@factory") continue;
      let offer = g.pads.get(dest.id);
      if (offer?.spot.sale && offer.stock.length >= Math.min(10, offer.cap * 0.7)) continue;
      let box = Meadow.bounds(p), at = { x: (box.x0 + box.x1) / 2, z: box.z0 }, bonus = w.kind === "hunter" ? 10 : hunter ? -20 : 2;
      p.stock && dest.id !== "@pen" && !others.some((j) => j.pen === p && j.crate) && add({ pen: p, crate: !0, item, dest: dest.id, phase: "fetch" }, dest.score + bonus + 5, at);
      let inside = estateInside(p, w.x, w.z), toGate = Math.hypot(w.x - at.x, w.z - at.z), reserve = w.kind === "porter" && hunterAvailable, otherInside = reserve && estateInside(p, hunter.x, hunter.z), otherGate = reserve ? Math.hypot(hunter.x - at.x, hunter.z - at.z) : 0;
      for (let i = 0; i < count; i++) {
        if (!estateAnimalReady(p, i) || others.some((j) => j.pen === p && j.slot === i) || g.herdAction?.pen === p && g.herdAction.slot === i) continue;
        let animal = poses[first + i];
        if (animal?.pen !== p || animal.slot !== i) continue;
        let job = { pen: p, slot: i, item, dest: dest.id, phase: "fetch", work: 0 }, leg = Math.hypot(at.x - animal.x, at.z - animal.z), distance = inside ? Math.hypot(w.x - animal.x, w.z - animal.z) : toGate + leg;
        if (offers.push({ job, animal, distance, base: dest.score + bonus }), reserve && !(hunter.estateBlocked?.get(estateJobKey(job)) > g.time)) {
          let travel = otherInside ? Math.hypot(hunter.x - animal.x, hunter.z - animal.z) : otherGate + leg, priority = dest.score - Math.min(13, travel * 0.16);
          priority > hunterPriority && (hunterChoice = job, hunterPriority = priority);
        }
      }
    }
    for (let offer of offers) offer.job !== hunterChoice && add(offer.job, offer.base, offer.animal, offer.distance);
  }
  if (w.kind === "porter") {
    if (campCrewRoute(w) === "trade") {
      let output = g.pads.get("saw_out");
      if (output?.built && !others.some((j) => j.source === "saw_out" && j.dest === "@till"))
        for (let item of new Set(output.stock))
          item.startsWith("plank_") && campCrewMarketStock(g, output, item) > 0 && add({ source: "saw_out", dest: "@till", item, phase: "fetch", crewSale: !0 }, 170, output.spot);
    }
    for (let id2 of ["pad_wood", "saw_out"]) {
      if (id2 === "saw_out" && campCrewRoute(w) === "trade") continue;
      let p = g.pads.get(id2);
      if (!p?.built || p.stock.length < p.cap * 0.8 || others.some((j) => j.source === id2 && j.dest === "@till")) continue;
      let clear = estateMillUnblock(g, p);
      for (let item of new Set(p.stock))
        if (!(CampStock.forSale(g, p, item, clear) <= (clear ? 0 : 5))) {
          add({ source: id2, dest: "@till", item, phase: "fetch", relief: clear }, clear ? 101 : 62 + 26 * p.stock.length / p.cap, p.spot);
          break;
        }
    }
  }
  return best;
}
function estatePadCanStore(p, item) {
  return !!p?.built && p.stock.length < p.cap && (p.spot.accepts.includes(item) || estateProductPad(item) === p.spot.id);
}
function estateDeliveryPoint(g, job, item, dest) {
  if (dest === "@till") return { x: ei.playerRing[0], z: ei.playerRing[1] };
  if (dest === "@pen") {
    if (!job.pen || job.pen.stock >= Meadow.storage(job.pen) || Meadow.breeds[job.pen.kind].item !== item) return null;
    let box = Meadow.bounds(job.pen);
    return { x: (box.x0 + box.x1) / 2, z: box.z0 - 0.5 };
  }
  if (dest === "@factory") return FactoryLogic.workerNeed(g, item) > 0 ? FactoryLogic.spots.supplies : null;
  if (dest === "@timber") return estateTimberRoom(g, item) ? estateTimberIntake(g)?.kind === "buffer" ? estateBufferStake : estateTimberDock : null;
  if (dest === "@shop") return SettlementLogic.workerNeed(g, item) > 0 ? SettlementLogic.spots.shop : null;
  let store = dest?.startsWith("@store:"), pad = g.pads.get(store ? dest.slice(7) : dest);
  return (store ? estatePadCanStore(pad, item) : estateInputScore(g, pad, item) >= 0) ? pad.spot : null;
}
function estateResetRoute(w) {
  w.path = [], w.repathT = 0, w.estateNoPath = 0, w.stuckT = 0, w.checkT = 0, w.lastX = w.x, w.lastZ = w.z;
}
function estateReceiverKey(id2) {
  return id2?.startsWith("@store:") ? id2.slice(7) : id2;
}
function estateDrop(team, w, job, dt) {
  let g = team.g, item = w.bag[0];
  if (!item) {
    w.estateJob = null;
    return;
  }
  if (job.retryAt > g.time) return;
  let dest = job.dest;
  w.estateNoPath > 4 && ((job.blockedDest ??= /* @__PURE__ */ new Map()).set(estateReceiverKey(dest), g.time + 10), (w.estateBlocked ??= /* @__PURE__ */ new Map()).set(estateJobKey(job), g.time + 15), estateResetRoute(w));
  let allowed = (id2) => !(job.blockedDest?.get(estateReceiverKey(id2)) > g.time), at = allowed(dest) ? estateDeliveryPoint(g, job, item, dest) : null;
  if (at || (dest = estateDestination(g, item, !0, (id2) => allowed(id2) && estateHaulRoom(g, id2, item, w) > 0)?.id, !dest && allowed("@pen") && estateDeliveryPoint(g, job, item, "@pen") && (dest = "@pen"), dest ||= estateStorageDestination(g, item, job.source, allowed), at = estateDeliveryPoint(g, job, item, dest)), dest !== job.dest && estateResetRoute(w), job.dest = dest, !at && campSortStranded52(team, w, job, dt)) return;
  if (!at) {
    job.retryAt = g.time + 0.8, w.state = "tea", w.moving = !1, w.speed = 0;
    return;
  }
  let store = dest.startsWith("@store:"), p = g.pads.get(estateReceiverKey(dest));
  if (w.state = "toPad", w.pad = p?.spot.id || null, Math.hypot(w.x - at.x, w.z - at.z) > 0.95) {
    team.move(w, at.x, at.z, 0.28, dt);
    return;
  }
  if (w.state = "unload", w.moving = !1, w.speed = 0, !((job.wait -= dt) > 0)) {
    if (job.wait = 0.14, dest === "@pen") job.pen.stock++;
    else if (dest === "@timber") {
      if (!estateTimberReceive(g, item)) return;
    } else if (dest === "@shop") {
      if (!SettlementLogic.workerReceive(g, item)) return;
    } else if (dest === "@factory") {
      if (!FactoryLogic.workerReceive(g, item)) return;
    } else if (dest === "@till") {
      let coins = Math.max(1, Math.floor((nt.prices[item] || 1) * g.priceK * 0.75));
      g.table += coins, g.stats.earned += coins, g.stats.sold++, g.stats.soldBy[item] = (g.stats.soldBy[item] || 0) + 1;
    } else
      p.stock.push(item), g.itemSeen[item] ??= g.time, g.events.push({ type: "wToPad", worker: w, item, pad: p.spot.id, fromSlot: 0, slot: p.stock.length - 1 });
    dest.startsWith("@") && !store && g.events.push({ type: "estateDrop", worker: w, item, x: at.x, z: at.z, dest }), w.bag.shift(), w.carried++, w.bag.length || (w.estateJob = null);
  }
}
function estateFinishFetch(w) {
  w.bag.length ? (w.estateJob.phase = "deliver", estateResetRoute(w)) : (w.estateJob = null, w.estateCheck = 0, w.speed = 0, w.moving = !1);
}
function estateWorkerStep(team, w, dt) {
  if (campMillOrderWorker55(team, w, dt) || campSortWorker52(team, w, dt)) return !0;
  if (w.kind === "lumberjack" && w.estateJob?.phase === "deliver" && !w.estateJob.product && campShiftWorker54(team.g, w) && (w.estateJob = null, w.pad = null, w.state = "tea", w.recheck = 0, estateResetRoute(w)), estateRecoverGatherer(team, w), w.kind !== "porter" && w.kind !== "hunter")
    return w.kind === "lumberjack" && !w.estateJob && !campShiftWorker54(team.g, w) && estateMillDirect(team, w), w.estateJob?.phase !== "deliver" ? !1 : (estateDrop(team, w, w.estateJob, dt), !0);
  let g = team.g;
  w.axeShow = Math.max(0, w.axeShow - dt / 0.22);
  let hand = w.kind === "porter" && team.list.find((x) => x.kind === "porter") === w;
  if (w.pending.length) return !1;
  if (!w.estateJob) {
    if (w.bag.length)
      w.estateJob = { phase: "deliver", wait: 0 }, estateResetRoute(w);
    else if ((w.estateCheck = (w.estateCheck || 0) - dt) <= 0) {
      for (let [key, until] of w.estateBlocked || []) until <= g.time && w.estateBlocked.delete(key);
      w.estateCheck = 0.8, w.estateJob = estateJobs(team, w, hand), w.estateJob && (w.tree = null, w.job = null, estateResetRoute(w), w.estateJob.wait = 0);
    }
    if (!w.estateJob) {
      if (w.kind === "hunter") return !1;
      let pos = hand ? g.pads.get("saw_in").spot : Oe.hut;
      return w.state = "tea", Math.hypot(w.x - pos.x, w.z - pos.z) > 2.1 ? team.move(w, pos.x + 0.3, pos.z + 0.9, 0.4, dt) : team.idleAnim(w, dt), !0;
    }
  }
  let job = w.estateJob;
  if (w.estateNoPath > 4 && !w.bag.length && !w.estateLoad)
    return (w.estateBlocked ??= /* @__PURE__ */ new Map()).set(estateJobKey(job), g.time + 8), w.estateJob = null, estateResetRoute(w), !0;
  if (w.estateNoPath > 4 && job.phase === "fetch" && w.bag.length && (job.phase = "deliver", estateResetRoute(w)), job.product === "offcuts")
    return estateKilnPorter(team, w, dt), !0;
  if (job.product) return estateFurnitureStep(team, w, job, dt);
  if (job.phase === "deliver")
    return estateDrop(team, w, job, dt), !0;
  let from = g.pads.get(job.source), pen = job.pen, at = pen ? job.crate ? { x: (Meadow.bounds(pen).x0 + Meadow.bounds(pen).x1) / 2, z: Meadow.bounds(pen).z0 - 0.55 } : estatePoses(g).find((a) => a.pen === pen && a.slot === job.slot) : from?.spot;
  if (!at || pen && !job.crate && (!estateAnimalReady(pen, job.slot) || g.herdAction?.pen === pen && g.herdAction.slot === job.slot))
    return w.estateJob = null, !0;
  let planned = !pen && (estateMillManaged(g) || campPlankShelfJob59(job));
  if (w.state = "toSrc", Math.hypot(w.x - at.x, w.z - at.z) > (pen && !job.crate ? 1.18 : 0.9) || pen && !job.crate && !estateInside(pen, w.x, w.z))
    return planned && g.time >= (job.nextStockCheck || 0) && (job.nextStockCheck = g.time + 0.5, estateFetchClaims(team).amounts.get(w) === 0) ? (estateFinishFetch(w), !0) : (team.move(w, at.x, at.z, 0.17, dt), !0);
  if (w.estateNoPath = 0, w.speed = 0, w.moving = !1, w.rot = Math.atan2(at.x - w.x, at.z - w.z), w.state = pen && !job.crate ? "job" : "take", pen && !job.crate)
    return w.axeShow = 1, w.axeAngle += dt * 5.5, job.work += dt, job.work >= estateBreeding[pen.kind].work && (estatePastureHarvest(g, pen, job.slot, w), job.phase = "deliver", estateResetRoute(w)), !0;
  if ((job.wait -= dt) > 0) return !0;
  job.wait = 0.15;
  let available = planned ? estateFetchClaims(team).amounts.get(w) : Math.min(pen ? pen.stock : estateFetchStock(g, job, from), estateWorkerCapacity(team, w) - w.bag.length, estateHaulRoom(g, job.dest, job.item, w) - w.bag.length), to2 = g.pads.get(job.dest);
  if (!planned && to2 && estateInputScore(g, to2, job.item) < 0 && (available = 0), !(available > 0))
    return estateFinishFetch(w), !0;
  let slot = w.bag.length;
  if (pen)
    pen.stock--, g.events.push({ type: "wToBag", worker: w, item: job.item, x: at.x, z: at.z, slot });
  else {
    let i = from.stock.lastIndexOf(job.item);
    from.stock.splice(i, 1), g.events.push({ type: "wTake", worker: w, item: job.item, pad: job.source, fromSlot: i, slot });
  }
  return w.bag.push(job.item), !0;
}
function estateNeededTree(team, w) {
  let g = team.g, need = new Set(g.sawWant());
  g.isBuilt("tannery") && g.pads.get("tan_log").stock.length < 2 && g.pads.get("tan_hide").stock.length > 0 && need.add("log_oak"), FactoryLogic.workerNeed(g, "plank_oak") > 0 && !CampStock.find(g, "plank_oak") && need.add("log_oak");
  let max = Math.min(8, team.stat(w.kind, "cap"));
  for (let item of need) {
    let input = g.pads.get("saw_in");
    if (CampStock.count(g, item) + input.stock.filter((x) => x === item).length >= max) continue;
    let tree = team.nearestTree(w, item.slice(4));
    if (tree) return tree;
  }
  return null;
}
function estateJobKey(job) {
  return [job.product, job.source, job.dest, job.item, job.pen && estateFieldId(job.pen), job.pen?.x, job.pen?.z, job.slot].join("|");
}
function estateFurnitureStep(team, w, job, dt) {
  let g = team.g, table = job.product === "table", channel = table ? RiverLogic : SettlementLogic, loaded = w.estateLoad === job.product, pickup = table ? RiverLogic.spots.output : SettlementLogic.spots.shop, receiver = table ? RiverLogic.spots.hall : SettlementLogic.spots.cordon;
  if (loaded && w.estateNoPath > 4 && (job.returning = !job.returning, job.retryAt = g.time + 0.9, estateResetRoute(w)), job.retryAt > g.time)
    return w.moving = !1, w.speed = 0, !0;
  let spot = loaded && !job.returning ? receiver : pickup;
  if (!loaded && !channel.staffFreight(g, "available"))
    return w.estateJob = null, !0;
  if (w.state = loaded ? "toPad" : "toSrc", Math.hypot(w.x - spot.x, w.z - spot.z) > 0.94)
    return team.move(w, spot.x, spot.z, 0.32, dt), !0;
  if (w.moving = !1, w.speed = 0, loaded) {
    if (job.returning) {
      if (!channel.staffFreight(g, "return"))
        return job.returning = !1, job.retryAt = g.time + 1.5, estateResetRoute(w), !0;
      (w.estateBlocked ??= /* @__PURE__ */ new Map()).set(estateJobKey(job), g.time + 15);
    } else {
      if (!channel.staffFreight(g, "deliver"))
        return job.returning = !0, estateResetRoute(w), !0;
      table || (campDepotState38(g).mounted = w.estateWood38 || "plank_oak"), w.carried++;
    }
    !table && job.returning && (campDepotState38(g).last = w.estateWood38 || "plank_oak"), w.estateWood38 = "", w.estateLoad = "", w.estateJob = null;
  } else if (channel.staffFreight(g, "take"))
    w.estateLoad = job.product, table || (w.estateWood38 = campDepotState38(g).last || "plank_oak"), job.phase = "deliver", estateResetRoute(w);
  else
    return w.estateJob = null, !0;
  return g.estateCommitted = !0, !0;
}
function estateFreightModels(view, kind, template) {
  let carriers = view.game.workers.list.filter((w) => w.estateLoad === kind), models = view.freightModels ??= [];
  carriers.forEach((w, i) => {
    let m = models[i];
    m || (m = template.clone(!0), models[i] = m, view.root.add(m)), kind === "chair" && campTintChair38(m, w.estateWood38), m.visible = !0, m.position.set(w.x, kind === "table" ? 1.35 : 1.1, w.z), m.rotation.y = w.rot + (kind === "table" ? 0 : Math.PI);
  });
  for (let i = carriers.length; i < models.length; i++) models[i].visible = !1;
}
var estateProductPads = { leather: "tan_out", coal: "coal_out", ingot: "smelt_out", yarn: "spin_out", meat_smoked: "lodge_out", jam: "jam_out" };
function estateProductPad(item) {
  return item.startsWith("plank_") ? "saw_out" : estateProductPads[item];
}
function estateStorageDestination(g, item, preferred, allowed = () => !0) {
  let product = estateProductPad(item);
  for (let id2 of /* @__PURE__ */ new Set([preferred, product, ...CampStock.sources])) {
    let dest = "@store:" + id2;
    if (allowed(dest) && estatePadCanStore(g.pads.get(id2), item)) return dest;
  }
  return null;
}
var estateBreeding = { sheep: { again: 150, yield: 2, work: 1.45 }, pig: { again: 230, yield: 2, work: 1.7 }, deer: { again: 420, yield: 1, work: 2.15 } };
function estateAnimalReady(p, slot) {
  return (p.until?.[slot] || 0) <= meadowNow();
}
function estatePastureHarvest(g, p, i, worker = null) {
  if (!p || !g.pastures?.pens.includes(p) || i < 0 || i >= Meadow.herd(p) || !estateAnimalReady(p, i)) return 0;
  let b = estateBreeding[p.kind], item = Meadow.breeds[p.kind].item, bag = worker ? worker.bag : g.bag, cap = worker ? g.workers.stat(worker.kind, "cap") : g.cap, n = Math.min(b.yield, campLootCarryRoom52(g, item, worker), Math.max(0, cap - bag.length - (worker?.pending.length ?? g.pending.length)));
  if (!n) return 0;
  let pose = estatePoses(g).find((a) => a.pen === p && a.slot === i);
  if (!pose) return 0;
  !worker && g.estateLessons && (g.estateLessons.seen.herd = !0), p.until[i] = meadowNow() + b.again * 1e3, g.estatePoseAt = -1 / 0, p.stock += b.yield - n;
  for (let j = 0; j < n; j++) {
    let slot = bag.length;
    bag.push(item), g.events.push(worker ? { type: "wToBag", item, worker, x: pose.x, z: pose.z, slot } : { type: "toBag", item, x: pose.x, y: 0.72, z: pose.z, slot });
  }
  return g.events.push({ type: "pastureYield", kind: p.kind, x: pose.x, z: pose.z }), g.itemSeen[item] ??= g.time, p.kind === "sheep" ? (g.stats.sheared++, g.stats.firstShear < 0 && (g.stats.firstShear = g.time)) : (g.stats.hunted++, g.stats.firstHare < 0 && (g.stats.firstHare = g.time)), n;
}
function estateNearAnimal(g, actor, limit, check = () => !0) {
  let best = null, dist = limit;
  for (let a of estatePoses(g)) {
    if (!estateAnimalReady(a.pen, a.slot) || !check(a)) continue;
    let d = Math.hypot(a.x - actor.x, a.z - actor.z);
    d < dist && (best = a, dist = d);
  }
  return best;
}
function estateHeroAtHerd(g, dt) {
  let h = g.world.hero;
  if (!g.pastures?.pens.length || !estateFieldNear(h.x, h.z, 1) || g.heroLocked() || g.bagFull()) {
    g.herdAction = null;
    return;
  }
  let reach = Math.max(1.38, Math.min(2.15, g.axeDef.radius)), current = g.herdAction, a = current && estateAnimalReady(current.pen, current.slot) && estateInside(current.pen, h.x, h.z) ? estatePoses(g).find((o) => o.pen === current.pen && o.slot === current.slot) : null;
  if ((!a || Math.hypot(h.x - a.x, h.z - a.z) > reach) && (a = estateNearAnimal(g, h, reach, (v) => estateInside(v.pen, h.x, h.z))), !a) {
    g.herdAction = null;
    return;
  }
  (!g.herdAction || g.herdAction.pen !== a.pen || g.herdAction.slot !== a.slot) && (g.herdAction = { pen: a.pen, slot: a.slot, work: 0 });
  let work = g.herdAction;
  work.work += dt, h.speed < 0.28 && (h.rot = Math.atan2(a.x - h.x, a.z - h.z)), a.pen.kind !== "sheep" && (g.axe.active = !0, g.axe.show = Math.min(1, g.axe.show + dt / 0.12)), work.work >= estateBreeding[a.pen.kind].work && (estatePastureHarvest(g, a.pen, a.slot) && pt.play(a.pen.kind === "sheep" ? "pickup_log" : "axe_hit"), g.herdAction = null);
}
function estatePenWood(r) {
  return 2 * (r.w + r.h);
}
function estatePenCost(r, kind, old) {
  return { wood: estatePenWood(r) - (old ? estatePenWood(old) : 0), price: Meadow.cost(r, kind) - (old ? Meadow.cost(old, kind) : 0) };
}
function estatePlanPen(g, r, kind, extend = -1) {
  if (Meadow.check(g, r, kind, extend)) return null;
  let cost = estatePenCost(r, kind, g.pastures.pens[extend]);
  return g.pastures.project = { field: estateFieldId(r), x: r.x, z: r.z, w: r.w, h: r.h, kind, extend, ...cost, paidWood: 0, paidCoins: 0, buildSec: 0 }, g.pastures.project;
}
var estateMeadowPost = { x: 6, z: 13.5 };
function estateBuildPen(g, dt) {
  let state = g.pastures, q = state?.project;
  if (!q || dt <= 0) return !1;
  let h = g.world.hero, at = estateField(q).post, near = !g.heroLocked() && Math.hypot(h.x - at.x, h.z - at.z) <= 1.25;
  if (q.paidWood === q.wood && q.paidCoins === q.price) {
    if (q.buildSec += dt * (near ? 2 : 1), q.buildSec < 2.5) return !1;
    let old = state.pens[q.extend];
    return old ? (Meadow.extend(old, q), g.estateLessons && (g.estateLessons.seen.extend = !0)) : state.pens.push({ field: estateFieldId(q), x: q.x, z: q.z, w: q.w, h: q.h, kind: q.kind, age: 0, work: 0, stock: 0, until: [] }), state.project = null, state.layout++, Meadow.openGround(g), Meadow.fittings(g), g.estatePenStand = g.estatePenWork = 0, g.estateCommitted = !0, g.events.push({ type: "penBuilt", at }), !0;
  }
  return near ? (g.estatePenStand = (g.estatePenStand || 0) + dt, g.estatePenStand < B.holo.standDelay || (g.estatePenWork = (g.estatePenWork || 0) + dt, g.estatePenWork >= B.holo.itemGap && (estateFund(g, estateSite(g, "pen", q), g.estatePenWork), g.estatePenWork = 0)), !1) : (g.estatePenStand = g.estatePenWork = 0, !1);
}
function estateReadPenProject(raw, g) {
  if (!raw || !Object.hasOwn(Meadow.breeds, raw.kind) || !Meadow.valid(raw)) return;
  let q = estatePlanPen(g, raw, raw.kind, raw.extend ?? -1);
  if (!q) return;
  let amount = (x, max) => Number.isFinite(x) ? Math.max(0, Math.min(max, Math.floor(x))) : 0;
  q.paidWood = amount(raw.paidWood, q.wood), q.paidCoins = amount(raw.paidCoins, q.price), q.buildSec = Number.isFinite(raw.buildSec) ? Math.max(0, Math.min(2.5, raw.buildSec)) : 0;
}
function estateGrazingSpots(p) {
  if (p.grazingSpots) return p.grazingSpots;
  let box = Meadow.bounds(p), margin = p.kind === "deer" ? 0.98 : 0.76, width = box.x1 - box.x0 - 2 * margin, depth = box.z1 - box.z0 - 2 * margin, cap = Meadow.capacity(p, p.kind), cols = Math.min(cap, Math.max(1, Math.round(Math.sqrt(cap * width / depth)))), rows = Math.ceil(cap / cols), sites = [], order = Array.from({ length: cap }, (_, i) => i).sort((a, b) => (a % cols + Math.floor(a / cols)) % 2 - (b % cols + Math.floor(b / cols)) % 2 || a - b);
  for (let j = 0; j < cap; j++) {
    let cell = order[j], row = Math.floor(cell / cols), col = cell % cols, count = Math.min(cols, cap - row * cols), spanX = width / (count === 1 ? 1 : count - 0.55), spanZ = depth / (rows === 1 ? 1 : rows - 0.55), seed = (p.x * 21 + p.z * 37 + j * 19) * 0.73 + 0.96;
    sites.push({
      x: box.x0 + margin + (count === 1 ? width * 0.5 : (col + 0.225) * spanX),
      z: box.z0 + margin + (rows === 1 ? depth * 0.5 : (row + 0.225) * spanZ),
      rx: spanX * (count === 1 ? 0.4 : 0.21),
      rz: spanZ * (rows === 1 ? 0.4 : 0.21),
      pace: 4.8 + (j * 13 + p.x + p.z) % 6,
      seed,
      scale: 0.96 + 0.05 * ((j * 3 + p.x + p.z) % 5) / 4
    });
  }
  let troughX = box.x1 - 0.34, troughZ = box.z1 - 0.64, best = 1 / 0;
  for (let i = 0; i < sites.length; i++) {
    let spot = sites[i], d = Math.hypot(spot.x - troughX, spot.z - troughZ);
    d < best && (best = d, p.waterSlot = i);
  }
  return p.waterPoint = width > 2.4 && depth > 2.4 ? { x: troughX - (p.kind === "pig" ? 1.04 : p.kind === "deer" ? 1 : 0.76), z: troughZ - 0.06 } : null, p.grazingSpots = sites;
}
function estatePoses(g) {
  let poses = g.estatePoses ??= [], time = g.time, pens = g.pastures?.pens || [];
  if (time >= g.estatePoseAt && time - g.estatePoseAt < 0.045 && g.estatePosePens === pens.length) return poses;
  g.estatePoseAt = time, g.estatePosePens = pens.length;
  let mark = (job) => {
    let spot = job?.pen?.grazingSpots?.[job.slot];
    spot && (spot.tendedAt = time);
  };
  mark(g.herdAction);
  for (let w of g.workers.list) w.state === "job" && w.estateJob?.phase === "fetch" && !w.estateJob.crate && mark(w.estateJob);
  let count = 0;
  for (let p of pens) {
    let spots = estateGrazingSpots(p), heads = Meadow.herd(p);
    for (let j = 0; j < heads; j++) {
      let s = spots[j], tended = s.tendedAt === time;
      tended ? s.holdAt ??= time : s.holdAt != null && (s.rest = (s.rest || 0) + Math.max(0, time - s.holdAt), s.holdAt = null);
      let phase = ((s.holdAt ?? time) - (s.rest || 0)) / s.pace + s.seed, leg = Math.floor(phase), u = Math.min(1, Math.max(0, (phase - leg - 0.22) / 0.56)), f = u * u * (3 - 2 * u), theta = leg * 2.29 + s.seed, phi = leg * 1.81 + s.seed * 0.79, x = s.rx * Math.sin(theta), z = s.rz * Math.cos(phi), dx2 = s.rx * Math.sin(theta + 2.29) - x, dz = s.rz * Math.cos(phi + 1.81) - z, o = poses[count] ??= {};
      if (count++, o.x = s.x + x + dx2 * f, o.z = s.z + z + dz * f, o.pen = p, o.slot = j, o.scale = s.scale, o.phase = s.seed, o.tended = tended, o.speed = tended ? 0 : Math.hypot(dx2, dz) * 6 * u * (1 - u) / (0.56 * s.pace), o.angle = Math.atan2(dx2, dz), o.roots = p.kind === "pig" && leg % 3 === 0, o.drinking = !1, p.waterPoint && j === p.waterSlot) {
        let tau = ((s.holdAt ?? time) - (s.rest || 0) + s.seed) % 52;
        if (tau >= 4 && tau < 20) {
          let arrival = tau < 9, leaving = tau > 15, q = arrival ? (tau - 4) / 5 : leaving ? (20 - tau) / 5 : 1, k = q * q * (3 - 2 * q), dk = (arrival ? 1 : leaving ? -1 : 0) * 6 * q * (1 - q) / 5, tx2 = p.waterPoint.x - o.x, tz = p.waterPoint.z - o.z, walk = 6 * u * (1 - u) / (0.56 * s.pace), vx2 = (1 - k) * walk * dx2 + dk * tx2, vz = (1 - k) * walk * dz + dk * tz;
          o.x += tx2 * k, o.z += tz * k, o.speed = tended ? 0 : Math.hypot(vx2, vz), o.drinking = !tended && k > 0.97, o.angle = o.drinking ? Math.PI / 2 : Math.hypot(vx2, vz) > 4e-3 ? Math.atan2(vx2, vz) : o.angle;
        }
      }
    }
  }
  return poses.length = count, poses;
}
function estateHerdEffects(view, dt) {
  let g = view.game;
  if (!g.pastures?.pens.length) return;
  let near = estateFieldNear(g.world.hero.x, g.world.hero.z, 12), actors = near ? [g.world.hero, ...g.workers.list] : [], pool = view.farmShears ??= [], used = 0;
  for (let actor of actors) {
    let hero = actor === g.world.hero, job = hero ? g.herdAction : actor.estateJob;
    if (!job || job.pen?.kind !== "sheep" || !hero && (actor.state !== "job" || job.phase !== "fetch")) continue;
    let a = estatePoses(g).find((p) => p.pen === job.pen && p.slot === job.slot);
    if (!a || !view.mouflons.ensure()) continue;
    let snip = pool[used++];
    snip || (snip = view.mouflons.shearsProto.clone(!0), pool.push(snip), view.mouflons.group.add(snip));
    let f = job.work || 0;
    snip.visible = !0, snip.position.set(a.x + Math.sin(a.angle + 1.5) * 0.28, 0.68 + Math.abs(Math.sin(f * 17)) * 0.07, a.z + Math.cos(a.angle + 1.5) * 0.28), snip.rotation.set(0.22, a.angle + f * 0.8, Math.sin(f * 17) * 0.35), Math.floor(f * 3) !== Math.floor(Math.max(0, f - dt) * 3) && view.mouflons.onSnip?.(a.x, a.z);
  }
  for (let i = used; i < pool.length; i++) pool[i].visible = !1;
}
function estateWorkMeter(g, ui2) {
  let job = g.herdAction;
  if (!job) return;
  let a = estatePoses(g).find((p) => p.pen === job.pen && p.slot === job.slot);
  if (!a) return;
  let progress = Math.min(1, job.work / estateBreeding[job.pen.kind].work), pct = Math.round(progress * 100);
  ui2.put("pastureWork", a.x, 1.6, a.z, "hp shear", String(pct), () => '<i style="width:' + pct + '%"></i>');
}
var estateFurMaterials = /* @__PURE__ */ new WeakMap();
function estateCoatMaterial(base) {
  let m = estateFurMaterials.get(base);
  return m || (m = base.clone(), m.vertexColors = !0, estateFurMaterials.set(base, m)), m;
}
function estateWildRest(kind, time, view, id2) {
  if (view.restOffset === void 0) {
    let label = String(id2), hash = 0;
    for (let i = 0; i < label.length; i++) hash = Math.imul(hash, 31) + label.charCodeAt(i) >>> 0;
    view.restOffset = hash % 997 * 0.0247;
  }
  return (time + view.restOffset) % 16.5 < 5.4 ? "Idle" : kind === "wolf" ? "Listen" : kind === "boar" ? "Forage" : "Graze";
}
function estateGaitRate(kind, speed) {
  return Math.max(0.12, Math.min(2.25, speed / (kind === "deer" ? 1.32 : kind === "wolf" ? 1.36 : kind === "boar" || kind === "pig" ? 1.04 : 0.91)));
}
var estateFront = { road: { x: -13.35, z: -30 }, cordon: { x: -45.5, z: -29.7 }, works: { x: -79.2, z: -30.1 }, forest: { x: -98.25, z: -29.5 }, trail: { x: -125.35, z: -29.6 }, meadow: estateMeadowPost }, estateLand = {
  river_road: [-32.15, -27.85, -22, -13.3],
  oak_river_lane: [-19, -13.3, -31.65, -28.35],
  river_yard: [-46.7, -16.45, -40.2, -18.8],
  river_cordon: [-58.4, -44.4, -39.6, -25.2],
  maple_bank: [-42.3, -20.8, -59, -49],
  rail_trestle: [-63, -56.8, -31.2, -27.1],
  rail_cedar: [-80.4, -61.35, -39.5, -22.2],
  furniture_works: [-99.4, -78.5, -41.5, -21.8],
  walnut_forestry: [-126.6, -98, -41.2, -20.1],
  wildlife_gate: [-131.7, -125, -32.6, -26.7],
  wildlife_meadow: [-149.5, -130.3, -41.1, -20.3]
};
function estateArea(world, id2) {
  if (world.areas.some((a) => a.id === id2)) return;
  let [x02, x12, z02, z12] = estateLand[id2];
  world.areas.push({ id: id2, x0: x02, x1: x12, z0: z02, z1: z12 });
}
function estateGround(g) {
  campNorthGround38(g), campEmpireGround72(g), campPortGround160(g), campMineGround184(g), campRaftGround43(g), campWharfGround43(g), campStoreGround44(g), campSlobodaGround42(g), campInnGround44(g), campTownSolids38(g);
  let w = g.world;
  RiverLogic.info(g).roadBuilt && (g.isBuilt("gate_spruce") && estateArea(w, "river_road"), estateArea(w, "river_yard"), g.isBuilt("gate_oak") && estateArea(w, "oak_river_lane")), SettlementLogic.info(g).cordonBuilt && estateArea(w, "river_cordon"), HarborLogic.visual(g)?.stage === 2 && estateArea(w, "maple_bank"), RailLogic.visual(g)?.stage >= 1 && (estateArea(w, "rail_trestle"), estateArea(w, "rail_cedar")), FactoryLogic.visual(g)?.stage >= 1 && estateArea(w, "furniture_works"), ForestLogic.visual(g)?.stage >= 1 && estateArea(w, "walnut_forestry"), TrailLogic.get(g)?.stage >= 1 && (estateArea(w, "wildlife_gate"), estateArea(w, "wildlife_meadow")), Meadow.openGround(g), campRailWalkmask179(g), campRiverRailWalk195(g);
}
function estateSavedActor(g) {
  estateGround(g);
  let w = g.world, h = w.hero;
  if (!HarborLogic.sailing(g) && !w.inAreas(h.x, h.z)) {
    let [x, z] = w.clamp(h.x, h.z);
    h.x = x, h.z = z, h.vx = h.vz = 0;
  }
}
function estateWords(ru2, en2) {
  return qa() === "ru" ? ru2 : en2;
}
var estateItems = { table: ["деревянный стол", "wooden table"], coins: ["монеты", "coins"], beams: ["балки", "beams"], brackets: ["скобы", "brackets"], log_pine: ["сосновые брёвна", "pine logs"], plank_pine: ["сосновые доски", "pine planks"], plank_oak: ["дубовые доски", "oak planks"], plank_birch: ["берёзовые доски", "birch planks"], log_oak: ["дубовые брёвна", "oak logs"], plank: ["доски", "planks"], log: ["брёвна", "logs"], ingot: ["слитки", "ingots"], leather: ["кожа", "leather"], wool: ["шерсть", "wool"], meat: ["мясо", "meat"], hide: ["шкуры", "hides"], coal: ["уголь", "coal"], ore: ["руда", "ore"], plank_spruce: ["еловые доски", "spruce planks"], log_spruce: ["еловые брёвна", "spruce logs"], log_birch: ["берёзовые брёвна", "birch logs"] };
function estateItem(k) {
  return estateItems[k] ? estateWords(...estateItems[k]) : St("item." + k);
}
function estateBld(id2) {
  let local = { sawmill: ["Лесопилка", "Sawmill"], hut: ["Дом лесоруба", "Woodcutter’s hut"], trail_birch: ["Тропа в березняк", "Birch trail"], workbench: ["Верстак", "Workbench"], pad_meat: ["Мясной прилавок", "Meat stall"] };
  if (local[id2]) return estateWords(...local[id2]);
  let t = St("bld." + id2);
  return t === "bld." + id2 && (t = St("bld." + Gt.buildModel(id2))), t.startsWith("bld.") ? estateWords("Стройплощадка", "Building site") : t;
}
function estateCampOrder(g, onlyId) {
  let b = onlyId ? g.builds.get(onlyId) : g.visibleHolos()[0];
  if (!b || b.state !== "holo" || !g.visibleHolos().includes(b)) return null;
  let need = g.remaining(b.id), items = Object.entries(need.items).filter((v) => v[1] > 0), at = Oe[b.id], name = estateBld(b.id), held = items.map(([k, n]) => [k, n, g.bagCount(k) + CampStock.count(g, k)]), missing = held.find((v) => v[2] < v[1]), detail = held.map(([k, n, have]) => estateItem(k) + " " + Math.min(n, have) + "/" + n).join(" · ");
  need.coins && (detail += (detail ? " · " : "") + estateWords("монеты ", "coins ") + Math.min(g.coins, need.coins) + "/" + need.coins);
  let hint = need.coins > g.coins ? estateWords("Обслужите покупателей и заберите монеты у кассы.", "Serve customers and collect the till.") : missing ? missing[0].startsWith("plank") ? estateWords("Доски выходят из лесопилки. Её рабочий приносит брёвна со склада.", "The sawmill cuts planks. Its hand brings logs from storage.") : estateWords("Принесите недостающий материал в рюкзаке или сложите на склад.", "Carry the missing goods or deposit them at the warehouse.") : estateWords("Встаньте на площадку. Пойдут в дело рюкзак и запасы лагеря.", "Stand on the site to use your bag and camp stores.");
  return { name, detail: detail || estateWords("Готово к стройке", "Ready to build"), hint, at: { x: at.x, z: at.z }, id: b.id };
}
function estatePlaces(g) {
  let m = RiverLogic.info(g), s = SettlementLogic.info(g), h = HarborLogic.visual(g), rail = RailLogic.visual(g), works = FactoryLogic.visual(g), f = ForestLogic.visual(g), trail = TrailLogic.get(g), w = estateWords, p = (id2, ru2, en2, xy, site, area, can, open, complete, description) => ({ id: id2, name: w(ru2, en2), xy, site, area, can: !!can, open: !!open, complete: !!complete, description }), early = (id2, ru2, en2, xy, build, area) => p(id2, ru2, en2, xy, Oe[build], area, g.builds.get(build)?.state === "holo", g.isBuilt(build), g.isBuilt(build), w("Постройте проход на отмеченной площадке лагеря.", "Build the passage at the marked camp site."));
  return [
    p("camp", "Лагерь", "Camp", [0, 1], gt.heroStart, "camp", !0, !0, !0, w("Склад снабжает стройки и мастерские. Избыток рабочие отвозят на продажу.", "The warehouse supplies sites and workshops. Workers take surplus timber to market.")),
    ...campInnOpen44(g) ? [p("inn44", "Лесная гостиница", "Woodland inn", [campInnDoor44.x, campInnDoor44.z], campInnDoor44, "sloboda42", !0, !!g.inn44.rooms, !!g.inn44.stays, w("Мебель привозят от столяра, гости приезжают на поезде с обедами из лагеря.", "Kits come from the joiner. Guests travel by rail with meals from camp."))] : [],
    ...campRaftReady43(g) ? [p("raft43", "Верхняя запань", "Upper log boom", [campRaftBoom43.x, campRaftBoom43.z], campRaftBoom43, "raftboom43", !0, g.raft43.built, !!g.raft43.manualRuns, w("Тележки с весов прибывают сюда. Связанный плот уходит вниз по реке.", "Carts bring sawlogs from the scales. A bound raft leaves for the watermill.")), p("raftMill43", "Водяная пилорама", "Watermill", [campRaftMill43.x, campRaftMill43.z], campRaftMill43, "raftmill43", !0, g.raft43.built, !!g.raft43.produced, w("Колесо пилит лес четырёх пород. Готовые доски хранятся под навесом.", "The waterwheel saws all four timber grades. Finished planks wait under cover."))] : [],
    ...campSlobodaReady42(g) ? [p("sloboda42", "Хлебная слобода", "Bakers’ hamlet", [-28, -62.8], campSlobodaOffice42, "sloboda42", !0, !!g.sloboda42?.houses, !!g.sloboda42?.delivered, w("Ржаные поля и общая печь. Поезд забирает хлеб в кладовую лагеря.", "Rye fields and a shared oven. The train carries bread to the camp pantry."))] : [],
    p("north38", "Сосновый разъезд", "Pine siding", [4.1, -57.5], campNorthStops38.woods, "north38", g.isBuilt("gate_oak"), g.isBuilt("gate_oak"), g.forestLine38?.crew, w("Срубите дерево и отнесите брёвна к настилу. Тележка доставит их в лагерь.", "Fell a tree and take the logs to the platform. The trolley delivers them to camp.")),
    ...g.forestLine38?.rail ? [p("concession40", "Дальний бор", "Far Forest", [-14, -112.3], g.forestLine38.concession40?.open ? campForestCamp40 : campForestScales40, "concession40", !0, !!g.forestLine38.concession40?.open, !!g.forestLine38.concession40?.manual, w("Делянки промышленной рубки. Найм и приём древесины у весов Ключевого бора.", "Commercial forest district. Hire foresters and deliver timber at the Springwood scales."))] : [],
    p("ridge38", "Ключевой бор", "Springwood stand", [-17, -88], campNorthStops38.ridge, "ridge38", g.forestLine38?.crew, g.forestLine38?.rail, g.forestLine38?.rail, w("Проложите рельсы на Сосновом разъезде, чтобы открыть дальнюю делянку.", "Lay track at Pine siding to open the distant timber stand.")),
    ...g.township38?.mill.plan || g.township38?.mill.built ? [p("springworks38", "Цех в бору", "Springwood works", [-26, -99], campTownMillSite38, "ridge38", !0, g.township38.mill.built, g.township38.mill.produced > 0, w("Местные брёвна идут на доски. Поезд привозит обеды и забирает готовую партию.", "Local timber becomes planks. The train brings meals and takes the finished batch to camp."))] : [],
    ...estateKilnEligible(g) ? [p("kiln", "Щепная печь", "Offcut kiln", [estateKilnAt.x, estateKilnAt.z], estateKilnStake, "camp", !0, g.estateKiln?.built, g.estateKiln?.built, w("Носильщик отвозит обрезки пилорамы в печь. Готовый уголь поступает на склад углежогни и дальше в плавильню.", "A porter brings sawmill offcuts to the kiln. Finished coal goes to the charcoal store and then to the smelter."))] : [],
    early("birch", "Березняк", "Birch grove", [21, -8], "trail_birch", "birch"),
    early("oak", "Дубрава", "Oak grove", [0, -27], "gate_oak", "oak"),
    early("spruce", "Ельник", "Spruce wood", [-31, 0], "gate_spruce", "spruce"),
    p("meadow", "Южный луг", "South meadow", [1, 30], estateFront.meadow, "meadow", Meadow.enabled(g), g.pastures?.pens.some((q) => estateFieldId(q) === "meadow"), g.pastures?.pens.some((q) => estateFieldId(q) === "meadow"), w("После первой лесопилки подойдите к южному колышку. Разметьте загон и постойте на стройке с досками и монетами.", "After building the sawmill, mark a pen at the south stake and stand there to contribute planks and coins.")),
    p("mill", "Речная пилорама", "River mill", [-31, -30], estateFront.road, "river_yard", m.unlocked, m.roadBuilt, m.stage === 5, w("Из дубравы постройте лесовозную дорогу. Двор пилит балки из лагерных досок, затем делает мебель из дуба.", "Build the logging road from the oak grove. The yard cuts camp planks into beams and later makes oak furniture.")),
    p("timber", "Лесопромышленный двор", "Timber yard", [-39, -41.3], estateTimberStake, "timber_quay", estateTimberEligible(g), g.timber?.level, g.timber?.level === 3, w("После первого доставленного стола заложите двор у реки. Бригада повезёт сюда доски со склада, а выручку можно забрать у весов.", "After delivering the first table, build the timber yard by the river. The crew hauls boards from storage. Collect shipment earnings at the scales.")),
    ...g.timber?.level === 3 ? [p(
      "transfer",
      "Перегрузочная линия",
      "Loading line",
      [-36.2, -44.8],
      estateTransferStake,
      "timber_quay",
      !0,
      g.estateTransfer?.built,
      g.estateTransfer?.built,
      w("Постройте линию у крана. Подвода заберёт до десяти досок из лагеря, а рельсовая тележка подаст груз к текущей партии.", "Build the line by the crane. The wagon brings up to ten planks from camp, and the rail trolley feeds the current shipment.")
    )] : [],
    ...estateBufferSite(g) || g.timber?.buffer?.built ? [p(
      "buffer",
      "Сборочный навес",
      "Assembly shelter",
      [estateBufferStake.x, estateBufferStake.z],
      estateBufferStake,
      "river_yard",
      !0,
      g.timber?.buffer?.built,
      g.timber?.buffer?.built,
      w("Рабочие собирают здесь одну следующую партию, пока все места на сушке заняты.", "Workers assemble one incoming lot here while every drying position is occupied.")
    )] : [],
    ...["outfield", "nutfield"].map((id2) => {
      let land = estateFields[id2], built = g.pastures?.pens.some((q) => estateFieldId(q) === id2), desc = id2 === "outfield" ? w("Обустройте охотничий кордон. Разметка загонов находится у его южного выхода.", "Build the hunting outpost. Plan pens at its south exit.") : w("Откройте ореховый питомник. У южного выхода можно отвести землю под стадо.", "Build the walnut nursery and mark pasture at its south exit.");
      return p(id2, ...land.name, [land.x + 10, land.z + 8], land.post, id2, estateFieldEnabled(g, id2), built, built, desc);
    }),
    p("cordon", "Кордон", "Outpost", [-52, -31], s.houseBuilt ? estateFront.cordon : SettlementLogic.spots.home, "river_cordon", s.unlocked, s.cordonBuilt, s.cordonBuilt, w("Доставьте первый стол, обустройте дом бригады и постройте кордон с речной стороны.", "Deliver the first table, furnish the crew house, then build the outpost from the river side.")),
    p("bank", "Кленовый берег", "Maple bank", [-32, -54], HarborLogic.spots.dock, "maple_bank", h, h?.stage === 2, h?.stage === 2, w("Постройте причал и баркас. Переправа начинается у места швартовки.", "Build the jetty and barge. Board at the mooring.")),
    p("rail", "Узкоколейка", "Timber railway", [-69, -30], RailLogic.spots.head, "rail_cedar", rail, rail?.stage >= 1, rail?.stage === 3, w("Сначала грузовой склад на пристани, затем мост с края кордона. Поезд снабжает мебельную фабрику кедром.", "Open the freight warehouse, then build a bridge at the outpost. The train supplies cedar to the furniture works.")),
    p("works", "Мебельная фабрика", "Furniture works", [-88, -30], estateFront.works, "furniture_works", works, works?.stage >= 1, works?.stage === 3, w("После подключения второго вагона заложите цех со стороны депо. Носильщик привозит дуб и кожу по мере расхода.", "After coupling the second wagon, lay out the workshop at the end of the siding. The porter replenishes oak and leather.")),
    p("forest", "Ореховая роща", "Walnut grove", [-111, -30], estateFront.forest, "walnut_forestry", f, f?.stage >= 1, f?.stage === 2, w("После первой фабричной отгрузки постройте питомник с края фабрики. Лесничий снабжает столяров орехом.", "After the first furniture export, build the nursery at the factory edge. The ranger supplies walnut to the joiners.")),
    p("trail", "Егерская тропа", "Wildlife trail", [-140, -30], estateFront.trail, "wildlife_meadow", trail, trail?.stage >= 1, trail?.stage === 2, w("Пост лесничего открывает стройку ворот в роще. После открытия ведите группы на луг и расширяйте гостевой дом. Каждый уровень повышает вместимость кассы и плату за экскурсии.", "The ranger lookout unlocks the gate site in the grove. Lead tours after opening and expand the guest hall to host more groups and earn higher fares."))
  ];
}
function estatePath(g, goal) {
  let h = g.world.hero, n = estateWorkerNav(g.workers);
  if (!goal || !g.world.inAreas(goal.x, goal.z)) return null;
  let route = n.path(h.x, h.z, goal.x, goal.z);
  return route.length ? route.find((p) => Math.hypot(p[0] - h.x, p[1] - h.z) > 0.75) || [goal.x, goal.z] : null;
}
function estateObjective(g, id2) {
  if (id2 === "timber") return estateTimberInfo(g);
  if (id2 === "transfer") return estateTransferInfo(g);
  if (id2 === "buffer") return estateBufferInfo(g);
  if (id2 === "kiln") {
    let w = estateWords, d = estateKilnState(g);
    return {
      target: estateKilnStake,
      objective: d.built ? w("Щепная печь работает автоматически", "The offcut kiln works automatically") : d.build ? w("Идёт строительство", "Under construction") : w("Постойте в круге, чтобы внести материалы", "Stand on the site to contribute supplies"),
      progressText: d.build ? meadowWaitText(Math.max(0, (d.build - meadowNow()) / 1e3)) : ""
    };
  }
  if (id2 === "mill") return RiverLogic.info(g);
  if (id2 === "cordon") return SettlementLogic.info(g);
  if (id2 === "bank") {
    let port = HarborLogic.info(g), wharf = WharfLogic.info(g);
    return wharf?.unlocked && port?.shipments > 0 ? wharf : port;
  }
  if (id2 === "rail") {
    let lodge = LodgeLogic.info(g);
    return lodge?.unlocked ? lodge : RailLogic.info(g);
  }
  return { works: FactoryLogic, forest: ForestLogic, trail: TrailLogic }[id2]?.info(g);
}
function estateUpdateTrack(g, dt) {
  if (g.estateRouteTimer = (g.estateRouteTimer || 0) - dt, g.estateRouteTimer > 0) return;
  g.estateRouteTimer = 0.55;
  let h = g.world.hero, places = estatePlaces(g);
  g.estateVisited ??= { camp: !0 };
  for (let p of places) {
    if (!p.open || g.estateVisited[p.id]) continue;
    let a = g.world.areas.find((a3) => a3.id === p.area);
    a && h.x > a.x0 + 0.15 && h.x < a.x1 - 0.15 && h.z > a.z0 + 0.15 && h.z < a.z1 - 0.15 && (g.estateVisited[p.id] = !0);
  }
  let dest = places.find((p) => p.id === g.estateFollow), goal = null;
  if (dest && (dest.can || dest.open)) {
    goal = dest.open && dest.id !== "camp" ? { x: dest.xy[0], z: dest.xy[1] } : dest.site;
    let next = estateObjective(g, dest.id);
    if (next?.target && g.world.inAreas(next.target.x, next.target.z) && (goal = next.target), dest.id !== "timber" && estateTimberEligible(g)) {
      let site = estateProjectSite(g, dest.id);
      site && !site.deadline && g.world.inAreas(site.at.x, site.at.z) && (goal = site.at);
    }
    dest.id === "bank" && h.z > -45 && goal.z < -45 && (goal = HarborLogic.spots.dock), dest.id === "bank" && h.z < -45 && goal.z > -45 && (goal = HarborLogic.spots.landing), Object.hasOwn(estateFields, dest.id) && (goal = estateFields[dest.id].post), dest.id === "camp" && (goal = estateCampOrder(g)?.at || gt.heroStart), Math.hypot(h.x - goal.x, h.z - goal.z) < 1.25 && (goal = null);
  }
  g.estateWaypoint = goal ? estatePath(g, goal) : null;
}
function estateSupplyStatus(g, id2) {
  let w = estateWords;
  if (id2 === "kiln") return estateKilnStatus(g);
  if (id2 === "transfer") return estateTransferStatus(g);
  if (id2 === "buffer") return estateBufferStatus(g);
  if (id2 === "camp") {
    let saw = g.pads.get("saw_in"), out = g.pads.get("saw_out");
    if (!saw.built) return "";
    let hauling = g.workers.list.filter((worker) => worker.estateJob?.dest === "saw_in").length;
    return w("Лесопилка · брёвна ", "Sawmill · logs ") + saw.stock.length + "/" + saw.cap + w(" · доски ", " · planks ") + out.stock.length + "/" + out.cap + (hauling ? w(". Рабочий подвозит брёвна.", ". A worker is bringing logs.") : "");
  }
  let destination = { works: "@factory", cordon: "@shop" }[id2];
  if (destination) {
    let crew = g.workers.list.filter((worker) => worker.estateJob?.dest === destination), cargo = {};
    for (let worker of crew) for (let item of worker.bag) cargo[item] = (cargo[item] || 0) + 1;
    let items = Object.entries(cargo).map(([item, n]) => estateItem(item) + " × " + n).join(" · ");
    if (id2 === "works") {
      let works = FactoryLogic.visual(g);
      if (!works?.stage) return "";
      let recipe = FactoryLogic.recipes[works.fieldOrder === "waiting" ? "study" : works.recipe], materials = [["cedar", "кедр", "cedar"], ["oak", "дуб", "oak"], ["leather", "кожа", "leather"], ["walnut", "орех", "walnut"]], rail = RailLogic.visual(g), stock = materials.filter(([key]) => recipe[key] > 0).map(([key, ru2, en2]) => w(ru2, en2) + " " + works[key] + "/" + recipe[key]).join(" · "), enRoute = [items, rail?.factoryLogs && !rail.unloadedAtWorks ? w("кедровые брёвна × ", "cedar logs × ") + rail.factoryLogs : ""].filter(Boolean).join(" · "), line = w("Сырьё в цехе · ", "Workshop supplies · ") + stock;
      return enRoute ? line + w(". В пути · ", ". En route · ") + enRoute : crew.length ? line + w(". Рабочий забирает сырьё со склада.", ". A worker is collecting supplies.") : line;
    }
    if (items) return w("Рабочие в пути · ", "Workers en route · ") + items;
    if (crew.length) return w("Рабочий забирает материалы со склада лагеря.", "A worker is collecting supplies from camp storage.");
    let missing = ["plank_oak", "leather"].filter((item) => SettlementLogic.workerNeed(g, item) > 0);
    if (missing.length) return w("Снабжение ждёт · ", "Supply needs · ") + missing.map(estateItem).join(" · ");
  }
  if (id2 === "mill") {
    let mill = RiverLogic.info(g);
    if (mill.cartActive) {
      let cargo = mill.cartCargo, items = [["boards", "plank"], ["oak", "plank_oak"], ["ingots", "ingot"]].filter(([key]) => cargo[key] > 0).map(([key, item]) => estateItem(item) + " × " + cargo[key]).join(" · ");
      if (items) return w("Подвода в пути · ", "Wagon en route · ") + items;
    }
    if (mill.cartReturning) return w("Подвода разгрузилась и возвращается в лагерь.", "The wagon unloaded and is returning to camp.");
    let river = RiverLogic.siteState(g), plan = river && estateRiverPlan(g, river);
    if (plan) return w("На речном складе · балки ", "River stock · beams ") + river.reserve.beams + "/" + plan.beams + w(" · скобы ", " · brackets ") + river.reserve.brackets + "/" + plan.brackets;
  }
  if (id2 === "forest" && g.estateTransport?.walnut) return w("Телега везёт на фабрику орех · ", "Wagon delivering walnut to the works · ") + g.estateTransport.walnut;
  if (id2 === "trail") {
    let d = TrailLogic.get(g);
    if (!d?.stage) return "";
    let revenue = w("В кассе ", "Ticket desk ") + d.bank + w(" монет · групп ", " coins · groups ") + d.parties + "/" + TrailLogic.capacity(d);
    return (d.stage === 2 ? w("Расширений дома · ", "Hall expansions · ") + d.expansions + ". " : "") + revenue;
  }
  if (id2 === "timber") return estateTimberStatus(g);
  if (Object.hasOwn(estateFields, id2) && g.pastures?.pens.length) {
    let crew = g.workers.list.filter((worker) => worker.estateJob?.pen && estateFieldId(worker.estateJob.pen) === id2), pens = g.pastures.pens.filter((p) => estateFieldId(p) === id2);
    if (!pens.length) return "";
    let heads = 0, capacity = 0, ready = 0, next = 1 / 0;
    for (let p of pens) {
      let count = Meadow.herd(p);
      heads += count, capacity += Meadow.capacity(p, p.kind);
      for (let i = 0; i < count; i++) estateAnimalReady(p, i) && ready++;
      let sec = Meadow.nextArrival(p);
      sec && (next = Math.min(next, sec));
    }
    return w("Стадо ", "Herd ") + heads + "/" + capacity + w(" · готово к сбору ", " · ready to gather ") + ready + (next < 1 / 0 ? w(" · пополнение через ", " · next arrival in ") + meadowWaitText(next) : "") + (crew.length ? w(" · рабочих на пастбищах ", " · workers tending pastures ") + crew.length : "");
  }
  return "";
}
function estateRestore(g, save) {
  let s = save.estate || {}, t = s.transport || {};
  g.port160 = campPortRestore160(s.coast160), g.reveals195 = CampRevealQueue195.restore(s.reveals195), g.mine184 = CampMine184.restore(s.mine184), g.lightClock190 = CampDay190.restore(s.lightClock190), g.stayedAtShelf57 = campGuestGoods51.some((item) => campMarketShelf57(g, item)?.spot.id === s.stayedAtShelf57) ? s.stayedAtShelf57 : "", g.millFeed56 = campMillFeedRestore56(s.millFeed56), g.millOrder55 = campMillOrderRestore55(s.millOrder55), g.sort52 = campSortRestore52(s.sort52), g.firstShift41 = campShiftState41(s.firstShift41), g.estateLessons = estateReadLessons(s.lessons), g.yard38 = campYardRestore38(s.yard38), g.timberDepot38 = campDepotRestore38(s.timberDepot38), g.refreshCaps(), g.forestLine38 = campNorthRestore38(s.forestLine38), g.estateEmpire70 = campEmpireRestore70(s.empire70), g.estateRailLink151 = campLinkRestore151(s.railLink151), g.passenger39 = campRideState39(s.passenger39), (!g.forestLine38.started || !g.forestLine38.rail && [g.passenger39.from, g.passenger39.to].includes("ridge")) && (g.passenger39 = { ...g.passenger39, from: "", to: "", aboard: !1 }), g.raft43 = campRaftRestore43(s.raft43), g.sloboda42 = campSlobodaRestore42(s.sloboda42), g.joinery41 = campJoineryRestore41(s.joinery41), g.inn44 = campInnRestore44(s.inn44), g.store44 = campStoreRestore44(s.store44), g.wharf43 = campWharfRestore43(s.wharf43), g.breadFair42 = campFairRestore42(s.breadFair42), g.benchOrders41 = campBenchRestore41(s.benchOrders41), g.market40 = campMarketRestore40(s.market40), g.outings39 = campOutingRestore39(s.outings39), g.township38 = campTownRestore38(s.township38), g.travois = campTravoisRestore(s.travois), g.rangerTasks = campRangerRestore(s.rangerTasks), g.campKitchen = campKitchenRestore(s.kitchen), g.rifleHunt = campHuntState(s.rifleHunt), g.fieldbook37 = campBookRestore37(s.fieldbook37, g), campRestoreHerd35(g, s.rifleHunt?.herd), g.campJournal = campJournalRestore(s.journal), g.campOrders = campOrderRestore(s.orders);
  let num = (value, max) => Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : 0;
  g.estateTransport = { walnut: Math.floor(num(t.walnut, 3)), walnutLeft: num(t.walnutLeft, 18), walnutReturn: num(t.walnutReturn, 12), walnutLeg: Math.max(6, num(t.walnutLeg, 18) || 18), walnutShift: num(t.walnutShift, meadowNow() + 18e5), mapleTime: num(t.mapleTime, 240), maplePhase: ["out", "return"].includes(t.maplePhase) ? t.maplePhase : "idle", mapleLeft: num(t.mapleLeft, 18), mapleCargo: t.maplePhase === "return" && t.mapleCargo === 4 ? 4 : 0 }, estateTimberRestore(g, s.timber, s.transfer?.built === !0 && ["out", "rail"].includes(s.transfer.phase)), estateTransferRestore(g, s.transfer), estateMillRestore(g, s.mill), g.estateFreightTime = num(t.phaseTime, 5.999999), g.estateVisited = { camp: !0 };
  for (let k of ["birch", "oak", "spruce", "meadow", "mill", "cordon", "rail", "bank", "works", "forest", "trail", "outfield", "nutfield", "timber"]) s.visited?.[k] === !0 && (g.estateVisited[k] = !0);
  if (g.estateFollow = typeof s.follow == "string" ? s.follow.slice(0, 16) : "", g.estateRoadPaid = num(save.river?.roadBoards, 12), g.estateOfflineAt = num(s.offlineAt, meadowNow()), (s.release || 0) < 15) {
    let h = g.world.hero;
    for (let pen of g.pastures?.pens || []) {
      let b = Meadow.bounds(pen), old = { x0: b.x0 - 0.2, x1: b.x1 + 0.2, z0: b.z0 - 0.2, z1: b.z1 + 0.2 };
      h.x < old.x0 || h.x > old.x1 || h.z < old.z0 || h.z > old.z1 || (h.x = Math.max(b.x0 + 0.43, Math.min(b.x1 - 0.43, h.x)), h.z = Math.max(b.z0 + 0.43, Math.min(b.z1 - 0.43, h.z)));
    }
  }
}
function estateOfflineHerd(g, seconds) {
  if (!g.pastures?.pens.length || !g.isBuilt("sawmill")) return;
  let now = meadowNow(), from = Math.max(now - 1e3 * Math.min(seconds, 8 * 3600), g.estateOfflineAt || 0);
  if (now - from < 2e4) return;
  let crew = g.isBuilt("hunter_hire") ? 2 : 1, trip = 35e3 / crew, pens = g.pastures.pens.map((p) => {
    let item = Meadow.breeds[p.kind].item, ageAtStart = p.estateAwayAge ?? Math.max(0, p.age - (now - from) / 1e3), arrivals = Array.from({ length: Meadow.herd(p) }, (_, i) => from + Math.max(0, Meadow.arrival(p, i + 1) - ageAtStart) * 1e3);
    return { p, item, arrivals };
  }), stocked = {}, cursor = from;
  for (let tripNo = 0; tripNo < 160 && cursor + trip <= now; tripNo++) {
    let choice = null, offers = /* @__PURE__ */ new Map();
    for (let { p: p3, item: item2, arrivals } of pens) {
      offers.has(item2) || offers.set(item2, estateDestination(g, item2));
      let offer = offers.get(item2), dest2 = offer && g.pads.get(offer.id);
      if (!(!dest2 || dest2.stock.length >= dest2.cap))
        for (let i3 = 0; i3 < arrivals.length; i3++) {
          let at2 = Math.max(cursor, p3.until[i3] || 0, arrivals[i3]) + trip;
          at2 > now || (!choice || at2 < choice.at - 5e3 || Math.abs(at2 - choice.at) <= 5e3 && offer.score > choice.score) && (choice = { p: p3, i: i3, dest: dest2, item: item2, at: at2, score: offer.score });
        }
    }
    if (!choice) break;
    let { p, i, dest, item, at } = choice, b = estateBreeding[p.kind], n = Math.min(b.yield, dest.cap - dest.stock.length);
    for (let j = 0; j < n; j++) dest.stock.push(item);
    stocked[item] = (stocked[item] || 0) + n, p.stock += b.yield - n, p.until[i] = at + b.again * 1e3, cursor = at, g.itemSeen[item] ??= g.time;
  }
  g.estateOfflineAt = now;
  for (let { p } of pens) delete p.estateAwayAge;
  return stocked;
}
function estateAwayNotes(g, births, stocked, prior, booked, yard, kiln, transfer) {
  let lines = [], w = estateWords;
  births && lines.push(w("Пополнение стада · +", "New arrivals in the herd · +") + births);
  let goods = Object.entries(stocked || {}).map(([k, n]) => estateItem(k) + " × " + n);
  goods.length && lines.push(w("Рабочие доставили · ", "Workers delivered · ") + goods.join(", "));
  let d = ForestLogic.visual(g)?.trail;
  d && ((d.stage === 2 ? 1 + d.expansions : 0) > prior && lines.push(d.expansions ? w("Готово расширение гостевого дома · ", "Guest hall expansion complete · ") + d.expansions : w("Гостевой дом готов принимать группы", "The guest hall is ready for visitors")), d.total > booked && lines.push(w("Экскурсии · +", "Completed tours · +") + (d.total - booked) + w(". В кассе ", ". At the ticket desk · ") + d.bank + w(" монет", " coins")));
  let timber = g.timber, progress = estateTimberMilestones(timber);
  if (yard && progress.built > yard.built) for (let site of estateTimberStages.slice(yard.built, progress.built))
    lines.push(w("Готово строительство · ", "Construction finished · ") + w(...site.name));
  return yard && !yard.buffer && progress.buffer && lines.push(w("Сборочный навес готов. Следующую партию можно собирать, пока вся сушка занята.", "The assembly shelter is ready. The next lot can be staged while all drying positions are busy.")), yard && progress.shipped > yard.shipped && lines.push(w("Завершено отгрузок · ", "Completed shipments · ") + (progress.shipped - yard.shipped) + w(". Выручка у весов · ", ". Earnings at the scales · ") + timber.bank + w(" монет", " coins")), kiln?.built && lines.push(w("Щепная печь готова. Носильщики начнут возить в неё обрезки.", "The offcut kiln is ready. Porters will bring fuel from the sawmill.")), kiln?.coal && lines.push(w("Уголь из обрезков на складе · +", "Coal from offcuts in storage · +") + kiln.coal), transfer?.built && lines.push(w("Готова перегрузочная линия на лесопромышленном дворе.", "The timber yard loading line is ready.")), transfer?.delivered && lines.push(w("Перегрузочная линия доставила на двор · ", "The loading line delivered to the yard · ") + transfer.delivered), lines;
}
function estateSaveTeam(g) {
  return g.workers.list.filter((w) => ["porter", "hunter", "lumberjack"].includes(w.kind)).map((w) => {
    let j = w.estateJob;
    return { kind: w.kind, route: w.kind === "porter" ? campCrewRoute(w) : void 0, delivered: w.carried, x: w.x, z: w.z, load: w.estateLoad || "", wood38: w.estateLoad === "chair" ? w.estateWood38 : void 0, offcuts: w.estateOffcuts || 0, job: j ? { product: j.product, dest: j.dest, item: j.item, source: j.source, batch: j.source === campSortSource52 ? j.batch : void 0, phase: j.phase, crate: !!j.crate, returning: !!j.returning, crewSale: !!j.crewSale, relief: !!j.relief, slot: j.slot, pen: g.pastures?.pens.indexOf(j.pen) ?? -1 } : null };
  });
}
function estateRestoreTeam(g, records) {
  if (!Array.isArray(records)) return;
  let list = g.workers.list.slice();
  for (let row of records.slice(0, 16)) {
    if (!row || !["porter", "hunter", "lumberjack"].includes(row.kind)) continue;
    let i = list.findIndex((w3) => w3.kind === row.kind);
    if (i < 0) continue;
    let w = list.splice(i, 1)[0];
    if (w.kind === "porter" && (w.campRoute = campValidRoute(row.route)), Number.isSafeInteger(row.delivered) && row.delivered >= 0 && (w.carried = row.delivered), Number.isFinite(row.x) && Number.isFinite(row.z) && g.world.inAreas(row.x, row.z)) {
      let nav = estateWorkerNav(g.workers), cell = nav.nearestFree(nav.ci(row.x), nav.cj(row.z)), point = nav.free(row.x, row.z) ? [row.x, row.z] : nav.center(...cell);
      w.x = point[0], w.z = point[1], w.lastX = w.x, w.lastZ = w.z;
    }
    let j = row.job, p = g.pastures?.pens[j?.pen];
    if (!(!j || !["fetch", "deliver"].includes(j.phase))) {
      if (w.kind === "porter" && j.source === campMillOrderSource55 && campMillOrderActive55(g) && !campMillOrderCarrier55(g) && w.bag.every((id2) => Object.hasOwn(Yc, id2))) {
        let returning = !!w.bag.length && j.returning === !0;
        w.estateJob = { source: campMillOrderSource55, dest: returning ? campMillOrderSource55 : "saw_in", item: w.bag[0] || g.millOrder55.rack[0], phase: w.bag.length ? j.phase : "fetch", wait: 0, returning };
        continue;
      }
      if (w.kind === "porter" && j.source === campSortSource52 && is(j.item) && typeof j.dest == "string" && campSortLanding52(g, j.dest)) {
        if (j.phase === "deliver" && !w.bag.length || w.bag.some((v) => v !== j.item)) continue;
        w.estateJob = { source: campSortSource52, item: j.item, dest: j.dest, phase: j.phase, wait: 0, batch: Number.isSafeInteger(j.batch) ? Math.max(w.bag.length, 1, Math.min(estateWorkerCapacity(g.workers, w), j.batch)) : Math.max(1, w.bag.length) };
        continue;
      }
      if (w.kind === "porter" && j.product === "offcuts") {
        if (!g.estateKiln?.built) continue;
        if (j.phase === "deliver") {
          if (row.load !== "offcuts" || !Number.isInteger(row.offcuts) || row.offcuts < 1 || row.offcuts > estateKilnHaul) continue;
          w.estateLoad = "offcuts", w.estateOffcuts = row.offcuts;
        }
        w.estateJob = { product: "offcuts", phase: j.phase, returning: j.returning === !0 };
        continue;
      }
      if (w.kind === "porter" && ["table", "chair"].includes(j.product)) {
        if (j.phase === "deliver" && row.load !== j.product) continue;
        w.estateLoad = j.phase === "deliver" ? j.product : "", w.estateLoad === "chair" && (w.estateWood38 = campWoodKinds38.includes(row.wood38) ? row.wood38 : "plank_oak"), w.estateJob = { product: j.product, phase: j.phase, returning: j.returning === !0 };
        continue;
      }
      j.phase === "fetch" && typeof j.dest != "string" || j.dest != null && (typeof j.dest != "string" || !["@timber", "@till", "@factory", "@shop", "@pen"].includes(j.dest) && !g.pads.get(estateReceiverKey(j.dest))?.built) || j.dest === "@pen" && !p || j.phase === "deliver" && !w.bag.length || j.phase === "fetch" && !(p && (j.crate || Number.isInteger(j.slot) && j.slot >= 0 && j.slot < Meadow.herd(p))) && !(typeof j.item == "string" && g.pads.get(j.source)?.built) || (w.estateJob = { crewSale: j.crewSale === !0 && j.dest === "@till" && j.source === "saw_out" && typeof j.item == "string" && j.item.startsWith("plank_"), dest: j.dest, source: j.source, item: j.item, phase: j.phase, pen: p, crate: !!j.crate, relief: j.relief === !0 && j.source === "saw_out" && j.dest === "@till", slot: j.slot, wait: 0, work: 0 });
    }
  }
}
function estateCartLine(g, from, to2) {
  let start = from === "iron_trader" ? campIronYard : g.pads.get(from)?.spot || g.pads.get("saw_out").spot, n = estateWorkerNav(g.workers);
  g.estateCartPaths?.nav !== n && (g.estateCartPaths = { nav: n, paths: /* @__PURE__ */ new Map() });
  let paths = g.estateCartPaths.paths, key = [from, to2.x, to2.z].join("|");
  return paths.has(key) || paths.set(key, [[start.x, start.z], ...n.path(start.x, start.z, to2.x, to2.z)]), paths.get(key);
}
function estateRouteLength(points) {
  let length = 0;
  for (let i = 1; i < points.length; i++) length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return length;
}
function estateAlong(points, pos) {
  let length = estateRouteLength(points), at = Math.max(0, Math.min(1, pos)) * length;
  for (let i = 1; i < points.length; i++) {
    let [a, b] = points[i - 1], [x, z] = points[i], span = Math.hypot(x - a, z - b);
    if (!(span < 1e-3)) {
      if (at <= span || i === points.length - 1) {
        let f = Math.min(1, at / span);
        return [a + (x - a) * f, b + (z - b) * f, Math.atan2(x - a, z - b)];
      }
      at -= span;
    }
  }
  return [points[0][0], points[0][1], 0];
}
function estateHarborBoat(view, d, dt) {
  let t = view.game.estateTransport;
  if (!view.ready || !t || d.stage !== 2 || !d.shipments || !view.game.isBuilt("porter_hire")) return;
  if (!view.freightBoat) {
    let boat2 = view.bargeHull;
    if (!boat2) return;
    view.freightBoat = new rt(), view.freightBoat.scale.setScalar(0.93), view.freightBoat.add(boat2.clone(!0)), view.freightLogs = view.logs.map((m) => {
      let log = m.clone(!0);
      return view.freightBoat.add(log), log;
    }), view.root.add(view.freightBoat);
  }
  let sailing = t.maplePhase === "out" || t.maplePhase === "return", last = t.maplePhase === "return", remaining = Math.max(0, t.mapleLeft - (view.game.estateFreightTime || 0)), leg = sailing ? Math.max(0, Math.min(1, last ? remaining / 18 : 1 - remaining / 18)) : 0, boat = view.freightBoat;
  if (boat.position.set(-37.5 + 0.6 * Math.sin(leg * Math.PI), 0.018 * Math.sin(view.clock * 1.8), -41.8 - 7.4 * leg), boat.rotation.y = Math.PI / 2 + (last ? -1 : 1) * 1.3 * Math.sin(leg * Math.PI), boat.rotation.z = 0.012 * Math.sin(view.clock * 1.3), sailing && !view.ferryRig.media.matches && view.freightWakePose77) {
    let dx2 = 0.6 * Math.PI * Math.cos(leg * Math.PI) * (last ? -1 : 1), dz = -7.4 * (last ? -1 : 1), len = Math.hypot(dx2, dz) || 1, pose = view.freightWakePose77.value;
    pose[0] = boat.position.x, pose[1] = boat.position.z, pose[2] = dx2 / len, pose[3] = dz / len, view.freightWakeStrength77.value = 0.82 * Math.min(1, Math.sin(leg * Math.PI) * 4);
  }
  for (let log of view.freightLogs) log.visible = t.mapleCargo === 4;
}
var estateCartRigs = /* @__PURE__ */ new WeakMap(), estateGearMaterial, estateLinenMaterial;
function estatePrepCart(root) {
  estateGearMaterial ??= new Ue({ color: 16777215, vertexColors: !0, roughness: 0.81 }), estateLinenMaterial || (estateLinenMaterial = estateGearMaterial.clone(), estateLinenMaterial.side = 2), root.traverse((m) => {
    m.isMesh && m.userData.mat === "EstateRunningGear" && (m.material = m.userData.merchantFitting ? estateLinenMaterial : estateGearMaterial);
  });
}
function estateCartRig(root) {
  let rig = estateCartRigs.get(root);
  return rig || (rig = { wheels: [], front: null, ready: !1, x: 0, z: 0, yaw: 0 }, root.traverse((m) => {
    m.userData.steeringAxle && (rig.front = m), m.userData.rollRadius && rig.wheels.push({ node: m, x: 0, z: 0, fx: 0, fz: 1 });
  }), estateCartRigs.set(root, rig), rig);
}
function estateCartYaw(root, target, dt) {
  let rig = estateCartRig(root), delta = target - root.rotation.y;
  root.rotation.y = rig.ready && dt > 0 ? root.rotation.y + Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 9) : target;
}
function estateRollCart(root, dt) {
  let rig = estateCartRig(root);
  if (!rig.wheels.length) return;
  let { x, z } = root.position, yaw = root.rotation.y, dx2 = x - rig.x, dz = z - rig.z, s = Math.hypot(dx2, dz), dy = yaw - rig.yaw, continuous = rig.ready && dt > 0 && s < Math.max(0.9, dt * 26) && Math.abs(Math.atan2(Math.sin(dy), Math.cos(dy))) < 1;
  if (rig.front && s > 1e-4 && continuous) {
    let travel = dx2 * Math.sin(yaw) + dz * Math.cos(yaw), turn = Math.atan2(Math.sin(dy), Math.cos(dy)), steer = Math.max(-0.32, Math.min(0.32, Math.atan(turn / Math.max(0.01, s) * 0.66) * Math.sign(travel)));
    rig.front.rotation.y += (steer - rig.front.rotation.y) * Math.min(1, dt * 12);
  } else rig.front && !continuous && (rig.front.rotation.y = 0);
  root.updateWorldMatrix(!0, !0);
  for (let w of rig.wheels) {
    let m = w.node.matrixWorld.elements, p = w.node.parent.matrixWorld.elements, len = Math.hypot(p[8], p[10]) || 1, fx2 = p[8] / len, fz = p[10] / len;
    if (continuous) {
      let length = Math.hypot(w.fx + fx2, w.fz + fz) || 1, travel = ((m[12] - w.x) * (w.fx + fx2) + (m[14] - w.z) * (w.fz + fz)) / length, radius = w.node.userData.rollRadius * Math.hypot(p[4], p[5], p[6]);
      radius > 0 && (w.node.rotation.x = (w.node.rotation.x + travel / radius) % (2 * Math.PI));
    }
    w.x = m[12], w.z = m[14], w.fx = fx2, w.fz = fz;
  }
  rig.ready = !0, rig.x = x, rig.z = z, rig.yaw = yaw;
}
function estateOpenCart(root) {
  let remove = [];
  root.traverse((m) => {
    m.userData.merchantFitting && remove.push(m);
  });
  for (let m of remove) m.removeFromParent();
  return root;
}
function estateTowCart(cart, x, z, heading, reach, dt) {
  let rig = estateCartRig(cart);
  if (rig.rearZ === void 0) {
    let axle = rig.wheels[0]?.node.parent, v = new T();
    rig.rearZ = axle ? cart.worldToLocal(axle.getWorldPosition(v)).z : 0;
  }
  let nx2 = Math.sin(heading), nz = Math.cos(heading), step = Math.hypot(x - rig.towX, z - rig.towZ);
  if (!(rig.ready && step === 0 && dt > 0)) {
    if (rig.ready && dt > 0 && step < Math.max(0.95, dt * 24)) {
      let dx2 = x - (cart.position.x + Math.sin(cart.rotation.y) * rig.rearZ), dz = z - (cart.position.z + Math.cos(cart.rotation.y) * rig.rearZ), length = Math.hypot(dx2, dz);
      length > 0.02 && (nx2 = dx2 / length, nz = dz / length);
    }
    cart.rotation.y = Math.atan2(nx2, nz), cart.position.set(x - nx2 * reach, cart.position.y, z - nz * reach), rig.towX = x, rig.towZ = z, estateRollCart(cart, dt);
  }
}
function estateSupplyLoad(view, cargo) {
  let stamp = cargo.boards + "," + cargo.oak + "," + cargo.ingots;
  if (view.freightStamp === stamp) return;
  if (view.freightStamp = stamp, !view.cargoPieces) {
    let shapes = [[0.157, 0.077, 0.94, "#c49560", 12], [0.157, 0.077, 0.94, "#976a42", 12], [0.16, 0.11, 0.26, "#858881", 3]];
    view.cargoPieces = shapes.map(([w, h, l, color, cap]) => {
      let source = se(w, h, l, color, 0.012), batch = new ze(source.geometry, source.material, cap);
      return batch.count = 0, batch.castShadow = batch.receiveShadow = !0, batch.boundingSphere = new Ri(new T(0, 0.5, -0.36), 1.1), view.cart.add(batch), batch;
    }), view.freightMatrix = new vt();
  }
  let [plain, oak, metal] = view.cargoPieces, matrix = view.freightMatrix, wood = cargo.boards + cargo.oak;
  plain.count = oak.count = metal.count = 0;
  for (let i = 0; i < wood; i++) {
    let batch = i < cargo.oak ? oak : plain;
    matrix.makeTranslation((i % 4 - 1.5) * 0.166, 0.43 + Math.floor(i / 4) * 0.077, -0.372), batch.setMatrixAt(batch.count++, matrix);
  }
  for (let i = 0; i < cargo.ingots; i++) {
    let column = (i + 1) % 4, layers = Math.max(0, Math.ceil((wood - column) / 4));
    matrix.makeTranslation((column - 1.5) * 0.166, 0.446 + layers * 0.077, -0.28), metal.setMatrixAt(metal.count++, matrix);
  }
  for (let batch of view.cargoPieces)
    batch.visible = batch.count > 0, batch.instanceMatrix.needsUpdate = !0;
}
var estateLessons = {
  cedarHandoff96: { icon: "train", title: ["Кедровый экспресс", "Cedar express"], body: ["Откройте грузовой склад, постройте депо и соберите выручку за первый рейс.", "Open the freight warehouse, build the depot and collect the first train fare."] },
  mapleHandoff95: { icon: "plank", title: ["Кленовый берег", "Maple Bank"], body: ["Доставьте первое кресло, спустите баркас и привезите клён.", "Deliver the first chair, launch the barge and bring maple back."] },
  villageHandoff94: { icon: "hammer", title: ["Новоселье у реки", "A home by the river"], body: ["Обставьте дом бригады и откройте кордон.", "Furnish the bunkhouse and open the outpost."] },
  riverHandoff93: { icon: "hammer", title: ["Речная столярка", "River joinery"], body: ["Постройте дорогу к реке, соберите столярку и доставьте первый стол.", "Build the river road, complete the joinery and deliver the first table."] },
  northRoute92: { icon: "hammer", title: ["За северными воротами", "Beyond the north gate"], body: ["Подготовьте лагерь и откройте путь в дубраву.", "Develop the camp and open the path to the oak grove."] },
  crewOrder206: { icon: "plank", title: ["Первый заказ артели", "The crew’s first order"], body: ["Возьмите заказ на две сосновые доски и сдайте их у кассы.", "Take an order for two pine boards and deliver them at the till."] },
  firstCrew91: { icon: "hammer", title: ["Дом лесоруба", "Woodcutter’s hut"], body: ["Используйте доски, чтобы построить дом.", "Use your planks to build the hut."] },
  firstPlank90: { icon: "plank", title: ["Первая доска готова", "First plank ready"], body: ["Заберите её с настила у пилорамы.", "Pick it up from the sawmill platform."] },
  millRoute80: { icon: "plank", title: ["Путь к первой доске", "Path to the first plank"], body: ["Стройте лесопилку и подайте брёвна.", "Build the sawmill and bring logs to its inlet."] },
  benchRoute79: { icon: "hammer", title: ["Первый верстак", "First workbench"], body: ["Без найма тоже можно: продайте брёвна и оплатите стройку.", "Hiring is optional: sell logs and pay for the workbench."] },
  orderRoute63: { icon: "plank", title: ["Заказ лагеря", "Camp order"], body: ["Доставьте подписанный заказ к кассе.", "Bring the signed order to the till."] },
  joineryRoute63: { icon: "hammer", title: ["К речной столярке", "To the river joinery"], body: ["Следуйте маршруту в дневнике, чтобы построить столярку и отвезти первый стол в столовую.", "Follow the journal route to build the joinery and deliver its first table to the mess hall."] },
  earlyRoute62: { icon: "hammer", title: ["Маршрут дневника", "Journal route"], body: ["Выберите путь в дневнике. Подсказка ведёт к следующему шагу, пока вы строите пилораму.", "Choose a route in the journal. Its next step stays on the field as you build the sawmill."] },
  upgradeStarter228: { icon: "axe", title: ["Первое улучшение", "First upgrade"], body: ["Топор рубит быстрее.", "A better axe chops faster."] },
  move: { icon: "hand", title: ["Первые шаги", "First steps"], body: ["Коснитесь сосны, чтобы подойти к ней. Можно вести пальцем или идти стрелками.", "Tap a pine to walk to it. You can also drag or use the arrow keys."] },
  timber: { icon: "axe", title: ["Дрова для лагеря", "Timber for camp"], body: ["Остановитесь рядом с сосной. Лесник сам срубит дерево и подберёт брёвна.", "Stand beside a pine. Your forester chops it and picks up the logs."] },
  stock: { icon: "log", title: ["Склад древесины", "Timber store"], body: ["Подойдите к площадке с брёвнами. Дрова перейдут из рюкзака на склад.", "Stand on the log platform. Timber moves from your pack into the store."] },
  firstLoad54: { icon: "log", title: ["Первая поставка", "First delivery"], body: ["Лесоруб доставил 6 брёвен на настил. Смену можно повторить.", "The woodcutter delivered 6 logs to the pile. You can book another shift."] },
  visitFirstHand41: { icon: "axe", title: ["Лесоруб вышел на смену", "The woodcutter is on shift"], body: ["Посмотрите, как лесоруб рубит дерево и несёт брёвна на настил.", "Watch the woodcutter fell a tree and carry the logs to the pile."] },
  firstShift41: { icon: "axe", title: ["Первый помощник", "Your first hand"], body: ["Лесоруб готов срубить сосны и принести шесть брёвен на склад.", "A local can fell pine and bring six logs to the pile."] },
  till: { icon: "coin", title: ["Первая выручка", "Your first sale"], body: ["Покупатель возьмёт дрова со склада. Подойдите к кассе за монетами.", "A customer takes timber from the store. Stand at the till to serve them and collect your coins."] },
  build: { icon: "hammer", title: ["Первая стройка", "Your first building"], body: ["Встаньте в светящийся круг. Над площадкой видно, сколько ещё нужно внести. Оплаченное здание достроится, даже если отойти.", "Stand in the glowing circle. The price above it counts down as you contribute. Once paid, construction can finish while you are away."] },
  mill: { icon: "plank", title: ["От бревна до доски", "From log to plank"], body: ["В пилораме нажмите «В распил». Носильщик заберёт связку, у станка появятся доски.", "Choose “Send to mill” at the sawmill. A porter brings the bundle and planks stack up by the saw."] },
  millControl: { icon: "plank", title: ["Управление пилорамой", "Sawmill controls"], body: ["Откройте пилораму. Здесь видно, какую породу сейчас пилят, где взять нужные брёвна и какие цеха ждут доски.", "Open the sawmill to see the current cut, where to find the right logs, and which workshops are waiting for planks."] },
  millSupply: { icon: "log", title: ["Почему пила ждёт", "Why the saw is waiting"], body: ["Откройте пилораму и проверьте подачу. По нужным породам видно, какие брёвна уже на складе и что рабочие несут к станку.", "Open the sawmill to check its inlet. The required species list shows which logs are in storage and which are on the way."] },
  plan: { icon: "wool", title: ["Своя отара", "Your first flock"], body: ["У входа на луг нажмите «Разметить загон» и растяните участок. Размер определяет цену и поголовье.", "At a meadow gate choose Mark a pen and drag out a plot. Its area sets the cost and the size of the herd."] },
  fund: { icon: "hammer", title: ["От разметки до ограды", "From plan to pasture"], body: ["Постойте в круге у входа на размеченный луг. Доски и монеты пойдут на ограду, а после стройки в загон заселятся животные.", "Stand in the circle at the entrance of the meadow you marked. Planks and coins pay for the fence. The herd arrives when building finishes."] },
  herd: { icon: "wool", title: ["Сбор на пастбище", "Tending the herd"], body: ["Войдите через калитку и задержитесь рядом с животным. Рабочие тоже собирают сырьё и относят его в цех или на склад.", "Walk through the gate and stand beside an animal. Workers can gather here and carry the goods to a workshop or store."] },
  extend: { icon: "up", title: ["Больше места для стада", "Room for a larger herd"], body: ["В разметке коснитесь своего загона и выберите «Расширить». Стадо останется, а заплатить нужно только за добавленную площадь и ограду.", "In the planner, tap your pen and choose Expand pen. The herd stays and you pay only for the extra land and fencing."] },
  road: { icon: "hammer", title: ["Дорога к речной пилораме", "Road to the river mill"], body: ["Стройте с ближней стороны, у западного края Дубравы. Готовая дорога откроет пеший проход во двор пилорамы.", "Build from the near side at the west edge of the oak grove. The finished road opens a walking route to the mill yard."] },
  guests: { icon: "coin", title: ["Первые гости", "First visitors"], body: ["Откройте карту угодий и назначьте проводника. Выручка ждёт у навеса. Когда откроется гостевой дом, его можно расширять у входа.", "Open the trail on the map and assign a guide. Collect ticket money at the hide. Once the guest hall opens, fund further expansions at its entrance."] },
  yard: { icon: "plank", title: ["Новый двор пилорамы", "A new timber yard"], body: ["Постойте на стройплощадке у реки, чтобы вложить балки, скобы и монеты. После постройки носильщик начнёт собирать доски на первую отгрузку.", "Stand on the riverside site to contribute beams, brackets and coins. Once built, a porter gathers planks for the first shipment."] },
  assembly: { icon: "plank", title: ["Партия наготове", "A lot ready to go"], body: ["Когда все секции заняты, бригада собирает следующую партию под навесом. Сушка начнётся, как только освободится место.", "When every position is busy, the crew stages the next lot in the shelter. Drying begins as soon as a position opens."] },
  takings: { icon: "coin", title: ["Отгрузка готова", "Shipment complete"], body: ["Постойте у круглых весов на настиле и заберите выручку. Следующую партию рабочие уже могут собирать.", "Stand beside the round scales on the deck to collect your coins. Workers can already gather the next shipment."] },
  freight: { icon: "plank", title: ["Снабжение дальних цехов", "Supplying distant workshops"], body: ["Доски и слитки возит подвода. К мебельной фабрике носильщики доставляют дуб и кожу, а поезд — кедр. Запасы и груз в пути видны на карте.", "The wagon carries planks and ingots. Porters bring oak and leather to the furniture works, and the train brings cedar. The map shows stored goods and incoming loads."] }
};
function estateReadLessons(raw) {
  let seen = {};
  for (let id2 of Object.keys(estateLessons)) raw?.seen?.[id2] === !0 && (seen[id2] = !0);
  raw?.seen?.skipFill228 === !0 && (seen.skipFill228 = !0);
  let state = { off: raw?.off === !0, seen };
  return raw?.toJoinery63 === !0 && !state.off && !seen.joineryRoute63 && (state.toJoinery63 = !0), raw?.toMill62 === !0 && !state.off && !seen.earlyRoute62 && (state.toMill62 = !0), state;
}
function estateLessonPage(ru2) {
  let k = ru2 ? 0 : 1, rows = Object.values(estateLessons).map((l) => "<div><b>" + l.title[k] + "</b><p>" + l.body[k] + "</p></div>").join(""), controls = ru2 ? "<div><b>Передвижение</b><p>Коснитесь дерева или свободного места на земле. Герой сам найдёт дорогу. Для ручного управления ведите пальцем по экрану или используйте WASD и стрелки.</p></div>" : "<div><b>Getting around</b><p>Tap a tree or a clear patch of ground to walk there. Drag to steer, or use WASD and the arrow keys.</p></div>";
  return '<details class="camp-storage camp-help"><summary>' + (ru2 ? "Как играть" : "How to play") + '</summary><div class="camp-help-inner"><button type="button" data-lesson-toggle aria-pressed="true"></button>' + controls + rows + "</div></details>";
}
function campWorkshop212(r) {
  let w = estateWords, stages = RiverLogic.stages, phase = stages[r.stage], s = r.reserve, bLeft = phase ? Math.max(0, phase[2] - r.paidBeams - s.beams) : 0, iLeft = phase ? Math.max(0, phase[3] - r.paidBrackets - s.brackets) : +(!r.ready && !r.carry && s.brackets === 0), haul = r.cargo.ingots, smelt = s.ingots, bLine = phase ? w("Балки: ", "Beams: ") + r.paidBeams + "/" + phase[2] + w(" в деле, ", " fitted, ") + s.beams + w(" готово", " ready") : "", iLine = phase?.[3] ? w("Скобы: ", "Brackets: ") + r.paidBrackets + "/" + phase[3] + w(" в деле, ", " fitted, ") + s.brackets + w(" готово", " ready") : "", iron = haul ? w("Слитки едут: ", "Ingots en route: ") + haul : smelt ? w("Слитки у кузницы: ", "Ingots at the forge: ") + smelt : "", timber = bLeft && !iron ? r.cargo.boards ? w("Доски едут: ", "Boards en route: ") + r.cargo.boards : s.larch || s.boards >= 2 ? w("Сырьё на распиле", "Timber queued at the saw") : "" : "", table = phase ? "" : r.carry ? w("Стол погружен", "Table loaded") : r.ready ? w("Стол готов к погрузке", "Table ready to collect") : w("Для стола: сухой дуб ", "For the table: dry oak ") + Math.min(2, s.dryOak) + "/2 · " + w("скобы ", "brackets ") + Math.min(1, s.brackets) + "/1", labels = [w("Зал", "Hall"), w("Этаж", "Loft"), w("Навес", "Shed"), w("Цех", "Shop"), w("Стол", "Table")];
  return {
    open: !0,
    workshop: !0,
    step: r.stage - 1,
    labels,
    field: [iLeft && iron || iLine || iron || bLine || table, timber].filter(Boolean).join(" · "),
    receipt: [bLine, iLine, iron, timber, table].filter(Boolean).join(" · ")
  };
}
function campRiverFirst211(g, plan) {
  let r = RiverLogic.siteState(g);
  if (!r || r.delivered) return null;
  if (r.stage > 0) return campWorkshop212(r);
  let w = estateWords, stage = RiverLogic.stages[0], info = RiverLogic.info(g), cargo = r.cargo.boards, ready = r.reserve.beams, paid = r.paidBeams, total = stage[2], atRiver = r.reserve.boards + r.reserve.larch, receiving = !!(atRiver || ready || paid);
  return {
    step: r.roadBuilt ? ready || paid ? 2 : 1 : 0,
    cargo,
    atRiver,
    ready,
    paid,
    total,
    receiving,
    open: r.roadBuilt,
    label: cargo ? w("В пути: ", "En route: ") + cargo + w(" досок", " boards") : atRiver ? [r.reserve.boards ? w("Доски: ", "Boards: ") + r.reserve.boards : "", r.reserve.larch ? w("Лиственница: ", "Larch logs: ") + r.reserve.larch : ""].filter(Boolean).join(" · ") : info.cartReturning ? w("Подвода возвращается в лагерь", "Wagon returning to camp") : w("Подвода ещё не загружена", "No wagon load yet"),
    recipe: w("2 доски или 1 бревно лиственницы на балку", "2 boards or 1 larch log per beam")
  };
}
function campRiverTrail211(el2, g, plan) {
  let d = campRiverFirst211(g, plan);
  if (!d) return;
  let w = estateWords, labels = d.labels || [w("Дорога", "Road"), w("Подвоз", "Supply"), w("Эстакада", "Deck")];
  el2.classList.toggle("river-workshop212", !!d.workshop);
  let sig = qa() + ":" + !!d.workshop + ":" + d.step + ":" + d.open + ":" + d.receiving;
  el2.riverSig211 !== sig && (el2.riverSig211 = sig, el2.setAttribute("aria-label", d.workshop ? w("От пильного зала до первого стола", "From saw hall to first table") : w("Первая поставка на речную пилораму", "First shipment to the river sawmill")), el2.replaceChildren(...labels.map((name, i) => {
    let li2 = document.createElement("li");
    return li2.textContent = name, i === d.step ? li2.setAttribute("aria-current", "step") : (d.workshop ? i < d.step : i === 0 && d.open || i === 1 && d.receiving) && (li2.className = "is-done"), li2;
  })));
}
function campJoineryJourney63(g) {
  if (!g.isBuilt("sawmill") || !campJournalValue(g, "plank")) return null;
  let w = estateWords, k = qa() === "ru" ? 0 : 1, index = g.campJournal.stamped, chapter = campJournalChapters[index];
  if (chapter && index < 5 && chapter.tasks.every((id2) => campJournalValue(g, id2) >= (campJournalActions[id2].total || 1)))
    return {
      action: "reward",
      chapter: index,
      title: chapter.name[k],
      copy: w("Глава завершена. Награда пополнит кошелёк.", "Chapter complete. Claim its reward for the next building."),
      label: w("Забрать +", "Claim +") + chapter.reward
    };
  if (campJournalValue(g, "table")) return null;
  let key = ["hut", "lodge", "spin", "oak", "road", "joinery", "table"].find((id2) => campJournalValue(g, id2) < (campJournalActions[id2].total || 1)), plan = key && campJourney(g, key);
  if (!plan) return null;
  let cost = plan.resources?.find((row) => row.short > 0), first = index === 4 && ["road", "joinery", "table"].includes(key) ? campRiverFirst211(g, plan) : null, copy = first?.workshop ? [first.field, plan.reason].filter(Boolean).join(". ") : first?.open ? (first.cargo ? w("Доски в пути: ", "Boards en route: ") + first.cargo + ". " : "") + w("Внесено балок: ", "Beams fitted: ") + first.paid + "/" + first.total + ". " + plan.reason : cost && plan.label && !plan.riverAction ? estateItem(cost.kind) + " · " + Math.min(cost.total, cost.paid + cost.have) + " / " + cost.total + " · " + plan.reason : plan.reason;
  return { action: plan.riverAction === "iron" ? "iron" : "route", key, plan, title: plan.title || campJournalActions[key].label[k], copy, label: plan.label };
}
function campMillFallback80(g) {
  if (g.estateLessons.off || !g.isBuilt("workbench") || campJournalValue(g, "plank")) return null;
  let w = estateWords;
  if (g.campJournal.stamped === 0) {
    let first = campJournalChapters[0];
    return first.tasks.every((key) => campJournalValue(g, key) >= (campJournalActions[key].total || 1)) ? {
      action: "reward",
      chapter: 0,
      title: first.name[qa() === "ru" ? 0 : 1],
      copy: w("Первая глава завершена. Награду можно вложить в берёзовую тропу.", "First chapter complete. Put the reward towards the birch trail."),
      label: w("Забрать +", "Claim +") + first.reward
    } : null;
  }
  return campEarlyJourney62(g);
}
function campEarlyJourney62(g) {
  let index = g.campJournal.stamped;
  if (!g.isBuilt("workbench") || ![1, 2].includes(index) || campJournalValue(g, "plank")) return null;
  let chapter = campJournalChapters[index], w = estateWords, k = qa() === "ru" ? 0 : 1, key = chapter.tasks.find((id2) => campJournalValue(g, id2) < (campJournalActions[id2].total || 1));
  if (!key) return index === 1 ? {
    action: "reward",
    chapter: index,
    title: chapter.name[k],
    copy: w("Берёзовая тропа открыта. Глава завершена.", "The birch trail is open. Chapter complete."),
    label: w("Забрать +", "Claim +") + chapter.reward
  } : null;
  if (!["market", "birch", "saw", "plank"].includes(key)) return null;
  let plan = campJourney(g, key);
  if (!plan) return null;
  let copy = plan.reason;
  return plan.label && key === "market" && (copy = w("Продано товаров ", "Goods sold ") + campJournalValue(g, key) + " / " + campJournalActions[key].total + "."), plan.label && plan.resources?.length && (copy = plan.resources.map((r) => estateItem(r.kind) + " " + Math.min(r.total, r.paid + r.have) + " / " + r.total).join(" · ") + " · " + plan.label), { action: "route", key, plan, title: campJournalActions[key].label[k], copy, label: plan.label };
}
function campBenchFallback79(g) {
  let bench = g.builds.get("workbench"), def = g.buildDef("workbench");
  if (g.stats.firstSale < 0 || !bench || !def || !["locked", "holo"].includes(bench.state)) return null;
  let w = estateWords, threshold = def.unlock?.startsWith("sold:") ? Number(def.unlock.slice(5)) : 0, plan, progress;
  if (bench.state === "locked" && Number.isFinite(threshold) && threshold > g.stats.sold)
    plan = campJourney(g, "market"), progress = w("Продано ", "Sold ") + Math.min(g.stats.sold, threshold) + "/" + threshold;
  else if (bench.state === "holo") {
    let left = g.remaining("workbench").coins;
    plan = campJourney(g, "bench");
    let ready = plan?.build === "workbench", funded = Math.min(def.coins, Math.max(0, def.coins - left) + Math.floor(Math.max(0, g.coins)));
    progress = ready ? w("Ресурсы готовы к стройке.", "Ready to build.") : w("На стройку: ", "Building funds: ") + funded + "/" + def.coins + w(" мон.", " coins");
  }
  if (!plan) return null;
  let label = plan.build === "workbench" ? w("К верстаку", "To the workbench") : plan.label, step = plan.build === "workbench" ? w("Встаньте в круг стройки.", "Stand in the building circle.") : plan.trees?.length ? w("Пополните запас брёвен.", "Gather more logs.") : plan.label === w("К кассе", "Walk to till") ? w("Встретьте покупателя у кассы.", "Meet the customer at the till.") : plan.label === w("На склад", "Walk to log pile") ? w("Сложите брёвна на склад.", "Stock the log pile.") : plan.reason;
  return {
    action: "route",
    key: "bench",
    plan,
    label,
    title: w("Первый верстак", "First workbench"),
    copy: progress + (step ? (progress?.endsWith(".") ? " " : ". ") + step : "")
  };
}
function campFirstBench62(g) {
  let shift = g.firstShift41, bench = g.builds.get("workbench");
  if (!shift || shift.delivered < campShiftUnit41 || !bench || !["locked", "holo"].includes(bench.state)) return null;
  let plan = campJourney(g, "bench");
  if (!plan) return null;
  let w = estateWords, price = g.remaining("workbench").coins, first = campJournalChapters[0], reward = bench.state === "holo" && g.coins < price && g.campJournal.stamped === 0 && first.tasks.every((key) => campJournalValue(g, key) === (campJournalActions[key].total || 1)) ? first.reward : 0;
  if (reward) return {
    action: "reward",
    copy: w("Награда дневника пополнит кошелёк.", "Your journal reward adds to your purse."),
    label: w("Забрать +", "Claim +") + reward
  };
  let blueprint = g.buildDef("workbench"), salesGoal = Number(blueprint.unlock.split(":")[1]), ready = plan.build === "workbench", progress = bench.state === "locked" ? w("Продано ", "Sold ") + Math.min(g.stats.sold, salesGoal) + " / " + salesGoal + w(" для открытия стройки.", " to unlock the site.") : bench.paidCoins ? w("Внесено ", "Paid into site ") + bench.paidCoins + " / " + blueprint.coins + w(" монет.", " coins.") : w("На стройку ", "Building funds ") + Math.min(g.coins, price) + " / " + blueprint.coins + w(" монет.", " coins."), label = ready ? w("К верстаку", "To the workbench") : plan.label, copy = plan.spot ? w("Шесть брёвен доставлены. ", "Six logs delivered. ") + progress : plan.reason;
  return { action: ready ? "build" : "supply", plan, copy, label };
}
function campHutStep230(g) {
  let w = estateWords, chapter = campJournalChapters[2];
  if (g.campJournal.stamped !== 2 || !campJournalValue(g, "plank")) return null;
  if (chapter.tasks.every((k) => campJournalValue(g, k) === (campJournalActions[k].total || 1)))
    return {
      action: "reward",
      key: "stamp",
      chapter: 2,
      title: w("Лесоруб поселился", "Your woodcutter has moved in"),
      copy: w("Теперь он рубит сам.", "Now they chop for you."),
      label: w("Забрать +", "Claim +") + chapter.reward
    };
  let house = g.builds.get("hut");
  if (!house || house.state === "done") return null;
  if (house.state === "building") return {
    action: "wait",
    key: "building",
    title: w("Дом строится", "Building the hut"),
    copy: w("Здесь будет жить лесоруб.", "Your woodcutter will live here.")
  };
  let plan = campJourney(g, "hut");
  if (!plan) return null;
  let coin = plan.resources?.find((r) => r.kind === "coins"), wood = plan.resources?.find((r) => r.kind === "plank_pine"), title = w("Дом лесоруба", "Woodcutter’s hut"), count = (r) => r ? Math.min(r.total, r.paid + r.have) + "/" + r.total : "", boards = w("Сосновые доски: ", "Pine planks: ") + count(wood), coins = w("Монеты: ", "Coins: ") + count(coin), route = (key, copy, label = plan.label, p = plan, name = title) => ({ action: "route", key, title: name, copy, label, plan: p }), wait = (key, copy, name = title) => ({ action: "wait", key, title: name, copy }), input = g.pads.get("saw_in"), output = g.pads.get("saw_out"), at = plan.spot?.id;
  if (plan.build === "hut") return route(
    "site",
    w("Встань в светящийся круг.", "Stand in the glowing ring."),
    w("К дому", "To the hut"),
    plan,
    w("Построй дом лесоруба", "Build the woodcutter’s hut")
  );
  if (wood?.short && !coin?.short && input?.stock.includes("log_pine") && g.sawWorking())
    return wait("saw", boards, w("Пила работает", "The saw is running"));
  if (wood?.short && !coin?.short && output?.built && output.stock.length >= output.cap && !g.sawWorking()) {
    if (!g.bagFull()) return route(
      "out",
      w("Забери лишние доски с настила.", "Pick up excess planks."),
      w("К настилу", "To the platform"),
      { spot: output.spot },
      w("Освободи выход пилы", "Clear the saw outlet")
    );
    let unload = campHutUnload230(g, input);
    return unload ? route("unload", w("Освободи место в ранце.", "Make room in your pack."), unload.label, unload) : wait("full", w("Освободи место в ранце.", "Make room in your pack."));
  }
  if (plan.trees?.length) {
    let tree = plan.spot;
    return route(
      tree.kind === "birch" ? "birch" : "pine",
      coin?.short ? coins : boards,
      plan.label,
      plan,
      coin?.short ? w("Наруби брёвен на продажу", "Chop logs to sell") : w("Сруби сосну для досок", "Chop pine for planks")
    );
  }
  if (at === "saw_in") return route("feed", boards, w("К входу пилы", "To the saw inlet"), plan, w("Подай сосну к пиле", "Feed pine to the saw"));
  if (at === "saw_out") return route("out", w("Забери доски с настила.", "Pick up the planks."), w("К настилу", "To the platform"), plan);
  if (plan.label === w("К кассе", "Walk to till")) return route("till", coins, w("К кассе", "To the till"), plan, w("Забери выручку", "Collect the takings"));
  if (plan.spot) return route(
    "stock",
    coin?.short ? coins : boards,
    plan.label,
    plan,
    g.bagFull() ? w("Разгрузи ранец", "Unload your pack") : w("Отнеси товар на продажу", "Bring goods to sell")
  );
  if (g.bagFull()) {
    let unload = campHutUnload230(g, input);
    return unload ? route("unload", w("Освободи место в ранце.", "Make room in your pack."), unload.label, unload) : wait("full", w("Освободи место в ранце.", "Make room in your pack."));
  }
  return wood?.short && !coin?.short ? wait("grow", boards, w("Сосны отрастают", "Pines are regrowing")) : wait("supply", coins || boards);
}
function campHutUnload230(g, input) {
  let native = campOpeningUnload229(g, input);
  return native || (g.bag.some((id2) => campSortOffer52(g, id2)) ? { spot: campSortSpot52, label: estateWords("К разгрузке", "To receiving") } : null);
}
function campHutTarget230(route) {
  let plan = route?.plan, spot = plan?.spot;
  if (route?.action !== "route" || !spot) return null;
  let kind = plan.build ? "holo" : plan.trees?.length ? "tree" : spot.id ? "pad" : route.key === "till" ? "cashier" : "path";
  return { x: spot.x, z: spot.z, kind, id: plan.build || spot.id };
}
var campNorthSteps210 = [
  ["lodge", "Дом", "Lodge"],
  ["warehouse2", "Склад", "Store"],
  ["spinning", "Пряжа", "Yarn"],
  ["sawmill2", "Пила II", "Mill II"],
  ["gate_oak", "Ворота", "Gate"]
];
function campNorthStep210(g, plan) {
  return plan?.site || campNorthSteps210.find(([id2]) => !g.isBuilt(id2))?.[0] || "";
}
function campNorthTrail210(el2, g, plan) {
  let w = estateWords, id2 = campNorthStep210(g, plan), signature = qa() + ":" + id2 + ":" + campNorthSteps210.map(([key]) => g.isBuilt(key) ? 1 : 0).join("");
  if (el2.northSig210 === signature) return;
  el2.northSig210 = signature, el2.setAttribute("aria-label", w("Стройки на пути в дубраву", "Construction on the oak grove route"));
  let rows = campNorthSteps210.map(([key, ru2, en2]) => {
    let li2 = document.createElement("li");
    return li2.className = g.isBuilt(key) ? "is-done" : "", li2.textContent = w(ru2, en2), li2.title = campJourneyTitle(key), key === id2 && li2.setAttribute("aria-current", "step"), li2;
  });
  el2.replaceChildren(...rows);
}
function campNorthQuote210(g, plan, site) {
  let w = estateWords, r = plan.resources || [], units = { coins: w("монет", "coins"), plank: w("досок", "planks"), plank_pine: w("сосновых досок", "pine planks") }, u = (k, n) => {
    if (qa() === "ru" && n % 10 === 1 && n % 100 !== 11) {
      if (k === "coins") return "монеты";
      if (k === "plank") return "доски";
      if (k === "plank_pine") return "сосновой доски";
    }
    return units[k] || estateItem(k);
  }, build = g.builds.get(site);
  if (build?.state === "building") {
    let left = Math.max(1, Math.ceil(g.buildDef(site).buildSec - build.timer));
    return w("Стройка идёт. Осталось ", "Under construction. Time left ") + left + w(" с.", " s.");
  }
  if (build?.state === "locked") return plan.reason;
  let missing = r.filter((a) => a.short > 0);
  return missing.length ? w("Не хватает: ", "Still needed: ") + missing.map((a) => a.short + " " + u(a.kind, a.short)).join(w(" и ", " and ")) + "." : r.length && plan.spot ? w("Смета собрана. Внесите её на площадке.", "Supplies are ready. Deliver them at the site.") : plan.reason;
}
function campLodgeStep231(g, route) {
  let w = estateWords, p = route.plan, withStep = (action, title, copy, label = route.label) => ({ ...route, action, title, copy, label, compact231: !0 });
  if (g.builds.get("lodge")?.state === "building") return withStep(
    "wait",
    w("Охотничий дом строится", "Building the hunting lodge"),
    w("Здесь можно будет коптить мясо.", "Smoke meat here when it is ready."),
    ""
  );
  let rows = p.resources || [], coin = rows.find((r) => r.kind === "coins"), wood = rows.find((r) => r.kind === "plank"), count = (r) => r ? Math.min(r.total, r.paid + r.have) + "/" + r.total : "", coins = w("Монеты: ", "Coins: ") + count(coin), boards = w("Доски: ", "Planks: ") + count(wood);
  return p.build === "lodge" ? withStep(
    "route",
    coin?.short || wood?.short ? w("Внеси часть материалов", "Deliver some supplies") : w("Построй охотничий дом", "Build the hunting lodge"),
    coin?.short || wood?.short ? w("Встань в круг стройки.", "Stand in the building circle.") : w("Встань в круг. Дом откроет коптильню.", "Stand in the ring to unlock the smokehouse."),
    w("К стройке", "To the site")
  ) : p.label === w("К кассе", "Walk to till") ? withStep("route", w("Забери выручку", "Collect the takings"), coins, w("К кассе", "To the till")) : p.trees?.length ? withStep(
    "route",
    coin?.short ? w("Наруби брёвен на продажу", "Chop logs to sell") : w("Наруби брёвен для досок", "Chop logs for planks"),
    coin?.short ? coins : boards
  ) : p.spot?.id === "saw_in" ? withStep("route", w("Подай брёвна к пиле", "Feed logs to the saw"), boards, w("К входу пилы", "To the saw inlet")) : p.spot?.id === "saw_out" ? withStep("route", w("Забери готовые доски", "Collect finished planks"), boards, w("К настилу", "To the platform")) : p.spot ? withStep("route", g.bagFull() ? w("Разгрузи ранец", "Unload your pack") : w("Отнеси товар на продажу", "Bring goods to sell"), coin?.short ? coins : boards) : wood?.short && g.sawWorking() ? withStep("wait", w("Пила работает", "The saw is running"), boards, "") : g.bagFull() ? withStep("wait", w("В ранце нет места", "Your pack is full"), w("Разгрузи вещи на подходящей площадке.", "Unload at the appropriate platform."), "") : withStep("wait", route.title, p.reason, "");
}
function campNorthRoute92(g) {
  if (g.campJournal.stamped !== 3) return null;
  let w = estateWords, chapter = campJournalChapters[3], key = chapter.tasks.find((k) => campJournalValue(g, k) < (campJournalActions[k].total || 1));
  if (!key) return {
    action: "reward",
    chapter: 3,
    title: w(...chapter.name),
    copy: w("Путь в дубраву открыт.", "The path to the oak grove is open."),
    label: w("Забрать +", "Claim +") + chapter.reward
  };
  let plan = campJourney(g, key);
  if (!plan) return null;
  let site = plan.site || campJourneySite(g, campJournalActions[key].build), northPlan = { ...plan, site }, route = {
    action: "route",
    key,
    title: campJourneyTitle(site),
    plan: northPlan,
    copy: campNorthQuote210(g, northPlan, site),
    label: plan.spot ? plan.label : null
  };
  return key === "lodge" && site === "lodge" ? campLodgeStep231(g, route) : route;
}
function campHomeReceipt213(g) {
  let d = SettlementLogic.siteState(g), r = RiverLogic.siteState(g);
  if (!d || !r?.delivered) return null;
  let w = estateWords, c = SettlementLogic.cost, boards = campHomeBirch(g), transit = campVillageReserved(d, "plank_birch"), home = d.homeBirch >= c.birch && d.homeTables === 1, done = home && d.beamPaid >= c.beams && d.bracketPaid >= c.brackets, table = d.homeTables ? w("Стол на месте", "Table fitted") : r.carry ? w("Стол погружен", "Table loaded") : r.ready ? w("Стол готов", "Table ready") : w("Стол ещё не готов", "Table not ready"), bench = w("Скамьи: ", "Benches: ") + Math.floor(d.homeBirch / 2) + "/" + c.birch / 2, lumber = w("Берёза: ", "Birch: ") + d.homeBirch + "/" + c.birch + w(" внесено, ", " fitted, ") + boards + w(" свободно", " free"), load = transit ? w("Доски в обозе: ", "Boards on the wagon: ") + transit : "", outpost = w("Балки: ", "Beams: ") + d.beamPaid + "/" + c.beams + " · " + w("Скобы: ", "Brackets: ") + d.bracketPaid + "/" + c.brackets, metal = r.cargo.ingots ? w("Слитки в пути: ", "Ingots en route: ") + r.cargo.ingots : r.reserve.ingots ? w("Слитки у кузницы: ", "Ingots at the forge: ") + r.reserve.ingots : "", status = done ? w("Кордон открыт", "Outpost open") : w("Бригада заселена", "Crew moved in") + " · " + outpost;
  return {
    step: done ? 3 : home ? 2 : d.homeBirch >= c.birch ? 1 : 0,
    tableDone: !!d.homeTables,
    benchDone: d.homeBirch >= c.birch,
    done,
    field: home ? [outpost, d.bracketPaid < c.brackets ? metal : ""].filter(Boolean).join(" · ") : [bench, table, load].filter(Boolean).join(" · "),
    receipt: home ? [status, done ? "" : metal].filter(Boolean).join(" · ") : [bench, table, lumber, load].filter(Boolean).join(" · ")
  };
}
function campHomeTrail213(el2, view) {
  let w = estateWords, labels = [w("Скамьи", "Benches"), w("Стол", "Table"), w("Кордон", "Outpost")], sig = [qa(), view.step, view.benchDone, view.tableDone].join("/");
  el2.classList.remove("river-workshop212", "cl-north210"), !(el2.homeSig213 === sig && el2.firstElementChild?.dataset.house213) && (el2.homeSig213 = sig, el2.riverSig211 = null, el2.northSig210 = null, el2.setAttribute("aria-label", w("Новоселье у реки", "A home by the river")), el2.replaceChildren(...labels.map((name, i) => {
    let li2 = document.createElement("li");
    return li2.dataset.house213 = "1", li2.textContent = name, i === view.step && li2.setAttribute("aria-current", "step"), [view.benchDone, view.tableDone, view.done][i] && (li2.className = "is-done"), li2;
  })));
}
function campVillageHandoff94(g) {
  if (g.campJournal.stamped !== 5 || g.estateFollow || g.campOrders?.active) return null;
  let w = estateWords, chapter = campJournalChapters[5], key = chapter.tasks.find((k) => campJournalValue(g, k) < (campJournalActions[k].total || 1));
  if (!key) return {
    action: "reward",
    chapter: 5,
    title: w(...chapter.name),
    copy: w("Дом обставлен, кордон открыт.", "The bunkhouse is furnished and the outpost is open."),
    label: w("Забрать +", "Claim +") + chapter.reward
  };
  let plan = campJourney(g, key);
  if (!plan) return null;
  let copy = [campHomeReceipt213(g)?.field, plan.reason].filter(Boolean).join(". ");
  return {
    action: plan.riverAction === "iron" ? "iron" : "route",
    key,
    plan,
    title: plan.title || w(...campJournalActions[key].label),
    copy,
    label: plan.spot || plan.riverAction === "iron" ? plan.label : null
  };
}
function campMapleReceipt214(g) {
  let d = HarborLogic.visual(g), town = SettlementLogic.siteState(g), r = RiverLogic.siteState(g);
  if (!town) return null;
  let w = estateWords, step = 0, field = "", receipt = "";
  if (!town.delivered)
    field = town.carry ? w("Кресло погружено", "Chair loaded") : town.ready ? w("Кресло готово", "Chair ready") : "", receipt = field || w("У обивщика: доски ", "At the upholsterer: boards ") + town.oak + "/2 · " + w("кожа ", "leather ") + town.leather + "/2";
  else if (!d || d.stage < 2) {
    step = 1;
    let cost = HarborLogic.costs[d?.stage || 0];
    field = w("Балки: ", "Beams: ") + (d?.beams || 0) + "/" + cost.beams + " · " + w("Скобы: ", "Brackets: ") + (d?.brackets || 0) + "/" + cost.brackets, d?.stage === 1 && (field += " · " + (d.table ? w("Стол в каюте", "Cabin table fitted") : w("Нужен стол", "Cabin table needed"))), receipt = field + (r?.cargo.ingots ? " · " + w("Слитки в пути: ", "Ingots en route: ") + r.cargo.ingots : "");
  } else if (d.shipments)
    step = 4, field = w("Шкаф оплачен: ", "Cabinet paid: ") + (d.lastCabinetBase + (d.lastCabinetLash ? 60 : 0) + d.lastWharfCoins) + w(" мон.", " coins"), receipt = field + (d.lastCabinetLash ? " · " + w("Крепление: +60", "Lashing: +60") : "");
  else if (d.work > 0)
    step = 3, field = w("Заказ в работе", "Cabinet in work"), receipt = field + (d.qualityOrder ? " · " + w("Крепление: +60 к оплате", "Lashing: +60 on completion") : "");
  else {
    step = d.side === "valley" && d.cargo === 4 && !d.travel ? 3 : 2;
    let moving = d.travel ? w("Баркас в пути", "Barge under way") : d.side === "maple" ? w("На Кленовом берегу", "At Maple Bank") : w("У причала посёлка", "At the village dock"), load = w("Клён на борту: ", "Maple aboard: ") + d.cargo + "/4";
    field = d.travel ? [moving, load].join(" · ") : load, receipt = [moving, load, d.lashed ? w("Груз закреплён", "Cargo secured") : d.cargo === 4 && d.side === "maple" ? w("Крепление: +60 к оплате", "Lashing: +60 on completion") : ""].filter(Boolean).join(" · ");
  }
  return { step, field, receipt };
}
function campMapleTrail214(el2, d) {
  let w = estateWords, labels = [w("Кресло", "Chair"), w("Верфь", "Yard"), w("Клён", "Maple"), w("Шкаф", "Cabinet")];
  el2.classList.remove("cl-north210", "river-workshop212"), el2.classList.add("maple-trail214");
  let key = qa() + "/" + d.step;
  el2.mapleSig214 === key && el2.firstElementChild?.dataset.maple214 || (el2.mapleSig214 = key, el2.riverSig211 = null, el2.northSig210 = null, el2.homeSig213 = null, el2.setAttribute("aria-label", w("Первый рейс на Кленовый берег", "First voyage to Maple Bank")), el2.replaceChildren(...labels.map((name, i) => {
    let li2 = document.createElement("li");
    return li2.dataset.maple214 = "1", li2.textContent = name, i === d.step && li2.setAttribute("aria-current", "step"), i < d.step && (li2.className = "is-done"), li2;
  })));
}
function campMapleHandoff95(g) {
  if (g.campJournal.stamped !== 6 || g.estateFollow || g.campOrders?.active) return null;
  let w = estateWords, chapter = campJournalChapters[6], key = chapter.tasks.find((k) => campJournalValue(g, k) < (campJournalActions[k].total || 1));
  if (!key) return {
    action: "reward",
    chapter: 6,
    title: w(...chapter.name),
    copy: w("Первый рейс завершён.", "The first voyage is complete."),
    label: w("Забрать +", "Claim +") + chapter.reward
  };
  let plan = campJourney(g, key);
  if (!plan) return null;
  let title = plan.title || w(...chapter.name), m = campMapleReceipt214(g), story = [m?.field, plan.reason].filter(Boolean).join(". ");
  if (plan.mapleAction === "sail" || plan.mapleAction === "manifest") return { action: "manifest", plan, key, title, copy: story, label: plan.mapleAction === "manifest" ? plan.label : w("Осмотреть баркас", "Inspect the barge") };
  if (plan.mapleAction === "boards") return { action: "boards", plan, key, title, copy: plan.reason, label: plan.label };
  let copy = story;
  return { action: plan.riverAction === "iron" ? "iron" : "route", key, plan, title, copy, label: plan.spot || plan.riverAction === "iron" ? plan.label : null };
}
function campCedarReceipt215(g) {
  let w = estateWords, y = WharfLogic.siteState(g), r = RailLogic.visual(g);
  if (!y) return null;
  let step = 0, field = "", receipt = "", tally = (n, paid) => Object.entries(n).filter(([, v]) => v > 0).map(([key, total]) => ({ beams: w("балки", "beams"), brackets: w("скобы", "brackets"), coins: w("монеты", "coins"), cedar: w("кедр", "cedar") })[key] + " " + paid[key] + "/" + total).join(" · ");
  if (y.stage)
    if (!r || r.stage < 2) {
      let phase = r?.stage || 0, c = RailLogic.costs[phase];
      step = phase + 1, field = tally(c, r?.paid || { beams: 0, brackets: 0, coins: 0, cedar: 0 }), receipt = [field, phase && r.stock ? w("Кедр в штабеле: ", "Cedar in the stack: ") + r.stock : ""].filter(Boolean).join(" · ");
    } else r.collected ? (step = 5, field = w("Выручка получена: ", "Takings collected: ") + r.collected + w(" мон.", " coins"), receipt = field) : r.bank ? (step = 4, field = w("В кассе у моста: ", "At the bridge till: ") + r.bank + w(" мон.", " coins"), receipt = w("Поезд вернулся. ", "The train is back. ") + field) : (step = 3, field = r.cargo ? w("В вагоне: ", "Aboard: ") + r.cargo : w("Кедр в штабеле: ", "Cedar in the stack: ") + r.stock + "/4", receipt = r.cargo ? field + " · " + w("До прибытия: ", "Arrival in: ") + Math.max(1, Math.ceil(RailLogic.tripSeconds - r.elapsed)) + w(" с", " s") : field);
  else {
    let c = WharfLogic.costs[0];
    field = y.finishAt ? w("Материалы внесены", "Materials paid in") : tally({ beams: c.beams, brackets: c.brackets, coins: c.coins }, y), receipt = y.finishAt ? w("Склад строится. Материалы и монеты внесены полностью.", "The warehouse is under construction. Materials and coins are fully paid in.") : field;
  }
  return { step, field, receipt };
}
function campCedarTrail215(el2, view) {
  let w = estateWords, key = qa() + "/" + view.step;
  el2.classList.remove("cl-north210", "river-workshop212", "maple-trail214"), el2.classList.add("cedar-trail215"), !(el2.cedarSig215 === key && el2.firstElementChild?.dataset.cedar215) && (el2.cedarSig215 = key, el2.riverSig211 = null, el2.northSig210 = null, el2.homeSig213 = null, el2.mapleSig214 = null, el2.setAttribute("aria-label", w("Кедровый экспресс", "Cedar express")), el2.replaceChildren(...[w("Склад", "Store"), w("Мост", "Bridge"), w("Депо", "Depot"), w("Рейс", "Run"), w("Касса", "Till")].map((label, i) => {
    let li2 = document.createElement("li");
    return li2.dataset.cedar215 = "1", li2.textContent = label, i === view.step && li2.setAttribute("aria-current", "step"), i < view.step && (li2.className = "is-done"), li2;
  })));
}
function campCedarHandoff96(g) {
  if (g.campJournal.stamped !== 7 || g.estateFollow || g.campOrders?.active) return null;
  let w = estateWords, chapter = campJournalChapters[7], key = chapter.tasks.find((k) => campJournalValue(g, k) < (campJournalActions[k].total || 1));
  if (!key) return {
    action: "reward",
    chapter: 7,
    title: w(...chapter.name),
    copy: campCedarReceipt215(g)?.receipt || w("Первый поезд доставил груз.", "The first train has delivered its cargo."),
    label: w("Забрать +", "Claim +") + chapter.reward
  };
  let plan = campJourney(g, key);
  if (!plan) return null;
  let title = plan.title || w(...chapter.name);
  if (plan.mapleAction === "sail") return { action: "manifest", plan, key, title, copy: plan.reason, label: w("Осмотреть баркас", "Inspect the barge") };
  let copy = [campCedarReceipt215(g)?.field, plan.reason].filter(Boolean).join(". ");
  return { action: plan.riverAction === "iron" ? "iron" : "route", key, plan, title, copy, label: plan.spot || plan.riverAction === "iron" ? plan.label : null };
}
var campOpeningStep205 = Object.freeze({
  move: 0,
  timber: 0,
  stock: 1,
  till: 2,
  firstShift41: 3,
  visitFirstHand41: 3,
  firstLoad54: 3,
  benchRoute79: 3,
  build: 3,
  millRoute80: 4,
  earlyRoute62: 4,
  firstPlank90: 5
}), campOpeningTitles205 = [
  ["Рубка", "Felling"],
  ["Склад", "Stock"],
  ["Касса", "Till"],
  ["Верстак", "Bench"],
  ["Пила", "Mill"],
  ["Доски", "Planks"]
];
function campFirstHandCue248(g) {
  let w = estateWords, credit = campShiftCredit41(g);
  return {
    title: w("Помощник по желанию", "Optional woodcutter"),
    action: w("Нанять за 6", "Hire for 6"),
    skip: w("Без найма", "Skip hiring"),
    body: credit ? w("6 брёвен на склад. Награда +", "6 logs to the pile. Reward +") + credit + w(" покроет наём.", " covers hiring.") : w("Принесёт 6 брёвен на склад.", "Brings 6 logs to the pile.")
  };
}
function campBenchCue248(g, route) {
  let w = estateWords;
  if (route?.action === "wait") return { title: w("Верстак строится", "Building the workbench"), body: route.copy, atTill: !1 };
  let d = g.buildDef("workbench"), b = g.builds.get("workbench"), need = Number(d?.unlock?.split(":")[1]), due = Math.max(0, Number(g.remaining("workbench")?.coins) || 0);
  if (route?.plan?.build === "workbench") return {
    title: w("Построй верстак", "Build a workbench"),
    body: due ? w("Внеси " + due + " мон. в светящемся круге.", "Bring " + due + " coins to the glowing circle.") : w("Встань в светящийся круг.", "Stand in the glowing circle."),
    atTill: !1
  };
  let target = route?.plan?.spot, atTill = target?.x === ei.playerRing[0] && target?.z === ei.playerRing[1] && g.playerAtCashier(), coins = Math.min(due, Math.floor(Math.max(0, g.coins))), sales = Number.isFinite(need) && need > g.stats.sold && b?.state === "locked", count = w("Продано ", "Sold ") + g.stats.sold + "/" + need;
  return {
    title: atTill ? w("Жди оплаты", "Wait for payment") : sales ? w("Открой верстак", "Unlock the workbench") : w("Собери на верстак", "Save for a workbench"),
    body: sales ? count + w(" · Монеты ", " · Coins ") + coins + "/" + due : w("На стройку: ", "Building funds: ") + coins + "/" + due + w(" мон.", " coins"),
    atTill
  };
}
function campOpeningBench205(g) {
  let b = g.builds.get("workbench");
  if (b?.state !== "building") return campBenchFallback79(g);
  let w = estateWords, d = g.buildDef("workbench");
  return {
    action: "wait",
    title: w("Верстак строится", "Workbench under construction"),
    copy: w("Осталось ", "Time left ") + Math.max(1, Math.ceil(d.buildSec - b.timer)) + w(" с", " s")
  };
}
function campOpeningUnload229(g, input) {
  let pad = [input, ...g.salePads()].filter((p) => p?.built && !p.spot.out).find((p) => g.bag.some((id2) => p.spot.accepts.includes(id2) && g.padRoom(p, id2) && (typeof campOrderKeeps != "function" || !campOrderKeeps(g, p, id2))));
  if (!pad) return null;
  let w = estateWords, feed = pad.spot.id === "saw_in";
  return { spot: pad.spot, label: feed ? w("К входу пилы", "To the saw inlet") : w("На склад", "To the log pile") };
}
function campOpeningWords229(g, key, r) {
  let w = estateWords, p = r?.plan, id2 = p?.spot?.id;
  return key === "firstPlank90" ? [w("Первая доска готова", "Your first plank is ready"), w("Забери её с настила.", "Pick it up at the platform.")] : key === "firstLoad54" || !r ? null : r.action === "reward" ? [w("Глава пройдена", "Chapter complete"), w("Забери монеты на стройку.", "Take the coins to build.")] : r.full229 ? [w("Освободи место для доски", "Make room for a plank"), id2 === "saw_in" ? w("Отнеси брёвна к пиле.", "Bring logs to the saw.") : id2 ? w("Отнеси брёвна на склад.", "Take logs to the pile.") : w("Разгрузи ранец.", "Unload your pack.")] : r.action === "wait" && r.key === "plank" ? [w("Пила работает", "The saw is running"), w("Доска появится на настиле.", "The plank will appear on the platform.")] : p?.build === "trail_birch" ? [w("Открой берёзовую тропу", "Open the birch trail"), w("Встань в светящийся круг.", "Stand in the glowing ring.")] : p?.build === "sawmill" ? [w("Построй пилораму", "Build the sawmill"), w("Встань в светящийся круг.", "Stand in the glowing ring.")] : id2 === "saw_in" ? [w("Подай брёвна к пиле", "Bring logs to the saw"), w("Подойди к площадке со стрелкой.", "Walk to the marked platform.")] : id2 === "pad_wood" ? [w("Отнеси брёвна на склад", "Bring logs to the pile"), w("Встань на площадку.", "Stand on the platform.")] : p?.trees?.length ? [w("Нужны брёвна", "You need logs"), w("Коснись дерева со стрелкой.", "Tap the marked tree.")] : p?.label === w("К кассе", "Walk to till") ? [w("Собери монеты", "Collect coins"), w("Подойди к кассе.", "Walk to the till.")] : r.key === "saw" && !p?.spot ? [w("Пилорама строится", "The sawmill is being built"), w("Дождись работ.", "Wait for building to finish.")] : null;
}
function campOpeningPlank205(g) {
  if (!g.isBuilt("sawmill") || g.isBuilt("hut") || g.campJournal.stamped !== 2) return null;
  let w = estateWords, plank = (id2) => typeof id2 == "string" && id2.startsWith("plank_"), out = g.pads.get("saw_out"), input = g.pads.get("saw_in");
  if (out?.built && out.stock.some(plank) && !g.bag.some(plank)) {
    if (!g.bagFull()) return { ready: !0, out };
    let plan2 = campOpeningUnload229(g, input);
    return {
      action: plan2 ? "route" : "wait",
      key: "plank",
      plan: plan2,
      label: plan2?.label,
      full229: !0,
      title: w("Освободи место для доски", "Make room for a plank"),
      copy: w("Разгрузи ранец.", "Unload your pack.")
    };
  }
  if (campJournalValue(g, "plank")) return null;
  let plan = campJourney(g, "plank");
  if (!plan) return null;
  let running = input?.stock.length > 0 && g.sawWorking();
  return {
    action: running ? "wait" : "route",
    key: "plank",
    plan,
    title: running ? w("Идёт распил", "Sawing now") : w("Первая партия досок", "First batch of planks"),
    copy: running ? w("Доски появятся на соседнем настиле.", "Planks will arrive on the next platform.") : plan.reason,
    label: running ? "" : plan.label
  };
}
function campOpeningStrip205(card, g, choice, lang, route) {
  let target = card.openingStrip, index = campOpeningStep205[choice];
  if (choice === "cedarHandoff96") {
    let d = campCedarReceipt215(g);
    if (d) {
      card.openingSig205 = null, target.hidden = !1, target.classList.add("cl-river211"), campCedarTrail215(target, d);
      return;
    }
  }
  if (target.classList.remove("cedar-trail215"), choice === "mapleHandoff95") {
    let maple = campMapleReceipt214(g);
    if (maple) {
      card.openingSig205 = null, target.hidden = !1, target.classList.add("cl-river211"), campMapleTrail214(target, maple);
      return;
    }
  }
  if (target.classList.remove("maple-trail214"), ["riverHandoff93", "joineryRoute63"].includes(choice) && g.campJournal.stamped === 4 && campRiverFirst211(g, route?.plan)) {
    card.openingSig205 = null, target.hidden = !1, target.classList.remove("cl-north210"), target.northSig210 = null, target.classList.add("cl-river211"), campRiverTrail211(target, g, route?.plan);
    return;
  }
  if (choice === "villageHandoff94") {
    let house = campHomeReceipt213(g);
    if (house) {
      card.openingSig205 = null, target.hidden = !1, target.classList.add("cl-river211"), campHomeTrail213(target, house);
      return;
    }
  }
  if (target.classList.contains("cl-river211") && (target.classList.remove("cl-river211"), target.riverSig211 = null, target.replaceChildren(...campOpeningTitles205.map(() => document.createElement("li")))), choice === "northRoute92") {
    card.openingSig205 = null, target.hidden = !1, target.classList.add("cl-north210"), campNorthTrail210(target, g, route?.plan);
    return;
  }
  target.classList.contains("cl-north210") && (target.classList.remove("cl-north210"), target.northSig210 = null, target.replaceChildren(...campOpeningTitles205.map(() => document.createElement("li"))));
  let done = choice === "firstPlank90" && g.bag.some((id2) => id2.startsWith("plank_")), at = route?.key === "plank" ? 5 : index, active = at !== void 0 && !g.isBuilt("hut") && g.campJournal.stamped <= 2, sig = lang + "|" + at + "|" + active + "|" + done;
  if (card.openingSig205 === sig || (card.openingSig205 = sig, target.hidden = !active, !active)) return;
  let k = lang === "ru" ? 0 : 1;
  target.setAttribute("aria-label", k ? "From forest to planks" : "От леса до досок");
  let completed = [
    g.stats.firstSale >= 0 || g.stats.treesCut > 0 || at > 0,
    g.stats.unloads > 0 || g.stats.firstSale >= 0 || at > 1,
    g.stats.firstSale >= 0 || at > 2,
    g.isBuilt("workbench"),
    g.isBuilt("sawmill"),
    done
  ];
  Array.from(target.children).forEach((row, i) => {
    row.textContent = campOpeningTitles205[i][k], row.classList.toggle("is-done", i !== at && completed[i]), i === at ? row.setAttribute("aria-current", "step") : row.removeAttribute("aria-current");
  });
}
var CampLessons = class {
  constructor(g, parent, openMap, save) {
    this.g = g, this.save = save, this.timer = 0;
    let note = document.createElement("aside");
    note.className = "camp-lesson", note.hidden = !0, note.innerHTML = '<div class="cl-picture" aria-hidden="true"></div><div class="cl-copy" role="status" aria-live="polite"><b></b><span></span></div><button class="cl-dismiss" type="button">×</button><button class="cl-map" type="button"></button><button class="cl-solo" type="button" hidden></button>';
    this.byline = document.createElement("small");
    note.querySelector(".cl-copy").prepend(this.byline);
    let strip = this.openingStrip = document.createElement("ol");
    strip.className = "cl-trail205", strip.hidden = !0;
    for (let i = 0; i < campOpeningTitles205.length; i++) strip.appendChild(document.createElement("li"));
    note.prepend(strip), parent.appendChild(note), this.note = note, this.icon = note.querySelector(".cl-picture"), this.title = note.querySelector("b"), this.body = note.querySelector("span"), this.dismiss = note.querySelector(".cl-dismiss"), this.map = note.querySelector(".cl-map"), this.solo = note.querySelector(".cl-solo"), this.solo.addEventListener("click", () => {
      ["firstShift41", "crewOrder206"].includes(this.current) && !this.note.hidden && !this.solo.hidden && this.dismiss.click();
    }), this.dismiss.addEventListener("click", () => {
      if (this.current === "guide") {
        delete g.campJournal.guide;
        this.hide();
        save();
        return;
      }
      if (this.current === "stamp" || this.current === "letter") {
        if (this.current === "stamp") this.dismissedStamp = this.page;
        this.openLetter = null;
        this.hide();
        return;
      }
      this.current === "orderRoute63" ? delete g.campOrders.follow : this.current && (g.estateLessons.seen[this.current] = !0, this.current === "timber" && (g.estateLessons.seen.skipFill228 = !0)), this.hide(), this.timer = 1, save();
    }), this.map.addEventListener("click", () => {
      if (this.current === "guide") {
        const live = this.guideStep();
        this.timer = 0;
        if (!sameGuideStep(this.shownGuide, live)) return;
        this.hide();
        if (!live.plan || !this.walkFirstBench62?.(live.plan)) this.guidePage(!!live.plan);
        return;
      }
      if (this.current === "stamp" || this.current === "letter") {
        if (this.page !== g.campJournal.stamped) return;
        if (this.current === "stamp") {
          if (!campJournalGrant(g, this.page)) return;
          save();
          pt.play("quest_complete");
          this.hide();
          this.timer = 0;
          if (g.campJournal.stamped === campJournalChapters.length) this.finishBook?.();
        } else {
          this.openLetter = null;
          this.hide();
          this.openPage?.();
        }
        return;
      }
      if (this.current === "crewOrder206") {
        !g.campOrders?.active && campCrewOrder206(g) && this.openCrewOrder206?.();
        return;
      }
      if (this.current === "orderRoute63") {
        let order = campOrderActive(g), at = order && campOrderSource(g);
        if (!at || !g.campOrders.follow) {
          this.timer = 0;
          return;
        }
        campOrderDeliver(g) ? save() : Number.isFinite(at.x) && !this.walkOrder63?.(at) && (this.routeIssueUntil = performance.now() + 2400), this.timer = 0;
        return;
      }
      if (this.current === "joineryRoute63" || this.current === "riverHandoff93" || this.current === "villageHandoff94" || this.current === "mapleHandoff95" || this.current === "cedarHandoff96") {
        let live = this.current === "cedarHandoff96" ? campCedarHandoff96(g) : this.current === "mapleHandoff95" ? campMapleHandoff95(g) : this.current === "villageHandoff94" ? campVillageHandoff94(g) : campJoineryJourney63(g), shown = this.routeStep62;
        if (!live || !shown || live.action !== shown.action || live.key !== shown.key || live.label !== shown.label || live.chapter !== shown.chapter) {
          this.timer = 0;
          return;
        }
        if (live.action === "route" && (live.plan?.spot?.x !== shown.plan?.spot?.x || live.plan?.spot?.z !== shown.plan?.spot?.z || live.plan?.riverStop !== shown.plan?.riverStop)) {
          this.timer = 0;
          return;
        }
        if (live.action === "manifest") {
          live.plan.mapleQuote === shown.plan.mapleQuote && this.openFerry95?.(), this.timer = 0;
          return;
        }
        if (live.action === "boards") {
          live.plan.mapleQuote === shown.plan.mapleQuote && SettlementLogic.requestBoards(g, live.plan.mapleQuote) && save(), this.timer = 0;
          return;
        }
        live.action === "reward" ? campJournalGrant(g, live.chapter) && (save(), pt.play("quest_complete")) : live.action === "iron" ? live.plan.quotedPrice === shown.plan.quotedPrice && live.plan.quotedCount === shown.plan.quotedCount && campBuyIron(g) && (save(), pt.play("merchant_bell", { vol: 0.65 })) : live.plan?.spot && !this.walkFirstBench62?.(live.plan) && (this.routeIssueUntil = performance.now() + 2400), this.timer = 0;
        return;
      }
      if (this.current === "benchRoute79") {
        let live = campOpeningBench205(g), shown = this.routeStep62, to2 = live?.plan?.spot, from = shown?.plan?.spot;
        if (!to2 || !from || live.label !== shown.label || to2.x !== from.x || to2.z !== from.z) {
          this.timer = 0;
          return;
        }
        this.walkFirstBench62?.(live.plan) || (this.routeIssueUntil = performance.now() + 2400), this.timer = 0;
        return;
      }
      if (this.current === "firstCrew91" || this.current === "northRoute92") {
        let live = this.current === "firstCrew91" ? campHutStep230(g) : campNorthRoute92(g), shown = this.routeStep62;
        if (!live || !shown || live.label !== shown.label || live.action !== shown.action || live.key !== shown.key || live.chapter !== shown.chapter || live.plan?.site !== shown.plan?.site) {
          this.timer = 0;
          return;
        }
        if (live.action === "reward")
          campJournalGrant(g, live.chapter) && (save(), pt.play("quest_complete"));
        else if (live.plan?.spot) {
          let from = shown.plan?.spot, to2 = live.plan.spot;
          from?.x === to2.x && from?.z === to2.z && !this.walkFirstBench62?.(live.plan) && (this.routeIssueUntil = performance.now() + 2400);
        }
        this.timer = 0;
        return;
      }
      if (this.current === "millRoute80") {
        let live = g.isBuilt("sawmill") ? campOpeningPlank205(g) : campMillFallback80(g), shown = this.routeStep62;
        if (!live || !shown || live.action !== shown.action || live.key !== shown.key || live.label !== shown.label || live.chapter !== shown.chapter) {
          this.timer = 0;
          return;
        }
        if (live.action === "reward")
          campJournalGrant(g, live.chapter) && (save(), pt.play("quest_complete"));
        else if (live.plan?.spot) {
          let from = shown.plan?.spot, to2 = live.plan.spot;
          from?.x === to2.x && from?.z === to2.z && !this.walkFirstBench62?.(live.plan) && (this.routeIssueUntil = performance.now() + 2400);
        }
        this.timer = 0;
        return;
      }
      if (["firstLoad54", "earlyRoute62"].includes(this.current) && this.routeStep62) {
        let live = this.current === "earlyRoute62" ? campEarlyJourney62(g) : campFirstBench62(g);
        if (!live || live.action !== this.routeStep62.action || live.key !== this.routeStep62.key || live.label !== this.routeStep62.label) {
          this.timer = 0;
          return;
        }
        live.action === "reward" ? campJournalGrant(g, live.chapter ?? 0) && (save(), pt.play("quest_complete")) : live.plan?.spot && (this.walkFirstBench62?.(live.plan) || (this.routeIssueUntil = performance.now() + 2400)), this.timer = 0;
        return;
      }
      if (this.current === "firstLoad54" || this.current === "visitFirstHand41") {
        let key = this.current;
        this.walkToLesson?.(key) && (g.estateLessons.seen[key] = !0, this.hide(), save());
        return;
      }
      if (this.current === "firstShift41") {
        campShiftOrder41(g) && (g.estateLessons.seen.firstShift41 = !0, save(), pt.play("upgrade_bought", { vol: 0.48 }), this.hide());
        return;
      }
      if (this.map.dataset.walk === "1") {
        this.walkToLesson?.(this.current) || (this.routeIssueUntil = performance.now() + 2400, this.map.textContent = estateWords("Путь закрыт", "Route unavailable"));
        return;
      }
      let district = this.district(this.current);
      openMap(this.map, district);
    });
  }
  district(key) {
    let g = this.g;
    if (["plan", "fund", "herd", "extend"].includes(key)) {
      if (key === "fund" && g.pastures.project) return estateFieldId(g.pastures.project);
      let h = g.world.hero;
      return Object.entries(estateFields).reduce((a, b) => Math.hypot(a[1].post.x - h.x, a[1].post.z - h.z) <= Math.hypot(b[1].post.x - h.x, b[1].post.z - h.z) ? a : b)[0];
    }
    return { millControl: "mill-controls", millSupply: "mill-controls", yard: "timber", assembly: "buffer", takings: "timber", road: "mill", freight: "mill", guests: "trail" }[key] || "camp";
  }
  hide() {
    this.note.hidden = !0, this.current = "", this.g.estateLessonTarget = null, this.g.estateLessonKey = "", this.g.estateLessonWait229 = !1;
  }
  choose() {
    let g = this.g, h = g.world.hero, s = g.stats, state = g.estateLessons, seen = state.seen, built = g.isBuilt("workbench") || s.firstBuild >= 0, mill = g.isBuilt("sawmill"), pens = g.pastures?.pens || [], project = g.pastures?.project;
    if (g.campOrders?.follow && campOrderActive(g)) {
      let at = campOrderSource(g);
      if (at) return { key: "orderRoute63", target: null, orderStep: at };
    }
    let advanced = built || mill;
    (advanced || h.distance >= 1.1 || s.firstHit >= 0) && (seen.move = !0), (advanced || s.heroTrees > 0 || s.treesCut > 0 || g.bagCount("log") > 0) && (seen.timber = !0), (advanced || s.unloads > 0 || s.firstSale >= 0) && (seen.stock = !0), (advanced || s.firstSale >= 0 && g.coins > 0) && (seen.till = !0), (advanced || g.builds.get("workbench")?.state === "building") && (seen.build = !0), this.guidedBench62 && ["building", "done"].includes(g.builds.get("workbench")?.state) && (seen.firstLoad54 = !0), (g.isBuilt("hut") || Object.keys(g.itemSeen).some((k) => k.startsWith("plank_"))) && (seen.mill = !0), (project || pens.length) && (seen.plan = !0), pens.length && (seen.fund = !0);
    let near = (p, r) => Math.hypot(h.x - p.x, h.z - p.z) < r, aim = (key, spot, kind = "holo", id2) => ({ key, target: spot ? { x: spot.x, z: spot.z, kind, id: id2 } : null });
    if (!seen.move) {
      let tree = g.nearestTree(h.x, h.z, 45);
      return aim("move", tree, "tree", tree?.id);
    }
    if (collectOpeningLogs(g)) {
      let tree = g.nearestTree(h.x, h.z, 45);
      if (tree) return aim("timber", tree, "tree", tree.id);
    }
    if (!seen.timber && !g.bagFull()) {
      let tree = g.nearestTree(h.x, h.z, 50);
      return aim("timber", tree, "tree", tree?.id);
    }
    let unloading233 = campUnloadLesson233(g);
    if (unloading233) return aim("stock", unloading233, "pad", "pad_wood");
    if (!seen.stock && g.bagCount("log") > 0) return aim("stock", g.pads.get("pad_wood")?.spot, "pad", "pad_wood");
    if (!seen.till && seen.stock) return aim("till", { x: ei.playerRing[0], z: ei.playerRing[1] }, g.table ? "table" : "cashier");
    if (!seen.upgradeStarter228 && !mill && g.campJournal.stamped <= 2 && campStarterChoice(g, "axe")) return aim("upgradeStarter228", Oe.workbench, "holo", "workbench");
    let atCampCrew = near({ x: ei.playerRing[0], z: ei.playerRing[1] }, 22);
    if (atCampCrew && g.campJournal.stamped === 1 && !seen.benchRoute79) {
      const route = campOpeningBench205(g);
      if (route) return { key: "benchRoute79", target: null, route };
    }
    if (atCampCrew && !seen.firstShift41 && s.firstSale >= 0 && !g.firstShift41?.orders && !g.isBuilt("hut") && (g.coins >= 6 || campShiftCredit41(g))) return aim("firstShift41");
    if (atCampCrew && !seen.visitFirstHand41 && g.firstShift41?.orders === 1 && g.firstShift41.delivered < 6 && !g.isBuilt("hut")) return aim("visitFirstHand41");
    if (atCampCrew && !seen.firstLoad54 && (g.firstShift41?.orders === 1 || g.firstShift41?.receipt54) && g.firstShift41.delivered >= campShiftUnit41 && !g.isBuilt("hut")) return aim("firstLoad54");
    if (atCampCrew && !seen.benchRoute79) {
      let route = campOpeningBench205(g);
      if (route) return { key: "benchRoute79", target: null, route };
    }
    if (!seen.build) {
      let order = estateCampOrder(g);
      if (order && g.coins >= g.remaining(order.id).coins) return aim("build", order.at, "holo", order.id);
    }
    if (state.toJoinery63 && !g.campOrders?.active && !seen.joineryRoute63) {
      let route = campJoineryJourney63(g);
      if (route) return { key: "joineryRoute63", target: null, route };
      delete state.toJoinery63;
    }
    if (state.toMill62 && !seen.earlyRoute62 && !g.isBuilt("sawmill")) {
      let route = campEarlyJourney62(g);
      if (route) return { key: "earlyRoute62", target: null, route };
      delete state.toMill62;
    }
    if (!seen.firstPlank90)
      if (g.bag.some((id2) => id2.startsWith("plank_"))) seen.firstPlank90 = !0;
      else {
        let plank = campOpeningPlank205(g);
        if (plank?.ready) {
          let out = plank.out;
          return aim("firstPlank90", out.spot, "pad", "saw_out");
        }
        if (plank && (plank.full229 || !seen.millRoute80 && !seen.earlyRoute62)) return { key: "millRoute80", target: null, route: plank };
      }
    if (!seen.firstCrew91 && (near(Oe.hut, 17) || atCampCrew)) {
      let route = campHutStep230(g);
      if (route) return { key: "firstCrew91", target: campHutTarget230(route), route };
    }
    if ((g.isBuilt("lodge") || seen.northRoute92) && !seen.crewOrder206 && !g.campOrders?.active && campCrewOrder206(g) && near({ x: 0, z: -5 }, 27)) return aim("crewOrder206");
    if (!seen.northRoute92 && near({ x: 0, z: -5 }, 27)) {
      let route = campNorthRoute92(g);
      if (route) return { key: "northRoute92", target: route.compact231 ? campHutTarget230({ ...route, key: route.label === estateWords("К кассе", "To the till") ? "till" : route.key }) : null, route };
    }
    if (!seen.riverHandoff93 && !seen.joineryRoute63 && !g.estateFollow && !g.campOrders?.active && g.campJournal.stamped === 4 && (near({ x: 0, z: -5 }, 27) || h.x >= -49 && h.x <= 1 && h.z >= -43 && h.z <= -13)) {
      let route = campJoineryJourney63(g);
      if (route) return { key: "riverHandoff93", target: null, route };
    }
    if (!seen.villageHandoff94 && g.campJournal.stamped === 5 && (near({ x: 0, z: -5 }, 27) || h.x >= -54 && h.x <= 1 && h.z >= -45 && h.z <= -12)) {
      let route = campVillageHandoff94(g);
      if (route) return { key: "villageHandoff94", target: null, route };
    }
    if (!seen.mapleHandoff95 && g.campJournal.stamped === 6 && (near({ x: 0, z: -5 }, 27) || h.x >= -58 && h.x <= 1 && h.z >= -69 && h.z <= -12)) {
      let route = campMapleHandoff95(g);
      if (route) return { key: "mapleHandoff95", target: null, route };
    }
    if (!seen.cedarHandoff96 && g.campJournal.stamped === 7 && (near({ x: 0, z: -5 }, 27) || h.x >= -82 && h.x <= 1 && h.z >= -69 && h.z <= -12)) {
      let route = campCedarHandoff96(g);
      if (route) return { key: "cedarHandoff96", target: null, route };
    }
    if (atCampCrew && !seen.millRoute80 && !seen.earlyRoute62) {
      let route = campMillFallback80(g);
      if (route) return { key: "millRoute80", target: null, route };
    }
    if (!mill) return null;
    if (!seen.fund && project && near(estateField(project).post, 10)) return aim("fund", estateField(project).post, "path");
    if (!seen.herd && pens.length && estateFieldNear(h.x, h.z, 3)) {
      let p = pens.find((v) => estateInside(v, h.x, h.z));
      if (p) {
        let target = estateNearAnimal(g, h, 30, (o) => o.pen === p);
        if (target) return aim("herd", target, "path");
      } else {
        let gate = pens.map((p3) => {
          let b = Meadow.bounds(p3);
          return { x: (b.x0 + b.x1) * 0.5, z: b.z0 };
        }).reduce((a, b) => Math.hypot(a.x - h.x, a.z - h.z) <= Math.hypot(b.x - h.x, b.z - h.z) ? a : b);
        return h.x > -13 && h.x < 15 && h.z > 12 && h.z < 19 ? aim("herd", { x: 6, z: 19.8 }, "path") : aim("herd", gate, "path");
      }
    }
    let local = estateFieldPost(g);
    if (!seen.plan && !project && (local || near(estateMeadowPost, 6.5))) return aim("plan", local ? estateFields[local].post : estateMeadowPost, "path");
    if (!seen.extend && seen.herd && !project && local && pens.some((p) => estateFieldId(p) === local && (p.w < Meadow.field.nx || p.h < Meadow.field.nz))) return aim("extend");
    if (g.timber?.level && (seen.yard = !0), g.timber?.cycle && !g.timber.bank && (seen.takings = !0), !seen.takings && g.timber?.bank && near(estateTimberDock, 10)) return aim("takings", estateTimberDock, "path");
    if (!seen.yard && near(estateTimberStake, 9) && estateTimberEligible(g)) return aim("yard", estateTimberStake, "path");
    if (!seen.assembly && g.timber?.buffer?.built && near(estateBufferStake, 8)) return aim("assembly", estateBufferStake, "path");
    if (!seen.mill && near(g.pads.get("saw_in").spot, 14)) return aim("mill");
    if (!seen.millControl && estateMillManaged(g) && near(g.pads.get("saw_in").spot, 4.8)) return aim("millControl");
    if (seen.millControl && !seen.millSupply && estateMillManaged(g) && near(g.pads.get("saw_in").spot, 4.8) && !g.sawWorking() && (g.pads.get("saw_in").stock.length || estateInbound(g, "saw_in") || estateMillPlan(g).ranked.length))
      return aim("millSupply");
    if (!seen.guests && h.x < -125 && TrailLogic.get(g)?.stage) return aim("guests");
    if (g.isBuilt("gate_oak")) {
      let river = RiverLogic.info(g);
      if (river.roadBuilt && (seen.road = !0), !seen.road && near(estateFront.road, 12)) return aim("road", estateFront.road, "path");
      if (!seen.freight && river.roadBuilt && near(RiverLogic.spots.depot, 4)) return aim("freight");
    }
    return null;
  }
  tick(dt, blocked, mapOpen) {
    let g = this.g;
    if (g.estateLessons ??= estateReadLessons(), g.estateLessons.off && (delete g.estateLessons.toJoinery63, delete g.estateLessons.toMill62, g.campOrders && delete g.campOrders.follow), blocked || g.estateLessons.off || g.heroLocked())
      return this.hide(), this.timer = 0, !1;
    if (this.timer -= dt, this.timer > 0) return !this.note.hidden;
    this.timer = 0.24;
    const index = g.campJournal.stamped;
    const kStory = qa() === "ru" ? 0 : 1;
    if (this.lastStamp !== undefined && this.lastStamp < index && index < campJournalChapters.length) {
      this.openLetter = index;
      this.letterUntil = g.time + 8;
    }
    this.lastStamp = index;
    let message = campaignCue(g, this, campJournalChapters, campJournalActions, campJournalValue, qa());
    if (!message && index === this.openLetter && this.letterUntil > g.time && !g.estateFollow && !g.campOrders?.follow && !g.journeyWalk) {
      message = { key: "letter", index, title: campJournalChapters[index].name[kStory], body: letters[index][kStory], action: kStory ? "Open journal" : "В дневник" };
    }
    if (!message && g.campJournal.guide && !g.estateFollow && !g.campOrders?.follow) {
      // Keep the card out of the way while the player is already travelling.
      if (g.journeyWalk || this.inTransit?.()) return this.hide(), !1;
      message = this.guideStep();
    }
    if (message) {
      const guide = message.key === "guide";
      const changed = this.current !== message.key || this.page !== index || this.lang !== qa();
      if (changed) {
        this.hide();
        this.page = index;
        this.current = this.note.dataset.lesson = message.key;
        this.lang = qa();
        this.note.classList.add("trail-lesson", "story-cue");
        this.note.classList.remove("starter228");
        this.openingStrip.hidden = this.solo.hidden = true;
        this.dismiss.setAttribute("aria-label", guide ? estateWords("Снять маршрут", "Unpin route") : estateWords("Скрыть", "Dismiss"));
        this.map.hidden = this.note.hidden = false;
        this.openingSig205 = null;
      }
      if (guide) {
        this.shownGuide = message;
        g.estateLessonTarget = campGoalFromLesson228(g, {route:{action:"route",plan:message.plan}});
        g.estateLessonKey = "guide";
      }
      if (changed || guide) {
        const caption = message.caption || (kStory ? "Chapter " : "Глава ") + (index + 1) + (message.key === "stamp" ? (kStory ? " · Complete" : " · Пройдена") : (kStory ? " · Semyon" : " · Семён"));
        campTownText46(this.byline, caption);
        campTownText46(this.title, message.title);
        campTownText46(this.body, message.body);
        campTownText46(this.map, message.action);
      }
      return true;
    }
    let lesson = this.choose(), focus = g.estateFollow;
    if (!lesson || focus && this.district(lesson.key) !== focus)
      return this.hide(), !1;
    g.estateLessonTarget = campGoalFromLesson228(g, lesson), g.estateLessonKey = lesson.key, g.estateLessonWait229 = lesson.key === "millRoute80" && lesson.route?.action === "wait" || lesson.key === "firstCrew91" && lesson.route?.action !== "route" || lesson.key === "northRoute92" && lesson.route?.compact231 && lesson.route.action === "wait";
    let lang = qa(), choice = lesson.key;
    if (choice !== this.current || lang !== this.lang) {
      const story = ["move", "timber", "stock", "till", "benchRoute79", "build"].includes(choice);
      this.note.classList.toggle("story-cue", story);
      this.byline.textContent = story ? (lang === "ru" ? "Семён · Глава " : "Semyon · Chapter ") + Math.min(index + 1, campJournalChapters.length) : "";
      this.current = choice, this.lang = lang, this.shown = 0, this.routeIssueUntil = 0;
      let k = lang === "ru" ? 0 : 1, l = estateLessons[choice], guideArt = { upgradeStarter228: "kit", move: "log", timber: "log", stock: "store", till: "kiosk", build: "home", firstShift41: "log", visitFirstHand41: "log", firstLoad54: "kit", firstPlank90: "kit", firstCrew91: "home", crewOrder206: "kit", northRoute92: "home", riverHandoff93: "kit", villageHandoff94: "home", mapleHandoff95: "kit", cedarHandoff96: "train", earlyRoute62: "kit", benchRoute79: "home", millRoute80: "kit" }[choice];
      this.note.dataset.lesson = choice, this.solo.hidden = choice !== "firstShift41" && choice !== "crewOrder206", this.solo.hidden || (this.solo.textContent = choice === "crewOrder206" ? k ? "Later" : "Позже" : k ? "For now, solo" : "Пока сам", this.solo.setAttribute("aria-label", choice === "crewOrder206" ? k ? "Continue the story without an order" : "Продолжить сюжет без заказа" : k ? "Continue without hiring" : "Продолжить самому без найма")), this.note.classList.toggle("trail-lesson", !!guideArt);
      let pointerHint = choice === "move" && window.matchMedia("(pointer:coarse)").matches;
      this.title.textContent = l.title[k], this.body.textContent = pointerHint ? estateWords("Коснитесь сосны. Чтобы идти вручную, ведите пальцем.", "Tap a pine, or drag to walk by hand.") : l.body[k], this.icon.innerHTML = guideArt ? campEstateIcon46(guideArt) : it[l.icon] || Mt[l.icon] || it.hammer, this.dismiss.setAttribute("aria-label", k ? "Skip this tip" : "Пропустить эту подсказку"), this.map.textContent = this.district(choice) === "mill-controls" ? k ? "Sawmill" : "Пилорама" : k ? "Estate map" : "Карта хозяйства";
    }
    this.shown += 0.24;
    let nextBench = choice === "firstLoad54" ? campFirstBench62(g) : lesson.route;
    this.shown >= 12 && !nextBench && ["extend", "freight", "mill", "road", "guests", "yard", "millSupply", "assembly", "firstLoad54"].includes(choice) && (g.estateLessons.seen[choice] = !0);
    let walkAction = (!mapOpen || choice === "firstPlank90") && { upgradeStarter228: ["К верстаку", "To workbench"], move: ["К дереву", "Go to tree"], timber: ["К дереву", "Go to tree"], stock: ["На склад", "Go to log pile"], firstPlank90: ["К доске", "To the plank"], till: ["К кассе", "Go to till"], build: ["К стройке", "Go to site"] }[choice];
    if (this.map.dataset.walk = walkAction ? "1" : "0", walkAction && (this.map.textContent = performance.now() < this.routeIssueUntil ? estateWords("Путь закрыт", "Route unavailable") : walkAction[lang === "ru" ? 0 : 1]), this.map.hidden = !mapOpen && !walkAction, choice === "firstShift41") {
      let hand = campFirstHandCue248(g);
      this.map.hidden = !1, campTownText46(this.title, hand.title), campTownText46(this.body, hand.body), campTownText46(this.map, hand.action), campTownText46(this.solo, hand.skip);
    } else choice === "visitFirstHand41" ? (this.map.hidden = !1, this.map.textContent = estateWords("Найти лесоруба", "Find woodcutter")) : choice === "firstLoad54" && (this.map.hidden = !1, this.map.textContent = estateWords("К смене", "View shift"));
    if (choice === "crewOrder206") {
      let order = campOrderBook.crates;
      campTownText46(this.body, estateWords("Две сосновые доски · +", "Two pine boards · +") + order.coins + estateWords(" монет", " coins")), this.map.hidden = !1, campTownText46(this.map, estateWords("К заказам", "View orders"));
    }
    if (this.routeStep62 = nextBench, choice === "visitFirstHand41") {
      let hand = g.firstShift41;
      campTownText46(this.body, estateWords("Срублено ", "Cut ") + Math.min(hand.cut, campShiftUnit41) + " / " + campShiftUnit41 + estateWords(" · На складе ", " · Delivered ") + Math.min(hand.delivered, campShiftUnit41) + " / " + campShiftUnit41);
    }
    if (lesson.orderStep) {
      let at = lesson.orderStep, order = campOrderActive(g);
      campTownText46(this.title, order.name[lang === "ru" ? 0 : 1]), campTownText46(this.body, at.hint), (this.orderStampKey63 !== g.campOrders.active || this.icon.firstElementChild?.className !== "co-medal") && (this.icon.innerHTML = campOrderStamp(g.campOrders.active), this.orderStampKey63 = g.campOrders.active), this.map.hidden = !Number.isFinite(at.x), campTownText46(this.map, performance.now() < this.routeIssueUntil ? estateWords("Путь закрыт", "Route unavailable") : at.label);
    }
    nextBench && (choice === "firstLoad54" && (this.guidedBench62 = !0), campTownText46(this.title, nextBench.title || estateWords("Первый верстак", "First workbench")), campTownText46(this.body, nextBench.copy), this.map.hidden = !nextBench.label, campTownText46(this.map, performance.now() < this.routeIssueUntil ? estateWords("Путь закрыт", "Route unavailable") : nextBench.label || ""));
    let starters228 = ["move", "timber", "stock", "till", "build", "upgradeStarter228", "benchRoute79"], more229 = (choice === "firstCrew91" || nextBench?.compact231) && nextBench ? [nextBench.title, nextBench.copy] : ["millRoute80", "earlyRoute62", "firstPlank90"].includes(choice) ? campOpeningWords229(g, choice, nextBench) : null, compact228 = starters228.includes(choice) || !!more229;
    this.note.classList.toggle("starter228", compact228);
    let saleCue247 = choice === "till" ? campFirstSaleCue247(g) : null, benchCue248 = choice === "benchRoute79" ? campBenchCue248(g, nextBench) : null;
    if (benchCue248?.atTill && (this.map.hidden = !0, this.map.dataset.walk = "0"), saleCue247 ? (this.note.dataset.salePhase !== saleCue247.state && (this.note.dataset.salePhase = saleCue247.state), saleCue247.at && (this.map.hidden = !0, this.map.dataset.walk = "0")) : this.note.dataset.salePhase && delete this.note.dataset.salePhase, compact228) {
      let w = estateWords, words = {
        move: [w("Сруби дерево", "Chop a tree"), w("Коснись дерева.", "Tap a tree.")],
        timber: [w("Наполни ранец", "Fill your pack"), w("Брёвна: ", "Logs: ") + g.bagCount("log") + "/" + g.cap],
        stock: campUnloadCopy233(g),
        till: saleCue247 ? [saleCue247.title, saleCue247.body] : null,
        build: [w("Построй верстак", "Build a workbench"), w("Встань в светящийся круг.", "Stand in the glowing ring.")],
        benchRoute79: benchCue248 ? [benchCue248.title, benchCue248.body] : null,
        upgradeStarter228: [w("Первое улучшение", "First upgrade"), w("Топор рубит быстрее.", "A better axe chops faster.")]
      }[choice] || more229;
      if (this.note.classList.contains("story-cue")) words = openingCopy(g, choice, window.matchMedia("(pointer:coarse)").matches, lang, words);
      campTownText46(this.title, words[0]), campTownText46(this.body, words[1]), choice === "upgradeStarter228" && Math.hypot(g.world.hero.x - Oe.workbench.x, g.world.hero.z - Oe.workbench.z) < 3 && campTownText46(this.map, w("Открыть верстак", "Open workbench"));
    }
    return choice === "stock" && campUnloadLesson233(g) && (this.map.hidden = !0), campOpeningStrip205(this, g, choice, lang, nextBench), this.note.hidden = !1, !0;
  }
}, estateMaterialSources = {
  beams: ["речная пилорама", "river mill"],
  brackets: ["кузница речной пилорамы", "river mill forge"],
  plank_birch: ["лесопилка в лагере", "camp sawmill"],
  leather: ["дубильня или мастерская кордона", "tannery or outpost workshop"],
  cedar: ["кедровое депо", "cedar depot"],
  table: ["речная столярная мастерская", "river joinery"],
  chair: ["мастерская кордона", "outpost workshop"]
}, campJournalActions = {
  chop: { label: ["Срубить сосну", "Fell a pine"], hint: ["Коснитесь земли у сосны или подойдите к стволу. Лесник начнёт рубить сам.", "Tap the ground beside a pine or walk up to its trunk. Chopping starts automatically."], read: (g) => Math.max(g.stats.heroTrees, g.stats.treesCut, g.stats.firstSale >= 0 ? 1 : 0) },
  unload: { label: ["Сложить брёвна на склад", "Stock the log pile"], hint: ["Встаньте на расчерченную площадку для брёвен рядом с прилавком.", "Stand on the marked log platform beside the stall."], read: (g) => Math.max(g.stats.unloads, g.stats.firstSale >= 0 ? 1 : 0) },
  sale: { label: ["Обслужить покупателя", "Serve a customer"], hint: ["Покупатель сам возьмёт брёвна со склада. Встаньте в круг у кассы и подождите оплаты.", "The customer picks logs from the pile. Stand in the circle at the till until they pay."], read: (g) => g.stats.sold > 0 || g.stats.firstSale >= 0 },
  market: { label: ["Продать 10 товаров", "Sell 10 goods"], hint: ["Пополняйте склад брёвнами. Покупатели подходят к кассе по очереди.", "Restock the log pile. Customers queue at the till to pay."], read: (g) => g.isBuilt("trail_birch") ? 10 : g.stats.sold, total: 10 },
  bench: { build: "workbench", label: ["Поставить верстак", "Build the workbench"], hint: ["После продажи четырёх товаров внесите 20 монет в круг верстака. Здесь можно улучшать рюкзак и инструменты.", "Sell four goods, then bring 20 coins to the workbench site. It unlocks pack and tool upgrades."] },
  birch: { build: "trail_birch", label: ["Открыть березняк", "Open the birch grove"], hint: ["Внесите 40 монет на тропе с восточной стороны лагеря. Здесь растут берёзы.", "Pay 40 coins at the trail on the east side of camp to reach the birches."] },
  saw: { build: "sawmill", label: ["Построить лесопилку", "Build the sawmill"], hint: ["Откройте березняк или мясной прилавок. На площадку лесопилки нужны 10 сосновых брёвен и 80 монет.", "Open the birch grove or the meat stall. The sawmill costs 10 pine logs and 80 coins."] },
  plank: { label: ["Распилить первую доску", "Saw the first plank"], hint: ["Сложите сосновые брёвна на склад или отнесите их на вход лесопилки. Готовая доска выйдет на соседней площадке.", "Stock the log pile or carry pine logs to the sawmill inlet. Planks arrive on the output platform."], read: (g) => g.isBuilt("hut") || Object.keys(g.itemSeen).some((k) => k.startsWith("plank_")) },
  hut: { build: "hut", label: ["Поселить лесоруба", "House a woodcutter"], hint: ["Лесопилка подготовит 15 сосновых досок. Постойте на площадке дома со 120 монетами, и лесоруб выйдет на делянку.", "Let the mill produce 15 pine planks. Bring 120 coins to the hut and a woodcutter will join the camp."] },
  lodge: { build: "lodge", label: ["Открыть охотничий дом", "Open the hunting lodge"], hint: ["Для охотничьего дома нужны дом лесоруба, 20 досок и 200 монет.", "The lodge needs a woodcutter’s hut, 20 planks and 200 coins."] },
  spin: { build: "spinning", label: ["Освоить прядение", "Build the spinning hut"], hint: ["Расширьте склад после охотничьего дома. Подведите доски к прялке, чтобы перерабатывать шерсть.", "Expand storage after the hunting lodge, then supply the spinning hut with planks to process wool."] },
  oak: { build: "gate_oak", label: ["Проложить путь в дубраву", "Open the oak grove"], hint: ["Улучшите лесопилку после прялки. На четвёртом уровне лагеря вложите 30 досок и 600 монет в северные ворота.", "Upgrade the sawmill after the spinning hut. At camp level four, spend 30 planks and 600 coins on the north gate."] },
  road: { district: "mill", label: ["Проложить лесовозную дорогу", "Lay the logging road"], hint: ["У западного края дубравы внесите 12 досок и 180 монет.", "Pay 12 planks and 180 coins at the western edge of the oak grove."], read: (g) => RiverLogic.info(g).roadBuilt },
  joinery: { district: "mill", label: ["Достроить речную столярку", "Complete the river joinery"], hint: ["Речная пила делает балки. На последних этапах понадобятся скобы из слитков. Источники и запасы показаны на карте.", "The river saw produces beams. Later stages use brackets forged from ingots. The map shows the supply chain."], read: (g) => RiverLogic.info(g).stage, total: 5 },
  table: { district: "mill", label: ["Доставить деревянный стол", "Deliver a wooden table"], hint: ["Соберите материалы для первого стола. Отнесите готовый заказ к столовой или доверьте доставку носильщику.", "Supply the first table and deliver it to the mess hall, or let a porter deliver it."], read: (g) => RiverLogic.info(g).tablesDelivered },
  benches: { district: "cordon", label: ["Поставить две берёзовые скамьи", "Fit two birch benches"], hint: ["У крыльца плотник сделает скамью из двух берёзовых досок.", "At the porch the carpenter makes one bench from two birch boards."], total: 2, read: (g) => SettlementLogic.info(g).benches },
  bunkhouse: { district: "cordon", label: ["Обставить дом и заселить бригаду", "Furnish the bunkhouse and welcome the crew"], hint: ["Привезите второй деревянный стол к дому с двумя скамьями.", "Bring the second wooden table to the house with the two benches."], read: (g) => SettlementLogic.info(g).houseBuilt },
  chair: { district: "cordon", label: ["Доставить кресло на кордон", "Deliver the outpost chair"], hint: ["Обивщик сделает кресло из двух досок и двух кусков кожи. Отвезите его на кордон, чтобы открыть берег.", "The upholsterer needs two planks and two pieces of leather. Deliver the chair to open the riverbank."], read: (g) => SettlementLogic.info(g).chairsDelivered },
  outpost: { district: "cordon", label: ["Открыть кордон", "Build the outpost"], hint: ["Обставьте жильё речной бригады, а затем постройте кордон со стороны реки.", "Furnish the river crew’s house, then build the outpost from the river side."], read: (g) => SettlementLogic.info(g).cordonBuilt },
  barge: { district: "bank", label: ["Спустить баркас", "Launch the barge"], hint: ["Выполните заказ на кресло у кордона. После этого на карте появятся стройки причала и баркаса.", "Deliver a chair to the outpost. The map will show the jetty and barge sites."], read: (g) => (HarborLogic.visual(g)?.stage || 0) >= 2 },
  maple: { district: "bank", label: ["Доставить первый клён", "Deliver the first maple load"], hint: ["Переправьтесь на Кленовый берег, привезите груз столяру и дождитесь готового заказа.", "Cross to Maple Bank, bring the cargo to the joiner, and wait for the first order to finish."], read: (g) => HarborLogic.visual(g)?.shipments },
  wharfStore: { district: "bank", label: ["Открыть грузовой склад", "Open the freight warehouse"], hint: ["После первого шкафа постройте на пристани склад для железной дороги.", "After the first cabinet, build the freight warehouse at the wharf."], read: (g) => WharfLogic.info(g).stage >= 1 },
  trainCash: { district: "rail", label: ["Забрать выручку первого поезда", "Collect the first train fare"], hint: ["Постройте депо, заготовьте четыре кедровых бревна и встретьте состав у кассы на мосту.", "Build the depot, cut four cedar logs, then meet the returning train at the bridge till."], read: (g) => RailLogic.visual(g)?.collected > 0 },
  doubleRail: { district: "rail", label: ["Прицепить второй вагон", "Couple the second wagon"], hint: ["Четыре рейса дадут опыт для расширения депо. Постройте разъезд для второго вагона.", "Complete four freight runs and build the passing loop for the second wagon."], read: (g) => RailLogic.visual(g)?.stage >= 3 },
  train: { district: "rail", label: ["Открыть узкоколейку", "Open the railway"], hint: ["Постройте грузовой склад, затем проложите мост от края кордона.", "Open the freight warehouse and build the railway bridge from the outpost."], read: (g) => (RailLogic.visual(g)?.stage || 0) >= 1 },
  factory: { district: "works", label: ["Запустить мебельную фабрику", "Open the furniture works"], hint: ["Пристройте разъезд для второго вагона и внесите балки, скобы и монеты у чертёжного стола.", "Couple the second wagon and supply beams, brackets and coins at the drawing table."], read: (g) => (FactoryLogic.visual(g)?.stage || 0) >= 1 },
  export: { district: "works", label: ["Отправить мебель на экспорт", "Export a furniture shipment"], hint: ["Первый буфет станет образцом. Второй отправьте на пристань обратным вагоном. Выставочный зал откроет регулярный экспорт.", "Display the first buffet. Send a second to the wharf on the returning wagon. The showroom unlocks regular exports."], read: (g) => FactoryLogic.visual(g)?.exports },
  ranger: { district: "forest", label: ["Основать пост лесничего", "Establish the ranger lookout"], hint: ["Посадите ореховую рощу и обустройте пост. Лесничий возьмёт часть заготовки на себя.", "Plant the walnut grove and build the lookout. The ranger helps harvest timber."], read: (g) => ForestLogic.visual(g)?.stage, total: 2 },
  tours: { district: "trail", label: ["Провести три экскурсии", "Guide three tours"], hint: ["Откройте ворота егерской тропы и назначьте проводника на карте. Забирайте плату у навеса, чтобы принимать новых гостей.", "Open the trail gate and assign a guide on the map. Empty the ticket desk so new parties can visit."], read: (g) => TrailLogic.get(g)?.total, total: 3 },
  hall: { district: "trail", label: ["Построить гостевой дом", "Build the guest hall"], hint: ["Внесите балки, скобы, кожу и монеты у входа. Пока строится дом, можно заниматься остальным хозяйством.", "Supply beams, brackets, leather and coins at the entrance. You can run the rest of the estate while the hall is built."], read: (g) => (TrailLogic.get(g)?.stage || 0) >= 2 }
}, campJournalTrades = {
  axe: { icon: "axe", name: ["Лесоруб", "Woodcutter"], detail: ["Рубка +25%", "Chopping +25%"] },
  trail: { icon: "boots", name: ["Следопыт", "Pathfinder"], detail: ["Скорость +12%", "Speed +12%"] },
  market: { icon: "coin", name: ["Купец", "Trader"], detail: ["Выручка с прилавка +15%", "Stall earnings +15%"] }
};
function campChronicleRecord(value) {
  return value && ["trains", "exports", "tours"].every((key) => Number.isSafeInteger(value[key]) && value[key] >= 0) ? { trains: value.trains, exports: value.exports, tours: value.tours } : null;
}
function campChronicleSnapshot(g) {
  return {
    trains: RailLogic.visual(g)?.trips || 0,
    exports: FactoryLogic.visual(g)?.exports || 0,
    tours: TrailLogic.get(g)?.total || 0
  };
}
function campPostcardText(record, ru2) {
  let fmt = (n) => n.toLocaleString(ru2 ? "ru-RU" : "en-US");
  return [
    [ru2 ? "Рейсы поезда" : "Train trips", fmt(record.trains)],
    [ru2 ? "Партии мебели" : "Furniture shipments", fmt(record.exports)],
    [ru2 ? "Экскурсии" : "Guided tours", fmt(record.tours)]
  ];
}
async function campPostcardBlob(record, ru2) {
  let im2 = new Image();
  im2.src = campSceneArt("ranger-guestbook"), await im2.decode();
  let canvas = document.createElement("canvas");
  canvas.width = 1200, canvas.height = 850;
  let c = canvas.getContext("2d"), ink = "#263e36", paper = "#f3ecd9", gold = "#ad844b";
  c.fillStyle = paper, c.fillRect(0, 0, 1200, 850), c.strokeStyle = gold, c.lineWidth = 2, c.strokeRect(21, 21, 1158, 808), c.fillStyle = ink, c.font = "bold 23px Georgia,serif", c.fillText(ru2 ? "ЛЕСНОЙ ЛАГЕРЬ" : "FOREST CAMP", 49, 73), c.textAlign = "right", c.font = "21px Georgia,serif", c.fillText(ru2 ? "Летопись лесника" : "Forester’s chronicle", 1150, 73), c.textAlign = "left";
  let w = 1104, h = 433, scale = Math.max(w / im2.width, h / im2.height);
  c.save(), c.beginPath(), c.rect(48, 100, w, h), c.clip(), c.drawImage(im2, 48 + (w - im2.width * scale) / 2, 100 + (h - im2.height * scale) / 2, im2.width * scale, im2.height * scale), c.restore(), c.fillStyle = ink, c.font = "bold 57px Georgia,serif", c.fillText(ru2 ? "Гости лесничего" : "Guests of the forest", 48, 611), c.font = "26px Georgia,serif", c.fillText(ru2 ? "От первой сосны до гостевого дома." : "From the first pine to the guest hall.", 50, 659), c.strokeStyle = "#a59473", c.lineWidth = 1, c.beginPath(), c.moveTo(49, 688), c.lineTo(1151, 688), c.stroke(), campPostcardText(record, ru2).forEach(([label, value], i) => {
    let x = 50 + i * 389;
    c.font = "bold 47px Georgia,serif", c.fillText(value, x, 748, 352), c.font = "23px Georgia,serif", c.fillText(label, x, 788, 354);
  }), c.save(), c.translate(1084, 607), c.rotate(-0.105), c.strokeStyle = "#91643e", c.fillStyle = "#91643e";
  for (let r of [54, 46])
    c.lineWidth = r === 54 ? 3 : 1.5, c.beginPath(), c.arc(0, 0, r, 0, 2 * Math.PI), c.stroke();
  return c.textAlign = "center", c.font = "bold 47px Georgia,serif", c.fillText("X", 0, 9), c.font = "bold 11px sans-serif", c.fillText(ru2 ? "ГЛАВА" : "CHAPTER", 0, 29), c.restore(), new Promise((ok, fail) => canvas.toBlob((blob) => blob ? ok(blob) : fail(Error("PNG")), "image/png"));
}
function campChronicleOpen(journal) {
  let g = journal.g, j = g.campJournal;
  if (j.stamped !== campJournalChapters.length) return;
  j.keepsake || (j.keepsake = campChronicleSnapshot(g), journal.save());
  let ru2 = qa() === "ru", w = estateWords, record = j.keepsake, stats = campPostcardText(record, ru2), wrap = journal.overlay.mountSheet("chronicle", campJournalIcon, w("Летопись лагеря", "Camp chronicle"), `
    <article class="cc-print"><div class="cc-cover"><span class="cc-chapter" aria-hidden="true">X</span></div>
    <div class="cc-letter"><small>${w("ДЕСЯТАЯ ПЕЧАТЬ", "THE TENTH STAMP")}</small><h3>${w("Гости лесничего", "Guests of the forest")}</h3>
    <p>${w("Когда вы срубили первую сосну, здесь была поляна. Теперь гости возвращаются с тропы к вашему дому.", "When you felled the first pine, this was a clearing. Now visitors return from the trail to your guest hall.")}</p>
    <dl>${stats.map(([label, value]) => "<div><dt>" + label + "</dt><dd>" + value + "</dd></div>").join("")}</dl>
    </div></article><div class="cc-footer"><button type="button" class="fb-chronicle" data-cc-book>${w("Фотоальбом лесничего", "Ranger’s photo album")} · ${campPhotoCount(g)}/3</button><button type="button" data-cc-back>${w("Вернуться в лагерь", "Back to camp")}</button>
    <a data-cc-card aria-disabled="true" download="Lesnoy-Lager-postcard.png">${w("Сохранить открытку", "Save postcard")}</a></div><p class="cc-status" role="status"></p>`, "cc-sheet");
  journal.overlay.sheetInvoker = journal.button, wrap.querySelector(".cc-cover").style.backgroundImage = campJournalArtUrl("ranger-guestbook"), wrap.querySelector("[data-cc-book]").addEventListener("click", () => journal.overlay.openCampPhotoBook()), wrap.querySelector("[data-cc-back]").addEventListener("click", () => journal.overlay.closeSheet());
  let download = wrap.querySelector("[data-cc-card]"), status = wrap.querySelector(".cc-status"), url = "", observer = new MutationObserver(() => {
    wrap.isConnected || (url && URL.revokeObjectURL(url), observer.disconnect());
  });
  observer.observe(wrap.parentNode, { childList: !0 }), campPostcardBlob(record, ru2).then((blob) => {
    wrap.isConnected && (url = URL.createObjectURL(blob), download.href = url, download.removeAttribute("aria-disabled"));
  }).catch(() => {
    wrap.isConnected && (status.textContent = w("Не удалось подготовить открытку. Откройте летопись ещё раз.", "Could not prepare the postcard. Reopen the chronicle to try again."));
  });
}
var campPhotoSubjects = ["stag", "hind", "fawn"], campPhotoNames = { stag: ["Олень", "Stag"], hind: ["Олениха", "Hind"], fawn: ["Оленёнок", "Fawn"] }, campPhotoNotes = {
  stag: ["Поймайте в кадр ветвистые рога.", "Frame the branching antlers."],
  hind: ["Посмотрите на силуэт взрослой оленихи.", "Look for the silhouette of the adult hind."],
  fawn: ["Найдите самого маленького в стаде.", "Find the smallest deer in the herd."]
}, campPhotoBookAward = 900, campPhotoBookCache = /* @__PURE__ */ new WeakMap();
function campPhotoValidImage(image) {
  if (typeof image != "string" || image.length > 64e3 || !image.startsWith("data:image/jpeg;base64,/9j/")) return !1;
  let encoded = image.slice(23);
  if (encoded.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return !1;
  try {
    let data = atob(encoded), byte = (i) => data.charCodeAt(i);
    if (byte(data.length - 2) !== 255 || byte(data.length - 1) !== 217) return !1;
    for (let pos = 2; pos + 9 < data.length; ) {
      if (byte(pos++) !== 255) return !1;
      for (; byte(pos) === 255; ) pos++;
      let mark = byte(pos++), len = 256 * byte(pos) + byte(pos + 1);
      if (len < 2 || pos + len > data.length) return !1;
      if (mark === 192 || mark === 193 || mark === 194) {
        let height = 256 * byte(pos + 3) + byte(pos + 4), width = 256 * byte(pos + 5) + byte(pos + 6);
        return width >= 80 && height >= 60 && width <= 512 && height <= 384;
      }
      if (mark === 218 || mark === 217) return !1;
      pos += len;
    }
  } catch {
  }
  return !1;
}
function campPhotoBookRestore(raw) {
  if (!raw || typeof raw != "object") return null;
  if (campPhotoBookCache.has(raw)) return campPhotoBookCache.get(raw);
  let pictures = {};
  for (let kind of campPhotoSubjects) {
    let p = raw.pictures?.[kind];
    p && Number.isInteger(p.score) && p.score >= 1 && p.score <= 3 && campPhotoValidImage(p.image) && (pictures[kind] = { image: p.image, score: p.score });
  }
  let restored = Object.keys(pictures).length || raw.awarded === !0 ? { pictures, awarded: raw.awarded === !0 } : null;
  return campPhotoBookCache.set(raw, restored), restored && campPhotoBookCache.set(restored, restored), restored;
}
function campPhotoCount(g) {
  return Object.keys(g.campJournal.photoBook?.pictures || {}).length;
}
function campPhotoRecord(g, { kind, image, score } = {}) {
  if (g.campJournal.stamped !== campJournalChapters.length || TrailLogic.get(g)?.stage !== 2 || !TrailLogic.watchNear(g) || !campPhotoSubjects.includes(kind) || !Number.isInteger(score) || score < 1 || score > 3 || !campPhotoValidImage(image)) return !1;
  let current = g.campJournal.photoBook;
  if (current?.pictures[kind]?.score > score) return !1;
  let book = { pictures: { ...current?.pictures, [kind]: { image, score } }, awarded: !!current?.awarded };
  return campPhotoBookCache.set(book, book), g.campJournal.photoBook = book, !0;
}
function campPhotoTakeAward(g) {
  let current = g.campJournal.photoBook;
