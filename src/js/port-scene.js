// Salt Bay · visual assets only. The simulation and save data stay in main.
import {makeForwarders} from "./forwarder.js";
import {haulPose, shoreEdge, terraceStart, padHeight, paintSkidways, underTruck, packStump, ridgeArt, skidStones} from "./skidway.js";
import {tideVertex, tideFragment, WharfTiles} from "./tide.js";
import {cargoHold} from "./stowage.js";
import {seatOperator, buildWinch, paintWinch, loadingRamp, liftTyre, fitLiftWheels} from "./winch.js";
import {paintBeacon} from "./beacon.js";
import {portArrival} from "./rockport.js";
import {portOffice, storehouses, pierPlanks} from "./wharf-yard.js";
import {hullSections, sailingRoute as campPortRoute169} from "./sea-route.js";
import {paintPilot} from "./pilot.js";
import {finishBridge, pierLights, shipPennant} from "./shipyard.js";

export function bindPort({
  CAMP_PORT_BUILD172, CAMP_PORT_ORIGIN160, CampTimberBatch, Fo, Ft, Mc, Nu, T, Zt, _s, bi, boardFinish,
  campCookRod35, campCordonTreeArt202, campCrewAxe, campCrewPlaceTool, campForestFlush203,
  campForestMark203, campNeedleMaterial202, campNeedleStand202, campNorthCone38, campNorthVehicle38,
  campPortApronPath165, campPortCrewEndpoints160, campPortGrovePlans160, campPortLevel172,
  campPortReady160, campRailBuild177, campRailFrames177, campScotsMap240, ce, fc, gn, iA, ke, lt, oi,
  prepareSkidways, qc, rt, vi, vt, wharfFinish, xn, ze, zu
}) {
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
function campPortBlueprintProgress173(s, d) {
  return !s?.works172 || !d ? 0 : s.works172.left > 0 ? 0.48 + 0.52 * (1 - s.works172.left / d.seconds) : 0.48 * s.works172.boards / d.boards;
}
function campPortCrossingPaint172() {
  let b = new CampTimberBatch();
  return campPortCrossingPaint166(b), b.mesh("Rail yard · painted pedestrian crossing");
}
function campPortBlueprint172(root) {
  let v = new rt(), physical = new CampTimberBatch(), ink = new CampTimberBatch();
  v.name = "Чертёж строительства Соляной бухты", v.position.set(34, 0.04, 4.084), root.add(v);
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
function campPortCoastDressing162(coast, woods, shore) {
  for (let sign of [-1, 1])
    for (let i = 0; i < 50; i++) {
      let r = campPortHash160(i, 71 + sign), seed = campPortHash160(i, 141 - sign), z = sign * (7.2 + i * 0.59 + (r - 0.5) * 0.55), x = shore(z) + (0.42 + r * 0.76) * (i % 4 === 0 ? -1 : 1), scale = 0.16 + 0.48 * seed, tint = ["#6a7168", "#81877a", "#969688", "#777c70"][(i + sign + 5) % 4];
      for (let j = 0; j < (i % 7 === 0 ? 3 : 1); j++)
        campNorthCone38(coast, x - j * 0.2, z + j * 0.27, -0.155 + i % 4 * 0.034, scale * (0.37 + r * 0.22), scale * (1 - j * 0.16), tint, seed * 6.28 + j, 7);
    }
  for (let i = 0; i < 250; i++) {
    let a = campPortHash160(i, 63), q = campPortHash160(i, 141), r = campPortHash160(i, 285), x = 2 + a * 56, z = (i % 2 ? -1 : 1) * (11 + 26 * q);
    if (underTruck(x,z) || x > shore(z) - 3 || x > 25 && Math.abs(z) < 25.8 || a > 0.45 && Math.abs(z) < 15.8) continue;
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
    if (!underTruck(x,z) && !((x > 8 && x < 11 || x > 22 && x < 25) && Math.abs(z) < 27))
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
    let z = -D + 2 * D * k / 38, side = terraceStart(z), x = side + (shore(z) - side) * i / 31, distance = shore(z) - x, edge = 1 - clamp(distance / 4.1), damp = (1 - clamp(distance / 1.24)) * 0.58, lane = 1 - clamp((Math.abs(z - campPortRoadCenter163(x)) - 2.08) / 2.4), apron = clamp((x - 27) / 14) * clamp((23 - Math.abs(z)) / 15), timberlip = clamp((Math.abs(z) - 9) / 15) * clamp((30 - x) / 12), relief = (padHeight(x,z)-.025)*clamp(distance/6), dark = mix(forest, color("#565f42"), timberlip * (0.3 + 0.15 * Math.sin(x * 0.72 - z * 0.61))), woodland = mix(color("#8c986f"), dark, clamp((x + 1.4) / 9.5)), c = mix(mix(mix(woodland, yard, Math.max(lane * 0.84, apron)), beach, edge), color("#847d6a"), damp), micro = 0.96 + campPortHash160(i, k) * 0.077;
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
function campPortSea160(x, stage) {
  let g = new ke(), points = [], uv = [], sz = 360;
  for (let [a, b] of [[0, -sz], [260, -sz], [260, sz], [0, -sz], [260, sz], [0, sz]])
    points.push(x + a, -0.158, b), uv.push(a, b);
  g.setAttribute("position", new ce(points, 3)), g.setAttribute("uv", new ce(uv, 2)), g.computeBoundingSphere();
  const uniforms={
    fogColor:{value:new lt()},fogNear:{value:34},fogFar:{value:80},
    tideLight:{value:0},clock160:{value:0},wharf220:{value:0},distantQuay:{value:0},horizonColour:stage.daySky190.uHor,
    keel:{value:new Zt(0,0,1,0)},tender:{value:new Zt(0,0,0,0)},power:{value:0},bearing:{value:new Zt(0,0,0,0)},
    tideNoise:stage.campGround238.districts.districtNoise,
    deep:{value:new lt("#17516a")},surf:{value:new lt("#63b1a1")},sun:{value:new lt("#ffe8bc")}
  };
  const m=new Ft(g,new xn({uniforms,side:oi,fog:true,vertexShader:tideVertex,fragmentShader:tideFragment}));
  return m.name = "Saltwind · layered seawater", m;
}
function campPortShip160(light) {
  let root = new rt(), hull = new CampTimberBatch(), deck = new CampTimberBatch(), cargo = cargoHold(CampTimberBatch,ze,vt,light);
  root.name = "Береговой рейс · лесовоз БЛ-04";
  let sections = hullSections, belts = [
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
  for (let z of [-.78,2.14,-3.62,5.04]) {
    for (let zz of [-.6,.6]) deck.box(0,1.22,z+zz,3.55,.026,.097,"#674835");
    for (let x of [-1.76,1.76]) deck.box(x,1.36,z,.059,.298,1.39,"#4c5852");
  }
  root.add(cargo.mesh);
  let skin = hull.mesh("Vessel · welded hull, boot stripe and rubber fenders");
  const pennant=shipPennant(CampTimberBatch);
  campPortHullCoat168(skin);
  root.add(skin,finishBridge(deck,light,cargo),pennant.mesh);
  return {root,cargo,pennant};
}
var campWheelMesh168;
var campPortSteel168;
var campLiftFar;
function campLiftLevel(lift, distance) {
  const close=distance<22;
  if(lift.close===close) return;
  lift.close=close;
  if(!campLiftFar) {
    const b=new CampTimberBatch();
    for(let x of [-.65,.65]) for(let z of [-.65,.61]) {
      const side=Math.sign(x);
      const pt=(i,d,r)=>[x+side*d,.27+Math.cos(i*.62831853)*r,z+Math.sin(i*.62831853)*r];
      for(let i=0;i<10;i++) {
        b.quad(pt(i,-.14,.29),pt(i,.14,.29),pt(i+1,.14,.29),pt(i+1,-.14,.29),"#242c29",.89+.12*(i%2));
        b.quad(pt(i,.14,.29),pt(i,.145,.16),pt(i+1,.145,.16),pt(i+1,.14,.29),"#414640");
        b.face(pt(0,.18,0),pt(i,.145,.16),pt(i+1,.145,.16),"#988765");
        b.face(pt(0,-.14,0),pt(i+1,-.14,.29),pt(i,-.14,.29),"#323831");
      }
    }
    campLiftFar=b.mesh("Forklift · distant wheel set");
  }
  if(!close && !lift.distant) lift.root.add(lift.distant=campLiftFar.clone());
  if(lift.distant) lift.distant.visible=!close;
  lift.wheels.mesh.visible=close;
}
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
function campPortLift160(heavy = !1,cargo=null) {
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
  seatOperator(body,campCookRod35,heavy);
  root.add(body.mesh("Forklift · steel cage, operator cab and hydraulics"));
  let panels = skin.mesh("Forklift · weathered enamel with rolled edges");
  campPortCoat168(panels), root.add(panels);
  let mast = fork.mesh("Hydraulic forklift carriage · steel forks and backrest");
  root.add(mast);
  let timber = cargo?cargo.bundle():campPortLiftCargo167().clone();
  timber.position.z = cargo?1.727:1.35, mast.add(timber);
  const wheels=fitLiftWheels(root,campWheelMesh168??=liftTyre(CampTimberBatch),ze,vt);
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
    if(n===10 || n===11) continue;
    campPortPallet160(b, x, z, n % 3 === 2 ? 1.84 : 1.68, 1.35);
    for (let k of [-1, 1]) b.box(x + k * 0.65, 0.08, z - 1, 0.58, 0.025, 0.08, "#d0b179");
  }
  for (let [x, z] of [[37, -9.6], [40, -9.6], [43, -9.6], [46, -9.6], [49, -9.6], [51, 10], [54, 10.2], [56, -11]]) {
    b.box(x, 0.07, z, 2.5, 0.1, 2.95, "#8a8172");
    for (let d of [-1, 1]) b.box(x + d * 1.18, 0.15, z, 0.14, 0.18, 2.84, "#736149");
  }
  for (let [x, z] of [[52, -11.5], [56, 10.4], [58, -3.1], [59, 4.55]])
    b.box(x, 0.13, z, 0.34, 0.25, 0.34, "#777665"), b.box(x, 1.94, z, 0.13, 3.84, 0.13, "#605d4a"), b.box(x, 3.73, z - 0.26, 0.098, 0.102, 0.62, "#68634f"), b.box(x, 3.62, z - 0.57, 0.28, 0.1, 0.35, "#eccb83");
  for (let i = 0; i < 9; i++) b.box(44 + i * 1.49, 0.052, -0.97, 0.96, 0.026, 0.09, "#d9bc80");
}
function campPortDecor160(b, W, D, shore, root) {
  let groups = /* @__PURE__ */ new Map();
  for (let x = 1.7; x < W - 2; x += 2.93) for (let z = -D + 2; z < D - 1; z += 2.82) {
    let s = campPortHash160(x, z), j = campPortHash160(z, x), xx2 = x + (s - 0.5) * 1.84, zz = z + (j - 0.5) * 1.74;
    if (underTruck(xx2,zz) || xx2 > shore(zz) - 2.4 || Math.abs(zz) < 9.1 || xx2 > 28 && Math.abs(zz) < 25.9 || xx2 > 3.8 && xx2 < 28 && Math.abs(zz) > 12.7 && Math.abs(zz) < 29.3 || s < 0.21) continue;
    let h = 4.2 + j * 4.85, type = s > 0.31 ? "pine" : "spruce", sector = (zz > 0 ? 1 : 0) + (xx2 > 28 ? 2 : 0), k = type + sector;
    if (groups.has(k) || groups.set(k, { type, rows: [] }), groups.get(k).rows.push({ x: xx2, z: zz, s: h / 4.63, rot: s * 12.7 }), j > 0.3 && campNorthCone38(b, xx2, zz, 0.026, 0.16, 0.36 + j * 0.21, "#6d7357", s * 3, 7), s > 0.55) {
      let r = 0.34 + s * 0.38;
      campNorthCone38(b, xx2 - 0.21, zz + 0.44, 0.035, 0.29, r, "#677456", s, 6), campNorthCone38(b, xx2 + 0.52, zz - 0.29, 0.032, 0.15, 0.26, "#7b7860", s * 2, 6);
    }
  }
  for (let [k, { type, rows }] of groups) {
    const stand=campNeedleStand202(rows,"Saltwind native "+k,type);
    stand.userData.coastTree=type;
    root.add(stand);
  }
  for (let i = 0; i < 126; i++) {
    let x = 0.5 + W * campPortHash160(i, 4), z = D * (campPortHash160(i, 11) * 2 - 1);
    if (underTruck(x,z) || x > shore(z) + 0.36 || Math.abs(z) < 4.95 || x > 32 && Math.abs(z) < 22) continue;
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
  sh2.wheels.spin(Math.hypot(x-52.73,z+.84)/.293);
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
  let W = 62, D = 38, shore = shoreEdge;
  campPortLand160(main, W, D, shore), campPortApproach163(main), campPortDecor160(woods, W, D, shore, root), campPortCoastDressing162(coast, woods, shore), campPortEdgeNature165(coast, woods, shore);
  for (let i = 0; i < 34; i++) {
    let m = 1 + i * 0.896, sz = (i % 2 ? 1 : -1) * (D - 1.4 - m % 24), x = shore(sz) + 0.37 + campPortHash160(i, 58) * 0.42, rr2 = 0.29 + campPortHash160(i, 91) * 0.62;
    campNorthCone38(coast, x, sz, -0.2, rr2 * 0.73, rr2, i % 3 ? "#7d7a69" : "#979084", i * 0.37, 6), i % 4 === 0 && campNorthCone38(coast, x - 0.35, sz + 0.28, -0.04, rr2 * 0.58, rr2 * 0.77, "#888979", i * 0.3, 6);
  }
  ridgeArt(woods,campPortHash160);
  skidStones(woods,campPortHash160);
  let ground = main.mesh("Sea terrace terrain · sand and gravel");
  ground.castShadow = !1, campPortGroundShade160(ground.material), root.add(ground), campPortTiles178(root, woods, "Saltwind forest · mossy stems and rocks", [29], [-12, 12], !0), campPortTiles178(root, coast, "Wharf deck · timbers and mooring cleats", [], [-12, 12], !0);
  let sea = campPortSea160(59.5, stage);
  root.add(sea);
  let blueprint172 = campPortBlueprint172(root);
  pier172.name = "Wharf · built stage 1", rail172.name = "Rail terminal · built stage 2", groves172.name = "Logging base · built stage 3";
  let view = { light:stage.campGround238.material.userData.rangerLight, pier172, rail172, groves172, blueprint172, portPose169: {}, root, origin, sea, stock: [], groves: campPortGroveMeshes160(root), actors: /* @__PURE__ */ new Map(), quiet: matchMedia("(prefers-reduced-motion: reduce)"), low: (x) => Math.max(0, Math.min(1, x)) };
  view.haulers=Array.from({length:4},()=>new Zt(-300,-300,0,1));
  view.timber=Array.from({length:4},()=>new Zt(0,0,0,0));
  view.liftShadow={value:new Zt(-300,-300,0,0)};
  view.planks=boardFinish(stage);
  view.gravel=wharfFinish(stage,"assets/world/yard-gravel-v1.webp",384,"Saltwind · gravel grit");
  view.siteArt={Batch:CampTimberBatch,rod:campCookRod35,pallet:campPortPallet160};
  view.lightParts={Group:rt,Shader:xn,additive:Fo,doubleSide:oi};
  prepareSkidways().then(data=>{
    if(!data) return;
    const roads=new Nu(new Uint8Array(data),480,512,vi,gn);
    roads.name="Saltwind · gravel, tyre tracks, still water";
    roads.magFilter=roads.minFilter=bi;
    roads.needsUpdate=true;
    paintSkidways(ground.material,stage,roads,view.haulers,view.gravel,view.liftShadow,view.timber);
    ground.material.needsUpdate=true;
    view.roads=roads;
  });
  view.tiles=new WharfTiles();
  view.tiles.track(ground);
  view.coastalStands=[];
  view.office=portOffice(view,view.siteArt);
  root.traverse(mesh=>{
    if(mesh.isMesh && mesh.userData.portTile178) view.tiles.track(mesh);
    if(mesh.isInstancedMesh && mesh.userData.coastTree) {
      stage.batches.track(mesh,.48,true,true);
      view.coastalStands.push(mesh);
    }
  });
  for(const grove of view.groves) {
    // Native spruce and pine were already registered by the traversal.
    if(!grove.standing.userData.coastTree) stage.batches.track(grove.standing,.48,true,true);
    stage.batches.track(grove.down);
  }
  return stage.campPortView160 = view, view;
}
var CAMP_PORT_PILES177 = [0, 125, 500, 1350, 3e3];
function campPortWharf177(v) {
  if (v.ship) return;
  let pier172 = v.pier172, yard = new CampTimberBatch(), dock = new CampTimberBatch();
  campPortPier160(dock), campPortQuay160(yard);
  loadingRamp(dock);
  const stores=storehouses(v,v.siteArt);
  pier172.add(stores);
  v.tiles.track(stores,3.54);
  for (let [x, z] of [[56, -1.102], [58.5, -1.411], [50, 5.65], [53, 6.62], [56, 7.55], [29.7, -10.16], [32.03, -10.18], [28, -33], [25, 33], [48, 24]])
    campPortPallet160(yard, x, z, 1.68, 1.39), campPortTimber160(yard, x, z, 3, 2.36, 0.188);
  campPortTiles178(pier172, yard, "Receiving yard · warehouses, pallets and crane", [39], [-8, 12], !0);
  const planks=pierPlanks(pierLights(dock,v.light),v.planks,v.liftShadow);
  pier172.add(planks);
  v.tiles.track(planks,1.92);
  pier172.traverse(mesh=>{
    if(mesh.isMesh && mesh.userData.portTile178) v.tiles.track(mesh);
  });
  let ship = campPortShip160(v.light), lift = campPortLift160(!1,ship.cargo);
  pier172.add(ship.root, lift.root);
  let stock = [];
  for (let [i, x] of [44.1, 46.95, 49.75, 52.65, 55.5].entries()) {
    let batch = new CampTimberBatch();
    campPortTimber160(batch, x, 8.85, 3, 2.85, 0.192);
    let mesh = batch.mesh("Live export timber pile " + (i + 1));
    pier172.add(mesh), stock.push(mesh);
    v.tiles.track(mesh,2.1);
  }
  let crane = buildWinch({Group:rt,...v.siteArt},v.light);
  crane.payload = ship.cargo.bundle(), crane.root.add(crane.payload), pier172.add(crane.root);
  let lines169 = [campPortRope169(), campPortRope169()];
  pier172.add(campPortMoorPosts169(), ...lines169.map((r) => r.m)), Object.assign(v, { ship, lift, crane, stock, lines169 });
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
  rail172.traverse(mesh=>{
    if(mesh.isMesh && mesh.name.startsWith("Saltwind rail")) v.tiles.track(mesh);
  });
  let train = campNorthVehicle38(!0), wagonA = campNorthVehicle38(!0, !0), wagonB = campNorthVehicle38(!0, !0);
  rail172.add(train.root, wagonA.root, wagonB.root);
  let railGantry = campPortRailGantry164(), receivingApron = campPortApronView165();
  rail172.add(railGantry.root, receivingApron.root), Object.assign(v, { train, wagons: [wagonA, wagonB], railGantry, receivingApron });
}
function campPortBase177(v) {
  if (v.groves172.children.length) return;
  const shed=storehouses(v,v.siteArt,false);
  v.groves172.add(shed);
  v.tiles.track(shed);
}
function campPortWorkerPaint160(stage, g, v, c, index, dt) {
  const mechanized=g.expedition?.kits.tractor>0;
  let p = c?.hired ? { ...c, x: c.x + v.origin.x, z: c.z + v.origin.z } : null;
  if(mechanized && p && p.phase!=="cut") {
    const actor=v.actors.get(index);
    if(actor) {
      actor.root.visible=actor.carrier.visible=false;
      if(actor.rig) actor.rig.axe.visible=false;
    }
    return;
  }
  if (!Number.isFinite(p?.x) || !Number.isFinite(p?.z)) return;
  let hero = g.seaView?.vehicle>=0 ? stage.camLook : g.world.hero, d = Math.hypot(hero.x - p.x, hero.z - p.z), actor = v.actors.get(index);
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
  let state = game.port160, hero = game.world.hero, origin = CAMP_PORT_ORIGIN160, near = game.seaView?.offshore || hero.x > origin.x - 48 && hero.x < origin.x + 122 && Math.abs(hero.z - origin.z) < 88, unlocked = campPortReady160(game), view = stage.campPortView160 || (near && unlocked ? campPortView160(stage, game) : null);
  if (!view) return;
  if (view.root.visible = !!(near && unlocked), !view.root.visible) {
    for (let a of view.actors.values())
      a.root.visible = !1, a.rig && (a.rig.axe.visible = !1);
    return;
  }
  let low = view.low, quiet = view.quiet.matches, clock = quiet ? 0 : game.time;
  view.sea.material.uniforms.clock160.value = clock;
  view.sea.material.uniforms.tideLight.value=stage.night190||0;
  let level172 = campPortLevel172(state), plan172 = CAMP_PORT_BUILD172[level172];
  if (level172 >= 1 && !view.ship && campPortWharf177(view), level172 >= 2 && !view.train && campPortRail177(view), level172 >= 3 && !view.groves172.children.length && campPortBase177(view), view.pier172.visible = level172 >= 1, view.sea.material.uniforms.wharf220.value = level172 >= 1 ? 1 : 0, view.rail172.visible = level172 >= 2, view.groves172.visible = level172 >= 3, campPortBlueprintPaint172(view.blueprint172, level172, campPortBlueprintProgress173(state, plan172), clock), level172 >= 1) {
    campPortShipPaint169(view, state, clock);
    paintPilot(view,state,game.expedition,clock,view.lightParts);
    paintWinch(view,state,game.expedition?.kits.crane||0);
    paintBeacon(view,game.expedition?.kits.beacon,game.expedition?.repeat,clock,view.lightParts);
    const crossing=!!game.seaView?.sailing;
    if(crossing!==view.farShore) {
      view.farShore=crossing;
      for(const stand of view.coastalStands) {
        // Keep the conservative near-tree bounds for both cameras.
        stand.geometry=campCordonTreeArt202(stand.userData.coastTree,crossing);
      }
    }
    view.sea.material.uniforms.distantQuay.value=crossing?1:0;
    if(crossing && !view.arrival) {
      view.arrival=portArrival(view,{Group:rt,Batch:CampTimberBatch,rod:campCookRod35,Matrix:vt,Instances:ze});
    }
    if(view.arrival) {
      if(crossing) view.arrival.paint(view.portPose169,state.order,state.last);
      else view.arrival.group.visible=false;
    }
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
  if(view.lift) {
    const x=stage.camLook.x-origin.x,z=stage.camLook.z-origin.z;
    const at=lift=>Math.hypot(x-lift.root.position.x,z-lift.root.position.z);
    campLiftLevel(view.lift,at(view.lift));
    if(view.receivingApron) campLiftLevel(view.receivingApron.shuttle,at(view.receivingApron.shuttle));
  }
  const kit=game.expedition?.kits.tractor||0;
  for(let i=0;i<state.crews.length;i++) {
    const w=state.crews[i], vector=view.haulers[i], timber=view.timber[i];
    timber.w=0;
    if(!w.hired || !kit) vector.set(-300,-300,0,1);
    else {
      const t=haulPose(w,i);
      vector.set(t.x,t.z,Math.sin(t.yaw),Math.cos(t.yaw));
      const d=Math.hypot(stage.camLook.x-origin.x-t.x,stage.camLook.z-origin.z-t.z);
      if(d<40) {
        view.factory??=makeForwarders({Batch:CampTimberBatch,Group:rt,Instances:ze,Matrix:vt,rod:campCookRod35,
          prism:campPortPrism168,Bone:zu,Skeleton:qc,Skin:Mc,Joints:fc,Attr:ce,timber:campScotsMap240()},view.light);
        view.fleet??=[];
        if(!view.fleet[i]) {
          view.fleet[i]=view.factory(i);
          view.pier172.add(view.fleet[i].root);
        }
        view.fleet[i].paint(t,w,kit,d,quiet,stage.woodlandFX,origin,view.roads?.image.data,timber);
        continue;
      }
    }
    if(view.fleet?.[i]) view.fleet[i].root.visible=false;
  }
  let warehouse = state?.stock ?? 0;
  view.stock.forEach((m, i) => m.visible = warehouse > CAMP_PORT_PILES177[i]), campPortGrovePaint160(view, state);
  for (let i = 0; i < (state?.crews?.length ?? 0); i++) campPortWorkerPaint160(stage, game, view, state.crews[i], i, Math.min(0.12, dt || 0.016));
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
    packStump(stump,i);
    let native = i === 0 || i === 3, type = i === 0 ? "pine" : "spruce", m = native ? { geometry: campCordonTreeArt202(type), material: campNeedleMaterial202() } : model.mesh(d.name), p = stump.mesh(d.name + " · stumps"), standing = new ze(m.geometry, m.material, n), down = new ze(p.geometry, p.material, n);
    if(native) standing.userData.coastTree=type;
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
function campPortLerp167(a, b, t) {
  return a + (b - a) * t;
}
var CAMP_PORT_PIER_LINK169 = [[75.55, 0.48, -2.28], [75.55, 0.48, 2.28]];
var CAMP_PORT_DECK_LINK169 = [[-1.62, 1.51, -7.24], [-1.83, 1.51, 6.62]];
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
  const chartered=!!s && s.largest>=10000;
  if(v.flagClock!==clock || v.chartered!==chartered) {
    v.flagClock=clock;v.chartered=chartered;v.ship.pennant.paint(clock,chartered);
  }
  const sea=v.sea.material.uniforms;
  sea.keel.value.set(pose.x-59.5,pose.z,Math.cos(pose.yaw),-Math.sin(pose.yaw));
  sea.power.value=brew;
}
return campPortPaint160;
}
