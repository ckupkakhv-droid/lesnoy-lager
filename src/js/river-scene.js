// The river, settlement, harbor and wharf share their own geometry and
// animation helpers. Production, transport and save data live in the game.
import { villageShadows, riverLandings, settlementDock, districtSoil, districtTextures } from "./districts.js";

export function bindRiver({
  CampPlankStack50, CampTimberBatch, Ee, EstateSceneGroup, Ft, HarborLogic, Ji, Js, Ke, Kl, Kr, Mi,
  Nq, Ri, RiverLogic, SettlementLogic, T, TrailLogic, Ue, WharfLogic, Xe, Xn, Ye, Yi, Zi, _n, _s,
  a1, campBirchRand204, campCoalApron240, campCookRod35, campCordonMap200, campCordonTreeArt202,
  campDecorOutsideWay185, campDepotFinish223, campDepotState38, campDrawRange67, campDressCrew,
  campFloorSeed175, campIronOffer, campIronYard, campMeatGround228, campNeedleMaterial202,
  campNeedleStand202, campSpinningFoot234, campTanneryBatch236, campTintChair38, campWaterBind76,
  campWaterGLSL76, campWaterTick76, ce, estateArea, estateBufferStake, estateCartLine,
  estateCartRig, estateRiverPlan, estateRollCart, estateRouteLength, estateTransferBusy,
  estateTransferUnload, ferryPose, it, ke, llCorridorGround200, lt, oi, pn, re, riverArmPair,
  riverEase, riverGrip, rt, se, ui, vt, we, ze
}) {
function campCordonSpruces186(root) {
  let main = new CampTimberBatch(), rim = new CampTimberBatch(), specimens = [
    [-47.3, -21, 2.55, 0.82, 0.6],
    [-46.6, -23.5, 3.9, 1.18, 2.1],
    [-41.28, -17.5, 3.13, 0.74, 1.85, 1, -41.7],
    [-38.8, -18, 3.84, 1.06, 4.21, 1]
  ], greens = ["#334f32", "#3a5936", "#456439", "#536f42", "#5b7747", "#69824e", "#45643c"];
  for (let [x, z, h, w, base, compact, seed] of specimens) {
    let rng = campFloorSeed175("west-fir186" + (seed ?? x)), tip = [x + 0.09, h, z - 0.035];
    campCookRod35(main, [x, 0.013, z], tip, h * 0.034, h * 4e-3, "#70553c", 8);
    for (let layer = 0; layer < 8; layer++) {
      let s = 0.2 + layer * 0.096, Y = h * s, r = w * (1 - s) ** 0.92 * 1.32, n = compact ? layer < 5 ? 6 : 5 : layer < 5 ? 8 : 6;
      for (let j = 0; j < n; j++) {
        let spray2 = function(P, W, Q, R, S, col) {
          rim.face(P, W, Q, greens[col], 0.91), rim.face(P, Q, R, greens[col], 1.03), rim.face(W, S, Q, greens[Math.min(6, col + 1)], 1.1), rim.face(Q, S, R, greens[col], 1.08);
        };
        var spray = spray2;
        let theta = base + j * 6.2831853 / n + layer * 1.11 + (rng() - 0.5) * 0.38, dx2 = Math.cos(theta), dz = Math.sin(theta), len = r * (0.76 + rng() * 0.4), pitch = (layer < 4 ? -0.19 : -0.11) * len, at = (t, l, y = 0) => [x + 0.09 * s + dx2 * len * t - dz * len * l, Y + pitch * t + y, z - 0.035 * s + dz * len * t + dx2 * len * l], atTwig = (t, side, progress, l, y) => at(t + progress * 0.28, side * progress * l, y - progress * len * 0.12);
        layer < (compact ? 2 : 4) && campCookRod35(main, at(0.06, 0), at(0.77, 0), r * 0.031, r * 5e-3, "#565039", compact ? 4 : 5);
        for (let k = 0; k < (compact ? 3 : 5); k++) {
          let t = 0.15 + k * (compact ? 0.208 : 0.145), l = (0.18 - 0.075 * k / 4) * (0.86 + rng() * 0.31);
          for (let side of [-1, 1]) {
            let end = atTwig(t, side, 1, l, 0.018), near = at(t - 0.07, side * 0.024, 0), high = atTwig(t + 0.045, side, 0.51, l, len * 0.096), ear = atTwig(t - 0.09, side, 0.69, l * 1.04, 7e-3), low = at(t + 0.13, side * 0.04, -0.034);
            spray2(near, ear, high, low, end, (k + layer + (side > 0 ? 1 : 0)) % 4 + 1);
          }
        }
        spray2(at(0.33, 0), at(0.69, -0.128, -0.018), at(0.76, 0, 0.095 * len), at(0.71, 0.132, -0.014), at(1.13, 0), 4), spray2(at(0.02, 0, -0.055), at(0.39, -0.21), at(0.45, 0, len * 0.18), at(0.39, 0.22), at(0.8, 0, -0.1), 1 + (j + layer) % 3);
      }
    }
    for (let i = 0; i < 7; i++) {
      let a = i * 0.896 + base, c = Math.cos(a), s = Math.sin(a);
      rim.face([x, h - 0.47, z], [x + c * 0.15, h - 0.37, z + s * 0.15], tip, greens[4 + i % 2]), rim.face([x, h - 0.49, z], [x + c * 0.15, h - 0.37, z + s * 0.15], [x + Math.cos(a + 0.8) * 0.13, h - 0.4, z + Math.sin(a + 0.8) * 0.13], greens[2 + i % 2]);
    }
  }
  let trunks = main.mesh("cordon-spruce-trunks186"), needles = rim.mesh("cordon-spruce-boughs186"), mat = needles.material, clock = { value: 0 }, motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  mat.customProgramCacheKey = () => "cordon-needles-wind186", mat.onBeforeCompile = (s) => {
    s.uniforms.cordonWind186 = clock, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
uniform float cordonWind186;`).replace("#include <begin_vertex>", `#include <begin_vertex>
    float wave=sin(cordonWind186*1.18+position.x*.47+position.z*.23);
    float breeze=sin(cordonWind186*.57+position.z*.35);
    float bend=clamp(position.y*.28,0.,1.); bend*=bend;
    transformed.x+=bend*(.023*wave+.024*breeze);
    transformed.z+=bend*.021*breeze;`);
  }, needles.onBeforeRender = () => {
    clock.value = motion.matches ? 0 : performance.now() * 1e-3;
  }, root.add(trunks, needles);
}
function campIronMarket(view) {
  if (view.ironShelter) return;
  let stand = new CampTimberBatch(), awning = new CampTimberBatch();
  for (let x of [-0.82, 0.82]) for (let z of [-0.48, 0.48])
    stand.box(x, 0.87, z, 0.095, 1.74, 0.095, "#8b694f"), stand.box(x, 0.24, z, 0.107, 0.11, 0.107, "#455551");
  for (let i = 0; i < 7; i++) stand.box(-0.81 + i * 0.27, 0.52, 0.03, 0.26, 0.08, 1.13, i % 2 ? "#a77a51" : "#c49765");
  stand.box(0, 0.43, 0.55, 1.74, 0.13, 0.07, "#775740");
  for (let z of [-0.3, -0.18, -0.06]) stand.box(-0.48, 0.665, z, 0.57, 0.17, 0.115, "#718684");
  stand.box(-0.48, 0.785, -0.17, 0.46, 0.094, 0.132, "#9caaa0");
  for (let i = 0; i < 5; i++) stand.box(0.44, 0.73, -0.17 + i * 0.085, 0.54, 0.37, 0.078, i % 2 ? "#9f774f" : "#ad855e");
  for (let x of [0.26, 0.62]) stand.box(x, 0.73, 0.023, 0.045, 0.38, 0.013, "#4d5e5b");
  stand.box(0.4, 0.94, -0.1, 0.53, 0.05, 0.43, "#b78b5b");
  let colors = ["#537878", "#567b78", "#d4be88", "#648480", "#d8c38f", "#5d807e", "#557775"], edge = -1.05;
  for (let i = 0; i < colors.length; i++) {
    let x = edge + i * 0.3, r = x + 0.3, c = colors[i];
    awning.quad([x, 1.76, -0.64], [x, 1.98, -0.03], [r, 1.98, -0.03], [r, 1.76, -0.64], c), awning.quad([x, 1.98, -0.03], [x, 1.73, 0.67], [r, 1.73, 0.67], [r, 1.98, -0.03], c), awning.quad([x, 1.73, 0.67], [x, 1.64, 0.67], [r, 1.64, 0.67], [r, 1.73, 0.67], c, 0.9), awning.face([x, 1.64, 0.67], [x + 0.15, 1.58, 0.67], [r, 1.64, 0.67], c, 0.9);
  }
  let group = new rt();
  group.name = "iron-carrier-stall", group.add(stand.mesh("fittings-counter"), awning.mesh("striped-traders-awning")), group.position.set(campIronYard.x + 1.1, 0.02, campIronYard.z - 0.84), group.rotation.y = -0.29, view.yard.add(group), view.ironShelter = group;
}
function riverOakStock(batch, part) {
  if (part === "frame") {
    for (let x of [-0.58, 0.58]) for (let z3 of [-0.264, 0.264]) {
      let quad = (w3, d, y) => [[x - w3, y, z3 - d], [x - w3, y, z3 + d], [x + w3, y, z3 + d], [x + w3, y, z3 - d]], lo2 = quad(0.047, 0.045, 0.018), hi2 = quad(0.067, 0.061, 0.646);
      for (let i = 0; i < 4; i++) batch.quad(lo2[i], hi2[i], hi2[(i + 1) % 4], lo2[(i + 1) % 4], i % 2 ? "#9b623e" : "#845635");
      batch.box(x, 0.122, z3, 0.105, 0.038, 0.102, "#755036"), batch.box(x, 0.562, z3, 0.136, 0.035, 0.126, "#c48e53");
    }
    for (let z3 of [-0.266, 0.266]) {
      batch.box(0, 0.575, z3, 1.18, 0.15, 0.074, "#aa784a"), batch.box(0, 0.511, z3, 1.08, 0.018, 0.084, "#c1995e");
      for (let x of [-0.495, 0.495]) batch.box(x, 0.581, z3 + Math.sign(z3) * 0.041, 0.042, 0.038, 0.014, "#644c35");
    }
    for (let x of [-0.582, 0.582])
      batch.box(x, 0.582, 0, 0.074, 0.138, 0.51, "#94623f"), batch.box(x, 0.208, 0, 0.07, 0.06, 0.545, "#93613d");
    batch.box(0, 0.23, 0, 1.24, 0.077, 0.06, "#ab7648");
    for (let x of [-0.638, 0.638]) batch.box(x, 0.231, 0, 0.027, 0.108, 0.066, "#6e4a31");
    return;
  }
  if (part === "cleats") {
    for (let x of [-0.6, 0.6]) for (let z3 of [-0.288, 0.288])
      batch.box(x, 0.71, z3, 0.036, 6e-3, 0.036, "#8a603a");
    for (let x of [-0.58, 0.58])
      batch.box(x, 0.603, 0.307, 0.084, 0.081, 0.018, "#546258"), batch.box(x, 0.602, 0.318, 0.027, 0.022, 9e-3, "#e3bb75");
    return;
  }
  let z = part === "near" ? 0.173 : -0.173, w = 0.346, edge = z > 0 ? 1 : -1;
  batch.box(0, 0.673, z, 1.51, 0.067, w - 5e-3, z > 0 ? "#cc9656" : "#d9ad6b"), batch.box(0, 0.638, z + edge * (w * 0.5 - 0.014), 1.485, 0.019, 0.016, "#985d36");
  let pal = z > 0 ? ["#c68b50", "#b47b45", "#dcad71"] : ["#c8955d", "#caa16a", "#e4bd82"];
  for (let i = 0; i < 9; i++) {
    let x = -0.655 + i % 3 * 0.44 + 0.062 * Math.sin(i * 7.2 + z), p = z + w * (i % 4 - 1.5) * 0.13;
    batch.quad([x, 0.7077, p], [x + 0.071, 0.7077, p - 7e-3], [x + 0.18, 0.7077, p + 4e-3], [x + 0.12, 0.7077, p + 8e-3], pal[i % 3]);
  }
  for (let x of [-0.746, 0.746]) for (let i = 0; i < 3; i++) {
    let p = z + (i - 1) * 0.074;
    batch.box(x, 0.675, p, 0.016, 0.027, 9e-3, "#af7949", 0.08);
  }
}
function riverTablePreview() {
  let b = new CampTimberBatch();
  for (let key of ["frame", "near", "far", "cleats"]) riverOakStock(b, key);
  return b.mesh("waxed-oak-table");
}
function riverWorkJig() {
  let root = new rt(), fixed = new CampTimberBatch(), plane = new CampTimberBatch(), clamp = new CampTimberBatch();
  root.name = "carpenters-assembly-apron";
  for (let x of [-0.58, 0.58]) {
    fixed.box(x, 0.052, 0, 0.188, 0.092, 1.04, "#805938");
    for (let z of [-0.45, 0.45]) fixed.box(x, 0.085, z, 0.191, 0.038, 0.057, "#5b6658");
  }
  for (let x of [-0.89, 0.86])
    fixed.box(x, 0.32, -0.47, 0.1, 0.64, 0.1, "#a4774a"), fixed.box(x, 0.082, -0.47, 0.15, 0.16, 0.14, "#817b66");
  fixed.box(-0.015, 0.592, -0.465, 1.85, 0.15, 0.1, "#536d61"), fixed.box(-0.015, 0.69, -0.47, 1.94, 0.065, 0.17, "#d2a468"), fixed.box(-0.52, 0.465, -0.39, 0.039, 0.34, 0.036, "#e8bb7e", -0.13), fixed.box(-0.492, 0.335, -0.391, 0.18, 0.093, 0.088, "#7e5b40", -0.13), fixed.box(-0.12, 0.485, -0.39, 0.038, 0.252, 0.025, "#cfa561", 0.19), fixed.box(-0.178, 0.37, -0.39, 0.144, 0.042, 0.025, "#d7b477", 0.19), fixed.box(0.255, 0.458, -0.39, 0.11, 0.181, 0.021, "#8b9c94", -0.1), fixed.box(0.221, 0.583, -0.387, 0.06, 0.092, 0.045, "#8c6240", -0.1);
  let post = -2.38, back = -0.1;
  fixed.box(post, 0.63, back, 0.1, 1.26, 0.1, "#80583a"), fixed.box(post - 0.14, 1.2, back, 0.45, 0.084, 0.085, "#ac8556");
  for (let dx2 of [-0.3, -0.07]) fixed.box(post + dx2, 1.095, back, 0.024, 0.137, 0.026, "#69756a");
  fixed.box(post - 0.17, 0.927, back, 0.54, 0.302, 0.066, "#536d60"), fixed.box(post - 0.17, 1.086, back, 0.56, 0.026, 0.079, "#d0ac71"), fixed.box(post - 0.17, 0.766, back, 0.56, 0.026, 0.079, "#b58c56"), fixed.box(post - 0.17, 0.955, back + 0.04, 0.3, 0.038, 0.015, "#f3d496");
  for (let dx2 of [-0.28, -0.055]) fixed.box(post + dx2, 0.899, back + 0.04, 0.03, 0.084, 0.016, "#f0ce88");
  let guide = fixed.mesh("jig-and-tool-rail");
  root.add(guide);
  let work = new rt();
  work.name = "oak-table-in-progress", work.position.y = 0.1, root.add(work);
  let parts = {};
  for (let key of ["frame", "far", "near", "cleats"]) {
    let b = new CampTimberBatch();
    riverOakStock(b, key);
    let mesh = b.mesh("oak-" + key);
    work.add(mesh), parts[key] = mesh;
  }
  plane.box(0, 0.017, 0, 0.218, 0.034, 0.122, "#444e49"), plane.box(-0.013, 0.045, 0, 0.19, 0.046, 0.108, "#586e62"), plane.box(-0.064, 0.084, 0, 0.044, 0.068, 0.055, "#ba8b4c", -0.3), plane.box(0.049, 0.09, 0, 0.048, 0.087, 0.079, "#8a5536", 0.32), plane.box(0.037, 0.133, 0, 0.066, 0.028, 0.086, "#ad7346", 0.26), plane.box(-0.013, 0.088, 0, 0.023, 0.086, 0.086, "#c4c9b7", -0.35);
  let tool = plane.mesh("cabinet-plane");
  root.add(tool), clamp.box(0, 0, 0, 0.044, 0.054, 0.85, "#63736b");
  for (let z of [-0.383, 0.383])
    clamp.box(0, 0.035, z, 0.092, 0.137, 0.05, "#95693e"), clamp.box(0, 0.087, z * 0.91, 0.094, 0.051, 0.066, "#c5a475");
  let jaws = clamp.mesh("sash-clamp");
  jaws.position.set(-0.51, 0.745, 0), root.add(jaws);
  let shavings = new CampTimberBatch();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) {
    let t = j * 0.69, k = (j + 1) * 0.69, rad = 0.024 + i * 2e-3, x = (i - 1.5) * 0.092, pos = (a, side) => [x + a * 6e-3 + rad * Math.cos(a), rad + rad * Math.sin(a), i % 2 * 0.07 + side * 0.012];
    shavings.quad(pos(t, -1), pos(k, -1), pos(k, 1), pos(t, 1), i % 2 ? "#d7a265" : "#f0cb86");
  }
  let curls = shavings.mesh("plane-shavings");
  return curls.castShadow = !1, root.add(curls), root.position.set(-34.65, 0, -29.82), { root, work, parts, tool, jaws, curls, previous: -1, active: !1 };
}
function riverSawHorse() {
  let root = new rt(), fixed = new CampTimberBatch();
  for (let x of [-0.58, 0.58]) {
    for (let z of [-0.19, 0.19]) fixed.box(x, 0.26, z, 0.122, 0.52, 0.118, "#7b5138");
    fixed.box(x, 0.47, 0, 0.162, 0.115, 0.569, "#b88c57"), fixed.box(x, 0.244, 0, 0.09, 0.067, 0.431, "#9e744c");
    for (let z of [-0.23, 0.23]) fixed.box(x, 0.48, z, 0.1, 0.077, 0.055, "#68756b");
  }
  fixed.box(0, 0.27, 0, 1.36, 0.084, 0.095, "#906644");
  for (let x of [0.82, 1.73]) fixed.box(x, 0.052, -0.71, 0.11, 0.095, 0.51, "#8f7150");
  fixed.box(1.277, 0.09, -0.952, 1.42, 0.123, 0.055, "#806446");
  let holder = fixed.mesh("receiving-trestles");
  root.add(holder);
  let stored = new CampTimberBatch(), ranges = [0];
  for (let i = 0; i < 6; i++) {
    let y = 0.153 + Math.floor(i / 2) * 0.105, z = -0.84 + i % 2 * 0.156, x = 1.29 + i % 3 * 0.033;
    stored.box(x, y, z, 1.41, 0.1, 0.14, i % 2 ? "#bd8c59" : "#cb9e6b"), stored.box(x - 0.708, y, z, 0.012, 0.086, 0.125, "#d5b57c"), stored.box(x - 0.716, y, z, 0.01, 0.03, 0.053, "#b59060"), ranges.push(stored.ps.length / 3);
  }
  let stack = stored.mesh("beams-in-stock");
  stack.geometry.setDrawRange(0, 0), root.add(stack);
  let billet = new CampTimberBatch(), section = (x, r, i) => {
    let a = Math.PI * 2 * i / 9;
    return [x, r * Math.cos(a), r * Math.sin(a)];
  }, bark = ["#755136", "#89603e", "#936945", "#654a34", "#7a5336", "#94653f", "#8d6745", "#745336", "#a17448"];
  for (let i = 0; i < 9; i++) {
    billet.quad(section(-0.86, 0.135, i), section(-0.86, 0.135, i + 1), section(0.86, 0.135, i + 1), section(0.86, 0.135, i), bark[i]);
    for (let side of [-1, 1]) {
      let x = side * 0.864;
      billet.face([x, 0, 0], section(x, 0.133, i), section(x, 0.133, i + 1), "#d9ad72"), billet.face([side * 0.866, 0, 0], section(side * 0.866, 0.06, i), section(side * 0.866, 0.06, i + 1), "#c08c55");
    }
  }
  let log = billet.mesh("larch-billet");
  log.position.y = 0.665, root.add(log);
  let wood = new CampTimberBatch();
  wood.box(0, 0, 0, 1.72, 0.104, 0.224, "#be915d"), wood.box(0, 0.108, 0, 1.72, 0.096, 0.22, "#cda779");
  let boards = wood.mesh("paired-saw-stock");
  boards.position.y = 0.59, root.add(boards);
  let saw = new CampTimberBatch();
  saw.quad([-0.04, -0.17, -0.011], [0.15, -0.16, -0.011], [0.23, 0.13, -0.011], [0.08, 0.165, -0.011], "#aab5ad");
  for (let i = 0; i < 7; i++) {
    let y = i * 0.04 - 0.163, x = 0.15 + (y + 0.163) * 0.277;
    saw.face([x, y, -0.011], [x + 0.028, y + 0.014, -0.011], [x + 9e-3, y + 0.034, -0.011], "#7b8b87");
  }
  saw.box(0.146, 0.156, -8e-3, 0.174, 0.036, 0.049, "#a97543", -0.13), saw.box(0.222, 0.196, -8e-3, 0.036, 0.112, 0.05, "#b48b51", -0.25), saw.box(0.159, 0.244, -8e-3, 0.178, 0.043, 0.05, "#bc9054", -0.13), saw.box(0.087, 0.207, -8e-3, 0.036, 0.105, 0.05, "#92673d", -0.13);
  let blade = saw.mesh("panel-saw");
  return blade.rotation.y = Math.PI / 2, root.add(blade), root.name = "river-saw-trestles", root.position.set(-31.25, 0, -28.49), { root, log, boards, blade, stack, ranges };
}
function riverHitch(withTable = !0) {
  let root = new rt(), deck = new CampTimberBatch();
  root.name = "oak-table-handcart";
  for (let x of [-0.33, 0.33]) {
    deck.box(x, 0.273, -0.035, 0.065, 0.085, 1.28, "#785437");
    let a = [x, 0.28, 0.42], b = [x * 0.73, 0.66, 1.03], beam = (side, y, z) => [side, y, z];
    for (let sign of [-1, 1]) deck.quad(beam(a[0] + sign * 0.031, a[1] - 0.029, a[2]), beam(b[0] + sign * 0.031, b[1] - 0.029, b[2]), beam(b[0] + sign * 0.031, b[1] + 0.029, b[2]), beam(a[0] + sign * 0.031, a[1] + 0.029, a[2]), "#a2764e");
    deck.quad([a[0] - 0.032, a[1] + 0.029, a[2]], [b[0] - 0.032, b[1] + 0.029, b[2]], [b[0] + 0.032, b[1] + 0.029, b[2]], [a[0] + 0.032, a[1] + 0.029, a[2]], "#bf965e"), deck.box(x * 0.73, 0.661, 1.045, 0.078, 0.064, 0.139, "#78583a");
  }
  for (let i = 0; i < 9; i++) deck.box(0, 0.335, -0.65 + i * 0.151, 0.78, 0.064, 0.145, i % 2 ? "#ad8054" : "#bd9466");
  if (withTable) {
    let table = riverTablePreview();
    table.rotation.y = Math.PI / 2, table.position.set(0, 0.37, -0.075), root.add(table);
  }
  let wheels = new CampTimberBatch(), radius = 0.249;
  for (let x of [-0.455, 0.455])
    for (let n = 0; n < 14; n++) {
      let a = n * Math.PI / 7, b = (n + 1) * Math.PI / 7, rim = (off, r, t) => [x + off, r * Math.cos(t), r * Math.sin(t)];
      wheels.quad(rim(-0.034, radius, a), rim(-0.034, radius, b), rim(0.034, radius, b), rim(0.034, radius, a), "#4f6058");
      for (let k of [-0.034, 0.034]) wheels.quad(rim(k, radius * 0.72, a), rim(k, radius * 0.72, b), rim(k, radius, b), rim(k, radius, a), n % 2 ? "#bb9059" : "#a88250");
      n % 2 === 0 && wheels.quad(rim(0.012, 0.045, a - 0.2), rim(0.012, 0.19, a - 0.08), rim(0.012, 0.19, a + 0.08), rim(0.012, 0.045, a + 0.2), "#8b6943"), wheels.face([x + Math.sign(x) * 0.048, 0, 0], rim(Math.sign(x) * 0.049, 0.051, a), rim(Math.sign(x) * 0.049, 0.051, b), "#c0a06c");
    }
  let axle = wheels.mesh("iron-shod-spoked-wheels");
  return axle.position.set(0, radius, -0.09), root.add(deck.mesh("little-freight-wagon"), axle), root.userData.axle = axle, root;
}
function riverPullHitch(rig, x, z, heading, dt) {
  let memo = rig.userData, near = Math.hypot(x - rig.position.x, z - rig.position.z) < 3.5, angle = heading;
  if (rig.visible && near && memo.hitX !== void 0) {
    let dx2 = x - rig.position.x, dz = z - rig.position.z;
    Math.hypot(dx2, dz) > 0.05 && (angle = Math.atan2(dx2, dz));
  }
  let nx2 = x - Math.sin(angle) * 1.08, nz = z - Math.cos(angle) * 1.08;
  if (rig.visible && near && memo.hitX !== void 0) {
    let dist = (nx2 - rig.position.x) * Math.sin(angle) + (nz - rig.position.z) * Math.cos(angle);
    memo.axle.rotation.x += dist / 0.249;
  }
  rig.visible = !0, rig.position.set(nx2, 0, nz), rig.rotation.y = angle, memo.hitX = x;
}
function riverShowHaulers(view, info, dt) {
  let h = view.game.world.hero;
  info.carryingTable ? riverPullHitch(view.carried, h.x, h.z, h.rot, dt) : (view.carried.visible = !1, view.carried.userData.hitX = void 0);
  let models = view.handcarts ??= /* @__PURE__ */ new Map();
  for (let w of view.game.workers.list) {
    let rig = models.get(w.id);
    w.estateLoad === "table" ? (rig || (rig = riverHitch(), view.root.add(rig), models.set(w.id, rig)), riverPullHitch(rig, w.x, w.z, w.rot, dt)) : rig && (rig.visible = !1, rig.userData.hitX = void 0);
  }
}
function riverSetStation(view, dt, d, info) {
  let j = view.joinRig, s = view.sawRig, plan = estateRiverPlan(view.game, d), hold = plan?.hold ?? TrailLogic.reserveFor(view.game, "brackets"), wood = d.reserve, assemble = d.stage >= 5 && wood.dryOak >= 2 && wood.brackets > hold && d.ready < 6, sawing = (wood.larch > 0 || wood.boards >= 2) && wood.beams < (d.stage === 5 ? plan?.beams ?? 12 : d.stage >= 3 ? 144 : 60);
  j.root.visible = d.stage >= 5, s.root.visible = d.roadBuilt, s.log.visible = sawing && wood.larch > 0, s.boards.visible = sawing && !wood.larch, s.stack.visible = wood.beams > 0, campDrawRange67(s.stack.geometry, s.ranges[Math.min(6, wood.beams)]), s.blade.visible = !0;
  let tap = view.game.campJoinStroke, tapAge = tap ? view.game.time - tap.time : 10, punch = tapAge >= 0 && tapAge < 0.38 ? Math.sin(tapAge / 0.38 * Math.PI) : 0, manual = (kind) => tap?.kind === kind ? punch : 0, t = d.joinTime / 8, p = d.sawTime / (plan?.sawSeconds ?? (d.stage >= 2 ? 2 : 4));
  if (sawing) {
    let a = p * Math.PI * 2 * (d.stage >= 2 ? 2 : 4), stroke = Math.sin(a) * 0.073 + manual("beams") * 0.085;
    s.blade.position.set(0.17 * Math.cos(a) * 0.34, 0.727 + stroke, 0.042), s.blade.rotation.z = 0.16 + 0.09 * Math.cos(a);
  } else
    s.blade.position.set(-0.5, 0.337, -0.14), s.blade.rotation.z = -0.73;
  j.work.visible = j.jaws.visible = j.curls.visible = assemble, j.tool.visible = j.root.visible;
  let slide = riverEase((t - 0.24) / 0.28), seating = riverEase((t - 0.72) / 0.18);
  j.parts.far.visible = assemble && t > 0.07, j.parts.far.position.set(-0.17 * (1 - riverEase((t - 0.07) / 0.2)), 0.093 * (1 - riverEase((t - 0.07) / 0.2)), 0), j.parts.near.visible = assemble && t > 0.24, j.parts.near.position.set(0.14 * (1 - slide), 0.119 * (1 - slide), 0.22 * (1 - slide)), j.parts.cleats.visible = assemble && t > 0.73, j.parts.cleats.position.y = (1 - seating) * 0.12, j.jaws.position.z = 0.078 * (1 - slide), j.jaws.visible = assemble && t > 0.34 && t < 0.92;
  let finishing = assemble && t > 0.5, planeStroke = Math.sin((t - 0.5) * Math.PI * 2 * 4.5 - 0.7), planeX = finishing ? 0.285 + 0.22 * planeStroke + manual("table") * 0.06 : 0.68;
  j.tool.position.set(planeX, finishing ? 0.808 : 0.727, finishing ? 0.17 : -0.46), j.tool.rotation.y = finishing ? 0 : 0.13, j.curls.visible = finishing, j.curls.position.set(0.22 + 0.14 * planeStroke, 0.814, 0.23);
  let frames = info.readyTables > 0;
  j.previous === 0 && d.ready > 0 && j.active && (j.slideStart = view.game.time);
  let age = view.game.time - (j.slideStart ?? -10), departing = frames && age >= 0 && age < 0.48, land = departing ? riverEase(age / 0.48) : 1;
  return view.atOutput.visible = frames, view.atOutput.position.set(-34.65 + (-36.05 + 34.65) * land, 0.104 * (1 - land) + 0.075 * Math.sin(Math.PI * land), -29.82 - 0.13 * land), view.atOutput.rotation.y = 0.18 * land, frames || (j.slideStart = void 0), j.previous = d.ready, j.active = assemble, { assemble, sawing, finishing, planeX, t, p, manual: manual("table") };
}
function riverCarpenter(view, d, status, dt) {
  let ch2 = view.sawyer, hero = view.game.world.hero, join = status.assemble || d.stage === 5 && !status.sawing;
  if (ch2.root.visible = d.roadBuilt, !ch2.root.visible) return;
  let ar2 = view.joinRig.root.position, saw = view.sawRig.root.position, x = join ? ar2.x + 0.64 : saw.x + 0.2, z = join ? ar2.z + 0.46 : saw.z + 0.46, pos = ch2.root.position;
  view.carpenterPlaced || (pos.set(x, 0, z), view.carpenterPlaced = !0);
  let dx2 = x - pos.x, dz = z - pos.z, dist = Math.hypot(dx2, dz), travel = Math.min(dist, dt * 1.7);
  if (dist > 0.045) {
    pos.x += dx2 / dist * travel, pos.z += dz / dist * travel, ch2.body.rotation.y = Math.atan2(dx2, dz), ch2.body.rotation.x = 0, ch2.play("Walk", 0.13), ch2.mixer.update(Math.min(0.12, dt));
    return;
  }
  let working = join ? status.assemble : status.sawing;
  if (!(Math.hypot(hero.x - x, hero.z - z) < 15)) return;
  let r = join ? status.finishing ? Math.sin(status.t * 9 * Math.PI) : Math.sin(status.t * 6 * Math.PI) : Math.sin(status.p * 4 * Math.PI);
  if (ch2.body.rotation.y = join ? -2.2 : -2.88, ch2.body.rotation.x = working ? 0.1 + 0.06 * r : 0, !working) {
    ch2.play("Idle", 0.15), ch2.mixer.update(Math.min(dt, 0.12));
    return;
  }
  ch2.play("Idle", 0.14), ch2.mixer.update(Math.min(0.12, dt));
  let arms = view.carpenterArms ??= riverArmPair(ch2);
  if (!arms) return;
  let leftHand = arms.left, rightHand = arms.right;
  if (join) {
    let px2 = ar2.x + (status.finishing ? status.planeX : 0.36 - 0.1 * riverEase(status.t * 1.8)), pz = ar2.z + (status.finishing ? 0.165 : 0.26), py = (status.finishing ? 0.88 : 0.73) + Math.max(0, 0.35 - status.t) * 0.19;
    riverGrip(arms, rightHand, px2 - 0.047, py, pz + 0.017), riverGrip(arms, leftHand, px2 + (status.finishing ? 0.082 : 0.23), py - 0.012, pz - 0.024);
  } else {
    let blade = view.sawRig.blade;
    riverGrip(arms, rightHand, saw.x + blade.position.x - 0.012, saw.y + blade.position.y + 0.2, saw.z + blade.position.z - 0.16), riverGrip(arms, leftHand, saw.x + 0.37, saw.y + 0.73, saw.z + 0.075);
  }
}
var CAMP_BRIDGE_LIPS184 = [-15.28 + 0.295 * 0.5, -15.28 - 12 * 0.296 - 0.295 * 0.5];
function campBridgeEase184(t) {
  return t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t);
}
function campBridgeFrame184(side, t, f) {
  let north = side === 0, s = north ? 1 : -1, length = north ? 2.78 : 3.38, z = CAMP_BRIDGE_LIPS184[side] + s * (length * t - 0.06), bend = campBridgeEase184(t), half = 1.46 + (north ? -0.33 : -0.41) * bend + 0.1 * Math.sin(Math.PI * bend) * Math.cos(z * 2 + f * 0.4), x = -30 + (north ? 0.14 : 0.97) * bend + half * f, y = 0.132 - 0.106 * bend - 0.024 * Math.pow(Math.abs(f), 2.4) * Math.sin(Math.PI * t);
  return { x, y, z, half };
}
function campBridgeBanks184(scene) {
  let group = new rt();
  group.name = "river-bridge-approaches184", group.visible = !1, scene.add(group);
  let p = [], cs2 = [], fade = [], ind = [], n = 22, m = 11, tint = new lt(), clay = new lt("#9d7b52"), gravel = new lt("#ad956f"), humus = new lt("#747b46");
  for (let side = 0; side < 2; side++) for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) {
    let a = i / n, f = j / (m - 1) * 2 - 1, q = campBridgeFrame184(side, a, f), k = p.length / 3;
    p.push(q.x, q.y, q.z);
    let edge = campBridgeEase184((1 - Math.abs(f)) / 0.26), toe = campBridgeEase184((1 - a) / 0.37);
    fade.push(edge * toe);
    let wheel = 1 - campBridgeEase184(Math.abs(f * f - 0.175) * 11);
    tint.copy(clay).lerp(gravel, 0.43 + 0.25 * Math.sin(a * 6.3 + f * 3)).lerp(humus, (1 - edge) * 0.68), tint.multiplyScalar(1 - 0.15 * wheel).toArray(cs2, cs2.length), i && j && (side === 0 ? ind.push(k - m - 1, k - 1, k - m, k - m, k - 1, k) : ind.push(k - m - 1, k - m, k - 1, k - m, k, k - 1));
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(p, 3)), geo.setAttribute("color", new ce(cs2, 3)), geo.setAttribute("bridgeFade184", new ce(fade, 1)), geo.setIndex(ind), geo.computeVertexNormals(), geo.computeBoundingSphere();
  let mat = new _s({ vertexColors: !0, side: oi, transparent: !0, depthWrite: !1 });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float bridgeFade184; varying float vBridgeFade184; varying vec2 vBridgeSoil184;`), s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
vBridgeFade184=bridgeFade184;vBridgeSoil184=position.xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vBridgeFade184; varying vec2 vBridgeSoil184;
float riverBankHash184(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float riverBankNoise184(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(riverBankHash184(a),riverBankHash184(a+vec2(1.,0.)),f.x),
 mix(riverBankHash184(a+vec2(0.,1.)),riverBankHash184(a+vec2(1.)),f.x),f.y);
}
`).replace("#include <color_fragment>", `#include <color_fragment>
float blend184=smoothstep(.015,.94,vBridgeFade184);
float mottling184=riverBankNoise184(vBridgeSoil184*5.1)-.5;
diffuseColor.a*=clamp(blend184+mottling184*blend184*(1.-blend184)*.48,0.,1.);
if(diffuseColor.a<.005)discard;
vec2 pebbles184=vBridgeSoil184*20.;
float fine184=1.-smoothstep(.27,1.2,length(fwidth(pebbles184)));
float fleck184=riverBankHash184(floor(pebbles184))*fine184*(1.-smoothstep(.10,.42,length(fract(pebbles184)-.5)));
diffuseColor.rgb*=.95+.15*mottling184+.16*fleck184;
`);
  }, mat.customProgramCacheKey = () => "river-timber-bank-184";
  let surface = new Ft(geo, mat);
  surface.name = "river-graded-gravel-184", surface.castShadow = !1, surface.receiveShadow = !0, group.add(surface);
  let b = new CampTimberBatch(), r = campFloorSeed175("river-bank-rubble-184"), stones = 0;
  for (let side = 0; side < 2; side++) for (let direction of [-1, 1]) for (let k = 0; k < 6; k++) {
    let t = 0.065 + k * 0.099, ref = campBridgeFrame184(side, t, direction), rad = 0.065 + 0.068 * r(), y = 0.022 + ref.y * 0.44, x = ref.x + direction * (0.075 + rad * 0.85), z = ref.z + (r() - 0.5) * 0.11, rot = r() * 6.28, ring = [];
    for (let j = 0; j < 6; j++) {
      let a = rot + j * Math.PI / 3, l = rad * (0.72 + 0.28 * r());
      ring.push([x + Math.cos(a) * l, y, z + Math.sin(a) * l]);
    }
    let crown = [x + (r() - 0.5) * rad * 0.49, y + rad * (0.45 + 0.4 * r()), z + (r() - 0.5) * rad * 0.65], color = ["#858379", "#918576", "#736e62", "#968670"][k % 4];
    for (let j = 0; j < 6; j++) b.face(ring[j], ring[(j + 1) % 6], crown, color, 0.85 + 0.23 * r());
    stones++;
  }
  let dressing = b.mesh("river-bridge-bank-stones184");
  return dressing.castShadow = !1, dressing.receiveShadow = !0, group.add(dressing), group.userData.banks184 = { triangles: ind.length / 3 + b.ps.length / 9, meshes: 2, lips: CAMP_BRIDGE_LIPS184.slice(), stone: stones, rise: 0.106 }, group;
}
var campRiverLarchRatio202 = null;
function campRiverLarch202(i) {
  let width = 2.65 + i * 0.09;
  if (campRiverLarchRatio202 === null) {
    let model = Js("q:N_Spruce"), size = model ? new Ee().setFromObject(model.scene).getSize(new T()) : null;
    campRiverLarchRatio202 = size && size.x > 0 && size.z > 0 ? size.y / Math.max(size.x, size.z) : 1.92;
  }
  let root = new rt();
  root.name = "river-larch202-" + i;
  let art = campCordonTreeArt202("larch"), dim = art.boundingBox.getSize(new T()), mesh = new Ft(art, campNeedleMaterial202());
  return mesh.name = "river-larch-crown202", mesh.scale.set(width / Math.max(dim.x, dim.z), width * campRiverLarchRatio202 / dim.y, width / Math.max(dim.x, dim.z)), mesh.castShadow = mesh.receiveShadow = !0, root.add(mesh), root;
}
function riverDryBay235(legacy) {
  if (!legacy) return null;
  let root = new rt(), b = new CampTimberBatch(), finish = [], face = b.face;
  root.position.set(-27.12, 0, -34.96), root.name = "Речной двор · сушильный навес", root.visible = !1;
  let seed = 7841, stamp = [0, 0, 0, 0], rnd = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, tag = (k = 0, a = 0) => stamp = [k, a, rnd() * 7, rnd() * 7];
  b.face = function(pa,pb,pc,rgb,dye) {
    face.call(this,pa,pb,pc,rgb,dye);
    for (let n = 0; n < 3; n++) finish.push(stamp[0],stamp[1],stamp[2],stamp[3]);
  };
  let box = (x, y, z, w, h, d, c, k = 0, a = 0) => {
    tag(k, a), b.box(x, y, z, w, h, d, c);
  }, beam = (a, c, r, col) => {
    tag(0, 2), campCookRod35(b, a, c, r, r * 0.89, col, 6);
  }, wood = ["#9f7851", "#aa8157", "#97704c", "#b1875b", "#a57c54"], post = "#775337", pegs = "#b59265", iron = "#4d5e55", roofY = (x) => 3.26 - (x + 1.84) * 0.251;
  for (let x of [-1.57, 1.56]) for (let z of [-1.06, 1.06]) {
    let rings = [[], [], []], H = 0.255 + 0.035 * rnd();
    for (let i = 0; i < 8; i++) {
      let a = i * Math.PI / 4 + (x * z > 0 ? 0.2 : 0.4), rx2 = (0.24 + rnd() * 0.035) * Math.cos(a), rz = (0.214 + rnd() * 0.04) * Math.sin(a);
      rings[0].push([x + rx2, -0.032, z + rz]), rings[1].push([x + rx2, 0.105, z + rz]), rings[2].push([x + rx2 * 0.72, H + 0.035 * rnd(), z + rz * 0.76]);
    }
    for (let i = 0; i < 8; i++) {
      let j = (i + 1) % 8, c = ["#888575", "#7b7e72", "#717562", "#938c78"][i % 4];
      tag(1), b.quad(rings[0][i], rings[0][j], rings[1][j], rings[1][i], c, 0.83), b.quad(rings[1][i], rings[1][j], rings[2][j], rings[2][i], c, 0.92), b.face([x, H, z], rings[2][j], rings[2][i], c, 1.03);
    }
    let top = roofY(x) - 0.13;
    box(x, (H + top) * 0.5, z, 0.188, top - H, 0.193, post, 0, 1), box(x, 0.351, z, 0.217, 0.071, 0.217, iron, 3);
    let s = Math.sign(x);
    beam([x, top - 0.6, z], [x - s * 0.57, roofY(x - s * 0.57) - 0.179, z], 0.065, wood[1]), box(x, top - 0.45, z + (z > 0 ? 0.1 : -0.1), 0.032, 0.079, 0.014, pegs);
  }
  for (let i = 0; i < 12; i++) box(0, 0.156, -1.14 + i * 0.207, 3.45, 0.105, 0.199, wood[i % 5]);
  for (let x of [-1.52, 0, 1.52]) box(x, 0.068, 0, 0.144, 0.102, 2.4, post);
  box(0, 0.082, 1.154, 3.41, 0.095, 0.093, "#866449"), box(0, 0.041, 1.229, 3.17, 0.069, 0.104, "#9a7651");
  for (let z of [-1.079, 1.079])
    beam([-1.84, roofY(-1.84) - 0.126, z], [1.86, roofY(1.86) - 0.126, z], 0.103, post);
  for (let i = 0; i < 6; i++) {
    let x = -1.68 + 0.66 * i;
    beam([x, roofY(x) - 0.08, -1.34], [x, roofY(x) - 0.08, 1.33], 0.048, wood[3]);
  }
  for (let i = 0; i < 5; i++)
    box(0, 0.47 + i * 0.248, -1.13, 3.21, 0.114, 0.052, wood[i]), box(1.616, 0.47 + i * 0.248, 9e-3, 0.052, 0.114, 2.1, wood[(i + 2) % 5]);
  let border = "#57483a", shakes = ["#756253", "#69594e", "#7b6756", "#715f51", "#806858", "#6e6154"];
  tag(0, 0), b.quad([-1.84, roofY(-1.84), -1.354], [1.88, roofY(1.88), -1.354], [1.88, roofY(1.88), 1.354], [-1.84, roofY(-1.84), 1.354], border);
  for (let z of [-1.36, 1.36]) beam([-1.88, roofY(-1.88) - 0.023, z], [1.9, roofY(1.9) - 0.023, z], 0.058, wood[0]);
  box(1.883, roofY(1.883) - 0.037, 0, 0.11, 0.092, 2.74, post);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 10; j++) {
    let x = -1.83 + i * 0.46, X = x + 0.469, z = Math.max(-1.334, -1.48 + j * 0.3 + i % 2 * 0.15), Z3 = Math.min(1.35, -1.48 + (j + 1) * 0.3 + i % 2 * 0.15 - 0.012);
    if (Z3 - z < 0.033) continue;
    let c = shakes[(3 * i + j) % shakes.length], d = (rnd() - 0.5) * 0.011, y = roofY(x) + 0.03 + d, Y = roofY(X) + 0.049 + d;
    tag(0, 2), b.quad([x, y, z], [X, Y, z], [X, Y, Z3], [x, y, Z3], c), b.quad([X, Y, z], [X, Y - 0.027, z], [X, Y - 0.027, Z3], [X, Y, Z3], border);
  }
  for (let x of [-0.94, 0.91]) {
    for (let A of [x - 0.61, x + 0.61]) box(A, 0.314, -0.057, 0.142, 0.22, 1.19, post, 0, 2);
    box(x, 0.42, -0.057, 1.57, 0.092, 1.18, wood[3]);
    for (let A of [x - 0.72, x + 0.72])
      box(A, 0.62, -0.58, 0.074, 0.41, 0.083, wood[0]), box(A, 0.62, 0.46, 0.074, 0.41, 0.083, wood[0]);
  }
  let Z = 1.204;
  box(0.18, 2.43, Z, 1.11, 0.34, 0.056, "#586654");
  for (let y of [2.252, 2.609]) box(0.18, y, Z, 1.17, 0.031, 0.071, "#a17b50");
  for (let i = 0; i < 3; i++) box(0.13 - i * 0.07, 2.349 + i * 0.072, Z + 0.036, 0.33, 0.027, 0.011, "#e4d0a7");
  for (let x of [0.39, 0.47, 0.55]) box(x, 2.47, Z + 0.035, 0.019, 0.112, 0.011, "#c0caab");
  for (let i = 0; i < 18; i++) {
    let x = 1.67 + rnd() * 0.22, z = -1.23 + rnd() * 2.39, Y = 0.026;
    for (let j = 0; j < 4; j++) {
      let a = rnd() * Math.PI * 2, u = Math.cos(a), v = Math.sin(a);
      tag(), b.face([x - v * 0.024, Y, z + u * 0.024], [x + v * 0.02, Y, z - u * 0.02], [x + u * 0.09, Y + 0.064 + rnd() * 0.084, z + v * 0.09], ["#79834d", "#8c915c", "#707e42"][j % 3]);
    }
  }
  let fixed = b.mesh("Drying gallery · cedar, iron and fieldstone");
  fixed.geometry.setAttribute("depotFinish223", new ce(finish, 4)), campDepotFinish223(fixed.material), root.add(fixed);
  let soil = campMeatGround228(() => 0.017);
  soil.scale.set(1.69, 1, 1.27), soil.castShadow = !1, root.add(soil);
  let piles = [];
  for (let dry of [!1, !0]) {
    let bat = new CampTimberBatch(), ranges = [0], x = dry ? 0.91 : -0.94, shades = dry ? ["#bd915e", "#af8352", "#c39a65", "#c9a170"] : ["#927049", "#a47b4d", "#9b754e", "#8d6945"];
    for (let i = 0; i < 6; i++) {
      let y = 0.495 + i * 0.104, offset = (i % 3 - 1) * 0.021;
      for (let k = 0; k < 5; k++) {
        let z = (k - 2) * 0.198 + i % 2 * 0.015;
        bat.box(x + offset, y, z, 1.42 - 0.021 * k, 0.067, 0.181, shades[(i + k) % 4]), bat.box(x + 0.707 + offset - 0.0105 * k, y, z, 0.011, 0.054, 0.164, dry ? "#d0a674" : "#ae895f");
      }
      if (i < 5) for (let A of [-0.49, 0.49]) bat.box(x + A, y + 0.046, 0.01, 0.064, 0.019, 0.951, "#866646");
      ranges.push(bat.ps.length / 3);
    }
    let mesh = bat.mesh(dry ? "dry oak stock" : "wet oak stock");
    mesh.visible = !1, mesh.geometry.setDrawRange(0, 0), root.add(mesh), piles.push({ mesh, ranges, count: -1 });
  }
  return { legacy, root, piles };
}
function riverDryStock235(rig, state) {
  if (!rig?.root.visible) return;
  let stock = state.reserve;
  for (let i = 0; i < 2; i++) {
    let p = rig.piles[i], n = Math.min(6, Math.max(0, Math.ceil((i ? stock.dryOak : stock.oak) / 4)));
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
  let m = new _s({ color: "#9a805d", transparent: !0, side: Ye, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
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
      districtTextures(shader,this.stage);
      shader.uniforms.riverClock = clock, shader.uniforms.rvRoadOpen183 = this.rvRoadOpen183 ??= { value: 0 }, shader.uniforms.corridorMap200 = { value: campCordonMap200() }, campWaterBind76(this, shader), shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 riverWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
riverWorld=(modelMatrix * vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 riverWorld;
        uniform float riverClock;
        ${campWaterGLSL76}
        uniform float rvRoadOpen183;
        ${llCorridorGround200}
        ${districtSoil}
        float rvPath(vec2 p,vec2 a,vec2 b) {
          vec2 ba=b-a; float h=clamp(dot(p-a,ba)/dot(ba,ba),0.,1.);
          return length(p-a-ba*h);
        }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
          vec2 p=riverWorld;
          float n=groundNoise(p*.39), detail=groundNoise(p*2.1);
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
          col=pathWatercolour(p,col,n,detail);
          ${villageShadows}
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
    this.root.add(this.stage.batches.track(edge)), campCordonSpruces186(this.root), this.siteStakes = new rt();
    for (let x of [-35.65, -24.35]) for (let z of [-30.15, -36.7])
      this.plantRoot(this.siteStakes, Ke(0.09, 0.12, 0.76, "#7f5739", 8), x, z, 0.1, 0.38), this.plantRoot(this.siteStakes, se(0.24, 0.15, 0.11, "#d5a659", 0.02), x, z, 0.1, 0.65);
    this.root.add(this.siteStakes), Kr(this.siteStakes, { ns: "river-stakes", minGroup: 2 }), this.stations = riverLandings(new CampTimberBatch(), this.stage.campGround238.districts.districtLight);
    this.root.add(this.stations), this.targetMark = new rt();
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
    staticForest.add(this.stage.batches.track(campNeedleStand202(woods.map(([x, z], i) => ({ x, z, s: 0.72 + i % 4 * 0.12, rot: i * 1.7, hue: 0 })), "settlement-pines", "pine")));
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
    this.put(parent, settlementDock(new CampTimberBatch()), point.x, point.z);
  }
  trailSurface() {
    let mat = new _s({ color: 16777215 });
    mat.onBeforeCompile = (shader) => {
      districtTextures(shader,this.stage);
      shader.uniforms.corridorMap200 = { value: campCordonMap200() }, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 settlementWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
settlementWorld=(modelMatrix * vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
          varying vec2 settlementWorld;
          ${llCorridorGround200}
          ${districtSoil}
          float sTrail(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}`).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
          vec2 p=settlementWorld;
          float n=groundNoise(p*.39),fd=groundNoise(p*2.1);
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
          vec4 diffuseColor=vec4(pathWatercolour(p,ground,n,fd),1.);
        `);
    }, mat.customProgramCacheKey = () => "river-settlement-ground-v2";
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
      districtTextures(shader,this.stage);
      shader.uniforms.harborTime = waterClock, campWaterBind76(this, shader), shader.uniforms.harborWakePose = this.harborWakePose73, shader.uniforms.harborWakeStrength = this.harborWakeStrength73, shader.uniforms.harborTrack199 = this.harborTrack199, shader.uniforms.freightWakePose77 = this.freightWakePose77, shader.uniforms.freightWakeStrength77 = this.freightWakeStrength77, shader.uniforms.harborPiers77 = this.harborPiers77, shader.uniforms.corridorMap200 = { value: campCordonMap200() }, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 hWorld;`).replace("#include <begin_vertex>", `#include <begin_vertex>
hWorld=(modelMatrix*vec4(transformed,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 hWorld;uniform float harborTime;
        ${campWaterGLSL76}
        ${llCorridorGround200}
        uniform vec4 harborWakePose;uniform float harborWakeStrength;uniform vec4 harborTrack199[3];
        uniform vec4 freightWakePose77;uniform float freightWakeStrength77;uniform float harborPiers77;
        ${districtSoil}
        float hPath(vec2 v,vec2 a,vec2 b){vec2 d=b-a;return length(v-a-d*clamp(dot(v-a,d)/dot(d,d),0.,1.));}
      `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 p=hWorld;float n=groundNoise(p*.39),f=groundNoise(p*2.1);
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
        soil=pathWatercolour(p,soil,n,f);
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
};
var CAMP_HARBOR_WAKE_AGES199 = [0.12, 0.45, 0.86];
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
};
var wharfReusableCube;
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
};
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
function estateFreightModels(view, kind, template) {
  let carriers = view.game.workers.list.filter((w) => w.estateLoad === kind), models = view.freightModels ??= [];
  carriers.forEach((w, i) => {
    let m = models[i];
    m || (m = template.clone(!0), models[i] = m, view.root.add(m)), kind === "chair" && campTintChair38(m, w.estateWood38), m.visible = !0, m.position.set(w.x, kind === "table" ? 1.35 : 1.1, w.z), m.rotation.y = w.rot + (kind === "table" ? 0 : Math.PI);
  });
  for (let i = carriers.length; i < models.length; i++) models[i].visible = !1;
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
function estateCartYaw(root, target, dt) {
  let rig = estateCartRig(root), delta = target - root.rotation.y;
  root.rotation.y = rig.ready && dt > 0 ? root.rotation.y + Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 9) : target;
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
    let shapes = [[0.157, 0.077, 0.94, "#c49560", 12], [0.157, 0.077, 0.94, "#976a42", 12], [0.16, 0.11, 0.26, "#858881", 4]];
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

return (stage,game)=>({
  rv:new RiverValleyView(stage,game),sv:new SettlementView(stage,game),
  hv:new HarborView(stage,game),wv:new WharfView(stage,game)
});
}
