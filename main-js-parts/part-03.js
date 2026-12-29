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
async function loadCampSky() {
  const request = new AbortController();
  const timeout = setTimeout(() => request.abort(), 8000);
  try {
    const response = await fetch("assets/world/sky-r170.bin", { signal: request.signal });
    if (!response.ok) return null;
    const buffer = await campInflateBlock(await response.arrayBuffer());
    if (ec !== "170" || buffer.byteLength !== 336 * 128 * 8) return null;
    const texture = new Nu(new Uint16Array(buffer), 336, 128, vi, Ba, Ho, kn, kn, bi, bi, 1, li);
    texture.name = "PMREM.cubeUv";
    texture.needsUpdate = true;
    return texture;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
function campEnvironment78(renderer) {
  let source = null, pmrem = null;
  try {
    let data = new Uint8Array(32768), smooth = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t)), mix = (a, b, t) => a + (b - a) * t;
    for (let y = 0; y < 64; y++) {
      let v = y / 63, base;
      if (v < 0.5) {
        let t = smooth(v / 0.5);
        base = [mix(45, 255, t), mix(68, 240, t), mix(48, 207, t)];
      } else if (v < 0.75) {
        let t = smooth((v - 0.5) / 0.25);
        base = [mix(255, 147, t), mix(240, 220, t), mix(207, 251, t)];
      } else {
        let t = smooth((v - 0.75) / 0.25);
        base = [mix(147, 58, t), mix(220, 166, t), mix(251, 236, t)];
      }
      for (let x = 0; x < 128; x++) {
        let u = x / 128, du2 = Math.min(Math.abs(u - 0.56), 1 - Math.abs(u - 0.56)), dv = v - 0.738, dist = Math.hypot(du2 * 2 * Math.PI * Math.cos((v - 0.5) * Math.PI), dv * Math.PI), glow = Math.exp(-Math.pow(dist / 0.135, 2)) * 0.13, disc = Math.exp(-Math.pow(dist / 0.022, 2)) * 0.48, ridgeY = 0.485 + 4e-3 * Math.sin(u * 18 * Math.PI) + 25e-4 * Math.sin(u * 31 * Math.PI), ridge = Math.exp(-Math.pow((v - ridgeY) / 0.018, 2)) * 0.16, k = y * 128 * 4 + x * 4;
        data[k] = Math.max(0, Math.min(255, base[0] * (1 - ridge) + 68 * ridge + (255 - base[0]) * (glow + disc))), data[k + 1] = Math.max(0, Math.min(255, base[1] * (1 - ridge) + 100 * ridge + (232 - base[1]) * (glow + disc))), data[k + 2] = Math.max(0, Math.min(255, base[2] * (1 - ridge) + 63 * ridge + (178 - base[2]) * (glow + disc))), data[k + 3] = 255;
      }
    }
    return source = new Nu(data, 128, 64, vi, gn, hl, Ps, kn, bi, bi, 1, Qe), source.generateMipmaps = !1, source.flipY = !1, source.colorSpace = Qe, source.needsUpdate = !0, pmrem = new Sh(renderer), pmrem.fromEquirectangular(source);
  } catch (error) {
    return console.warn("[Lighting78] Environment bake unavailable; using hemisphere lighting.", error), null;
  } finally {
    pmrem?.dispose(), source?.dispose();
  }
}
var Vq = class {
  renderer;
  scene = new lb();
  camera;
  hero = new iA();
  level = "high";
  lodMeshes = [];
  edgeProps = [];
  hemi;
  sun;
  clouds = new u2();
  camp;
  grass = null;
  camPos = new T();
  camLook = new T();
  lead = new T();
  portrait = !0;
  canvas;
  forestTrees = [];
  _q = new pe();
  _campEnvironment78 = null;
  stats = { calls: 0, tris: 0, programs: 0, geometries: 0, textures: 0 };
  autoResolution = new AutoResolution();
  constructor(t, quality) {
    // All WebGL viewports use physical pixels, HUD and pointer events use CSS
    // pixels. Allocate once before context creation, even on high-DPI screens.
    this.campPixelRatio = Eq(quality);
    t.width = Math.max(1, Math.floor((t.clientWidth || innerWidth) * this.campPixelRatio));
    t.height = Math.max(1, Math.floor((t.clientHeight || innerHeight) * this.campPixelRatio));
    this.canvas = t, this.renderer = new rb({ canvas: t, antialias: quality !== "low", alpha: !1, powerPreference: "high-performance", stencil: !1 }), this.renderer.outputColorSpace = Qe, this.renderer.toneMapping = cu, this.renderer.toneMappingExposure = 1.1, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = el, this.camera = new ai(nt.camera.fovPortrait, 1, 0.3, 220), this.hemi = new vb("#cfe8ff", "#8cc063", 0.95), this.sun = new Ku("#ffe1b0", 2.1), this.sun.position.copy(Yd).normalize().multiplyScalar(30);
    const gl = this.renderer.getContext(), info = gl.getExtension("WEBGL_debug_renderer_info");
    this.software = !!info && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    let e = this.sun.shadow.camera;
    e.near = 2, e.far = 70, e.left = e.bottom = -15, e.right = e.top = 15, e.updateProjectionMatrix(), this.sun.shadow.bias = -5e-4, this.sun.shadow.normalBias = 0.018, this.sun.shadow.radius = 3, this.scene.add(this.hemi, this.sun, this.sun.target), this.scene.fog = new xc("#cfe6f0", 34, 80);
    let i = d2();
    this.daySky190 = i.mat.uniforms, this.daySky190.uDay190 = { value: 1 }, i.mat.uniforms.uSunV.value.copy(Yd).normalize(), this.scene.add(i.mesh, this.clouds.mesh), Ss.value.z = 0.3;
  }
  setCampSky(sky) {
    if (!sky) this._campEnvironment78 = campEnvironment78(this.renderer);
    this.scene.environment = sky || this._campEnvironment78?.texture || null;
    this.scene.environmentIntensity = 0.32;
  }
  trees;
  m2;
  m3;
  grove = !1;
  gameRef = null;
  tillBehind() {
    let t = this.gameRef;
    if (!t) return !1;
    let e = gt.cashier, i = (s, o) => Math.abs(s - e.x) < 1.7 && o < e.z + 0.1 && o > e.z - 2, n = t.world.hero;
    return i(n.x, n.z) ? !0 : t.workers.list.some((s) => s.kind === "cashier" && i(s.x, s.z));
  }
  async build(t, e, i, n) {
    this.level = t, this.grove = Jl(n), this.gameRef = n, this.campGround238 = $b(Ce.has(n), n), this.scene.add(this.campGround238, campStarterLitter238()), this.spruceRoot215 = campSpruceRoots215(this, n), await qd(["q:T_Warehouse", "q:T_Till", "q:T_Sawmill", "q:T_Izba", "q:N_StumpMoss", "q:N_SpruceEdge", "q:N_SpruceEdge2", "q:N_LogMoss", "q:N_RockMoss1", "q:N_RockMoss2", "q:T_Lodge", "q:T_Warehouse2", "q:P_SpinWheel"]), Ce.has(n) && await qd(["q:N_Oak", "q:N_Spruce", "q:N_BerryBush", "q:T_GateOak", "q:T_GateSpruce", "q:T_Tannery", "q:T_Cookhouse", "q:T_CharcoalPit", "q:T_Smelter", "q:T_FwdWarehouse", "q:P_CrateTrap", "q:P_MerchantCart", "q:P_Stretcher"]), e(0.15), this.camp = n2(Ce.has(n)), campTimberFootings246(this.camp.root, this.campGround238), Kr(this.camp.root, { skip: (m) => m === this.camp.fire.group || !!m.userData.billboard || !!m.userData.swap || !!m.userData.fade || !!m.userData.tillMoving51 || !!m.userData.hutSurvey231 || m.material instanceof we, minGroup: 2, ns: "camp" });
    for (let m of this.camp.swaps.values()) Kr(m, { minGroup: 2, ns: "camp-swap" });
    this.scene.add(this.camp.root), e(0.3);
    await campNextPaint();
    let s = ws.map((m, f) => ({ x: m.x, z: m.z, s: 1, rot: f * 1.3, hue: 0 }));
    this.trees = new v2(n, t === "low" || t === "lite"), this.trees.spruceCamera198 = this.camera, this.trees.update(0), this.campBanks = campWildflowerBanks(), this.scene.add(this.trees.mesh, this.trees.stumps, this.campBanks, this.trees.cuts.group), this.trees.birch && this.scene.add(this.trees.birch);
    for (let m of [this.trees.oak, this.trees.oakNear174, this.trees.spruce, this.trees.spruceNear194, this.trees.gold.oak, this.trees.gold.spruce]) m && this.scene.add(m);
    let o = [...ws.map((m) => ({ x: m.x, z: m.z, r: 2 })), ...n.trees.map((m) => ({ x: m.x, z: m.z, r: 1.6 })), { x: gt.gate.x, z: gt.gate.z, r: 3.5 }, ...k2(Jl(n)), ...Ce.has(n) ? bq() : [], ...Object.entries(Oe).filter(([m]) => n.builds.has(m)).map(([, m]) => ({ x: m.x, z: m.z + 0.6, r: m.r + 2.2 })), ...Uo.filter((m) => n.pads.has(m.id)).map((m) => ({ x: m.x, z: m.z, r: 1.8 })), ...Object.entries(Oe).filter(([m]) => n.builds.has(m) && m in oA).flatMap(([, m]) => [3, 6, 9].map((f) => ({ x: m.x, z: m.z + f, r: m.r + 2.4 })))];
    this.forestTrees = sM(t === "low" ? 150 : 250, o).filter((p3) => !meadowReserveForest(p3.x, p3.z));
    let r = this.forestTrees.filter((m, f) => f % 5 < 3), l = this.forestTrees.filter((m, f) => f % 5 >= 3), c = nM(l, "pines_forest"), h = Zu(r, "spruces_forest");
    this.scene.add(c, h);
    let d = this.undergrowth(t);
    this.scene.add(...d), this.lodMeshes = [c, h, ...d].map((m) => ({ m, n: m.count }));
    for (let m of this.forestTrees) Math.abs(m.x) < 16.5 && Math.abs(m.z) < 16.5 && i(m.x, m.z, 0.45 * m.s);
    let u = [...s, ...this.forestTrees.filter((m) => Math.abs(m.x) < 18 && Math.abs(m.z) < 18)];
    this.scene.add(_b(u.map((m) => ({ x: m.x, z: m.z, r: 1.3 * m.s })), 0.26));
    let A = 5, p = () => (A = A * 16807 % 2147483647) / 2147483647, g = [];
    for (let m = 0; m < 60 && g.length < 26; m++) {
      let f = p() * Math.PI * 2, x = 10.8 + p() * 1.6, M = Math.cos(f) * x * 1.05, b = Math.sin(f) * x;
      Math.abs(M) < 3 && b < -9 || M > 6 && b > 4 && b < 10 || g.push({ x: M, z: b, s: 0.8 + p() * 0.6, rot: p() * 6 });
    }
    for (let i3 = g.length - 1; i3 >= 0; i3--) {
      let bush = g[i3];
      bush.x > 8.3 && bush.x < 12.2 && bush.z > -7.55 && bush.z < -4.06 && g.splice(i3, 1);
    }
    for (let m of ou) g.push({ x: m.x, z: m.z, s: 1.25, rot: m.x });
    this.scene.add(campStarterShrubs243(g.filter(campDecorOutsideWay185))), this.m2 = new R2(n, p, t), this.scene.add(this.m2.group), this.m3 = new Mq(n, t, p), this.scene.add(this.m3.group), e(0.5), await campNextPaint(), await this.decor(p, n), e(0.7), await campNextPaint(), await this.hero.load(n.heroKind), this.scene.add(this.hero.root), partitionCampWoods(this), campHuntSightMaterials(this), e(0.95), this.applyLevel(t);
  }
  undergrowth(t) {
    let e = 11, i = () => (e = e * 16807 % 2147483647) / 2147483647, n = [...Object.values(Oe).map((c) => ({ x: c.x, z: c.z, r: c.r + 0.8 })), ...Uo.map((c) => ({ x: c.x, z: c.z, r: 1.4 })), { x: gt.warehouse.x, z: gt.warehouse.z, r: 3 }, { x: gt.cashier.x, z: gt.cashier.z, r: 2.2 }, { x: gt.campfire.x, z: gt.campfire.z, r: 2.2 }, { x: gt.decor[0].x, z: gt.decor[0].z, r: 1.8 }], s = (c, h) => gt.paths.some(([d, u, A, p]) => {
      let g = A - d, m = p - u, f = g * g + m * m || 1, x = Math.max(0, Math.min(1, ((c - d) * g + (h - u) * m) / f));
      return Math.hypot(c - (d + g * x), h - (u + m * x)) < 1.1;
    }), o = (c, h, d) => {
      let u = [];
      for (let A = 0; A < c * 30 && u.length < c; A++) {
        let p = (i() - 0.5) * 2 * d, g = (i() - 0.5) * 2 * d, m = Math.max(Math.abs(p), Math.abs(g));
        m < h || m > d || s(p, g) || n.some((f) => Math.hypot(p - f.x, g - f.z) < f.r) || ws.some((f) => Math.hypot(p - f.x, g - f.z) < 0.9) || u.push({ x: p, z: g, s: 0.8 + i() * 0.6, rot: i() * 6.28, hue: i() * 2 - 1 });
      }
      return u;
    }, r = o(t === "low" ? 30 : t === "lite" ? 55 : 90, 7.6, 12.5);
    for (let c of ws) i() < 0.6 && r.push({ x: c.x + (i() - 0.5) * 1.6, z: c.z + 0.7 + i() * 0.5, s: 0.7 + i() * 0.4, rot: i() * 6 });
    let l = o(t === "low" ? 18 : 40, 6.5, 12);
    return campPaintMoss213(l.filter(campDecorOutsideWay185)), [Xu(r.filter(campDecorOutsideWay185))];
  }
  async decor(t, e) {
    let i = ["q:N_Rock_Medium_1", "q:N_Rock_Medium_2", "q:N_Mushroom", "q:N_Pebble"], n = await Promise.all(i.map((p) => Xe(p))), s = new rt(), o = [[-6.5, -2.2, 0, 0.9], [12.81, -11.14, 1, 0.88], [9.4, 0.6, 0, 0.8], [-9.8, 6.8, 1, 1.2], [3.6, -10.6, 0, 1], [-2.6, 8.8, 3, 1.2], [8.6, -3, 3, 1], [-7.6, -5.8, 2, 1], [-3.2, -7.4, 2, 0.9], [6, 9.6, 2, 1.1], [-10.2, 3.8, 2, 0.8], [1.2, 9.8, 3, 1.4]], r = Object.entries(Oe).filter(([p]) => e.builds.has(p)).map(([, p]) => p), l = (p, g) => r.every((m) => Math.hypot(p - m.x, g - m.z) > m.r + 1);
    for (let [p, g, m, f] of o) {
      if (!l(p, g)) continue;
      let x = n[m].scene.clone(!0);
      x.position.set(p, 0, g), x.rotation.y = t() * 6.28, x.scale.setScalar(f * (m >= 2 ? 1.3 : 0.6)), x.traverse((M) => {
        M.isMesh && (M.castShadow = m < 2, M.receiveShadow = !0);
      }), s.add(x);
    }
    let c = [{ key: "q:S_Bonfire", x: gt.campfire.x, z: gt.campfire.z, size: 1.25, rot: 0.4, pal: { Wood: "#9a5a2e", LightWood: "#d9944e" } }, { key: "q:S_WoodLog", x: gt.warehouse.x - 2.9, z: gt.warehouse.z + 1.3, size: 1.5, rot: 1.4, pal: { Wood: "#a8622f", LightWood: "#f0bf78" } }, { key: "q:S_Tent", x: gt.decor[0].x, z: gt.decor[0].z, size: 2.4, rot: -0.7, pal: { DarkWood: "#7a4a26", Black: "#3a2414", Green: "#4f9a4a", LightGreen: "#86c95a" } }, { key: "q:S_Axe", x: gt.warehouse.x + 2.75, z: gt.warehouse.z + 1.75, size: 0.85, rot: 0.6, pal: { DarkWood: "#8a5530", LightGrey: "#c9d2dc", Red: "#d8392f" } }];
    for (let [p, g, m] of [[-8.9, -6.4, 0.3], [6.2, -9.4, 1.4], [-10.4, 6.2, 2.2], [9.8, 2.4, 0.8], [-3.9, -10, 2.9], [3.2, 9.6, 1.9]]) c.push({ key: "q:N_StumpMoss", x: p, z: g, size: 0.95, rot: m, pal: { Wood: "#6a4530", Green: "#55782f" } });
    let h = this.grove ? [[15.7, -12.2, 0.9, 6], [15.6, -2.6, 2.2, 5.2], [15.8, 3.2, 1.2, 5.6]] : [[10.6, -10.4, 0.9, 6.4], [11.4, -4.2, 2.2, 5.2], [12.4, 1.2, 1.2, 5.6]];
    for (let [p, g, m, f] of [[-10.2, -9.6, 0.4, 6.2], [-11.2, -2.5, 1.9, 5.4], [-12.2, 4.6, 2.6, 6], ...h]) c.push({ key: p > 0 ? "q:N_SpruceEdge2" : "q:N_SpruceEdge", x: p, z: g, size: f, rot: m, pal: {}, keep: !0 });
    for (let [p, g, m] of [[-7.8, -8.2, 0.5], [6.4, 9.8, 2], [-9.6, 1.2, 1.2]]) c.push({ key: "q:N_LogMoss", x: p, z: g, size: 1.9, rot: m, pal: { Wood: "#6a4530", Green: "#5f7d36", DarkGreen: "#3f5a2a" } });
    for (let [p, g, m, f] of [[1, -8.4, 4.4, 0.2], [2, 7.4, -10, 1.1], [1, 11, 3.6, 2.4], [2, -6, -10.4, 0.7]]) c.push({ key: `q:N_RockMoss${p}`, x: g, z: m, size: 0.8, rot: f, pal: { Green: "#5f7d36" } });
    for (let p = c.length - 1; p >= 0; p--) !c[p].keep && c[p].key !== "q:S_Bonfire" && !l(c[p].x, c[p].z) && c.splice(p, 1);
    let d = await Promise.all(c.map((p) => Xe(p.key))), u = /* @__PURE__ */ new Map();
    c.forEach((p, g) => {
      let m = d[g].scene.clone(!0), f = new Ee().setFromObject(m), x = f.getSize(new T());
      m.scale.setScalar(p.size / Math.max(x.x, x.z, x.y)), m.position.set(p.x, -f.min.y * m.scale.y, p.z), m.rotation.y = p.rot, p.keep && (this.edgeProps.push(m), m.userData.noBatch = !0), p.key === "q:S_Axe" && (m.rotation.z = 0.35, m.position.y += 0.18), m.traverse((M) => {
        let b = M;
        if (!b.isMesh) return;
        if (p.keep) {
          let C = b.material;
          C.metalness = 0, C.roughness = 0.9, b.castShadow = !0, b.receiveShadow = !0;
          return;
        }
        let V = b.material, S = p.pal[V.name] ?? "#" + V.color.getHexString(), w = u.get(S);
        w || u.set(S, w = new Ue({ color: S, roughness: 0.75, metalness: 0 })), b.material = w, b.castShadow = !0, b.receiveShadow = !0;
      }), s.add(m);
    });
    let A = new Ft(new Ve(0.32, 0.4, 0.42, 10), new Ue({ color: "#a8622f", roughness: 0.8 }));
    A.position.set(gt.warehouse.x + 2.75, 0.21, gt.warehouse.z + 1.75), A.castShadow = A.receiveShadow = !0, s.add(A), s.updateMatrixWorld(!0), Kr(s, { minGroup: 1, ns: "decor", skip: (p) => !!p.userData.noBatch }), this.scene.add(s);
  }
  applyLevel(t) {
    let e = this.level;
    this.level = t;
    let i = nt.quality, n = i.shadowMap[t], s = n > 0, o = this.renderer.shadowMap, r = t === "high" ? el : ic, l = o.enabled !== s || o.type !== r;
    o.enabled = s, o.type = r, o.needsUpdate = !0, this.sun.castShadow = s, campShadowQuality182(this.sun.shadow, n), Ss.value.z = s ? 0.32 : 0;
    let c = i.grassTufts[t];
    if (!this.grass || this.grass.userData.n !== c) {
      this.grass && (this.scene.remove(this.grass), this.grass.geometry.dispose(), this.grass.material.dispose(), this.grass.dispose());
      let d = [{ x: gt.warehouse.x, z: gt.warehouse.z, r: 2.6 }, { x: gt.cashier.x, z: gt.cashier.z, r: 1.6 }, { x: gt.campfire.x, z: gt.campfire.z, r: 1.4 }, { x: gt.woodPad.x, z: gt.woodPad.z, r: 1.3 }];
      this.grass = eM(c, d), this.grass.userData.n = c, this.scene.add(this.grass);
      if (this.grassStand) this.staticFoliage.splice(this.staticFoliage.indexOf(this.grassStand), 1);
      this.grassStand = c ? new StaticFoliage(this.grass, new vt(), .12) : null;
      if (this.grassStand) this.staticFoliage.push(this.grassStand);
    }
    this.hero.setOutline(t === "high" || t === "medium"), this.campBanks && (this.campBanks.count = t === "low" ? 8 : t === "lite" ? 14 : 24);
    let h = nt.quality.foliageK[t];
    for (let { m: d, n: u } of this.lodMeshes) {
      let A = d.name === "moss" ? t === "low" ? 0 : h : d.name === "ferns" ? h : Math.max(0.55, h);
      d.count = Math.round(u * A), d.visible = d.count > 0, d.userData.campStands && setStandDensity(d);
    }
    for (const stand of this.staticFoliage) {
      if (stand.mesh === this.campBanks || stand.mesh.name === "ferns") stand.limit = stand.mesh.count;
    }
    for (let d of this.edgeProps) d.visible = t !== "low" && t !== "lite";
    l && e !== t && this.scene.traverse((d) => {
      let u = d.material;
      if (u) for (let A of Array.isArray(u) ? u : [u]) A.needsUpdate = !0;
    }), this.resize();
  }
  resize() {
    let t = this.canvas.clientWidth || innerWidth, e = this.canvas.clientHeight || innerHeight, ratio = Eq(this.level) * this.autoResolution.scale;
    const width = Math.max(1, Math.floor(t * ratio)), height = Math.max(1, Math.floor(e * ratio));
    this.campPixelRatio = ratio;
    if (this.canvas.width !== width || this.canvas.height !== height) this.renderer.setDrawingBufferSize(width, height, 1);
    this.nextDrawAt = 0, this.portrait = e >= t, this.camera.aspect = t / Math.max(1, e), this.camera.fov = this.portrait ? nt.camera.fovPortrait : nt.camera.fovLandscape, this.camera.updateProjectionMatrix();
  }
  updateCamera(t, e, i, n, s, o) {
    let r = nt.camera, cooking = this.gameRef?.hearthView36 && !this.selectCam && !this.lookAt, quiet = this.hearthMotion36 ??= window.matchMedia("(prefers-reduced-motion: reduce)");
    cooking && !this.hearthWasOpen59 && (this.hearthAngle59 = campHearthViewAngle59(this.gameRef.world.hero)), this.hearthWasOpen59 = !!cooking;
    let focus = this.hearthBlend36 || 0;
    focus += ((cooking ? 1 : 0) - focus) * (o || quiet.matches ? 1 : 1 - Math.exp(-Math.max(0, t) * 5.4)), (focus < 1e-4 || this.selectCam || this.lookAt) && (focus = 0), this.hearthBlend36 = focus;
    let rideTarget39 = this.gameRef?.passenger39?.aboard && !this.lookAt && !this.selectCam ? 1.4 : 1;
    this.rideZoom39 = (this.rideZoom39 ?? 1) + (rideTarget39 - (this.rideZoom39 ?? 1)) * (quiet.matches || o ? 1 : 1 - Math.exp(-Math.max(0, t) * 3.6));
    let targetView = this.overview40 && !this.selectCam && !this.lookAt ? 1 : 0, currentView = this.surveyBlend40 ?? targetView, viewBlend = this.surveyBlend40 = quiet.matches || o || this.selectCam || this.lookAt ? targetView : currentView + (targetView - currentView) * (1 - Math.exp(-Math.max(0, t) * 7)), extraSpan = viewBlend * (this.portrait ? 0.39 : 0.32) / (this.rideZoom39 * this.rideZoom39), extraPitch = 4 * viewBlend * (1 - focus), viewYaw59 = (this.selectCam?.yaw ?? r.yaw) + (this.hearthAngle59 || 0) * focus;
    focus && (e += (gt.campfire.x + 0.14 + 0.34 * Math.sin(viewYaw59) - e) * focus, i += (gt.campfire.z + 0.08 + 0.34 * Math.cos(viewYaw59) - i) * focus, n *= 1 - focus, s *= 1 - focus), this.camK += (this.camExtra - this.camK) * Math.min(1, t * 2);
    let l = this.selectCam, normalDistance = l ? this.portrait ? l.distP * Math.max(1, 0.49 / this.camera.aspect) : l.distL : (this.portrait ? r.distPortrait : r.distLandscape) * this.zoom * this.camK * (1 + (this.quarryFrameZoom || 0)) * this.rideZoom39 * (1 + extraSpan), c = normalDistance + ((this.portrait ? 5.15 * Math.max(1, 0.48 / this.camera.aspect) : 5) - normalDistance) * focus, h = Ti.degToRad(l ? l.pitch : r.pitchDeg + extraPitch + (this.ferryPitch || 0) - 12 * focus);
    this.lead.x += (n * (r.lead / 4.2) - this.lead.x) * Math.min(1, t * 2.5), this.lead.z += (s * (r.lead / 4.2) - this.lead.z) * Math.min(1, t * 2.5);
    let fieldFocus = l || this.lookAt ? 0 : this.fieldFocus33 || 0, hallFocus = l || this.lookAt ? 0 : this.hallFocus33 || 0, wharfFocus = l || this.lookAt ? 0 : this.wharfFocus || 0, worksFocus = l || this.lookAt ? 0 : this.worksFocus || 0, d = e + this.lead.x + 0.44 * wharfFocus - 0.88 * worksFocus + (this.portrait ? 1.64 : 0.9) * fieldFocus - 0.55 * hallFocus, u = i + this.lead.z + (this.portrait ? 0.6 : 0.3) * this.zoom * (1 - focus) - 2.18 * wharfFocus - 1.18 * worksFocus - 1.54 * fieldFocus - 0.69 * hallFocus, A = o ? 1 : 1 - Math.exp(-t / r.lag);
    const cue = this.gameRef?.estateLessonTarget;
    if (this.portrait && !this.lookAt && !l && !cooking && cue?.kind === "tree" && !this.gameRef.campJournal.stamped) {
      d += Math.max(-1.32, Math.min(1.32, (cue.x - e) * .44));
      u += Math.max(-.8, Math.min(.8, (cue.z - i) * .26));
    }
    if (this.camLook.x += (d - this.camLook.x) * A, this.camLook.z += (u - this.camLook.z) * A, this.camLook.y = l ? l.lookY : 0.6 * Math.min(1, this.zoom * 1.4) * (1 - focus) + 0.85 * focus, this.camPos.set(this.camLook.x + Math.sin(viewYaw59) * Math.cos(h) * c, this.camLook.y + Math.sin(h) * c, this.camLook.z + Math.cos(viewYaw59) * Math.cos(h) * c), this.camera.position.copy(this.camPos), this.shake > 0 && this.shakeOn) {
      let p = this.shake * 0.6;
      this.camera.position.x += (Math.random() - 0.5) * p, this.camera.position.y += (Math.random() - 0.5) * p;
    }
    this.camera.lookAt(this.camLook), this.sun.target.position.set(this.camLook.x, 0, this.camLook.z - 1.5), this.sun.position.copy(Yd).normalize().multiplyScalar(30).add(this.sun.target.position);
  }
  selectCam = null;
  zoom = 1;
  lookAt = null;
  extraUpdates = [];
  camK = 1;
  snapNext = !0;
  snapCamera() {
    this.snapNext = !0;
  }
  camExtra = 1;
  shake = 0;
  shakeOn = !0;
  nextDrawAt = 0;
  lastDrawAt = null;
  drawInterval(now, reading) {
    if (this.reading !== reading) {
      this.reading = reading;
      this.nextDrawAt = 0;
      this.lastDrawAt = null;
    }
    if (now + 0.75 < this.nextDrawAt) return 0;
    let step = 1e3 / (reading ? 12 : nt.quality.targetFps[this.level]), deadline = this.nextDrawAt;
    this.nextDrawAt = (deadline > 0 && now - deadline < step ? deadline : now) + step;
    let elapsed = this.lastDrawAt === null ? step : now - this.lastDrawAt;
    return this.lastDrawAt = now, elapsed / 1e3;
  }
  prepareCampCamera(t, i) {
    if (campHuntSightFrame(this, i, t), this.gameRef?.passenger39?.aboard && !this.lookAt && !this.selectCam) {
      let p = campNorthAt38(this.gameRef.forestLine38.distance);
      this.updateCamera(t, (p.x + i.x) * 0.5, (p.z + i.z) * 0.5, 0, 0, this.snapNext);
    } else this.lookAt ? this.updateCamera(t, this.lookAt.x, this.lookAt.z, 0, 0, this.snapNext) : this.updateCamera(t, i.x + this.quarryFrameX, i.z + this.quarryFrameZ, i.vx, i.vz, this.snapNext);
    this.snapNext = !1, this.camera.updateMatrixWorld(), campPilotSightStage190(this, i);
  }
  updateCampStands(dt, time, actor, cameraReady) {
    const shadow = this.renderer.shadowMap.enabled;
    const camera = cameraReady && !this.fieldCamera34?.wrap?.isConnected ? this.camera : null;
    this.trees.update(dt, camera, shadow);
    const frustum = camera && this.trees.treeFrustum;
    let light = null;
    if (shadow && frustum) {
      this.sun.updateMatrixWorld();
      this.sun.target.updateMatrixWorld();
      this.sun.shadow.updateMatrices(this.sun);
      light = this.sun.shadow.getFrustum();
    }
    for (const stand of this.staticFoliage) stand.update(frustum, light);
    this.campGround238.patches.update(frustum);
    this.clouds.update(dt, this.camera, actor, frustum);
    // Offscreen clouds still move and cast broad patches of shade.
    const clouds = this.clouds.cloudPos, count = Math.min(Yo, clouds.length);
    for (let i=0; i<count; i++) Hu.value[i].set(clouds[i].x - 6, clouds[i].z + 4, this.clouds.cloudR[i] * 1.4, 0);
    Ss.value.w = count, Ss.value.x = time * 0.02, Ss.value.y = time * 0.015;
  }
  frame(t, e, i, cameraReady = !1) {
    let hv = this.gameRef?.world?.hero;
    this.spruceRoot215 && (this.spruceRoot215.visible = this.gameRef.isBuilt("gate_spruce")), hv && campCanopyZone173.value.set(hv.x, hv.z, campCanopyQuiet173.matches ? 0 : this.level === "low" ? 0.7 : this.level === "lite" ? 0.85 : 1), ju.value = e;
    this.camp.fire.update(e), this.camp.fire.cookIron.update(this.gameRef, e, this.camp.fire.pref.matches), this.camp.root.userData.hutSurvey231 && (this.camp.root.userData.hutSurvey231.visible = !this.gameRef?.isBuilt("hut"));
    let o = this.tillBehind();
    for (let l of this.camp.fades) {
      let c = l.material, h = o ? 0.28 : 1;
      c.opacity += (h - c.opacity) * Math.min(1, t * 6), c.depthWrite = c.opacity > 0.95;
    }
    let tail232 = this.timber232 && !this.timber232.quiet.matches && this.timber232.finish && this.timber232.strike > 0 && i.speed < 0.48 && !i.down;
    (this.handAxe?.game.axe.target || tail232) && this.handAxe.game.axeDef.n === 1 && (i.workTree = this.handAxe.game.axe.target || this.timber232.lastTree, i.workPhase = this.handAxe.game.axe.target ? campCutPhase(this.handAxe.game, i.workTree) : 0.025 + (0.17 - this.timber232.strike) * 0.69, i.timberMotion232 = !this.timber232?.quiet.matches, i.timberImpact232 = this.timber232?.strike), this.quarrySightRadius ? (campHuntSightWorld.applyMatrix4(this.camera.matrixWorldInverse), campHuntSightPoint.value.set(campHuntSightWorld.x, campHuntSightWorld.y, campHuntSightWorld.z, this.quarrySightRadius)) : campHuntSightPoint.value.w = 0;
    let watched = this.gameRef?.campTrainCamera?.worker54;
    campForesterPoint.set(watched?.x ?? i.x, 0.76, watched?.z ?? i.z).applyMatrix4(this.camera.matrixWorldInverse), campForesterInView.value.set(campForesterPoint.x, campForesterPoint.y, campForesterPoint.z, this.selectCam && !watched ? 0 : 1), this.breadQuarterView42?.restoreHero(), this.joineryView41?.restoreHero(), i.joineryCarry41 = !!(this.gameRef?.inn44?.fit?.hand || this.gameRef?.joinery41?.hand.length || this.gameRef?.sloboda42?.handGrain || this.gameRef?.sloboda42?.handBread) && !this.gameRef.passenger39?.aboard, campRideRestoreActor39(this), i.unload233 = this.unload233?.pulse || 0, this.timberHand234?.restore(), this.hero.update(t, i, e), this.gameRef?.passenger39?.aboard || (this.hero.root.position.y = this.terrainPilot187 && CAMP_TERRAIN_187.inside(i.x, i.z) ? CAMP_TERRAIN_187.heightAt(i.x, i.z) : campTerrainOffset187(this.gameRef, i.x, i.z)), this.timberHand234?.step(this.hero, this.timberPath234?.weight > 0 ? this.timberPath234 : null, i, t, this.timber232.quiet.matches || !!this.selectCam || !!this.gameRef?.passenger39?.aboard), i.workTree && campPoseAxe(this.handAxe, this.hero, i), (this.rifleRig34 || this.handAxe?.game.axe.rifleTarget) && campRifleRig(this).step(t), (this.bookRig37 || this.gameRef?.bookLook37) && campSketchPose37(this, t), this.updateCampStands(t, e, i, cameraReady), this.campGround238?.userData.groveLight242?.tick(t), this.campGround238 && (this.campGround238.material.userData.spinningGround222.value = this.gameRef?.isBuilt("spinning") ? 1 : 0), this.m2?.update(t), this.m3?.update(t, e, this.trees.goldPos, (l, c) => Math.abs(l - this.camLook.x) < 16 + 6 * (this.surveyBlend40 || 0) && Math.abs(c - this.camLook.z) < 20 + 8 * (this.surveyBlend40 || 0)), cameraReady || this.prepareCampCamera(t, i);
    for (let l of this.extraUpdates) l(t, e);
    campRideSeatActor39(this), this.joineryView41?.heroPose(), this.breadQuarterView42?.heroPose(), this.snapNext = !1;
    for (let l of this.camp.billboards) l.quaternion.copy(this.camera.quaternion).premultiply(l.parent.getWorldQuaternion(this._q).invert());
    const fx = this.woodlandFX;
    if (fx.lastStamp !== this.gameRef.campJournal.stamped) {
      fx.lastStamp = this.gameRef.campJournal.stamped;
      fx.burst("stamp", i.x, this.hero.root.position.y + 1.22, i.z);
    }
    fx.tick(t, i, !!this.fieldCamera34?.wrap?.isConnected || !!this.gameRef.passenger39?.aboard || HarborLogic.sailing(this.gameRef));
    let r = this.renderer.info;
    b2(this.camera), this.fieldCamera34?.render() || this.renderer.render(this.scene, this.camera), this.stats.calls = r.render.calls, this.stats.tris = r.render.triangles, this.stats.programs = r.programs?.length ?? 0, this.stats.geometries = r.memory.geometries, this.stats.textures = r.memory.textures;
  }
};
function me(a, t) {
  a = a.index ? a.toNonIndexed() : a;
  let e = a.getAttribute("position"), i = a.getAttribute("normal"), n = new Float32Array(e.count * 3), s = new T(), o = new T(), r = new lt();
  for (let l = 0; l < e.count; l++) s.fromBufferAttribute(e, l), o.fromBufferAttribute(i, l), t(s, o, r), n.set([r.r, r.g, r.b], l * 3);
  return a.setAttribute("color", new re(n, 3)), a.deleteAttribute("uv"), a;
}
var Ct = (a) => new lt(a);
function hA() {
  return campLogGeometry(0.1, 0.52).rotateZ(Math.PI / 2);
}
function yq() {
  let a = Ct("#e8b070"), t = Ct("#c98a4a"), e = new Mi(0.58, 0.075, 0.18);
  return me(e, (i, n, s) => s.copy(a).lerp(t, n.y > 0.5 ? 0 : Math.abs(n.x) > 0.5 ? 0.6 : 0.3));
}
function dA() {
  let a = Ct("#d9563c"), t = Ct("#f08a5a"), e = Ct("#fff3dc"), i = new ki(0.12, 12, 9).scale(1.25, 0.95, 1).translate(-0.05, 0, 0), n = new Ve(0.033, 0.033, 0.16, 7).rotateZ(Math.PI / 2).translate(0.15, 0, 0), s = new ki(0.042, 7, 5).translate(0.24, 0.03, 0), o = new ki(0.042, 7, 5).translate(0.24, -0.03, 0), r = [me(i, (l, c, h) => h.copy(a).lerp(t, Math.max(0, c.y) * 0.8)), me(n, (l, c, h) => h.copy(e)), me(s, (l, c, h) => h.copy(e)), me(o, (l, c, h) => h.copy(e))];
  return Pe(r, !1);
}
function wq() {
  let a = Ct("#efe9dc"), t = Ct("#2e2a26"), e = Ct("#f6dca6"), i = Ct("#d9b47a"), n = new Ve(0.095, 0.095, 0.52, 12, 4).rotateZ(Math.PI / 2);
  return me(n, (s, o, r) => {
    if (Math.abs(o.x) > 0.9) r.copy(Math.hypot(s.y, s.z) < 0.02 ? i : e);
    else {
      let l = Math.atan2(s.z, s.y), c = Math.sin(s.x * 31 + Math.sin(l * 3) * 2) > 0.82 && Math.cos(l * 5 + s.x * 9) > -0.2;
      r.copy(c ? t : a).multiplyScalar(0.9 + 0.1 * o.y);
    }
  });
}
function vq() {
  let a = Ct("#f3dfb6"), t = Ct("#d8bb88"), e = new Mi(0.58, 0.075, 0.18);
  return me(e, (i, n, s) => s.copy(a).lerp(t, n.y > 0.5 ? 0 : Math.abs(n.x) > 0.5 ? 0.6 : 0.3));
}
function Tq() {
  let a = Ct("#f2e6cf"), t = Ct("#d9c4a0"), e = [], i = [[0, 0, 0, 0.12], [0.1, 0.02, 0.03, 0.09], [-0.1, 0.01, -0.02, 0.09], [0.02, 0.07, -0.05, 0.08], [-0.03, 0.05, 0.07, 0.08], [0.05, -0.02, -0.09, 0.08]];
  for (let [n, s, o, r] of i) e.push(me(new qi(r, 1).translate(n, s, o), (l, c, h) => h.copy(t).lerp(a, 0.4 + 0.6 * Math.max(0, c.y))));
  return Pe(e, !1);
}
function Cq() {
  let a = Ct("#d65a4a"), t = Ct("#f08a6a"), e = me(new ki(0.115, 12, 9), (n, s, o) => o.copy(a).lerp(t, (Math.sin((n.x + n.y * 0.6) * 60) * 0.5 + 0.5) * 0.7 + Math.max(0, s.y) * 0.2)), i = me(new Xn(0.06, 0.012, 5, 10, Math.PI).rotateY(Math.PI / 2).translate(0, -0.06, 0.13), (n, s, o) => o.copy(t));
  return Pe([e, i], !1);
}
function kq() {
  let a = Ct("#8a5a36"), t = Ct("#c9925e"), e = Ct("#f2dcc0"), i = me(new Ve(0.1, 0.1, 0.42, 12, 1).rotateZ(Math.PI / 2), (o, r, l) => {
    Math.abs(r.x) > 0.9 ? l.copy(Math.hypot(o.y, o.z) < 0.05 ? a : t) : l.copy(a).lerp(t, 0.4 + 0.5 * r.y);
  }), n = me(new Oi(0.05, 0.16, 7).rotateZ(-Math.PI / 2).translate(0.27, 0.03, 0), (o, r, l) => l.copy(o.x > 0.31 ? e : t)), s = me(new Xn(0.103, 0.014, 4, 14).rotateY(Math.PI / 2), () => {
  }).translate(0, 0, 0);
  return s.getAttribute("color").array.fill(0.35), Pe([i, n, s], !1);
}
function Wd() {
  let a = dA(), t = a.getAttribute("color"), e = new lt(), i = Ct("#7a3418"), n = Ct("#c9783a");
  for (let s = 0; s < t.count; s++) e.fromBufferAttribute(t, s), !(e.r > 0.95 && e.g > 0.9) && (e.lerp(i, 0.55).lerp(n, (e.g - 0.3) * 0.6), t.setXYZ(s, e.r, e.g, e.b));
  return a;
}
function Kd(bark, light, end, ring) {
  return () => campLogGeometry(0.105, 0.52, { bark: [bark, light, bark, light], cut: [bark, end, ring, end] }).rotateZ(Math.PI / 2);
}
function Hd(a, t) {
  return () => {
    let e = Ct(a), i = Ct(t);
    return me(new Mi(0.58, 0.075, 0.18), (n, s, o) => o.copy(e).lerp(i, s.y > 0.5 ? 0 : Math.abs(s.x) > 0.5 ? 0.6 : 0.3));
  };
}
function Rq() {
  let a = Ct("#8e6343"), t = Ct("#b8875a"), e = Ct("#e8d2b0"), i = new Mi(0.42, 0.1, 0.3, 4, 1, 3), n = i.getAttribute("position");
  for (let s = 0; s < n.count; s++) n.setY(s, n.getY(s) + Math.sin(n.getX(s) * 9) * 0.015);
  return i.computeVertexNormals(), me(i, (s, o, r) => r.copy(o.y < -0.5 ? e : a).lerp(t, o.y > 0.5 ? 0.35 + 0.3 * Math.sin(s.z * 30) : 0));
}
function Bq() {
  let a = Ct("#e8d9b5"), t = Ct("#c9b48a"), e = [new Ve(0.03, 0.04, 0.44, 6).rotateZ(Math.PI / 2 - 0.25), new Ve(0.022, 0.03, 0.2, 6).rotateZ(-0.5).translate(-0.06, 0.1, 0), new Ve(0.022, 0.03, 0.18, 6).rotateZ(-0.4).translate(0.1, 0.12, 0), new Ve(0.02, 0.028, 0.16, 6).rotateZ(0.6).translate(0.16, 0.04, 0.02)].map((i) => me(i, (n, s, o) => o.copy(t).lerp(a, Math.min(1, 0.4 + n.y * 4))));
  return Pe(e, !1);
}
function Iq() {
  let a = Ct("#ede6d9"), t = Ct("#5b3d27"), e = Ct("#5b3fa8"), i = Ct("#8a6ad8"), n = me(new Ve(0.15, 0.12, 0.1, 10, 1, !0), (l, c, h) => h.copy(Math.abs(l.y) > 0.04 ? t : a)), s = me(new ts(0.12, 10).rotateX(Math.PI / 2).translate(0, -0.05, 0), (l, c, h) => h.copy(t)), o = [n, s], r = [[0, 0.06, 0], [0.07, 0.05, 0.03], [-0.07, 0.05, -0.02], [0.02, 0.05, 0.08], [-0.03, 0.05, -0.08], [0.06, 0.04, -0.07], [-0.07, 0.04, 0.06], [0, 0.11, 0.02]];
  for (let [l, c, h] of r) o.push(me(new qi(0.045, 1).translate(l, c, h), (d, u, A) => A.copy(e).lerp(i, Math.max(0, u.y) * 0.8)));
  return Pe(o.map((l) => l.index ? l.toNonIndexed() : l), !1);
}
function Dq() {
  let a = Ct("#b23a5e"), t = Ct("#e0607e"), e = Ct("#f2e6cf"), i = Ct("#d84a3a"), n = Ct("#8a5a36"), s = me(new Ve(0.1, 0.1, 0.18, 12), (l, c, h) => h.copy(a).lerp(t, Math.max(0, c.x) * 0.6)), o = me(new Ve(0.115, 0.11, 0.05, 12).translate(0, 0.11, 0), (l, c, h) => h.copy(Math.sin(l.x * 60) * Math.sin(l.z * 60) > 0 ? e : i)), r = me(new Xn(0.105, 0.012, 4, 14).rotateX(Math.PI / 2).translate(0, 0.09, 0), (l, c, h) => h.copy(n));
  return Pe([s, o, r].map((l) => l.index ? l.toNonIndexed() : l), !1);
}
function Uq() {
  let a = Ct("#9a5b2e"), t = Ct("#c47a3e"), e = Ct("#3d2a1c"), i = me(new Ve(0.085, 0.085, 0.4, 12, 1).rotateZ(Math.PI / 2), (o, r, l) => {
    Math.abs(r.x) > 0.9 ? l.copy(Math.hypot(o.y, o.z) < 0.04 ? a : t) : l.copy(a).lerp(t, 0.3 + 0.5 * r.y);
  }), n = me(new Xn(0.088, 0.014, 4, 14).rotateY(Math.PI / 2).translate(0.1, 0, 0), (o, r, l) => l.copy(e)), s = me(new Xn(0.088, 0.014, 4, 14).rotateY(Math.PI / 2).translate(-0.1, 0, 0), (o, r, l) => l.copy(e));
  return Pe([i, n, s].map((o) => o.index ? o.toNonIndexed() : o), !1);
}
function Lq() {
  let a = Ct("#2e2e34"), t = Ct("#55555e"), e = Ct("#ff8a3a"), i = [];
  for (let [n, s, o, r, l] of [[0, 0, 0, 0.1, 0], [0.11, -0.02, 0.04, 0.075, 1], [-0.1, -0.02, -0.03, 0.08, 0], [0.02, 0.07, -0.05, 0.065, 0], [-0.03, -0.01, 0.1, 0.07, 0]]) i.push(me(new Ia(r, 0).translate(n, s, o), (c, h, d) => d.copy(l && h.y > 0.5 ? e : a).lerp(t, l ? 0 : Math.max(0, h.y) * 0.6)));
  return Pe(i, !1);
}
function Fq() {
  let a = Ct("#8c7b6b"), t = Ct("#a99a88"), e = Ct("#b8622e"), i = Ct("#5f7a96"), n = new Ia(0.13, 1).scale(1.2, 0.85, 1);
  return me(n, (s, o, r) => {
    let l = Math.sin(s.x * 40 + s.y * 25) * Math.sin(s.z * 35 - s.y * 20);
    r.copy(a).lerp(t, Math.max(0, o.y) * 0.5), l > 0.55 ? r.copy(e) : l < -0.6 && r.copy(i);
  });
}
function zq() {
  let a = Ct("#b9c2cc"), t = Ct("#e8eef4"), e = Ct("#7f8a96"), i = new Ve(0.12, 0.16, 0.075, 4, 1).rotateY(Math.PI / 4).scale(1.6, 1, 0.8);
  return me(i, (n, s, o) => o.copy(s.y > 0.5 ? t : s.y < -0.5 ? e : a));
}
var Nq = { log_oak: Kd("#5a3a22", "#7a5230", "#e0b070", "#a8783e"), plank_oak: Hd("#b98a50", "#8a6234"), log_spruce: Kd("#7a4630", "#9a5a3c", "#f0c890", "#c8905a"), plank_spruce: Hd("#ecc890", "#c9a06a"), hide: Rq, antler: Bq, berry: Iq, jam: Dq, leather: Uq, coal: Lq, ore: Fq, ingot: zq, smoked_meat: Wd, meat_smoked: Wd, log_pine: hA, plank_pine: yq, meat: dA, log_birch: wq, plank_birch: vq, wool: Tq, yarn: Cq, fur: kq };
function Pq() {
  let a = Ct("#ffd24a"), t = Ct("#e09a1a"), e = new Ve(0.1, 0.1, 0.035, 14, 1);
  return me(e, (i, n, s) => s.copy(Math.abs(n.y) > 0.9 ? a : t));
}
var Qq = class {
  group = new rt();
  meshes = {};
  coin;
  n = {};
  nc = 0;
  m = new vt();
  constructor(t = 220) {
    let e = new Ue({ vertexColors: !0, roughness: 0.7, metalness: 0 });
    for (let i of nr) {
      let n = new ze((Nq[i] ?? hA)(), e, t);
      n.count = 0, n.castShadow = !0, n.receiveShadow = !0, n.frustumCulled = !1, n.name = "items-" + i, this.meshes[i] = n, this.group.add(n);
    }
    this.coin = new ze(Pq(), new Ue({ vertexColors: !0, roughness: 0.35, metalness: 0.25 }), 160), this.coin.count = 0, this.coin.castShadow = !0, this.coin.frustumCulled = !1, this.coin.name = "coins", this.group.add(this.coin);
  }
  begin() {
    for (let t of nr) this.n[t] = 0;
    this.nc = 0;
  }
  add(t, e, i, n = 1) {
    let s = this.meshes[t], o = this.n[t];
    o >= s.instanceMatrix.count || (this.m.compose(e, i, Xr.setScalar(n)), campForestMat203(s, o, this.m), this.n[t] = o + 1);
  }
  addSq(t, e, i, n, s) {
    let o = this.meshes[t], r = this.n[t];
    r >= o.instanceMatrix.count || (this.m.compose(e, i, Xr.set(n, s, n)), campForestMat203(o, r, this.m), this.n[t] = r + 1);
  }
  addCoin(t, e, i = 1) {
    this.nc >= this.coin.instanceMatrix.count || (this.m.compose(t, e, Xr.setScalar(i)), campForestMat203(this.coin, this.nc++, this.m));
  }
  end() {
    for (let kind of nr) campUploadItemInstances64(this.meshes[kind], this.n[kind]);
    campUploadItemInstances64(this.coin, this.nc);
  }
};
function campFxTriple204(a, slot, x, y, z) {
  let j = slot * 3, d = a.array;
  Object.is(d[j], Math.fround(x)) && Object.is(d[j + 1], Math.fround(y)) && Object.is(d[j + 2], Math.fround(z)) || (a.setXYZ(slot, x, y, z), campForestMark203(a, j, 3));
}
function campFxColor204(mesh, slot, color) {
  mesh.instanceColor || mesh.setColorAt(slot, color), campFxTriple204(mesh.instanceColor, slot, color.r, color.g, color.b);
}
function campUploadItemInstances64(mesh, count) {
  mesh.count = count, mesh.visible = count > 0, campForestFlush203(mesh.instanceMatrix);
}
var Xr = new T();
function campDeckYaw61(slot) {
  return Math.floor(slot / 9) % 2 ? 0 : Math.PI / 2;
}
function campTimberHandoff61(play, from, to2, carryYaw, endYaw, landing) {
  let quiet = play.stage.trees.cuts.quiet.matches, reach = Math.min(2, Math.hypot(from.x - to2.x, from.z - to2.z));
  return {
    carryYaw,
    endYaw,
    dur: quiet ? 0.19 : 0.29 + reach * 0.065,
    h: quiet ? 0.035 : 0.16 + reach * 0.14,
    wood: !0,
    settle: landing && !quiet,
    quiet
  };
}
function campStackFlight233(s) {
  let u = Math.min(1, s / 0.79), rebound = Math.max(0, (s - 0.79) / 0.21);
  return {
    along: u * u * (3 - 2 * u),
    rise: Math.sin(Math.PI * u) ** 1.13,
    rebound: Math.sin(Math.PI * rebound) * (1 - rebound),
    angle: Math.sin(Math.PI * u) * 0.2
  };
}
var CampUnload233 = class {
  constructor(view) {
    this.view = view, this.count = 0, this.last = 0, this.clock = 0, this.pulse = 0, this.badges = 0, this.delivered = 0;
  }
  start() {
    this.pulse = 0.19;
  }
  land(x, y, z, yaw) {
    let p = this.view, t = p.timber232;
    if (!(t.quiet.matches || !(Math.hypot(this.view.game.world.hero.x - x, this.view.game.world.hero.z - z) < 9)) && (this.count++, this.delivered++, this.last = this.clock, this.x = x, this.y = y, this.z = z, this.delivered === 1 || this.clock - (this.moteT ?? -10) >= 0.105)) {
      this.moteT = this.clock;
      let c = Math.cos(yaw), s = Math.sin(yaw);
      p.vfx.spawn(p.vfx.budget < 0.75 ? 3 : 5, x + s * 0.19, y + 0.035, z + c * 0.19, {
        col: ["#f3ddb4", "#c19a71", "#e1bf8f"],
        speed: 0.78,
        up: 0.61,
        life: 0.31,
        size: 0.61,
        heading: yaw,
        arc: 1.6,
        g: 1.65,
        drag: 2.35,
        shape: 3
      }), t.flash(x + s * 0.2, y + 0.1, z + c * 0.2, 0.27, -0.14, 0.23, "#ffdf94");
    }
  }
  tick(dt) {
    this.clock += dt, this.pulse = Math.max(0, this.pulse - dt);
    let p = this.view, t = p.timber232;
    if (p.game.stackPending233 = p.padIncoming.get("pad_wood") ?? 0, t.quiet.matches) {
      this.count = 0, this.pulse = 0;
      return;
    }
    if (!this.count || this.clock - this.last < 0.29 || (p.padIncoming.get("pad_wood") ?? 0) > 0) return;
    let n = this.count;
    this.count = 0, !(Math.hypot(p.game.world.hero.x - this.x, p.game.world.hero.z - this.z) > 8.5) && (this.badges++, p.ui.pop(this.x, this.y + 0.62, this.z, `<span class="ic">${it.log}</span>+${n}`, "camp-stack233"), t.flash(this.x, this.y + 0.15, this.z, n >= 5 ? 0.4 : 0.28, 0.17, 0.29, "#fff3bd"));
  }
};
function campFirstSaleCue247(g) {
  let w = estateWords, at = g.playerAtCashier(), money = g.table > 0;
  return money && at ? { state: "collect", title: w("Забираем монеты", "Collecting coins"), body: w("Оплата на столе.", "Payment is on the counter."), at } : money ? { state: "paid", title: w("Забери монеты", "Collect coins"), body: w("Встань в круг у кассы.", "Stand in the circle at the till."), at } : at ? { state: "wait", title: w("Подожди покупателя", "Wait for a customer"), body: w("Останься в круге.", "Stay in the circle."), at } : { state: "sell", title: w("Продай брёвна", "Sell logs"), body: w("Встань в круг у кассы.", "Stand in the circle at the till."), at };
}
function campUnloadCopy233(g) {
  let w = estateWords, pad = g.pads.get("pad_wood"), wood = g.bagCount("log");
  if (pad?.built && g.onPad(pad) && (wood > 0 || g.stackPending233 > 0)) {
    if (g.bag.some((item) => item.startsWith("log_") && pad.spot.accepts.includes(item) && g.padRoom(pad, item) && !campOrderKeeps(g, pad, item)) || !wood && g.stackPending233 > 0) return [w("Разгружаем брёвна", "Unloading logs"), w("В ранце: ", "In the pack: ") + wood + "/" + g.cap];
    if (pad.stock.length >= pad.cap) return [w("Склад заполнен", "Log pile full"), w("Подожди свободного места.", "Wait for space to free up.")];
  }
  return [g.bagFull() ? w("Ранец полон", "Pack full") : w("Отнеси брёвна", "Carry the logs"), w("Встань на склад.", "Stand on the log pile.")];
}
function campUnloadLesson233(g) {
  let pad = g.pads.get("pad_wood");
  return g.estateLessons.seen.till || g.stats.firstSale >= 0 || g.isBuilt("workbench") || !pad?.built || !g.onPad(pad) ? null : g.bagCount("log") > 0 || g.stackPending233 > 0 ? pad.spot : null;
}
function campHandWeight234(phase, kind) {
  let step = (a, b) => {
    let t = Math.max(0, Math.min(1, (phase - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  return kind === "release" ? step(0, 0.1) * (1 - step(0.58, 0.91)) : step(0.19, 0.37) * (1 - step(0.76, 0.995));
}
var campHandScoop235 = [
  [0.18, 0.19, 0.12, -0.29, -0.16, 0],
  [0.31, 0.26, 0.29, -0.43, 0.13, 0],
  [0.43, 0.2, 0.3, -0.34, 0.24, 0],
  [0.58, 0.135, 0.23, -0.015, -0.62, 1],
  [0.69, 0.1, 0.125, 0.055, -0.51, 0.32],
  [0.79, 0.145, 0.085, -0.13, 0.23, 0.04],
  [0.9, 0.19, 0.04, -0.25, 0.09, 0],
  [1, 0.21, 5e-3, -0.29, 0, 0]
], campHandSnap235 = [
  [0, 0.21, 0.02, -0.29, 0, 0],
  [0.13, 0.28, -0.23, -0.1, -0.51, 0],
  [0.25, 0.34, -0.19, -0.065, -0.4, 0],
  [0.4, 0.41, 0.23, 0.08, 0.76, 1],
  [0.52, 0.33, 0.28, -8e-3, 0.56, 0.2],
  [0.65, 0.25, 0.15, -0.19, -0.32, 0.05],
  [0.79, 0.26, 0.09, -0.13, 0.17, 0],
  [0.95, 0.21, 0, -0.29, 0, 0],
  [1, 0.21, 0, -0.29, 0, 0]
];
function campHandBeat234(phase, kind) {
  let curve = kind === "release" ? campHandSnap235 : campHandScoop235;
  for (let i = 1; i < curve.length; i++) {
    let a = curve[i - 1], b = curve[i];
    if (phase > b[0]) continue;
    let x = Math.max(0, Math.min(1, (phase - a[0]) / (b[0] - a[0]))), u = x * x * (3 - 2 * x), read = (k) => a[k] + (b[k] - a[k]) * u;
    return { out: read(1), forward: read(2), y: read(3), roll: read(4), flick: read(5) };
  }
  let e = curve[curve.length - 1];
  return { out: e[1], forward: e[2], y: e[3], roll: e[4], flick: e[5] };
}
function campWristRibbon236(stage) {
  let geometry = new ke(), pos = new re(new Float32Array(42), 3), col = new re(new Float32Array(56), 4);
  pos.setUsage(35048), col.setUsage(35048), geometry.setAttribute("position", pos), geometry.setAttribute("color", col);
  let faces = [];
  for (let i = 0; i < 6; i++) faces.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  geometry.setIndex(faces);
  let mesh = new Ft(geometry, new we({ vertexColors: !0, transparent: !0, depthWrite: !1, depthTest: !1, side: oi, fog: !1 }));
  return mesh.name = "Wrist stroke · timber", mesh.renderOrder = 7, mesh.frustumCulled = !1, mesh.visible = !1, stage.scene.add(mesh), { mesh, pos, col, cam: new T(), across: new T(), along: new T(), at: new T() };
}
var CampTimberHand234 = class {
  constructor(stage) {
    this.stage = stage, this.stroke236 = null, this.strokeAge236 = 0, this.clearFrames236 = 0, this.screen236 = new T(), this.before236 = new T(), this.prev236 = new T(), this.was236 = !1, this.goal = new T(), this.filtered = new T(), this.dir = new T(), this.fist = new T(), this.shoulder = new T(), this.aim = new T(), this.forward = new T(), this.out = new T(), this.world = new pe(), this.twist = new pe(), this.z = new T(0, 0, 1), this.applied = !1, this.appliedFrames = 0, this.touchFrames = 0, this.restores = 0, this.lastError = 0, this.flickFrames = 0, this.sparkles = 0, this.scoopBursts235 = 0, this.snapBursts235 = 0, this.cool = 0;
  }
  restore() {
    this.applied && (this.upper.quaternion.copy(this.upperBase), this.lower.quaternion.copy(this.lowerBase), this.wrist.quaternion.copy(this.wristBase), this.applied = !1, this.restores++);
  }
  step(actor, path, state, dt, quiet) {
    this.cool = Math.max(0, this.cool - dt), this.strokeAge236 = Math.max(0, this.strokeAge236 - Math.min(dt, 0.055));
    let ch2 = actor.char;
    if (!path || !ch2 || quiet || state.down || state.chop || state.workTree || state.speed > 0.64 || actor.cartPull62) {
      this.weight = 0, this.activeKind = "", this.hasGoal = !1, this.was236 = !1, this.strokeAge236 = 0, this.stroke236 && (this.stroke236.mesh.visible = !1);
      return;
    }
    if (this.character !== ch2) {
      if (this.character = ch2, this.kit = riverArmPair(ch2), !this.kit) return;
      let arm2 = this.kit.right;
      this.upper = arm2.upper, this.lower = arm2.lower, this.wrist = arm2.fist, this.upperBase = arm2.upper.quaternion.clone(), this.lowerBase = arm2.lower.quaternion.clone(), this.wristBase = arm2.fist.quaternion.clone();
    }
    if (!this.kit) return;
    let arm = this.kit.right, p = campHandBeat234(path.phase, path.kind);
    arm.fist.getWorldPosition(this.fist), arm.upper.getWorldPosition(this.shoulder), this.before236.copy(this.fist), this.dir.set(1, 0, 0).applyQuaternion(path.rot), this.goal.copy(this.fist).sub(path.pos);
    let off = Math.max(-0.2, Math.min(0.2, this.goal.dot(this.dir)));
    this.goal.copy(path.pos).addScaledVector(this.dir, off), this.goal.y -= 0.058, ch2.body.getWorldQuaternion(this.world), this.forward.set(0, 0, 1).applyQuaternion(this.world), this.forward.y = 0, this.forward.normalize(), this.out.copy(this.shoulder).sub(actor.root.position), this.out.y = 0, this.out.addScaledVector(this.forward, -this.out.dot(this.forward)).normalize(), this.aim.copy(this.shoulder).addScaledVector(this.out, p.out).addScaledVector(this.forward, p.forward), this.aim.y += p.y;
    let cam = this.stage.camera.quaternion;
    this.screen236.set(1, 0, 0).applyQuaternion(cam), this.screen236.y = 0, this.screen236.normalize();
    let side = this.out.dot(this.screen236), move = path.kind === "release" ? 0.135 : 0.092;
    this.aim.addScaledVector(this.screen236, (side >= 0 ? 1 : -1) * move * (1 - Math.abs(side)) * p.flick), this.goal.distanceTo(this.shoulder) < 0.59 && p.flick < 0.36 && path.phase < 0.36 && this.aim.lerp(this.goal, 0.16), !this.hasGoal || this.activeKind !== path.kind ? (this.filtered.copy(this.aim), this.hasGoal = !0) : this.filtered.lerp(this.aim, Math.min(1, dt * 42 + 0.14)), this.activeKind = path.kind;
    let weight = Math.min(1, path.weight * 1.17);
    if (weight < 0.04) {
      this.weight = 0, this.was236 = !1, this.strokeAge236 = 0, this.stroke236 && (this.stroke236.mesh.visible = !1);
      return;
    }
    if (this.upperBase.copy(this.upper.quaternion), this.lowerBase.copy(this.lower.quaternion), this.wristBase.copy(this.wrist.quaternion), riverGrip(this.kit, arm, this.filtered.x, this.filtered.y, this.filtered.z), this.upper.quaternion.slerp(this.upperBase, 1 - weight), this.lower.quaternion.slerp(this.lowerBase, 1 - weight), this.wrist.quaternion.multiply(this.twist.setFromAxisAngle(this.z, p.roll * weight)), this.applied = !0, this.appliedFrames++, this.weight = weight, arm.fist.getWorldPosition(this.fist), this.lastError = this.fist.distanceTo(this.goal), this.lastError < 0.24 && this.touchFrames++, this.strokeStep236(p.flick, weight, path.kind), this.prev236.copy(this.fist), this.was236 = !0, p.flick > 0.66 && weight > 0.55 && (this.flickFrames++, this.cool <= 0 && this.stage.timber232)) {
      this.cool = 0.25, this.sparkles++;
      let { x, y, z } = this.fist, f = this.stage.timber232;
      path.kind === "release" ? (this.snapBursts235++, f.flash(x + this.out.x * 0.13, y + 0.075, z + this.out.z * 0.13, 0.108, 0.17, 0.15, "#ffce70"), f.flash(x + this.out.x * 0.26, y + 0.14, z + this.out.z * 0.26, 0.065, -0.3, 0.14, "#fff2bb")) : (this.scoopBursts235++, f.flash(x + this.forward.x * 0.09, y + 0.19, z + this.forward.z * 0.09, 0.087, 0.58, 0.19, "#fff6b8"), f.flash(x + this.forward.x * 0.04, y + 0.06, z + this.forward.z * 0.04, 0.053, 0.09, 0.16, "#c7e780"));
    }
  }
  strokeStep236(accent, weight, kind) {
    if (accent < 0.35 || weight < 0.45) {
      this.fadeStroke236();
      return;
    }
    let r = this.stroke236 ||= campWristRibbon236(this.stage), tip = this.fist, start = this.was236 ? this.prev236 : this.before236;
    if (start.distanceTo(tip) < 0.115 && (start = this.before236), r.along.copy(tip).sub(start), r.along.lengthSq() < 9e-3) {
      this.fadeStroke236();
      return;
    }
    r.cam.set(0, 0, 1).applyQuaternion(this.stage.camera.quaternion), r.across.copy(r.cam).cross(r.along).normalize();
    let warm = kind === "release", alpha = 0.88 * weight * accent;
    for (let i = 0; i < 7; i++) {
      let u = i / 6, bow = Math.sin(u * Math.PI), w = (0.017 + 0.037 * bow) * (warm ? 1 : 0.81);
      r.at.lerpVectors(start, tip, u).addScaledVector(r.across, (warm ? 0.1 : -0.087) * bow);
      let { x, y, z } = r.at;
      r.pos.setXYZ(i * 2, x - r.across.x * w, y - r.across.y * w, z - r.across.z * w), r.pos.setXYZ(i * 2 + 1, x + r.across.x * w, y + r.across.y * w, z + r.across.z * w), r.col.setXYZW(i * 2, warm ? 1 : 0.54, warm ? 0.75 : 0.87, warm ? 0.38 : 0.47, alpha * bow), r.col.setXYZW(i * 2 + 1, 1, warm ? 0.92 : 1, warm ? 0.66 : 0.8, alpha * bow * 0.54);
    }
    r.pos.needsUpdate = !0, r.col.needsUpdate = !0, r.mesh.material.opacity = 1, r.mesh.visible = !0, this.strokeAge236 = 0.095, this.clearFrames236++;
  }
  fadeStroke236() {
    let r = this.stroke236;
    r && (r.mesh.visible = this.strokeAge236 > 6e-3, r.mesh.material.opacity = Math.min(1, this.strokeAge236 / 0.095));
  }
}, CampScoopSeries237 = class {
  constructor() {
    this.age = 1, this.silence = 9, this.queued = !1, this.peak = !1, this.origin = new T(), this.nextOrigin = new T(), this.identity = new pe(), this.series = 0, this.received = 0, this.coalesced = 0, this.finished = 0;
  }
  begin() {
    this.origin.copy(this.nextOrigin), this.age = 0, this.peak = !1, this.series++;
  }
  note(origin) {
    let gap = this.silence;
    if (this.silence = 0, this.received++, gap < 0.36) {
      this.coalesced++;
      return;
    }
    this.nextOrigin.copy(origin), this.age >= 0.63 ? this.begin() : this.queued = !0;
  }
  update(dt, hand) {
    let old = this.age;
    if (this.silence += dt, this.age >= 0.63) return;
    if (this.age = Math.min(0.63, this.age + Math.min(0.075, Math.max(0, dt))), this.age >= 0.63) {
      this.finished++, this.queued && (this.queued = !1, this.silence < 0.43 && this.begin());
      return;
    }
    if (hand.weight > 0) return;
    let phase = this.age / 0.63;
    !this.peak && old / 0.63 < 0.584 && phase >= 0.584 && (this.peak = !0, phase = 0.584), hand.weight = campHandWeight234(phase, "catch"), hand.phase = phase, hand.kind = "catch", hand.pos.copy(this.origin), hand.rot.copy(this.identity);
  }
  clear() {
    this.age = 1, this.silence = 9, this.queued = !1, this.peak = !1;
  }
}, Gq = class {
  list = [];
  scoop237 = new CampScoopSeries237();
  handSample234 = { pos: new T(), rot: new pe(), kind: "", weight: 0 };
  p = new T();
  q = new pe();
  e = new Ai();
  add(t, e, i, n = {}) {
    n.hand234 === "catch" && this.scoop237.note(e), this.list.push({ item: t, from: e.clone(), to: i, t: 0, dur: n.dur ?? 0.35, h: n.h ?? 1.2, spin: (Math.random() - 0.5) * 10, wood: n.wood, settle: n.settle, quiet: n.quiet, startScale: n.startScale ?? 1, endScale: n.endScale ?? 1, carryYaw: n.carryYaw, endYaw: n.endYaw, onLand: n.onLand, timberPop232: n.timberPop232, stack233: n.stack233, hand234: n.hand234, delay: n.delay ?? 0 });
  }
  update(t, e) {
    let hand = this.handSample234;
    hand.weight = 0;
    let active = this.handFlight234;
    active && (!this.list.includes(active) || active.t >= active.dur * 0.91) && (active = this.handFlight234 = null);
    for (let i = 0; i < this.list.length; i++) {
      let n = this.list[i], elapsed = t;
      if (n.delay > 0) {
        let used = Math.min(elapsed, n.delay);
        if (n.delay -= used, elapsed -= used, elapsed <= 0) continue;
      }
      n.t += elapsed;
      let s = Math.min(1, n.t / n.dur), o = n.to(), stack = n.stack233 ? campStackFlight233(s) : null, flight = stack?.along ?? (n.settle ? Math.min(1, s / 0.79) : s);
      if (this.p.lerpVectors(n.from, o, flight), this.p.y += stack ? n.h * stack.rise + 0.083 * stack.rebound : n.wood ? 4 * n.h * flight * (1 - flight) : Math.sin(s * Math.PI) * n.h, n.settle && !stack && s > 0.79) {
        let land = (s - 0.79) / 0.21;
        this.p.y += 0.034 * 4 * land * (1 - land);
      }
      if (n.carryYaw === void 0 ? this.e.set(s * n.spin, s * n.spin * 0.6, 0) : this.e.set(stack?.angle ?? 0, campAngleMix(n.carryYaw, n.endYaw(), flight * flight * (3 - 2 * flight)), n.quiet ? 0 : Math.sin(flight * Math.PI) * (stack ? 0.32 : 0.095), "YXZ"), this.q.setFromEuler(this.e), n.hand234 === "release") {
        let w = campHandWeight234(s, n.hand234);
        if (!active && w > 0.045 && s < (n.hand234 === "release" ? 0.43 : 0.66) && (active = this.handFlight234 = n), n === active) {
          let peak = n.hand234 === "release" ? 0.376 : 0.556, phase = !n.handPeak234 && s >= peak ? (n.handPeak234 = !0, peak + 0.027) : s;
          hand.weight = campHandWeight234(phase, n.hand234), hand.kind = n.hand234, hand.phase = phase, hand.pos.copy(this.p), hand.rot.copy(this.q);
        }
      }
      let scale = n.startScale + (n.endScale - n.startScale) * flight + (n.timberPop232 ? 0.15 * Math.sin(Math.PI * flight) : 0);
      n.item === "coin" ? e.addCoin(this.p, this.q, 1.1) : e.add(n.item, this.p, this.q, scale), s >= 1 && (this.list.splice(i--, 1), n.onLand?.());
    }
    this.scoop237.update(t, hand);
  }
  clear() {
    this.list = [], this.handFlight234 = null, this.scoop237.clear();
  }
}, uA = class {
  constructor(t = 0.32, e = 0.5, i = 1) {
    this.backOff = t, this.y0 = e, this.scale = i;
  }
  sx = 0;
  sz = 0;
  vx = 0;
  vz = 0;
  pvx = 0;
  pvz = 0;
  base = new T();
  fwd = new T();
  right = new T();
  heights = [];
  squash = 0;
  yaw = 0;
  update(t, e, i, n, s, o) {
    if (this.fwd.set(Math.sin(n), 0, Math.cos(n)), this.right.set(this.fwd.z, 0, -this.fwd.x), this.yaw = n, this.base.set(e - this.fwd.x * this.backOff * this.scale, this.y0 * this.scale, i - this.fwd.z * this.backOff * this.scale), !(t > 0)) return;
    let forward = this.fwd, right = this.right, ax2 = (s - this.pvx) / t, az = (o - this.pvz) / t;
    this.pvx = s, this.pvz = o;
    let targetX = Ti.clamp(-Math.hypot(s, o) * 0.012 - (ax2 * forward.x + az * forward.z) * 25e-4, -0.07, 0.07), targetZ = Ti.clamp(-(ax2 * right.x + az * right.z) * 2e-3, -0.05, 0.05), omega = 10.5, attenuation = Math.exp(-omega * t), x = this.sx - targetX, z = this.sz - targetZ, fx2 = this.vx + omega * x, fz = this.vz + omega * z;
    this.sx = targetX + (x + fx2 * t) * attenuation, this.sz = targetZ + (z + fz * t) * attenuation, this.vx = (this.vx - omega * fx2 * t) * attenuation, this.vz = (this.vz - omega * fz * t) * attenuation, this.squash = Math.max(0, this.squash - t * 5);
  }
  layout(t, e) {
    let i = nt.hero.height * 1.6, n = 0, s = Math.min(t.length, e);
    for (let l = 0; l < s; l++) n += Ls[t[l]].h;
    let o = n * this.scale > i ? i / (n * this.scale) : 1, r = 0;
    this.heights.length = 0;
    for (let l = 0; l < s; l++) this.heights.push(r), r += Ls[t[l]].h * o;
    return this.heights.push(r), o;
  }
  tmp = new T();
  slotPos(t, e = this.tmp) {
    let i = (this.heights[Math.min(t, this.heights.length - 1)] ?? 0) * this.scale, n = Math.min(1, i / 1.6);
    return e.copy(this.base), e.y += i + 0.1 * this.scale, e.addScaledVector(this.fwd, this.sx * n), e.addScaledVector(this.right, this.sz * n), e;
  }
  slotQuat(t, e) {
    this.heights[Math.min(t, this.heights.length - 1)];
    let i = 1;
    return jd.set(this.sx * i * 0.6, this.yaw + t * 37 % 7 * 0.025 - 0.07, -this.sz * i * 0.6, "YXZ"), e.setFromEuler(jd);
  }
  render(t, e, i, n) {
    let s = Math.min(i, e.length), o = this.layout(e.slice(0, s), n), r = Math.min(s, n);
    for (let l = 0; l < r; l++) {
      let c = this.slotPos(l, Oq);
      this.slotQuat(l, Jd);
      let h = l === r - 1 ? this.squash : 0;
      t.addSq(e[l], c, Jd, this.scale * (1 + h * 0.25), this.scale * o * (1 - h * 0.35));
    }
  }
  topPos(t = new T()) {
    return t.copy(this.slotPos(this.heights.length - 1));
  }
}, jd = new Ai(), Oq = new T(), Jd = new pe();
function Zd(a, t, e, i, n, s, o = 3, r = 0.5, l = 0.22) {
  let c = Math.floor(e / (o * o)), h = e % (o * o), d = Math.floor(h / o), u = h % o, A = Ls[i].h, p = c % 2 === 1, g = (o - 1) / 2, m = (u - g) * r * (i === "log_pine" ? 0.45 : i === "plank_pine" ? 0.42 : 0.9), f = (d - g) * r * (i === "meat" ? 0.7 : 1.05), x = p ? f : m, M = p ? m : f;
  return n.set(a + x * 1, l + c * A + A * 0.5, t + M), s.setFromAxisAngle(Yq, p ? 0 : Math.PI / 2), n;
}
var Yq = new T(0, 1, 0), Xd = { wood: { DarkWood: "#8a5530", LightGrey: "#d9a066", Red: "#c46a34" }, stone: { DarkWood: "#7a4a26", LightGrey: "#9aa3ad", Red: "#e9d39c" }, copper: { DarkWood: "#5e3820", LightGrey: "#d0763a", Red: "#f2c27e" }, iron: { DarkWood: "#4a3020", LightGrey: "#7f93a8", Red: "#c9d2dc" }, steel: { DarkWood: "#3d2a1c", LightGrey: "#dfe8f0", Red: "#b87333" } };
function Wq(a, t) {
  let e = nt.axes[t] ?? nt.axes[nt.axes.length - 1], i = Xd[e.id] ?? Xd.stone, n = (e.sharp ?? 0) * 0.12;
  return n ? { ...i, LightGrey: "#" + new lt(i.LightGrey).lerp(new lt("#ffffff"), n).getHexString() } : i;
}
var Kq = { handle_mat: "#a07a50", head_mat: "#6b4a30", bands_mat: "#e0b060" }, Hq = {};
function campCutPhase(game, target) {
  let h = game.world.hero;
  return ((game.axe.angle - Math.atan2(target.x - h.x, target.z - h.z)) / (Math.PI * 2) + 2) % 1;
}
function campAngleMix(from, to2, k) {
  return from + Math.atan2(Math.sin(to2 - from), Math.cos(to2 - from)) * k;
}
function campSwingCurve(phase, values) {
  let beats = [0, 0.13, 0.43, 0.68, 0.84, 1];
  for (let i = 1; i < beats.length; i++) if (phase <= beats[i]) {
    let u = (phase - beats[i - 1]) / (beats[i] - beats[i - 1]), ease = u * u * (3 - 2 * u);
    return values[i - 1] + (values[i] - values[i - 1]) * ease;
  }
  return values[0];
}
var campAxeYaw = [0, 0.28, 0.64, 0.93, 0.87, 0], campAxeLift = [-0.06, -0.25, 0.48, 1.05, 0.99, -0.06], campSlashPose = [0.49, 0.59, 0.83, 0.09, 0.27, 0.49];
function campSetWorkPose(hero, state) {
  let target = state.workTree, character = hero.char;
  if (!target || state.down || !character?.actions.has("SwordSlash")) return !1;
  let clip = character.actions.get("SwordSlash");
  character.play("SwordSlash", 0.1), clip.enabled = !0, clip.timeScale = 0;
  let cycle;
  return state.workPhase >= 0.43 && state.workPhase < 0.68 ? cycle = (0.83 + (state.workPhase - 0.43) / 0.25 * 0.26) % 1 : cycle = campSwingCurve(state.workPhase, campSlashPose), clip.time = Math.min(0.9999, cycle) * clip.getClip().duration, !0;
}
function campRifleShape(b, level) {
  let stock = ["", "#985e3d", "#815238", "#654936"][level], trim = ["", "#796c52", "#c69c59", "#d4b97c"][level], blue = ["", "#4a5456", "#46575a", "#45545e"][level], butt = ["", "#6e4e3b", "#536154", "#5b6865"][level];
  function profile(loop, width, colour) {
    for (let i = 0; i < loop.length; i++) {
      let a = loop[i], d = loop[(i + 1) % loop.length], L = [-width, a[1], a[0]], R = [width, a[1], a[0]], P = [width, d[1], d[0]], Q = [-width, d[1], d[0]];
      b.quad(L, Q, P, R, colour, i % 3 === 0 ? 0.87 : 0.99);
    }
    for (let side of [-1, 1]) for (let k = 1; k < loop.length - 1; k++) {
      let points = [loop[0], loop[k], loop[k + 1]].map((p) => [side * width, p[1], p[0]]);
      b.face(...points, colour, side === 1 ? 1.08 : 0.96);
    }
  }
  function round(y, z02, z12, r02, r12, color, n = 8) {
    for (let i = 0; i < n; i++) {
      let a = (i + 0.5) * Math.PI * 2 / n, v = (i + 1.5) * Math.PI * 2 / n, at = (t, z, r) => [Math.cos(t) * r, y + Math.sin(t) * r, z];
      b.quad(at(a, z02, r02), at(v, z02, r02), at(v, z12, r12), at(a, z12, r12), color, 0.86 + 0.15 * (0.5 + 0.5 * Math.sin(a))), b.face([0, y, z12], at(a, z12, r12), at(v, z12, r12), color, 0.86);
    }
  }
  let heel = -0.33, front = level === 1 ? 0.56 : level === 2 ? 0.61 : 0.67;
  profile([[heel, -0.136], [heel + 5e-3, 7e-3], [-0.224, 0.037], [-0.066, 0.026], [-0.032, -3e-3], [-0.118, -0.045], [-0.228, -0.076]], 0.043, stock), profile([[-0.13, -0.044], [-0.086, 0.023], [5e-3, 6e-3], [0.021, -0.032], [-0.043, -0.109], [-0.071, -0.105]], 0.035, stock), profile([[heel - 0.022, -0.134], [heel - 0.015, 8e-3], [heel + 3e-3, 0.01], [heel + 2e-3, -0.137]], 0.046, butt), profile([[-0.028, -0.04], [-0.035, 0.027], [0.083, 0.039], [0.269, 0.021], [0.292, -0.012], [0.209, -0.037], [0.065, -0.042]], 0.04, stock), round(0.046, -0.089, 0.095, 0.044, 0.039, blue), round(0.056, 0.076, front, 0.029, level === 3 ? 0.026 : 0.019, blue, 10);
  for (let z of level === 1 ? [0.126] : level === 2 ? [0.107, 0.249] : [0.112, 0.239, 0.32])
    round(0.043, z, z + 0.021, 0.035, 0.035, trim);
  for (let side of [-1, 1]) {
    let x = side * 0.044;
    b.quad([x, -0.058, -0.293], [x, -0.037, -0.247], [x, -0.023, -0.179], [x, -0.044, -0.217], level === 3 ? "#a28d62" : "#b08156", 0.95), level > 1 && b.quad([x, -0.07, -0.279], [x, -0.066, -0.268], [x, -0.035, -0.196], [x, -0.039, -0.214], trim);
  }
  if (level === 2 && (profile([[0.103, -0.03], [0.28, -0.015], [0.34, 0.013], [0.294, 0.022], [0.133, 8e-3]], 0.033, "#976b45"), b.box(0, 0.1, -0.051, 0.038, 0.027, 0.035, trim)), level === 3) {
    round(0.118, -0.118, 0.12, 0.032, 0.036, "#3b494b"), round(0.118, -0.134, -0.096, 0.041, 0.038, trim), round(0.118, 0.111, 0.151, 0.034, 0.051, trim), round(0.118, 0.149, 0.154, 0.038, 0.037, "#76a1a4");
    for (let z of [-0.064, 0.065]) b.box(0, 0.085, z, 0.043, 0.062, 0.026, blue);
  }
  return b.box(0, 0.084, front - 0.043, 0.018, 0.036, 0.022, level === 1 ? blue : trim), front;
}
function campRifleBadge(level) {
  let n = Math.max(1, Math.min(3, Number(level) || 1));
  return '<i class="camp-rifle-badge rifle-grade-' + Math.round(n) + '" aria-hidden="true"></i>';
}
function campRifleProp(level) {
  let batch = new CampTimberBatch(), muzzle = campRifleShape(batch, level), mesh = batch.mesh("ranger-rifle-grade-" + level), tip = new rt();
  return tip.name = "flash-socket", tip.position.set(0, 0.056, muzzle), mesh.add(tip), mesh.userData.tip = tip, mesh;
}
function campRifleRig(stage) {
  return stage.rifleRig34 ??= new CampRifleRig(stage);
}
var CampRifleRig = class {
  constructor(stage) {
    this.stage = stage, this.root = new rt(), this.root.name = "rangers-field-equipment", this.tool = new rt(), this.root.add(this.tool), stage.scene.add(this.root), this.tools = [], this.pool = [], this.pending = [], this.last = null, this.kick = 2, this.shoulder = new T(), this.aim = new T(), this.forward = new T(), this.grip = new T(), this.axis = new T(0, 0, 1), this.point = new T(), this.muzzle = new T(), this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.tool.visible = !1;
  }
  queue(e) {
    !e.to || !e.from || !Number.isFinite(e.to.x + e.to.y + e.to.z + e.from.x + e.from.y + e.from.z) || (this.last = e, this.kick = 0, this.pending.push(e), this.pending.length > 3 && this.pending.shift());
  }
  pose(dt) {
    let stage = this.stage, g = stage.handAxe.game, actor = stage.hero.char, target = g.axe.rifleTarget, finishing = !!this.last && this.kick < 0.22, visible = !!actor && (!!target || finishing);
    if (this.tool.visible !== visible && (this.tool.visible = visible, stage.handAxe.group.visible = !visible), !visible) return;
    let tier = Math.round(Math.min(3, Math.max(1, g.rifleHunt?.level || this.last?.level || 1)));
    this.tier !== tier && (this.prop && (this.prop.visible = !1), this.prop = this.tools[tier] ??= campRifleProp(tier), this.prop.parent || this.tool.add(this.prop), this.prop.visible = !0, this.tier = tier), this.character !== actor && (this.character = actor, this.arms = riverArmPair(actor));
    let h = g.world.hero, to2 = finishing ? this.last.to : target, at = to2.position || to2;
    if (!Number.isFinite(at.x + at.z)) return;
    let y = Number.isFinite(at.y) ? at.y : { hare: 0.32, fox: 0.48, boar: 0.67, deer: 0.95, wolf: 0.69, bull: 1.02, moose: 1.19 }[to2.kind] || 0.7, yaw = Math.atan2(at.x - h.x, at.z - h.z), kick = this.quiet.matches ? 0 : this.kick < 0.22 ? Math.exp(-this.kick * 17) : 0;
    if (actor.body.rotation.y = campAngleMix(actor.body.rotation.y, yaw, Math.min(1, dt * 26 + 0.27)), actor.body.rotation.x -= kick * 0.036, actor.root.updateWorldMatrix(!0, !0), this.arms ? this.arms.right.upper.getWorldPosition(this.shoulder) : this.shoulder.set(h.x + 0.12 * Math.cos(yaw), g.heroKind === "goblin" ? 0.81 : 1.01, h.z - 0.12 * Math.sin(yaw)), this.aim.set(at.x, y, at.z), this.forward.copy(this.aim).sub(this.shoulder).normalize(), this.forward.lengthSq() || this.forward.set(Math.sin(yaw), 0, Math.cos(yaw)), this.tool.position.copy(this.shoulder).addScaledVector(this.forward, 0.14 - kick * 0.1), this.tool.position.y -= 0.1, this.forward.y += kick * 0.11, this.forward.normalize(), this.tool.quaternion.setFromUnitVectors(this.axis, this.forward), this.tool.rotation.order = "YXZ", this.tool.rotation.y = Math.atan2(this.forward.x, this.forward.z), this.tool.rotation.x = -Math.asin(Math.max(-1, Math.min(1, this.forward.y))), this.tool.rotation.z = 0.015, this.arms) {
      let hand = (arm, z, y3) => {
        this.grip.set(0, y3, z), this.tool.localToWorld(this.grip), riverGrip(this.arms, arm, this.grip.x, this.grip.y, this.grip.z);
      };
      hand(this.arms.right, -0.036, -0.036), hand(this.arms.left, 0.193, -0.01);
    }
    this.prop.userData.tip.getWorldPosition(this.muzzle);
  }
  effect() {
    let root = new rt();
    this.root.add(root);
    let material = (color, opacity = 1) => new we({ color, transparent: !0, opacity, depthWrite: !1, fog: !0, side: oi }), flash = new rt(), burst = new CampTimberBatch();
    for (let i = 0; i < 7; i++) {
      let angle = i * 0.8976, r = 0.055 + i % 3 * 0.01, dx2 = Math.cos(angle) * r, dy = Math.sin(angle) * r;
      burst.face([-0.018, 6e-3, 0], [dx2, dy, 0.032], [0, 0, i % 2 ? 0.105 : 0.19], i % 2 ? "#ffce69" : "#fff0b5");
    }
    let flashMesh = burst.mesh("brief-lens-flare");
    flashMesh.material = material("#ffe19e"), flash.add(flashMesh), root.add(flash);
    let streak = new Ft(new Zi(0.021, 1), material("#f7e3ab", 0.8));
    streak.geometry.rotateX(Math.PI / 2), streak.castShadow = !1, root.add(streak);
    let dustMat = material("#d3c39b"), puff = new Ft(new ki(0.055, 6, 4), dustMat);
    root.add(puff);
    let bloom = new Ft(new ki(0.038, 5, 3), material("#e3d9ac"));
    root.add(bloom);
    let ring = new Ft(new Xs(0.15, 0.17, 20), material("#eacd82", 0.95));
    ring.rotation.x = -Math.PI / 2, root.add(ring);
    let flecks = [];
    for (let i = 0; i < 6; i++) {
      let m = new Ft(new Mi(0.028, 0.011, 0.019), i % 2 ? material("#d3bd82") : material("#9a9860"));
      root.add(m), flecks.push(m);
    }
    root.visible = !1;
    let e = { root, flash, flashMesh, streak, puff, bloom, ring, flecks, from: new T(), to: new T(), dir: new T(), age: 1, down: !1 };
    return this.pool.push(e), e;
  }
  start(evt) {
    let slot = this.pool.find((e) => !e.root.visible);
    slot || (slot = this.pool.length < 3 ? this.effect() : this.pool.reduce((a, b) => a.age > b.age ? a : b));
    let p = slot;
    this.point.set(evt.from.x, evt.from.y, evt.from.z), p.from.copy(this.tool.visible && this.point.distanceToSquared(this.muzzle) < 4 ? this.muzzle : this.point), p.to.set(evt.to.x, evt.to.y, evt.to.z), p.dir.copy(p.to).sub(p.from).normalize(), p.down = evt.down === !0, p.age = 0, p.root.visible = !0, p.flash.position.copy(p.from), p.flash.quaternion.setFromUnitVectors(this.axis, p.dir), p.streak.quaternion.copy(p.flash.quaternion), p.ring.position.copy(p.to), p.ring.position.y = 0.091, p.quiet = this.quiet.matches, p.boost = Math.min(3, Math.max(1, evt.level || 1)), campRifleSound(p.boost, p.down);
  }
  animate(p) {
    let t = p.age, quiet = p.quiet;
    p.flash.visible = t < 0.092;
    let flick = Math.max(0.01, 1 - t / 0.095) * (quiet ? 0.62 : 1);
    if (p.flash.scale.setScalar(flick * (0.92 + p.boost * 0.1)), p.flashMesh.material.opacity = 0.92 * flick, p.streak.visible = !quiet && t < 0.105, p.streak.visible) {
      let pos = Math.min(0.94, t / 0.1 + 0.1);
      p.streak.position.lerpVectors(p.from, p.to, pos), p.streak.scale.set(1, 1, Math.max(0.16, Math.min(0.8, p.from.distanceTo(p.to) * 0.15))), p.streak.material.opacity = 0.64 * (1 - t / 0.105);
    }
    let impact = Math.max(0, t - 0.07), f = Math.min(1, impact / 0.38);
    p.puff.visible = t < 0.32, this.point.copy(p.from).addScaledVector(p.dir, 0.035 + 0.22 * t), this.point.y += 0.36 * t, p.puff.position.copy(this.point), p.puff.scale.setScalar((0.52 + 1.4 * t) * (quiet ? 0.6 : 1)), p.puff.material.opacity = 0.43 * Math.max(0, 1 - t / 0.32), p.bloom.visible = t > 0.055 && impact < 0.24, p.bloom.position.copy(p.to), p.bloom.position.y += impact * 0.19, p.bloom.scale.setScalar(1 + impact * 4), p.bloom.material.opacity = Math.max(0, 0.65 - impact * 2.7), p.ring.visible = p.down && t > 0.07 && f < 1, p.ring.scale.setScalar(0.5 + f * (quiet ? 1.4 : 3.5)), p.ring.material.opacity = 0.86 * (1 - f), p.flecks.forEach((m, i) => {
      if (m.visible = !quiet && t > 0.058 && impact < 0.37, !m.visible) return;
      let a = i * 2.39 + p.to.z, side = (0.34 + i * 0.065) * impact;
      m.position.set(p.to.x + Math.cos(a) * side, p.to.y + (0.57 + i % 3 * 0.13) * impact - 2.1 * impact * impact, p.to.z + Math.sin(a) * side), m.rotation.set(a + impact * 3, impact * 5, 0), m.material.opacity = 0.78 * (1 - f);
    }), t > 0.48 && (p.root.visible = !1);
  }
  step(dt) {
    let time = Math.min(0.11, Math.max(0, dt));
    this.pose(time);
    for (let e of this.pending) this.start(e);
    this.pending.length = 0;
    for (let e of this.pool) e.root.visible && (this.animate(e), e.age += time);
    this.kick += time;
  }
};
function campRifleSound(level, down) {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running") return;
  let key = "ranger-game-pop-" + level;
  if (!pt.buf.has(key)) {
    let buf = pt.ctx.createBuffer(1, Math.ceil(7497.000000000001), 22050), out = buf.getChannelData(0), seed = 441 + level, soft = 0, phase = 0;
    for (let i = 0; i < out.length; i++) {
      let t = i / 22050;
      seed = seed * 16807 % 2147483647;
      let white = seed / 1073741824 - 1;
      soft = 0.5 * soft + 0.5 * white, phase += 2 * Math.PI * (76 + level * 11 + 125 * Math.exp(-35 * t)) / 22050;
      let transient = 0.63 * Math.exp(-t * 52) * soft + 0.31 * Math.exp(-t * 20) * Math.sin(phase);
      out[i] = transient + (t > 0.062 ? 0.11 * Math.exp(-(t - 0.062) * 26) * soft : 0);
    }
    pt.buf.set(key, buf);
  }
  pt.play(key, { vol: 0.68 });
}
function campPoseAxe(weapon, hero, state) {
  let target = state.workTree, axe = weapon?.axes[0];
  if (!target || !axe || !hero.char || weapon.weapon !== "axe" || weapon.axes.length !== 1) return;
  let data = weapon.workGrip ??= { fist: null, character: null, at: new T(), axis: new T() };
  if (data.character !== hero.char && (data.character = hero.char, data.fist = hero.char.skinMesh?.skeleton.bones.find((b) => b.name === "FistR")), !data.fist) return;
  data.fist.getWorldPosition(data.at);
  let phase = state.workPhase, dx2 = target.x - data.at.x, dz = target.z - data.at.z, yaw = Math.atan2(dx2, dz) + campSwingCurve(phase, campAxeYaw), distance = Math.hypot(dx2, dz), grove = weapon.grove, treeScale = grove.size[target.idx] || 1, model = campSpruceUse194(grove, target) ? grove.spruceNear194 : grove[grove.kind[target.idx]] || grove.mesh, radius = (grove.cuts.sources.get(model)?.section.radius || 0.19) * treeScale, basePitch = Math.atan2(campCutHeight * treeScale + campTerrainOffset187(weapon.game, target.x, target.z) - data.at.y, Math.max(0.1, distance - radius)), lift = basePitch + campSwingCurve(phase, campAxeLift);
  data.axis.set(Math.sin(yaw) * Math.cos(lift), Math.sin(lift), Math.cos(yaw) * Math.cos(lift));
  let scale = Math.min(1.42, Math.max(0.84, (distance - radius + 0.02) / 0.77));
  axe.scale.setScalar(scale * Math.max(0.1, weapon.game.axe.show)), axe.position.copy(data.at).addScaledVector(data.axis, 0.3 * scale), axe.rotation.order = "YXZ", axe.rotation.set(Math.PI / 2 - lift, yaw, -0.15), axe.userData.spin.rotation.set(0, Math.PI * 0.46, 0), axe.visible = !0, campChopRibbon232(weapon, data.at, scale, phase, yaw - campSwingCurve(phase, campAxeYaw), basePitch, !state.timberMotion232);
}
var jq = class {
  constructor(t) {
    this.game = t, this.trailGeo = new ke();
    let e = new Float32Array(this.N * 2 * 3), i = new Float32Array(this.N * 2 * 4);
    this.trailGeo.setAttribute("position", new re(e, 3)), this.trailGeo.setAttribute("color", new re(i, 4));
    let n = [];
    for (let s = 0; s < this.N - 1; s++) n.push(s * 2, s * 2 + 1, s * 2 + 2, s * 2 + 1, s * 2 + 3, s * 2 + 2);
    this.trailGeo.setIndex(n), this.trail = new Ft(this.trailGeo, new we({ vertexColors: !0, transparent: !0, depthWrite: !1, side: oi, fog: !1 })), this.trail.frustumCulled = !1, this.trail.renderOrder = 3, this.group.add(this.trail);
    for (let s = 0; s < this.N; s++) this.trailPts.push(new T());
  }
  group = new rt();
  axes = [];
  proto = null;
  club = null;
  clubLoading = !1;
  pick = null;
  pickLoading = !1;
  lvl = -1;
  weapon = "axe";
  trail;
  trailPts = [];
  trailGeo;
  N = 18;
  swap = 0;
  async load() {
    let t = await Xe("q:S_Axe");
    this.proto = t.scene;
  }
  rebuild(t, e) {
    let i = e === "club" ? this.club : e === "pick" ? this.pick : this.proto;
    if (!i) return;
    for (let o of this.axes) o.removeFromParent();
    this.axes = [];
    let n = e === "club" || e === "pick" ? 1 : this.game.axeDef.n, s = e === "club" ? Kq : e === "pick" ? Hq : Wq(this.game, t);
    for (let o = 0; o < n; o++) {
      let r = i.clone(!0), l = new Ee().setFromObject(r), c = l.getSize(new T()), h = 0.95 / Math.max(c.x, c.y, c.z);
      r.scale.setScalar(h);
      let d = l.getCenter(new T()).multiplyScalar(h);
      r.position.sub(d);
      let u = new we({ color: "#2a1a10", side: Ye, fog: !1 }), A = [];
      r.traverse((m) => {
        m.isMesh && A.push(m);
      });
      for (let m of A) {
        let f = m.material, x = f.name === "LightGrey" || f.name === "bands_mat" || f.name === "eye_mat";
        m.material = new Ue({ color: s[f.name] ?? f.color, roughness: 0.5, metalness: 0, emissive: x ? s[f.name] ?? "#ffffff" : "#000000", emissiveIntensity: x ? 0.25 : 0 }), m.castShadow = !0, m.frustumCulled = !1, m.geometry.computeBoundingBox();
        let M = m.geometry.boundingBox.getCenter(new T()), b = m.geometry.boundingBox.getSize(new T()), V = new Ft(m.geometry, u), S = 0.045 / h, w = (C) => 1 + Math.min(0.35, S / Math.max(C, 1e-4));
        V.scale.set(w(b.x), w(b.y), w(b.z)), V.position.copy(M).multiply(new T(1 - V.scale.x, 1 - V.scale.y, 1 - V.scale.z)), V.frustumCulled = !1, m.add(V);
      }
      let p = new rt(), g = new rt();
      g.add(r), p.add(g), p.userData.spin = g, this.group.add(p), this.axes.push(p);
    }
    this.lvl = t, this.weapon = e;
  }
  swapAnim() {
    this.swap = 1;
  }
  update(t) {
    let e = this.game, i = Gt.weapon(e);
    i === "rifle" && (i = "axe"), i === "club" && !this.club && (i = "axe", this.clubLoading || (this.clubLoading = !0, Xe("q:P_Club").then((u) => this.club = u.scene))), i === "pick" && !this.pick && (i = "axe", this.pickLoading || (this.pickLoading = !0, Xe("q:P_Pickaxe").then((u) => this.pick = u.scene))), (e.up.axe !== this.lvl || i !== this.weapon) && (i !== this.weapon && this.lvl >= 0 && (this.swap = 1), this.rebuild(e.up.axe, i));
    let n = e.world.hero, s = e.axeDef.radius * 0.88, o = e.axe.show;
    this.swap = Math.max(0, this.swap - t * 1.5);
    let r = o <= 0 ? 0 : o < 1 ? 1 - Math.pow(1 - o, 3) * 1 + Math.sin(o * Math.PI) * 0.25 : 1, l = Math.max(r, this.swap);
    this.axes.forEach((u, A) => {
      let p = e.axe.angle + A / this.axes.length * Math.PI * 2, g = s * (0.35 + 0.65 * l);
      u.position.set(n.x + Math.sin(p) * g, 0.7 + (1 - l) * 0.5, n.z + Math.cos(p) * g), u.rotation.set(0, p + Math.PI / 2, 0), u.userData.spin.rotation.set(Math.PI / 2, 0, -0.9), u.scale.setScalar(Math.max(1e-4, l) * (1 + this.swap * 0.4)), u.visible = l > 0.01;
    });
    let held = !!e.axe.target && i === "axe" && this.axes.length === 1, c = this.axes[0];
    if (held) {
      this.wasHeld = !0, this.trail.visible = !1;
      return;
    }
    if (this.wasHeld) {
      this.chopFrames232 = 0;
      for (let v of this.trailPts) c && v.copy(c.position);
      this.wasHeld = !1;
    }
    let h = this.trailGeo.getAttribute("position"), d = this.trailGeo.getAttribute("color");
    if (c && l > 0.05) {
      for (let u = this.N - 1; u > 0; u--) this.trailPts[u].copy(this.trailPts[u - 1]);
      this.trailPts[0].copy(c.position);
    } else for (let u of this.trailPts) u.set(n.x, -5, n.z);
    for (let u = 0; u < this.N; u++) {
      let A = this.trailPts[u], p = 0.2 * (1 - u / this.N);
      h.setXYZ(u * 2, A.x, A.y + p, A.z), h.setXYZ(u * 2 + 1, A.x, A.y - p, A.z);
      let g = (1 - u / this.N) * 0.55 * l;
      d.setXYZW(u * 2, 1, 1, 0.95, g), d.setXYZW(u * 2 + 1, 1, 1, 0.95, g);
    }
    h.needsUpdate = !0, d.needsUpdate = !0, this.trail.visible = l > 0.05;
  }
}, Jq = ["q:Casual_Male", "q:Casual_Female"], Zq = ["#f4c09a", "#e8a77c", "#c98a5e", "#f7d2b0", "#a8714a", "#efb48a"], Xq = ["#4f9ad8", "#f2b33d", "#8a6ad8", "#5fbf6a", "#ef7a5a", "#e05a8a"], _q = ["#3d4f7a", "#6a4a32", "#4a5a3a", "#5a3d6a", "#2f3f5f", "#7a5a3a"], $q = ["#5a3a22", "#2a1a10", "#c8862a", "#8a4a22", "#e0b860", "#3a2a1a"];
function t1(a) {
  return { Skin: Zq[a % 6], Shirt: Xq[a % 6], Pants: _q[(a * 5 + 1) % 6], Belt: "#3a2414", Face: "#2a1a10", Hair: $q[(a * 7 + 2) % 6] };
}
var e1 = class {
  constructor(t) {
    this.game = t;
  }
  group = new rt();
  gltfs = [];
  views = /* @__PURE__ */ new Map();
  pool = /* @__PURE__ */ new Map();
  p = new T();
  q = new pe();
  fwd = new T();
  async load() {
    this.gltfs = await Promise.all(Jq.map((t) => Xe(t)));
  }
  handPos(t, e, i = new T()) {
    this.fwd.set(Math.sin(t.rot), 0, Math.cos(t.rot));
    let n = 0;
    for (let s = 0; s < e; s++) n += Ls[t.want].h;
    return i.set(t.x + this.fwd.x * 0.32, 0.62 + n, t.z + this.fwd.z * 0.32);
  }
  get(t) {
    let e = this.views.get(t.id);
    if (e) return e;
    let i = `${t.model}:${t.variant}`;
    if (e = this.pool.get(i)?.pop(), !e) {
      let n = new _n(this.gltfs[t.model % this.gltfs.length], t1(t.variant), 1.22), s = ui(0.42, 0.36);
      n.root.add(s), e = { ch: n, shadow: s, seen: !0, key: i };
    }
    return e.ch.root.visible = !0, this.group.add(e.ch.root), this.views.set(t.id, e), e;
  }
  update(t, e, i, n) {
    for (let s of this.views.values()) s.seen = !1;
    for (let s of this.game.customers) {
      if (s.outing51) {
        let held = Math.max(0, s.got.length - (i.get(s.id) ?? 0));
        for (let j = 0; j < held; j++)
          s.grip51 && Math.hypot(s.grip51.x - s.x, s.grip51.z - s.z) < 0.82 ? this.p.copy(s.grip51) : this.handPos(s, j, this.p), this.q.setFromAxisAngle(Xt.DEFAULT_UP, s.rot + Math.PI / 2), e.add(s.got[j], this.p, this.q, 0.86);
        continue;
      }
      let o = this.get(s);
      o.seen = !0;
      let r = o.ch;
      r.root.position.set(s.x, 0, s.z);
      let l = s.rot - r.body.rotation.y;
      l = Math.atan2(Math.sin(l), Math.cos(l)), r.body.rotation.y += l * Math.min(1, t * 10);
      let goods51 = s.state === "leave" && s.paidParcel51 ? s.paidParcel51 : s.got, c = goods51.length > 0, h = s.moving ? c ? "Walk_Carry" : "Walk" : c ? "Walk_Carry" : "Idle";
      r.play(h);
      let d = r.actions.get("Walk_Carry");
      d && (d.timeScale = s.moving ? 1 : 0);
      let close51 = n(s.x, s.z);
      close51 && r.mixer.update(t);
      let A = Math.max(0, goods51.length - (i.get(s.id) ?? 0));
      campDrawPurchase51(this, o, s, goods51, A, e, close51);
    }
    for (let [s, o] of this.views) {
      if (o.seen) continue;
      o.ch.root.removeFromParent(), this.views.delete(s);
      let r = this.pool.get(o.key) ?? [];
      r.push(o), this.pool.set(o.key, r);
    }
  }
}, i1 = class {
  constructor(t = 260) {
    this.cap = t, this.mesh = new ze(new qi(0.06, 0), new _s({ color: "#ffffff" }), t), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.mesh.name = "vfx", this.mesh.setColorAt(0, new lt());
  }
  mesh;
  ps = [];
  cols = [];
  m = new vt();
  q = new pe();
  e = new Ai();
  v = new T();
  s = new T();
  budget = 1;
  spawn(t, e, i, n, s) {
    t = Math.max(1, Math.round(t * this.budget));
    for (let o = 0; o < t && this.ps.length < this.cap; o++) {
      let r = s.heading == null ? Math.random() * Math.PI * 2 : s.heading + (Math.random() - 0.5) * (s.arc ?? 1.9), l = s.speed * (0.4 + Math.random() * 0.6), c = s.spread ?? 0.15;
      this.ps.push({ x: e + (Math.random() - 0.5) * c, y: i, z: n + (Math.random() - 0.5) * c, vx: Math.cos(r) * l, vy: s.up * (0.6 + Math.random() * 0.6), vz: Math.sin(r) * l, life: 0, max: s.life * (0.7 + Math.random() * 0.6), s: s.size * (0.6 + Math.random() * 0.8), rx: Math.random() * 6, ry: Math.random() * 6, g: s.g ?? 9, drag: s.drag ?? 1.5, grow: s.grow ?? 0, shape: s.shape ?? 0, bounce: s.bounce ?? 0 }), this.cols.push(new lt(s.col[Math.random() * s.col.length | 0]));
    }
  }
  chips(x, y, z, dx2 = null, dz = null, kind = "pine") {
    let heading = dx2 == null ? null : Math.atan2(dz, dx2);
    this.spawn(8, x, y, z, { col: kind === "birch" ? ["#dfceb2", "#8b7867", "#fff0cc"] : ["#e6bc85", "#a8744c", "#f7d5a0"], speed: 2.75, up: 2.5, life: 0.78, size: 1.12, heading, arc: 1.88, shape: 1, bounce: 0.26, g: 9.6, drag: 1.65 }), this.spawn(3, x, y, z, { col: ["#f7deae", "#d6b885"], speed: 1.4, up: 0.7, life: 0.38, size: 0.69, heading, arc: 2.4, shape: 3, g: 1.35, grow: 0.6 });
  }
  fell(x, z, dx2 = 0, dz = 1, kind = "pine") {
    let heading = Math.atan2(dz, dx2), floor = CAMP_TERRAIN_187.offsetAt(x, z) + CAMP_START_FLOOR_238.offsetAt(x, z) + campSpruceY201(x, z);
    this.spawn(12, x, 0.12 + floor, z, { col: ["#d6c19b", "#bda47d", "#dfd1ac"], speed: 2.5, up: 0.74, life: 0.74, size: 1.95, shape: 3, g: -0.2, drag: 3.1, grow: 1.55, spread: 0.75 }), this.spawn(12, x, 0.45 + floor, z, { col: kind === "birch" ? ["#93a95d", "#b7bf70", "#74915b"] : ["#6e925c", "#8ca168", "#507a56"], speed: 2.55, up: 2.25, life: 1.2, size: 1.12, heading, arc: 4.5, shape: 2, g: 3.8, drag: 1.95, spread: 0.9, bounce: 0.13 });
  }
  dust(t, e) {
    this.spawn(2, t, 0.08, e, { col: ["#e9dcc0"], speed: 0.5, up: 0.4, life: 0.45, size: 1.4, g: -0.2, drag: 3, grow: 1.2 });
  }
  confetti(t, e, i = 1.5) {
    this.spawn(40, t, 1.4, e, { col: ["#ff6b5a", "#ffd24a", "#5fd0ff", "#7be05a", "#f2c27a", "#ffffff"], speed: 3.5, up: 5, life: 1.6, size: 1, g: 6, drag: 1.2, spread: i }), this.spawn(16, t, 0.2, e, { col: ["#e9d8b8"], speed: 2.5, up: 0.6, life: 0.9, size: 2.4, g: -0.3, drag: 3, grow: 1.5, spread: i });
  }
  poof(t, e, i) {
    this.spawn(12, t, e, i, { col: ["#ffffff", "#fff3c8"], speed: 1.8, up: 1.2, life: 0.6, size: 2, g: 0, drag: 4, grow: 1 }), this.spawn(8, t, e + 0.3, i, { col: ["#ffd24a", "#fff07a"], speed: 2.8, up: 3, life: 0.8, size: 0.9, g: 4 });
  }
  poofBig(t, e, i) {
    this.spawn(22, t, e, i, { col: ["#ffffff", "#fff8e6", "#f2f2f2"], speed: 2.4, up: 1.4, life: 0.75, size: 3.2, g: -0.4, drag: 4, grow: 1.4, spread: 0.4 }), this.spawn(12, t, e + 0.4, i, { col: ["#ffd24a", "#fff07a", "#ffffff"], speed: 3.2, up: 3.6, life: 0.9, size: 1.1, g: 4 });
  }
  fur(t, e, i) {
    this.spawn(5, t, e, i, { col: ["#f5ebd8", "#d8c0a0", "#ffffff"], speed: 1.6, up: 1.6, life: 0.5, size: 0.9, g: 2, drag: 3 });
  }
  leaves(t, e) {
    this.spawn(8, t, 0.5, e, { col: ["#2f8f4a", "#6cc35a", "#1f6b3c"], speed: 1.8, up: 2, life: 0.9, size: 1, g: 3, drag: 2, spread: 0.6 });
  }
  smoke(t, e, i) {
    this.spawn(1, t, e, i, { col: ["#d9d4cc", "#c4bdb2", "#ebe6de"], speed: 0.25, up: 0.9, life: 2.2, size: 2.4, g: -0.25, drag: 0.6, grow: 1.6, spread: 0.15 });
  }
  sparks(t, e, i) {
    this.spawn(16, t, e, i, { col: ["#ffd24a", "#fff07a", "#ffffff"], speed: 3, up: 3, life: 0.6, size: 0.7, g: 5 });
  }
  update(t) {
    let e = 0, i = this.mesh;
    for (let n = 0; n < this.ps.length; n++) {
      let s = this.ps[n];
      if (s.life += t, s.life >= s.max) {
        this.ps.splice(n, 1), this.cols.splice(n, 1), n--;
        continue;
      }
      let o = Math.exp(-s.drag * t);
      s.vx *= o, s.vz *= o, s.vy -= s.g * t, s.x += s.vx * t, s.y += s.vy * t, s.z += s.vz * t, s.y < 0.035 && (s.y = 0.035, s.bounce && s.vy < -0.5 ? (s.vy *= -s.bounce, s.vx *= 0.48, s.vz *= 0.48) : (s.vy = 0, s.shape && (s.vx *= 0.45, s.vz *= 0.45)));
      let spin = s.y > 0.04 ? 1 : 0.12;
      s.rx += t * 6 * spin, s.ry += t * 4 * spin;
      let r = s.life / s.max, l = s.s * (1 + s.grow * r) * (r > 0.7 ? (1 - r) / 0.3 : 1);
      this.e.set(s.rx, s.ry, 0), campForestMat203(i, e, this.m.compose(this.v.set(s.x, s.y, s.z), this.q.setFromEuler(this.e), s.shape === 1 ? this.s.set(l * 1.75, l * 0.44, l * 0.65) : s.shape === 2 ? this.s.set(l * 1.8, l * 0.24, l) : s.shape === 3 ? this.s.set(l * 1.25, l * 0.54, l * 1.12) : this.s.setScalar(l))), campFxColor204(i, e, this.cols[n]), e++;
    }
    i.count = e, campForestFlush203(i.instanceMatrix), campForestFlush203(i.instanceColor);
  }
}, n1 = { HareBody_mat: "#b58e66", HareEars_mat: "#a37b55", HareEyes_mat: "#2a1a10", HareNose_mat: "#e89aa8" }, _d = 0.85, s1 = class {
  constructor(t) {
    this.game = t, this.group.name = "hares";
  }
  group = new rt();
  proto = null;
  views = /* @__PURE__ */ new Map();
  async load() {
    let e = (await Xe("q:Hare")).scene.clone(!0), i = new Ee().setFromObject(e), n = _d / (i.max.y - i.min.y);
    e.scale.setScalar(n), e.position.y = -i.min.y * n, this.proto = e;
  }
  view(t) {
    let e = this.views.get(t.id);
    if (e || !this.proto) return e ?? null;
    let i = new rt(), n = this.proto.clone(!0), s = [];
    n.traverse((r) => {
      let l = r;
      if (!l.isMesh) return;
      let c = l.material, h = new Ue({ color: n1[c.name] ?? c.color, roughness: 0.8, metalness: 0, emissive: "#ffffff", emissiveIntensity: 0 });
      l.material = h, l.castShadow = !0, s.push(h);
    }), i.add(n);
    let o = new rt();
    return o.add(i, ui(0.26, 0.34)), this.group.add(o), e = { root: o, body: i, mats: s, phase: 0, pop: 1, yaw: t.rot }, this.views.set(t.id, e), e;
  }
  spawn(t) {
    let e = this.view(t);
    e && (e.pop = 0);
  }
  update(t) {
    for (let e of this.game.hares.list) {
      let i = this.view(e);
      if (!i || (i.root.visible = e.alive, !e.alive)) continue;
      i.root.position.set(e.x, campBirchY202(e.x, e.z), e.z);
      let n = e.rot - i.yaw;
      n = Math.atan2(Math.sin(n), Math.cos(n)), i.yaw += n * Math.min(1, t * 12), i.body.rotation.y = i.yaw;
      let s = Math.min(1, e.speed / 3.5);
      e.speed > 0.05 ? i.phase += t * (5 + s * 7) : i.phase = 0;
      let o = Math.abs(Math.sin(i.phase));
      i.body.position.y = o * (0.06 + 0.2 * s), i.body.rotation.x = e.speed > 0.05 ? -Math.cos(i.phase) * 0.25 * s : 0, i.pop = Math.min(1, i.pop + t * 2.2);
      let r = i.pop < 1 ? 1 - Math.cos(i.pop * Math.PI * 2.5) * Math.exp(-i.pop * 4) : 1, l = e.hitT > 0 ? 1 - e.hitT * 1.2 : 1;
      i.body.scale.set(r * (2 - l), r * l, r * (2 - l));
      let c = e.hitT > 0 ? Math.min(1, e.hitT / 0.1) * 0.85 : 0;
      for (let h of i.mats) h.emissiveIntensity = c;
    }
  }
  top(t) {
    return _d + 0.35;
  }
}, _r = Kn, a1 = { forester: { key: "q:Worker_Male", palette: { Skin: "#efb48c", Face: "#2a1a10", Shirt: "#3f6a9a", Vest: "#e8862a", Pants: "#4a3a2a", Hat: "#f2c032" }, height: 1.18 }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#8fcf55", Face: "#2a1a10", Pants: "#6a4a7a", Teeth: "#fff6e0" }, height: 0.92 } }, o1 = { cashier: { forester: { key: "q:Cashier_Taiga", palette: { Skin: "#efb48c", Face: "#2a1a10", Shirt: "#efe2c8", Detail: "#c46a34", Belt: "#5b3d27", Pants: "#4f5a46", Hair: "#6b4a30", ClothCap: "#7a5434" }, height: 1.27 }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#9ad35e", Face: "#2a1a10", Pants: "#c46a34", Teeth: "#fff6e0" }, height: 1.04 } }, porter: { forester: { key: "q:Worker_Male", palette: { Skin: "#d9a07a", Face: "#2a1a10", Shirt: "#d8c79e", Vest: "#4f6b3a", Pants: "#5b3d27", Hat: "#4f6b3a" }, height: 1.16, hide: ["Hat"] }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#7fc24a", Face: "#2a1a10", Pants: "#4f6b3a", Teeth: "#fff6e0" }, height: 0.9 } } }, r1 = { hunter: { forester: { key: "q:Cowboy_Male", palette: { Skin: "#e9ad84", Face: "#2a1a10", Jacket: "#3f6a3a", Top: "#d8c79e", Scarf: "#b85a2a", HatBrown: "#6b4a30", HatLightBrown: "#8a6440", Pants: "#5b3d27", Hair: "#4a3020" }, height: 1.2 }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#86c850", Face: "#2a1a10", Pants: "#3f6a3a", Teeth: "#fff6e0" }, height: 0.92 } }, miner: { forester: { key: "q:Worker_Male", palette: { Skin: "#d9a07a", Face: "#2a1a10", Shirt: "#8a7a64", Vest: "#5b4a3a", Pants: "#4a3a2e", Hat: "#b87333" }, height: 1.16 }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#93cc58", Face: "#2a1a10", Pants: "#8a7a64", Teeth: "#fff6e0" }, height: 0.9 } }, picker: { forester: { key: "q:Casual_Female", palette: { Skin: "#efb48c", Face: "#2a1a10", Shirt: "#ede6d9", Pants: "#9a3048", Belt: "#5b3d27", Hair: "#8a4a26" }, height: 1.12 }, goblin: { key: "q:Goblin_Male", palette: { Skin: "#a2d966", Face: "#2a1a10", Pants: "#9a3048", Teeth: "#fff6e0" }, height: 0.88 } } }, wo = { lumberjack: "q:S_Axe", hunter: "q:P_Club", miner: "q:P_Pickaxe" }, campCrewAxePrototype;
function campCrewAxe() {
  if (campCrewAxePrototype) return campCrewAxePrototype.clone();
  let b = new CampTimberBatch();
  b.box(0, 0.168, 0, 0.041, 0.46, 0.05, "#a97446", -0.026), b.box(-2e-3, -0.06, 0, 0.047, 0.047, 0.056, "#755239", -0.07);
  for (let y of [0.035, 0.07, 0.105]) b.box(0, y, 0, 0.047, 0.023, 0.056, "#715140", -0.026);
  let silhouette = [[-0.085, 0.357], [-0.063, 0.467], [0.027, 0.491], [0.087, 0.51], [0.174, 0.534], [0.187, 0.462], [0.165, 0.385], [0.09, 0.397], [0.023, 0.42]];
  function cheek(x, tint) {
    let center = [x * 1.12, 0.447, 0.055];
    for (let j = 0; j < silhouette.length; j++) {
      let p = silhouette[j], q = silhouette[(j + 1) % silhouette.length];
      b.face(center, [x, p[1], p[0]], [x, q[1], q[0]], j === 4 || j === 5 ? "#d2d9cb" : tint, j % 3 === 0 ? 0.94 : 1);
    }
  }
  cheek(0.036, "#97a9a3"), cheek(-0.036, "#a6b4a7");
  for (let i = 0; i < silhouette.length; i++) {
    let a = silhouette[i], c = silhouette[(i + 1) % silhouette.length];
    b.quad([-0.036, a[1], a[0]], [0.036, a[1], a[0]], [0.036, c[1], c[0]], [-0.036, c[1], c[0]], i === 4 || i === 5 ? "#e0e1c9" : "#63736e");
  }
  return b.box(0, 0.478, -9e-3, 0.05, 0.018, 0.051, "#c39864"), campCrewAxePrototype = b.mesh("crew-forged-hatchet"), campCrewAxePrototype.clone();
}
var campCrewRackPrototype;
function campCrewRackMesh() {
  if (campCrewRackPrototype) return campCrewRackPrototype.clone();
  let b = new CampTimberBatch();
  for (let x of [-0.15, 0.15])
    b.box(x, 0.565, -0.16, 0.039, 0.57, 0.047, "#ad8253", x * 0.18), b.box(x, 0.307, -0.302, 0.052, 0.042, 0.335, "#b78d60"), b.box(x, 0.365, -0.456, 0.044, 0.15, 0.038, "#997347"), b.box(x, 0.492, -0.164, 0.047, 0.049, 0.053, "#c8b182"), b.box(x, 0.729, -0.166, 0.048, 0.06, 0.053, "#7d593d");
  b.box(0, 0.312, -0.298, 0.36, 0.042, 0.084, "#8a6848"), b.box(0, 0.489, -0.167, 0.322, 0.055, 0.043, "#836040"), b.box(0, 0.697, -0.168, 0.335, 0.049, 0.043, "#a57f52");
  for (let x of [-0.095, 0.095])
    b.box(x, 0.577, -0.129, 0.042, 0.245, 0.055, "#775840", x * 0.3), b.box(x, 0.426, -0.131, 0.051, 0.052, 0.057, "#ae9b6d");
  return campCrewRackPrototype = b.mesh("portage-frame"), campCrewRackPrototype.clone();
}
var CampCrewRack = class extends uA {
  constructor() {
    super(0.3, 0.4, 0.82), this.rows = [], this.depth = [], this.rackPoint = new T(), this.rackRotation = new pe();
  }
  layoutBag(bag) {
    this.rows.length = 0, this.depth.length = 0;
    let y = 0;
    for (let i = 0; i < bag.length; i += 2) {
      let first = Ls[bag[i]].h, second = bag[i + 1] ? Ls[bag[i + 1]].h : first;
      this.rows.push(y + first * 0.47, y + second * 0.47), this.depth.push(0.022, -0.153), y += Math.max(first, second) * 0.9;
    }
  }
  slotPos(index, out = this.tmp) {
    let y = (this.rows[index] ?? this.rows.at(-1) ?? 0.1) * this.scale, offset = this.depth[index] ?? 0.022, tilt = Math.min(1, y / 0.8);
    return out.copy(this.base), out.y += y, out.addScaledVector(this.fwd, offset + this.sx * tilt).addScaledVector(this.right, this.sz * tilt);
  }
  render(items, bag, visible, limit) {
    this.layoutBag(bag);
    let count = Math.min(visible, bag.length, limit);
    for (let i = 0; i < count; i++)
      this.slotPos(i, this.rackPoint), this.slotQuat(i, this.rackRotation), items.addSq(bag[i], this.rackPoint, this.rackRotation, this.scale, this.scale);
  }
};
function campCrewPlaceTool(view, worker, phase) {
  let hand = view.fist;
  if (!hand) return !1;
  hand.getWorldPosition(view.grip);
  let target = worker.tree || worker.workTree, chopping = phase >= 0 && !!target, tool = view.axe, showing = chopping || !worker.bag.length && worker.state !== "take" && worker.state !== "unload";
  if (tool.visible = showing, !showing) return !0;
  tool.position.copy(view.grip);
  let pitch = -1, yaw = view.yaw + 0.49;
  if (chopping) {
    let dx2 = target.x - view.grip.x, dz = target.z - view.grip.z, dist = Math.hypot(dx2, dz);
    yaw = Math.atan2(dx2, dz) + campSwingCurve(phase, campAxeYaw);
    let trim = Math.max(0.34, dist - (target.r || 0.22) * 0.61);
    pitch = Math.atan2(campCutHeight * (1 + target.idx * 7 % 5 * 0.04) + CAMP_TERRAIN_187.offsetAt(target.x, target.z) - view.grip.y, trim) + campSwingCurve(phase, campAxeLift);
  }
  return tool.scale.setScalar(view.toolScale), tool.rotation.order = "YXZ", tool.rotation.set(Math.PI / 2 - pitch, yaw, -0.1), !0;
}
function campCrewTransfer(play, ev, fromTree = !1) {
  let w = ev.worker, view = play.workers.views.get(w.id), take = ev.type === "wTake" || ev.type === "wToBag", pad = ev.pad && play.game.pads.get(ev.pad), point = pad ? pad.spot : { x: ev.x, z: ev.z };
  if (view) {
    let time = play.game.time;
    (!view.handoff || time - view.handoff.last > 0.29) && (view.handoff = { start: time }), Object.assign(view.handoff, { last: time, x: point.x, z: point.z, take });
  }
  let angle = () => play.workers.views.get(w.id)?.yaw ?? w.rot, padYaw = campDeckYaw61;
  if (take) {
    let incoming = play.workers.incoming;
    incoming.set(w.id, (incoming.get(w.id) || 0) + 1);
    let start = pad ? play.padPos(ev.pad, ev.fromSlot, ev.item).clone() : new T(ev.x, ev.y ?? 0.38, ev.z);
    play.flights.add(ev.item, start, () => play.workers.slotPos(w, ev.slot), {
      dur: fromTree ? 0.34 : 0.26,
      h: fromTree ? 0.43 : 0.28,
      carryYaw: pad ? padYaw(ev.fromSlot) : angle() - 0.52,
      endYaw: angle,
      onLand: () => incoming.set(w.id, Math.max(0, (incoming.get(w.id) || 1) - 1))
    });
  } else {
    let start = play.workers.slotPos(w, ev.fromSlot ?? 0), slot = ev.slot || 0;
    pad && play.padIncoming.set(ev.pad, (play.padIncoming.get(ev.pad) || 0) + 1), play.flights.add(ev.item, start, pad ? () => play.padPos(ev.pad, slot, ev.item) : () => new T(ev.x, ev.y ?? 0.65, ev.z), {
      dur: 0.28,
      h: 0.28,
      carryYaw: angle(),
      endYaw: () => pad ? padYaw(slot) : angle() + 0.22,
      onLand: pad ? () => play.padIncoming.set(ev.pad, Math.max(0, (play.padIncoming.get(ev.pad) || 1) - 1)) : void 0
    });
  }
}
function campCrewViewUpdate(team, dt, items, near) {
  if (team.kind !== team.game.heroKind) {
    for (let v of team.views.values())
      v.ch.dispose(), v.axe.removeFromParent();
    team.views.clear(), team.kind = team.game.heroKind;
  }
  for (let w of team.game.workers.list) {
    let v = team.view(w);
    if (!v) continue;
    let ch2 = v.ch, kind = v.kind, close = near(w.x, w.z), time = team.game.time, hasLoad = !!(w.bag.length || w.estateLoad), cash = kind === "cashier" && Math.hypot(w.x - Kn.x, w.z - Kn.z) < 0.7;
    if (cash && !team.cashierStep) {
      let step = campClerkStool51();
      step.position.set(Kn.x, 0, Kn.z), step.rotation.y = Kn.rot, team.group.add(step), team.cashierStep = step;
    }
    let smallClerk51 = cash && team.game.heroKind === "goblin";
    cash && (team.cashierStep.userData.smallClerk51.visible = smallClerk51), ch2.root.position.set(w.x, cash ? smallClerk51 ? 0.378 : 0.155 : campWoodlandY202(w.x, w.z), w.z), v.vx = (w.x - v.px) / Math.max(dt, 1e-3), v.vz = (w.z - v.pz) / Math.max(dt, 1e-3), v.px = w.x, v.pz = w.z;
    let tree = kind === "lumberjack" && w.state === "chop" && w.tree?.state === "grown" ? w.tree : null, hand = v.handoff && time - v.handoff.last < 0.29 && !tree && !w.moving ? v.handoff : null, buyer = cash ? campTillCustomer(team.game) : null, yaw = buyer ? Math.atan2(buyer.x - w.x, buyer.z - w.z) : cash ? _r.rot : w.rot, phase = -1, reach = 0;
    tree ? yaw = Math.atan2(tree.x - w.x, tree.z - w.z) : hand && Math.hypot(hand.x - w.x, hand.z - w.z) > 0.09 && (yaw = Math.atan2(hand.x - w.x, hand.z - w.z)), v.yaw = campAngleMix(v.yaw, yaw, Math.min(1, dt * (tree ? 18 : 12))), tree && (phase = ((w.axeAngle - yaw) / (Math.PI * 2) + 2) % 1);
    let picker = kind === "picker" && w.state === "job" && !w.moving, torsoGoal = w.moving ? hasLoad ? 0.14 : 0.075 : 0;
    if (v.lean += (torsoGoal - v.lean) * Math.min(1, dt * 10), hand && (reach = 0.28 + 0.65 * Math.pow(Math.sin((time - hand.start) % 0.52 / 0.52 * Math.PI), 2)), ch2.body.rotation.x = v.lean + (hand ? 0.22 * reach : 0) + (tree ? 0.05 * campSwingCurve(phase, campAxeYaw) : 0), ch2.body.rotation.y = v.yaw + (tree ? -0.22 * campSwingCurve(phase, campAxeYaw) : 0), ch2.cur !== "Victory" || tree || buyer)
      if (tree && ch2.has("SwordSlash"))
        v.workPose.workTree = tree, v.workPose.workPhase = phase, campSetWorkPose(v.workerHero, v.workPose);
      else if (buyer)
        ch2.play("Idle", 0.12);
      else if (hand && ch2.has("PickUp")) {
        let action = ch2.actions.get("PickUp");
        ch2.play("PickUp", 0.11), action.enabled = !0, action.timeScale = 0, action.time = action.getClip().duration * (0.08 + 0.64 * (hand.take ? reach : 1 - reach));
      } else {
        let anim = w.moving ? hasLoad ? ch2.has("Walk_Carry") ? "Walk_Carry" : "Run_Carry" : "Run" : picker ? "PickUp" : "Idle";
        ch2.play(anim, 0.14);
        let action = ch2.actions.get(anim);
        action && (action.timeScale = w.moving ? hasLoad ? Math.min(1.52, Math.max(0.85, w.speed / 2.18)) : Math.min(1.35, Math.max(0.8, w.speed / 3.1)) : 1);
      }
    if (close && (ch2.mixer.update(dt), buyer && campCountKeys51(team, ch2, buyer)), v.stack.update(dt, w.x, w.z, v.yaw, v.vx, v.vz), v.stack.base.y += campWoodlandY202(w.x, w.z), v.frame && (v.frame.rotation.y = v.yaw, v.frame.position.y = 0, w.moving && (v.stride += dt * w.speed * 3.1, v.frame.position.y = Math.sin(v.stride * 2) * 0.012), v.stack.base.y += v.frame.position.y, v.frame.visible = !w.estateLoad), v.stack.render(items, w.bag, Math.max(0, w.bag.length - (team.incoming.get(w.id) || 0)), nt.workers.lumberjack.visible), kind === "lumberjack" && close && campCrewPlaceTool(v, w, phase)) continue;
    let show = w.estateJob?.pen && w.state === "job" ? w.estateJob.pen.kind === "sheep" ? 0 : w.axeShow : wo[kind] && kind !== "picker" ? w.axeShow : 0;
    if (v.axe.visible = show > 0.02, v.axe.visible) {
      let radius = nt.workers.lumberjack.radius * 0.85 * (0.4 + 0.6 * show), angle = w.axeAngle;
      v.axe.position.set(w.x + Math.sin(angle) * radius, 0.5 + campWoodlandY202(w.x, w.z), w.z + Math.cos(angle) * radius), v.axe.rotation.set(0, angle + Math.PI / 2, 0), v.axe.scale.setScalar(Math.max(1e-3, show));
    }
  }
}
var campGoblinWorkwear = /* @__PURE__ */ new Map();
function campDressCrew(avatar, heroKind, role) {
  if (heroKind !== "goblin" || !avatar.skinMesh || avatar.root.userData.campOutfit) return;
  let colours = {
    porter: ["#314b59", "#587283", "#cda166"],
    lumberjack: ["#98462e", "#bb5c3d", "#685341"],
    cashier: ["#674752", "#975e66", "#e5bd75"],
    hunter: ["#43533d", "#647654", "#c79857"],
    miner: ["#ac7941", "#d69a4a", "#635144"],
    picker: ["#61465e", "#946d86", "#d6aa8c"]
  }[role];
  if (!colours) return;
  if (!campGoblinWorkwear.has(role)) {
    let band2 = function(batch, lower, upper, col, sides = 12) {
      function pt2(ring, i) {
        let [y, x, z, dx2 = 0, dz = 0] = ring, ang = i * 2 * Math.PI / sides, v = Math.sin(ang), u = Math.cos(ang), round = (n) => Math.sign(n) * Math.pow(Math.abs(n), 0.82);
        return [dx2 + round(v) * x, y, dz + round(u) * z];
      }
      for (let i = 0; i < sides; i++)
        batch.quad(pt2(lower, i), pt2(lower, i + 1), pt2(upper, i + 1), pt2(upper, i), col, 1 - 0.05 * (i % 3));
    }, rings2 = function(batch, profile) {
      for (let i = 1; i < profile.length; i++) band2(batch, profile[i - 1][0], profile[i][0], profile[i][1]);
    }, badge2 = function(x, y, z, r, h, col) {
      for (let i = 0; i < 8; i++) {
        let angle = i * Math.PI / 4, next = angle + Math.PI / 4;
        hat2.face(
          [x, y, z + 0.012],
          [x + Math.cos(angle) * r, y + Math.sin(angle) * h, z],
          [x + Math.cos(next) * r, y + Math.sin(next) * h, z],
          col,
          i % 3 === 0 ? 0.83 : 1
        );
      }
    };
    var band = band2, rings = rings2, badge = badge2;
    let [dark, light, trim] = colours, hat2 = new CampTimberBatch(), body = new CampTimberBatch(), brow = [2.918, 0.514, 0.52];
    if (role === "porter")
      rings2(hat2, [
        [brow],
        [[2.961, 0.519, 0.531], dark],
        [[3.029, 0.553, 0.561, -0.021], light],
        [[3.141, 0.484, 0.485, -0.058, -0.035], light],
        [[3.207, 0.308, 0.315, -0.1, -6e-3], dark],
        [[3.243, 0, 0, -0.13, -0.045], light]
      ]), rings2(hat2, [[[2.964, 0.472, 0.547, 0, 0.033]], [[2.95, 0.505, 0.53, 0, 0.13], trim], [[2.931, 0.486, 0.52, 0, 0.13], "#594c3d"]]);
    else if (role === "lumberjack") {
      rings2(hat2, [
        [brow],
        [[2.964, 0.532, 0.532], dark],
        [[3.05, 0.522, 0.526], light],
        [[3.071, 0.505, 0.519], dark],
        [[3.176, 0.461, 0.47, -8e-3, -8e-3], light],
        [[3.265, 0.326, 0.35, -0.04, -0.013], dark],
        [[3.316, 0.16, 0.2, -0.09, -0.018], light],
        [[3.318, 0, 0, -0.16, -0.028], dark]
      ]);
      for (let i = -2; i <= 2; i++) {
        let x = i * 0.115, z = 0.534 * (1 - 0.52 * (x / 0.53) ** 2);
        hat2.box(x, 3.012, z, 0.019, 0.057, 0.014, "#e28d5f", 0.065);
      }
    } else if (role === "cashier")
      rings2(hat2, [
        [brow],
        [[2.985, 0.521, 0.53], dark],
        [[3.006, 0.524, 0.533], trim],
        [[3.134, 0.457, 0.468], light],
        [[3.178, 0.351, 0.378], dark],
        [[3.185, 0, 0], light]
      ]), badge2(0.02, 3.076, 0.518, 0.071, 0.055, "#dbba71");
    else if (role === "hunter") {
      rings2(hat2, [
        [[2.951, 0.656, 0.658]],
        [[2.995, 0.708, 0.715], dark],
        [[3.01, 0.504, 0.522], light],
        [[3.081, 0.492, 0.503], trim],
        [[3.193, 0.439, 0.448, -0.015, -0.028], dark],
        [[3.293, 0.285, 0.331, -0.041, -0.06], light],
        [[3.297, 0.013, 0.028, -0.08, -0.16], dark]
      ]);
      let a = [0.323, 3.023, 0.425], b = [0.463, 3.228, 0.339], c = [0.56, 3.33, 0.306], tip = [0.605, 3.392, 0.266];
      hat2.face(a, b, c, "#d5a356"), hat2.face(a, c, tip, "#f1cc79"), hat2.face(a, tip, [0.472, 3.32, 0.285], "#b18446");
    } else if (role === "miner")
      rings2(hat2, [
        [[2.921, 0.557, 0.562]],
        [[2.962, 0.565, 0.573], dark],
        [[2.98, 0.516, 0.531], light],
        [[3.091, 0.508, 0.51], light],
        [[3.199, 0.4, 0.41], dark],
        [[3.235, 0.26, 0.28], light],
        [[3.253, 0, 0], dark]
      ]), hat2.box(0, 3.091, 0.505, 0.25, 0.21, 0.077, "#574d41"), badge2(0, 3.095, 0.563, 0.11, 0.099, "#a37f45"), badge2(0, 3.095, 0.575, 0.074, 0.068, "#ffdc87");
    else {
      rings2(hat2, [
        [[2.91, 0.518, 0.516]],
        [[2.96, 0.537, 0.533], dark],
        [[3.022, 0.525, 0.529], trim],
        [[3.13, 0.486, 0.499, -0.023, -0.015], light],
        [[3.202, 0.304, 0.359, -0.055, -0.03], light],
        [[3.225, 0, 0, -0.079, -0.08], dark]
      ]);
      let a = [-0.407, 3.058, 0.297], b = [-0.558, 3.105, 0.283], c = [-0.69, 2.925, 0.17], d = [-0.565, 2.967, 0.25];
      hat2.quad(a, b, c, d, light), hat2.face([-0.476, 3.068, 0.251], [-0.555, 3.076, 0.256], [-0.579, 2.809, 0.213], dark);
    }
    let shirt2 = { porter: "#687b72", lumberjack: "#79614a", cashier: "#8b6257", hunter: "#626e4f", miner: "#746d55", picker: "#82717b" }[role];
    if (rings2(body, [
      [[1.29, 0.352, 0.291, 0, -0.023]],
      [[1.364, 0.357, 0.279, 0, -0.017], dark],
      [[1.794, 0.392, 0.247, 0, -2e-3], shirt2],
      [[1.91, 0.35, 0.225, 0, -5e-3], shirt2],
      [[2.012, 0.165, 0.164, 0, -6e-3], shirt2]
    ]), role === "porter")
      body.quad([-0.239, 1.933, 0.184], [-0.13, 1.975, 0.195], [0.28, 1.345, 0.225], [0.158, 1.332, 0.267], "#795338"), body.box(-0.02, 1.74, 0.26, 0.138, 0.077, 0.015, trim, -0.67);
    else if (role === "lumberjack") {
      body.quad([-0.219, 1.861, 0.211], [0.219, 1.861, 0.211], [0.23, 1.34, 0.25], [-0.23, 1.34, 0.25], "#425963");
      for (let sign of [-1, 1]) body.quad([sign * 0.242, 1.942, 0.154], [sign * 0.146, 1.965, 0.168], [sign * 0.142, 1.827, 0.242], [sign * 0.242, 1.827, 0.213], "#48616a");
      body.box(0, 1.635, 0.25, 0.248, 0.119, 0.018, "#607780");
    } else {
      let bandColor = role === "cashier" ? "#dbc697" : role === "miner" ? "#a68754" : trim;
      body.face([-0.179, 1.995, 0.099], [0.173, 1.995, 0.108], [0.052, 1.796, 0.253], bandColor);
    }
    campGoblinWorkwear.set(role, [hat2.mesh("goblin-" + role + "-headwear"), body.mesh("goblin-" + role + "-workshirt")]);
  }
  let [hat, shirt] = campGoblinWorkwear.get(role);
  avatar.attachToBone("Head", hat.clone()), avatar.attachToBone("Torso", shirt.clone()), avatar.root.userData.campOutfit = role;
}
var l1 = class {
  constructor(t) {
    this.game = t, this.group.name = "workers";
  }
  group = new rt();
  gltfs = /* @__PURE__ */ new Map();
  loadingKeys = /* @__PURE__ */ new Set();
  kind = null;
  axeProto = null;
  tools = /* @__PURE__ */ new Map();
  views = /* @__PURE__ */ new Map();
  incoming = /* @__PURE__ */ new Map();
  async load() {
    let e = (await Xe("q:S_Axe")).scene.clone(!0), i = new Ee().setFromObject(e), n = i.getSize(new T()), s = 0.46 / Math.max(n.x, n.y, n.z);
    e.scale.setScalar(s), e.position.sub(i.getCenter(new T()).multiplyScalar(s)), e.traverse((o) => {
      let r = o;
      if (!r.isMesh) return;
      let l = r.material, c = { DarkWood: "#8a5530", LightGrey: "#c9d2dc", Red: "#c46a34" };
      r.material = new Ue({ color: c[l.name] ?? l.color, roughness: 0.6 }), r.castShadow = !0;
    }), this.axeProto = e, this.tools.set("q:S_Axe", e);
  }
  tool(t) {
    let e = wo[t];
    return e ? this.tools.get(e) || (this.loadingKeys.has(e) || (this.loadingKeys.add(e), Xe(e).then((n) => {
      let s = n.scene.clone(!0), o = new Ee().setFromObject(s), r = o.getSize(new T()), l = 0.5 / Math.max(r.x, r.y, r.z);
      s.scale.setScalar(l), s.position.sub(o.getCenter(new T()).multiplyScalar(l)), s.traverse((h) => h.isMesh ? h.castShadow = !0 : 0);
      let c = new rt();
      c.add(s), this.tools.set(e, c);
    })), null) : null;
  }
  lookOf(t) {
    let e = this.game.heroKind;
    return t === "hunter" || t === "miner" || t === "picker" ? r1[t][e] : t === "lumberjack" ? a1[e] : o1[t][e];
  }
  ensureModel(t) {
    let e = this.game.heroKind;
    if (this.kind !== e) {
      for (let n of this.views.values()) n.ch.dispose();
      this.views.clear(), this.kind = e;
    }
    let i = this.lookOf(t).key;
    return this.gltfs.has(i) ? !0 : (this.loadingKeys.has(i) || (this.loadingKeys.add(i), Xe(i).then((n) => this.gltfs.set(i, n))), !1);
  }
  view(t) {
    let e = this.views.get(t.id);
    if (e) return e;
    let i = Gt.workerKind(t);
    if (!this.ensureModel(i) || !this.axeProto) return null;
    let n = wo[i] ? this.tool(i) : null;
    if (wo[i] && !n) return null;
    let s = this.lookOf(i), o = new _n(this.gltfs.get(s.key), s.palette, s.height, !1, { hide: s.hide });
    campDressCrew(o, this.game.heroKind, i), o.root.add(ui(0.38, 0.34));
    let r = new rt(), tool = i === "lumberjack" ? campCrewAxe() : (n ?? this.axeProto).clone(!0);
    i !== "lumberjack" && (tool.rotation.z = -0.9), r.add(tool), r.visible = !1, this.group.add(o.root, r);
    let rack = i === "porter" || i === "lumberjack" ? campCrewRackMesh() : null;
    rack && (rack.name = "portage-frame", o.root.add(rack));
    let stack = rack ? new CampCrewRack() : new uA(0.28, 0.46, 0.82);
    return rack && this.game.heroKind === "goblin" && (rack.scale.setScalar(0.82), stack.y0 *= 0.82, stack.backOff *= 0.85), e = {
      ch: o,
      stack,
      axe: r,
      frame: rack,
      grip: new T(),
      fist: o.skinMesh?.skeleton.bones.find((b) => b.name === "FistR"),
      toolScale: this.game.heroKind === "goblin" ? 0.96 : 1.18,
      workerHero: { char: o },
      workPose: {},
      px: t.x,
      pz: t.z,
      vx: 0,
      vz: 0,
      yaw: t.rot,
      lean: 0,
      stride: 0,
      cheer: 0,
      kind: i
    }, this.views.set(t.id, e), e;
  }
  cheer(t) {
    this.views.get(t.id)?.ch.once("Victory", "Idle");
  }
  slotPos(t, e) {
    let i = this.views.get(t.id);
    return i ? i.stack.slotPos(e).clone() : new T(t.x, 1, t.z);
  }
  update(t, e, i) {
    campCrewViewUpdate(this, t, e, i);
  }
}, On = 1.05, c1 = { White: "#b98a5e", Black: "#4a3626", HornL: "#e6d3b0", HornR: "#e6d3b0" }, h1 = { White: "#e2c9a4", Black: "#4a3626", HornL: "#e6d3b0", HornR: "#e6d3b0" };
function $l(a, t) {
  a.model.scale.setScalar(1), a.model.position.set(0, 0, 0), a.model.updateMatrixWorld(!0);
  let e = new Ee(), i = new Ee();
  if (a.model.traverse((s) => {
    let o = s;
    o.isSkinnedMesh && (o.skeleton.update(), o.computeBoundingBox(), e.union(i.copy(o.boundingBox).applyMatrix4(o.matrixWorld)));
  }), e.isEmpty()) return a;
  let n = t / Math.max(1e-6, e.max.y - e.min.y);
  return a.model.scale.setScalar(n), a.model.position.y = -e.min.y * n, a;
}
var d1 = class {
  constructor(t) {
    this.game = t, this.group.name = "mouflons", this.fluff = new ze(new qi(0.07, 0), new Ue({ color: "#f0e2c6", roughness: 1 }), 64), this.fluff.count = 0, this.fluff.frustumCulled = !1, this.group.add(this.fluff);
  }
  group = new rt();
  g1 = null;
  g2 = null;
  shearsProto = null;
  views = /* @__PURE__ */ new Map();
  fluff;
  bits = [];
  m = new vt();
  onShearDone = null;
  loading = !1;
  ensure() {
    return this.g1 || this.loading ? !!this.g1 : (this.loading = !0, Promise.all([Xe("q:A_Mouflon"), Xe("q:A_MouflonSheared"), Xe("q:P_Shears")]).then(([t, e, i]) => {
      this.g2 = e;
      let n = i.scene.clone(!0), s = new Ee().setFromObject(n), o = s.getSize(new T()), r = 0.55 / Math.max(o.x, o.y, o.z);
      n.scale.setScalar(r), n.position.sub(s.getCenter(new T()).multiplyScalar(r)), n.traverse((c) => c.isMesh ? c.castShadow = !0 : 0);
      let l = new rt();
      l.add(n), this.shearsProto = l, this.g1 = t;
    }), !1);
  }
  view(t) {
    let e = this.views.get(t.id);
    if (e || !this.g1 || !this.g2) return e ?? null;
    let i = $l(new _n(this.g1, c1, On), On), n = $l(new _n(this.g2, h1, On * 0.97), On * 0.97), s = new rt();
    s.add(i.root, n.root, ui(0.5, 0.32));
    let o = this.shearsProto.clone(!0);
    return o.visible = !1, s.add(o), this.group.add(s), e = { root: s, wool: i, shorn: n, yaw: t.rot, pop: 1, was: t.wool, bleat: 2 + Math.random() * 6, shears: o, snip: 0 }, this.views.set(t.id, e), e;
  }
  burst(t, e, i = 14) {
    for (let n = 0; n < i; n++) {
      let s = Math.random() * Math.PI * 2, o = 0.8 + Math.random() * 1.6;
      this.bits.push({ x: t, y: 0.7, z: e, vx: Math.cos(s) * o, vy: 1.5 + Math.random() * 2, vz: Math.sin(s) * o, t: 0, s: 0.6 + Math.random() * 0.8 });
    }
  }
  onBleat = null;
  onSnip = null;
  update(t, e) {
    let i = Gt.mouflons(this.game);
    if (i.length && !this.ensure()) return;
    for (let l of i) {
      let c = Gt.mouflonOf(l), h = this.view(c);
      if (!h || (h.root.visible = c.alive, !c.alive)) continue;
      h.root.position.set(c.x, campBirchY202(c.x, c.z), c.z);
      let d = c.rot - h.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d)), h.yaw += d * Math.min(1, t * 6), h.was !== c.wool && (h.pop = 0, c.wool || (this.burst(c.x, c.z), this.onShearDone?.(c)), h.was = c.wool), h.pop = Math.min(1, h.pop + t * 2.4);
      let u = h.pop < 1 ? 1 + Math.sin(h.pop * Math.PI * 2.5) * Math.exp(-h.pop * 4) * 0.35 : 1, A = c.shear > 0 && c.wool;
      for (let [p, g] of [[h.wool, c.wool], [h.shorn, !c.wool]]) {
        if (p.root.visible = g, !g) continue;
        p.body.rotation.y = h.yaw;
        let m = A ? Math.sin(performance.now() * 0.03) * 0.03 : 0;
        p.body.scale.set(u * (1 + m), u * (1 - m), u * (1 + m)), p.play(A ? "Idle" : c.speed > 1.6 ? "Run" : c.speed > 0.05 ? "Walk" : estateWildRest("sheep", this.game.time, h, c.id)), e(c.x, c.z) && p.mixer.update(t * (p.cur === "Walk" ? estateGaitRate("sheep", c.speed) : 1));
      }
      if (h.shears) if (h.shears.visible = A, A) {
        h.snip += t;
        let p = Math.sin(h.snip * 18);
        h.shears.position.set(Math.sin(h.snip * 3) * 0.25, On * 0.95 + Math.abs(p) * 0.06, Math.cos(h.snip * 3) * 0.2), h.shears.rotation.set(0.3, h.snip * 2, p * 0.35), Math.random() < t * 8 && this.bits.push({ x: c.x + (Math.random() - 0.5) * 0.4, y: On * 0.8, z: c.z + (Math.random() - 0.5) * 0.4, vx: (Math.random() - 0.5) * 1.2, vy: 0.8 + Math.random(), vz: (Math.random() - 0.5) * 1.2, t: 0, s: 0.5 }), Math.floor(h.snip * 3) !== Math.floor((h.snip - t) * 3) && this.onSnip?.(c.x, c.z);
      } else h.snip = 0;
      h.bleat -= t, h.bleat <= 0 && (h.bleat = 7 + Math.random() * 9, this.onBleat?.(c.x, c.z));
    }
    let n = 0, s = new pe(), o = new T(), r = new T();
    this.bits = this.bits.filter((l) => (l.t += t) < 1.1);
    for (let l of this.bits) {
      if (l.vy -= 5 * t, l.vx *= 1 - t * 1.5, l.vz *= 1 - t * 1.5, l.x += l.vx * t, l.y = Math.max(0.05, l.y + l.vy * t), l.z += l.vz * t, n >= 64) break;
      let c = l.s * (1 - Math.max(0, l.t - 0.7) / 0.4);
      campForestMat203(this.fluff, n++, this.m.compose(r.set(l.x, l.y, l.z), s, o.setScalar(Math.max(1e-3, c))));
    }
    this.fluff.count = n, campForestFlush203(this.fluff.instanceMatrix);
  }
  top() {
    return On + 0.4;
  }
}, u1 = { boar: "q:A_Boar", deer: "q:A_Deer", wolf: "q:A_Wolf" }, $r = { boar: 1, deer: 1.65, wolf: 0.95 };
function A1(a) {
  let t = nt.animals;
  return a === "boar" ? t?.boar?.chargeLen ?? 6 : t?.wolf?.lungeLen ?? 3;
}
var f1 = class {
  constructor(t) {
    this.game = t, this.group.name = "beasts";
  }
  group = new rt();
  gltf = /* @__PURE__ */ new Map();
  loading = /* @__PURE__ */ new Set();
  views = /* @__PURE__ */ new Map();
  strips = /* @__PURE__ */ new Map();
  stripGeo = new Zi(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
  onGone = null;
  ensure(t) {
    return this.gltf.has(t) ? !0 : (this.loading.has(t) || (this.loading.add(t), Xe(u1[t]).then((e) => this.gltf.set(t, e))), !1);
  }
  view(t) {
    let e = this.views.get(t.id);
    if (e) return e;
    if (!this.ensure(t.kind)) return null;
    let i = $l(new _n(this.gltf.get(t.kind), {}, $r[t.kind]), $r[t.kind]), n = [];
    return i.model.traverse((s) => {
      let o = s;
      if (!o.isMesh) return;
      let r = o.material.clone();
      r.flatShading = !o.geometry.getAttribute("normal"), r.roughness = 0.85, o.material = r, n.push(r);
    }), i.root.add(ui(t.kind === "deer" ? 0.7 : 0.55, 0.32)), this.group.add(i.root), e = { ch: i, yaw: t.rot, flash: 0, mats: n, was: t.alive }, this.views.set(t.id, e), e;
  }
  strip(t) {
    let e = this.strips.get(t);
    return e || (e = new Ft(this.stripGeo, new we({ color: "#ff3b2f", transparent: !0, opacity: 0.5, depthWrite: !1, fog: !1 })), e.renderOrder = 2, this.group.add(e), this.strips.set(t, e)), e;
  }
  hit(t) {
    let e = this.views.get(t);
    e && (e.flash = 1);
  }
  update(t, e, i) {
    let n = Ce.beasts(this.game);
    for (let s of n) {
      let o = this.view(s), r = this.strips.get(s.id);
      if (!o) continue;
      if (o.was && !s.alive && this.onGone?.(s), o.was = s.alive, o.ch.root.visible = s.alive, !s.alive) {
        r && (r.visible = !1);
        continue;
      }
      o.ch.root.position.set(s.x, campWoodlandY202(s.x, s.z), s.z);
      let l = s.rot - o.yaw;
      l = Math.atan2(Math.sin(l), Math.cos(l)), o.yaw += l * Math.min(1, t * (s.state === "charge" ? 14 : 7)), o.ch.body.rotation.y = o.yaw;
      let c = s.speed > 0.05 ? "Walk" : s.state === "tired" ? "Idle" : estateWildRest(s.kind, e, o, s.id);
      s.kind === "boar" ? c = s.state === "warn" ? "Dig" : s.state === "charge" || s.speed > 3 ? "Run" : c : s.kind === "deer" ? c = s.state === "flee" || s.speed > 2.5 ? "Gallop" : c : c = s.state === "charge" || s.state === "warn" ? "Attack" : s.state === "chase" || s.state === "runaway" || s.speed > 2.5 ? "Gallop" : c, o.ch.play(c), i(s.x, s.z) && o.ch.mixer.update(t * (c === "Walk" ? estateGaitRate(s.kind, s.speed) : 1)), s.hitT > 0 && o.flash <= 0 && (o.flash = 1), o.flash = Math.max(0, o.flash - t * 4);
      let h = Math.sin(o.flash * Math.PI) * 0.18, d = s.state === "tired" ? Math.sin(e * 9) * 0.03 : 0;
      o.ch.body.scale.set(1 + h, 1 - h + d, 1 + h);
      for (let p of o.mats) p.emissive.setScalar(o.flash * 0.6);
      let u = s.state === "warn" && (s.kind === "boar" || s.kind === "wolf"), A = s.state === "charge" && (s.kind === "boar" || s.kind === "wolf");
      if (u || A || r) {
        let p = this.strip(s.id);
        if (p.visible = u || A, p.visible) {
          let g = A1(s.kind);
          p.position.set(s.sx, 0.05 + campSpruceY201(s.sx, s.sz), s.sz), p.rotation.y = Math.atan2(s.cx, s.cz), p.scale.set(s.kind === "boar" ? 1 : 0.8, 1, g);
          let m = p.material;
          m.opacity = u ? 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(e * 22)) : Math.max(0, m.opacity - t * 2);
        }
      }
    }
  }
  top(t) {
    return $r[t] + 0.35;
  }
}, AA = { "game.title": "Лесной Лагерь", "boot.loading": "Лагерь просыпается…", "boot.ready": "Готово!", "boot.old": "Браузер устарел: обновите его, чтобы играть.", "hud.coins": "Монеты", "hud.level": "Уровень лагеря", "hud.settings": "Настройки", "settings.title": "Настройки", "settings.quality": "Графика", "settings.lang": "Язык", "settings.sound": "Звук", "settings.music": "Музыка", "settings.on": "Вкл", "settings.off": "Выкл", "settings.close": "Закрыть", "q.auto": "Авто", "q.high": "Высокая", "q.medium": "Средняя", "q.lite": "Лёгкая", "q.low": "Низкая", "lang.ru": "Русский", "lang.en": "English", "item.log_pine": "Дрова сосновые", "place.warehouse": "Склад", "place.cashier": "Касса", "place.gate": "Дубрава", "item.plank_pine": "Доски сосновые", "item.meat": "Мясо", "place.workbench": "Верстак", "place.sawmill": "Лесопилка", "place.hut": "Хижина", "select.title": "Выбери героя", "hero.title": "Герой", "hero.forester": "Лесник", "hero.goblin": "Гоблин", "hero.forester.bonus": "+20% по деревьям", "hero.goblin.bonus": "+20% по зверям", "hero.pick": "Выбрать", "hero.current": "Сейчас", "wb.title": "Верстак", "wb.axe": "Топор", "wb.axe_wood": "Деревянный топор", "wb.axe_stone": "Каменный топор", "wb.axe_copper": "Медный топор", "wb.bag": "Рюкзак", "wb.boots": "Сапоги", "wb.max": "Максимум", "wb.locked": "После лесопилки", "wb.buy": "Купить", "offline.title": "Пока тебя не было", "offline.text": "Лагерь заработал", "offline.take": "Забрать", "hud.daily": "Задания дня", "quest.title": "Задания дня", "quest.chop": "Сруби {n}", "quest.sell": "Продай {n}", "quest.hunt": "Поймай {n}", "quest.shear": "Постриги {n}", "quest.make": "Сделай {n}", "quest.earn": "Заработай {n}", "quest.build": "Построй {n}", "quest.generic": "Цель: {n}", "quest.claim": "Забрать", "quest.done": "Готово", "quest.reset": "Новые задания через {t}", "quest.empty": "Задания появятся завтра", "nb.title": "Новая постройка!", "nb.ok": "Отлично!", "bld.lodge": "Охотничий домик", "bld.spinning": "Прялка", "bld.warehouse2": "Склад ур.2", "bld.path_birch": "Тропа в березняк", "bld.pad_wool": "Платформа «Шерсть»", "bld.pad_yarn": "Платформа «Пряжа»", "bld.pad_fur": "Платформа «Мех»", "bld.pad_smoked": "Платформа «Копчёности»", "bld.cashier_hire": "Кассир", "bld.porter_hire": "Носильщик", "wb.club": "Дубинка", "quest.sellPlanks": "Продай {n} досок", "quest.smoke": "Закопти {n}", "quest.spin": "Спряди {n}", "quest.chest": "Сундук", "hut.title": "Хижина работников", "hut.speed": "скорость", "hut.cap": "вместимость", "hut.power": "сила", "hut.empty": "Найми работника — тут появятся улучшения", "bld.lumberjack": "Лесоруб", "bld.porter": "Носильщик", "bld.cashier": "Кассир", "bld.lumberjack2_hire": "2-й лесоруб", "bld.sawmill2": "Лесопилка ур.2", "bld.lodge2": "Охотничий домик ур.2", "bld.spinning2": "Прялка ур.2", "bld.hut2": "Хижина ур.2", "wb.hunt": "Дубинка", "fav.title": "Любимая порода", "fav.auto": "Авто", "tree.pine": "Сосна", "tree.birch": "Берёза", "tree.oak": "Дуб", "tree.spruce": "Ель", "m3.uf": "Уф!", "m3.hearts": "Сердечки", "m3.gems": "Кристаллы", "m3.merchant": "Купец", "m3.merchant_want": "Купец ждёт", "m3.merchant_decline": "Отказаться", "m3.merchant_reward": "Награда", "m3.golden": "Золотое дерево!", "m3.zone_oak": "Дубрава", "m3.zone_spruce": "Ельник", "item.log_oak": "Дубовые брёвна", "item.plank_oak": "Дубовые доски", "item.log_spruce": "Еловые брёвна", "item.plank_spruce": "Еловые доски", "item.hide": "Шкура", "item.antler": "Рога", "item.berry": "Ягоды", "item.jam": "Варенье", "item.leather": "Кожа", "item.coal": "Уголь", "item.ore": "Руда", "item.ingot": "Слиток", "bld.gate_oak": "Ворота в Дубраву", "bld.gate_spruce": "Ворота в Ельник", "bld.tannery": "Дубильня", "bld.jam": "Варочная", "bld.charcoal": "Углежогная яма", "bld.smelter": "Плавильня", "bld.fwd_oak": "Передовой склад Дубравы", "bld.fwd_spruce": "Передовой склад Ельника", "bld.warehouse3": "Склад ур.3", "bld.sign": "Вывеска", "bld.sign2": "Вывеска ур.2", "bld.sign3": "Вывеска ур.3", "bld.sign4": "Вывеска ур.4", "bld.sign5": "Вывеска ур.5", "bld.sawmill3": "Лесопилка ур.3", "bld.sawmill4": "Лесопилка ур.4", "bld.lodge3": "Охотничий домик ур.3", "bld.hut3": "Хижина ур.3", "bld.hut4": "Хижина ур.4", "bld.picker_hire": "Сборщица", "bld.hunter_hire": "Охотник", "bld.miner_hire": "Рудокоп", "bld.lumberjack3_hire": "3-й лесоруб", "bld.tannery2": "Дубильня ур.2", "bld.tannery3": "Дубильня ур.3", "bld.jam2": "Варочная ур.2", "bld.jam3": "Варочная ур.3", "bld.charcoal2": "Яма ур.2", "bld.smelter2": "Плавильня ур.2", "bld.picker": "Сборщица", "bld.hunter": "Охотник", "bld.miner": "Рудокоп", "bld.pad_hide": "Платформа «Шкуры»", "bld.pad_berry": "Платформа «Ягоды»", "bld.pad_ore": "Платформа «Руда»", "wb.pick": "Кирка", "wb.pick_stone": "Каменная кирка", "wb.pick_iron": "Железная кирка", "wb.armor": "Броня", "wb.armor_jacket": "Кожаная куртка", "wb.armor_furhat": "Меховая шапка", "wb.axe_iron": "Железный топор", "wb.axe_steel": "Стальной топор", "wb.sling": "Праща", "wb.spear": "Копьё", "wb.bag_leather": "Кожаный рюкзак", "wb.bag_frame": "Рюкзак с рамой", "wb.heart": "+1 сердечко", "wb.need_items": "Нужно в рюкзаке" }, p1 = { "game.title": "Forest Camp", "boot.loading": "The camp is waking up…", "boot.ready": "Ready!", "boot.old": "Your browser is too old: please update it to play.", "hud.coins": "Coins", "hud.level": "Camp level", "hud.settings": "Settings", "settings.title": "Settings", "settings.quality": "Graphics", "settings.lang": "Language", "settings.sound": "Sound", "settings.music": "Music", "settings.on": "On", "settings.off": "Off", "settings.close": "Close", "q.auto": "Auto", "q.high": "High", "q.medium": "Medium", "q.lite": "Lite", "q.low": "Low", "lang.ru": "Русский", "lang.en": "English", "item.log_pine": "Pine logs", "place.warehouse": "Storehouse", "place.cashier": "Till", "place.gate": "Oak Grove", "item.plank_pine": "Pine planks", "item.meat": "Meat", "place.workbench": "Workbench", "place.sawmill": "Sawmill", "place.hut": "Hut", "select.title": "Pick your hero", "hero.title": "Hero", "hero.forester": "Forester", "hero.goblin": "Goblin", "hero.forester.bonus": "+20% vs trees", "hero.goblin.bonus": "+20% vs animals", "hero.pick": "Pick", "hero.current": "Now", "wb.title": "Workbench", "wb.axe": "Axe", "wb.axe_wood": "Wooden axe", "wb.axe_stone": "Stone axe", "wb.axe_copper": "Copper axe", "wb.bag": "Backpack", "wb.boots": "Boots", "wb.max": "Max", "wb.locked": "After sawmill", "wb.buy": "Buy", "offline.title": "While you were away", "offline.text": "The camp earned", "offline.take": "Collect", "hud.daily": "Daily tasks", "quest.title": "Daily tasks", "quest.chop": "Chop {n}", "quest.sell": "Sell {n}", "quest.hunt": "Catch {n}", "quest.shear": "Shear {n}", "quest.make": "Make {n}", "quest.earn": "Earn {n}", "quest.build": "Build {n}", "quest.generic": "Goal: {n}", "quest.claim": "Claim", "quest.done": "Done", "quest.reset": "New tasks in {t}", "quest.empty": "New tasks tomorrow", "nb.title": "New building!", "nb.ok": "Great!", "bld.lodge": "Hunting lodge", "bld.spinning": "Spinning wheel", "bld.warehouse2": "Storehouse lv.2", "bld.path_birch": "Birch grove path", "bld.pad_wool": "Wool stand", "bld.pad_yarn": "Yarn stand", "bld.pad_fur": "Fur stand", "bld.pad_smoked": "Smoked meat stand", "bld.cashier_hire": "Cashier", "bld.porter_hire": "Porter", "wb.club": "Club", "quest.sellPlanks": "Sell {n} planks", "quest.smoke": "Smoke {n}", "quest.spin": "Spin {n}", "quest.chest": "Chest", "hut.title": "Workers' hut", "hut.speed": "speed", "hut.cap": "capacity", "hut.power": "power", "hut.empty": "Hire a worker to unlock upgrades", "bld.lumberjack": "Lumberjack", "bld.porter": "Porter", "bld.cashier": "Cashier", "bld.lumberjack2_hire": "2nd lumberjack", "bld.sawmill2": "Sawmill lv.2", "bld.lodge2": "Hunting lodge lv.2", "bld.spinning2": "Spinning wheel lv.2", "bld.hut2": "Hut lv.2", "wb.hunt": "Club", "fav.title": "Favourite tree", "fav.auto": "Auto", "tree.pine": "Pine", "tree.birch": "Birch", "tree.oak": "Oak", "tree.spruce": "Spruce", "m3.uf": "Oof!", "m3.hearts": "Hearts", "m3.gems": "Crystals", "m3.merchant": "Merchant", "m3.merchant_want": "Merchant wants", "m3.merchant_decline": "Decline", "m3.merchant_reward": "Reward", "m3.golden": "Golden tree!", "m3.zone_oak": "Oak Grove", "m3.zone_spruce": "Spruce Wood", "item.log_oak": "Oak logs", "item.plank_oak": "Oak planks", "item.log_spruce": "Spruce logs", "item.plank_spruce": "Spruce planks", "item.hide": "Hide", "item.antler": "Antlers", "item.berry": "Berries", "item.jam": "Jam", "item.leather": "Leather", "item.coal": "Charcoal", "item.ore": "Ore", "item.ingot": "Ingot", "bld.gate_oak": "Oak Grove gate", "bld.gate_spruce": "Spruce Wood gate", "bld.tannery": "Tannery", "bld.jam": "Cookhouse", "bld.charcoal": "Charcoal pit", "bld.smelter": "Smelter", "bld.fwd_oak": "Oak Grove outpost", "bld.fwd_spruce": "Spruce Wood outpost", "bld.warehouse3": "Warehouse lv.3", "bld.sign": "Shop sign", "bld.sign2": "Shop sign lv.2", "bld.sign3": "Shop sign lv.3", "bld.sign4": "Shop sign lv.4", "bld.sign5": "Shop sign lv.5", "bld.sawmill3": "Sawmill lv.3", "bld.sawmill4": "Sawmill lv.4", "bld.lodge3": "Hunting lodge lv.3", "bld.hut3": "Hut lv.3", "bld.hut4": "Hut lv.4", "bld.picker_hire": "Berry picker", "bld.hunter_hire": "Hunter", "bld.miner_hire": "Miner", "bld.lumberjack3_hire": "3rd lumberjack", "bld.tannery2": "Tannery lv.2", "bld.tannery3": "Tannery lv.3", "bld.jam2": "Cookhouse lv.2", "bld.jam3": "Cookhouse lv.3", "bld.charcoal2": "Charcoal pit lv.2", "bld.smelter2": "Smelter lv.2", "bld.picker": "Berry picker", "bld.hunter": "Hunter", "bld.miner": "Miner", "bld.pad_hide": "Hides pad", "bld.pad_berry": "Berries pad", "bld.pad_ore": "Ore pad", "wb.pick": "Pickaxe", "wb.pick_stone": "Stone pickaxe", "wb.pick_iron": "Iron pickaxe", "wb.armor": "Armor", "wb.armor_jacket": "Leather jacket", "wb.armor_furhat": "Fur hat", "wb.axe_iron": "Iron axe", "wb.axe_steel": "Steel axe", "wb.sling": "Sling", "wb.spear": "Spear", "wb.bag_leather": "Leather backpack", "wb.bag_frame": "Frame backpack", "wb.heart": "+1 heart", "wb.need_items": "Needed in backpack" }, m1 = { ru: AA, en: p1 }, kc = "ru", fA = [];
function g1() {
  let a = (navigator.languages?.[0] || navigator.language || "ru").toLowerCase();
  return /^(ru|uk|be|kk)/.test(a) ? "ru" : "en";
}
function tc(a) {
  kc = a, document.documentElement.lang = a;
  for (let t of fA) t();
}
function qa() {
  return kc;
}
function x1(a) {
  fA.push(a);
}
function St(a) {
  return m1[kc][a] ?? AA[a] ?? a;
}
var campGoalQuiet228 = matchMedia("(prefers-reduced-motion: reduce)");
function campGoalHalo228() {
  let a = [], colors = [], idx = [], y = [0, 0.15, 0.57, 0.9], alpha = [0.12, 0.82, 0.3, 0], radius = [1.06, 1.015, 1, 0.965], tint = new lt("#ffe1a0");
  for (let j = 0; j < y.length; j++) for (let i = 0; i < 32; i++) {
    let t = i * 2 * Math.PI / 32, r = radius[j];
    if (a.push(Math.cos(t) * r, y[j], Math.sin(t) * r), colors.push(tint.r, tint.g, tint.b, alpha[j]), j) {
      let b = (j - 1) * 32 + i, c = (j - 1) * 32 + (i + 1) % 32;
      idx.push(b, b + 32, c, c, b + 32, c + 32);
    }
  }
  let geom = new ke();
  geom.setAttribute("position", new ce(a, 3)), geom.setAttribute("color", new ce(colors, 4)), geom.setIndex(idx);
  let mat = new we({ color: 16777215, vertexColors: !0, transparent: !0, depthWrite: !1, side: oi, opacity: 0, fog: !0 });
  mat.forceSinglePass = !0;
  let m = new Ft(geom, mat);
  return m.name = "camp-goal-halo228", m.renderOrder = 1, m.visible = !1, m;
}
function campGuideStrength228(d) {
  let t = Math.min(1, Math.max(0, (10.2 - d) / 8.5));
  return t * t * (3 - 2 * t);
}
function campGoalFromLesson228(g, lesson) {
  if (lesson.target) return lesson.target;
  let r = lesson.route, spot = r?.plan?.spot;
  return r?.action !== "route" || !spot || !Number.isFinite(spot.x) || !Number.isFinite(spot.z) || !g.world.inAreas(spot.x, spot.z) ? null : { x: spot.x, z: spot.z, kind: r.plan.build ? "holo" : "path", id: r.plan.build };
}
var b1 = class {
  group = new rt();
  arrow = new rt();
  dashes;
  m = new vt();
  q = new pe();
  v = new T();
  s = new T(1, 1, 1);
  fade = 0;
  constructor() {
    let t = new Ue({ color: "#ffb02e", roughness: 0.45, emissive: "#ff7a1a", emissiveIntensity: 0.35 }), e = new we({ color: "#3a2414", side: Ye, fog: !1 }), i = new Oi(0.42, 0.55, 4).rotateX(Math.PI).rotateY(Math.PI / 4), n = new Mi(0.3, 0.55, 0.3).translate(0, 0.5, 0);
    for (let [r, l] of [[i, 0], [n, 0]]) {
      let c = new Ft(r, t);
      c.position.y = l, c.castShadow = !0;
      let h = new Ft(r, e);
      h.scale.setScalar(1.12), h.position.y = l, this.arrow.add(c, h);
    }
    this.group.name = "camp-goal-guide228", this.halo228 = campGoalHalo228(), this.group.add(this.halo228, this.arrow);
    let s = new Zi(0.16, 0.42).rotateX(-Math.PI / 2);
    this.dashes = new ze(s, new we({ color: "#fffbe8", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1 }), 40), this.dashes.count = 0, this.dashes.frustumCulled = !1, this.dashes.renderOrder = 2, this.group.add(this.dashes);
    let o = new Xs(0.82, 1, 40).rotateX(-Math.PI / 2);
    for (let r = 0; r < 2; r++) {
      let l = new Ft(o, new we({ color: "#fff3c4", transparent: !0, opacity: 0, depthWrite: !1, fog: !1 }));
      l.renderOrder = 2, this.rings.push(l), this.group.add(l);
    }
  }
  rings = [];
  update(t, e, i, n, s, o, r = !0) {
    let quiet = campGoalQuiet228.matches, visible = !!(o && s);
    if (this.fade += ((visible ? 1 : 0) - this.fade) * (quiet ? 1 : Math.min(1, t * 6)), this.group.visible = visible && this.fade > 0.02, !this.group.visible) {
      this.dashes.count = 0, this.halo228.visible = !1, this.group.userData.proximity228 = 0;
      return;
    }
    let h = s.x - i, d = s.z - n, u = Math.hypot(h, d), strength = campGuideStrength228(u), c = s.r ?? 1, floor = s.floor ?? 0;
    this.group.userData.proximity228 = strength;
    let l = (s.y ?? 2.6) + floor + (quiet ? 0 : Math.abs(Math.sin(e * 4)) * 0.3);
    this.arrow.position.set(s.x, l, s.z), this.arrow.rotation.y = quiet ? 0.2 : e * 1.5, this.arrow.scale.setScalar(this.fade), this.arrow.visible = r, this.halo228.position.set(s.x, floor + 0.024, s.z), this.halo228.scale.set(c, 0.6 + 0.29 * strength, c), this.halo228.visible = strength > 0.045, this.halo228.material.opacity = (0.035 + 0.165 * strength) * this.fade, this.rings.forEach((p, g) => {
      let m = quiet ? g === 0 ? 0.37 : 0.67 : (e * 0.7 + g * 0.5) % 1;
      p.position.set(s.x, floor + 0.055, s.z), p.scale.setScalar(c * (0.63 + m * 0.62)), p.material.opacity = (0.18 + 0.48 * strength) * (0.42 + 0.58 * Math.sin(m * Math.PI)) * this.fade;
    });
    let A = 0;
    if (u > 2.2) {
      let g = h / u, m = d / u, f = quiet ? 0 : e * 1.6 % 0.75;
      this.q.setFromAxisAngle(Xt.DEFAULT_UP, Math.atan2(g, m));
      for (let x = 0.9 + f; x < u - 1.1 && A < 40; x += 0.75) {
        this.v.set(i + g * x, 0.05, n + m * x);
        let M = Math.min(1, (x - 0.9) / 0.8, (u - 1.1 - x) / 0.8) * this.fade;
        this.s.set(M, 1, M), this.dashes.setMatrixAt(A++, this.m.compose(this.v, this.q, this.s));
      }
    }
    this.dashes.count = A, A && (this.dashes.instanceMatrix.needsUpdate = !0);
  }
};
function campPriceOccluded55(layer, record, x, y, half) {
  let now = performance.now();
  if (!layer.priceRects55 || now >= layer.priceNext55 || layer.priceWidth55 !== layer.w || layer.priceHeight55 !== layer.h) {
    layer.priceNext55 = now + 200, layer.priceWidth55 = layer.w, layer.priceHeight55 = layer.h;
    let hud = layer.root.parentElement;
    layer.priceRects55 = Array.from(hud.querySelectorAll(".hk-set,.hk-portrait,.hk-coins,.hk-gems,.camp-journal-button,.camp-view40,.hk-daily,.eh46-access,.camp-actions49 button,.estate-mill-entry"), (node) => node.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0);
  }
  let height = record.height55 ??= record.el.offsetHeight;
  return layer.priceRects55.some((r) => x + half > r.left - 3 && x - half < r.right + 3 && y > r.top - 3 && y - height < r.bottom + 3);
}
var M1 = class {
  constructor(t, e) {
    this.camera = e, this.root = document.createElement("div"), this.root.className = "world-ui", t.prepend(this.root), this.edge = document.createElement("div"), this.edge.className = "edge-arrow", t.appendChild(this.edge);
  }
  root;
  els = /* @__PURE__ */ new Map();
  v = new T();
  w = 1;
  h = 1;
  pops = [];
  edge;
  begin() {
    this.w = innerWidth, this.h = innerHeight;
    for (let t of this.els.values()) t.used = !1;
  }
  project(t, e, i) {
    return this.v.set(t, e, i).project(this.camera), this.v.z < -1 || this.v.z > 1 ? null : [(this.v.x * 0.5 + 0.5) * this.w, (-this.v.y * 0.5 + 0.5) * this.h];
  }
  put(t, e, i, n, s, o, r) {
    let l = this.els.get(t), c = this.project(e, i, n);
    if (!c || c[0] < -40 || c[0] > this.w + 40 || c[1] < 0 || c[1] > this.h + 60)
      return l && (l.used = !0, l.el.style.display !== "none" && (l.el.style.display = "none")), l?.el;
    if (!l) {
      let u = document.createElement("div");
      this.root.appendChild(u), l = { el: u, sig: "", used: !0 }, this.els.set(t, l);
    }
    l.used = !0, l.sig !== o && (l.sig = o, l.el.className = "wl " + s, l.el.innerHTML = r(), l.wd = void 0, l.height55 = void 0), l.el.style.display && (l.el.style.display = ""), (l.wd === void 0 || l.wd === 0) && (l.wd = l.el.offsetWidth);
    let h = (l.wd ?? 0) / 2 + 4, d = h * 2 < this.w ? Math.min(this.w - h, Math.max(h, c[0])) : c[0];
    if (s === "price") {
      let hidden = campPriceOccluded55(this, l, d, c[1], h);
      l.hidden55 !== hidden && (l.hidden55 = hidden, l.el.style.visibility = hidden ? "hidden" : "");
    } else l.hidden55 && (l.hidden55 = !1, l.el.style.visibility = "");
    return l.el.style.transform = `translate3d(${d.toFixed(1)}px,${c[1].toFixed(1)}px,0) translate(-50%,-100%)`, l.el;
  }
  pop(t, e, i, n, s = "") {
    let o = document.createElement("div");
    o.className = "wl pop " + s, o.innerHTML = n, this.root.appendChild(o), this.pops.push({ el: o, x: t, y: e, z: i, t: 0 });
  }
  end(t) {
    for (let [e, i] of this.els) i.used || (i.el.remove(), this.els.delete(e));
    for (let e = 0; e < this.pops.length; e++) {
      let i = this.pops[e];
      i.t += t;
      let n = this.project(i.x, i.y + i.t * 1.2, i.z);
      if (i.t > 1 || !n) {
        i.el.remove(), this.pops.splice(e--, 1);
        continue;
      }
      let haul = i.el.classList.contains("hunt-yield35"), px2 = haul ? Math.max(62, Math.min(this.w - 62, n[0])) : n[0], py = haul ? Math.max(86, n[1] - 12) : n[1], scale = haul ? 1 : 1 + Math.sin(Math.min(1, i.t * 4) * Math.PI) * 0.3;
      i.el.style.transform = `translate3d(${px2.toFixed(1)}px,${py.toFixed(1)}px,0) translate(-50%,-100%) scale(${scale.toFixed(2)})`, i.el.style.opacity = String(Math.min(1, (1 - i.t) * 3));
    }
  }
  screenY(t, e, i) {
    return this.v.set(t, e, i).project(this.camera), this.v.z > 1 ? 1 / 0 : (1 - this.v.y) * 0.5 * this.h;
  }
  edgeArrow(t, e, i, n, s = !1) {
    this.v.set(t, 0.5, e).project(this.camera);
    let o = this.v.z > 1, r = this.v.x, l = this.v.y;
    o && (r = -r, l = -l);
    let c = !o && Math.abs(r) < 0.92 && Math.abs(l) < 0.9;
    if (!i || c && !s) {
      if (this.edgeShown) {
        this.edgeShown = false;
        this.edge.classList.remove("on");
      }
      return;
    }
    // The marker is a 56 px square. Avoid a synchronous layout read after
    // world label updates and move it using only a compositor transform.
    const angle = Math.atan2(-l, r), x = Math.cos(angle), y = Math.sin(angle);
    const halfW = this.w / 2, halfH = this.h / 2;
    const width = Math.max(1, halfW - 40 - Math.max(n.l, n.r));
    const height = Math.max(1, halfH - 40);
    const reach = Math.min(width / Math.max(1e-3, Math.abs(x)), height / Math.max(1e-3, Math.abs(y)));
    const inset = 28 * (Math.abs(x) + Math.abs(y)) + 10;
    const left = Math.max(inset + n.l, Math.min(this.w - inset - n.r, halfW + x * reach));
    const top = Math.max(110 + n.t, Math.min(this.h - Math.max(50, inset) - n.b, halfH + y * reach));
    const transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0) translate(-50%,-50%) rotate(${angle.toFixed(3)}rad)`;
    if (!this.edgeShown) {
      this.edgeShown = true;
      this.edge.classList.add("on");
    }
    if (transform !== this.edgeTransform) this.edgeTransform = this.edge.style.transform = transform;
  }
}, q1 = "assets/audio/anvil_hit.ogg", E1 = "assets/audio/axe_hit_1.ogg", S1 = "assets/audio/axe_hit_2.ogg", V1 = "assets/audio/axe_hit_3.ogg", y1 = "assets/audio/backpack_full.ogg", w1 = "assets/audio/berry_pick.ogg", v1 = "assets/audio/boar_charge.ogg", T1 = "assets/audio/boar_grunt.ogg", C1 = "assets/audio/charcoal_pit_loop.ogg", k1 = "assets/audio/club_hit.ogg", R1 = "assets/audio/coin.ogg", B1 = "assets/audio/coin_rain.ogg", I1 = "assets/audio/cooking_pot_loop.ogg", D1 = "assets/audio/customer_happy.ogg", U1 = "assets/audio/deer_snort.ogg", L1 = "assets/audio/footstep_grass_1.ogg", F1 = "assets/audio/footstep_grass_2.ogg", z1 = "assets/audio/forest_birds_loop.ogg", N1 = "assets/audio/gate_open.ogg", P1 = "assets/audio/gold_tree_chime.ogg", Q1 = "assets/audio/heart_heal.ogg", G1 = "assets/audio/hologram_complete.ogg", O1 = "assets/audio/hologram_tick.ogg", Y1 = "assets/audio/hunting_horn.ogg", W1 = "assets/audio/jar_clink.ogg", K1 = "assets/audio/leather_work.ogg", H1 = "assets/audio/merchant_bell.ogg", j1 = "assets/audio/merchant_cart.ogg", J1 = "assets/audio/mouflon_bleat.ogg", Z1 = "assets/audio/music_ukulele_loop.ogg", X1 = "assets/audio/ore_break.ogg", _1 = "assets/audio/pickaxe_1.ogg", $1 = "assets/audio/pickaxe_2.ogg", tE = "assets/audio/pickup_log.ogg", eE = "assets/audio/puff.ogg", iE = "assets/audio/quest_complete.ogg", nE = "assets/audio/rabbit_flee.ogg", sE = "assets/audio/sawmill_loop.ogg", aE = "assets/audio/scissors_shear.ogg", oE = "assets/audio/smelter_pour.ogg", rE = "assets/audio/spinning_wheel_loop.ogg", lE = "assets/audio/tannery_splash.ogg", cE = "assets/audio/till.ogg", hE = "assets/audio/tree_fall.ogg", dE = "assets/audio/tree_fall_heavy.ogg", uE = "assets/audio/ui_click.ogg", AE = "assets/audio/unload_warehouse.ogg", fE = "assets/audio/upgrade_bought.ogg", pE = "assets/audio/voice_mmm.ogg", mE = "assets/audio/voice_oof.ogg", gE = "assets/audio/warning_alert.ogg", xE = "assets/audio/wind_pines_loop.ogg", bE = "assets/audio/wolf_scare.ogg", ME = "assets/audio/wolf_whimper.ogg", qE = "assets/audio/worker_hired.ogg", EE = "assets/audio/mp3/axe_hit_1.mp3", SE = "assets/audio/mp3/axe_hit_2.mp3", VE = "assets/audio/mp3/axe_hit_3.mp3", yE = "assets/audio/mp3/backpack_full.mp3", wE = "assets/audio/mp3/berry_pick.mp3", vE = "assets/audio/mp3/boar_charge.mp3", TE = "assets/audio/mp3/club_hit.mp3", CE = "assets/audio/mp3/coin.mp3", kE = "assets/audio/mp3/coin_rain.mp3", RE = "assets/audio/mp3/customer_happy.mp3", BE = "assets/audio/mp3/footstep_grass_1.mp3", IE = "assets/audio/mp3/footstep_grass_2.mp3", DE = "assets/audio/mp3/forest_birds_loop.mp3", UE = "assets/audio/mp3/gold_tree_chime.mp3", LE = "assets/audio/mp3/heart_heal.mp3", FE = "assets/audio/mp3/hologram_complete.mp3", zE = "assets/audio/mp3/hologram_tick.mp3", NE = "assets/audio/mp3/hunting_horn.mp3", PE = "assets/audio/mp3/merchant_bell.mp3", QE = "assets/audio/mp3/merchant_cart.mp3", GE = "assets/audio/mp3/mouflon_bleat.mp3", OE = "assets/audio/mp3/music_ukulele_loop.mp3", YE = "assets/audio/mp3/ore_break.mp3", WE = "assets/audio/mp3/pickup_log.mp3", KE = "assets/audio/mp3/puff.mp3", HE = "assets/audio/mp3/quest_complete.mp3", jE = "assets/audio/mp3/rabbit_flee.mp3", JE = "assets/audio/mp3/sawmill_loop.mp3", ZE = "assets/audio/mp3/scissors_shear.mp3", XE = "assets/audio/mp3/spinning_wheel_loop.mp3", _E = "assets/audio/mp3/till.mp3", $E = "assets/audio/mp3/tree_fall.mp3", tS = "assets/audio/mp3/tree_fall_heavy.mp3", eS = "assets/audio/mp3/ui_click.mp3", iS = "assets/audio/mp3/unload_warehouse.mp3", nS = "assets/audio/mp3/upgrade_bought.mp3", sS = "assets/audio/mp3/voice_mmm.mp3", aS = "assets/audio/mp3/voice_oof.mp3", oS = "assets/audio/mp3/warning_alert.mp3", rS = "assets/audio/mp3/wind_pines_loop.mp3", lS = "assets/audio/mp3/wolf_whimper.mp3", cS = "assets/audio/mp3/worker_hired.mp3", Ze = { master: 0.9, sfx: 1, music: 0.35, ambience: 0.3, wind: 0.22, sawLoop: 0.45, spinLoop: 0.4, coalLoop: 0.35, potLoop: 0.35, sawNear: 3, sawFar: 12, stepEvery: 0.85, vol: { axe_hit: 0.7, tree_fall: 0.8, pickup_log: 0.5, unload_warehouse: 0.45, coin: 0.5, till: 0.55, customer_happy: 0.45, puff: 0.6, rabbit_flee: 0.5, hologram_tick: 0.4, hologram_complete: 0.7, ui_click: 0.5, footstep_grass_1: 0.25, footstep_grass_2: 0.25, upgrade_bought: 0.7, backpack_full: 0.55, footstep: 0.25, voice_mmm: 0.55, club_hit: 0.65, mouflon_bleat: 0.45, scissors_shear: 0.5, quest_complete: 0.6, worker_hired: 0.6, hunting_horn: 0.5, boar_grunt: 0.55, boar_charge: 0.6, deer_snort: 0.5, wolf_scare: 0.5, wolf_whimper: 0.5, warning_alert: 0.6, voice_oof: 0.7, heart_heal: 0.5, pickaxe: 0.6, ore_break: 0.6, berry_pick: 0.45, jar_clink: 0.5, tannery_splash: 0.45, leather_work: 0.5, smelter_pour: 0.5, anvil_hit: 0.5, gate_open: 0.65, gold_tree_chime: 0.6, coin_rain: 0.6, merchant_bell: 0.55, merchant_cart: 0.45, tree_fall_heavy: 0.8 }, gap: { pickup_log: 0.05, unload_warehouse: 0.05, coin: 0.05, hologram_tick: 0.07, backpack_full: 1.5, till: 0.4, customer_happy: 1, voice_mmm: 1.4, mouflon_bleat: 1.2, scissors_shear: 0.15, club_hit: 0.08, quest_complete: 1, boar_grunt: 1.5, deer_snort: 1.5, berry_pick: 0.12, jar_clink: 0.3, tannery_splash: 1, leather_work: 0.4, smelter_pour: 1.5, anvil_hit: 0.3, heart_heal: 0.5 }, pitchStep: 0.03, pitchMax: 1.5, seriesReset: 0.6 }, hS = Object.assign({ "anvil_hit.ogg": q1, "axe_hit_1.ogg": E1, "axe_hit_2.ogg": S1, "axe_hit_3.ogg": V1, "backpack_full.ogg": y1, "berry_pick.ogg": w1, "boar_charge.ogg": v1, "boar_grunt.ogg": T1, "charcoal_pit_loop.ogg": C1, "club_hit.ogg": k1, "coin.ogg": R1, "coin_rain.ogg": B1, "cooking_pot_loop.ogg": I1, "customer_happy.ogg": D1, "deer_snort.ogg": U1, "footstep_grass_1.ogg": L1, "footstep_grass_2.ogg": F1, "forest_birds_loop.ogg": z1, "gate_open.ogg": N1, "gold_tree_chime.ogg": P1, "heart_heal.ogg": Q1, "hologram_complete.ogg": G1, "hologram_tick.ogg": O1, "hunting_horn.ogg": Y1, "jar_clink.ogg": W1, "leather_work.ogg": K1, "merchant_bell.ogg": H1, "merchant_cart.ogg": j1, "mouflon_bleat.ogg": J1, "music_ukulele_loop.ogg": Z1, "ore_break.ogg": X1, "pickaxe_1.ogg": _1, "pickaxe_2.ogg": $1, "pickup_log.ogg": tE, "puff.ogg": eE, "quest_complete.ogg": iE, "rabbit_flee.ogg": nE, "sawmill_loop.ogg": sE, "scissors_shear.ogg": aE, "smelter_pour.ogg": oE, "spinning_wheel_loop.ogg": rE, "tannery_splash.ogg": lE, "till.ogg": cE, "tree_fall.ogg": hE, "tree_fall_heavy.ogg": dE, "ui_click.ogg": uE, "unload_warehouse.ogg": AE, "upgrade_bought.ogg": fE, "voice_mmm.ogg": pE, "voice_oof.ogg": mE, "warning_alert.ogg": gE, "wind_pines_loop.ogg": xE, "wolf_scare.ogg": bE, "wolf_whimper.ogg": ME, "worker_hired.ogg": qE }), pA = (a) => a.split("/").pop().replace(/\.(ogg|mp3)$/, ""), $d = Object.fromEntries(Object.entries(Object.assign({ "axe_hit_1.mp3": EE, "axe_hit_2.mp3": SE, "axe_hit_3.mp3": VE, "backpack_full.mp3": yE, "berry_pick.mp3": wE, "boar_charge.mp3": vE, "club_hit.mp3": TE, "coin.mp3": CE, "coin_rain.mp3": kE, "customer_happy.mp3": RE, "footstep_grass_1.mp3": BE, "footstep_grass_2.mp3": IE, "forest_birds_loop.mp3": DE, "gold_tree_chime.mp3": UE, "heart_heal.mp3": LE, "hologram_complete.mp3": FE, "hologram_tick.mp3": zE, "hunting_horn.mp3": NE, "merchant_bell.mp3": PE, "merchant_cart.mp3": QE, "mouflon_bleat.mp3": GE, "music_ukulele_loop.mp3": OE, "ore_break.mp3": YE, "pickup_log.mp3": WE, "puff.mp3": KE, "quest_complete.mp3": HE, "rabbit_flee.mp3": jE, "sawmill_loop.mp3": JE, "scissors_shear.mp3": ZE, "spinning_wheel_loop.mp3": XE, "till.mp3": _E, "tree_fall.mp3": $E, "tree_fall_heavy.mp3": tS, "ui_click.mp3": eS, "unload_warehouse.mp3": iS, "upgrade_bought.mp3": nS, "voice_mmm.mp3": sS, "voice_oof.mp3": aS, "warning_alert.mp3": oS, "wind_pines_loop.mp3": rS, "wolf_whimper.mp3": lS, "worker_hired.mp3": cS })).map(([a, t]) => [pA(a), t])), tu = (a) => campFetchBytes(a), eu = { river: "yard_brook", music: "music_ukulele_loop", birds: "forest_birds_loop", saw: "sawmill_loop", wind: "wind_pines_loop", spin: "spinning_wheel_loop", coal: "charcoal_pit_loop", pot: "cooking_pot_loop" };
function campWoodContact(ctx, kind) {
  let board = kind === "camp_board", cloth = kind === "camp_bundle", length = board ? 0.31 : cloth ? 0.2 : 0.23, rate = 22050, buffer = ctx.createBuffer(1, Math.ceil(length * rate), rate), data = buffer.getChannelData(0), modes = board ? [[249, 0.46, 14], [539, 0.28, 22], [873, 0.14, 31], [1425, 0.11, 40]] : [[139, 0.56, 20], [287, 0.25, 27], [506, 0.13, 37], [856, 0.09, 52]], rng = board ? 4023 : cloth ? 2212 : 8011, low = 0, prev = 0;
  for (let j = 0; j < data.length; j++) {
    let t = j / rate;
    rng = Math.imul(1664525, rng) + 1013904223 >>> 0;
    let white = rng / 2147483648 - 1;
    low += 0.16 * (white - low);
    let transient = (white - prev) * 0.2 * Math.exp(-t * 125);
    prev = white;
    let sample = transient;
    if (cloth)
      sample = low * Math.sin(Math.min(1, t / length) * Math.PI) ** 1.6 + 0.28 * low * Math.exp(-Math.abs(t - 0.04) * 80);
    else {
      for (let [hz, amp, decay] of modes) sample += amp * Math.sin(t * hz * Math.PI * 2) * Math.exp(-t * decay);
      sample += low * 0.23 * Math.exp(-t * 47), board && t > 0.029 && (sample += 0.1 * Math.sin((t - 0.029) * 1106) * Math.exp(-(t - 0.029) * 43));
    }
    data[j] = Math.max(-1, Math.min(1, sample)) * Math.min(1, t / 2e-3) * Math.min(1, (length - t) / 0.012);
  }
  return buffer;
}
function campNoise(seed) {
  return () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0, seed / 2147483648 - 1);
}
function campBrook(ctx) {
  let dst = ctx.createBuffer(1, 96e3, 16e3), out = dst.getChannelData(0), raw = new Float32Array(99200), noise = campNoise(80123), low = 0, mid = 0, air = 0;
  for (let j = 0; j < raw.length; j++) {
    let n = noise(), t = j / 16e3;
    low += 0.075 * (n - low), mid += 0.43 * (n - mid), air += 17e-4 * (n - air), raw[j] = (0.63 * (mid - low) + 0.58 * low - 0.2 * air) * (0.58 + 0.1 * Math.sin(t * 2.43) + 0.06 * Math.sin(t * 5.11));
  }
  for (let i = 0; i < 98; i++) {
    let at = Math.floor((noise() + 1) * 0.5 * (raw.length - 1400)), freq = 490 + (noise() + 1) * 440, gain = 7e-3 + 0.016 * (noise() + 1), span = 0.045 + 0.02 * (noise() + 1);
    for (let j = 0; j < 16e3 * span; j++) {
      let t = j / 16e3;
      raw[at + j] += gain * Math.exp(-t * 52) * Math.min(1, t / 4e-3) * Math.sin(2 * Math.PI * freq * (t + 1.65 * t * t));
    }
  }
  out.set(raw.subarray(0, 96e3));
  for (let i = 0; i < 3200; i++) {
    let k = i / 3200;
    out[i] = raw[96e3 + i] * (1 - k) + raw[i] * k;
  }
  return dst;
}
function campPlaneSound(clean) {
  if (!pt.ctx || !pt.sound || pt.ctx.state !== "running") return;
  let id2 = "yard_plane";
  if (!pt.buf.has(id2)) {
    let len = Math.floor(7600), buf = pt.ctx.createBuffer(1, len, 2e4), out = buf.getChannelData(0), noise = campNoise(523), low = 0, high = 0, grain = 0;
    for (let i = 0; i < len; i++) {
      let t = i / 2e4, k = i / len, n = noise();
      low += 0.07 * (n - low), high += 0.58 * (n - high), grain += 2 * Math.PI * (69 + 42 * Math.sin(Math.PI * k)) / 2e4;
      let env = Math.min(1, t / 0.027) * Math.pow(1 - k, 0.7) * Math.min(1, (1 - k) / 0.12);
      out[i] = env * ((high - low) * (0.19 + 0.31 * (0.5 + 0.5 * Math.cos(grain)) ** 3) + 0.13 * low + 0.026 * Math.sin(grain * 0.58));
    }
    pt.buf.set(id2, buf);
  }
  pt.play(id2, { vol: clean ? 0.9 : 0.67, rate: clean ? 0.94 : 1.15 });
}
function campRiverSound(play) {
  let hero = play.game.world.hero;
  if (!pt.ctx || !pt.sound || pt.ctx.state !== "running" || hero.x > -10 || hero.x < -60 || hero.z > -26 || hero.z < -58) {
    pt.loopWant.river && pt.loop("river", 0);
    return;
  }
  let x = Math.max(-49, Math.min(-15, hero.x)), z = -42.8 + 1.12 * Math.sin((x + 34) * 0.19), loc = campSoundPosition(play, { x, z }, 2, 15);
  loc.gain > 2e-3 && !pt.buf.has("yard_brook") && pt.buf.set("yard_brook", campBrook(pt.ctx)), pt.loop("river", loc.gain);
  let loop = pt.loops.get("river"), pan = Math.round(loc.pan * 24) / 24;
  loop?.pan && loop.lastPan !== pan && (loop.lastPan = pan, loop.pan.pan.setTargetAtTime(pan, pt.ctx.currentTime, 0.3));
}
function campSoundPosition(view, pos, near, far) {
  let h = view.game.campTrainCamera?.worker54 || view.game.world.hero, dx2 = pos.x - h.x, dz = pos.z - h.z, dist = Math.hypot(dx2, dz), x = Math.max(0, Math.min(1, (far - dist) / (far - near))), right = view.stage.camera.matrixWorld.elements;
  return { gain: x * x * (3 - 2 * x), pan: Math.max(-0.82, Math.min(0.82, (dx2 * right[0] + dz * right[8]) / Math.max(3.5, dist))) };
}
function campWorkSound(view, event) {
  if (event.type === "kitchenRation") {
    let hero = view.game.world.hero;
    view.ui.pop(hero.x, 1.8, hero.z, estateWords("Паёк · +1", "Ration · +1") + ' <span class="ic">' + Mt.heart + "</span>", "tip"), pt.play("heart_heal");
  }
  if (event.type === "rangeWarn" && (view.ui.pop(event.x, 1.05, event.z, "!", "tip"), pt.play("warning_alert", { vol: 0.6 })), event.type === "huntBag34") {
    let goods = Object.entries(event.carried52 || {});
    goods.length && view.ui.pop(event.x, 1.4, event.z, goods.map(([id2, n]) => '<span class="ic">' + ia(id2) + "</span>+" + n).join(" "), "tip hunt-yield35");
  }
  if (event.type === "hit" && view.stage.woodlandBirds?.flush(event.tree), !pt.ctx || !pt.sound || pt.ctx.state !== "running") return;
  let source, strength, delay;
  switch (event.type) {
    case "wTake":
    case "wToBag":
      source = event.worker, strength = 0.4, delay = 0.12;
      break;
    case "wToPad":
    case "estateDrop":
      source = event.pad ? view.game.pads.get(event.pad)?.spot : null, source = source || (Number.isFinite(event.x) ? event : event.worker), strength = 0.65, delay = 0.29;
      break;
    case "saw":
      source = view.game.pads.get("saw_out")?.spot, strength = 0.74, delay = 0.27;
      break;
    default:
      return;
  }
  if (!source || !event.item) return;
  let loc = campSoundPosition(view, source, 1.4, 11);
  if (loc.gain < 0.02) return;
  let item = event.item, kind = item.startsWith("plank_") ? "camp_board" : item.startsWith("log_") ? "camp_log" : "camp_bundle";
  pt.buf.has(kind) || pt.buf.set(kind, campWoodContact(pt.ctx, kind));
  let zone = Math.floor(source.x / 4) + "," + Math.floor(source.z / 4);
  pt.play(kind, {
    vol: strength * loc.gain,
    pan: loc.pan,
    when: delay,
    group: kind + zone,
    gap: 0.13,
    rate: (event.type === "wTake" ? 1.09 : 0.95) + Math.random() * 0.08
  });
}
function campVolumePercent(n) {
  return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 100;
}
function campVolumeControl(kind, pct, enabled) {
  return pct = campVolumePercent(pct), '<label class="camp-volume"><input type="range" data-volume="' + kind + '" min="0" max="100" step="1" value="' + pct + '" aria-label="' + (kind === "music" ? estateWords("Громкость музыки", "Music volume") : estateWords("Громкость звуков", "Sound volume")) + '"' + (enabled ? "" : " disabled") + "><output>" + pct + "%</output></label>";
}
var dS = class {
  fxBus = null;
  soundLevel = 100;
  musicLevel = 100;
  setVolumes(sound, music) {
    this.soundLevel = campVolumePercent(sound), this.musicLevel = campVolumePercent(music), this.ctx && (this.fxBus.gain.setTargetAtTime(this.sound ? this.soundLevel / 100 : 0, this.ctx.currentTime, 0.036), this.musicBus.gain.setTargetAtTime(this.music ? this.musicLevel / 100 : 0, this.ctx.currentTime, 0.09));
  }
  ctx = null;
  bus = null;
  musicBus = null;
  buf = /* @__PURE__ */ new Map();
  last = /* @__PURE__ */ new Map();
  series = /* @__PURE__ */ new Map();
  loops = /* @__PURE__ */ new Map();
  loopWant = { river: 0, music: 0, birds: 0, saw: 0, wind: 0, spin: 0, coal: 0, pot: 0 };
  sound = !0;
  music = !0;
  ok = !1;
  constructor() {
    let t = () => {
      removeEventListener("pointerdown", t, !0), removeEventListener("keydown", t, !0), this.init();
    };
    addEventListener("pointerdown", t, !0), addEventListener("keydown", t, !0), document.addEventListener("visibilitychange", () => {
      this.ctx && (document.hidden ? this.ctx.suspend().catch(() => {
      }) : this.ctx.resume().catch(() => {
      }));
    });
  }
  init() {
    let t = window.AudioContext ?? window.webkitAudioContext;
    if (!t) return;
    try {
      this.ctx = new t();
    } catch {
      return;
    }
    let e = this.ctx;
    this.bus = e.createGain(), this.bus.gain.value = Ze.master, this.bus.connect(e.destination), this.fxBus = e.createGain(), this.fxBus.gain.value = this.sound ? this.soundLevel / 100 : 0, this.fxBus.connect(this.bus), this.musicBus = e.createGain(), this.musicBus.gain.value = this.music ? this.musicLevel / 100 : 0, this.musicBus.connect(this.bus), e.resume().catch(() => {
    });
    for (let [i, n] of Object.entries(hS)) {
      let s = pA(i), o = (r) => new Promise((l, c) => {
        try {
          let h = e.decodeAudioData(r, l, () => c());
          h && typeof h.catch == "function" && h.catch(() => {
          });
        } catch {
          c();
        }
      });
      tu(n).then(o).catch(() => $d[s] ? tu($d[s]).then(o) : Promise.reject()).then((r) => {
        this.buf.set(s, r), this.ok = !0, this.syncLoops();
      }).catch(() => {
      });
    }
  }
  setSound(t) {
    this.sound = t, this.setVolumes(this.soundLevel, this.musicLevel), this.syncLoops();
  }
  setMusic(t) {
    this.music = t, this.setVolumes(this.soundLevel, this.musicLevel);
  }
  play(t, e = {}) {
    let i = this.ctx;
    if (!i || !this.bus || !this.sound || i.state !== "running") return;
    let n = t, s = e.variants ? `${t}_${1 + Math.floor(Math.random() * e.variants)}` : t, o = this.buf.get(s);
    if (!o) return;
    let r = i.currentTime, l = e.gap ?? Ze.gap[n] ?? 0.03, group = e.group ?? n;
    if (r - (this.last.get(group) ?? -9) < l) return;
    this.last.set(group, r);
    let c = e.rate ?? 1;
    if (e.series) {
      let u = this.series.get(n) ?? { n: 0, t: -9 };
      u.n = r - u.t > Ze.seriesReset ? 0 : u.n + 1, u.t = r, this.series.set(n, u), c *= Math.min(Ze.pitchMax, 1 + u.n * Ze.pitchStep);
    }
    let h = i.createBufferSource();
    h.buffer = o, h.playbackRate.value = c;
    let d = i.createGain();
    d.gain.value = (e.vol ?? 1) * (Ze.vol[n] ?? 0.6) * Ze.sfx, h.connect(d);
    let spatial = Number.isFinite(e.pan) && i.createStereoPanner ? i.createStereoPanner() : null;
    spatial ? (spatial.pan.value = e.pan, d.connect(spatial).connect(this.fxBus)) : d.connect(this.fxBus), h.onended = () => {
      h.disconnect(), d.disconnect(), spatial?.disconnect();
    }, h.start(r + (e.when || 0));
  }
  loop(t, e) {
    let q = Math.round(Math.min(1, Math.max(0, e)) * 64) / 64;
    this.loopWant[t] !== q && (this.loopWant[t] = q, this.syncLoops());
  }
  syncLoops() {
    let t = this.ctx;
    if (!(!t || !this.bus || !this.musicBus)) for (let e of Object.keys(eu)) {
      let i = e === "music" ? Ze.music : e === "birds" ? Ze.ambience : e === "river" ? 0.65 : e === "wind" ? Ze.wind : e === "spin" ? Ze.spinLoop : e === "coal" ? Ze.coalLoop : e === "pot" ? Ze.potLoop : Ze.sawLoop, n = (e === "music" || this.sound ? 1 : 0) * this.loopWant[e] * i, s = this.loops.get(e);
      if (!s && n > 0) {
        let o = this.buf.get(eu[e]);
        if (!o) continue;
        let r = t.createBufferSource();
        r.buffer = o, r.loop = !0;
        let l = t.createGain();
        l.gain.value = 0, r.connect(l);
        let pan = (e === "saw" || e === "river") && t.createStereoPanner ? t.createStereoPanner() : null;
        pan ? l.connect(pan).connect(this.fxBus) : l.connect(e === "music" ? this.musicBus : this.fxBus), r.start(), s = { src: r, g: l, pan }, this.loops.set(e, s);
      }
      s && s.target !== n && (s.target = n, s.g.gain.setTargetAtTime(n, t.currentTime, 0.22));
    }
  }
}, pt = new dS(), tl = new Proxy({}, { get: (a, t) => ia(t) }), di = (a = 0, t = 0, e = 0) => new T(a, t, e);
function campTimberMesh232(name, geo, mat, n) {
  let mesh = new ze(geo, mat, n);
  return mesh.name = name, mesh.count = 0, mesh.visible = !1, mesh.frustumCulled = !1, mesh.instanceMatrix.setUsage(35048), mesh;
}
function campTimberFlat232(contour, inner) {
  let pos = [], rgb = [];
  for (let i = 0; i < contour.length; i++) {
    let a = contour[i], b = contour[(i + 1) % contour.length];
    pos.push(0, 0, 0, a[0], a[1], 0, b[0], b[1], 0), rgb.push(...inner, 0.91, 0.7, 0.4, 0.91, 0.7, 0.4);
  }
  let geo = new ke();
  return geo.setAttribute("position", new re(new Float32Array(pos), 3)), geo.setAttribute("color", new re(new Float32Array(rgb), 3)), geo.computeVertexNormals(), geo;
}
var CampTimber232 = class {
  constructor(stage) {
    this.stage = stage, this.root = new rt(), this.root.name = "Hero timber feedback", this.pose = new Xt(), this.tint = new lt(), this.turn = new pe(), this.axis = new T(0, 0, 1), this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.flashes = Array.from({ length: 10 }, () => ({ age: 0, life: 0 })), this.leaves = Array.from({ length: 36 }, () => ({ age: 0, life: 0 })), this.rings = Array.from({ length: 5 }, () => ({ age: 0, life: 0 }));
    let star = Array.from({ length: 16 }, (_, i) => {
      let a = i * Math.PI / 8, r = i % 2 ? 0.27 : i % 4 ? 0.69 : 1;
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    this.flashMesh = campTimberMesh232("Timber · impact accent", campTimberFlat232(star, [1, 1, 0.94]), new we({ vertexColors: !0, transparent: !0, opacity: 0.96, depthTest: !1, depthWrite: !1, side: oi }), 10), this.leafMesh = campTimberMesh232(
      "Timber · falling leaves",
      campTimberFlat232([[-0.83, 0], [-0.38, -0.32], [0.16, -0.4], [0.86, 0.04], [0.27, 0.37], [-0.31, 0.26]], [1, 1, 0.88]),
      new we({ vertexColors: !0, side: oi }),
      36
    );
    let rim = new Xs(0.82, 1, 36).rotateX(-Math.PI / 2), rgba = [];
    for (let i = 0; i < rim.attributes.position.count; i++) {
      let p = rim.attributes.position, r = Math.hypot(p.getX(i), p.getZ(i));
      rgba.push(1, 0.83, 0.51, r > 0.92 ? 0 : 0.9);
    }
    rim.setAttribute("color", new re(new Float32Array(rgba), 4)), this.ringMesh = campTimberMesh232("Timber · ground ripple", rim, new we({ vertexColors: !0, transparent: !0, opacity: 0.56, side: oi, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -2 }), 5), this.flashMesh.renderOrder = 8, this.root.add(this.ringMesh, this.leafMesh, this.flashMesh), this.root.visible = !1, this.pickT = -1;
  }
  add(pool, row) {
    let slot = pool.find((x) => x.age >= x.life) || pool.reduce((a, b) => a.life - a.age < b.life - b.age ? a : b);
    Object.assign(slot, row, { age: 0, fresh: !0 }), this.root.visible = !0;
  }
  flash(x, y, z, size, spin, life = 0.25, color = "#fff1b1") {
    this.add(this.flashes, { x, y, z, size, spin, life, color });
  }
  hit(view, tree, dx2, dz) {
    if (this.quiet.matches) return;
    let grove = view.stage.trees, scale = tree.zone === "nursery48" ? 0.755 : grove.size[tree.idx] || 1, heavy = tree.state === "falling", x = tree.x + dx2 * 0.29 * scale, z = tree.z + dz * 0.29 * scale, y = campCutHeight * scale + campTerrainOffset187(view.game, tree.x, tree.z);
    this.flash(x, y + 0.04, z, (heavy ? 0.76 : 0.51) * Math.min(1.4, scale), 0.2 + Math.atan2(dx2, dz) * 0.18, heavy ? 0.31 : 0.23), heavy && this.flash(x + dx2 * 0.1, y + 0.18, z + dz * 0.1, 0.24, -0.22, 0.21, "#ffc35f"), this.strike = heavy ? 0.17 : 0.115, this.strikeFresh = !0, this.lastTree = tree, this.finish = heavy;
  }
  fall(view, tree, x, z, kind) {
    if (this.quiet.matches || tree.by !== 0) return;
    let y = campTerrainOffset187(view.game, x, z);
    this.add(this.rings, { x, y: y + 0.15, z, size: 2.1, life: 0.51, color: "#ffcd75" }), this.flash(x, y + 0.45, z, 0.78, 0.13, 0.34, "#fff0ac");
    let px2 = tree.x + tree.fallX * 0.77, pz = tree.z + tree.fallZ * 0.77, by = campTerrainOffset187(view.game, px2, pz);
    this.add(this.rings, { x: px2, y: by + 0.12, z: pz, size: 1.22, life: 0.41, color: "#ffe397" }), this.flash(px2, by + 0.44, pz, 0.43, -0.28, 0.27, "#ffcd74");
    let palette = kind === "birch" ? ["#eacd78", "#f8df99", "#a6c15c"] : kind === "oak" ? ["#8cad51", "#d9c476", "#c38453"] : ["#84aa44", "#c4df70", "#f4cd7d"], n = view.vfx.budget < 0.75 ? 10 : 20;
    for (let i = 0; i < n; i++) {
      let a = i * 2.3999632, r = i % 4 / 3, speed = 1.45 + 2.3 * r;
      this.add(this.leaves, {
        x: x + 0.25 * Math.cos(a),
        y: y + 0.22 + 0.28 * r,
        z: z + 0.25 * Math.sin(a),
        dx: Math.cos(a) * speed + tree.fallX * 0.55,
        dz: Math.sin(a) * speed + tree.fallZ * 0.55,
        dy: 1.45 + 0.93 * (i % 5) / 4,
        size: 0.215 + 0.14 * r,
        spin: (i % 2 ? 1 : -1) * (2 + i % 5),
        life: 0.76 + 0.26 * r,
        color: palette[i % palette.length]
      });
    }
  }
  pickup(view, at, start) {
    if (this.quiet.matches) return;
    let time = view.game.time;
    if (start) {
      if (time - this.pickT < 0.095) return;
      this.pickT = time;
    }
    this.flash(at.x, at.y + (start ? 0.04 : 0.1), at.z, start ? 0.29 : 0.39, start ? -0.2 : 0.21, 0.24, start ? "#f7c97c" : "#fdf1c6");
  }
  update(dt) {
    if (!this.root.visible) return;
    let quiet = this.quiet.matches, p = this.pose, cam = this.stage.camera;
    this.strike = Math.max(0, (this.strike || 0) - (this.strikeFresh ? Math.min(dt, 0.04) : dt)), this.strikeFresh = !1;
    let write = (mesh, i, row) => {
      p.updateMatrix(), campForestMat203(mesh, i, p.matrix), campFxColor204(mesh, i, this.tint.set(row.color));
    };
    for (let [pool, mesh, kind] of [[this.flashes, this.flashMesh, 0], [this.leaves, this.leafMesh, 1], [this.rings, this.ringMesh, 2]]) {
      let i = 0;
      for (let row of pool) {
        if (row.age >= row.life || (row.age = quiet ? row.life : Math.min(row.life, row.age + (row.fresh ? Math.min(dt, 0.055) : dt)), row.fresh = !1, row.age >= row.life)) continue;
        let t = row.age / row.life;
        if (kind === 0)
          p.position.set(row.x, row.y + 0.13 * t, row.z), p.quaternion.copy(cam.quaternion).multiply(this.turn.setFromAxisAngle(this.axis, row.spin + 0.32 * t)), p.scale.setScalar(row.size * (0.56 + 1.4 * Math.min(1, t / 0.25)) * Math.pow(1 - t, 0.92));
        else if (kind === 1)
          p.position.set(row.x + row.dx * (row.age - row.age * t * 0.41), row.y + row.dy * row.age - 1.42 * row.age * row.age, row.z + row.dz * (row.age - row.age * t * 0.41)), p.rotation.set(1.3 + row.age * row.spin, 0.48 + row.age, 0.44 + row.age * row.spin * 0.66), p.scale.setScalar(row.size * Math.min(1, (1 - t) * 3.8));
        else {
          p.position.set(row.x, row.y, row.z), p.quaternion.identity();
          let r = row.size * (0.25 + 0.81 * (1 - (1 - t) ** 2));
          p.scale.set(r, 1, r);
        }
        write(mesh, i++, row);
      }
      mesh.count = i, mesh.visible = i > 0, campForestFlush203(mesh.instanceMatrix), mesh.instanceColor && campForestFlush203(mesh.instanceColor);
    }
    this.root.visible = !!(this.flashMesh.count || this.leafMesh.count || this.ringMesh.count);
  }
};
function campChopRibbon232(weapon, at, scale, phase, yaw, basePitch, quiet) {
  let m = weapon.trail;
  if (quiet || phase < 0.69 && phase > 0.18) {
    m.visible = !1;
    return;
  }
  let geo = weapon.trailGeo, pos = geo.attributes.position, col = geo.attributes.color, progress = phase < 0.18 ? phase + 1 : phase, reach = 0.99 * scale, power = progress < 1 ? Math.min(0.86, (progress - 0.69) * 3.7) : 0.86 * (1 - (progress - 1) / 0.18), tail = Math.min(0.16, progress - 0.67);
  for (let i = 0; i < weapon.N; i++) {
    let f = 1 - i / (weapon.N - 1), p = (progress - tail * (1 - f)) % 1, ya2 = yaw + campSwingCurve(p, campAxeYaw), pitch = basePitch + campSwingCurve(p, campAxeLift), dx2 = Math.sin(ya2) * Math.cos(pitch), dy = Math.sin(pitch), dz = Math.cos(ya2) * Math.cos(pitch), width = (0.04 + 0.15 * f) * scale, a = reach - width, b = reach + 0.021;
    pos.setXYZ(i * 2, at.x + dx2 * a, at.y + dy * a - 0.065 * f, at.z + dz * a), pos.setXYZ(i * 2 + 1, at.x + dx2 * b, at.y + dy * b + 0.035 * f, at.z + dz * b), col.setXYZW(i * 2, 1, 0.69, 0.34, 0.16 * f * power), col.setXYZW(i * 2 + 1, 1, 0.91, 0.64, f * power);
  }
  pos.needsUpdate = !0, col.needsUpdate = !0, m.visible = power > 0.055;
}
var CampWoodShavings = class {
  constructor() {
    let tip = [0.68, 0.03, -0.07], a = [-0.57, -0.08, -0.24], b = [-0.44, -0.09, 0.23], c = [-0.51, 0.19, 0.04], p = [], col = [];
    for (let [points, v] of [[[tip, b, a], 0.77], [[tip, c, b], 1], [[tip, a, c], 0.39], [[a, b, c], 0.54]]) for (let pt2 of points)
      p.push(...pt2), col.push(v, v * 0.98, v * 0.92);
    let geo = new ke();
    geo.setAttribute("position", new re(new Float32Array(p), 3)), geo.setAttribute("color", new re(new Float32Array(col), 3)), geo.computeVertexNormals(), this.mesh = new ze(geo, new _s({ color: 16777215, vertexColors: !0, side: oi }), 52), this.mesh.name = "Axe splinters", this.mesh.count = 0, this.mesh.frustumCulled = !1, this.mesh.visible = !1, this.pool = Array.from({ length: 52 }, () => ({ life: 0 })), this.frame = new Xt(), this.shades = ["#eac188", "#a9754c", "#edcb9d", "#b78255", "#eee2c6", "#c2aa92", "#ceb17e", "#a97842"].map((v) => new lt(v)), this.quiet = matchMedia("(prefers-reduced-motion: reduce)");
  }
  strike(view, tree, dx2, dz) {
    if (Number.isFinite(tree.kerfYaw) || (tree.kerfYaw = Math.atan2(dx2, dz)), this.quiet.matches) return;
    let hero = view.game.world.hero;
    if (Math.hypot(hero.x - tree.x, hero.z - tree.z) > 13) return;
    let kind = Gt.treeKind(tree), source = view.stage.trees, model = campSpruceUse194(source, tree) ? source.spruceNear194 : source[kind] || source.mesh, profile = source.cuts.sources.get(model)?.section, size = tree.zone === "nursery48" ? 0.755 : source.size[tree.idx], angle = tree.zone === "nursery48" ? tree.nurseryYaw48 : source.rot[tree.idx], lx2 = dx2 * Math.cos(angle) - dz * Math.sin(angle), lz = dz * Math.cos(angle) + dx2 * Math.sin(angle), surface = profile ? Math.max(...profile.ring.map(([x3, z3]) => x3 * lx2 + z3 * lz)) : 0.19, x = tree.x + dx2 * surface * size, z = tree.z + dz * surface * size, y = campCutHeight * size + campTerrainOffset187(view.game, tree.x, tree.z), count = Math.max(3, Math.round(7 * view.vfx.budget)), tangent = Math.random() > 0.5 ? 1 : -1, spawned = 0;
    for (let bit of this.pool) {
      if (bit.life > 0) continue;
      let d = Math.random(), length = (0.11 + 0.13 * d) * size, side = (Math.random() - 0.5) * 1.9 + tangent * 0.48, push = 0.6 + Math.random() * 1.13;
      if (Object.assign(bit, {
        x: x + (Math.random() - 0.5) * 0.055,
        y: y + (Math.random() - 0.5) * 0.05,
        z: z + (Math.random() - 0.5) * 0.055,
        vx: dx2 * push + dz * side,
        vy: 1.15 + Math.random() * 1.6,
        vz: dz * push - dx2 * side,
        roll: Math.random() * 3,
        pitch: Math.random() * 3,
        spin: (5 + Math.random() * 9) * tangent,
        yaw: Math.atan2(-dz, dx2),
        length,
        w: 0.62 + Math.random() * 0.38,
        life: 1.05 + Math.random() * 0.76,
        shade: kind === "birch" ? 4 + spawned % 2 : kind === "oak" ? 6 + spawned % 2 : spawned % 4,
        settled: !1
      }), ++spawned === count) break;
    }
    view.vfx.spawn(Math.max(2, Math.ceil(count * 0.45)), x, y, z, { col: ["#d6b789", "#e6cca2"], speed: 1.15, up: 0.65, life: 0.35, size: 0.59, heading: Math.atan2(dz, dx2), arc: 1.8, shape: 3, g: 1.55 });
  }
  update(dt) {
    let f = this.frame, n = 0;
    for (let bit of this.pool) {
      if (bit.life <= 0) continue;
      if (this.quiet.matches) {
        bit.life = 0;
        continue;
      }
      if (bit.life -= dt, bit.life <= 0) continue;
      if (!bit.settled) {
        bit.vy -= 9.55 * dt, bit.x += bit.vx * dt, bit.z += bit.vz * dt, bit.y += bit.vy * dt, bit.roll += bit.spin * dt, bit.pitch += bit.spin * 0.53 * dt;
        let base = 0.035 + CAMP_TERRAIN_187.offsetAt(bit.x, bit.z) + CAMP_START_FLOOR_238.offsetAt(bit.x, bit.z) + campWoodlandY202(bit.x, bit.z);
        bit.y < base && (bit.y = base, bit.vy < -0.8 ? (bit.vy *= -0.21, bit.vx *= 0.52, bit.vz *= 0.52, bit.spin *= 0.54) : (bit.settled = !0, bit.pitch = 0, bit.roll = 0.05));
      }
      let scale = bit.length * Math.min(1, bit.life / 0.27);
      f.position.set(bit.x, bit.y, bit.z), f.rotation.set(bit.roll, bit.yaw, bit.pitch, "YXZ"), f.scale.set(scale, scale * 0.68, scale * bit.w), f.updateMatrix(), campForestMat203(this.mesh, n, f.matrix), campFxColor204(this.mesh, n, this.shades[bit.shade]), n++;
    }
    this.mesh.count = n, this.mesh.visible = !!n, campForestFlush203(this.mesh.instanceMatrix), campForestFlush203(this.mesh.instanceColor);
  }
};
function campBootSurface198(g, x, z) {
  if (!g.world.inAreas(x, z)) return "grass";
  let flags = g.world.railWalkFlags179 || 0;
  if (flags && z > -43 && z < -8 && x > -92 && x < 10) {
    let lines = campRailFenceSamples171(flags);
    for (let t of lines)
      if (!(x < t.x0 - 1.02 || x > t.x1 + 1.02 || z < t.z0 - 1.02 || z > t.z1 + 1.02) && campFenceDistance171(x, z, [t]).m < 1.02)
        return "ballast";
  }
  return g.isBuilt("gate_spruce") && x > -45.9 && x < -17 && z > -11.8 && z < 14.8 ? "duff" : g.isBuilt("gate_oak") && x > 3.8 && x < 14.9 && z > -43.4 && z < -22 ? "leaves" : g.isBuilt("gate_oak") && CAMP_TERRAIN_187.inside(x, z) ? "duff" : "grass";
}
function campBootBuffer198(ctx, kind, side) {
  let n = kind === "leaves" ? 4880 : kind === "ballast" ? 4300 : 3660, buf = ctx.createBuffer(1, n, 22050), out = buf.getChannelData(0), rnd = campNoise((kind === "duff" ? 3197 : kind === "leaves" ? 7951 : 4913) + (side ? 129 : 0)), taps = kind === "duff" ? [0.026, 0.072] : kind === "leaves" ? [0.022, 0.046, 0.073, 0.101, 0.141] : [9e-3, 0.029, 0.049, 0.077, 0.108], body = 0, grain = 0, slow = 0;
  for (let i = 0; i < n; i++) {
    let t = i / 22050, src = rnd();
    body += 0.083 * (src - body), grain += 0.59 * (src - grain), slow += 0.26 * (grain - slow);
    let bed = body * (kind === "duff" ? 0.83 : 0.55) * Math.exp(-t * (kind === "duff" ? 21 : 29)), weight = (1 - Math.exp(-t * 235)) * Math.exp(-t * 65), rasp = 0;
    for (let j = 0; j < taps.length; j++) {
      let onset = taps[j] + (side ? (j % 3 - 1) * 4e-3 : 0), d = t - onset;
      d >= 0 && d < 0.06 && (rasp += (j % 2 ? 0.64 : 1) * Math.min(1, d * 530) * Math.exp(-d * (kind === "leaves" ? 79 : 126)));
    }
    let high = grain - slow, sound = bed + weight * (0.12 * Math.sin(t * 2 * Math.PI * (kind === "ballast" ? 195 : 117)) + 0.19 * body);
    sound += kind === "leaves" ? (0.57 * high + 0.13 * grain) * rasp : kind === "ballast" ? (0.37 * high + 0.3 * (grain - body)) * rasp : 0.25 * (grain - body) * rasp, out[i] = Math.max(-0.88, Math.min(0.88, sound)) * Math.min(1, t / 4e-3, (n - i) / 220);
  }
  return buf;
}
function campBootPlay198(view, h, speed) {
  let x = h.x, z = h.z, kind = campBootSurface198(view.game, x, z), side = view.stepAlt, rate = 0.95 + Math.random() * 0.1;
  if (kind === "grass") {
    pt.play(side ? "footstep_grass_1" : "footstep_grass_2", { rate });
    return;
  }
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running" || document.hidden) return;
  let key = "camp-foot198-" + kind + (side ? "-l" : "-r");
  pt.buf.has(key) || pt.buf.set(key, campBootBuffer198(pt.ctx, kind, side)), pt.play(key, { rate, vol: (kind === "ballast" ? 0.31 : kind === "leaves" ? 0.33 : 0.34) * Math.min(1, 0.82 + speed * 0.04), pan: side ? -0.1 : 0.1 });
}
function campBootContact60(view, dt) {
  let g = view.game, h = g.world.hero, speed = Math.hypot(h.vx, h.vz);
  view.bootMark198 ??= { x: h.x, z: h.z };
  let mark = view.bootMark198, step = Math.hypot(h.x - mark.x, h.z - mark.z);
  if (mark.x = h.x, mark.z = h.z, view.hold || g.passenger39?.aboard || HarborLogic.sailing(g) || g.campTrainCamera?.active || !(dt > 0) || speed <= 0.5 || step > 1.9) {
    view.stepD = 0;
    return;
  }
  if (view.stepD += step, view.stepD < Ze.stepEvery || (view.stepD %= Ze.stepEvery, view.stepAlt = !view.stepAlt, campBootPlay198(view, h, speed), speed < 2.5 || view.stage.trees.cuts.quiet.matches || Math.abs(h.x) > 15 || Math.abs(h.z) > 15)) return;
  let ux2 = h.vx / speed, uz = h.vz / speed, side = view.stepAlt ? 0.13 : -0.13, x = h.x - ux2 * 0.13 + uz * side, z = h.z - uz * 0.13 - ux2 * side;
  gt.paths.some(([ax2, az, bx2, bz]) => {
    let dx2 = bx2 - ax2, dz = bz - az, at = Math.max(0, Math.min(1, ((x - ax2) * dx2 + (z - az) * dz) / (dx2 * dx2 + dz * dz || 1)));
    return (x - ax2 - at * dx2) ** 2 + (z - az - at * dz) ** 2 < 0.46;
  }) ? view.vfx.dust(x, z) : view.vfx.spawn(2, x, 0.07, z, {
    col: ["#a6ae73", "#819458"],
    speed: 0.44,
    up: 0.48,
    life: 0.32,
    size: 0.6,
    heading: Math.atan2(-uz, -ux2),
    arc: 0.9,
    shape: 2,
    g: 3.2,
    drag: 2.4
  });
}
var uS = class {
  constructor(t, e, i) {
    this.woodShavings = new CampWoodShavings(), this.timber232 = t.timber232 = new CampTimber232(t), this.unload233 = t.unload233 = new CampUnload233(this), t.timberHand234 = new CampTimberHand234(t), this.stage = t, this.game = e, this.axe = new jq(e), this.axe.grove = t.trees, t.handAxe = this.axe, this.buildings = new mq(e);
    for (let [n, s] of t.camp.swaps) this.buildings.replaces.set(n, s);
    this.customers = new e1(e), this.hares = new s1(e), this.workers = new l1(e), this.workers.tillStage51 = t, this.mouflons = new d1(e), this.beasts = new f1(e), this.beasts.onGone = (n) => {
      this.vfx.poofBig(n.x, 0.6, n.z), this.vfx.fur(n.x, 0.6, n.z);
    }, this.mouflons.onShearDone = (n) => {
      this.vfx.poofBig(n.x, 0.6, n.z), pt.play("puff", { vol: 0.6 }), pt.play("mouflon_bleat", { rate: 1.05 + Math.random() * 0.1 }), this.ui.pop(n.x, 1.6, n.z, `<span class="ic">${Qt.wool}</span>${this.lastShearN ? "+" + this.lastShearN : ""}`, "");
    }, this.mouflons.onSnip = (n, s) => {
      let o = this.game.world.hero;
      Math.hypot(o.x - n, o.z - s) < 6 && pt.play("scissors_shear", { rate: 0.95 + Math.random() * 0.15 });
    }, this.mouflons.onBleat = (n, s) => {
      let o = this.game.world.hero, r = Math.hypot(o.x - n, o.z - s);
      r < 10 && pt.play("mouflon_bleat", { rate: 0.9 + Math.random() * 0.25, vol: 0.6 * (1 - r / 10) });
    }, this.ui = new M1(i, t.camera), this.ui.edge.innerHTML = it.arrow, t.scene.add(this.items.group, this.axe.group, this.buildings.group, this.customers.group, this.woodShavings.mesh, this.timber232.root, this.vfx.mesh, this.guide.group, this.hares.group, this.workers.group, this.mouflons.group, this.beasts.group);
  }
  items = new Qq();
  flights = new Gq();
  stack = new uA(0.3, 0.5);
  axe;
  buildings;
  customers;
  hares;
  workers;
  mouflons;
  beasts;
  onM2 = () => {
  };
  smokeT = 0;
  lastShearN = 0;
  hareFlee = /* @__PURE__ */ new Map();
  vfx = new i1();
  hold = !1;
  stepD = 0;
  stepAlt = !1;
  guide = new b1();
  hudT = 0;
  hudBottom = 72;
  arrowHidden = !1;
  ui;
  bagIncoming = 0;
  padIncoming = /* @__PURE__ */ new Map();
  custIncoming = /* @__PURE__ */ new Map();
  tableIncoming = 0;
  walletPending = 0;
  stackMax = nt.quality.stackVisible.high;
  p = di();
  q = new pe();
  fullBump = 0;
  idleT = 0;
  onOpenWorkbench = () => {
  };
  onCoinsLanded = () => {
  };
  onBuilt = () => {
  };
  onLevel = () => {
  };
  shake = 0;
  async load() {
    await Promise.all([this.axe.load(), this.customers.load(), this.hares.load(), this.workers.load()]);
  }
  setLevel(t) {
    this.stackMax = nt.quality.stackVisible[t], this.vfx.budget = nt.quality.particles[t];
  }
  padPos(t, e, i) {
    let n = this.game.pads.get(t).spot, s = Math.min(e, 39);
    return Zd(n.x, n.z, s, i, di(), this.q, 3, n.hw > 0.8 ? 0.5 : 0.4);
  }
  tableBase = new T();
  tablePos(t, e = di()) {
    let i = gt.cashier, n = i.rot ?? 0, s = Math.min(t, nt.cashier.tableVisual - 1), o = Math.floor(s / 10), r = s % 10, l = 0.2 + o % 3 * 0.24, c = -0.05 + Math.floor(o / 3) * 0.24 - 0.12;
    return e.set(i.x + l * Math.cos(n) + c * Math.sin(n), 1.1 + r * 0.04, i.z - l * Math.sin(n) + c * Math.cos(n)), e;
  }
  heroTop() {
    let t = this.game.world.hero;
    return di(t.x, 1, t.z);
  }
  treeSound(tree) {
    let loc = campSoundPosition(this, tree, 2.5, 17);
    this.stage.trees.cuts.quiet.matches || (this.shake = Math.max(this.shake, 0.08 * loc.gain)), loc.gain > 0.015 && pt.play(
      ["oak", "spruce"].includes(Gt.treeKind(tree)) ? "tree_fall_heavy" : "tree_fall",
      { rate: 0.95 + Math.random() * 0.1, vol: loc.gain, pan: loc.pan }
    );
  }
  onEvent(t) {
    campWorkSound(this, t);
    let e = this.game, i = e.world.hero;
    switch (t.type) {
      case "rifleShot":
        this.quarryFeedback?.hit(t.quarry, t.kind, t.down), campRifleRig(this.stage).queue(t);
        break;
      case "hit": {
        let n = t.tree, s = i.x - n.x, o = i.z - n.z, r = Math.hypot(s, o) || 1;
        n.impactDX = -s / r, n.impactDZ = -o / r, this.woodShavings.strike(this, n, s / r, o / r), campFernStrike223(i, n), this.timber232.hit(this, n, s / r, o / r), pt.play("axe_hit", { variants: 3, rate: 0.93 + Math.random() * 0.14 });
        break;
      }
      case "fell": {
        let c = t.tree, kind = Gt.treeKind(c), reach = ({ pine: 2.48, birch: 3, oak: 3.15, spruce: 2.92 }[kind] || 2.4) * (c.zone === "nursery48" ? 0.755 : this.stage.trees.size[c.idx]), contact = campFallProfiles188.get(c)?.reach ?? reach;
        this.stage.woodlandFX.burst("fell", c.x + c.fallX * contact, .65 + campTerrainOffset187(e, c.x, c.z), c.z + c.fallZ * contact);
        this.stage.trees.cuts.quiet.matches || this.vfx.fell(c.x + c.fallX * contact, c.z + c.fallZ * contact, c.fallX, c.fallZ, kind), this.timber232.fall(this, c, c.x + c.fallX * contact, c.z + c.fallZ * contact, kind), this.treeSound(c);
        break;
      }
      case "sprout":
        this.stage.trees.bump(t.tree), this.vfx.dust(t.tree.x, t.tree.z);
        break;
      case "toBag":
      case "padToBag": {
        this.bagIncoming++;
        let n = t.type === "toBag" ? di(t.x, t.y + campTerrainOffset187(e, t.x, t.z), t.z) : this.padPos(t.pad, t.fromSlot, t.item).clone(), s = t.slot, gesture = t.item.startsWith("log_") || t.item.startsWith("plank_") ? campTimberHandoff61(
          this,
          n,
          this.stack.slotPos(s),
          t.type === "padToBag" ? campDeckYaw61(t.fromSlot) : this.stack.yaw - 0.56,
          () => this.stack.yaw + s * 37 % 7 * 0.025 - 0.07,
          !1
        ) : { dur: 0.38, h: 1.1 }, timber232 = t.type === "toBag" && t.item.startsWith("log_") && !this.timber232.quiet.matches;
        timber232 && (n.y = 0.25 + campTerrainOffset187(e, t.x, t.z), this.timber232.pickup(this, n, !0), gesture.h = Math.max(0.64, gesture.h + 0.22), gesture.dur += 0.04, gesture.settle = !0, gesture.timberPop232 = !0, gesture.hand234 = "catch"), this.flights.add(t.item, n, () => this.stack.slotPos(s), { ...gesture, onLand: () => {
          this.bagIncoming = Math.max(0, this.bagIncoming - 1), this.stack.squash = 1, timber232 && this.timber232.pickup(this, this.stack.slotPos(s), !1), pt.play("pickup_log", { series: !0 });
        } });
        break;
      }
      case "toPad": {
        let sled = t.fromSled && this.stage.travoisView?.root, p = sled?.position, n = p ? di(p.x, 0.52, p.z) : this.stack.slotPos(t.fromSlot).clone(), s = (this.padIncoming.get(t.pad) ?? 0) + 1;
        this.padIncoming.set(t.pad, s);
        let o = t.slot, r = t.pad, l = t.item, gesture = l.startsWith("log_") || l.startsWith("plank_") ? campTimberHandoff61(
          this,
          n,
          this.padPos(r, o, l),
          sled ? sled.rotation.y : this.stack.yaw + (t.fromSlot ?? 0) * 37 % 7 * 0.025 - 0.07,
          () => campDeckYaw61(Math.min(o, 39)),
          !0
        ) : { dur: 0.35, h: 1.2 }, stack233 = r === "pad_wood" && l.startsWith("log_") && !t.fromSled && !this.timber232.quiet.matches;
        stack233 && (gesture.stack233 = !0, gesture.h = Math.max(0.39, gesture.h + 0.11), gesture.dur = 0.46, gesture.hand234 = "release", this.unload233.start()), this.flights.add(l, n, () => this.padPos(r, o, l), { ...gesture, delay: (t.sledIndex || 0) * 0.045, onLand: () => {
          this.padIncoming.set(r, Math.max(0, (this.padIncoming.get(r) ?? 1) - 1));
          let at = this.padPos(r, o, l);
          stack233 && !this.timber232.quiet.matches ? this.unload233.land(at.x, at.y, at.z, campDeckYaw61(Math.min(o, 39))) : this.vfx.dust(at.x, at.z), pt.play("unload_warehouse", { series: !0 });
        } });
        break;
      }
      case "toCustomer": {
        let n = t.cust, s = this.padPos(t.pad, t.fromSlot, t.item).clone();
        this.custIncoming.set(n.id, (this.custIncoming.get(n.id) ?? 0) + 1);
        let o = n.got.length - 1;
        this.flights.add(t.item, s, () => this.customers.handPos(n, o), { dur: 0.32, h: 0.8, onLand: () => this.custIncoming.set(n.id, Math.max(0, (this.custIncoming.get(n.id) ?? 1) - 1)) });
        break;
      }
      case "pay": {
        this.stage.woodlandFX.burst("sale", gt.cashier.x, 1.16, gt.cashier.z);
        let n = t.cust, s = Math.min(t.coins, 8), register = this.stage.camp.cashDesk51;
        register && (register.clock = 0), !n.outing51 && t.goods51 && (n.paidParcel51 = t.goods51);
        let o = t.coins;
        this.tableIncoming += t.coins;
        for (let r = 0; r < s; r++) {
          let l = r === s - 1 ? o : 1;
          o -= l;
          let c = e.table - this.tableIncoming + (t.coins - o);
          this.flights.add("coin", campPaymentHand51(this, n), () => this.tablePos(Math.max(0, c - 1)), { dur: 0.3, h: 0.31, delay: r * 0.044, onLand: () => this.tableIncoming = Math.max(0, this.tableIncoming - l) });
        }
        let loc = campSoundPosition(this, gt.cashier, 3, 15);
        loc.gain > 0.015 && (pt.play("till", { vol: loc.gain, pan: loc.pan }), t.tip && pt.play("customer_happy", { vol: loc.gain, pan: loc.pan }), pt.play("voice_mmm", { rate: 0.9 + Math.random() * 0.25, vol: loc.gain * (t.tip ? 1 : 0.8), pan: loc.pan })), loc.gain > 0.08 && this.ui.pop(gt.cashier.x, 2, gt.cashier.z, `<span class="ic">${it.coin}</span>+${t.coins}`, t.tip ? "tip" : "");
        break;
      }
      case "sortDeposit52":
      case "sortWithdraw52":
        campSortFlight52(this, t);
        break;
      case "cashTransfer45": {
        let hero = e.world.hero;
        Math.hypot(hero.x - gt.cashier.x, hero.z - gt.cashier.z) < 16 && (pt.play("till", { vol: 0.55 }), this.ui.pop(gt.cashier.x, 2.4, gt.cashier.z, estateWords("Перевод +", "Transfer +") + t.coins, "tip")), this.onCoinsLanded();
        break;
      }
      case "collect": {
        let n = this.tablePos(Math.max(0, e.table + t.n - 1)).clone();
        this.walletPending += t.n;
        let s = t.n;
        this.flights.add("coin", n, () => this.heroTop(), { dur: 0.32, h: 1, onLand: () => {
          this.walletPending = Math.max(0, this.walletPending - s), pt.play("coin", { series: !0 }), this.onCoinsLanded();
        } });
        break;
      }
      case "localOrderPaid": {
        let till = new T(ei.playerRing[0], 1.1, ei.playerRing[1]);
        for (let line of t.slots.slice(0, 5)) this.flights.add(line.item, this.stack.slotPos(line.slot).clone(), () => till, { dur: 0.32, h: 0.7 });
        this.flights.add("coin", till, () => this.heroTop(), { dur: 0.4, h: 1.1 }), this.ui.pop(till.x, 1.6, till.z, estateWords("Заказ сдан", "Delivered") + " +" + t.coins + ' <span class="ic">' + it.coin + "</span>", "tip"), pt.play("quest_complete");
        break;
      }
      case "sitePayment": {
        let dst = new T(t.at.x, 1, t.at.z), unit = t.unit, local = unit?.slot != null && !unit.pad, start = unit?.pad ? this.padPos(unit.pad, unit.slot, unit.item).clone() : local ? this.stack.slotPos(unit.slot).clone() : this.heroTop();
        t.key === "coins" || unit?.item ? this.flights.add(unit?.item || "coin", start, () => dst, { dur: 0.35, h: 1 }) : this.vfx.sparks(t.at.x, 0.65, t.at.z), pt.play("hologram_tick", { series: !0 });
        break;
      }
      case "penBuilt": {
        this.vfx.confetti(t.at.x, t.at.z, 1.3), this.stage.hero.cheer(), pt.play("hologram_complete");
        break;
      }
      case "toHolo": {
        let n = this.buildings.holoPos(t.build);
        if (pt.play("hologram_tick", { series: !0 }), t.item) this.flights.add(t.item, t.fromPad ? this.padPos(t.fromPad, t.fromSlot, t.item).clone() : this.stack.slotPos(t.fromSlot ?? 0).clone(), () => n, { dur: 0.4, h: 1.4 });
        else {
          let s = Math.min(3, t.coins);
          for (let o = 0; o < s; o++) this.flights.add("coin", this.heroTop(), () => n, { dur: 0.35, h: 1.2, delay: o * 0.04 });
        }
        break;
      }
      case "paid": {
        let n = Oe[t.build];
        this.vfx.sparks(n.x, 1.2, n.z);
        break;
      }
      case "built": {
        let n = Oe[t.build];
        this.stage.woodlandFX.burst("build", n.x, 1.3, n.z);
        this.buildings.pop(t.build), campAssemblySites.has(t.build) ? (this.vfx.spawn(10, n.x, 0.2, n.z, { col: ["#ba9d73", "#e4cda2"], speed: 1.6, up: 0.4, life: 0.56, size: 1.3, spread: n.r * 0.45, g: 1, drag: 2.5, shape: 3, grow: 0.45 }), this.vfx.sparks(n.x, 0.93, n.z)) : this.vfx.confetti(n.x, n.z, n.r), this.stage.hero.cheer(), this.shake = Math.max(this.shake, 0.15), this.onBuilt(t.build), pt.play("hologram_complete");
        break;
      }
      case "saw": {
        let workshop = this.buildings.real.get("sawmill")?.userData.workshop;
        if (workshop && t.item && Math.hypot(i.x - Oe.sawmill.x, i.z - Oe.sawmill.z) < 18) {
          let start = workshop.rig.localToWorld(workshop.boardPoint.set(-1.12, 0.77, 0.05)).clone();
          this.padIncoming.set("saw_out", (this.padIncoming.get("saw_out") || 0) + 1), this.flights.add(t.item, start, () => this.padPos("saw_out", t.slot, t.item), { dur: 0.3, h: 0.14, onLand: () => {
            this.padIncoming.set("saw_out", Math.max(0, (this.padIncoming.get("saw_out") || 0) - 1));
          } });
        }
        break;
      }
      case "bagFull":
        this.fullBump = 1, pt.play("backpack_full");
        break;
      case "openWorkbench":
        this.onOpenWorkbench();
        break;
      case "upgrade":
        t.kind === "axe" && this.axe.swapAnim(), pt.play("upgrade_bought"), this.vfx.sparks(i.x, 1, i.z), this.stage.hero.cheer();
        break;
      case "level":
        this.onLevel(t.lvl);
        break;
      case "custSpawn":
        break;
      case "hareSpawn":
        this.hares.spawn(t.hare), this.vfx.dust(t.hare.x, t.hare.z), this.vfx.leaves(t.hare.x, t.hare.z);
        break;
      case "hareHit": {
        let n = t.hare;
        this.quarryFeedback?.hit(n, "hare", n.hp <= 0), this.vfx.fur(n.x, 0.4, n.z), Gt.weapon(e) === "club" ? pt.play("club_hit", { rate: 0.95 + Math.random() * 0.15 }) : pt.play("axe_hit", { variants: 3, rate: 1.15 + Math.random() * 0.1, vol: 0.7 });
        break;
      }
      case "hareCaught": {
        let n = t.hare;
        this.vfx.poofBig(n.x, 0.35, n.z), this.shake = Math.max(this.shake, 0.06), pt.play("puff");
        let s = t.fur ?? 0;
        this.ui.pop(n.x, 1.3, n.z, `<span class="ic">${it.meat}</span>+${t.n}${s ? ` <span class="ic">${Qt.fur}</span>+${s}` : ""}`, t.double ? "tip" : "");
        break;
      }
      case "workerSpawn":
        this.vfx.confetti(t.worker.x, t.worker.z, 0.8), pt.play("worker_hired"), setTimeout(() => this.workers.cheer(t.worker), 300);
        break;
      case "wTake": {
        campCrewTransfer(this, t);
        break;
      }
      case "wToBag": {
        campCrewTransfer(this, t, !0);
        break;
      }
      case "wToPad": {
        campCrewTransfer(this, t);
        break;
      }
      case "timberCash": {
        this.flights.add("coin", new T(t.at.x, 0.85, t.at.z), () => this.heroTop(), { dur: 0.4, h: 0.8 });
        break;
      }
      case "estateDrop": {
        campCrewTransfer(this, t);
        break;
      }
      case "pastureYield": {
        if (Math.hypot(t.x - this.game.world.hero.x, t.z - this.game.world.hero.z) > 21) break;
        t.kind === "sheep" ? this.mouflons.burst(t.x, t.z, 8) : this.vfx.poofBig(t.x, 0.48, t.z);
        break;
      }
      case "wHit": {
        let n = t.tree, s = t.worker, o = s.x - n.x, r = s.z - n.z, l = Math.hypot(o, r) || 1;
        n.impactDX = -o / l, n.impactDZ = -r / l, this.woodShavings.strike(this, n, o / l, r / l);
        let sound = campSoundPosition(this, n, 1, 10);
        sound.gain > 0.015 && pt.play("axe_hit", { variants: 3, group: "crewAxe", rate: 1 + Math.random() * 0.1, vol: 0.43 * sound.gain, pan: sound.pan });
        break;
      }
      case "wHop":
        this.vfx.poof(t.fx, 0.3, t.fz), this.vfx.poof(t.worker.x, 0.3, t.worker.z);
        break;
      default: {
        let n = Gt.m2Event(t);
        if (!n) break;
        if (this.m3Event(n), n.type === "sheared" && (this.lastShearN = Number(n.n ?? 0)), (n.type === "questDone" || n.type === "chestReady") && pt.play("quest_complete"), n.type === "clubHit" && pt.play("club_hit", { rate: 0.95 + Math.random() * 0.15 }), n.type === "areaOpen") {
          let s = this.stage.m2.wallCenter();
          this.vfx.poofBig(s.x, 0.6, s.z), this.vfx.leaves(s.x, s.z - 1), this.vfx.leaves(s.x, s.z + 1), pt.play("puff"), pt.play("hunting_horn", { vol: 0.6 });
        }
        if (n.type === "smoke" || n.type === "spin") {
          let s = [...e.pads.values()].find((o) => o.spot.sale && o.spot.build && Gt.buildModel(o.spot.build) === (n.type === "smoke" ? "lodge" : "spinning") && o.spot.accepts.length === 0);
          s && this.vfx.poof(s.spot.x, 0.6, s.spot.z);
        }
        if (n.type === "wTake") {
          let s = n.worker, o = Number(n.slot), r = String(n.pad), l = n.item;
          this.workers.incoming.set(s.id, (this.workers.incoming.get(s.id) ?? 0) + 1), this.flights.add(l, this.padPos(r, Number(n.fromSlot), l).clone(), () => this.workers.slotPos(s, o), { dur: 0.35, h: 0.9, onLand: () => this.workers.incoming.set(s.id, Math.max(0, (this.workers.incoming.get(s.id) ?? 1) - 1)) });
        }
        if (n.type === "questClaim") {
          let s = Math.min(8, Number(n.coins ?? 0));
          for (let o = 0; o < s; o++) this.flights.add("coin", di(i.x, 2.4, i.z), () => this.heroTop(), { dur: 0.4, h: 1.2, delay: o * 0.05 });
          this.vfx.confetti(i.x, i.z, 0.8), this.ui.pop(i.x, 2.2, i.z, `<span class="ic">${it.coin}</span>+${n.coins ?? 0}`, "tip");
        }
        this.onM2(n);
      }
    }
  }
  near(t, e, i = 9) {
    let n = this.game.world.hero;
    return Math.hypot(n.x - t, n.z - e) < i;
  }
  stunT = 0;
  m3Event(t) {
    let e = this.game, i = e.world.hero, n = t.beast;
    switch (t.type) {
      case "beastSpawn":
        n && this.vfx.poof(n.x, 0.4, n.z);
        break;
      case "beastWarn":
        if (!n) break;
        pt.play("warning_alert"), n.kind === "boar" ? pt.play("boar_grunt", { rate: 0.95 + Math.random() * 0.1 }) : pt.play("wolf_scare");
        break;
      case "beastHit":
        if (!n) break;
        this.quarryFeedback?.hit(t.beast, t.beast.kind, t.beast.hp <= 0), this.beasts.hit(n.id), this.vfx.fur(n.x, 0.7, n.z), pt.play("club_hit", { rate: 0.95 + Math.random() * 0.15 }), n.kind === "deer" && pt.play("deer_snort");
        break;
      case "wHitBeast":
        if (!n) break;
        this.beasts.hit(n.id), this.near(n.x, n.z) && pt.play("club_hit", { vol: 0.5, rate: 1.1 });
        break;
      case "beastDown":
        if (!n) break;
        pt.play("puff"), t.tusk && this.ui.pop(n.x, 1.8, n.z, `<span class="ic">${Mt.tusk}</span>+1`, "tip");
        break;
      case "wolfFlee": {
        if (!n) break;
        pt.play("wolf_whimper");
        let s = Math.min(8, Number(t.coins ?? 0));
        for (let o = 0; o < s; o++) this.flights.add("coin", di(n.x, 1.2, n.z), () => this.heroTop(), { dur: 0.45, h: 1.3, delay: o * 0.05, onLand: () => pt.play("coin", { series: !0 }) });
        this.ui.pop(n.x, 1.8, n.z, `<span class="ic">${it.coin}</span>+${t.coins ?? 0}`, "tip");
        break;
      }
      case "heroHit":
        pt.play("voice_oof"), pt.play("boar_charge", { vol: 0.5 }), this.shake = Math.max(this.shake, 0.25), this.stunT = 0.8, this.vfx.poof(i.x, 0.6, i.z), this.ui.pop(i.x, 2.2, i.z, `<span class="ic">${Mt.heart}</span>−1`, "warn");
        break;
      case "uf":
        pt.play("voice_oof", { rate: 0.85 }), this.shake = Math.max(this.shake, 0.3), this.vfx.poofBig(i.x, 0.5, i.z), this.ui.pop(i.x, 2.4, i.z, St("m3.uf"), "warn big");
        break;
      case "ufEnd":
        this.vfx.confetti(i.x, i.z, 0.6);
        break;
      case "heart":
        pt.play("heart_heal"), this.ui.pop(i.x, 2.2, i.z, `<span class="ic">${Mt.heart}</span>+1`, "tip");
        break;
      case "travoisPickup": {
        let d = t.drop, root = this.stage.travoisView?.root;
        root && this.flights.add(d.item, di(d.x, 0.18, d.z), () => di(root.position.x, 0.46, root.position.z), { dur: 0.31, h: 0.56, onLand: () => pt.play("pickup_log", { series: !0, vol: 0.38 }) });
        let label = estateWords("Волокуша ", "Travois ") + t.count + "/8", x = root?.position.x ?? d.x, z = root?.position.z ?? d.z;
        this.sledTag37?.el.isConnected ? (this.sledTag37.el.textContent = label, this.sledTag37.x = x, this.sledTag37.z = z, this.sledTag37.t = 0) : (this.ui.pop(x, 0.98, z, label, "tv37-load"), this.sledTag37 = this.ui.pops.at(-1));
        break;
      }
      case "dropPick": {
        let s = t.drop, o = Number(t.slot);
        this.bagIncoming++, this.flights.add(s.item, di(s.x, 0.2, s.z), () => this.stack.slotPos(o), { dur: 0.35, h: 1, onLand: () => {
          this.bagIncoming = Math.max(0, this.bagIncoming - 1), pt.play("pickup_log", { series: !0 });
        } });
        break;
      }
      case "dropGone": {
        let s = t.drop;
        this.vfx.poof(s.x, 0.2, s.z);
        break;
      }
      case "berry": {
        let s = t.bush, o = Number(t.slot);
        this.stage.m3.bumpBush(s.id), this.vfx.leaves(s.x, s.z), this.bagIncoming++, this.flights.add("berry", di(s.x, 0.8, s.z), () => this.stack.slotPos(o), { dur: 0.32, h: 0.9, onLand: () => {
          this.bagIncoming = Math.max(0, this.bagIncoming - 1), pt.play("berry_pick", { series: !0 });
        } });
        break;
      }
      case "rockHit": {
        let s = t.rock;
        this.stage.m3.bumpRock(s.id), campOreImpact200(this.vfx, s, e.world.hero, !1, campTerrainOffset187(e, s.x, s.z)), pt.play("pickaxe", { variants: 2, rate: 0.95 + Math.random() * 0.1 });
        break;
      }
      case "rockBroken": {
        let s = t.rock;
        this.stage.m3.bumpRock(s.id), campOreImpact200(this.vfx, s, e.world.hero, !0, campTerrainOffset187(e, s.x, s.z)), pt.play("ore_break"), this.shake = Math.max(this.shake, 0.08);
        break;
      }
      case "rockBack": {
        let s = t.rock;
        this.stage.m3.bumpRock(s.id), this.near(s.x, s.z, 12) && this.vfx.dust(s.x, s.z);
        break;
      }
      case "craft": {
        let s = String(t.id), o = String(t.item), r = [...e.pads.values()].find((c) => c.spot.sale && c.spot.build === s && c.spot.accepts.length === 0);
        r && this.vfx.poof(r.spot.x, 0.6, r.spot.z);
        let l = Oe[s];
        if (l && this.near(l.x, l.z, 10)) {
          let c = { jam: "jar_clink", leather: "leather_work", coal: "puff", ingot: "smelter_pour" };
          c[o] && pt.play(c[o], { vol: 0.8 }), o === "leather" && pt.play("tannery_splash", { vol: 0.6 }), o === "ingot" && pt.play("anvil_hit", { vol: 0.5 });
        }
        break;
      }
      case "trapCatch": {
        let s = e.pads.get(String(t.pad));
        s && this.vfx.poof(s.spot.x, 0.6, s.spot.z);
        break;
      }
      case "goldenSpawn": {
        let s = t.tree;
        pt.play("gold_tree_chime"), this.vfx.confetti(s.x, s.z, 1.6);
        break;
      }
      case "goldenGone": {
        let s = t.tree;
        this.vfx.poofBig(s.x, 2.5, s.z);
        break;
      }
      case "goldenFell": {
        let s = t.tree;
        pt.play("coin_rain");
        let o = Math.min(14, Number(t.coins ?? 0));
        for (let r = 0; r < o; r++) this.flights.add("coin", di(s.x + (Math.random() - 0.5) * 2, 3 + Math.random() * 2, s.z + (Math.random() - 0.5) * 2), () => this.heroTop(), { dur: 0.5, h: 1.4, delay: r * 0.05, onLand: () => pt.play("coin", { series: !0 }) });
        this.vfx.confetti(s.x, s.z, 1.4), this.ui.pop(s.x, 3, s.z, `<span class="ic">${it.coin}</span>+${t.coins ?? 0}`, "tip big");
        break;
      }
      case "merchantArrive":
        pt.play("merchant_bell"), pt.play("merchant_cart");
        break;
      case "toMerchant": {
        let s = this.stage.m3.merchantSpot(), o = this.stack.slotPos(Number(t.fromSlot)).clone();
        this.flights.add(t.item, o, () => di(s.cartX, 1.1, s.cartZ), { dur: 0.4, h: 1.3, onLand: () => pt.play("unload_warehouse", { series: !0 }) });
        break;
      }
      case "merchantDone": {
        let s = this.stage.m3.merchantSpot();
        pt.play("merchant_bell"), pt.play("quest_complete");
        let o = Math.min(10, Number(t.coins ?? 0));
        for (let r = 0; r < o; r++) this.flights.add("coin", di(s.x, 1.6, s.z), () => this.heroTop(), { dur: 0.45, h: 1.2, delay: r * 0.05 });
        this.vfx.confetti(s.x, s.z, 1.2), this.ui.pop(s.x, 2.6, s.z, `<span class="ic">${it.coin}</span>+${t.coins ?? 0} <span class="ic">${Mt.gem}</span>+${t.gems ?? 0}`, "tip big");
        break;
      }
    }
  }
  m3Update(t, e, i) {
    let n = this.game, s = n.world.hero;
    this.beasts.update(t, e, i);
    for (let l of Ce.drops(n)) l.life < 5 && Math.sin(e * 14) < -0.2 || (this.p.set(l.x, 0.12 + campTerrainOffset187(n, l.x, l.z) + Math.abs(Math.sin(e * 3 + l.id)) * 0.08, l.z), this.q.setFromAxisAngle(Xt.DEFAULT_UP, l.id * 1.7 + e * 0.8), this.items.add(l.item, this.p, this.q, 1));
    let o = 0, r = 0;
    for (let [l] of n.builds) {
      let c = Gt.buildModel(l);
      if (c !== "charcoal" && c !== "jam" || !this.buildings.working(l)) continue;
      let h = Oe[l];
      if (!h) continue;
      let d = Math.max(0, Math.min(1, (10 - Math.hypot(s.x - h.x, s.z - h.z)) / 7));
      c === "charcoal" ? o = Math.max(o, d) : r = Math.max(r, d);
    }
    pt.loop("coal", o), pt.loop("pot", r), this.stunT = Math.max(0, this.stunT - t);
  }
  m3Ui(t) {
    let e = this.game, i = e.world.hero, n = this.ui;
    for (let o of Ce.beasts(e)) {
      if (!o.alive) continue;
      let r = this.beasts.top(o.kind);
      if (o.state === "warn" && n.put("bw" + o.id, o.x, r + 0.2, o.z, "bub alarm", "warn", () => '<b class="alarm">!</b>'), o.hp < o.maxHp && !this.quarryFeedback?.markedBeast(o) && Math.hypot(i.x - o.x, i.z - o.z) < 9) {
        let l = Math.max(0, o.hp / o.maxHp), c = l > 0.6 ? "#6cd04a" : l > 0.3 ? "#ffc93c" : "#ff5d5d";
        n.put("bh" + o.id, o.x, r, o.z, "hp", l.toFixed(2), () => `<i style="width:${(l * 100).toFixed(0)}%;background:${c}"></i>`);
      }
    }
    for (let o of Ce.rocks(e)) {
      if (!o.full || o.hp >= o.maxHp) continue;
      let r = Math.max(0, o.hp / o.maxHp);
      n.put("rh" + o.id, o.x, 1.9, o.z, "hp", r.toFixed(2), () => `<i style="width:${(r * 100).toFixed(0)}%;background:#9aa4ae"></i>`);
    }
    this.stunT > 0 && n.put("stun", i.x, 2, i.z, "bub stars", "stars", () => `<span class="ic spin">${Mt.stars}</span>`);
    let s = Ce.merchant(e);
    if (s && s.item) {
      let o = this.stage.m3.merchantSpot(), r = Math.max(0, Math.ceil(s.left)), l = Math.floor(r / 60), c = String(r % 60).padStart(2, "0"), h = `${s.item}${s.got}/${s.need}/${r}`;
      n.put("merchant", o.x, 2.7, o.z, "kit wishk merchant", h, () => `<div class="ll-wish"><i class="ll-wish-bg">${it.wish}</i><div class="ll-wish-item"><i class="ll-ico">${tl[s.item]}</i></div><b class="wn num">${s.got}/${s.need}</b></div><b class="mt num">${l}:${c}</b>`);
    }
  }
  guideOn() {
    let t = this.game;
    if (t.estateLessonWait229 && !t.estateWaypoint && !t.estateFollow) return !1;
    if ((t.estateWaypoint || t.estateLessonTarget && !t.estateFollow) && !this.hold && !this.riverFollowing) return !0;
    let riverHero = t.world.hero;
    return this.riverFollowing || riverHero.x < -16 && riverHero.z < -15.1 && t.isBuilt("sawmill4") && t.isBuilt("smelter2") || this.hold ? !1 : !t.isBuilt("hut") || this.idleT > 30;
  }
  update(t, e, i) {
    let n = this.game, s = n.world.hero;
    for (let m of n.drainEvents()) (m.type === "pay" || m.type === "built" || m.type === "upgrade") && (this.idleT = 0), this.onEvent(m);
    this.idleT += t, campBootContact60(this, t);
    let r = Oe.sawmill, workshopSound = n.sawWorking() ? campSoundPosition(this, r, Ze.sawNear, Ze.sawFar) : null;
    campRiverSound(this), pt.loop("saw", workshopSound?.gain || 0);
    let sawLoop = pt.loops.get("saw"), pan = workshopSound ? Math.round(workshopSound.pan * 30) / 30 : 0;
    sawLoop?.pan && sawLoop.lastPan !== pan && (sawLoop.lastPan = pan, sawLoop.pan.pan.setTargetAtTime(pan, pt.ctx.currentTime, 0.16)), this.items.begin(), this.stack.update(t, s.x, s.z, s.rot, s.vx, s.vz), this.stack.base.y += campTerrainOffset187(n, s.x, s.z), campUpdateMill(this.buildings, t, this), campSortRender52(this, n), campMillRackRender55(this, n);
    let c = Math.max(0, n.bag.length - this.bagIncoming);
    this.stack.render(this.items, n.bag, c, Math.min(this.stackMax, nt.bag.columnMax * 2));
    for (let [m, f] of n.pads) {
      if (!f.built) continue;
      let x = Math.min(40, Math.max(0, f.stock.length - (this.padIncoming.get(m) ?? 0))), cutSlot = m === "saw_in" ? this.buildings.real.get("sawmill")?.userData.workshop?.index : -1;
      for (let M = 0; M < x; M++)
        M !== cutSlot && (Zd(f.spot.x, f.spot.z, M, f.stock[M], this.p, this.q, 3, f.spot.hw > 0.8 ? 0.5 : 0.4), this.items.add(f.stock[M], this.p, this.q, 1));
    }
    let h = Math.min(nt.cashier.tableVisual, Math.max(0, n.table - this.tableIncoming));
    for (let m = 0; m < h; m++) this.tablePos(m, this.p), this.q.setFromAxisAngle(Xt.DEFAULT_UP, m * 0.7), this.items.addCoin(this.p, this.q, 1);
    campCounterMotion51(this, t), this.customers.update(t, this.items, this.custIncoming, i), this.workers.update(t, this.items, i), this.hares.update(t), this.mouflons.update(t, i), estateHerdEffects(this, t), this.m3Update(t, e, i);
    let d = 0;
    for (let [m] of n.builds) {
      if (Gt.buildModel(m) !== "spinning" || !this.buildings.working(m)) continue;
      let x = Oe[m];
      x && (d = Math.max(d, Math.max(0, Math.min(1, (9 - Math.hypot(s.x - x.x, s.z - x.z)) / 6))));
    }
    if (pt.loop("spin", d), this.smokeT -= t, this.smokeT <= 0) {
      this.smokeT = 0.35;
      for (let m of this.buildings.smokes) {
        if (!this.buildings.working(m.id)) continue;
        let f = m.o.getWorldPosition(this.p);
        i(f.x, f.z) && this.vfx.smoke(f.x, f.y, f.z);
      }
    }
    for (let m of n.hares.list) {
      let f = m.alive && m.state === "flee";
      f && !this.hareFlee.get(m.id) && Math.hypot(s.x - m.x, s.z - m.z) < 7 && pt.play("rabbit_flee", { rate: 0.95 + Math.random() * 0.15 }), this.hareFlee.set(m.id, f);
    }
    this.flights.update(t, this.items), this.stage.timberPath234 = this.flights.handSample234, this.unload233.tick(t), this.items.end(), this.axe.update(t);
    let u = campLocalGuide44(n, n.guide(), this.stage);
    this.buildings.update(t, e, u?.kind === "holo" ? u.id : null), this.woodShavings.update(t), this.vfx.update(t), this.timber232.update(t);
    let cutting = u?.kind === "tree" && n.axe.active && n.axe.target && Math.hypot(n.axe.target.x - u.x, n.axe.target.z - u.z) < 0.1, A = this.guideOn() && !cutting, p = 2.6;
    if (u?.kind === "tree" ? p = 4.6 : u?.kind === "holo" ? p = 3.4 : u?.kind === "table" || u?.kind === "cashier" ? p = 1.4 : u?.kind === "hare" ? p = 1.5 : p = 1.9, this.hudT -= t, this.hudT <= 0) {
      this.hudT = 0.5;
      let m = document.querySelector(".hud-top");
      this.hudBottom = m ? m.getBoundingClientRect().bottom : 72;
    }
    this.arrowHidden = !!u && A && Math.hypot(u.x - s.x, u.z - s.z) > 3 && this.ui.screenY(u.x, p + 1.1, u.z) < this.hudBottom + 6;
    let g = u?.kind === "tree" ? 1 : u?.kind === "hare" ? 0.6 : u?.kind === "holo" ? 1.5 : 1.1;
    this.guide.update(t, e, s.x, s.z, u ? { x: u.x, z: u.z, y: p, r: g, floor: campTerrainOffset187(n, u.x, u.z) } : null, A, !this.arrowHidden), this.stage.camExtra = n.bag.length >= 9 ? 1.1 : 1, this.shake = Math.max(0, this.shake - t), this.stage.shake = this.shake, this.worldUi(t, e, u && A ? u : null);
  }
  worldUi(t, e, i) {
    let n = this.game, s = n.world.hero, o = this.ui;
    o.begin(), estateSiteLabels(n, o), estateWorkMeter(n, o);
    let r = n.bagFull(), atWorks = s.x < -78 && Math.abs(s.x + 87) < 11 && Math.abs(s.z + 31) < 5;
    if (this.worksLastBag !== n.bag.length && (this.worksPackHint = 2.4), this.worksLastBag = n.bag.length, this.worksPackHint = Math.max(0, (this.worksPackHint || 0) - t), this.fullBump = Math.max(0, this.fullBump - t * 2), !n.campTrainCamera?.active && (n.bag.length > 0 || r) && (!atWorks || r || this.worksPackHint > 0 || s.speed > 0.25)) {
      let atTill = n.isBuilt("cashier_hire") && Math.hypot(s.x - gt.cashier.x, s.z - gt.cashier.z) < 3.7, atHearth = n.isBuilt("workbench") && campKitchenNear(n), d = atWorks || atTill || atHearth ? 0.25 : 1.62 + Math.min(1, n.bag.length * 0.06);
      o.put("bag", s.x, d, s.z + (atTill || atHearth ? 0.63 : 0), "kit bagk", `${n.bag.length}/${n.cap}/${r}`, () => `<span class="ll-pack${r ? " is-full" : ""}"><i class="ll-ico">${r ? it.full : it.bag}</i>${n.bag.length}/${n.cap}</span>`)?.style.setProperty("--b", String(1 + Math.sin(this.fullBump * Math.PI * 3) * 0.25 * this.fullBump));
    }
    let l = n.axe.target;
    if (l && l.hp < l.maxHp) {
      let d = Math.max(0, l.hp / l.maxHp), u = d > 0.6 ? "#6cd04a" : d > 0.3 ? "#ffc93c" : "#ff5d5d";
      o.put("hp", l.x, 3.9 + campTerrainOffset187(n, l.x, l.z), l.z, "hp", `${d.toFixed(2)}`, () => `<i style="width:${(d * 100).toFixed(0)}%;background:${u}"></i>`);
    }
    let c = n.axe.hare;
    if (c && c.hp < c.maxHp) {
      let d = Math.max(0, c.hp / c.maxHp), u = d > 0.6 ? "#6cd04a" : d > 0.3 ? "#ffc93c" : "#ff5d5d";
      o.put("hhp", c.x, 1.25, c.z, "hp", `${d.toFixed(2)}`, () => `<i style="width:${(d * 100).toFixed(0)}%;background:${u}"></i>`);
    }
    for (let d of Gt.mouflons(n)) {
      let u = Gt.mouflonOf(d);
      if (!u.alive || !(u.shear > 0) || !u.wool) continue;
      let A = Math.min(1, u.shear);
      o.put("mf" + u.id, u.x, this.mouflons.top(), u.z, "hp shear", A.toFixed(2), () => `<i style="width:${(A * 100).toFixed(0)}%"></i>`);
    }
    for (let d of n.workers.list) {
      let u = d.state === "tea", A = Gt.workerKind(d), p = u ? it.tea : A === "lumberjack" ? it.axe : Qt[A] ?? Mt[A] ?? it.axe, g = A === "lumberjack" && !u ? Ma.ofWorker(n, d) : null;
      o.put("w" + d.id, d.x, 1.75, d.z, "bub prof", (u ? "tea" : A) + (g ?? ""), () => `<span class="ic">${p}</span>${g && Zl[g] ? `<span class="ic fav">${Zl[g]}</span>` : ""}`);
    }
    for (let d of n.customers) {
      let u = "", A = "";
      if (d.state === "leave" && d.moodT > 0) u = d.mood, A = `<span class="ic">${d.mood === "sad" ? it.sad : it.heart}</span>`;
      else if (d.state === "walk" && d.after === "take" || d.state === "take") {
        let g = d.n - d.got.length;
        u = `${d.want}${g}${d.mood}`, A = `<div class="ll-wish"><i class="ll-wish-bg">${it.wish}</i><div class="ll-wish-item"><i class="ll-ico">${tl[d.want]}</i></div>${d.mood === "wait" ? `<span class="dots">${it.dots}</span>` : g > 1 ? `<b class="wn num">×${g}</b>` : ""}</div>`;
      } else d.state === "queue" && n.queue[0] === d && (u = "pay", A = `<span class="ic">${it.coin}</span>`);
      let p = d.state === "walk" || d.state === "take";
      u && o.put("c" + d.id, d.x, 1.75, d.z, p ? "kit wishk" : "bub" + (d.state === "leave" ? " mood" : ""), u, () => A);
    }
    this.m3Ui(e);
    for (let [d, u] of n.builds) {
      let A = Oe[d];
      if (u.state === "building") {
        let p = n.buildDef(d), g = u.timer / p.buildSec;
        o.put("bt" + d, A.x, 3.2, A.z, "timer", `${Math.round(g * 40)}`, () => `<i style="--k:${(g * 100).toFixed(0)}%"></i><span class="ic">${it.hammer}</span>`);
      } else if (u.state === "holo" && n.visibleHolos().includes(u)) {
        let p = n.remaining(d), g = [], m = n.coins >= p.coins;
        p.coins > 0 && g.push(`<span class="pp${m ? "" : " no"}"><span class="ic">${it.coin}</span><b class="num">${p.coins}</b></span>`);
        for (let [f, x] of Object.entries(p.items)) {
          if (x <= 0) continue;
          let M = n.bagCount(f) + CampStock.count(n, f);
          g.push(`<span class="pp${M >= x ? "" : " no"}"><span class="ic">${tl[f]}</span><b class="num">${x}</b></span>`);
        }
        o.put("bp" + d, A.x, 2.9, A.z, "price", g.join(""), () => g.join(""));
      }
    }
    for (let [d, u] of n.pads) u.built && u.full && o.put("pf" + d, u.spot.x, 1.6, u.spot.z, "bub warn", "full", () => `<span class="ic">${it.crossbox}</span>`);
    if (n.isBuilt("sawmill") && !n.pads.get("saw_in").stock.length) {
      let d = Oe.sawmill;
      o.put("sawneed", d.x, 3.2, d.z, "bub need", "need", () => `<span class="ic">${it.log}</span>`);
    }
    o.end(t);
    let h = { t: 0, b: 0, l: 0, r: 0 };
    i ? o.edgeArrow(i.x, i.z, !0, h, this.arrowHidden) : o.edgeArrow(0, 0, !1, h);
  }
}, CampWalkingMarks = class {
  constructor(stage) {
    let sole = new CampTimberBatch(), polygon = (outline, color) => {
      for (let i = 1; i < outline.length - 1; i++) {
        let a = outline[0], b = outline[i], c = outline[i + 1];
        sole.face([a[0], 0, a[1]], [c[0], 0, c[1]], [b[0], 0, b[1]], color);
      }
    };
    polygon([[-0.077, 5e-3], [0.066, -0.012], [0.083, 0.073], [0.053, 0.146], [-0.011, 0.163], [-0.08, 0.128], [-0.087, 0.065]], "#f7df9b"), polygon([[-0.072, -0.045], [0.051, -0.06], [0.051, -0.121], [0.014, -0.147], [-0.041, -0.144], [-0.076, -0.118]], "#e6bf75");
    let geo = new ke();
    geo.setAttribute("position", new ce(sole.ps, 3)), geo.setAttribute("color", new ce(sole.cs, 3)), this.mesh = new ze(geo, new we({ vertexColors: !0, side: oi, transparent: !0, opacity: 0.88, depthWrite: !1 }), 12), this.mesh.frustumCulled = !1, this.mesh.name = "Forester route footprints", this.mesh.count = 0, this.mesh.visible = !1, this.mesh.renderOrder = 3, stage.scene.add(this.mesh), this.matrix = new vt(), this.steps = [], this.ends = [], this.first = -1, this.cursor = 0;
  }
  lay(path, hero) {
    this.steps.length = 0, this.ends.length = 0, this.first = -1, this.cursor = 0;
    let x = hero.x, z = hero.z, distance = 0, next = 0.66;
    for (let [bx2, bz] of path) {
      let dx2 = bx2 - x, dz = bz - z, length = Math.hypot(dx2, dz), end = distance + length;
      if (length > 1e-3) {
        let ux2 = dx2 / length, uz = dz / length, angle = Math.atan2(ux2, uz);
        for (; next < end; next += 0.69) {
          let at = next - distance, side = this.steps.length % 2 ? -0.115 : 0.115;
          this.steps.push([x + ux2 * at + uz * side, z + uz * at - ux2 * side, angle, next]);
        }
      }
      this.ends.push(end), distance = end, x = bx2, z = bz;
    }
    this.steps.length && distance - this.steps.at(-1)[3] < 0.46 && this.steps.pop(), this.paint(path, hero);
  }
  paint(path, hero) {
    if (!path.length || !this.steps.length) {
      this.mesh.visible = !1;
      return;
    }
    let left = path[0], along = this.ends[this.ends.length - path.length] - Math.hypot(left[0] - hero.x, left[1] - hero.z);
    for (; this.cursor < this.steps.length && this.steps[this.cursor][3] < along + 0.37; ) this.cursor++;
    if (this.first === this.cursor) return;
    this.first = this.cursor;
    let count = Math.min(12, this.steps.length - this.cursor);
    this.mesh.count = count, this.mesh.visible = count > 0;
    for (let j = 0; j < count; j++) {
      let [x, z, yaw] = this.steps[this.cursor + j], c = Math.cos(yaw), s = Math.sin(yaw), side = (j + this.cursor) % 2 ? -1 : 1;
      this.matrix.set(c * side, 0, s, x, 0, side, 0, 0.108 + CAMP_TERRAIN_187.offsetAt(x, z), -s * side, 0, c, z, 0, 0, 0, 1), this.mesh.setMatrixAt(j, this.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = !0;
  }
};
function campFinchGeometry(warm) {
  let b = new CampTimberBatch(), groups = [], back = warm ? "#667177" : "#857568", breast = warm ? "#ce7658" : "#b29c83", dark = "#333c40", wing = "#4a555a", band = "#ded7b9", tri = (a, c, d, col, part = 0, shade = 1) => {
    b.face(a, c, d, col, shade), groups.push(part, part, part);
  }, wedge = (p, nose, tail, w, h, base, top) => {
    let [x, y, z] = p, L = [x - w, y, z], R = [x + w, y, z], U = [x, y + h, z], D = [x, y - h * 0.76, z], F = [x, y, z + nose], B3 = [x, y + 9e-3, z - tail];
    for (let [a, c, d, col, k] of [[F, L, U, top, 1], [F, U, R, top, 0.91], [F, R, D, base, 0.92], [F, D, L, base, 1], [B3, U, L, top, 0.9], [B3, R, U, top, 0.85], [B3, D, R, base, 0.84], [B3, L, D, base, 0.91]]) tri(a, c, d, col, 0, k);
  };
  wedge([0, 0.096, 0], 0.13, 0.18, 0.084, 0.086, breast, back), wedge([0, 0.165, 0.091], 0.097, 0.089, 0.068, 0.068, dark, dark), wedge([0, 0.155, 0.18], 0.054, 0.018, 0.033, 0.029, "#465052", "#606464");
  for (let sign of [-1, 1]) {
    let x = sign;
    tri([0, 0.094, -0.12], [x * 0.045, 0.09, -0.13], [x * 0.031, 0.093, -0.256], dark), tri([0, 0.094, -0.12], [x * 0.031, 0.093, -0.256], [0, 0.1, -0.227], wing);
    let a = [x * 0.054, 0.12, 0.051], k = [x * 0.157, 0.123, -0.01], p = [x * 0.283, 0.11, -0.124], q = [x * 0.089, 0.109, -0.112];
    tri(a, k, q, wing, sign), tri(k, p, q, dark, sign), tri([x * 0.105, 0.124, 0.017], [x * 0.13, 0.126, 8e-3], [x * 0.118, 0.128, -0.068], band, sign), tri([x * 0.105, 0.124, 0.017], [x * 0.118, 0.128, -0.068], [x * 0.097, 0.121, -0.062], band, sign);
    let e = [x * 0.055, 0.177, 0.138];
    tri(e, [x * 0.06, 0.177, 0.126], [x * 0.057, 0.184, 0.132], "#e7d8ad");
  }
  return { pts: b.ps, colors: b.cs, parts: groups };
}
var CampWoodlandBirds = class {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.icons = [campFinchGeometry(!0), campFinchGeometry(!1)], this.birds = [], this.sleep = 0, this.cool = 0;
    let geo = new ke(), n = this.icons.reduce((v, b) => v + b.pts.length, 0);
    this.pos = new ce(new Float32Array(n), 3), geo.setAttribute("position", this.pos), geo.setAttribute("color", new ce(this.icons.flatMap((b) => b.colors), 3)), this.mesh = new Ft(geo, new we({ vertexColors: !0, side: oi })), this.mesh.frustumCulled = !1, this.mesh.visible = !1, this.mesh.name = "Forest bullfinches", stage.scene.add(this.mesh);
  }
  treesNear(x, z, far) {
    return this.game.trees.filter((t) => t.kind === "pine" && t.state === "grown" && this.game.treeOpen(t) && Math.hypot(t.x - x, t.z - z) < far);
  }
  perch(tree, i) {
    let turn = this.stage.trees.rot[tree.idx], scale = this.stage.trees.size[tree.idx], angle = turn + (i === 0 ? 0.79 : 2.29);
    return { x: tree.x + Math.sin(angle) * 0.76 * scale, y: (i === 0 ? 2.18 : 2.12) * scale, z: tree.z + Math.cos(angle) * 0.76 * scale };
  }
  settle(tree) {
    this.birds = [0, 1].map((i) => ({ tree, point: this.perch(tree, i), yaw: i ? 0.97 : -0.75, flight: null }));
  }
  flush(tree) {
    if (this.quiet.matches || this.cool > 0 || !this.birds.length || this.birds[0].flight) return;
    let home = this.birds[0].tree;
    if (Math.hypot(tree.x - home.x, tree.z - home.z) > 6.7) return;
    let h = this.game.world.hero, destinations = this.treesNear(home.x, home.z, 15).filter((t) => t !== home && t !== tree && Math.hypot(t.x - home.x, t.z - home.z) > 4);
    if (!destinations.length) return;
    destinations.sort((a, b) => Math.hypot(b.x - h.x, b.z - h.z) - Math.hypot(a.x - h.x, a.z - h.z));
    let next = destinations.find((t) => Math.hypot(t.x - home.x, t.z - home.z) < 9.3) || destinations.at(-1);
    this.cool = 9, this.birds.forEach((bird, i) => {
      let from = bird.point, to2 = this.perch(next, i), dx2 = to2.x - from.x, dz = to2.z - from.z, len = Math.hypot(dx2, dz);
      bird.flight = { from, to: to2, next, time: -i * 0.115, duration: 1.26 + len * 0.105 + i * 0.16, dx: dx2, dz, len, bend: i ? 0.64 : -0.54 };
    });
    let loc = campSoundPosition(this, tree, 1.6, 12);
    if (loc.gain > 0.05 && pt.sound && pt.ctx?.state === "running") {
      if (!pt.buf.has("finch-lift")) {
        let buf = pt.ctx.createBuffer(1, 5040.000000000001, 18e3), arr = buf.getChannelData(0), noise = campNoise(92), phase = 0, lp2 = 0;
        for (let i = 0; i < arr.length; i++) {
          let t = i / 18e3;
          lp2 = lp2 * 0.68 + 0.32 * noise(), phase += Math.PI * 2 * (2060 - 420 * t / 0.28) / 18e3;
          let chirp = Math.max(0, Math.sin(Math.PI * Math.min(1, t / 0.15))) ** 2;
          arr[i] = 0.15 * chirp * Math.sin(phase) + 0.18 * lp2 * (0.45 + 0.55 * Math.cos(80 * t)) ** 2 * Math.sin(Math.PI * t / 0.28);
        }
        pt.buf.set("finch-lift", buf);
      }
      pt.play("finch-lift", { vol: loc.gain * 0.69, pan: loc.pan });
    }
  }
  draw(dt, time, blocked) {
    if (blocked) {
      this.mesh.visible = !1;
      return;
    }
    let hero = this.game.world.hero;
    if (this.cool = Math.max(0, this.cool - dt), this.sleep -= dt, this.sleep <= 0 && (this.sleep = 0.8, !this.birds.length || this.birds.every((b) => !b.flight && (b.tree.state !== "grown" || Math.hypot(hero.x - b.point.x, hero.z - b.point.z) > 16)))) {
      let trees = this.treesNear(hero.x, hero.z, 12).sort((a, b) => Math.hypot(a.x - hero.x, a.z - hero.z) - Math.hypot(b.x - hero.x, b.z - hero.z));
      trees.length ? this.settle(trees[0]) : this.birds = [];
    }
    if (!this.birds.length || Math.hypot(hero.x - this.birds[0].point.x, hero.z - this.birds[0].point.z) > 19) {
      this.birds = [], this.mesh.visible = !1;
      return;
    }
    this.mesh.visible = !0;
    let out = 0;
    this.birds.forEach((bird, i) => {
      let flap = -1.18, bank = 0, glide = 0, f = bird.flight;
      if (f) {
        f.time += dt;
        let u = Math.max(0, Math.min(1, f.time / f.duration));
        if (this.quiet.matches || u === 1)
          bird.point = f.to, bird.tree = f.next, bird.flight = null;
        else if (f.time >= 0) {
          let s = u * u * (3 - 2 * u), arc = Math.sin(u * Math.PI), dslide = Math.PI * Math.cos(u * Math.PI) * f.bend;
          bird.point = { x: f.from.x + f.dx * s + f.dz / f.len * f.bend * arc, y: f.from.y + (f.to.y - f.from.y) * s + 1.48 * arc ** 0.79, z: f.from.z + f.dz * s - f.dx / f.len * f.bend * arc }, bird.yaw = Math.atan2(f.dx * (0.2 + 6 * u * (1 - u)) + f.dz / f.len * dslide, f.dz * (0.2 + 6 * u * (1 - u)) - f.dx / f.len * dslide), glide = Math.min(1, (1 - u) * 8) * Math.min(1, u * 18), flap = -1.18 * (1 - glide) + (Math.sin(f.time * 39) * 0.86 + 0.1) * glide, bank = 0.2 * arc * f.bend;
        }
      }
      let form = this.icons[i], p = bird.point, turn = bird.yaw + (bird.flight || this.quiet.matches ? 0 : 0.055 * Math.sin(time * 1.7 + i * 2.5)), cs2 = Math.cos(turn), sn2 = Math.sin(turn), ca2 = Math.cos(flap), sa = Math.sin(flap), bc2 = Math.cos(bank), bs2 = Math.sin(bank);
      for (let k = 0; k < form.parts.length; k++) {
        let at = 3 * k, side = form.parts[k], x = form.pts[at], y = form.pts[at + 1], z = form.pts[at + 2];
        if (side) {
          let span = Math.abs(x) - 0.051;
          x = side * (0.051 + ca2 * span), y += sa * span, z -= 0.27 * (1 - glide) * span;
        }
        let xx2 = x * bc2 - y * bs2, yy = x * bs2 + y * bc2;
        campFxTriple204(this.pos, out / 3, p.x + cs2 * xx2 + sn2 * z, p.y + yy, p.z - sn2 * xx2 + cs2 * z), out += 3;
      }
    }), campForestFlush203(this.pos);
  }
};
function campPhotoLandscape(stage, camera) {
  if (camera.layers.enable(5), stage.photoHills) return;
  let meshData = new CampTimberBatch(), tau = Math.PI * 2, loc = (r, a, y) => [r * Math.cos(a), y, r * Math.sin(a)], tint = (color) => {
    let c = new lt(color);
    return [c.r, c.g, c.b];
  };
  function skyTriangle(a, b, c, low, mid, high2) {
    meshData.ps.push(...a, ...b, ...c), meshData.cs.push(...low, ...mid, ...high2);
  }
  let warm = tint("#e5dfc9"), blue = tint("#accbce"), high = tint("#91b6cc");
  for (let i = 0; i < 80; i++) {
    let a = tau * i / 80, b = tau * (i + 1) / 80;
    for (let [bottom, top, lo2, up2] of [[-3, 5.5, warm, blue], [5.5, 27, blue, high]]) {
      let p = loc(42, a, bottom), q = loc(42, b, bottom), r = loc(42, b, top), s = loc(42, a, top);
      skyTriangle(p, q, s, lo2, lo2, up2), skyTriangle(s, q, r, up2, lo2, up2);
    }
  }
  let ridge = (a, i) => (i === 0 ? 5.3 : i === 1 ? 3.5 : 1.85) + (i === 0 ? 2.55 : i === 1 ? 1.49 : 0.73) * Math.sin(a * (i + 2) + 1.13 * i + 0.42) + (i === 0 ? 1.23 : 0.56) * Math.cos(a * (8 + i * 3) + 2.02 * i) + (i === 0 ? 0.61 : 0.31) * Math.sin(a * (19 + i * 2) - 0.63);
  [[39.6, "#9eafb2", "#b1bcbc"], [34.8, "#809c99", "#95a99c"], [30.8, "#6e927f", "#819d85"]].forEach(([radius, shadow, sun], l) => {
    let lo2 = tint(shadow), up2 = tint(sun);
    for (let i = 0; i < 102; i++) {
      let a = tau * i / 102, b = tau * (i + 1) / 102, ya2 = ridge(a, l), yb2 = ridge(b, l), p = loc(radius, a, -1.8), q = loc(radius, b, -1.8), r = loc(radius, b, yb2), s = loc(radius, a, ya2), shoulder = loc(radius - 0.97, a + 0.025, Math.min(ya2, yb2) * 0.23 - 0.14);
      skyTriangle(p, q, shoulder, lo2, lo2, up2), skyTriangle(p, shoulder, s, lo2, up2, up2), skyTriangle(shoulder, q, r, lo2, lo2, up2), skyTriangle(shoulder, r, s, lo2, up2, up2);
    }
  });
  let random = campNoise(8900), next = () => (random() + 1) * 0.5;
  for (let i = 0; i < 410; i++) {
    let a = tau * (i + next() * 0.8) / 410, r = 30.76 - next() * 0.48, fx2 = Math.cos(a), fz = Math.sin(a), cx2 = fx2 * r, cz = fz * r, base = ridge(a, 2) - 0.42 - next() * 0.26, h = 0.48 + 0.83 * next(), w = 0.13 + 0.13 * next();
    for (let tier = 0; tier < 2; tier++) {
      let span = w * (1 - tier * 0.23), y = base + tier * h * 0.28, tip = [cx2, y + h * (0.72 - tier * 0.02), cz], left = [cx2 - fz * span, y, cz + fx2 * span], right = [cx2 + fz * span, y, cz - fx2 * span], spine = [cx2 - 0.1 * fx2, y - 0.08, cz - 0.1 * fz];
      meshData.face(left, spine, tip, "#6d8d7e"), meshData.face(spine, right, tip, "#89a18b");
    }
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(meshData.ps, 3)), geo.setAttribute("color", new ce(meshData.cs, 3)), geo.computeBoundingSphere();
  let horizon = new Ft(geo, new we({ vertexColors: !0, side: oi, fog: !1, toneMapped: !1 }));
  horizon.name = "Ridges beyond the wildlife preserve", horizon.position.set(-134, 0, -33.5), horizon.layers.set(5), stage.photoHills = horizon, stage.scene.add(horizon);
}
var campFieldRaw52 = /* @__PURE__ */ new Set(["meat", "hide", "fur", "antler", "wool", "berry", "ore", "log_pine", "log_birch", "log_oak", "log_spruce"]);
function campLootSites52(g, id2, worker = !1) {
  let sites = [];
  for (let p of g.pads.values()) {
    if (!p.built || p.spot.out || !p.spot.accepts.includes(id2) || worker && !(Es(id2) || NA[id2]?.includes(p.spot.id))) continue;
    let free = Math.max(0, p.cap - p.stock.length), ordinary = p.spot.id === "saw_in" ? Math.max(0, free - g.sawKeepFree()) : free, room = ordinary === free || g.sawWant().has(id2) ? free : ordinary;
    sites.push({ kind: "pad", spot: p.spot, pad: p, repeat: !0, room, ordinary });
  }
  if (worker) return sites;
  if (campWoodKinds38.includes(id2) && g.timberDepot38?.boards) {
    let rack = g.pads.get("saw_out"), landing = g.pads.get("pad_wood");
    landing?.built && estatePadCanStore(rack, id2) && sites.push({
      kind: "depot",
      spot: landing.spot,
      repeat: !0,
      room: Math.min(rack.cap - rack.stock.length, campRiverBagSpare(g, id2))
    });
  }
  if ((id2 === "meat" || id2 === "berry") && campYardReady38(g) && sites.push({ kind: "yard", spot: campYardSpot38, repeat: !0, room: Math.max(0, campYardCapacity38(g) - g.yard38.stock[id2]) }), id2 === "hide" && g.isBuilt("workbench")) {
    let rifle = g.rifleHunt, next = rifle?.level && campRifles[rifle.level], space = next ? next.hide - rifle.benchHides : 0;
    space > 0 && sites.push({ kind: "bench", spot: Cn, room: space });
    let s = g.rangerTasks;
    s?.active && s.claimed === 2 && s.method === "hide" && s.progress < 2 && sites.push({ kind: "ranger", spot: campRangerBoardSpot, room: 2 - s.progress });
  }
  for (let spec of g.visibleHolos()) {
    let remaining = g.remaining(spec.id);
    for (let [item, amount] of Object.entries(remaining.items)) amount > 0 && ji(item, id2) && sites.push({ kind: "build", spot: Oe[spec.id], pool: spec.id + "/" + item, room: amount });
  }
  return sites;
}
function campLootReceiver52(g, id2) {
  return is(id2) && campLootSites52(g, id2).some((p) => p.repeat || p.room > 0);
}
function campLootRescue52(g, id2) {
  return is(id2) ? g.bagCount(id2) > campLootSites52(g, id2).reduce((n, p) => n + p.room, 0) : !1;
}
function campCarryAllocation60(routes, capacities, held, next) {
  let used = /* @__PURE__ */ new Map(), loads = /* @__PURE__ */ new Map();
  function change(pool, item, amount) {
    let by = loads.get(pool);
    by || (by = /* @__PURE__ */ new Map(), loads.set(pool, by)), by.set(item, (by.get(item) || 0) + amount), used.set(pool, (used.get(pool) || 0) + amount);
  }
  function place(item, wanted, visited) {
    if (visited.has(item)) return 0;
    visited.add(item);
    for (let pool of routes.get(item) || []) {
      let free = capacities.get(pool) - (used.get(pool) || 0);
      if (free > 0) {
        let n = Math.min(free, wanted);
        return change(pool, item, n), n;
      }
      for (let [other, n] of loads.get(pool) || []) {
        if (!n || visited.has(other)) continue;
        let moved = place(other, Math.min(wanted, n), visited);
        if (moved)
          return change(pool, other, -moved), change(pool, item, moved), moved;
      }
    }
    return 0;
  }
  function assign(item, n) {
    let placed = 0, step;
    for (; placed < n && (step = place(item, n - placed, /* @__PURE__ */ new Set())); ) placed += step;
    return placed;
  }
  for (let [item, n] of held) assign(item, n);
  return assign(next, 1 / 0);
}
function campLootCarryRoom52(g, id2, worker = null) {
  if (!campFieldRaw52.has(id2)) return 1 / 0;
  let sites = campLootSites52(g, id2, !!worker);
  if (!sites.length) return 0;
  let held = /* @__PURE__ */ new Map(), groups = /* @__PURE__ */ new Map(), nextRole = worker ? "crew" : "hero", key = (role, item) => role + "/" + item, next = key(nextRole, id2);
  function name(role, item) {
    let k = key(role, item);
    return groups.has(k) || groups.set(k, { role, item }), k;
  }
  function count(role, item) {
    if (!campFieldRaw52.has(item)) return;
    let k = name(role, item);
    held.set(k, (held.get(k) || 0) + 1);
  }
  for (let item of g.bag) count("hero", item);
  for (let unit of g.pending) count("hero", unit.item);
  for (let item of g.travois?.cargo || []) count("hero", item);
  for (let w of g.workers.list) {
    let dest = w.estateJob?.dest, pad = dest?.startsWith("@store:") ? dest.slice(7) : dest, role = dest ? g.pads.has(pad) ? pad : dest === "@yard52" || dest === "@kitchen53" ? "yard" : dest === "@bench52" ? "bench" : null : "crew";
    if (role) for (let item of w.bag) count(role, item);
    for (let unit of w.pending) count("crew", unit.item);
  }
  let spare = campSortFree52(g), repeating = sites.some((p) => p.repeat);
  function waiting(item) {
    let n = 0;
    for (let unit of g.sort52?.stock || []) unit === item && n++;
    for (let w of g.workers.list) if (w.estateJob?.dest === "@sort52" && w.estateJob.source === "@sort52")
      for (let unit of w.bag) unit === item && n++;
    return n;
  }
  if (!held.size || held.size === 1 && held.has(next)) {
    let room = sites.reduce((sum, p) => sum + p.room, 0) + (!worker && repeating ? spare : 0);
    return Math.max(0, room - (held.get(next) || 0) - (worker || repeating ? 0 : waiting(id2)));
  }
  name(nextRole, id2);
  let routes = /* @__PURE__ */ new Map(), capacities = /* @__PURE__ */ new Map();
  for (let [group, { role, item }] of groups) {
    let flexible = role === "hero" || role === "crew", outlets = group === next ? sites : campLootSites52(g, item, role === "crew"), keys = [], add = (key2, n) => {
      n > 0 && (keys.push(key2), capacities.set(key2, n));
    };
    for (let site of outlets)
      !site.room || !flexible && role !== (site.pad?.spot.id || site.kind) || (site.pad ? (add(site.pad.spot.id + "/order", site.room - site.ordinary), add(site.pad.spot.id, site.ordinary)) : add(site.pool || site.kind + "/" + item, site.room));
    if (role === "hero")
      if (outlets.some((p) => p.repeat)) add("@sort52", spare);
      else {
        let n = waiting(item);
        n && held.set(group, (held.get(group) || 0) + n);
      }
    routes.set(group, keys);
  }
  return campCarryAllocation60(routes, capacities, held, next);
}
function campLootCanCarry52(g, id2) {
  return campLootCarryRoom52(g, id2) > 0;
}
function campLootRoute52(g, id2) {
  let h = g.world.hero, sites = campLootSites52(g, id2).filter((p) => p.room > 0 && (!p.pad || !campOrderKeeps(g, p.pad, id2)));
  sites.sort((a, b) => Math.hypot(h.x - a.spot.x, h.z - a.spot.z) - Math.hypot(h.x - b.spot.x, h.z - b.spot.z));
  let w = estateWords, site = sites[0];
  if (!site)
    return !g.bagCount(id2) || typeof campSortFree52 != "function" || !(campSortFree52(g) > 0 || !campSortOpen52(g) && campLootRescue52(g, id2) && campSortUsed52(g) < campSortCapacity52(g)) ? null : { kind: "sort", spot: campSortSpot52, label: w("В сортировочную", "To receiving") };
  let labels = { yard: w("В кладовую", "To the pantry"), bench: w("К верстаку", "To the workbench"), ranger: w("К егерю", "To the ranger"), build: w("К стройке", "To the building site"), depot: w("На склад досок", "To board storage") }, label = site.pad ? site.pad.spot.sale ? w("К прилавку", "To the stall") : w("В мастерскую", "To the workshop") : labels[site.kind];
  return { ...site, label };
}
function campLootGround52(g, id2, x, z, quarry) {
  g.drops.push({ id: g.nextDropId++, item: id2, x, z, life: 210, from: quarry ? "hunt" : "uf", quarry: quarry || void 0 });
}
function campLootBench52(g) {
  let r = g.rifleHunt;
  if (!r?.level || g.passenger39?.aboard) return;
  if (!campHuntAtBench(g)) {
    r.holdBench52 = !1;
    return;
  }
  if (r.holdBench52 || !g.bag.includes("hide") || campRangerReserve(g, "hide")) return;
  campBenchTransfer(g, !0) && (g.estateCommitted = !0);
}
function campLootPickable52(g, drops) {
  let allowed = /* @__PURE__ */ new Map();
  return drops.filter((d) => (allowed.has(d.item) || allowed.set(d.item, campLootCanCarry52(g, d.item)), allowed.get(d.item)));
}
function campLootPending52(g, carrier, drop) {
  let id2 = drop.item;
  return campLootCarryRoom52(g, id2, carrier === g ? null : carrier) > 0 ? (carrier.pending.push(drop), !0) : (campLootGround52(g, id2, drop.x, drop.z, drop.quarry), !1);
}
var campGameQuarry = {
  hare: { name: ["Заяц", "Hare"], gate: "workbench", meat: 2, fur: 1, hp: 3 },
  fox: { name: ["Лисица", "Fox"], gate: "workbench", meat: 3, fur: 1, hide: 1, hp: 12 },
  boar: { name: ["Кабан", "Boar"], gate: "gate_oak", meat: 5, hide: 2, hp: 25 },
  deer: { name: ["Олень", "Stag"], gate: "gate_spruce", meat: 6, hide: 3, antler: 1, hp: 30 },
  wolf: { name: ["Волк", "Wolf"], gate: "gate_spruce", meat: 7, fur: 3, hide: 1, hp: 40 },
  moose: { name: ["Лось", "Moose"], gate: "gate_oak", meat: 9, hide: 4, antler: 1, hp: 48 },
  bull: { name: ["Лесной бык", "Wild bull"], gate: "gate_oak", meat: 11, hide: 5, hp: 58 }
}, campRifles = [
  { name: ["Егерка", "Ranger"], range: 4.8, damage: 4, gap: 1.05, cost: 0, hide: 0 },
  { name: ["Таёжное", "Taiga"], range: 6.15, damage: 8, gap: 0.91, cost: 90, hide: 1 },
  { name: ["Мастерское", "Masterwork"], range: 7.3, damage: 13, gap: 0.77, cost: 310, hide: 3 }
], campDens = [
  { id: "russet", kind: "fox", x: 6.1, z: -5.2, r: 2.35 },
  { id: "birch", kind: "fox", x: 18.7, z: -3.5, r: 2.9, gate: "trail_birch" },
  { id: "oldbull", kind: "bull", x: 5.1, z: -30.3, r: 3.55 },
  { id: "marshmoose", kind: "moose", x: -11.6, z: -34.8, r: 2.45 },
  { id: "north38", kind: "moose", x: 18.6, z: -67.1, r: 3.15, gate: "gate_oak" }
], campHuntCap = (v, hi2) => Number.isFinite(v) ? Math.min(hi2, Math.max(0, Math.floor(v))) : 0;
function campHuntState(raw) {
  let level = campHuntCap(raw?.level, 3), kills = {};
  for (let k of Object.keys(campGameQuarry)) kills[k] = campHuntCap(raw?.kills?.[k], 1e7);
  let animals = campDens.map((den, i) => {
    let saved = Array.isArray(raw?.animals) ? raw.animals.find((b) => b?.id === den.id) : null, hp2 = campGameQuarry[den.kind].hp, x = Number.isFinite(saved?.x) && Math.abs(saved.x - den.x) < den.r + 2 ? saved.x : den.x, z = Number.isFinite(saved?.z) && Math.abs(saved.z - den.z) < den.r + 2 ? saved.z : den.z, respawn = Number.isFinite(saved?.respawn) ? Math.max(0, Math.min(120, saved.respawn)) : 0;
    return {
      id: den.id,
      kind: den.kind,
      x,
      z,
      rot: Number.isFinite(saved?.rot) ? saved.rot : i * 1.71,
      hp: respawn ? 0 : Math.max(1, campHuntCap(saved?.hp ?? hp2, hp2)),
      respawn,
      phase: Number.isFinite(saved?.phase) ? saved.phase % 1e4 : i * 12,
      mode: "idle",
      alarm: 0,
      react: 0,
      down: 0,
      live: !1,
      windup: 0,
      surge: 0,
      avoid: 0,
      cx: 0,
      cz: 1,
      ...den.kind === "moose" ? campMooseRestoreMotion37(saved, den) : {}
    };
  });
  return { level, holdBench52: raw?.holdBench52 === !0, benchHides: level && level < 3 ? campHuntCap(raw?.benchHides, campRifles[level].hide) : 0, keepHides: level > 0 && level < 3 && raw?.keepHides === !0, enabled: !!level && raw?.enabled !== !1, choice: Object.hasOwn(campGameQuarry, raw?.choice) ? raw.choice : "hare", kills, animals, cool: 0 };
}
function campHuntSave(g) {
  let r = g.rifleHunt;
  return r ? { level: r.level, holdBench52: !!r.holdBench52, benchHides: r.benchHides, keepHides: r.keepHides, enabled: r.enabled, choice: r.choice, kills: { ...r.kills }, herd: campSaveHerd35(g), animals: r.animals.map((b) => ({ id: b.id, x: +b.x.toFixed(3), z: +b.z.toFixed(3), rot: +b.rot.toFixed(3), hp: b.hp, respawn: +b.respawn.toFixed(3), phase: +b.phase.toFixed(3), ...b.kind === "moose" ? { moose: campMooseSavedMotion37(b) } : {} })) } : null;
}
function campMooseSavedMotion37(a) {
  let motion = { avoid: a.avoid, windup: a.windup, surge: a.surge };
  return a.surge > 0 && Number.isFinite(a.retreatX) && Number.isFinite(a.retreatZ) && (motion.tx = +a.retreatX.toFixed(3), motion.tz = +a.retreatZ.toFixed(3)), motion;
}
function campMooseRestoreMotion37(raw, den) {
  if (!raw || raw.respawn > 0) return {};
  let m = raw.moose;
  if (!m || typeof m != "object") return {};
  let seconds = (value, max) => Number.isFinite(value) ? Math.max(0, Math.min(max, value)) : 0, valid = Number.isFinite(m.tx) && Number.isFinite(m.tz) && Math.hypot(m.tx - den.x, m.tz - den.z) <= den.r + 0.02, windup = seconds(m.windup, 0.95), surge = !windup && valid ? seconds(m.surge, 2.1) : 0;
  return { windup, surge, avoid: seconds(m.avoid, 8), retreatX: valid ? m.tx : den.x, retreatZ: valid ? m.tz : den.z, mode: windup ? "warn" : surge ? "run" : "graze" };
}
function campMooseOpen37(a, x, z) {
  for (let tree of a.nearTrees37) {
    if (tree.state !== "grown" && tree.state !== "falling") continue;
    let margin = tree.r + 0.34;
    if (Math.hypot(x - tree.x, z - tree.z) < margin && Math.hypot(a.x - tree.x, a.z - tree.z) >= Math.hypot(x - tree.x, z - tree.z)) return !1;
  }
  return !0;
}
function campMooseAlert37(g, a, den, distance, dt) {
  if (a.nearTrees37 || (a.nearTrees37 = g.trees.filter((tree) => Math.hypot(tree.x - den.x, tree.z - den.z) < den.r + 3.3)), a.avoid = Math.max(0, a.avoid - dt), a.surge = Math.max(0, a.surge - dt), a.windup > 0) {
    if (a.windup = Math.max(0, a.windup - dt), a.mode = "warn", a.windup > 0) return !0;
    let hero = g.world.hero, best = -1 / 0;
    for (let i = 0; i < 12; i++) {
      let direction = i * Math.PI / 6, x = den.x + Math.sin(direction) * den.r, z = den.z + Math.cos(direction) * den.r * 0.85;
      if (!campMooseOpen37(a, x, z) || !g.world.inAreas(x, z)) continue;
      let gap = Math.hypot(x - hero.x, z - hero.z), stride = Math.min(2.2, Math.hypot(x - a.x, z - a.z)), score = gap + stride * 0.35;
      score > best && (best = score, a.retreatX = x, a.retreatZ = z);
    }
    best > -1 / 0 && (a.surge = 2.1);
  } else if (!a.avoid && !a.surge && !g.rifleBlocked && (a.alarm > 0.08 || distance < (g.peaceful ? 2.7 : 3.85))) {
    let hero = g.world.hero;
    return distance > 0.1 && (a.rot = Math.atan2(hero.x - a.x, hero.z - a.z)), a.windup = 0.95, a.avoid = 8, a.mode = "warn", !0;
  }
  return !1;
}
function campHuntAnimalTick(g, dt) {
  let h = g.world.hero, r = g.rifleHunt;
  if (!(!r || dt <= 0))
    for (let i = 0; i < r.animals.length; i++) {
      let a = r.animals[i], d = campDens[i], def = campGameQuarry[a.kind];
      if (a.live = g.isBuilt(d.gate || def.gate) && g.world.inAreas(d.x, d.z), !a.live) continue;
      if (a.down = Math.max(0, a.down - dt), a.respawn > 0) {
        a.respawn = Math.max(0, a.respawn - dt), a.respawn === 0 && (a.hp = def.hp, a.x = d.x, a.z = d.z, a.alarm = 0, a.mode = "idle", a.surge = 0, a.avoid = 0, a.windup = 0);
        continue;
      }
      if (Math.hypot(h.x - a.x, h.z - a.z) > 27) continue;
      a.phase = (a.phase + dt) % 1e4, a.alarm = Math.max(0, a.alarm - dt), a.react = Math.max(0, a.react - dt);
      let fox = a.kind === "fox", moose = a.kind === "moose", distance = Math.hypot(h.x - a.x, h.z - a.z);
      if (moose && campMooseAlert37(g, a, d, distance, dt)) continue;
      if (!fox && !moose) {
        if (a.avoid = Math.max(0, a.avoid - dt), g.peaceful || g.rifleBlocked || g.heroLocked())
          a.windup = 0, a.surge = 0;
        else if (a.windup > 0) {
          a.mode = "warn", a.windup = Math.max(0, a.windup - dt), a.windup === 0 && (a.surge = 0.71);
          continue;
        } else if (a.surge > 0) {
          a.mode = "run", a.surge = Math.max(0, a.surge - dt);
          let x = a.x + a.cx * dt * 4.7, z = a.z + a.cz * dt * 4.7;
          Math.abs(x - d.x) < d.r + 1 && Math.abs(z - d.z) < d.r + 1 && g.world.inAreas(x, z) && !g.world.obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < o.r + 0.28) && (a.x = x, a.z = z), Math.hypot(h.x - a.x, h.z - a.z) < 0.98 && (g.heroHit(a), a.surge = 0);
          continue;
        } else if (a.alarm > 0.05 && !a.avoid && distance < 4.25 && distance > 0.2) {
          a.windup = 0.82, a.avoid = 5.7, a.cx = (h.x - a.x) / distance, a.cz = (h.z - a.z) / distance, a.rot = Math.atan2(a.cx, a.cz), a.mode = "warn", g.events.push({ type: "rangeWarn", x: a.x, z: a.z });
          continue;
        }
      }
      fox && distance < 2.65 && (a.alarm = Math.max(a.alarm, 1.15));
      let gallop = moose ? a.surge > 0 : a.alarm > 0, idle = !gallop && a.phase % (fox ? 9 : 12) < (fox ? 4 : 7);
      if (a.mode = idle ? moose ? "graze" : "idle" : gallop ? "run" : "walk", idle) continue;
      let ang = a.phase * (fox ? 0.23 : 0.14) + i * 0.82, tx2 = d.x + d.r * Math.cos(ang), tz = d.z + d.r * 0.76 * Math.sin(ang);
      if (moose && gallop)
        tx2 = a.retreatX, tz = a.retreatZ;
      else if (gallop) {
        let gap = Math.max(0.12, distance), k = fox ? 2.4 : 1.75;
        tx2 = Math.max(d.x - d.r, Math.min(d.x + d.r, a.x + (a.x - h.x) / gap * k)), tz = Math.max(d.z - d.r, Math.min(d.z + d.r, a.z + (a.z - h.z) / gap * k));
      }
      let dx2 = tx2 - a.x, dz = tz - a.z, len = Math.hypot(dx2, dz);
      if (len < 0.1) {
        a.mode = moose ? "graze" : "idle", moose && (a.surge = 0);
        continue;
      }
      let turn = Math.atan2(dx2, dz);
      a.rot += Math.atan2(Math.sin(turn - a.rot), Math.cos(turn - a.rot)) * Math.min(1, dt * 6);
      let step = Math.min(len, dt * (gallop ? moose ? 3.15 : fox ? 2.95 : 2.15 : fox ? 0.78 : 0.58)), radius = fox ? 0.19 : 0.47, moved = !1;
      for (let off of [0, 0.8, -0.8, 1.48, -1.48]) {
        let vx2 = Math.sin(turn + off), vz = Math.cos(turn + off), x = a.x + vx2 * step, z = a.z + vz * step;
        if (!(!g.world.inAreas(x, z) || moose && !campMooseOpen37(a, x, z) || Math.abs(x - d.x) > d.r + 0.32 || Math.abs(z - d.z) > d.r + 0.32) && !g.world.obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < o.r + radius && Math.hypot(a.x - o.x, a.z - o.z) >= Math.hypot(x - o.x, z - o.z))) {
          a.x = x, a.z = z, moved = !0;
          break;
        }
      }
      moved || (a.mode = "idle");
    }
}
function campWildTargets(g, kind) {
  return kind === "hare" ? g.hares.list.filter((a) => a.alive) : kind === "fox" || kind === "bull" || kind === "moose" ? g.rifleHunt.animals.filter((a) => a.kind === kind && a.live && !a.respawn) : g.beasts.list.filter((a) => a.kind === kind && a.alive && a.state !== "runaway");
}
function campRifleCollect(g, kind, animal, handDelivery = !1) {
  (kind === "fox" || kind === "hare") && campRangerRecord(g, 0);
  let def = campGameQuarry[kind], r = g.rifleHunt, twice = g.bonus.doubleLootChance > 0 && g.rng.next() < g.bonus.doubleLootChance, items = [], goods = ["hide", "meat", "fur", "antler"], mult = twice ? 2 : 1, largest = Math.max(...goods.map((k) => (def[k] || 0) * mult));
  for (let i = 0; i < largest; i++) for (let k of goods) i < (def[k] || 0) * mult && items.push(k);
  let cap = Math.max(0, g.cap - g.bag.length - g.pending.length), hand = handDelivery || Math.hypot(g.world.hero.x - animal.x, g.world.hero.z - animal.z) < 1.25 ? cap : 0, carried52 = {}, angle = g.rng.next() * Math.PI * 2;
  for (let i = 0; i < items.length; i++)
    if (hand > 0 && campLootCanCarry52(g, items[i]))
      hand--, carried52[items[i]] = (carried52[items[i]] || 0) + 1, g.bag.push(items[i]), g.events.push({ type: "toBag", item: items[i], x: animal.x, y: 0.42, z: animal.z, slot: g.bag.length - 1 });
    else {
      let a = angle + i * 2.4, rad = 0.18 + 0.22 * (i % 3), [x, z] = g.world.clamp(animal.x + Math.cos(a) * rad, animal.z + Math.sin(a) * rad, 0.18);
      g.drops.push({ id: g.nextDropId++, item: items[i], x, z, life: 210, from: "hunt", quarry: kind });
    }
  if (r.kills[kind]++, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), kind === "hare" && (g.stats.hunted++, g.stats.firstHare < 0 && (g.stats.firstHare = g.time)), kind === "boar") {
    g.stats.boars++;
    let tusk = g.rng.next() < B.animals.boar.tuskChance;
    tusk && (g.stats.tusks++, g.events.push({ type: "beastDown", beast: animal, n: items.length, double: twice, tusk }));
  }
  if (kind === "deer" && g.stats.deer++, kind === "wolf") {
    let coins = B.animals.wolf.coins, tooth = g.rng.next() < B.animals.wolf.toothChance;
    g.stats.wolves++, g.coins += coins, g.stats.earned += coins, tooth && g.stats.wolfTeeth++, g.events.push({ type: "wolfFlee", beast: animal, coins, tooth });
  }
  g.events.push({ type: "huntBag34", x: animal.x, z: animal.z, kind, twice, carried52 });
}
function campAutoRifle(g, dt) {
  let r = g.rifleHunt, axe = g.axe;
  if (axe.rifleTarget = null, !r?.level) return !1;
  r.cool = Math.max(0, r.cool - dt);
  let h = g.world.hero, def = campRifles[r.level - 1];
  if (!r.enabled || g.bookLook37 || g.rifleBlocked || g.heroLocked() || g.peaceful || h.x < -117 || h.z > 17 || dt <= 0) return !1;
  let best = def.range, target = null, species = "";
  for (let kind of Object.keys(campGameQuarry)) {
    if (!g.isBuilt(campGameQuarry[kind].gate)) continue;
    let huntOnly = g.journeyWalk?.quarry || g.huntFocus;
    if (!(huntOnly && huntOnly !== kind))
      for (let a of campWildTargets(g, kind)) {
        let dist = Math.hypot(a.x - h.x, a.z - h.z);
        dist >= best || a.x < -117 || a.z > 17 || campRifleClear(g, h, a) && (best = dist, target = a, species = kind);
      }
  }
  if (!target) return !1;
  if (axe.target = null, axe.hare = null, axe.beast = null, axe.rock = null, g.shearWas = null, g.shearing = null, axe.rifleTarget = target, axe.active = !1, axe.show = 0, r.cool > 0) return !0;
  r.cool = def.gap;
  let hit = def.damage * g.bonus.animalDmg, down = !1;
  species === "fox" || species === "bull" || species === "moose" ? (target.hp = Math.max(0, target.hp - hit), down = target.hp === 0, target.react = 0.18, target.alarm = species === "fox" ? 2.6 : 1.5, down && (target.down = 1, target.respawn = species === "fox" ? 36 : species === "moose" ? 64 : 76, target.mode = "down")) : species === "hare" ? (target.hp -= hit, target.hitT = 0.19, down = target.hp <= 0, down ? g.hares.kill(target) : g.hares.knock(target, h.x, h.z, 0.3)) : (down = g.beasts.damage(target, hit, !0, h.x, h.z, 0.035), target.hitT = 0.18, down && species === "wolf" && (target.alive = !1, target.state = "gone", target.t = 0, target.speed = 0));
  let y = { hare: 0.27, fox: 0.43, boar: 0.63, deer: 0.94, wolf: 0.57, moose: 1.19, bull: 0.92 }[species];
  return g.events.push({ type: "rifleShot", level: r.level, from: { x: h.x, y: 1.15, z: h.z }, to: { x: target.x, y, z: target.z }, kind: species, down, quarry: target }), down && campRifleCollect(g, species, target), !0;
}
function campRifleClear(g, hero, a) {
  let dx2 = a.x - hero.x, dz = a.z - hero.z, len = dx2 * dx2 + dz * dz;
  if (len < 0.05) return !0;
  for (let o of g.world.obstacles) {
    if (Math.abs(o.x - hero.x) > 9 || Math.abs(o.z - hero.z) > 9) continue;
    let u = ((o.x - hero.x) * dx2 + (o.z - hero.z) * dz) / len;
    if (!(u <= 0.045 || u >= 0.96) && Math.hypot(hero.x + u * dx2 - o.x, hero.z + u * dz - o.z) < Math.max(0.05, o.r * 0.78))
      return !1;
  }
  return !0;
}
var CampQuarryFeedback = class {
  constructor(play, stage, parent, wildlife) {
    this.play = play, this.stage = stage, this.game = play.game, this.wildlife = wildlife, this.node = document.createElement("div"), this.node.className = "quarry-vitals", this.node.hidden = !0, this.node.setAttribute("role", "meter"), this.node.setAttribute("aria-valuemin", "0"), this.warning = document.createElement("em"), this.warning.hidden = !0, this.label = document.createElement("strong"), this.fill = document.createElement("i");
    let track = document.createElement("span");
    track.append(this.fill), this.node.append(this.label, this.warning, track), parent.append(this.node), this.point = new T(), this.marked = /* @__PURE__ */ new Map();
  }
  hit(a, kind, down) {
    if (!(!a || !campGameQuarry[kind])) {
      if (a.kind && a.maxHp) {
        for (let [id2, b] of this.marked) (!b.alive || b.hp >= b.maxHp) && this.marked.delete(id2);
        down || this.marked.set(a.id, a);
      }
      this.target = down ? null : a, this.kind = kind, this.last = this.game.time, this.lostAt = null;
    }
  }
  markedBeast(a) {
    let source = this.marked.get(a.id);
    return source && (!source.alive || source.hp >= source.maxHp) && this.marked.delete(a.id), this.marked.has(a.id);
  }
  clear() {
    this.target = null, this.node.hidden || (this.node.hidden = !0);
  }
  place(x, y, w, h, now) {
    let el2 = this.node;
    el2.hidden && (el2.hidden = !1);
    let signature = this.label.textContent + this.warning.hidden;
    this.sizeKey !== signature && (this.sizeKey = signature, this.width = el2.offsetWidth, this.height = el2.offsetHeight);
    let width = this.width, height = this.height;
    if (x = Math.max(width / 2 + 3, Math.min(w - width / 2 - 3, x)), y = Math.max(height + 3, Math.min(h - 3, y)), y < 173) {
      (!this.chrome || this.measureAt <= now || this.screen !== w + "," + h) && (this.chrome = [...document.querySelectorAll(".hud-top > *, .camp-vitals > *, .river-summary, .hud-quests, .hk-quests")].map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height), this.measureAt = now + 0.36, this.screen = w + "," + h);
      for (let r of this.chrome)
        if (x + width / 2 > r.left - 3 && x - width / 2 < r.right + 3 && y > r.top - 3 && y - height < r.bottom + 3) {
          let side = x >= r.left + r.width / 2 ? r.right + width / 2 + 4 : r.left - width / 2 - 4;
          side >= width / 2 + 3 && side <= w - width / 2 - 3 && Math.abs(side - x) < 28 ? x = side : y = r.bottom + height + 4;
        }
    }
    el2.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0) translate(-50%,-100%)";
  }
  tick(blocked) {
    let a = this.target, g = this.game, kind = this.kind;
    if (!a || blocked || a.hp <= 0 || a.alive === !1 || a.live === !1 || a.respawn || a.state === "runaway" || g.time - this.last > 2.1) {
      this.clear();
      return;
    }
    let active = g.axe.rifleTarget || g.axe.beast || g.axe.hare;
    if (active !== a) {
      if (active || this.lostAt !== null && g.time - this.lostAt > 0.16) {
        this.clear();
        return;
      }
      this.lostAt ??= g.time;
    } else this.lostAt = null;
    let v = kind === "fox" || kind === "bull" || kind === "moose" ? this.wildlife.views.get(a.id)?.root : kind === "hare" ? this.play.hares.views.get(a.id)?.root : this.play.beasts.views.get(a.id)?.ch.root;
    if (!v?.visible) {
      this.node.hidden = !0;
      return;
    }
    let height = kind === "moose" ? 2.6 : kind === "bull" ? 1.84 : kind === "fox" ? 0.95 : kind === "hare" ? 1.08 : $r[kind] + 0.22, p = this.point.set(v.position.x, v.position.y + height, v.position.z).project(this.stage.camera), hud = this.play.ui, w = hud.w, h = hud.h, x = (p.x * 0.5 + 0.5) * w, y = (0.5 - p.y * 0.5) * h;
    if (p.z < -1 || p.z > 1 || x < 0 || x > w || y < 0 || y > h) {
      this.node.hidden = !0;
      return;
    }
    let nm2 = estateWords(...campGameQuarry[kind].name), max = a.maxHp || campGameQuarry[kind].hp, hp2 = Math.min(max, Math.max(0, a.hp)), ratio = Math.round(100 * hp2 / max) / 100, charging = (kind === "bull" || kind === "moose") && a.windup > 0;
    if (this.warning.hidden === charging && (this.warning.hidden = !charging, this.node.classList.toggle("is-charging", charging)), charging) {
      let cue = kind === "moose" ? estateWords("Насторожился", "Alert") : estateWords("! Разбег", "! Charge");
      this.warning.textContent !== cue && (this.warning.textContent = cue);
    }
    this.label.textContent !== nm2 && (this.label.textContent = nm2, this.node.setAttribute("aria-label", nm2)), this.max !== max && (this.max = max, this.node.setAttribute("aria-valuemax", max));
    let reading = Math.ceil(hp2);
    this.reading !== reading && (this.reading = reading, this.node.setAttribute("aria-valuenow", reading)), this.ratio !== ratio && (this.ratio = ratio, this.fill.style.transform = "scaleX(" + ratio + ")"), this.place(x, y, w, h, g.time);
  }
};
function campPeacefulSetting35(enabled) {
  let title = estateWords("Мирный режим", "Peaceful mode");
  return '<div class="row"><div class="row-h">' + ia("fur") + "<span>" + title + '</span></div><div class="opts"><button type="button" class="opt' + (enabled ? " on" : "") + '" data-peaceful role="switch" aria-label="' + title + '" aria-checked="' + String(enabled) + '">' + St(enabled ? "settings.on" : "settings.off") + "</button></div></div>";
}
var campHerdMotion35 = {
  hare: ["idle", "wander", "flee"],
  deer: ["idle", "wander", "flee", "tired"],
  boar: ["idle", "wander", "warn", "charge", "recover"],
  wolf: ["idle", "wander", "chase", "warn", "charge", "recover", "runaway"]
}, campHerdLimits35 = {
  rot: [-64, 64],
  speed: [0, 16],
  tx: [-240, 240],
  tz: [-240, 240],
  cx: [-1, 1],
  cz: [-1, 1],
  sx: [-240, 240],
  sz: [-240, 240],
  runT: [0, 16],
  hitT: [0, 1],
  zigT: [-1, 2],
  zig: [-1, 1]
};
function campSaveHerd35(g) {
  let herd = {};
  for (let kind of Object.keys(campHerdMotion35)) {
    if (!(kind === "hare" ? g.hares.started : g.beasts.started[kind]) || !g.isBuilt(campGameQuarry[kind].gate)) continue;
    let animals = kind === "hare" ? g.hares.list : g.beasts.list.filter((a) => a.kind === kind);
    herd[kind] = animals.map((a) => {
      let row = { id: a.id, alive: a.alive, state: a.state, x: +a.x.toFixed(4), z: +a.z.toFixed(4), hp: Math.max(0, a.hp), t: +Math.max(a.alive ? -15 : 0, Math.min(B.animals[kind].respawn, a.t)).toFixed(4) };
      if (a.alive) {
        for (let key of Object.keys(campHerdLimits35)) Number.isFinite(a[key]) && (row[key] = +a[key].toFixed(4));
        (kind === "boar" || kind === "wolf") && (row.aggro = !!a.aggro, row.struck = !!a.struck);
      }
      return row;
    });
  }
  return herd;
}
function campRestoreHerd35(g, herd) {
  if (!(!herd || typeof herd != "object"))
    for (let [kind, states] of Object.entries(campHerdMotion35)) {
      let rows = herd[kind];
      if (!Array.isArray(rows) || !rows.length || !g.isBuilt(campGameQuarry[kind].gate)) continue;
      let pool = kind === "hare" ? g.hares.list : g.beasts.list.filter((a) => a.kind === kind), used = /* @__PURE__ */ new Set();
      for (let r of rows.slice(0, pool.length)) {
        if (!r || used.has(r.id) || typeof r.alive != "boolean" || ![r.x, r.z, r.t, r.hp].every(Number.isFinite)) continue;
        let a = pool.find((v) => v.id === r.id);
        if (!a) continue;
        let located = Math.abs(r.x) <= 240 && Math.abs(r.z) <= 240 && g.world.inAreas(r.x, r.z);
        if (!(r.alive && (!states.includes(r.state) || !located)) && !(r.alive && r.hp <= 0 && !(kind === "wolf" && r.state === "runaway"))) {
          if (!used.size && kind === "hare" && g.hares.start(), used.add(a.id), a.alive = r.alive, a.state = r.alive ? r.state : "gone", a.t = Math.max(r.alive ? -15 : 0, Math.min(B.animals[kind].respawn, r.t)), a.hp = r.alive ? Math.max(0, Math.min(a.maxHp, r.hp)) : 0, located && (a.x = r.x, a.z = r.z), !a.alive) {
            a.speed = 0;
            continue;
          }
          for (let [key, [min, max]] of Object.entries(campHerdLimits35))
            key in a && Number.isFinite(r[key]) && (a[key] = Math.max(min, Math.min(max, r[key])));
          (kind === "boar" || kind === "wolf") && (a.aggro = r.aggro === !0, a.struck = r.struck === !0);
        }
      }
    }
}
function campSpoorGeometry35(kind) {
  let batch = new CampTimberBatch(), height = 2e-3, tip = "#b4965c", soil = "#684e31", oval = (x, z, w, d, angle = 0) => {
    let rim = [], c = Math.cos(angle), s = Math.sin(angle);
    for (let i = 0; i < 9; i++) {
      let a = i * Math.PI * 2 / 9, u = Math.cos(a) * w, v = Math.sin(a) * d;
      rim.push([x + c * u + s * v, height, z - s * u + c * v]);
    }
    for (let i = 0; i < rim.length; i++) {
      let a = rim[i], b = rim[(i + 1) % rim.length], edge = [a[0] + 8e-3, 0, a[2] - 0.015], next = [b[0] + 8e-3, 0, b[2] - 0.015];
      batch.quad(a, b, next, edge, tip), batch.face([x, height, z], b, a, soil);
    }
  };
  if (kind === "hare")
    oval(-0.085, 0.1, 0.047, 0.125, -0.13), oval(0.085, 0.1, 0.047, 0.125, 0.13), oval(-0.033, -0.128, 0.038, 0.059), oval(0.035, -0.195, 0.037, 0.052);
  else if (kind === "fox" || kind === "wolf") {
    let wide = kind === "wolf" ? 1.18 : 0.91;
    oval(0, -0.042, 0.09 * wide, 0.069);
    for (let [x, z, yaw] of [[-0.106, 0.042, -0.44], [-0.036, 0.104, -0.13], [0.037, 0.104, 0.13], [0.104, 0.042, 0.44]])
      oval(x * wide, z, 0.031 * wide, 0.052, yaw);
  } else if (kind === "moose")
    for (let sign of [-1, 1])
      oval(sign * 0.082, 0.026, 0.054, 0.218, -sign * 0.17), oval(sign * 0.073, -0.054, 0.06, 0.106, -sign * 0.1), oval(sign * 0.152, -0.183, 0.032, 0.05, -sign * 0.29);
  else {
    let large = kind === "bull" ? 1.42 : kind === "boar" ? 1.08 : 0.94;
    for (let sign of [-1, 1])
      oval(sign * 0.056 * large, 0.02, 0.044 * large, 0.133 * large, -sign * 0.16), (kind === "boar" || kind === "bull") && oval(sign * 0.093 * large, -0.123 * large, 0.028 * large, 0.036 * large);
  }
  let geo = new ke();
  return geo.setAttribute("position", new ce(batch.ps, 3)), geo.setAttribute("color", new ce(batch.cs, 3)), geo;
}
function campHoldHuntSlot35(g, item) {
  if (campRangerHoldSlot(g, item)) return !0;
  let target = g.huntHideClaim35;
  return !target || item.item === "hide" || g.huntFocus !== "loot" || g.cap - g.bag.length - g.pending.length !== 1 ? !1 : g.drops.includes(target) ? g.journeyWalk?.quarry === "loot" || Math.hypot(target.x - g.world.hero.x, target.z - g.world.hero.z) < B.drops.pickR + 0.25 : (g.huntHideClaim35 = null, !1);
}
var campTravoisCapacity = 8, campTravoisPrice = 25, campWoodKinds38 = ["plank_pine", "plank_birch", "plank_spruce", "plank_oak"], campWoodSwatches38 = ["#c5945b", "#e4c890", "#b57a4c", "#936340"], campDepotGate38 = { x: -1.2, z: -4 };
function campWoodName38(id2) {
  let names = [["Сосна", "Pine"], ["Берёза", "Birch"], ["Ель", "Spruce"], ["Дуб", "Oak"]], index = campWoodKinds38.indexOf(id2);
  return index < 0 ? estateWords("Любая", "Any") : estateWords(...names[index]);
}
var campFreightRack49 = { x: 0.72, z: -12.6 }, campFreightBay49 = { x: 1.44, z: -10.98 }, campFreightMillGate49 = { x: -3.37, z: 4.87 }, campFreightStoreGate49 = { x: -0.45, z: -3.35 }, campFreightReceivingLegs49 = ["home", "loading", "mill", "store", "blocked", "back"];
function campFreightReceivingRestore49(raw) {
  let v = raw || {}, logs = (r, max) => Array.isArray(r) ? r.filter((id2) => campNorthGoods38.has(id2)).slice(0, max) : [], platform = logs(v.platform, 12), cart = logs(v.cart, 5), phase = campFreightReceivingLegs49.includes(v.phase) ? v.phase : "home";
  cart.length && !["mill", "store", "blocked"].includes(phase) && (phase = "blocked"), !cart.length && ["mill", "store", "blocked"].includes(phase) && (phase = "back");
  let saw = campForestInt40(v.saw, 1e10), stored = campForestInt40(v.stored, 1e10);
  return {
    platform,
    cart,
    phase,
    saw,
    stored,
    landed: saw + stored + platform.length + cart.length,
    wait: campForestLimit40(v.wait, 2),
    worker: campMarketPerson40(v.worker || {}, campFreightBay49)
  };
}
function campFreightLocalCap49(g) {
  return 6 + 3 * (g.timberDepot38?.logs || 0);
}
function campFreightUnload49(g, item) {
  let d = g.timberDepot38?.receiving49;
  return !d || !campNorthGoods38.has(item) || d.platform.length >= campFreightLocalCap49(g) ? !1 : (d.platform.push(item), d.landed++, g.estateCommitted = !0, !0);
}
function campFreightDeliveryInfo49(g) {
  let d = g.timberDepot38?.receiving49;
  return {
    landed: d?.landed || 0,
    saw: d?.saw || 0,
    stored: d?.stored || 0,
    platform: d?.platform.length || 0,
    inCart: d?.cart.length || 0,
    capacity: campFreightLocalCap49(g),
    phase: d?.phase || "home"
  };
}
function campFreightPadRoom49(g, dest, item) {
  let id2 = dest === "mill" ? "saw_in" : "pad_wood", pad = g.pads.get(id2);
  if (!pad?.built || !pad.spot.accepts.includes(item) || !g.padRoom(pad, item)) return 0;
  let held = estateInbound(g, id2), keep = dest === "mill" && !g.sawWant().has(item) ? g.sawKeepFree() : 0;
  return Math.max(0, pad.cap - pad.stock.length - keep - held);
}
function campFreightLocalTarget49(g, items) {
  for (let dest of ["mill", "store"]) if (items.some((id2) => campFreightPadRoom49(g, dest, id2) > 0)) return dest;
  return "";
}
function campFreightDeliveryCaption49(g) {
  let d = g.timberDepot38?.receiving49, w = estateWords;
  return !d || !d.landed ? "" : d.phase === "blocked" || d.platform.length && d.phase === "home" && !campFreightLocalTarget49(g, d.platform) ? w("Приёмка ждёт места", "Receiving bays are full") : d.phase === "mill" ? w("Тележка к пилораме", "Cart to the sawmill") : d.phase === "store" ? w("Тележка на склад", "Cart to the depot") : d.platform.length ? w("На платформе лагеря · ", "At the camp platform · ") + d.platform.length : d.phase === "back" ? w("Тележка возвращается", "Cart returning") : "";
}
function campFreightDeliveryLeg49(g, d, phase) {
  d.phase = phase, d.wait = 0, d.worker.walking = !1, g.estateCommitted = !0;
}
function campFreightPlace49(g, d) {
  let toMill = d.phase === "mill", pad = g.pads.get(toMill ? "saw_in" : "pad_wood");
  for (let i = 0; i < d.cart.length; ) {
    let item = d.cart[i];
    if (!campFreightPadRoom49(g, d.phase, item)) {
      i++;
      continue;
    }
    if (pad.stock.push(item), d.cart.splice(i, 1), g.itemSeen[item] ??= g.time, toMill) {
      d.saw++;
      let shift = g.awayGoods46;
      if (shift?.freightSaw49) {
        let jobs = shift.freightSaw49.jobs;
        jobs[item] = (jobs[item] || 0) + 1;
      }
    } else d.stored++;
  }
  let next = d.cart.length ? campFreightLocalTarget49(g, d.cart) || "blocked" : "back";
  campFreightDeliveryLeg49(g, d, next);
}
function campFreightDeliveryTick49(g, dt) {
  let d = g.timberDepot38?.receiving49;
  if (!d?.landed || dt <= 0) return;
  let w = d.worker;
  if (d.phase === "back") {
    campYardWalk38(g, w, campFreightBay49, dt, 2.65, 0.47) && campFreightDeliveryLeg49(g, d, "home");
    return;
  }
  if (d.phase === "home" || d.phase === "blocked") {
    if (w.walking = !1, d.wait > 0) {
      d.wait = Math.max(0, d.wait - dt);
      return;
    }
    let items = d.phase === "home" ? d.platform : d.cart;
    if (!items.length) return;
    let dest = campFreightLocalTarget49(g, items);
    if (!dest) {
      d.wait = 0.75;
      return;
    }
    if (d.phase === "blocked") {
      campFreightDeliveryLeg49(g, d, dest);
      return;
    }
    campFreightDeliveryLeg49(g, d, "loading"), d.wait = 1;
    return;
  }
  if (d.phase === "loading") {
    if (d.wait = Math.max(0, d.wait - dt), d.wait) return;
    let dest = campFreightLocalTarget49(g, d.platform);
    if (!dest) {
      campFreightDeliveryLeg49(g, d, "home");
      return;
    }
    let max = 3 + (g.timberDepot38.logs || 0);
    for (let i = 0; i < d.platform.length && d.cart.length < max; ) {
      if (campFreightPadRoom49(g, dest, d.platform[i]) <= d.cart.length) {
        i++;
        continue;
      }
      d.cart.push(d.platform.splice(i, 1)[0]);
    }
    campFreightDeliveryLeg49(g, d, d.cart.length ? dest : "home");
    return;
  }
  let gate = d.phase === "mill" ? campFreightMillGate49 : campFreightStoreGate49;
  campYardWalk38(g, w, gate, dt, 2.43, 0.55) && campFreightPlace49(g, d);
}
function campFreightSawAway49(g, dt) {
  let shift = g.awayGoods46, work = shift?.freightSaw49;
  if (!work) return;
  let busy = Math.min(dt, work.busy);
  if (work.busy -= busy, dt -= busy, dt <= 0) return;
  let input = g.pads.get("saw_in"), out = g.pads.get("saw_out");
  if (!input?.built || !out?.built || !Object.keys(work.jobs).length) return;
  for (let item2 of Object.keys(work.jobs)) input.stock.includes(item2) || delete work.jobs[item2];
  if (!Object.keys(work.jobs).length) return;
  let before = out.stock.length, events = g.events.length;
  if (g.stepSawmill(dt * B.offline.eff), out.stock.length <= before) return;
  let item = "log_" + out.stock.at(-1).slice(6);
  work.jobs[item] && !--work.jobs[item] && delete work.jobs[item], shift.baseBoards += out.stock.length - before, g.events.length === events + 1 && g.events[events].type === "saw" && g.events.pop();
}
function campDepotRestore38(raw) {
  let int = (v, max) => Math.min(max, Math.max(0, Math.floor(Number(v) || 0)));
  return {
    logs: int(raw?.logs, 2),
    boards: int(raw?.boards, 2),
    receiving49: campFreightReceivingRestore49(raw?.receiving49),
    pick: campWoodKinds38.includes(raw?.pick) ? raw.pick : "",
    mounted: campWoodKinds38.includes(raw?.mounted) ? raw.mounted : "",
    order: int(raw?.order, 3),
    premiums: int(raw?.premiums, 999999),
    last: campWoodKinds38.includes(raw?.last) ? raw.last : "",
    seats: Array.isArray(raw?.seats) ? raw.seats.filter((id2) => campWoodKinds38.includes(id2)).slice(0, 2) : []
  };
}
function campDepotState38(g) {
  return g.timberDepot38 ??= campDepotRestore38();
}
function campWoodAccept38(g, item) {
  return campWoodKinds38.includes(item) && (!g.timberDepot38?.pick || g.timberDepot38.pick === item);
}
function campWoodPlan38(g, source = "all") {
  if (g.timberDepot38?.pick) return g.timberDepot38.pick;
  let out = g.pads.get("saw_out"), input = g.pads.get("saw_in"), logs = g.pads.get("pad_wood"), choice = "plank_pine", best = -1;
  for (let item of campWoodKinds38) {
    let log = ns[item], pile = CampStock.free(g, out, item), bag = campRiverBagSpare(g, item), score = source === "bag" ? bag : source === "stock" ? pile : (bag + pile) * 10 + Math.min(6, input?.stock.filter((x) => x === log).length || 0) + Math.min(3, CampStock.free(g, logs, log));
    score > best && (best = score, choice = item);
  }
  return choice;
}
function campWoodBag38(g, n) {
  if (n <= 0 || !g.bag.some((id2) => campWoodKinds38.includes(id2))) return 0;
  let works = estateTimberWorks58(g), pick = g.timberDepot38?.pick, kinds = pick ? [pick] : [...campWoodKinds38].sort((a, b) => g.bagCount(b) - g.bagCount(a)), qty = 0;
  for (let id2 of kinds) {
    let take = Math.min(n - qty, campPlankBagQty59(g, id2, null, works));
    for (let i = 0; i < take; i++) g.bag.splice(g.bag.lastIndexOf(id2), 1);
    if (qty += take, qty === n) break;
  }
  return qty;
}
function campDepotPad38(g, id2) {
  let pad = campWoodKinds38.includes(id2) ? "saw_out" : Object.values(ns).includes(id2) ? "pad_wood" : "";
  return pad && g.pads.get(pad)?.built ? g.pads.get(pad) : null;
}
function campDepotFree38(g, id2) {
  let pad = campDepotPad38(g, id2);
  if (!pad) return 0;
  if (campWoodKinds38.includes(id2)) {
    if (!pad.stock.includes(id2)) return 0;
    let claims = estateFetchClaims(g.workers), ledger = claims.planks59 || campPlankShelf59(g), promised = claims.stock.get("saw_out|" + id2) || 0, available = Math.min(ledger[id2].free, CampStock.forWork(g, pad, id2)) - promised;
    return Math.max(0, Math.min(available, CampStock.forSale(g, pad, id2, !0)));
  }
  let held = Math.max(0, campRiverHeld(g, id2) - g.bagCount(id2));
  return Math.max(0, Math.min(campOrderSpare(g, pad, id2), CampStock.forSale(g, pad, id2, !0)) - held);
}
function campDepotTake38(g, id2, qty) {
  let pad = campDepotPad38(g, id2);
  if (!pad || !Number.isFinite(qty)) return 0;
  let n = Math.max(0, Math.min(Math.floor(qty), campDepotFree38(g, id2)));
  for (let i = 0; i < n; i++) pad.stock.splice(pad.stock.lastIndexOf(id2), 1);
  return n && (g.estateCommitted = !0), n;
}
function campDepotReceive38(g, id2, qty) {
  let pad = campDepotPad38(g, id2);
  if (!pad || !Number.isFinite(qty)) return 0;
  let n = Math.max(0, Math.min(Math.floor(qty), pad.cap - pad.stock.length));
  for (let i = 0; i < n; i++) pad.stock.push(id2);
  return n && (g.estateCommitted = !0, g.itemSeen[id2] === void 0 && (g.itemSeen[id2] = g.time)), n;
}
function campWoodCargo38(g, d, item, common, furniture) {
  return item === "ingot" ? "ingots" : campWoodKinds38.includes(item) ? d.stage >= 3 && campWoodAccept38(g, item) && furniture > 0 && (item === campWoodPlan38(g) || common <= 0) ? "oak" : common > 0 ? "boards" : campWoodAccept38(g, item) && d.stage >= 3 ? "oak" : null : null;
}
function campChairUnits38(g, item, n = 1) {
  let d = campDepotState38(g);
  for (; n-- > 0 && d.seats.length < 2; ) d.seats.push(item);
}
function campChairFinished38(g) {
  let d = campDepotState38(g), parts = d.seats.splice(0, 2);
  for (; parts.length < 2; ) parts.unshift("plank_oak");
  d.last = parts[0];
  let wanted = campWoodKinds38[d.order];
  parts.every((x) => x === wanted) && (g.table += 40, g.stats.earned += 40, d.order = (d.order + 1) % campWoodKinds38.length, d.premiums++);
}
function campChairReserved38(d) {
  return d?.villageLoad?.target === "shop" ? d.villageLoad.units : 0;
}
function campSharedReceiver38(g, dest, item) {
  return dest === "@timber" && estateTimberFlexible58(estateTimberIntake(g), item) ? "@timber|plank" : dest + "|" + (["@shop", "@factory"].includes(dest) && campWoodKinds38.includes(item) ? "plank" : item);
}
function campDepotBuild38(g, wing) {
  if (!["logs", "boards"].includes(wing) || !g.isBuilt("sawmill")) return !1;
  let d = campDepotState38(g), level = d[wing], cost = [35, 80][level];
  return level >= 2 || g.coins < cost ? !1 : (g.coins -= cost, d[wing]++, g.refreshCaps(), g.estateCommitted = !0, !0);
}
function campAnnex38(wing) {
  let b = new CampTimberBatch(), roof = wing === "boards" ? "#698071" : "#63827d", trim = "#d0ae7a";
  for (let x of [-0.76, 0.76]) for (let z of [-0.51, 0.51]) {
    b.box(x, 0.095, z, 0.29, 0.19, 0.26, "#817f6a"), b.box(x, 0.71, z, 0.11, 1.18, 0.11, "#876a47");
    let dir = x < 0 ? 1 : -1;
    campCookRod35(b, [x, 0.91, z], [x + dir * 0.32, 1.2, z], 0.043, 0.052, trim, 5);
  }
  for (let z of [-0.52, 0.52]) b.box(0, 1.22, z, 1.82, 0.13, 0.12, trim);
  for (let x of [-0.35, 0.35]) b.box(x, 0.215, 0, 0.13, 0.11, 1.05, "#806044");
  for (let side of [-1, 1]) {
    b.box(side * 0.48, 1.415, 0, 1.05, 0.073, 1.43, roof, -side * 0.35);
    for (let z of [-0.69, -0.35, 0, 0.35, 0.69]) b.box(side * 0.48, 1.464, z, 1.02, 0.017, 0.022, "#90a193", -side * 0.35);
  }
  b.box(0, 1.6, 0, 0.09, 0.07, 1.5, "#aaa78f");
  let structure = b.mesh("Warehouse annex • " + wing), c = new CampTimberBatch(), ends = [];
  for (let i = 0; i < 12; i++) {
    if (wing === "logs") {
      let row = i < 5 ? 0 : i < 9 ? 1 : 2, col = i - (row === 0 ? 0 : row === 1 ? 5 : 9), x = (col - (4 - row) / 2) * 0.28, y = 0.41 + row * 0.242;
      campCookRod35(c, [x, y, -0.52], [x, y, 0.56 + i % 3 * 0.025], 0.15, 0.135, i % 2 ? "#846644" : "#997449", 9), campCookRod35(c, [x, y, 0.555 + i % 3 * 0.025], [x, y, 0.572 + i % 3 * 0.025], 0.116, 0.113, "#d7ae75", 9);
    } else {
      let x = (i % 3 - 1) * 0.45, y = 0.32 + Math.floor(i / 3) * 0.13;
      c.box(x, y, 0, 0.425, 0.084, 1.12 + i % 2 * 0.065, campWoodSwatches38[i % 4]), i % 3 === 2 && c.box(0, y + 0.057, 0.34, 1.36, 0.028, 0.07, "#816547");
    }
    ends.push(c.ps.length / 3);
  }
  let cargo = c.mesh("Warehouse stock • " + wing);
  return { structure, cargo, ends };
}
function campOpenPlankSlip59(h, g, save, returnTo, backLabel) {
  if (!g.isBuilt("sawmill")) return;
  let w = estateWords, art = campEstateIcon46, tiles = campWoodKinds38.map((id2) => '<button type="button" data-kind="' + id2 + '" class="slip59-tile" aria-pressed="false"><i class="lot58-sample" aria-hidden="true"></i><b>' + campWoodName38(id2) + "</b><output></output></button>").join(""), page = h.mountSheet("plank-slip59", art("plank"), w("Выдача досок", "Plank dispatch"), `
  <section class="slip59-stock"><header><h3>${w("На стеллаже", "On the rack")}</h3><output></output></header><div class="slip59-tiles" role="group" aria-label="${w("Показать породу", "Inspect timber")}">${tiles}</div></section>
  <section class="slip59-claims"><header><h3></h3><button type="button" class="slip59-all" hidden>${w("Все породы", "All timber")}</button></header><ul></ul></section>
  <section class="slip59-route" hidden><div class="slip59-destination">${art("cart")}<div><small>${w("Посёлочная телега", "Village wagon")}</small><h3></h3></div><b></b></div><div class="slip59-status"><span></span><time></time></div><progress max="1"></progress><button class="slip59-send" type="button"></button></section>`, "slip59-sheet"), view = { h, g, save, page, kind: "", signature: "", quote: "", mode: "", failed: 0 }, show = (id2) => {
    view.kind = id2, campPaintPlankSlip59(view);
  };
  for (let tile of page.querySelectorAll(".slip59-tile")) tile.onclick = () => show(tile.dataset.kind === view.kind ? "" : tile.dataset.kind);
  page.querySelector(".slip59-all").onclick = () => show(""), page.querySelector(".slip59-send").onclick = () => {
    if (view.mode === "walk") {
      let spot = { x: campPlankSaw50.x + 0.85, z: campPlankSaw50.z };
      if (h.campCashWalk45({ spot })) {
        let stop = new AbortController(), opts = { capture: !0, signal: stop.signal }, cancel = () => {
          stop.abort(), h.slipWalk59 = null;
        };
        document.addEventListener("pointerdown", cancel, opts), window.addEventListener("keydown", (e) => {
          ["Escape", "KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code) && cancel();
        }, opts), h.slipWalk59 = { spot, travel: g.journeyWalk, cancel, open: () => campOpenPlankSlip59(h, g, save, returnTo, backLabel) };
      } else view.failed = performance.now() + 2e3;
    } else view.mode === "dispatch" && SettlementLogic.requestBoards(g, view.quote) && save();
    page.isConnected && campPaintPlankSlip59(view);
  }, campJoineryBack50(h, page, backLabel, () => {
    h.closeSheet(), returnTo();
  }), page.refreshSlip59 = () => campPaintPlankSlip59(view), page.refreshSlip59();
}
function campPaintPlankSlip59(v) {
  let { page, g } = v, w = estateWords, put = campTownText46, art = campEstateIcon46, info = campPlankDispatch59(g), rows = info.rows, q = info.cart, sel = (k) => page.querySelector(k), tiles = page.querySelectorAll(".slip59-tile"), sum = (set, key) => set.reduce((n, r) => n + (r[key] || 0), 0);
  put(sel(".slip59-stock header output"), sum(rows, "stock"));
  for (let i = 0; i < tiles.length; i++) {
    let row = rows[i], tile = tiles[i];
    tile.setAttribute("aria-pressed", String(row.item === v.kind)), put(tile.querySelector("output"), row.stock);
  }
  let subset = v.kind ? rows.filter((r) => r.item === v.kind) : rows;
  put(sel(".slip59-claims h3"), v.kind ? campWoodName38(v.kind) : w("Распределение", "Allocation")), sel(".slip59-all").hidden = !v.kind;
  let parts = [], push = (qty, icon, label2, tone) => {
    qty > 0 && parts.push([qty, icon, label2, tone]);
  }, dispatchNames = { "@timber": ["Мебельный двор", "Timber yard"], "@shop": ["Обивщик", "Upholstery shop"], "@factory": ["Мебельный цех", "Furniture works"], "@till": ["К кассе", "Camp till"] }, assigned = /* @__PURE__ */ new Map();
  for (let row of subset) for (let [dest, n] of Object.entries(row.workerDest || {})) assigned.set(dest, (assigned.get(dest) || 0) + n);
  let named = 0;
  for (let [dest, n] of assigned) {
    let name = dispatchNames[dest] || (dest.startsWith("@store:") ? ["На склад", "To storage"] : null);
    name && (push(n, "cart", w(...name), "worker"), named += n);
  }
  push(sum(subset, "worker") - named, "cart", w("Носильщику", "Porter"), "worker"), push(sum(subset, "customer"), "kiosk", w("Покупателям", "Shop customers"), "booked"), push(sum(subset, "contract"), "sign", w("По договору", "Order reserved"), "booked");
  let home = sum(subset, "home");
  push(home, "home", w("Скамьи для дома", "Bunkhouse benches"), "booked"), push(sum(subset, "build") - home, "home", w("Для стройки", "Construction"), "booked"), parts.push([sum(subset, "free"), "plank", w("Свободно", "Free to use"), "free"]);
  let signature = JSON.stringify(parts);
  signature !== v.signature && (sel(".slip59-claims ul").innerHTML = parts.map(([n, icon, name, tone]) => '<li data-tone="' + tone + '">' + art(icon) + "<span>" + name + "</span><strong>" + n + "</strong></li>").join(""), v.signature = signature);
  let route = sel(".slip59-route"), load = q.load, active = load || q;
  if (route.hidden = !active.item, route.hidden) {
    v.mode = "";
    return;
  }
  let homeRoute = active.target === "home", status = sel(".slip59-status span"), action = sel(".slip59-send");
  put(sel(".slip59-destination h3"), homeRoute ? w("Дом бригады", "Bunkhouse") : w("Обивочная", "Upholstery shop"));
  let quantity = load ? load.units : q.units || q.need;
  put(sel(".slip59-destination>b"), campWoodName38(active.item) + (quantity ? " × " + quantity : ""));
  let timer = sel(".slip59-status time"), bar = sel(".slip59-route progress");
  if (timer.hidden = bar.hidden = !load, action.hidden = !!load || !q.need && !q.request, load) {
    put(status, w("В пути", "On the way")), put(timer, Math.ceil(load.left) + w(" с", " s")), bar.value = Math.min(1, Math.max(0, 1 - load.left / load.total)), v.mode = "";
    return;
  }
  put(status, q.request ? w("В очереди", "Queued") : q.units ? w("Готова к погрузке", "Ready to load") : q.need ? w("Ждёт свободные доски", "Waiting for free planks") : w("Груз уже назначен", "Delivery assigned")), v.mode = campVillageStation(g) ? "dispatch" : "walk", v.quote = campVillageQuote(q), action.disabled = g.heroLocked() || !!g.passenger39?.aboard;
  let label = v.mode === "walk" ? w("К месту погрузки", "Walk to the loading bay") : q.request ? w("Снять заявку", "Cancel request") : q.units ? w("Отправить телегу", "Send wagon") : w("Заказать подвоз", "Request wagon");
  put(action, performance.now() < v.failed ? w("Путь закрыт", "Route unavailable") : label);
}
function campPlankSlipEntry59(h, g, save, parent, reopen, backLabel) {
  let b = parent.querySelector(".slip59-entry");
  b && (b.innerHTML = campEstateIcon46("plank") + "<span>" + estateWords("Выдача досок", "Plank dispatch") + '</span><i aria-hidden="true">›</i>', b.onclick = () => {
    let branch = parent.dataset.ebranch || "", fromMill = parent.reopenMillRack56;
    campOpenPlankSlip59(h, g, save, () => {
      fromMill ? fromMill() : branch ? h.estate46.into(branch, reopen) : reopen();
      let entry = h.sheet?.querySelector(".slip59-entry");
      entry && requestAnimationFrame(() => {
        entry.isConnected && (entry.scrollIntoView({ block: "nearest" }), entry.focus({ preventScroll: !0 }));
      });
    }, backLabel);
  });
}
function campPlankSlipArrival59(h, g, walk, blocked) {
  let visit = h.slipWalk59;
  if (!visit) return;
  if (blocked || g.journeyWalk && g.journeyWalk !== visit.travel) {
    visit.cancel();
    return;
  }
  let hero = g.world.hero;
  if (Math.hypot(hero.x - visit.spot.x, hero.z - visit.spot.z) < 0.8 && campVillageStation(g) === "saw") {
    visit.cancel(), walk.cancel(), visit.open();
    return;
  }
  g.journeyWalk || visit.cancel();
}
var CampDepotControl38 = class {
  constructor(stage, g, hud, parent, save, blocked, walk) {
    this.g = g, this.hud = hud, this.save = save, this.stage = stage, this.blocked = blocked, this.walk = walk, this.views = {}, this.local = document.createElement("button"), this.local.type = "button", this.local.className = "cj-worksite dep38-local", this.local.innerHTML = '<i aria-hidden="true">' + it.plank + "</i><b></b>", this.local.hidden = !0, parent.appendChild(this.local), this.local.onclick = () => this.open(), hud.openTimberDepot38 = () => this.open(), this.next = 0;
  }
  open() {
    if (!this.g.isBuilt("sawmill")) return !1;
    let w = estateWords;
    this.el = this.hud.mountSheet(
      "timber-depot38",
      it.plank,
      w("Лесной склад", "Timber depot"),
      '<div class="dep38-body"><div class="dep38-wings"></div><button type="button" class="slip59-entry slip59-depot"></button><section class="dep49-receipt" hidden><i class="eh46-icon" data-eart="train" aria-hidden="true"></i><div><h3></h3><small></small></div><b></b></section><button type="button" class="dep50-orders" data-plank50-entry hidden><i class="eh46-icon" data-eart="plank" aria-hidden="true"></i><span><strong></strong><small></small></span><i class="dep50-next" aria-hidden="true">›</i></button><section class="dep38-material"><h3></h3><p></p><div></div><small></small></section><button class="dep38-unload" type="button"></button></div>',
      "dep38-sheet"
    );
    let e = this.el, g = this.g, d = campDepotState38(g);
    campPlankSlipEntry59(this.hud, g, this.save, e, () => this.open(), w("Назад на лесной склад", "Back to the timber depot"));
    for (let wing of ["logs", "boards"]) {
      let row = document.createElement("section");
      row.dataset.wing = wing, row.innerHTML = '<span aria-hidden="true"></span><div><h3></h3><p></p><progress></progress></div><button type="button"></button>';
      let art = row.querySelector("span");
      art.className = "eh46-icon", art.dataset.eart = wing === "logs" ? "log" : "plank", row.querySelector("h3").textContent = wing === "logs" ? w("Дровяной навес", "Log shelter") : w("Стеллаж досок", "Plank rack"), row.querySelector("button").onclick = () => {
        campDepotBuild38(g, wing) && this.save(), this.paint();
      }, e.querySelector(".dep38-wings").append(row);
    }
    let entry = e.querySelector("[data-plank50-entry]");
    entry.querySelector("strong").textContent = w("Доски столяру", "Planks for the joiner"), entry.onclick = () => this.hud.openJoineryPlanks50();
    let section = e.querySelector(".dep38-material");
    section.querySelector("h3").textContent = w("Древесина для мебели", "Furniture timber"), section.querySelector("p").textContent = w("Авто выбирает породу с наибольшим запасом.", "Auto selects the most plentiful timber.");
    for (let id2 of ["", ...campWoodKinds38]) {
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.wood = id2, btn.textContent = id2 ? campWoodName38(id2) : w("Авто", "Auto"), btn.onclick = () => {
        d.pick = id2, g.estateMillPlan = null, g.estateCommitted = !0, this.save(), this.paint();
      }, section.querySelector("div").append(btn);
    }
    return e.querySelector(".dep38-unload").onclick = () => {
      let h = g.world.hero;
      if (Math.hypot(h.x - campDepotGate38.x, h.z - campDepotGate38.z) > 2.3) {
        this.hud.closeSheet(), this.walk(campDepotGate38);
        return;
      }
      if (g.bag.find((k) => campWoodKinds38.includes(k) && campRiverBagSpare(g, k) > 0) && d.boards) {
        for (let kind of campWoodKinds38) {
          let n = campDepotReceive38(g, kind, campRiverBagSpare(g, kind));
          for (let i = 0; i < n; i++) g.bag.splice(g.bag.lastIndexOf(kind), 1);
        }
        this.save();
      }
      this.paint();
    }, this.paint(), !0;
  }
  paint() {
    let e = this.el;
    if (!e?.isConnected) return;
    let g = this.g, w = estateWords, d = campDepotState38(g);
    for (let row of e.querySelectorAll("[data-wing]")) {
      let k = row.dataset.wing, p = g.pads.get(k === "logs" ? "pad_wood" : "saw_out"), lvl = d[k], price = [35, 80][lvl];
      row.querySelector("p").textContent = p.stock.length + " / " + p.cap + " · " + w("секций ", "bays ") + lvl + "/2";
      let meter = row.querySelector("progress");
      meter.max = p.cap, meter.value = p.stock.length;
      let btn2 = row.querySelector("button");
      btn2.textContent = lvl === 2 ? w("Построено", "Complete") : "+12 · " + price + " " + w("мон.", "coins"), btn2.disabled = lvl === 2 || g.coins < price;
    }
    e.querySelector(".slip59-entry").hidden = !(g.timber?.level >= 2 || SettlementLogic.knownSite(g) || campPlankOpen50(g));
    let entry = e.querySelector("[data-plank50-entry]");
    if (entry.hidden = !g.joinery41?.built || !g.forestLine38?.rail, !entry.hidden) {
      let info = campPlankInfo50(g);
      entry.hidden = !info.open, info.open && campTownText46(entry.querySelector("small"), info.batch ? w("В пути · ", "En route · ") + info.batch : w("Свободно у пилы · ", "Available at the mill · ") + info.free);
    }
    let receipt = e.querySelector(".dep49-receipt"), arrival = campFreightDeliveryInfo49(g);
    receipt.hidden = !arrival.landed && !g.forestLine38?.concession40?.freight49?.total, receipt.hidden || (receipt.querySelector("h3").textContent = w("Приёмка с поезда", "Railway receiving"), receipt.querySelector("small").textContent = campFreightDeliveryCaption49(g) || w("Площадка свободна", "Platform clear"), receipt.lastElementChild.textContent = arrival.platform + " / " + arrival.capacity);
    for (let btn2 of e.querySelectorAll("[data-wood]")) btn2.setAttribute("aria-pressed", String(d.pick === btn2.dataset.wood));
    e.querySelector(".dep38-material small").textContent = w("Заказ обивщику · ", "Upholstery commission · ") + campWoodName38(campWoodKinds38[d.order]) + w(" ×2 на кресло. Премия в кассу +40.", " ×2 per chair. Till bonus +40.");
    let h = g.world.hero, near = Math.hypot(h.x - campDepotGate38.x, h.z - campDepotGate38.z) <= 2.3, btn = e.querySelector(".dep38-unload");
    btn.hidden = !d.boards, btn.disabled = near && (!g.bag.some((id2) => campWoodKinds38.includes(id2) && campRiverBagSpare(g, id2)) || g.pads.get("saw_out").stock.length >= g.pads.get("saw_out").cap), btn.textContent = near ? w("Сложить доски из рюкзака", "Unload planks from pack") : w("Подойти к приёмке", "Walk to receiving");
  }
  tick() {
    let t = performance.now() / 1e3;
    if (t < this.next) return;
    this.next = t + 0.24;
    let g = this.g, d = campDepotState38(g), h = g.world.hero;
    this.local.hidden = !g.isBuilt("sawmill") || this.blocked() || Math.hypot(h.x - campDepotGate38.x, h.z - campDepotGate38.z) > 2.6, this.local.hidden || (this.local.lastChild.textContent = estateWords("Лесной склад", "Timber depot")), this.el?.isConnected && this.paint();
    for (let [k, point] of [["logs", [-6.57, -4.25]], ["boards", [-4.66, -6.15]]])
      for (let i = 0; i < d[k]; i++) {
        let key = k + i, v = this.views[key];
        if (!v) {
          v = campAnnex38(k);
          let group = new rt();
          group.name = "Timber depot " + key, group.add(v.structure, v.cargo), group.position.set(point[0] - (k === "boards" ? 1.83 * i : 0), 0.012, point[1] + (k === "logs" ? 1.55 * i : 0)), this.stage.scene.add(group), this.views[key] = v;
        }
        let p = g.pads.get(k === "logs" ? "pad_wood" : "saw_out"), n = Math.min(12, Math.max(0, p.stock.length - i * 12));
        v.n !== n && (v.cargo.visible = !!n, v.cargo.geometry.setDrawRange(0, n ? v.ends[n - 1] : 0), v.n = n);
      }
  }
};
function campWoodCart38(g) {
  if (g.timberDepot38?.pick) return g.timberDepot38.pick;
  let p = g.pads.get("saw_out"), best = campWoodPlan38(g, "stock"), n = 0;
  for (let id2 of campWoodKinds38) {
    let spare = campRiverPile(g, p, id2);
    spare > n && (n = spare, best = id2);
  }
  return best;
}
var campChairGeo38 = /* @__PURE__ */ new WeakMap(), campChairFinish38 = /* @__PURE__ */ new WeakMap(), campChairSource38 = /* @__PURE__ */ new WeakMap();
function campTintChair38(root, item) {
  let type = campWoodKinds38.includes(item) ? item : "plank_oak";
  campChairFinish38.get(root) !== type && (campChairFinish38.set(root, type), root.traverse((mesh) => {
    if (!mesh.isMesh) return;
    let original = campChairSource38.get(mesh.geometry) || mesh.geometry, color = original.attributes.color;
    if (!color) return;
    if (type === "plank_oak") {
      mesh.geometry = original;
      return;
    }
    let variants = campChairGeo38.get(original);
    if (variants || (variants = /* @__PURE__ */ new Map(), campChairGeo38.set(original, variants)), !variants.has(type)) {
      let geom = original.clone(), dest = geom.attributes.color, gain = { plank_pine: [1.27, 1.21, 1.02], plank_birch: [1.52, 1.55, 1.41], plank_spruce: [1.06, 1.09, 0.97] }[type];
      for (let i = 0; i < color.count; i++) {
        let r = color.getX(i), g = color.getY(i), b = color.getZ(i);
        r < 0.56 && r > 0.24 && g / r > 0.6 && g / r < 0.81 && dest.setXYZ(i, r * gain[0], g * gain[1], b * gain[2]);
      }
      dest.needsUpdate = !0, campChairSource38.set(geom, original), variants.set(type, geom);
    }
    mesh.geometry = variants.get(type);
  }));
}
function campTravoisRestore(raw) {
  let owned = raw?.owned === !0, cargo = owned && Array.isArray(raw.cargo) ? raw.cargo.filter((id2) => typeof id2 == "string" && Object.hasOwn(campHuntGoods, id2)).slice(0, campTravoisCapacity) : [];
  return { owned, hitched: owned && (cargo.length > 0 || raw.hitched !== !1), cargo };
}
function campTravoisEligible(g) {
  return g.isBuilt("workbench") && (g.rifleHunt?.level >= 2 || g.rangerTasks?.claimed >= 1);
}
function campTravoisCount(g, id2) {
  return g.travois?.cargo.reduce((n, entry) => n + (entry === id2), 0) || 0;
}
function campTravoisRoom(g) {
  let sled = g.travois;
  return sled?.hitched ? campTravoisCapacity - sled.cargo.length : 0;
}
function campTravoisBuy(g) {
  let s = g.travois;
  return !s || s.owned || !campTravoisEligible(g) || !campHuntAtBench(g) || g.coins < campTravoisPrice ? !1 : (g.coins -= campTravoisPrice, s.owned = !0, s.hitched = !0, !0);
}
function campTravoisTake(g, id2) {
  let s = g.travois, free = Math.max(0, g.cap - g.bag.length - g.pending.length);
  if (!s?.hitched || !free) return 0;
  let n = 0;
  for (let i = s.cargo.length - 1; i >= 0 && n < free; i--) s.cargo[i] === id2 && (g.bag.push(s.cargo.splice(i, 1)[0]), n++);
  return n;
}
function campTravoisMarketQty(g, id2) {
  let n = campTravoisCount(g, id2);
  if (id2 !== "hide") return n;
  let ranger = g.rangerTasks, need = campHideProtected(g) + (ranger?.active && ranger.claimed === 2 && ranger.method === "hide" ? 2 - ranger.progress : 0);
  return Math.max(0, n - Math.max(0, need - g.bagCount("hide")));
}
function campTravoisPlace(g, id2, pad) {
  if (!g.travois?.hitched || !pad?.built || pad.spot.id !== campHuntGoods[id2]?.market || !pad.spot.accepts.includes(id2) || !g.onPad(pad)) return 0;
  let delivered = 0, available = campTravoisMarketQty(g, id2);
  for (; delivered < available && g.padRoom(pad, id2); ) {
    let i = g.travois.cargo.lastIndexOf(id2);
    if (i < 0) break;
    g.travois.cargo.splice(i, 1), pad.stock.push(id2), g.stats.unloads++, delivered++, g.itemSeen[id2] === void 0 && (g.itemSeen[id2] = g.time), g.events.push({ type: "toPad", pad: pad.spot.id, item: id2, fromSlot: 0, fromSled: !0, sledIndex: delivered - 1, slot: pad.stock.length - 1 });
  }
  return delivered;
}
function campTravoisPickup(g) {
  let s = g.travois;
  if (!s?.hitched || g.passenger39?.aboard || g.bag.length + g.pending.length < g.cap || s.cargo.length >= campTravoisCapacity || g.uf || g.dropT > 0) return;
  let h = g.world.hero, rad = B.drops.pickR + (g.huntFocus === "loot" ? 0.5 : 0), best = -1, score = 1 / 0, hides = campRangerNeedsHide(g) || campHideProtected(g) > g.bagCount("hide") + campTravoisCount(g, "hide");
  for (let i = 0; i < g.drops.length; i++) {
    let d3 = g.drops[i];
    if (d3.from !== "hunt" || !Object.hasOwn(campHuntGoods, d3.item) || d3.life <= 0) continue;
    let dist = Math.hypot(d3.x - h.x, d3.z - h.z);
    if (dist > rad || !campLootCanCarry52(g, d3.item)) continue;
    let rank = dist - (d3.item === "hide" && hides ? 10 : 0);
    rank < score && (score = rank, best = i);
  }
  if (best < 0) return;
  let d = g.drops.splice(best, 1)[0];
  s.cargo.push(d.item), g.stats.dropsPicked++, g.dropT = B.drops.flyGap, g.events.push({ type: "travoisPickup", drop: d, count: s.cargo.length }), g.travoisDirty = !0;
}
function campTravoisLink(g) {
  let w = estateWords, s = g.travois;
  return w("Волокуша", "Travois") + (s?.owned ? " · " + s.cargo.length + "/" + campTravoisCapacity : " · +8");
}
var campTownMillSite38 = { x: -23.65, z: -96.4 }, campTownMillOrder38 = { name: ["Цех в Ключевом бору", "Springwood plank works"], boards: 12, meals: 6 };
function campTownMillRestore38(raw) {
  let id2 = (v) => ["plank_birch", "plank_spruce", "plank_oak", "plank_pine"].includes(v), count = (v, max) => Number.isFinite(v) ? Math.min(max, Math.max(0, Math.floor(v))) : 0, items = (list) => Array.isArray(list) ? list.filter(id2).slice(0, 6) : [];
  return {
    built: raw?.built === !0,
    plan: raw?.plan === !0,
    food: count(raw?.food, 4),
    inMeal: count(raw?.inMeal, 2),
    portions: count(raw?.portions, 2),
    job: id2(raw?.job) ? raw.job : "",
    left: Number.isFinite(raw?.left) ? Math.max(0, Math.min(7, raw.left)) : 0,
    ready: items(raw?.ready),
    shipment: items(raw?.shipment),
    produced: count(raw?.produced, 1e7)
  };
}
function campTownDemand38(t) {
  return t.level === 3 && t.mill.plan && !t.mill.built ? campTownMillOrder38 : campTownProjects38[t.level];
}
function campTownMillStop38(g, place) {
  let m = g.township38?.mill;
  if (!(!m?.built || !g.forestLine38?.rail)) {
    if (place === "camp") {
      for (let i = 0; i < m.shipment.length; )
        campDepotReceive38(g, m.shipment[i], 1) ? m.shipment.splice(i, 1) : i++;
      let n = Math.min(2 - m.inMeal, 4 - m.food - m.inMeal);
      n > 0 && (m.inMeal += campYardTakeMeals38(g, n));
    } else if (place === "ridge") {
      for (m.food += m.inMeal, m.inMeal = 0, campJoineryStage41(g); m.ready.length && m.shipment.length < 6; ) m.shipment.push(m.ready.shift());
      campTownMillTick38(g, 0);
    }
  }
}
function campTownMillLogsDue38(g) {
  let m = g.township38?.mill;
  if (!m?.built) return 0;
  let shelf = Math.max(0, 6 - m.ready.length - (m.job ? 1 : 0));
  return Math.min(shelf, m.food * 2 + m.portions);
}
function campTownMillTick38(g, dt) {
  campJoineryFeed41(g);
  let m = g.township38?.mill, s = g.forestLine38;
  if (!(!m?.built || !s?.rail)) {
    if (m.job)
      m.left = Math.max(0, m.left - dt), !m.left && m.ready.length < 6 && (m.ready.push(m.job), m.job = "", m.produced++, m.produced === 1 && CampRevealQueue195.add(g, "north.boards"), g.estateCommitted = !0);
    else if (m.ready.length < 6 && s.ridge.length && (m.food || m.portions)) {
      let log = s.ridge[0], plank = "plank_" + log.slice(4);
      if (!campWoodKinds38.includes(plank)) return;
      m.portions || (m.food--, m.portions = 2), m.portions--, s.ridge.shift(), m.job = plank, m.left = 7, g.estateCommitted = !0;
    }
  }
}
function campTownMillModel38() {
  let b = new CampTimberBatch(), roof = "#49776c", trim = "#c29a67", dark = "#78583c";
  b.box(0, 0.15, 0, 5.4, 0.3, 3.24, "#a09373");
  for (let i = 0; i < 17; i++) b.box(-2.47 + i * 0.308, 0.36, 0, 0.29, 0.14, 3.11, i % 2 ? "#ae8254" : "#b48e63");
  for (let x of [-2.33, -0.12, 2.25]) for (let z of [-1.34, 1.33])
    b.box(x, 1.51, z, 0.18, 2.33, 0.18, dark), b.box(x, 2.41, z, 0.63, 0.12, 0.16, trim, x < 0 ? 0.76 : -0.76);
  for (let side of [-1, 1]) {
    let e = side * 1.8;
    for (let i = 0; i < 17; i++) {
      let x = -2.87 + i * 0.337;
      b.quad([x, 3.44, 0], [x + 0.33, 3.44, 0], [x + 0.33, 2.62, e], [x, 2.62, e], i % 4 ? roof : "#568073");
    }
    b.box(0, 2.62, e, 5.77, 0.12, 0.12, dark);
  }
  for (let i = 0; i < 8; i++) b.box(1.63, 0.57 + i * 0.22, -0.12, 1.48, 0.205, 2.5, i % 2 ? "#a97649" : "#b38255");
  b.box(1.58, 1.57, 1.145, 0.76, 0.65, 0.06, "#486b66"), b.box(1.58, 1.57, 1.18, 0.075, 0.68, 0.042, trim), b.box(1.58, 1.57, 1.182, 0.78, 0.06, 0.04, trim);
  for (let x of [-1.75, 0]) b.box(x, 0.76, 0.38, 0.32, 0.73, 0.7, dark);
  b.box(-0.88, 1.16, 0.38, 2.67, 0.13, 0.9, trim);
  for (let x of [1.08, 1.9])
    b.box(x, 0.073, 2.09, 0.13, 0.144, 0.88, "#9c7b55"), b.box(x, 0.195, 1.69, 0.093, 0.24, 0.11, "#ac8961");
  let root = new rt();
  root.name = "Springwood • plank works";
  let frame = b.mesh("Plank works • saw hall");
  root.add(frame);
  let wheel = new CampTimberBatch();
  campCookRod35(wheel, [0, 0, -0.05], [0, 0, 0.05], 0.62, 0.62, "#788881", 18);
  for (let i = 0; i < 17; i++) {
    let a = i * Math.PI * 2 / 17;
    wheel.box(Math.cos(a) * 0.627, Math.sin(a) * 0.627, 0, 0.12, 0.15, 0.07, "#b4b9a0", a);
  }
  campCookRod35(wheel, [0, 0, 0.06], [0, 0, 0.11], 0.12, 0.12, "#685943", 10);
  let saw = wheel.mesh("Plank works • mill wheel");
  saw.position.set(-0.7, 1.42, 0.38), root.add(saw);
  let boards = campJoineryBoards41(6);
  return boards.position.set(1.5, 0.144, 1.87), root.add(boards), root.position.set(-26, 0, -99), { root, saw, boards };
}
var campTownSite38 = { x: -1, z: -63 }, campTownProjects38 = [
  { name: ["Площадка артели", "Crew pavilion"], boards: 4, meals: 2 },
  { name: ["Дома у разъезда", "Junction cottages"], boards: 12, meals: 6 },
  { name: ["Торговые ряды", "Market square"], boards: 20, meals: 10 },
  { name: ["Ярмарочный заказ", "Market delivery"], boards: 3, meals: 2 }
];
function campTownRestore38(raw) {
  let cap = (x, n) => Number.isSafeInteger(x) ? Math.max(0, Math.min(n, x)) : 0, level = cap(raw?.level, 3), mill = campTownMillRestore38(raw?.mill), need = campTownDemand38({ level, mill }), stock = (r) => ({ boards: cap(r?.boards, need.boards), meals: cap(r?.meals, need.meals) });
  return {
    level,
    mill,
    paid: stock(raw?.paid),
    hand: stock(raw?.hand),
    wagon: stock(raw?.wagon),
    auto: raw?.auto === !0,
    orders: cap(raw?.orders, 1e6),
    signs: raw?.signs !== !1
  };
}
function campTownSize38(crate) {
  return crate.boards + crate.meals;
}
function campTownPack38(g, key) {
  let t = g.township38;
  if (!t || !g.isBuilt("gate_oak")) return 0;
  let crate = t[key], need = campTownDemand38(t), missing = (id2) => Math.max(0, need[id2] - t.paid[id2] - t.hand[id2] - t.wagon[id2]), boards = Math.min(4 - crate.boards, missing("boards")), total = 0;
  for (let id2 of ["plank_pine", "plank_spruce", "plank_birch", "plank_oak"]) {
    if (boards <= 0) break;
    if (key === "hand") {
      let fromBag = Math.min(boards, campRiverBagSpare(g, id2));
      for (let i = 0; i < fromBag; i++) g.bag.splice(g.bag.lastIndexOf(id2), 1);
      crate.boards += fromBag, boards -= fromBag, total += fromBag;
    }
    let n = campDepotTake38(g, id2, boards);
    crate.boards += n, boards -= n, total += n;
  }
  let meals = Math.min(2 - crate.meals, missing("meals"));
  if (meals > 0) {
    let n = campYardTakeMeals38(g, meals);
    crate.meals += n, total += n;
  }
  return total;
}
function campTownUnload38(g, key) {
  let t = g.township38, need = campTownDemand38(t), crate = t[key], n = 0;
  for (let id2 of ["boards", "meals"]) {
    let qty = Math.max(0, Math.min(crate[id2], need[id2] - t.paid[id2]));
    t.paid[id2] += qty, crate[id2] -= qty, n += qty;
  }
  return t.paid.boards >= need.boards && t.paid.meals >= need.meals && (t.paid = { boards: 0, meals: 0 }, t.level < 3 ? t.level++ : t.mill.plan && !t.mill.built ? (t.mill.built = !0, t.mill.plan = !1, CampRevealQueue195.add(g, "north.mill")) : (t.orders++, g.table += 18, g.stats.earned += 18, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time))), n;
}
function campTownTrain38(g, action) {
  let t = g.township38;
  return t ? action === "count" ? campTownSize38(t.wagon) + t.mill.inMeal + t.mill.shipment.length + (g.market40?.wagon || 0) + (g.joinery41?.mealWagon || 0) + (g.raft43?.mealWagon || 0) + (g.sloboda42?.mealWagon || 0) + (g.sloboda42?.wagon || 0) + (g.sloboda42?.contract?.out.length || 0) + (g.sloboda42?.contract?.back.length || 0) : action === "load" && t.auto && g.forestLine38?.rail ? campTownPack38(g, "wagon") : action === "unload" && campTownSize38(t.wagon) ? campTownUnload38(g, "wagon") : 0 : 0;
}
function campTownSolids38(g) {
  let t = g.township38;
  if (!t || !g.isBuilt("gate_oak")) return;
  let stage = t.level + (t.mill.built ? 1 : 0), previous = g.townSolidLevel38 || 0;
  if (stage <= previous) return;
  let solids = [[], [[-4.45, -63.9, 0.83]], [[-8.3, -66.8, 1.2], [-11.4, -64.7, 1.08]], [[-8.3, -61.95, 0.77], [-4.7, -68.6, 0.72]], [[-25, -99, 1.02], [-27.45, -98.5, 0.69]]];
  for (let i = previous + 1; i <= stage; i++) for (let [x, z, r] of solids[i]) g.world.addObstacle({ x, z, r, town38: !0 });
  g.townSolidLevel38 = stage, g.workers.estateNavKey = null;
}
function campTownAway38(g, seconds, cashClock45, provision) {
  let s = g.forestLine38, t = g.township38, a = g.yard38;
  if (seconds < 6 || !t || !s || !a || !(s.started || a.pot || a.cook || a.garden39?.beds.length || a.shop47?.auto || a.shop47 && a.shop47.phase !== "offer")) return "";
  let before = [s.delivered, t.level, t.orders, t.mill.produced, a.stock.meals];
  for (let left = Math.min(1800, seconds); left > 0; left -= 1) {
    let dt = Math.min(1, left);
    typeof campYardAway38 == "function" && campYardAway38(g, dt), provision && provision(dt), s.started && g.isBuilt("gate_oak") && campNorthMove38(g, dt), campForestTick40(g, dt, !0), campEmpireTick70(g, dt, !0), campTownMillTick38(g, dt), campJoineryTick41(g, dt, !0), campOutingTick39(g, dt), campRaftTick43(g, dt, !0), campSlobodaTick42(g, dt, !0), campBenchTick41(g, dt), g.yard38?.host && campShopFreightPorter47(g, g.yard38.porter, dt), campInnTick44(g, dt, !0), campWharfTick43(g, dt), campFairTick42(g, dt), campMarketTick40(g, dt), campFreightSawAway49(g, dt), cashClock45 && (cashClock45.elapsed += dt, cashClock45.paid += campCashTransfer45(g, dt, !0)), campTillAwayStep51(g, dt);
  }
  let parts = [], w = estateWords;
  for (let [qty, name] of [[s.delivered - before[0], w("брёвна", "logs")], [t.level - before[1], w("постройки", "buildings")], [t.orders - before[2], w("заказы", "orders")], [t.mill.produced - before[3], w("доски", "planks")], [a.stock.meals - before[4], w("обеды", "meals")]]) qty > 0 && parts.push(name + " +" + qty);
  return parts.length ? w("За время отсутствия · ", "While you were away · ") + parts.join(" · ") : "";
}
function campCraftModel38(kind, glow = !1) {
  let b = new CampTimberBatch(), dark = glow ? "#3d8d87" : "#634732", wood = glow ? "#83e6c6" : "#b87c47", cut = glow ? "#f9e8a1" : "#e5b780", board = glow ? "#b1f6ce" : "#d19f69", green = glow ? "#6bd7c4" : "#39766a", light = glow ? "#c1ffe0" : "#64917b", iron = glow ? "#61aaa3" : "#405754", cream = glow ? "#fff1ad" : "#f2d497", box = (x, y, z, w, h, d, c, r = 0) => b.box(x, y, z, w, h, d, c, r), rod = (a, c, r, s, color, n = 8) => campCookRod35(b, a, c, r, s, color, n), roof = (x, y, z, w, d, rise, col) => {
    for (let sign of [-1, 1]) {
      let e = x + sign * w / 2;
      b.quad([x, y + rise, z - d / 2], [x, y + rise, z + d / 2], [e, y, z + d / 2], [e, y, z - d / 2], col, sign > 0 ? 0.89 : 1.07), b.quad([e, y, z - d / 2], [e, y, z + d / 2], [e, y - 0.065, z + d / 2], [e, y - 0.065, z - d / 2], dark);
    }
    for (let side of [-1, 1]) b.face([x - w / 2, y, z + side * d / 2], [x + w / 2, y, z + side * d / 2], [x, y + rise, z + side * d / 2], wood);
  }, log = (x, y, z, l, r) => {
    rod([x - l * 0.5, y, z], [x + l * 0.5, y, z], r, r * 0.95, dark, 9), rod([x + l * 0.5, y, z], [x + l * 0.5 + 0.015, y, z], r * 0.88, r * 0.88, cut, 9), rod([x - l * 0.5 - 0.015, y, z], [x - l * 0.5, y, z], r * 0.87, r * 0.87, cut, 9), box(x, y + r * 0.8, z + 0.018, l * 0.83, 0.018, 0.042, wood);
  }, canopy = (x, y, z, r, h, c) => {
    for (let i = 0; i < 8; i++) {
      let az = i * Math.PI / 4, az2 = (i + 1) * Math.PI / 4;
      b.face([x, y + h, z], [x + r * Math.cos(az), y, z + r * Math.sin(az)], [x + r * Math.cos(az2), y, z + r * Math.sin(az2)], c, 0.84 + 0.17 * Math.cos(az - 0.5));
    }
  }, wheel = (x, y, z, r) => {
    rod([x, y, z - 0.055], [x, y, z + 0.055], r, r, iron, 12), rod([x, y, z + 0.056], [x, y, z + 0.067], r * 0.52, r * 0.52, wood, 9), rod([x, y, z + 0.07], [x, y, z + 0.076], r * 0.17, r * 0.17, cut, 8);
  };
  switch (kind) {
    case "tree":
      box(0, 0.31, 0, 0.19, 0.62, 0.2, dark), canopy(0, 0.33, 0, 0.53, 0.82, green), canopy(0.012, 0.7, 0, 0.4, 0.68, light), canopy(0, 1.02, 0, 0.27, 0.52, green);
      break;
    case "logs":
      log(0, 0.15, -0.15, 0.98, 0.14), log(0.07, 0.15, 0.14, 1.04, 0.145), log(-0.03, 0.41, 0.01, 0.94, 0.14);
      break;
    case "boards":
      for (let i = 0; i < 4; i++) for (let z of [-0.125, 0.125]) box(i % 2 * 0.06 - 0.02, 0.055 + i * 0.108, z, 1.03, 0.093, 0.223, i % 2 ? board : wood);
      break;
    case "chair":
      for (let x of [-0.27, 0.27]) for (let z of [-0.24, 0.24]) box(x, z < 0 ? 0.58 : 0.3, z, 0.088, z < 0 ? 1.16 : 0.6, 0.088, dark);
      for (let z of [-0.2, 0, 0.2]) box(0, 0.62, z, 0.7, 0.1, 0.186, board);
      box(0, 1.06, -0.25, 0.66, 0.16, 0.1, wood), box(0, 0.86, -0.25, 0.66, 0.105, 0.1, board);
      for (let x of [-0.27, 0.27]) box(x, 0.23, 0, 0.065, 0.065, 0.5, wood);
      break;
    case "meal":
      campCookVessel35(b, 0, 0, [[0.045, 0.04], [0.225, 0.06, wood], [0.34, 0.21, green], [0.37, 0.31, light], [0.343, 0.33, cream], [0.31, 0.26, dark], [0.01, 0.26, "#dc9948"]], 14);
      for (let [x, z] of [[-0.12, 0.04], [0.04, -0.1], [0.17, 0.07]]) box(x, 0.277, z, 0.075, 0.027, 0.06, cream);
      rod([0.17, 0.27, -0.12], [0.38, 0.55, -0.25], 0.023, 0.03, board, 6);
      break;
    case "cart":
    case "train":
      box(0, 0.32, 0, 1.08, 0.12, 0.53, dark);
      for (let x of [-0.35, 0.34]) for (let z of [-0.28, 0.28]) wheel(x, 0.19, z, 0.17);
      kind === "cart" ? (box(0, 0.48, 0, 0.96, 0.25, 0.46, wood), log(0, 0.67, 0, 0.9, 0.125)) : (rod([-0.13, 0.57, 0], [0.48, 0.57, 0], 0.2, 0.2, green, 10), box(-0.32, 0.72, 0, 0.35, 0.64, 0.44, green), box(-0.32, 0.81, 0.228, 0.23, 0.23, 0.016, cream), box(-0.32, 1.06, 0, 0.53, 0.09, 0.6, iron), rod([0.31, 0.72, 0], [0.31, 1.01, 0], 0.065, 0.095, iron));
      break;
    case "house":
      box(0, 0.04, 0, 1.16, 0.1, 0.94, iron);
      for (let j = 0; j < 5; j++) box(0, 0.17 + j * 0.16, 0, 1.02, 0.148, 0.85, j % 2 ? wood : board);
      roof(0, 0.9, 0, 1.29, 1.13, 0.4, green), box(0.18, 0.38, 0.435, 0.24, 0.64, 0.026, dark), box(-0.26, 0.51, 0.45, 0.27, 0.27, 0.04, cream), box(-0.26, 0.51, 0.474, 0.027, 0.29, 0.026, dark), box(-0.26, 0.51, 0.477, 0.29, 0.031, 0.023, dark), box(0.34, 1.18, -0.26, 0.15, 0.44, 0.17, iron);
      break;
    case "kiosk":
      for (let x of [-0.48, 0.48]) for (let z of [-0.35, 0.35]) box(x, 0.64, z, 0.07, 1.28, 0.07, dark);
      box(0, 0.38, 0, 1.12, 0.57, 0.77, green), box(0, 0.69, 0, 1.19, 0.1, 0.85, board);
      for (let i = 0; i < 6; i++) {
        let x = -0.53 + i * 0.21, col = i % 2 ? cream : "#bd7656";
        b.quad([x, 1.31, -0.5], [x + 0.208, 1.31, -0.5], [x + 0.208, 1.15, 0.53], [x, 1.15, 0.53], col), box(x + 0.105, 1.105, 0.53, 0.208, 0.1, 0.025, col);
      }
      for (let x of [-0.26, 0, 0.25]) box(x, 0.78, 0.1, 0.19, 0.12, 0.23, cut);
      break;
    case "table":
      for (let x of [-0.39, 0.39]) for (let z of [-0.24, 0.24]) box(x, 0.31, z, 0.1, 0.62, 0.1, dark);
      for (let j = 0; j < 4; j++) box(0, 0.66, -0.27 + j * 0.18, 1.18, 0.12, 0.17, board);
      for (let z of [-0.51, 0.51]) {
        box(0, 0.36, z, 1.13, 0.1, 0.17, wood);
        for (let x of [-0.36, 0.36]) box(x, 0.17, z, 0.08, 0.34, 0.09, dark);
      }
      break;
    case "mill":
      box(0, 0.14, 0, 1.15, 0.25, 0.75, wood), box(0.19, 0.62, -0.2, 0.25, 0.99, 0.14, dark), rod([0.16, 0.73, -0.04], [0.16, 0.73, 0.04], 0.31, 0.31, iron, 14);
      for (let j = 0; j < 12; j++) {
        let a = j * Math.PI / 6;
        box(0.16 + 0.305 * Math.cos(a), 0.73 + 0.305 * Math.sin(a), 0, 0.085, 0.11, 0.075, iron, a);
      }
      log(-0.18, 0.4, 0.14, 0.78, 0.115);
      break;
    case "hearth":
      for (let i = 0; i < 8; i++) {
        let a = i * Math.PI / 4;
        box(Math.cos(a) * 0.32, 0.07, Math.sin(a) * 0.32, 0.22, 0.13, 0.19, iron);
      }
      canopy(0, 0.08, 0, 0.23, 0.32, "#ed8d43"), box(0, 0.63, -0.13, 0.91, 0.067, 0.085, dark);
      for (let x of [-0.38, 0.38]) box(x, 0.32, -0.13, 0.07, 0.64, 0.07, wood);
      campCookVessel35(b, 0, 0.02, [[0.03, 0.25], [0.21, 0.34, iron], [0.24, 0.52, green], [0.21, 0.54, cream], [0.01, 0.5, wood]], 12);
      break;
    case "worker":
      for (let x of [-0.11, 0.11])
        box(x, 0.2, 0, 0.14, 0.36, 0.16, iron), box(x, 0.061, 0.045, 0.17, 0.12, 0.23, dark);
      box(0, 0.58, 0, 0.4, 0.39, 0.25, green);
      for (let x of [-0.23, 0.23]) box(x, 0.53, 0.04, 0.1, 0.31, 0.12, wood);
      box(0, 0.87, 0.02, 0.245, 0.25, 0.235, cut), box(0, 1.013, 0, 0.36, 0.055, 0.31, dark), box(0, 1.061, -0.015, 0.26, 0.1, 0.24, wood);
      break;
    case "berry":
      for (let [x, y, z] of [[-0.17, 0.16, 0], [0.15, 0.15, 0.03], [0, 0.19, -0.16], [0, 0.36, 0]]) rod([x, y - 0.07, z], [x, y + 0.08, z], 0.13, 0.1, "#a45b50", 8);
      box(0, 0.48, 0, 0.28, 0.055, 0.13, light, 0.35);
      break;
    case "tracks":
      for (let [x, z] of [[-0.17, 0.18], [0.15, -0.18]]) {
        rod([x, 0.05, z], [x, 0.1, z], 0.12, 0.13, wood, 9);
        for (let a of [-0.09, 0, 0.09]) rod([x + a, 0.052, z - 0.16], [x + a, 0.101, z - 0.16], 0.038, 0.04, cut, 7);
      }
      break;
  }
  return b;
}
var campGuideTracks38 = {
  timber: { label: ["Лес", "Timber"], art: "logs", stops: ["tree", "logs", "mill"], carry: ["logs", "logs", "boards"], captions: [
    ["Подойдите к стволу. Лесник начнёт рубить.", "Walk up to a tree to start chopping."],
    ["Отнесите брёвна на площадку со знаком склада.", "Bring the logs to the marked wood pile."],
    ["Лесопилка выпускает доски. Лесоруб сменит вас в лесу.", "The mill cuts planks. A woodcutter can take over in the forest."]
  ] },
  furniture: { label: ["Мебель", "Furniture"], art: "chair", stops: ["boards", "mill", "chair"], carry: ["boards", "boards", "chair"], captions: [
    ["Соберите доски любой доступной породы.", "Collect planks from any available tree species."],
    ["Для кресла обивщику нужны две доски и две кожи.", "Bring the upholsterer two planks and two pieces of leather."],
    ["Готовое кресло ждут на кордоне.", "Deliver the finished chair to the outpost."]
  ] },
  kitchen: { label: ["Питание", "Food"], art: "meal", stops: ["tree", "hearth", "kiosk"], carry: ["berry", "meal", "meal"], captions: [
    ["Принесите добычу или соберите ягоды.", "Bring game or gather berries."],
    ["Приготовьте обед. Позже кухней займётся повар.", "Make a meal, then hire a cook to work the kitchen."],
    ["Едят и жители, и гости. Запас блюд нужен на стройке.", "Feed residents and guests. Save some meals for construction."]
  ] },
  freight: { label: ["Грузы", "Freight"], art: "train", stops: ["logs", "cart", "house"], carry: ["logs", "cart", "train"], captions: [
    ["Отнесите первую древесину к разъезду.", "Bring your first timber to the forest junction."],
    ["Тележка свяжет делянку со складом лагеря.", "The cart carries timber from the forest to camp."],
    ["Проложите рельсы. Обратный рейс сможет везти припасы.", "Build the railway to carry town supplies on the return trip."]
  ] },
  town: { label: ["Посёлок", "Town"], art: "house", stops: ["boards", "table", "kiosk"], carry: ["boards", "meal", "train"], captions: [
    ["У платформы лагеря загрузите доски и обеды.", "Pack planks and meals at the camp platform."],
    ["Доставьте груз на площадку у северного разъезда.", "Take the supplies to the building site at the junction."],
    ["Постройте торговые ряды. Заказы ярмарки пополняют кассу.", "Build the market. Its deliveries bring money to the camp till."]
  ] }
}, campFormaThumbs62 = { logs: "assets/images/ui/img-bb4b0ace0a.webp", cart: "assets/images/ui/img-d468b0ebe8.webp" };
function campFormaArt62(id2) {
  return campFormaThumbs62[id2];
}
var campGuideSprites38 = /* @__PURE__ */ new Map();
function campGuideSprite38(id2) {
  if (campGuideSprites38.has(id2)) return campGuideSprites38.get(id2);
  let b = campCraftModel38(id2), tile = document.createElement("canvas");
  tile.width = 168, tile.height = 168;
  let c = tile.getContext("2d"), faces = [], srgb = (v) => Math.round(255 * Math.min(1, v < 31308e-7 ? v * 12.92 : 1.055 * Math.pow(Math.max(0, v), 1 / 2.4) - 0.055));
  for (let i = 0; i < b.ps.length; i += 9) {
    let points = [], xyz = [];
    for (let j = 0; j < 9; j += 3) {
      let x = b.ps[i + j], y = b.ps[i + j + 1], z = b.ps[i + j + 2];
      points.push([84 + (x * 0.88 - z * 0.48) * 73, 131 + (-y * 0.94 + x * 0.19 + z * 0.35) * 73]), xyz.push([x, y, z]);
    }
    let a = xyz[0], u = xyz[1].map((v3, k) => v3 - a[k]), v = xyz[2].map((x, k) => x - a[k]), sun = (u[1] * v[2] - u[2] * v[1]) * 0.45 + (u[2] * v[0] - u[0] * v[2]) * 0.8 + (u[0] * v[1] - u[1] * v[0]) * 0.5, gain = 0.84 + 0.16 * Math.max(-1, Math.min(1, sun / (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) || 1)));
    faces.push({ points, d: xyz.reduce((s, p) => s + p[0] * 0.48 + p[1] * 0.46 + p[2] * 0.88, 0), color: "rgb(" + b.cs.slice(i, i + 3).map((ch2) => srgb(ch2 * gain)).join(",") + ")" });
  }
  for (let f of faces.sort((a, b3) => a.d - b3.d))
    c.beginPath(), c.moveTo(...f.points[0]), c.lineTo(...f.points[1]), c.lineTo(...f.points[2]), c.closePath(), c.fillStyle = c.strokeStyle = f.color, c.lineWidth = 0.7, c.fill(), c.stroke();
  let art = campFormaArt62(id2);
  if (art) {
    let picture = new Image();
    picture.onload = () => {
      let scale = Math.min(153 / picture.naturalWidth, 114 / picture.naturalHeight), width = picture.naturalWidth * scale, height = picture.naturalHeight * scale;
      c.clearRect(0, 0, 168, 168), c.drawImage(picture, (168 - width) * 0.5, 132 - height, width, height);
    }, picture.src = art;
  }
  return campGuideSprites38.set(id2, tile), tile;
}
function campGuideFrame38(canvas, track, phase, quiet) {
  let plan = campGuideTracks38[track], c = canvas.getContext("2d"), w = 384, h = 128, step = Math.floor(phase) % 3, progress = phase - step, dpr = Math.min(2, window.devicePixelRatio || 1);
  (canvas.width !== w * dpr || canvas.height !== h * dpr) && (canvas.width = w * dpr, canvas.height = h * dpr), c.setTransform(dpr, 0, 0, dpr, 0, 0), c.clearRect(0, 0, w, h);
  let poly = (p, col) => {
    c.beginPath(), c.moveTo(...p[0]), p.slice(1).forEach((v) => c.lineTo(...v)), c.closePath(), c.fillStyle = col, c.fill();
  }, sprite = (id2, x3, y, size, f = 1) => {
    c.globalAlpha = f, c.drawImage(campGuideSprite38(id2), x3 - size * 0.5, y - size * 0.78, size, size), c.globalAlpha = 1;
  }, bg2 = c.createLinearGradient(0, 0, 0, h);
  bg2.addColorStop(0, "#bfd8c7"), bg2.addColorStop(0.7, "#e4e1b9"), bg2.addColorStop(1, "#b9c397"), c.fillStyle = bg2, c.fillRect(0, 0, w, h), c.fillStyle = "#ffe3a0", c.beginPath(), c.arc(307, 21, 12, 0, Math.PI * 2), c.fill();
  for (let j = 0; j < 2; j++) {
    let p = [[0, 80]];
    for (let i = 0; i <= 24; i++) p.push([i * 16, 38 + j * 13 + Math.sin(i * 0.65 + j) * 6 + Math.cos(i * 1.13) * 4]);
    p.push([384, 84], [0, 84]), poly(p, j ? "#98b8a6" : "#a8c5b7");
  }
  for (let i = 0; i < 34; i++) {
    let x3 = i * 12 - 2, y = 70 + Math.sin(i * 2.1) * 4, sz = 15 + i * 13 % 17;
    poly([[x3 - sz * 0.23, y], [x3, y - sz], [x3 + sz * 0.23, y]], i % 3 ? "#789b83" : "#88a88b");
  }
  poly([[-5, 86], [83, 62], [193, 72], [299, 60], [389, 69], [389, 132], [-5, 132]], "#91ac82"), poly([[-5, 105], [65, 85], [169, 91], [252, 76], [389, 84], [389, 132], [-5, 132]], "#a8b88a"), poly([[-3, 119], [67, 92], [180, 100], [273, 87], [387, 94], [387, 100], [273, 95], [181, 110], [69, 102], [-3, 128]], "#d5c397");
  let stations = [54, 185, 320], grounds = [91, 98, 88];
  if (track === "freight" || track === "town") {
    for (let i = 0; i < 32; i++) poly([[i * 14 - 7, 114], [i * 14 - 3, 111], [i * 14 + 8, 119], [i * 14 + 5, 122]], "#9c8666");
    c.fillStyle = "#718178", c.fillRect(0, 113, 384, 2), c.fillRect(0, 119, 384, 2);
  }
  for (let i = 0; i < 3; i++)
    c.fillStyle = i === step ? "#6f886877" : "#78916b44", c.beginPath(), c.ellipse(stations[i] + 3, grounds[i], i === step ? 27 : 22, 4, 0, 0, 2 * Math.PI), c.fill(), sprite(plan.stops[i], stations[i], grounds[i], plan.stops[i] === "tree" ? 101 : plan.stops[i] === "house" || plan.stops[i] === "kiosk" ? 92 : 83);
  let from = step === 0 ? 16 : stations[step - 1] + 12, to2 = stations[step] - 14, travel = Math.min(1, Math.max(0, (progress - 0.06) / 0.8)), ease = travel * travel * (3 - 2 * travel), x = from + (to2 - from) * ease, yy = 108 + Math.sin(x * 0.014) * 3, hop = quiet ? 0 : Math.abs(Math.sin(travel * Math.PI * 6)) * 1.7;
  (track === "freight" || track === "town") && step === 2 ? sprite("train", x, 118, 70) : (sprite("worker", x, yy - hop, 65), (step || progress > 0.65) && sprite(plan.carry[step], x + 8, yy - 14 - hop, 35));
}
var campHabitatLabels38 = {
  depot: ["Склад древесины", "Timber depot"],
  mill: ["Лесопилка", "Sawmill"],
  kitchen: ["Котелок", "Cookpot"],
  yard: ["Лесной двор", "Forest yard"],
  inn44: ["Лесная гостиница", "Woodland inn"],
  raft43: ["Лесосплав", "Timber rafting"],
  raftMill43: ["Водяная пилорама", "Water sawmill"],
  sloboda42: ["Хлебная слобода", "Bakery quarter"],
  joinery: ["Столярная пристройка", "Joinery workshop"],
  works: ["Цех досок", "Plank works"],
  shop: ["Кресла", "Upholstery"],
  platform: ["Платформа лагеря", "Camp platform"],
  junction: ["Лесной разъезд", "Forest junction"],
  town: ["Общая стройка", "Town works"]
};
function campTownScenery38(level) {
  let b = new CampTimberBatch(), plots = [], ink = "#59412e", wood = "#936d4a", trim = "#d6b185", iron = "#535950", stone = "#82786a", dirt = "#a99a73", box = (x, y, z, w, h, d, c, angle = 0) => b.box(x, y, z, w, h, d, c, angle), quad = (a, q, c, d, k) => b.quad(a, q, c, d, k), roof = (x, z, y, w, d, kind) => {
    let p = y + 0.7, mat = kind ? "#766e56" : "#876448", shades = kind ? ["#6b6452", "#7a7259", "#82755c"] : ["#76563f", "#88664b", "#9e7957"];
    for (let sign of [-1, 1]) {
      let e = z + sign * d * 0.5;
      quad([x - w / 2, y, e], [x + w / 2, y, e], [x + w / 2, p, z], [x - w / 2, p, z], mat);
      for (let row = 0; row < 5; row++) {
        let f = (row + 0.05) / 5, g = (row + 0.995) / 5, y02 = y + 0.054 + (p - y) * f, y12 = y + 0.025 + (p - y) * g, z02 = e + (z - e) * f, z12 = e + (z - e) * g, n = Math.ceil(w / 0.42);
        for (let k = 0; k <= n; k++) {
          let s = Math.max(0, (k - row % 2 * 0.43) / n), t = Math.min(1, (k + 1 - row % 2 * 0.43) / n);
          if (t <= s) continue;
          let a = x - w * 0.5 + s * w, c = x - w * 0.5 + t * w - 0.016;
          c <= a || quad([a, y02, z02], [c, y02, z02], [c, y12, z12], [a, y12, z12], shades[(row * 3 + k + kind) % 3]);
        }
      }
      box(x, y, e, w, 0.11, 0.085, ink);
    }
    box(x, p + 0.07, z, w + 0.06, 0.12, 0.15, "#a07a57");
  }, lantern = (x, z, post) => {
    box(x, post * 0.5, z, 0.1, post, 0.1, ink), box(x, post - 0.17, z, 0.18, 0.17, 0.18, "#e2be72"), box(x, post - 0.055, z, 0.25, 0.072, 0.24, iron);
  }, gravel = (x, z, r, n = 18) => {
    for (let i = 0; i < n; i++) {
      let a = i * 2.399, s = r * Math.sqrt((i + 0.5) / n), u = x + Math.cos(a) * s, v = z + Math.sin(a) * s * 0.73, w = 0.03 + i % 6 * 0.014;
      b.face([u - w, 0.053, v], [u, 0.081 + i % 2 * 0.015, v + w * 0.33], [u + w, 0.056, v - w * 0.31], i % 3 ? "#968565" : "#c3b997");
    }
  }, cottage = (x, z, id2) => {
    plots.push({ id: id2, x, z, w: 3.14, d: 2.92, facing: "+z" }), box(x, 0.17, z, 2.82 + 0.08, 0.3, 2.28 + 0.03, stone);
    for (let k = 0; k < 9; k++) {
      let y = 0.35 + k * 0.17;
      for (let s of [-1, 1])
        box(x, y, z + s * 2.28 / 2, 2.82, 0.159, 0.12, k % 3 ? "#a77c50" : "#98714c"), box(x + s * 2.82 / 2, y, z, 0.12, 0.159, 2.28, k % 3 ? "#a37950" : "#906c4c");
    }
    for (let sx2 of [-1, 1]) for (let sz of [-1, 1]) box(x + sx2 * 2.82 * 0.46, 1.06, z + sz * 2.28 * 0.47, 0.17, 1.57, 0.17, ink);
    box(x, 1.9 - 0.02, z, 2.82 + 0.04, 0.17, 2.28 + 0.07, wood);
    for (let s of [-1, 1]) b.face([x + s * 2.82 / 2, 1.9, z - 2.28 * 0.53], [x + s * 2.82 / 2, 1.9 + 0.66, z], [x + s * 2.82 / 2, 1.9, z + 2.28 * 0.53], wood);
    roof(x, z, 1.9, 3.13, 2.65, id2);
    let face = z + 2.28 * 0.51;
    box(x - 0.43, 0.94, face, 0.56, 1.18, 0.06, ink);
    for (let i = 0; i < 4; i++) box(x - 0.63 + i * 0.13, 0.94, face + 0.043, 0.112, 1.13, 0.045, ["#88704f", "#947954", "#987951", "#82694c"][i]);
    box(x - 0.23, 0.98, face + 0.082, 0.06, 0.065, 0.047, "#d5af69"), box(x + 0.58, 1.3, face, 0.66, 0.5, 0.085, trim), box(x + 0.58, 1.3, face + 0.049, 0.54, 0.38, 0.031, "#738581"), box(x + 0.58, 1.3, face + 0.075, 0.041, 0.4, 0.03, ink), box(x + 0.58, 1.3, face + 0.074, 0.55, 0.041, 0.03, ink), box(x - 0.43, 0.13, face + 0.21, 0.79, 0.21, 0.43, stone), box(x - 0.43, 0.25, face + 0.1, 0.73, 0.13, 0.25, trim), box(x + 0.75, 2.38, z - 0.51, 0.23, 0.58, 0.24, stone), box(x + 0.75, 2.68, z - 0.51, 0.32, 0.094, 0.32, iron);
  }, booth = (x, z, i) => {
    plots.push({ id: "stall" + i, x, z, w: 2.72, d: 1.78, facing: "-z" }), box(x, 0.15, z, 2.44, 0.26, 1.46, "#775739");
    for (let j = 0; j < 8; j++) box(x - 2.44 * 0.44 + j * 0.305, 0.285, z, 0.287, 0.06, 1.46, i % 2 ? "#bc9565" : "#ad865a");
    for (let sx2 of [-1, 1]) for (let sz of [-1, 1]) box(x + sx2 * 2.44 * 0.43, 0.92, z + sz * 1.46 * 0.43, 0.13, 1.46, 0.12, ink);
    box(x, 0.86, z - 1.46 * 0.3, 2.44 * 0.91, 0.13, 0.39, trim);
    for (let k = 0; k < 6; k++) box(x - 0.92 + k * 0.37, 0.59, z - 1.46 * 0.33, 0.34, 0.4, 0.09, k % 2 ? "#977350" : "#866044");
    for (let k = 0; k < 9; k++) box(x - 1.09 + k * 0.273, 1.57 + 0.04, z, 0.268, 0.11, 1.46 + 0.24, k % 2 ? i ? "#9d6f4d" : "#5d7c6f" : i ? "#bc8e61" : "#749486");
    box(x, 1.57 - 0.12, z - 1.46 * 0.57, 2.44 * 0.89, 0.23, 0.071, i ? "#a57550" : "#688678");
    for (let k = 0; k < 3; k++) {
      let cx2 = x - 0.74 + 0.49 * k;
      box(cx2, 0.99, z - 1.46 * 0.34, 0.28, 0.16, 0.24, ink), box(cx2, 1.08, z - 1.46 * 0.34, 0.21, 0.052, 0.18, k % 2 ? "#a39e67" : i ? "#bd9c71" : "#d3b47c");
    }
  };
  for (let [x, z] of [[-1, 0], [-3.4, 0.3], [-6.41, 0.42], [-9.7, -0.3]]) gravel(x, z, 0.66, 16);
  lantern(-1.35, -0.97, 1.28), lantern(-3.4, 1.18, 1.15), box(-1.33, 0.94, -0.97, 0.44, 0.28, 0.072, "#c5ae80");
  let wx2 = -3.65, wz = -4.04;
  if (level === 0) {
    for (let i = 0; i < 4; i++) box(wx2 + i * 0.24, 0.1, wz, 1.46, 0.12, 0.17, wood);
    for (let i = 0; i < 4; i++) box(wx2, 0.1 + i * 0.115, wz - 1, 0.83 - i * 0.04, 0.092, 1.14, i % 2 ? trim : wood);
  } else {
    plots.push({ id: "pavilion", x: wx2, z: wz, w: 2.92, d: 2.35, facing: "+z" }), box(wx2, 0.15, wz, 2.69, 0.24, 1.91, stone);
    for (let i = 0; i < 11; i++) box(wx2 - 1.24 + i * 0.25, 0.29, wz, 0.235, 0.09, 1.9, i % 3 ? "#ad8458" : "#b99062");
    for (let sx2 of [-1, 1]) for (let sz of [-1, 1])
      box(wx2 + sx2 * 1.16, 1, wz + sz * 0.81, 0.14, 1.43, 0.15, ink), box(wx2 + sx2 * 1.16, 0.26, wz + sz * 0.81, 0.24, 0.18, 0.25, stone);
    box(wx2, 1.73, wz, 2.8, 0.13, 1.87, trim), roof(wx2, wz, 1.84, 2.93, 2.15, 1), box(wx2, 0.67, wz + 0.45, 1.48, 0.12, 0.49, "#b78b59");
    for (let x of [-0.56, 0.57]) box(wx2 + x, 0.48, wz + 0.43, 0.13, 0.34, 0.39, ink);
    for (let i = 0; i < 5; i++) box(wx2 - 0.38, 0.76 + i * 0.037, wz + 0.43, 0.68, 0.035, 0.19, i % 2 ? wood : trim);
    gravel(wx2, wz + 1.48, 0.4, 13);
  }
  if (level >= 2 && (cottage(-7.4, -4.19, 0), cottage(-11.05, -4.19, 1)), level >= 3) {
    booth(-5.38, 2.68, 0), booth(-9.65, 2.68, 1), lantern(-11.1, -1.2, 1.18);
    for (let x of [-5.38, -9.65]) gravel(x, 1.39, 0.34, 10);
  }
  for (let { x, z, w, d } of plots) {
    for (let sign of [-1, 1]) gravel(x + sign * (w * 0.48), z + d * 0.4, 0.31, 8);
    for (let j = 0; j < 9; j++) {
      let u = x + (j - 4) * 0.23, v = z + Math.sign(z) * (d * 0.49 + 0.1 + 0.045 * Math.sin(j * 4.3)), h = 0.09 + 0.095 * Math.cos(j * 2.46) ** 2;
      b.face([u - 0.035, 0.037, v], [u + 0.012, 0.035, v + 0.025], [u + 0.067, h, v + 0.044], j % 2 ? "#718751" : "#82945c");
    }
  }
  let mesh = b.mesh("Junction • town works");
  return mesh.position.set(campTownSite38.x, 0, campTownSite38.z), mesh.userData.siding249 = { plots, aisle: { x0: -11.55, x1: 0, halfWidth: 0.77 }, level, triangles: b.ps.length / 9 }, mesh;
}
var CAMP_SIDING_POSTS_249 = [[-3.35, -2.28, 0.25], [-8.1, -2.45, 0.15], [-7.7, 1.25, 2.9]], CAMP_SIDING_WARDROBE_249 = [
  { label: "Yard foreman", height: 1.38, dye: { Shirt: "#b5b99b", Vest: "#526d63", Pants: "#493e31", Hat: "#586350", ClothCap: "#586350" } },
  { label: "Timber grader", height: 1.31, dye: { Shirt: "#c5a67b", Vest: "#71654b", Pants: "#525d50", Hat: "#936d49", ClothCap: "#936d49" } },
  { label: "Goods clerk", height: 1.34, dye: { Shirt: "#af924d", Vest: "#4a6757", Pants: "#56524b", Hat: "#4a7268", ClothCap: "#4a7268" } }
];
function campSidingPeople249(view, level, posts = CAMP_SIDING_POSTS_249) {
  let g = view.g, h = g.world.hero, now = g.time, sx2 = h.x - (campTownSite38.x - 5.4), sz = h.z - campTownSite38.z, state = view.sidingPeople249, radius = state?.near ? 30 : 27;
  if (!(level > 0) || sx2 * sx2 + sz * sz >= radius * radius) {
    if (state?.near) {
      state.near = !1;
      for (let c of state.actors) c && (c.root.visible = !1);
    }
    return state;
  }
  state ??= view.sidingPeople249 = { actors: [], asset: null, loading: !1, retryAt: 0, near: !1, last: now };
  let dt = state.near ? Math.max(0, Math.min(0.12, now - state.last)) : 0;
  state.near = !0, state.last = now;
  let look = a1.forester;
  if (!state.asset)
    return !state.loading && now >= state.retryAt && (state.loading = !0, Xe(look.key).then((asset) => {
      state.asset = asset;
    }).catch(() => {
      state.retryAt = g.time + 4;
    }).finally(() => {
      state.loading = !1;
    })), state;
  let still = view.quiet?.matches;
  for (let i = 0; i < CAMP_SIDING_WARDROBE_249.length; i++) {
    let c = state.actors[i], post = posts[i];
    if (level <= i || !post) {
      c && (c.root.visible = !1);
      continue;
    }
    let [dx2, dz, angle] = post, x = campTownSite38.x + dx2, z = campTownSite38.z + dz;
    if (!c) {
      let { label, height, dye } = CAMP_SIDING_WARDROBE_249[i];
      c = state.actors[i] = new _n(state.asset, { ...look.palette, ...dye }, height, !1, { hide: look.hide }), c.root.name = "Pine siding · " + label, c.root.userData.sidingResident249 = i + 1, c.root.add(ui(0.29, 0.21)), view.stage.scene.add(c.root);
    }
    let fresh = !c.root.visible || !c.sidingPose249;
    (fresh || c.root.position.x !== x || c.root.position.z !== z || c.root.rotation.y !== angle) && (c.root.position.set(x, (CAMP_TERRAIN_187.heightAt(x, z) || 0.024) + 6e-3, z), c.root.rotation.y = angle), c.root.visible = !0;
    let phase = (now + i * 5.19) % 14.75, clip = !still && phase > 8.1 && phase < 9.6 && c.has("Interact") ? "Interact" : "Idle";
    clip !== c.sidingPose249 && (c.sidingPose249 = clip, c.play(clip, fresh ? 0 : 0.22)), (!still || fresh) && c.mixer.update(fresh ? 1e-3 : dt);
  }
  return state;
}
function campDispatch39(g, track, source = "") {
  let w = estateWords, t = g.township38, n = g.forestLine38, y = g.yard38, m = t.mill, mill = g.isBuilt("sawmill"), inlet = g.pads.get("saw_in"), out = g.pads.get("saw_out"), pile = g.pads.get("pad_wood"), logs = (id2) => campNorthGoods38.has(id2), bagLogs = g.bag.filter(logs).length, freeBoards = () => campWoodKinds38.reduce((total, id2) => total + campDepotFree38(g, id2), 0), bagBoards = () => campWoodKinds38.reduce((total, id2) => total + campRiverBagSpare(g, id2), 0), node = (art, title, amount) => ({ art, title, amount: String(amount) }), route = (spot, label) => ({ action: "go", spot, label }), menu = (action, label) => ({ action, label }), stops = [], card = (stage, reason, to2) => ({ ...to2, stops, stage, reason }), journal = menu("journal", w("К цели дневника", "Open the journal")), store = menu("depot", w("К пристройкам склада", "Depot annexes")), yard = menu("yard", w("Открыть лесной двор", "Open the forest yard")), siding = menu("line", w("Открыть разъезд", "Open the siding")), fromPlan = (plan, fallback = journal) => plan?.spot ? { ...route(plan.spot, plan.label), plan } : plan?.mapleAction === "boards" ? { action: "boards", label: plan.label, quote: plan.mapleQuote } : fallback, unlock = (key, stage, reason) => card(stage, reason, fromPlan(campJourney(g, key))), unload = () => {
    if (g.bagFull() && g.bag.some((id2) => campSortOffer52(g, id2))) return route(campSortSpot52, w("К разгрузке", "Walk to receiving"));
    let at = campHuntUnload(g);
    return at ? route(at, w("Разгрузить рюкзак", "Unload the pack")) : journal;
  }, treeAction = (north = !1) => {
    if (g.bagFull()) return unload();
    let h = north ? campNorthSite38(g, "woods") : g.world.hero, best = null, dist = 1 / 0;
    for (let tree of north ? g.northTrees38 : g.trees) {
      if (tree.state !== "grown" || !g.treeOpen(tree) || !campWoodKinds38.includes("plank_" + tree.kind)) continue;
      let d = (tree.x - h.x) ** 2 + (tree.z - h.z) ** 2;
      d < dist && (dist = d, best = tree);
    }
    return best ? { ...route(best, w("К дереву", "Walk to a tree")), tree: best } : journal;
  }, timber = () => {
    let active = g.sawWorking(), at = out.spot;
    if (mill && out.stock.length >= out.cap && !active)
      return card(2, w("Выход пилы заполнен. Заберите доски или расширьте стеллаж.", "The outlet is full. Collect planks or extend the rack."), !g.bagFull() && campWoodKinds38.some((id2) => campOrderSpare(g, out, id2) > 0) ? route(at, w("Забрать доски", "Collect planks")) : store);
    if (mill && active) return card(1, w("Пила работает. Готовые доски выходят на соседний настил.", "The saw is running. Finished planks go onto the outlet deck."), route(at, w("К готовым доскам", "Visit the outlet")));
    if (bagLogs && (mill ? g.bag.some((id2) => logs(id2) && g.padRoom(inlet, id2)) : g.bag.some((id2) => logs(id2) && g.padRoom(pile, id2))))
      return card(1, mill ? w("На входе нужны брёвна из рюкзака.", "Bring the logs in your pack to the mill inlet.") : w("Покупатели берут брёвна с настила.", "Shoppers take timber from the log pile."), route(mill ? inlet.spot : pile.spot, mill ? w("Подать брёвна", "Feed the mill") : w("Отнести на склад", "Stock the pile")));
    if (!mill && (g.table || pile.stock.length || g.queue.length))
      return card(2, g.table ? w("На прилавке лежит выручка.", "The takings are waiting at the counter.") : w("Подойдите к кассе, чтобы принять оплату.", "Walk to the till to serve the customer."), route({ x: ei.playerRing[0], z: ei.playerRing[1] }, w("К кассе", "Walk to the till")));
    let action = treeAction();
    return card(0, g.bagFull() ? w("Для древесины нужно место в рюкзаке.", "Make pack space for timber.") : mill ? w("Пиле нужны брёвна. Подойдите к взрослому дереву.", "The saw needs timber. Walk up to a mature tree.") : w("Подойдите к стволу, чтобы начать рубку.", "Walk up to a trunk to start chopping."), action);
  }, mealAction = () => {
    if (!y.pot && y.stock.meals < campYardCapacity38(g) - 2 && (y.stock.meat + y.stock.berry || campDispatchIngredients39(g) || !g.bagFull())) return menu("mealGuide", y.stock.meat + y.stock.berry ? w("Сварить обед", "Cook a meal") : campDispatchIngredients39(g) ? w("Доставить и сварить", "Deliver and cook") : w("Собрать и приготовить", "Gather and cook"));
    let pack = campDispatchIngredients39(g);
    if (y.pot || y.stock.meat + y.stock.berry) return route(campYardPot38, w("К котелку двора", "Walk to the yard pot"));
    if (pack) return route(campYardSpot38, w("Сдать припасы", "Deliver ingredients"));
    if (g.bagFull()) return unload();
    let garden = typeof campGardenInfo39 == "function" ? campGardenInfo39(g) : null;
    if (garden && (garden.ripe > 0 || garden.beds > 0 && garden.automated)) return menu("garden", w("К ягодным грядкам", "Walk to the berry beds"));
    let ii2 = y.berries.indexOf(0);
    return route(campYardHedge38[ii2 < 0 ? y.berries.indexOf(Math.min(...y.berries)) : ii2], w("К черничнику", "Walk to the berry patch"));
  };
  if (track === "timber") {
    stops = mill ? [node("logs", w("В рюкзаке", "In pack"), bagLogs), node("mill", w("У пилы", "Saw inlet"), inlet.stock.length), node("boards", w("Доски", "Planks"), out.stock.length)] : [node("worker", w("В рюкзаке", "In pack"), bagLogs), node("logs", w("На складе", "Log pile"), pile.stock.length), node("kiosk", w("В кассе", "Till coins"), g.table)];
    let task = timber();
    return mill && (task.tree || task.spot === inlet.spot) && (task.action = "millGuide", task.label = w("Заготовить и распилить", "Fell and mill")), task;
  }
  if (track === "kitchen") {
    let raw = y.stock.meat + y.stock.berry, meals = y.stock.meals;
    if (stops = [node("berry", w("Припасы", "Ingredients"), raw), node("hearth", w("Готовится", "Cooking"), y.pot ? 1 : 0), node("meal", w("Обеды", "Meals"), meals)], !g.isBuilt("workbench")) return unlock("bench", 0, w("Лесной двор откроется после постройки верстака.", "Build the workbench to open the forest yard."));
    if (y.pot) {
      let yields = y.pot.item === "meat" ? 3 : 2;
      return campYardCapacity38(g) - meals < yields ? card(2, w("Кладовая полна. В котелке ждёт готовая партия.", "The pantry is full. A batch is waiting in the pot."), g.isBuilt("gate_oak") ? menu("town", w("К поставкам посёлка", "Town deliveries")) : yard) : card(1, w("Готовится ", "Cooking · ") + (y.pot.item === "meat" ? w("похлёбка", "meat stew") : w("ягодная каша", "berry porridge")) + w(". Порций в партии · ", ". Portions · ") + yields, route(campYardPot38, w("К котелку двора", "Visit the yard pot")));
    }
    if (raw && meals < campYardCapacity38(g) - 1) return card(1, y.cook ? w("Повар возьмёт следующую порцию из кладовой.", "The cook will take the next batch from the pantry.") : w("Припасы в кладовой. Подойдите к котелку, чтобы приготовить обед.", "Ingredients are in the pantry. Stand at the pot to make a meal."), mealAction());
    if (meals) return card(2, w("Обеды готовы для жителей, гостей и поставок.", "Meals are ready for residents, guests and deliveries."), g.isBuilt("gate_oak") ? menu("town", w("К поставкам посёлка", "Town deliveries")) : yard);
    let carrying = y.trip?.phase === "home" && (y.trip.load.berry || y.trip.load.meat);
    return card(0, carrying ? w("Егерь несёт припасы во двор.", "The ranger is bringing supplies back to the yard.") : w("Кладовая пуста. Двор принимает мясо и ягоды.", "The pantry is empty. The yard accepts meat and berries."), mealAction());
  }
  if (track === "furniture") {
    let d = SettlementLogic.siteState(g), done = SettlementLogic.info(g);
    if (stops = [node("boards", w("Каркас", "Frame"), (d?.oak || 0) + "/2"), node("tracks", w("Кожа", "Leather"), (d?.leather || 0) + "/2"), node("chair", w("Доставлено", "Delivered"), done.chairsDelivered || 0)], !done.houseBuilt) {
      if (!g.isBuilt("gate_spruce")) return card(0, w("Обивщик поселится у реки. Сначала откройте дорогу через ельник.", "The upholsterer lives by the river. First open the spruce route."), g.builds.get("gate_spruce")?.state === "holo" ? { action: "go", label: w("К воротам ельника", "Visit the spruce gate"), plan: { spot: Oe.gate_spruce, build: "gate_spruce" } } : journal);
      let key = RiverLogic.info(g).tablesDelivered ? "bunkhouse" : "table", plan2 = campJourney(g, key);
      return card(0, w("Обивщику нужен обставленный дом речной бригады.", "Furnish the river crew house to bring in the upholsterer."), fromPlan(plan2));
    }
    let plan = campJourney(g, "chair");
    return card(d.ready || d.carry || d.oak >= 2 && d.leather >= 2 ? 2 : d.oak < 2 ? 0 : 1, plan?.reason || w("Готовое кресло ждут на кордоне.", "The outpost is waiting for its chair."), fromPlan(plan, route(SettlementLogic.spots.shop, w("К обивщику", "Visit the upholsterer"))));
  }
  if (track === "freight") {
    let waiting = n.queue.length + n.ridge.length;
    if (stops = [node("logs", w("На погрузке", "At platforms"), waiting), node(n.rail ? "train" : "cart", w("В пути", "In transit"), n.load.length), node("mill", w("Привезено", "Delivered"), n.delivered)], !g.isBuilt("gate_oak")) return unlock("oak", 0, w("Северный разъезд откроется за воротами дубравы.", "The oak gate opens the northern siding."));
    if (n.load.length) {
      let canFeed = inlet.built && inlet.stock.length < inlet.cap - g.sawKeepFree() && n.load.some((id2) => inlet.spot.accepts.includes(id2) && g.padRoom(inlet, id2)), canStore = pile.built && pile.stock.length < pile.cap && n.load.some((id2) => campDepotPad38(g, id2) === pile), jam = !canFeed && !canStore;
      return card(jam ? 2 : 1, jam ? w("Для следующей выгрузки нужно место. Груз остаётся в транспорте.", "Make room for the next delivery. The cargo stays on board.") : w("Древесина в пути. В лагере её примут пила и склад.", "Timber is in transit to the camp mill and depot."), jam ? store : menu("passenger", w("К платформе лагеря", "Visit the camp platform")));
    }
    return waiting ? card(0, w("Груз на настиле ждёт погрузки.", "The load is waiting on the platform."), route(campNorthSite38(g, n.queue.length ? "woods" : "ridge"), w("К погрузке", "Visit the loading deck"))) : bagLogs ? card(0, w("Подойдите с брёвнами к северному настилу.", "Take the logs in your pack to the northern loading deck."), route(campNorthSite38(g, "woods"), w("Доставить брёвна", "Deliver logs"))) : n.delivered && !n.crew ? card(0, w("Первый рейс завершён. На платформе можно нанять лесоруба.", "The first delivery is complete. Hire a woodcutter at a platform."), siding) : n.crew ? card(0, w("Лесоруб готовит следующую партию на делянке.", "The woodcutter is preparing the next load."), siding) : card(0, w("Срубите дерево у разъезда для первого рейса.", "Fell a tree near the siding for the first load."), treeAction(!0));
  }
  if (track === "town") {
    if (source === "works" && m.built)
      return stops = [node("logs", w("Бор", "Ridge logs"), n.ridge.length), node("meal", w("В цеху", "Mill meals"), m.food), node("boards", w("Готово", "Finished"), m.ready.length)], m.shipment.length ? card(2, w("Поезд везёт готовые доски на склад.", "The train is taking finished planks to the depot."), store) : m.job || m.ready.length ? card(m.job ? 1 : 2, m.job ? w("Пила обрабатывает бревно.", "The saw is cutting a log.") : w("Доски ждут обратного рейса.", "Planks are waiting for the return train."), route(campTownMillSite38, w("К цеху", "Visit the works"))) : !m.food && !m.portions ? card(1, m.inMeal ? w("Обеды уже в поезде.", "The meals are on board the train.") : w("Для двух распилов цеху нужен один обед.", "The works needs one meal for two planks."), y.stock.meals ? menu("line", w("К расписанию линии", "View the freight line")) : mealAction()) : card(0, w("Обеды доставлены. Нужны брёвна с дальней делянки.", "Meals have arrived. Supply logs from the distant stand."), route(campNorthSite38(g, "ridge"), w("К дальней делянке", "Walk to Springwood")));
    let need = campTownDemand38(t), db2 = Math.max(0, need.boards - t.paid.boards - t.hand.boards - t.wagon.boards), dm2 = Math.max(0, need.meals - t.paid.meals - t.hand.meals - t.wagon.meals), boards = freeBoards() + bagBoards(), meals = y.stock.meals, load = campTownSize38(t.hand) + campTownSize38(t.wagon);
    if (stops = [node("boards", w("Свободно", "Free planks"), boards), node("meal", w("Обеды", "Meals"), meals), node("cart", w("В пути", "In transit"), load)], !g.isBuilt("gate_oak")) return unlock("oak", 0, w("Стройплощадка находится за северными воротами.", "The building site is beyond the northern gate."));
    if (campTownSize38(t.hand)) return card(2, w("Груз собран. На стройке примут ваши ящики.", "Your crates are packed. The building site is ready to receive them."), menu("deliver", w("Доставить на стройку", "Deliver to town")));
    if (db2 && boards || dm2 && meals) return card(2, t.auto ? w("Поезд заберёт свободный запас. Можно сделать ручной рейс.", "The train takes spare supplies. You can also make a hand delivery.") : w("У платформы есть припасы для следующего рейса.", "Supplies are ready for the next trip from camp."), menu("supply", w("Забрать груз у платформы", "Collect supplies at camp")));
    if (!dm2 && !db2 && campTownSize38(t.wagon)) return card(2, w("Все недостающие припасы уже в вагоне.", "All outstanding supplies are on board the train."), menu("line", w("Посмотреть рейс", "View the freight line")));
    if (dm2 && !meals) return card(1, w("Для стройки нужны обеды. В кладовой готовых блюд пока нет.", "The town needs meals. The pantry has no prepared food yet."), mealAction());
    let wood = timber();
    return (wood.tree || wood.spot === inlet.spot) && (wood.action = "millGuide", wood.label = w("Заготовить и распилить", "Fell and mill")), card(0, w("Для поставки нужны свободные доски. ", "This delivery needs unreserved planks. ") + wood.reason, wood);
  }
  return card(0, "", journal);
}
function campDispatchRun39(c, m) {
  let g = c.g, h = c.hud;
  if (m.action === "mealGuide" || m.action === "millGuide") {
    campDispatchStart39(c, m.action === "mealGuide" ? "meal" : "mill");
    return;
  }
  if (m.action === "go") {
    if (c.journal.navigateToTask(m.plan || (m.tree ? { trees: [m.tree] } : { spot: m.spot }))) {
      h.closeSheet();
      return;
    }
    c.note = estateWords("Тропа пока закрыта.", "The path is not open yet.");
  } else m.action === "boards" ? SettlementLogic.requestBoards(g, m.quote) && (c.save(), pt.play("merchant_bell", { vol: 0.6 })) : m.action === "garden" ? h.walkGarden39() : m.action === "passenger" ? h.walkForestLine38("camp") : m.action === "town" ? c.select("town") : m.action === "line" ? h.openForestLine38(c.track === "freight" ? "woods" : "camp") : m.action === "depot" ? h.openTimberDepot38() : m.action === "journal" ? c.journal.open() : m.action === "yard" ? h.openYard38() : c.perform(m.action);
  h.sheetKind === "habitat38" && c.refresh();
}
function campDispatchPaint39(c) {
  let el2 = c.view.querySelector(".ds39"), m = campDispatch39(c.g, c.track, c.source), nodes = el2.querySelectorAll("li");
  for (let i = 0; i < nodes.length; i++) {
    let li2 = nodes[i], s = m.stops[i];
    if (!s) continue;
    if (li2.dataset.art !== s.art) {
      li2.dataset.art = s.art;
      let ctx = li2.querySelector("canvas").getContext("2d");
      ctx.clearRect(0, 0, 70, 54), ctx.drawImage(campGuideSprite38(s.art), 0, 12, 168, 134, 0, 0, 70, 54);
    }
    let title = li2.querySelector("span"), value = li2.querySelector("b");
    title.textContent !== s.title && (title.textContent = s.title), value.textContent !== s.amount && (value.textContent = s.amount), li2.classList.toggle("current", i === m.stage);
  }
  let reason = el2.querySelector("p");
  reason.textContent !== m.reason && (reason.textContent = m.reason);
  let button = c.view.querySelector("[data-hg=main]");
  button.textContent !== m.label && (button.textContent = m.label), c.dispatch39 = m;
}
function campDispatchIngredients39(g) {
  let cargo = g.travois?.hitched ? campTravoisCount(g, "meat") + campTravoisCount(g, "berry") : 0;
  return campYardBagFree38(g, "berry") + campYardBagFree38(g, "meat") + cargo;
}
function campDispatchEnd39(c, message = "") {
  let run = c.workGuide39;
  run && (run.events.abort(), c.workGuide39 = null, c.g.dispatchGuide39 = !1, c.stop(), message ? (c.guideNote39 = performance.now() + 2400, c.guideChip39.textContent = message, c.guideChip39.setAttribute("aria-label", message), c.guideChip39.classList.add("done"), c.guideChip39.hidden = !1) : c.guideChip39.hidden = !0);
}
function campDispatchStart39(c, kind) {
  c.workGuide39 && campDispatchEnd39(c);
  let g = c.g, w = estateWords, run = { kind, stage: "", time: g.time, events: new AbortController(), pot: g.yard38.stock.meals, served: g.yard38.served };
  c.workGuide39 = run, g.dispatchGuide39 = !0, c.guideNote39 = 0, c.guideNext39 = 0, c.guideChip39.hidden = !1, c.guideChip39.classList.remove("done");
  let cancel = () => campDispatchEnd39(c), options = { capture: !0, signal: run.events.signal };
  document.addEventListener("pointerdown", (e) => {
    c.guideChip39.contains(e.target) || cancel();
  }, options), window.addEventListener("keydown", (e) => {
    ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "KeyW", "KeyA", "KeyS", "KeyD", "Escape"].includes(e.code) && cancel();
  }, options), c.hud.closeSheet(), campDispatchTick39(c, performance.now());
}
function campDispatchTick39(c, now) {
  let run = c.workGuide39;
  if (!run) {
    c.guideNote39 && now > c.guideNote39 && (c.guideNote39 = 0, c.guideChip39.hidden = !0);
    return;
  }
  if (now < c.guideNext39) return;
  c.guideNext39 = now + 125;
  let g = c.g, w = estateWords, a = g.yard38;
  if (c.blocked() || g.time - run.time > 105 || g.passenger39?.to) {
    campDispatchEnd39(c);
    return;
  }
  let stage, goal, tree, text;
  if (run.kind === "meal") {
    if (a.pot || a.stock.meals > run.pot || a.served > run.served) {
      campDispatchEnd39(c, w("Котелок готовит обеды ✓", "The pot is cooking ✓"));
      return;
    }
    if (a.stock.meat + a.stock.berry)
      stage = "pot", goal = campYardPot38, text = w("Котелок", "Yard pot");
    else if (campDispatchIngredients39(g))
      stage = "drop", goal = campYardSpot38, text = w("Кладовая", "Pantry");
    else {
      if (g.bagFull()) {
        campDispatchEnd39(c, w("Рюкзак полон", "Pack full"));
        return;
      }
      if (stage = "berry", text = w("Сбор ягод", "Berry picking"), !run.berry) {
        let info = typeof campGardenInfo39 == "function" ? campGardenInfo39(g) : null, i = a.berries.indexOf(0);
        run.berry = info?.ripe ? info.bedSpot : campYardHedge38[i < 0 ? a.berries.indexOf(Math.min(...a.berries)) : i];
      }
      goal = run.berry;
    }
  } else {
    if (g.sawWorking()) {
      campDispatchEnd39(c, w("Пила работает ✓", "The saw is running ✓"));
      return;
    }
    let pad = g.pads.get("saw_in");
    if (g.bag.some((id2) => campNorthGoods38.has(id2) && g.padRoom(pad, id2)))
      stage = "inlet", goal = pad.spot, text = w("Вход пилорамы", "Mill inlet");
    else {
      if (g.bagFull()) {
        campDispatchEnd39(c, w("Рюкзак полон", "Pack full"));
        return;
      }
      if (stage = "tree", text = w("Рубка", "Felling"), !run.tree) {
        let route = campDispatch39(g, "timber");
        run.tree = route.tree;
      }
      if (!run.tree) {
        campDispatchEnd39(c, w("Деревья отрастают", "Trees are regrowing"));
        return;
      }
      goal = run.tree, tree = run.tree;
    }
  }
  let h = g.world.hero, near = Math.hypot(h.x - goal.x, h.z - goal.z) < (tree ? 3.2 : 0.9);
  if (stage !== run.stage || !near && !g.journeyWalk && (!tree || tree.state === "grown") && g.time - (run.sent || 0) > 3) {
    if (!(near && !tree || c.journal.navigateToTask(tree ? { trees: [tree] } : { spot: goal }))) {
      campDispatchEnd39(c, w("Путь временно закрыт", "Route temporarily blocked"));
      return;
    }
    g.journeyWalk && (g.journeyWalk.quarry = "dispatch39"), run.stage = stage, run.sent = g.time, c.guideChip39.textContent = text + "  ×", c.guideChip39.setAttribute("aria-label", text + " · " + w("Остановить маршрут", "Stop this route"));
  }
}
var CampHabitat38 = class {
  constructor(g, hud, stage, parent, journal, save, blocked, stop) {
    Object.assign(this, { g, hud, stage, journal, save, blocked, stop }), this.signs = /* @__PURE__ */ new Map(), this.p = new T(), stage.signposts40 = this, this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.pick = document.createElement("button"), this.pick.type = "button", this.pick.className = "hg38-pick", this.pick.hidden = !0, this.pick.onclick = () => {
      this.active && this.open(this.active.track, this.active.key);
    }, parent.append(this.pick), this.guideChip39 = document.createElement("button"), this.guideChip39.type = "button", this.guideChip39.className = "ds39-guide", this.guideChip39.hidden = !0, this.guideChip39.onclick = () => {
      this.workGuide39 ? campDispatchEnd39(this) : this.guideChip39.hidden = !0;
    }, parent.append(this.guideChip39), this.track = "timber", this.next = 0, this.lastDraw = 0;
  }
  sites() {
    let g = this.g, s = SettlementLogic.spots.shop;
    return [
      { key: "depot", track: "timber", model: "logs", x: -2, z: -4.99, on: !0 },
      { key: "mill", track: "timber", model: "boards", x: -3.55, z: 6.56, on: g.isBuilt("sawmill") },
      { key: "kitchen", track: "kitchen", model: "meal", x: 1.78, z: -0.33, on: g.isBuilt("workbench") },
      { key: "yard", track: "kitchen", model: "house", x: 8.58, z: -5.3, on: g.isBuilt("workbench") },
      { key: "shop", track: "furniture", model: "chair", x: s.x + 0.82, z: s.z + 0.85, on: !!SettlementLogic.siteState(g)?.houseBuilt || SettlementLogic.info(g).houseBuilt },
      { key: "platform", track: "freight", model: "train", x: 4.56, z: -10.42, on: g.isBuilt("gate_oak") },
      { key: "junction", track: "freight", model: "cart", x: 6.91, z: -55.48, on: g.isBuilt("gate_oak") },
      { key: "inn44", track: "town", model: "innBed44", x: -24.77, z: -69.56, on: campInnOpen44(g) },
      { key: "raft43", track: "town", model: "boom43", x: -35.47, z: -92.28, on: campRaftReady43(g) },
      { key: "raftMill43", track: "town", model: "waterwheel43", x: -43.05, z: -71.73, on: !!g.raft43?.built },
      { key: "sloboda42", track: "town", model: "rye42", x: -20, z: -64.35, on: campSlobodaReady42(g) },
      { key: "joinery", track: "town", model: "join41", x: -30.68, z: -95.15, on: !!g.township38.mill.built },
      { key: "works", track: "town", model: "boards", x: campTownMillSite38.x - 0.48, z: campTownMillSite38.z + 0.12, on: !!g.township38.mill.built },
      { key: "town", track: "town", model: "house", x: -2.46, z: -62.3, on: g.isBuilt("gate_oak") }
    ];
  }
  sign(s) {
    let mesh = this.signs.get(s.key);
    if (mesh) return mesh;
    let settings = {
      depot: ["logs", 0.8, 1.25, -0.05],
      mill: ["boards", 1.02, 1.28, 0.03],
      kitchen: ["meal", 0.82, 1.08, -0.14],
      yard: ["yard", 1.02, 1.23, 0.1],
      shop: ["chair", 1.02, 1.24, -0.1],
      platform: ["train", 0.98, 1.25, 0.04],
      junction: ["cart", 1.05, 1.3, -0.09],
      works: ["boards", 1.06, 1.4, 0.04],
      inn44: ["innBed44", 1.05, 1.3, -0.025],
      raft43: ["boom43", 1.01, 1.3, -0.04],
      raftMill43: ["waterwheel43", 0.97, 1.24, 0.036],
      sloboda42: ["rye42", 1, 1.31, 0.02],
      joinery: ["join41", 1.05, 1.28, -0.12],
      town: ["house", 1.05, 1.34, -0.12]
    }, [icon, height, width, yaw] = settings[s.key];
    return mesh = campTimberSign40(icon, height, width), mesh.name = "Timber wayboard · " + s.key, mesh.position.set(s.x, 0, s.z), mesh.rotation.y = yaw, mesh.userData.habitatSign = s.key, mesh.castShadow = !0, this.stage.scene.add(mesh), this.signs.set(s.key, mesh), mesh;
  }
  signHiddenAtTap59(mesh, ray) {
    let stage = this.stage, cam = stage.camera;
    mesh.localToWorld(this.p.set(0, mesh.userData.signCenter40, mesh.userData.signZ40));
    let cast = { ray, near: cam.near, far: ray.origin.distanceTo(this.p) - 0.04 }, hits = [], test = (m) => {
      !hits.length && m.isMesh && m.material?.visible !== !1 && !(m.material?.transparent && m.material.opacity < 0.35) && m.raycast(cast, hits);
    };
    return stage.hero.root.traverseVisible(test), !hits.length && mesh.userData.habitatSign === "kitchen" && stage.camp.fire.cookIron.root.traverseVisible(test), hits.length > 0;
  }
  tapSign40(px2, py, rect, ray) {
    if (!this.g.township38?.signs || this.blocked() || this.g.passenger39?.aboard || this.g.hearthView36 || this.stage.selectCam || this.g.uf || !this.g.stats.treesCut && !this.g.stats.heroTrees && this.g.stats.firstSale < 0) return !1;
    let hero = this.g.world.hero, best = null, range = 1 / 0;
    for (let s of this.signSites40 || []) {
      let m = this.signs.get(s.key);
      if (!m?.visible || Math.hypot(s.x - hero.x, s.z - hero.z) > 7.5 || (this.p.set(s.x, m.userData.signCenter40, s.z + m.userData.signZ40).project(this.stage.camera), this.p.z < -1 || this.p.z > 1)) continue;
      let x = rect.left + (1 + this.p.x) * rect.width * 0.5, y = rect.top + (1 - this.p.y) * rect.height * 0.5, centerX = this.p.x, centerY = this.p.y;
      this.p.set(s.x + m.userData.signWidth40 * 0.5, m.userData.signCenter40 + m.userData.signHeight40 * 0.5, s.z + m.userData.signZ40 - m.userData.signWidth40 * 0.12).project(this.stage.camera);
      let rx2 = Math.max(16, Math.abs(this.p.x - centerX) * rect.width * 0.5 + 2), ry = Math.max(15, Math.abs(this.p.y - centerY) * rect.height * 0.5 + 2), dx2 = Math.abs(px2 - x) / rx2, dy = Math.abs(py - y) / ry, d = dx2 * dx2 + dy * dy;
      dx2 <= 1 && dy <= 1 && d < range && (!ray || !this.signHiddenAtTap59(m, ray)) && (range = d, best = s);
    }
    return best ? (this.open(best.track, best.key), !0) : !1;
  }
  near(spot) {
    let h = this.g.world.hero;
    return Math.hypot(h.x - spot.x, h.z - spot.z) < 2;
  }
  updateWorld(time) {
    let g = this.g, t = g.township38;
    g.isBuilt("gate_oak") && this.siteLevel !== t.level && (this.city && (this.stage.scene.remove(this.city), this.city.geometry.dispose(), this.city.material.dispose()), this.city = campTownScenery38(t.level), this.stage.scene.add(this.city), this.siteLevel = t.level);
    let floor250 = this.stage.northLine38?.land?.sidingFloor250;
    floor250?.userData.sidingLevel250 && (floor250.userData.sidingLevel250.value = t.level), campSidingPeople249(this, g.isBuilt("gate_oak") ? t.level : 0), t.mill.built && !this.plant && (this.plant = campTownMillModel38(), this.stage.scene.add(this.plant.root)), this.plant && campJoineryBoardsLoad41(this.plant.boards, t.mill.ready), this.plant && t.mill.job && !this.quiet.matches && (this.plant.saw.rotation.z = time * 4.8);
    let now = performance.now(), h = g.world.hero, hidden = this.blocked() || this.stage.selectCam || !t.signs || g.uf || g.hearthView36 || g.passenger39?.aboard || !g.stats.treesCut && !g.stats.heroTrees && g.stats.firstSale < 0;
    if (now >= (this.nextSite || 0) || this.shown40 !== t.signs) {
      this.shown40 = t.signs, this.nextSite = now + 210, this.signSites40 = this.sites(), this.active = null;
      let range = 5.75;
      for (let s3 of this.signSites40) {
        let d = Math.hypot(h.x - s3.x, h.z - s3.z), on2 = t.signs && s3.on && d < 26, board = this.signs.get(s3.key);
        on2 && !board && (board = this.sign(s3)), board && (board.visible = !!on2), on2 && d < range && (range = d, this.active = s3);
      }
    }
    if (hidden || !this.active) {
      this.pick.hidden = !0;
      return;
    }
    let s = this.active, mesh = this.signs.get(s.key);
    this.p.set(s.x, mesh.userData.signCenter40, s.z + mesh.userData.signZ40).project(this.stage.camera);
    let x = (this.p.x + 1) * 50, y = (1 - this.p.y) * 50;
    if (this.pick.hidden = x < 3 || x > 97 || y < 13 || y > 89 || this.p.z < -1 || this.p.z > 1, !this.pick.hidden) {
      let name = estateWords(...campHabitatLabels38[s.key]);
      this.pick.getAttribute("aria-label") !== name && this.pick.setAttribute("aria-label", name), this.pick.style.left = x.toFixed(2) + "%", this.pick.style.top = y.toFixed(2) + "%";
    }
  }
  packSite() {
    return campNorthSite38(this.g, "camp");
  }
  perform(action) {
    let g = this.g, t = g.township38, w = estateWords;
    if (action === "supply" || action === "deliver") {
      let loading = action === "supply", spot = loading ? this.packSite() : campTownSite38;
      if (!this.near(spot)) {
        if (this.go(spot)) {
          this.queued = action;
          return;
        }
        this.note = w("Путь пока закрыт.", "The route is still closed.");
        return;
      }
      let before = t.level, n = loading ? campTownPack38(g, "hand") : campTownUnload38(g, "hand");
      this.note = n ? loading ? w("Груз собран. Следующая остановка — стройка.", "Crates packed. Next stop is the building site.") : t.level > before ? w("Постройка готова!", "Building complete!") : w("Груз принят на разъезде.", "Supplies delivered to the junction.") : w("Пока нечего грузить. Проверьте доски и готовые блюда.", "Nothing to load yet. Check the mill and the cooked meals."), n && (pt.play(t.level > before ? "quest_complete" : "upgrade_bought"), this.save());
    } else action === "auto" && g.forestLine38?.rail ? (t.auto = !t.auto, this.save()) : action === "found" && t.level === 3 && g.forestLine38?.rail && !t.mill.built && !t.mill.plan ? (t.mill.plan = !0, this.save()) : action === "inn44" ? this.hud.openInn44() : action === "raft43" ? this.hud.openRaft43() : action === "sloboda42" ? this.hud.openSloboda42() : action === "joinery41" ? this.hud.openJoinery41() : action === "works" ? this.go(campTownMillSite38) : action === "signs" && (t.signs = !t.signs, this.save());
  }
  go(spot, tree) {
    return spot ? this.journal.navigateToTask(tree ? { trees: [tree] } : { spot }) ? (this.hud.closeSheet(), !0) : (this.note = estateWords("Тропа пока закрыта.", "This path is not open yet."), !1) : !1;
  }
  select(track, source = "") {
    this.track = track, this.source = source, this.note = "", this.lastPhase = -1, this.start = performance.now(), this.pauseAt = this.quiet.matches ? 0 : null, this.lastDraw = 0, this.view?.querySelectorAll("[data-hg-track]").forEach((b) => b.setAttribute("aria-pressed", String(track === b.dataset.hgTrack)));
  }
  nextAction() {
    let w = estateWords, g = this.g, t = g.township38;
    return this.track === "town" ? g.isBuilt("gate_oak") ? campTownSize38(t.hand) ? [w("Доставить на стройку", "Deliver to town"), "deliver"] : [w("Забрать груз у платформы", "Collect supplies at camp"), "supply"] : [w("Следующая цель дневника", "Next journal goal"), "gate"] : this.track === "freight" && !g.isBuilt("gate_oak") ? [w("Следующая цель дневника", "Next journal goal"), "journal"] : this.track === "freight" ? [w("Открыть разъезд", "Open the junction"), "line"] : this.track === "furniture" ? SettlementLogic.info(g).houseBuilt ? [w("К мастерской обивщика", "Walk to the upholsterer"), "chair"] : [w("Найти следующий участок", "Find the next site"), "journal"] : this.track === "kitchen" ? g.isBuilt("workbench") ? this.source === "kitchen" ? [w("Приготовить у костра", "Cook at the campfire"), "cook"] : [w("Открыть лесной двор", "Open the forest yard"), "yard"] : [w("К первой делянке", "Walk to the first trees"), "tree"] : this.source === "depot" && !g.isBuilt("sawmill") ? [w("Отнести брёвна на склад", "Bring logs to the pile"), "pile"] : g.isBuilt("sawmill") ? [w("Открыть склад", "Open the timber depot"), "depot"] : [w("Подойти к дереву", "Walk to a tree"), "tree"];
  }
  click(action) {
    if (action === "main") {
      let live = campDispatch39(this.g, this.track, this.source), shown = this.dispatch39;
      if (shown && (shown.action !== live.action || shown.label !== live.label || shown.quote !== live.quote)) {
        this.refresh();
        return;
      }
      campDispatchRun39(this, live);
      return;
    }
    let g = this.g, h = this.hud;
    if (action === "pause") {
      let phase = this.phase();
      this.pauseAt = this.pauseAt === null ? phase : null, this.start = performance.now() - phase * 2400;
    } else if (action === "next")
      this.pauseAt = (Math.floor(this.phase()) + 1) % 3, this.lastDraw = 0;
    else if (action === "gate" || action === "journal") {
      this.journal.open();
      return;
    } else if (action === "tree") {
      let p = g.world.hero, tree = g.nearestTree(p.x, p.z, 65);
      tree && this.go(tree, tree);
    } else if (action === "pile")
      this.go(gt.woodPad);
    else if (action === "chair")
      this.go(SettlementLogic.spots.shop);
    else if (action === "line")
      h.openForestLine38(this.source === "junction" ? "woods" : "camp");
    else if (action === "depot")
      h.openTimberDepot38();
    else if (action === "cook")
      h.openCampKitchen();
    else if (action === "forest40") {
      h.openConcession40?.();
      return;
    } else if (action === "market40") {
      h.openMarket40();
      return;
    } else action === "crew" ? this.track === "kitchen" ? h.openYard38() : h.openCampCrew() : action === "yard" ? h.openYard38() : this.perform(action);
    this.hud.sheetKind === "habitat38" && this.refresh();
  }
  phase() {
    return this.pauseAt === null ? (performance.now() - this.start) / 2400 % 3 : this.pauseAt;
  }
  open(track = "timber", source = "") {
    if (source === "inn44" && this.hud.openInn44) {
      this.hud.openInn44();
      return;
    }
    if ((source === "raft43" || source === "raftMill43") && this.hud.openRaft43) {
      this.hud.openRaft43();
      return;
    }
    if (source === "sloboda42" && this.hud.openSloboda42) {
      this.hud.openSloboda42();
      return;
    }
    if (source === "joinery" && this.hud.openJoinery41) {
      this.hud.openJoinery41();
      return;
    }
    let w = estateWords;
    this.stop(), this.select(track, source);
    let wrap = this.hud.mountSheet(
      "habitat38",
      campJournalIcon,
      w("Путеводитель", "Estate guide"),
      '<nav class="hg38-tabs"></nav><div class="hg38-film"><canvas aria-hidden="true"></canvas><div class="hg38-play"><button type="button" data-hg="pause"></button><button type="button" data-hg="next">›</button></div></div><div class="hg38-caption"><b></b><span></span></div><div class="hg38-dots" aria-hidden="true"><i></i><i></i><i></i></div><div class="ds39"><ol aria-label="' + w("Движение припасов", "Supply flow") + '"><li><canvas width="70" height="54" aria-hidden="true"></canvas><span></span><b></b></li><li><canvas width="70" height="54" aria-hidden="true"></canvas><span></span><b></b></li><li><canvas width="70" height="54" aria-hidden="true"></canvas><span></span><b></b></li></ol><p></p></div><section class="hg38-project" hidden><div class="hg38-heading"><small></small><strong></strong></div><div class="hg38-meters"><div><span></span><b></b><progress></progress></div><div><span></span><b></b><progress></progress></div></div><p></p><div class="hg38-works" hidden><small></small><button type="button" data-hg="found"></button><button type="button" data-hg="joinery41" hidden></button></div></section><div class="hg38-actions"><button type="button" data-hg="main"></button><button type="button" data-hg="crew" hidden></button><button type="button" data-hg="auto" hidden></button></div><p class="hg38-note" role="status" hidden></p><button type="button" class="hg38-signs" data-hg="signs"></button>',
      "hg38-sheet"
    );
    this.view = wrap;
    let inn = document.createElement("button");
    inn.type = "button", inn.className = "inn44-entry", inn.dataset.hg = "inn44", inn.hidden = !0, wrap.querySelector(".hg38-project").prepend(inn);
    let raft = document.createElement("button");
    raft.type = "button", raft.className = "rf43-entry", raft.dataset.hg = "raft43", raft.hidden = !0, wrap.querySelector(".hg38-project").prepend(raft);
    let bread = document.createElement("button");
    bread.type = "button", bread.className = "sl42-entry", bread.dataset.hg = "sloboda42", bread.hidden = !0, wrap.querySelector(".hg38-project").prepend(bread);
    let market = document.createElement("button");
    market.className = "mk40-open", market.type = "button", market.dataset.hg = "market40", wrap.querySelector(".hg38-project").append(market);
    let forest = document.createElement("button");
    forest.className = "mk40-forest", forest.type = "button", forest.dataset.hg = "forest40";
    let film = wrap.querySelector(".hg38-film");
    film.after(forest), film.before(wrap.querySelector(".ds39"), wrap.querySelector(".hg38-actions"), wrap.querySelector(".hg38-project"));
    let nav = wrap.querySelector(".hg38-tabs");
    nav.setAttribute("aria-label", w("Занятия", "Activities"));
    for (let [id2, line] of Object.entries(campGuideTracks38)) {
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.hgTrack = id2, btn.setAttribute("aria-pressed", String(id2 === track));
      let img = document.createElement("canvas");
      img.width = 70, img.height = 54, img.setAttribute("aria-hidden", "true"), img.getContext("2d").drawImage(campGuideSprite38(line.art), 0, 12, 168, 134, 0, 0, 70, 54);
      let span = document.createElement("span");
      span.textContent = w(...line.label), btn.append(img, span), nav.append(btn);
    }
    wrap.addEventListener("click", (ev) => {
      let btn = ev.target.closest("[data-hg],[data-hg-track]");
      btn && (btn.dataset.hgTrack ? (this.select(btn.dataset.hgTrack), this.refresh()) : this.click(btn.dataset.hg));
    }), this.refresh();
  }
  refresh() {
    let root = this.view, g = this.g, t = g.township38, w = estateWords, project = campTownDemand38(t), q = (s) => root.querySelector(s), set = (e, v) => {
      e.textContent !== v && (e.textContent = v);
    }, town = this.track === "town", rail = !!g.forestLine38?.rail;
    q(".hg38-project").hidden = !town;
    let inn = q(".inn44-entry");
    inn.hidden = !town || !campInnOpen44(g), inn.hidden || set(inn, w("Лесная гостиница", "Woodland inn") + (g.inn44.rooms ? " · " + g.inn44.rooms + "/3" : w(" · к стройке", " · worksite")));
    let raft = q(".rf43-entry");
    raft.hidden = !town || !campRaftReady43(g), raft.hidden || set(raft, w("Лесосплав", "Timber rafting") + (g.raft43.built ? "" : w(" · к стройке", " · worksite")));
    let bread = q(".sl42-entry");
    bread.hidden = !town || !campSlobodaReady42(g), bread.hidden || set(bread, w("Хлебная слобода", "Bakers’ hamlet") + (g.sloboda42.houses ? " · " + g.sloboda42.people.length + "/" + g.sloboda42.houses : w(" · к стройке", " · worksite")));
    let forest = q(".mk40-forest");
    forest.hidden = this.track !== "timber" || !rail, forest.hidden || set(forest, w("Дальний бор", "Far Forest") + " · " + (g.forestLine38.concession40?.open ? w("к делянкам", "visit woodlots") : w("к лесным весам", "visit the scales")));
    let market = q(".mk40-open");
    if (market.hidden = !town || !campMarketOpen40(g), market.hidden || set(market, w("Торговые ряды", "Market square") + " · " + g.market40.trades), town) {
      set(q(".hg38-heading small"), t.mill.plan ? w("Стройка в бору", "Springwood site") : t.level < 3 ? w("Общая стройка", "Town works") + " · " + (t.level + 1) + "/3" : w("Рынок открыт", "Market open") + " · " + t.orders), set(q(".hg38-heading strong"), w(...project.name));
      let material = [w("Доски", "Planks"), w("Обеды", "Meals")];
      root.querySelectorAll(".hg38-meters>div").forEach((cell, i) => {
        let id2 = i ? "meals" : "boards";
        set(cell.querySelector("span"), material[i]), set(cell.querySelector("b"), t.paid[id2] + " / " + project[id2]);
        let bar = cell.querySelector("progress");
        bar.max = project[id2], bar.value = t.paid[id2];
      });
      let brief = (c) => w("доски ", "planks ") + c.boards + " · " + w("обеды ", "meals ") + c.meals;
      set(q(".hg38-project p"), g.isBuilt("gate_oak") ? campTownSize38(t.hand) ? w("Ваш груз · ", "Your crates · ") + brief(t.hand) : campTownSize38(t.wagon) ? w("В вагоне · ", "On the train · ") + brief(t.wagon) : t.level === 3 && !t.mill.plan ? w("Ярмарка платит в кассу 18 монет за поставку.", "The market pays 18 coins to the till per delivery.") : w("У лагеря доступно · ", "Available at camp · ") + brief({ boards: campWoodKinds38.reduce((n, id2) => n + campDepotFree38(g, id2) + campRiverBagSpare(g, id2), 0), meals: g.yard38.stock.meals }) : w("Площадка откроется за воротами дубравы.", "Open the oak gate to reach the building site."));
      let works = q(".hg38-works");
      works.hidden = t.level !== 3 || !rail;
      let joinery = works.querySelector("[data-hg=joinery41]");
      joinery.hidden = !t.mill.built, set(joinery, w("Столярная пристройка", "Joinery workshop"));
      let wb2 = works.querySelector("button");
      wb2.hidden = t.mill.plan, wb2.dataset.hg = t.mill.built ? "works" : "found", set(wb2, t.mill.built ? w("К цеху", "Visit the works") : w("Заложить цех", "Start the works")), set(works.querySelector("small"), t.mill.built ? w("Выпущено досок · ", "Planks milled · ") + t.mill.produced : t.mill.plan ? w("Следующие поставки идут на постройку цеха.", "Upcoming deliveries are reserved for the works.") : w("Цех в бору · 12 досок и 6 обедов", "Springwood works · 12 planks and 6 meals"));
    }
    campDispatchPaint39(this);
    let crew = q("[data-hg=crew]");
    crew.hidden = !(this.track === "timber" && g.isBuilt("sawmill") || this.track === "kitchen" && this.source === "kitchen" && g.isBuilt("workbench")), crew.hidden || set(crew, this.track === "kitchen" ? w("Лесной двор", "Forest yard") : w("К артели", "Camp crew"));
    let auto = q("[data-hg=auto]");
    auto.hidden = !town || !rail, auto.setAttribute("aria-pressed", String(t.auto)), set(auto, t.auto ? w("Поезд везёт припасы ✓", "Train supplies town ✓") : w("Поручить поезду", "Assign to train"));
    let signs = q("[data-hg=signs]");
    signs.setAttribute("aria-pressed", String(t.signs)), set(signs, t.signs ? w("Таблички у зданий включены", "Timber signs on") : w("Таблички у зданий выключены", "Timber signs off"));
    let note = q(".hg38-note");
    note.hidden = !this.note, this.note && set(note, this.note), this.frame();
  }
  frame() {
    let root = this.view, w = estateWords, phase = this.phase(), step = Math.floor(phase), plan = campGuideTracks38[this.track], play = root.querySelector("[data-hg=pause]");
    play.textContent = this.pauseAt === null ? "Ⅱ" : "▷", play.setAttribute("aria-label", this.pauseAt === null ? w("Остановить показ", "Pause demonstration") : w("Воспроизвести", "Play demonstration")), root.querySelector("[data-hg=next]").setAttribute("aria-label", w("Следующий шаг", "Next step")), step !== this.lastPhase && (this.lastPhase = step, root.querySelector(".hg38-caption b").textContent = step + 1 + "/3", root.querySelector(".hg38-caption span").textContent = w(...plan.captions[step]), root.querySelectorAll(".hg38-dots i").forEach((e, i) => e.classList.toggle("on", i === step))), campGuideFrame38(root.querySelector(".hg38-film canvas"), this.track, phase, this.quiet.matches);
  }
  tick(now) {
    if (campDispatchTick39(this, now), this.hud.sheetKind === "habitat38" && this.hud.sheetOpen)
      now >= this.next ? (this.next = now + 600, this.refresh()) : this.pauseAt === null && now - this.lastDraw > 85 && (this.lastDraw = now, this.frame());
    else if (this.queued && !this.blocked()) {
      let action = this.queued, spot = action === "supply" ? this.packSite() : campTownSite38;
      this.near(spot) ? (this.queued = null, this.open("town"), this.perform(action), this.refresh()) : this.g.journeyWalk || (this.queued = null);
    }
  }
}, campAvenueLots48 = [1, 3, 6], campAvenueSites48 = [{ x: -2.1, z: -60.3 }, { x: 0.3, z: -64.4 }, { x: -1.65, z: -66.42 }], campAvenueJunction48 = { x: 3.43, z: -58.52 }, campAvenueRidge48 = { x: -17.84, z: -88.3 }, campAvenuePhases48 = ["atTown", "up", "toBeds", "toRidge", "waitRidge", "down", "toSite", "plant", "toTown"];
function campAvenueRestore48(raw) {
  let r = raw || {}, kinds = Array.isArray(r.kinds) ? r.kinds.slice(0, 3).filter((k) => campForestKinds40.includes(k)) : [], planted = campForestInt40(r.planted, kinds.length), age = Array.from({ length: planted }, (_, i) => campForestLimit40(r.age?.[i], 80)), person = campMarketPerson40(r.worker || {}, campAvenueJunction48), phase = campAvenuePhases48.includes(r.phase) ? r.phase : "atTown";
  return planted === kinds.length && phase !== "toTown" && (phase = "atTown"), { kinds, planted, age, phase, worker: person, work: campForestLimit40(r.work, 3.2), visits: campForestInt40(r.visits, 1e8), tips: campForestInt40(r.tips, 6e8) };
}
function campAvenueInfo48(g) {
  let a = g.outings39?.avenue48;
  return { planted: a?.planted || 0, reserved: a?.kinds.length || 0, phase: a?.phase || "atTown", visits: a?.visits || 0, tips: a?.tips || 0 };
}
function campAvenueCut48(g, kind, lot) {
  let a = g.outings39?.avenue48;
  !a || campAvenueLots48[a.kinds.length] !== lot || !campForestKinds40.includes(kind) || (a.kinds.push(kind), g.estateCommitted = !0);
}
function campAvenueLeg48(g, a, phase, dock) {
  a.phase = phase, dock && (Object.assign(a.worker, dock), a.worker.walking = !1, delete a.worker._path, delete a.worker._nav), g.estateCommitted = !0;
}
function campAvenueRail48(g, stop) {
  let a = g.outings39?.avenue48;
  !a || !g.forestLine38?.rail || a.planted >= a.kinds.length || (a.phase === "atTown" && stop === "woods" ? campAvenueLeg48(g, a, "up") : a.phase === "up" && stop === "ridge" ? campAvenueLeg48(g, a, "toBeds", campAvenueRidge48) : a.phase === "waitRidge" && stop === "ridge" ? campAvenueLeg48(g, a, "down") : a.phase === "down" && stop === "return" && campAvenueLeg48(g, a, "toSite", campAvenueJunction48));
}
function campAvenueTick48(g, dt) {
  let a = g.outings39?.avenue48;
  if (!a?.kinds.length || dt <= 0) return;
  for (let i = g.avenueSolids48 || 0; i < a.planted; i++) {
    let site2 = campAvenueSites48[i];
    g.world.addObstacle({ x: site2.x, z: site2.z, r: 0.3, avenue48: !0 }), g.avenueSolids48 = i + 1, g.workers.estateNavKey = null;
  }
  for (let i = 0; i < a.planted; i++) a.age[i] = Math.min(80, a.age[i] + dt);
  if (a.phase === "atTown" || a.phase === "up" || a.phase === "down" || a.phase === "waitRidge") return;
  let w = a.worker, site = campAvenueSites48[a.planted];
  a.phase === "toBeds" ? campYardWalk38(g, w, campNurseryGate48, dt, 2.9, 0.72) && campAvenueLeg48(g, a, "toRidge") : a.phase === "toRidge" ? campYardWalk38(g, w, campAvenueRidge48, dt, 2.65, 0.7) && campAvenueLeg48(g, a, "waitRidge") : a.phase === "toSite" && site ? campYardWalk38(g, w, { x: site.x + 0.55, z: site.z + 0.45 }, dt, 2.55, 0.38) && (w.rot = Math.atan2(site.x - w.x, site.z - w.z), w.walking = !1, a.work = 3.2, campAvenueLeg48(g, a, "plant")) : a.phase === "plant" && site ? (a.work = Math.max(0, a.work - dt), a.work || (a.planted++, a.age.push(0), campAvenueLeg48(g, a, "toTown"))) : a.phase === "toTown" && campYardWalk38(g, w, campAvenueJunction48, dt, 2.8, 0.62) && campAvenueLeg48(g, a, "atTown");
}
function campAvenueCaption48(g) {
  let info = campAvenueInfo48(g), w = estateWords;
  return info.reserved ? info.planted < info.reserved ? ["toRidge", "waitRidge"].includes(info.phase) ? w("Саженец к поезду", "Taking a sapling to the train") : info.phase === "down" ? w("Саженец в поезде", "Sapling on the train") : ["toSite", "plant"].includes(info.phase) ? w("Садовник на разъезде", "Gardener at the junction") : w("Саженец ждёт садовника", "Sapling ready for pickup") : info.planted === 3 ? w("Аллея · +6 с гостя", "Garden walk · +6 per guest") : w("Следующий саженец · урожай ", "Next sapling · harvest ") + campAvenueLots48[info.planted] : w("После первого урожая", "After the first harvest");
}
function campAvenueGuests48(g, party) {
  let a = g.outings39.avenue48, amount = a.planted * 2 * party.size;
  a.visits += party.size, a.tips += amount, g.table += amount, g.stats.earned += amount, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time);
  for (let [i, p] of party.people.entries()) {
    let s = campAvenueSites48[Math.min(i, a.planted - 1)];
    p.rot = Math.atan2(s.x - p.x, s.z - p.z), p.walking = !1;
  }
  party.phase = "avenuePause48", party.pause = 3.4, g.estateCommitted = !0;
}
function campAvenueWalkingSpot48(g, i) {
  let site = campAvenueSites48[Math.min(i, Math.max(0, g.outings39.avenue48.planted - 1))];
  return { x: site.x + 1.12, z: site.z + 0.4 - i * 0.65 };
}
var campBrowseDuration57 = 12, campBrowsePads57 = ["pad_wool", "spin_out", "lodge_out", "jam_out", "pad_berry", "tan_out"];
function campBrowseSpot57(s, i) {
  let dx2 = s.sx - s.x, dz = s.sz - s.z, n = Math.hypot(dx2, dz) || 1, side = i ? 0.77 : -0.77;
  return { x: s.sx + (0.25 * dx2 + side * dz) / n, z: s.sz + (0.25 * dz - side * dx2) / n };
}
function campBrowsePad57(g, t) {
  let nav = estateWorkerNav(g.workers), candidates = campBrowsePads57.map((id2) => g.pads.get(id2)).filter((p) => p?.built), best = "pad_wood", bestTime = campBrowseDuration57 - 1.4;
  for (let pad of candidates) {
    let seconds = 0;
    for (let i = 0; i < t.people.length; i++) {
      let p = t.people[i], dst = campBrowseSpot57(pad.spot, i), cell = nav.nearestFree(nav.ci(dst.x), nav.cj(dst.z)), [x, z] = nav.center(...cell), speed = i ? 2.03 : 2.22;
      if (Math.hypot(p.x - x, p.z - z) / speed >= bestTime) {
        seconds = 1 / 0;
        break;
      }
      if (Math.hypot(p.x - x, p.z - z) < 0.34) continue;
      let path = nav.path(p.x, p.z, x, z);
      if (!path.length) {
        seconds = 1 / 0;
        break;
      }
      let px2 = p.x, pz = p.z, length = 0;
      for (let [nx2, nz] of path)
        length += Math.hypot(nx2 - px2, nz - pz), px2 = nx2, pz = nz;
      seconds = Math.max(seconds, length / speed);
    }
    seconds < bestTime && (bestTime = seconds, best = pad.spot.id);
  }
  return best;
}
function campStartMarketVisit57(g, t) {
  if (!campGuestMarket51(g, t)) {
    if (!g.isBuilt("cashier_hire")) {
      campOutingLeg39(t, "toPlatform");
      return;
    }
    campOutingLeg39(t, "browse57"), t.browseLeft57 = campBrowseDuration57, t.browseScan57 = 0.7, t.browsePad57 = campBrowsePad57(g, t);
  }
}
function campBrowseTick57(g, t, dt) {
  g.pads.get(t.browsePad57)?.built || (t.browsePad57 = campBrowsePad57(g, t));
  let stall = g.pads.get(t.browsePad57).spot;
  for (let i = 0; i < t.people.length; i++) {
    let walker = t.people[i];
    !walker.arrived && campYardWalk38(g, walker, campBrowseSpot57(stall, i), dt, i ? 2.03 : 2.22, 0.34) && (walker.arrived = !0, walker.walking = !1, walker.rot = Math.atan2(stall.x - walker.x, stall.z - walker.z));
  }
  if (t.browseLeft57 = Math.max(0, t.browseLeft57 - dt), t.browseScan57 = (t.browseScan57 || 0) - dt, t.browseLeft57 <= 0) {
    t.marketMiss57 = !0, campOutingLeg39(t, "toPlatform"), g.estateCommitted = !0;
    return;
  }
  t.browseScan57 <= 0 && (t.browseScan57 = 0.7, campGuestMarket51(g, t) && (g.estateCommitted = !0));
}
function campMarketVisit57(g) {
  let t = g.outings39?.trip, buyer = campCurrentShopper51(g), state = "none", item = null, left = 0;
  return t?.purchase51 ? (state = "bought", item = t.purchase51.item) : t?.phase === "browse57" ? (state = "browse", left = Math.ceil(t.browseLeft57)) : buyer ? (item = buyer.want, buyer.state === "queue" || buyer.after === "queue" ? state = "checkout" : buyer.changed57 && buyer.state === "walk" ? state = "reroute" : state = "shopping") : t?.marketMiss57 && (state = "empty"), { state, item, left, buyer: buyer || null };
}
function campMarketSlot57(g, buyer, pad) {
  let older = 0;
  for (let other of g.customers)
    (other.ticket57 || other.id) < (buyer.ticket57 || buyer.id) && other.pad === buyer.pad && other.want === buyer.want && (other.state === "take" || other.state === "walk" && other.after === "take") && (older += Math.max(0, other.n - other.got.length));
  for (let slot = pad.stock.length - 1; slot >= 0; slot--)
    if (pad.stock[slot] === buyer.want) {
      if (older === 0) return slot;
      older--;
    }
  return -1;
}
function campMarketPath57(g, person, pad) {
  let nav = estateWorkerNav(g.workers), spot = pad.spot, [i, j] = nav.nearestFree(nav.ci(spot.sx), nav.cj(spot.sz)), [x, z] = nav.center(i, j);
  return Math.hypot(person.x - x, person.z - z) < 0.34 ? [[x, z]] : nav.path(person.x, person.z, x, z);
}
function campMarketFamily57(item) {
  return item.startsWith("log_") ? "log" : item.startsWith("plank_") ? "plank" : Ls[item]?.cat;
}
function campMarketReroute57(g, c) {
  if (c.changed57 || c.got.length || c.waitT < (c.nextSearch57 || 2)) return !1;
  c.nextSearch57 = c.waitT + 0.8;
  let family = campMarketFamily57(c.want), offers = campRetailOffers51(g).filter(({ pad, item }) => !(pad.spot.id === c.pad && item === c.want) && (c.outing51 ? campGuestGoods51.includes(item) : campMarketFamily57(item) === family)), distance = (pad) => Math.hypot(c.x - pad.spot.sx, c.z - pad.spot.sz);
  offers.sort((a, b) => +(b.item === c.want) - +(a.item === c.want) || distance(a.pad) - distance(b.pad));
  for (let { pad, item, free } of offers) {
    let path = campMarketPath57(g, c, pad);
    if (path.length)
      return c.pad = pad.spot.id, c.want = item, c.n = Math.min(c.n, free), c.changed57 = !0, c.ticket57 = g.nextCustId++, c.state = "walk", c.after = "take", c.moving = !0, c.path = path, c.mood = "", c.waitT = 0, c.serveT = 0, g.estateCommitted = !0, !0;
  }
  return !1;
}
function campOutputSlot57(g, pad) {
  let seen = /* @__PURE__ */ new Set(), source = pad.spot.id;
  if (source === "saw_out" && g.campOrders?.active) {
    for (let id2 of Object.keys(campOrderActive(g).goods))
      if (campWoodKinds38.includes(id2) && campOrderOutputRule(g, pad, id2)) return pad.stock.lastIndexOf(id2);
  }
  let claims = null;
  for (let slot = pad.stock.length - 1; slot >= 0; slot--) {
    let item = pad.stock[slot];
    if (seen.has(item)) continue;
    if (seen.add(item), pad.spot.trap) {
      if (campLootCanCarry52(g, item)) return slot;
      continue;
    }
    let rule = g.campOrders?.active && source === "saw_out" ? campOrderOutputRule(g, pad, item) : null, clear230 = source === "saw_out" && !g.campOrders?.active && g.estateLessonKey === "firstCrew91" && g.estateLessonTarget?.id === "saw_out" && pad.stock.length >= pad.cap && !g.sawWorking();
    if (!(rule ?? g.itemWanted(item)) && !(clear230 && CampStock.forSale(g, pad, item, !0) > 0)) continue;
    let available = CampStock.free(g, pad, item);
    if (available && (claims ??= estateFetchClaims(g.workers), available > estatePlannedPickup(g, source, item, null, claims)))
      return slot;
  }
  return -1;
}
var campGuestGoods51 = ["jam", "meat_smoked", "yarn", "leather", "berry", "wool"];
function campGuestTotals51(raw) {
  let count = (v, max) => Number.isSafeInteger(v) && v > 0 ? Math.min(v, max) : 0;
  return { orders: count(raw?.orders, 1e7), gross: count(raw?.gross, Number.MAX_SAFE_INTEGER) };
}
function campGuestMarket51(g, t) {
  if (!g.isBuilt("cashier_hire")) return !1;
  let limit = B.customers.maxByLevel[Math.min(g.level, B.customers.maxByLevel.length - 1)] ?? B.customers.max;
  if (g.customers.length > limit) return !1;
  let pads = g.salePads(), claims = estateFetchClaims(g.workers), totals = g.outings39.retail51, person = t.people[0];
  for (let index = 0; index < campGuestGoods51.length; index++) {
    let item = campGuestGoods51[(totals.orders + index) % campGuestGoods51.length];
    for (let pad of pads) {
      if (!pad.stock.includes(item) || !campRetailAvailable51(g, pad, item, claims)) continue;
      let spot = pad.spot, path = campMarketPath57(g, person, pad);
      if (!path.length) continue;
      let id2 = g.nextCustId++, guest = {
        id: id2,
        outing51: g.outings39.completed + 1,
        model: 0,
        variant: 2,
        x: person.x,
        z: person.z,
        rot: person.rot,
        moving: !0,
        state: "walk",
        after: "take",
        path,
        want: item,
        n: 1,
        got: [],
        pad: spot.id,
        waitT: 0,
        queueT: 0,
        serveT: 0,
        mood: "",
        moodT: 0
      };
      return g.customers.push(guest), campOutingLeg39(t, "shop51"), t.buyer51 = id2, !0;
    }
  }
  return !1;
}
function campCurrentShopper51(g) {
  let t = g.outings39?.trip;
  return t?.phase === "shop51" ? g.customers.find((c) => c.id === t.buyer51 && c.outing51 === g.outings39.completed + 1) : null;
}
function campGuestReceipt51(g, buyer, amount) {
  if (!buyer?.outing51 || !buyer.got.length || !(amount > 0)) return;
  let a = g.outings39, t = a?.trip;
  !t || t.phase !== "shop51" || t.buyer51 !== buyer.id || buyer.outing51 !== a.completed + 1 || t.purchase51 || (t.purchase51 = { item: buyer.got[0], paid: amount }, t.people[0].x = buyer.x, t.people[0].z = buyer.z, t.people[0].rot = buyer.rot, a.retail51.orders++, a.retail51.gross += amount, g.estateCommitted = !0);
}
function campGuestMarketTick51(g, t, dt) {
  let buyer = campCurrentShopper51(g), p = t.people[0];
  if (buyer && (p.x = buyer.x, p.z = buyer.z, p.rot = buyer.rot, p.walking = buyer.moving, p.arrived = !1), !buyer || buyer.state === "leave" || t.purchase51) {
    t.purchase51 || (t.marketMiss57 = !0), campOutingLeg39(t, "toPlatform"), t.buyer51 = 0, g.estateCommitted = !0;
    return;
  }
  let companion = t.people[1];
  if (companion && !companion.arrived) {
    let seat = campBenchWalkGoal41(g, t, 1, "camp");
    campYardWalk38(g, companion, seat, dt, 2.03, 0.32) && (companion.arrived = !0, companion.walking = !1);
  }
}
function campGuestShoppingName51(g) {
  let c = campCurrentShopper51(g), w = estateWords;
  return c ? c.state === "queue" || c.after === "queue" ? w("Гость у кассы", "Visitor at the till") : c.changed57 && c.state === "walk" ? w("К другому прилавку", "To another stall") + " · " + St(Ls[c.want].nameKey) : w("Гость у прилавка", "Visitor at the stall") + " · " + St(Ls[c.want].nameKey) : w("Гость возвращается к поезду", "Returning to the train");
}
function campGuestParcel51(actor, visible) {
  if (visible && !actor.parcel51) {
    let b = new CampTimberBatch();
    b.box(0, 0, 0, 0.19, 0.17, 0.135, "#cda369"), b.box(0, 0.072, 0, 0.201, 0.051, 0.144, "#e4c089"), b.box(0.017, 0, 0, 0.021, 0.177, 0.149, "#7a493c");
    let rope = "#865e43";
    campCookRod35(b, [-0.056, 0.09, 0], [-0.044, 0.167, 0], 8e-3, 8e-3, rope, 6), campCookRod35(b, [-0.044, 0.167, 0], [0.04, 0.167, 0], 8e-3, 8e-3, rope, 6), campCookRod35(b, [0.04, 0.167, 0], [0.058, 0.09, 0], 8e-3, 8e-3, rope, 6);
    let parcel = b.mesh("Paper parcel from the camp stall");
    parcel.position.set(-0.274, 0.34, 0.065), actor.root.add(parcel), actor.parcel51 = parcel;
  }
  if (actor.parcel51 && (actor.parcel51.visible = visible, visible)) {
    let hand = actor.leftShopHand51 ??= actor.model.getObjectByName("FistL");
    if (hand) {
      let at = actor.parcel51.position;
      hand.getWorldPosition(at), actor.root.worldToLocal(at), at.y -= 0.157;
    }
  }
}
var campOutingStops39 = {
  home: [{ x: -1.45, z: -64 }, { x: -1.08, z: -63.39 }],
  north: [{ x: 3.52, z: -57.1 }, { x: 3.62, z: -56.45 }],
  camp: [{ x: 2.9, z: -11.37 }, { x: 3.05, z: -10.82 }],
  table: [{ x: 7.07, z: -10.13 }, { x: 7.84, z: -10.12 }]
}, campOutingWalks39 = { toNorth: "north", toTable: "table", toPlatform: "camp", toHome: "home", toGarden41: "garden41", toAvenue48: "avenue48" }, campOutingPhases39 = ["toNorth", "waitNorth", "toCamp", "toTable", "lunch", "browse57", "shop51", "toPlatform", "waitCamp", "toTown", "toAvenue48", "avenuePause48", "toGarden41", "picnic41", "toHome"];
function campOutingNewWalker39(i) {
  return { ...campOutingStops39.home[i], rot: 2.5, arrived: !1 };
}
function campOutingRestore39(raw) {
  let cap = (v3, n) => Number.isSafeInteger(v3) ? Math.max(0, Math.min(n, v3)) : 0, s = raw || {}, completed = cap(s.completed, 1e7), served = cap(s.served, 2e7), terrace = s.terrace === !0, state = { auto: s.auto === !0 && completed > 0, terrace, completed, served, retail51: campGuestTotals51(s.retail51), avenue48: campAvenueRestore48(s.avenue48), picnics: cap(s.picnics, 2e7), trip: null }, v = s.trip;
  if (!v || !campOutingPhases39.includes(v.phase)) return state;
  let size = Math.max(1, cap(v.size, terrace ? 2 : 1)), people = Array.from({ length: size }, (_, i) => {
    let p = v.people?.[i] || {}, base = campOutingNewWalker39(i), finite = (n, min, max, d) => Number.isFinite(n) && n >= min && n <= max ? n : d;
    return { x: finite(p.x, -34, 40, base.x), z: finite(p.z, -110, 25, base.z), rot: finite(p.rot, -7, 7, 0), arrived: !!p.arrived };
  }), sale = v.purchase51, paid = cap(sale?.paid, 1e6);
  return state.trip = {
    phase: v.phase,
    size,
    people,
    browseLeft57: v.phase === "browse57" && Number.isFinite(v.browseLeft57) ? Math.min(campBrowseDuration57, Math.max(0, v.browseLeft57)) : 0,
    browseScan57: v.phase === "browse57" && Number.isFinite(v.browseScan57) ? Math.min(0.7, Math.max(0, v.browseScan57)) : 0,
    browsePad57: v.phase === "browse57" && (v.browsePad57 === "pad_wood" || campBrowsePads57.includes(v.browsePad57)) ? v.browsePad57 : "",
    marketMiss57: v.marketMiss57 === !0,
    buyer51: cap(v.buyer51, 2147483600),
    purchase51: paid && campGuestGoods51.includes(sale.item) ? { item: sale.item, paid } : null,
    plates: cap(v.plates, size),
    snacks: cap(v.snacks, size),
    picnicPaid: !!v.picnicPaid,
    pause: Number.isFinite(v.pause) ? Math.min(8, Math.max(0, v.pause)) : 0
  }, state;
}
function campOutingOpen39(g) {
  return !!(g.forestLine38?.rail && g.township38?.level >= 2 && g.yard38?.guests > 0);
}
function campOutingBook39(g) {
  let a = g.outings39;
  if (!a || a.trip || !campOutingOpen39(g)) return !1;
  let size = a.terrace ? 2 : 1;
  return g.yard38.stock.meals < size + 1 ? !1 : (campYardTakeMeals38(g, size), a.trip = { phase: "toNorth", size, plates: size, people: Array.from({ length: size }, (_, i) => campOutingNewWalker39(i)), pause: 0 }, g.estateCommitted = !0, !0);
}
function campOutingTerrace39(g) {
  let a = g.outings39;
  if (!a || a.terrace || !a.completed || g.coins < 28 || campYardPlankCount38(g) < 4 || !campYardNear38(g)) return !1;
  let left = 4;
  for (let id2 of campYardPlankIds38(g)) {
    let take = Math.min(left, campYardBagFree38(g, id2));
    for (let i = 0; i < take; i++) g.bag.splice(g.bag.lastIndexOf(id2), 1);
    if (left -= take, left && (left -= campDepotTake38(g, id2, left)), !left) break;
  }
  return g.coins -= 28, a.terrace = !0, g.estateCommitted = !0, !0;
}
function campOutingLeg39(t, phase, platform) {
  t.phase = phase, t.people.forEach((p, i) => {
    p.arrived = !1, p.walking = !1, delete p._nav, delete p._path, platform && Object.assign(p, campOutingStops39[platform][i]);
  });
}
function campOutingArrival39(g, stop) {
  let a = g.outings39, t = a?.trip;
  if (!(!t || !g.forestLine38?.rail) && !(campFairOnTrain42(g) && (stop === "return" && t.phase === "waitNorth" || stop === "camp" && t.phase === "waitCamp"))) {
    if (stop === "return" && t.phase === "waitNorth") campOutingLeg39(t, "toCamp");
    else if (stop === "camp" && t.phase === "toCamp") campOutingLeg39(t, "toTable", "camp");
    else if (stop === "camp" && t.phase === "waitCamp") campOutingLeg39(t, "toTown");
    else if (stop === "woods" && t.phase === "toTown") campOutingLeg39(t, a.avenue48?.planted ? "toAvenue48" : (t.snacks || 0) > 0 ? "toGarden41" : "toHome", "north");
    else return;
    g.estateCommitted = !0;
  }
}
function campOutingTick39(g, dt) {
  let a = g.outings39;
  if (!a || !(dt > 0)) return;
  if (campAvenueTick48(g, dt), campFreightDeliveryTick49(g, dt), !a.trip) {
    a.auto && campOutingBook39(g);
    return;
  }
  let t = a.trip, line = g.forestLine38;
  if (line.wait > 0 && t.phase === "waitNorth" && line.next === "camp" && Math.abs(line.distance - campNorthTrack38.woods) < 0.015 ? campOutingArrival39(g, "return") : line.wait > 0 && t.phase === "waitCamp" && line.next === "woods" && line.distance < 0.015 && campOutingArrival39(g, "camp"), t.phase === "browse57") {
    campBrowseTick57(g, t, dt);
    return;
  }
  if (t.phase === "shop51") {
    campGuestMarketTick51(g, t, dt);
    return;
  }
  if (t.phase === "avenuePause48") {
    t.pause = Math.max(0, t.pause - dt), t.pause || (campOutingLeg39(t, t.snacks ? "toGarden41" : "toHome"), g.estateCommitted = !0);
    return;
  }
  if (t.phase === "picnic41") {
    t.pause = Math.max(0, t.pause - dt), t.pause || (campOutingLeg39(t, "toHome"), g.estateCommitted = !0);
    return;
  }
  if (t.phase === "lunch") {
    t.pause = Math.max(0, t.pause - dt), t.pause || (campStartMarketVisit57(g, t), g.estateCommitted = !0);
    return;
  }
  let route = campOutingWalks39[t.phase];
  if (route) {
    for (let i = 0; i < t.size; i++) {
      let p = t.people[i];
      p.arrived || campYardWalk38(g, p, campBenchWalkGoal41(g, t, i, route), dt, i ? 2.03 : 2.22, 0.32) && (p.arrived = !0, p.walking = !1);
    }
    if (t.people.every((p) => p.arrived)) {
      if (t.phase === "toNorth") t.phase = "waitNorth";
      else if (t.phase === "toPlatform") t.phase = "waitCamp";
      else if (t.phase === "toAvenue48") campAvenueGuests48(g, t);
      else if (t.phase === "toGarden41") {
        let count = t.snacks || 0;
        t.snacks = 0, t.picnicPaid = count > 0, count && (a.picnics += count, g.table += count * 5, g.stats.earned += count * 5, g.stats.lastProgress = Math.max(g.time, g.stats.lastProgress)), t.phase = "picnic41", t.pause = 6;
      } else if (t.phase === "toHome")
        a.completed++, a.trip = null;
      else {
        let served = t.plates;
        t.plates = 0, a.served += served, g.benchOrders41?.orders >= 3 && g.yard38.stock.berry >= t.size + 2 && (g.yard38.stock.berry -= t.size, t.snacks = t.size), g.yard38.guests += served, g.table += 14 * served, g.stats.earned += 14 * served, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), t.phase = "lunch", t.pause = 7, t.people.forEach((p) => {
          p.rot = 0;
        });
      }
      g.estateCommitted = !0;
    }
  }
}
function campOutingWhere39(g) {
  let t = g.outings39?.trip;
  return t ? ["toCamp", "toTown"].includes(t.phase) ? campNorthAt38(g.forestLine38.distance) : t.phase === "shop51" || t.phase === "browse57" ? t.people[0] : t.phase === "toAvenue48" || t.phase === "avenuePause48" ? campAvenueWalkingSpot48(g, 0) : t.phase === "toGarden41" || t.phase === "picnic41" ? campBenchSites41[2][0] : ["toTable", "lunch"].includes(t.phase) ? campOutingStops39.table[0] : ["toPlatform", "waitCamp"].includes(t.phase) ? campOutingStops39.camp[0] : t.phase === "toHome" ? campOutingStops39.home[0] : campOutingStops39.north[0] : campYardSpot38;
}
function campOutingCaption39(g) {
  let w = estateWords, a = g.outings39, t = a.trip;
  if (!t) return a.auto ? w("Следующая группа ждёт свободных обедов.", "The next party is waiting for spare meals.") : w("Гости едут из посёлка к лесному кафе.", "Visitors travel from the junction to the forest café.");
  let labels = {
    toNorth: ["Гости идут на разъезд", "Walking to the junction"],
    waitNorth: ["На платформе разъезда", "Waiting at the junction"],
    toCamp: ["В вагоне до лагеря", "Riding to camp"],
    toTable: ["От платформы к столу", "Walking to the café"],
    lunch: ["Обед подан", "Lunch is served"],
    toPlatform: ["Обратно к поезду", "Walking back to the train"],
    waitCamp: ["На платформе лагеря", "Waiting at camp"],
    toTown: ["В вагоне до разъезда", "Riding to the junction"],
    toAvenue48: ["Прогулка по аллее", "Junction garden walk"],
    avenuePause48: ["Гости у молодых деревьев", "Visiting the new trees"],
    toGarden41: ["Гости идут в сад с корзиной ягод", "Walking to the garden with berries"],
    picnic41: ["Ягодный полдник в саду", "Berry picnic in the garden"],
    toHome: ["Гости возвращаются домой", "Walking home"]
  };
  return t.phase === "browse57" ? w("Гости у торговых рядов", "Browsing the stalls") : t.phase === "shop51" ? campGuestShoppingName51(g) : w(...labels[t.phase]);
}
function campOutingTerraceModel39() {
  let b = new CampTimberBatch(), x = 7.38, z = -9.45, rod = (from, to2, r, s, col) => campCookRod35(b, from, to2, r, s, col, 8);
  for (let j = 0; j < 12; j++) b.box(x - 1.04 + j * 0.188, 0.033, z, 0.18, 0.066, 1.86, j % 3 === 0 ? "#bb9970" : "#ae8961");
  for (let side of [-1, 1]) {
    let px2 = x + side * 1.02;
    rod([px2, 0.01, z - 0.89], [px2, 1.51, z - 0.89], 0.045, 0.035, "#735639"), b.box(px2, 0.14, z - 0.89, 0.12, 0.11, 0.12, "#a87e55");
  }
  for (let i = 0; i < 8; i++) {
    let u = i / 8, v = (i + 1) / 8, pt2 = (t) => [x - 1.02 + 2.04 * t, 1.52 - 0.41 * t * (1 - t), z - 0.89];
    rod(pt2(u), pt2(v), 0.013, 0.013, "#8a765c");
    let [px2, py, pz] = pt2(u + 0.035);
    b.face([px2, py, pz], [px2 + 0.13, py - 0.011, pz], [px2 + 0.06, py - 0.145, pz + 0.025], i % 2 ? "#e5c087" : "#518577");
  }
  return b.box(x + 1.015, 1.03, z - 0.87, 0.37, 0.35, 0.05, "#52766c", -0.045), b.box(x + 1.02, 1.05, z - 0.837, 0.23, 0.034, 0.015, "#e6ce94"), b.box(x + 0.99, 0.98, z - 0.837, 0.16, 0.025, 0.016, "#e6ce94"), b.mesh("Forest café · excursion terrace");
}
function campOutingBowls39() {
  let b = new CampTimberBatch();
  return campCookVessel35(b, 0, 0, [[8e-3, 0], [0.08, 0.02, "#be995b"], [0.141, 0.075, "#62897a"], [0.15, 0.103, "#83a493"], [0.13, 0.113, "#f5d59f"], [0.118, 0.091, "#e8a954"], [1e-3, 0.091, "#c7863c"]], 12), campCookRod35(b, [0.055, 0.102, -0.025], [0.154, 0.164, -0.074], 9e-3, 0.013, "#be985f", 7), b.mesh("Forest café · served meal");
}
var campMarketKinds40 = ["boards", "meat", "chair", "timber"], campMarketOffers40 = {
  boards: { name: ["Строитель", "Builder"], goods: ["Доски", "Planks"], home: { x: 3.15, z: -11.16 }, shop: { x: -3.6, z: 5.95 }, minimum: 2, lots: [3, 5, 8], price: 9, model: "boards" },
  meat: { name: ["Трактирщица", "Innkeeper"], goods: ["Мясо", "Meat"], home: { x: 4.55, z: 2.55 }, shop: { x: 8.3, z: -6.66 }, minimum: 2, lots: [3, 5, 8], price: 12, model: "meal" },
  chair: { name: ["Мебельщик", "Furnisher"], goods: ["Кресло", "Armchair"], home: { x: -40, z: -22.8 }, shop: { x: -36.5, z: -26 }, minimum: 1, lots: [1, 1, 1], price: 625, model: "chair" },
  timber: { name: ["Лесоторговец", "Timber merchant"], goods: ["Брёвна", "Sawlogs"], home: { x: -21.35, z: -94.3 }, shop: { x: -17.05, z: -88.45 }, minimum: 12, lots: [24, 64, 128], price: 2, model: "logs" }
}, campMarketTiers40 = [{ trades: 4, coins: 44 }, { trades: 12, coins: 138 }], campMarketDoor40 = { x: -7.75, z: -69.65 }, campMarketRail40 = { x: 3.53, z: -58.18 }, campMarketQty40 = (n, max) => Number.isFinite(n) ? Math.min(max, Math.max(0, Math.floor(n))) : 0;
function campMarketPerson40(raw, origin) {
  let coord = (v, min, max, fallback) => Number.isFinite(v) && v >= min && v <= max ? v : fallback;
  return { x: coord(raw?.x, -130, 100, origin.x), z: coord(raw?.z, -220, 100, origin.z), rot: coord(raw?.rot, -7, 7, 0) };
}
function campMarketRestore40(raw) {
  let v = raw || {}, level = campMarketQty40(v.level, 2), clerk = v.clerk || {}, s = {
    open: !!v.open,
    level,
    trades: campMarketQty40(v.trades, 1e8),
    gross: campMarketQty40(v.gross, 1e11),
    fund: campMarketQty40(v.fund, 1e9),
    atRidge: campMarketQty40(v.atRidge, 128),
    onTrain: campMarketQty40(v.onTrain, 128),
    rations: campMarketQty40(v.rations, 9),
    wagon: campMarketQty40(v.wagon, 3),
    dock: campMarketQty40(v.dock, 9),
    shifts: campMarketQty40(v.shifts, 3),
    cursor: campMarketQty40(v.cursor, 3),
    cool: Math.min(30, Math.max(0, Number(v.cool) || 0)),
    calls: [],
    sold: {},
    clerk: { ...campMarketPerson40(clerk, campMarketDoor40), phase: ["out", "home"].includes(clerk.phase) ? clerk.phase : "desk", qty: campMarketQty40(clerk.qty, 3) }
  };
  for (let kind of campMarketKinds40) s.sold[kind] = campMarketQty40(v.sold?.[kind], 1e10);
  if (Array.isArray(v.calls)) for (let c of v.calls.slice(0, 3)) {
    if (!c || !campMarketKinds40.includes(c.kind) || !["walk", "choose", "leave"].includes(c.phase) || s.calls.some((k) => k.kind === c.kind)) continue;
    let o = campMarketOffers40[c.kind];
    s.calls.push({ ...campMarketPerson40(c, o.home), kind: c.kind, phase: c.phase, wood: c.kind === "chair" && campWoodKinds38.includes(c.wood) ? c.wood : "", want: Math.max(1, campMarketQty40(c.want, o.lots[2])), qty: campMarketQty40(c.qty, o.lots[2]), left: Math.min(5, Math.max(0, Number(c.left) || 0)) });
  }
  return s;
}
function campMarketOpen40(g) {
  return !!(g.township38?.level >= 3 && g.forestLine38?.rail);
}
function campMarketAvailable40(g, kind) {
  switch (kind) {
    case "boards":
      return Math.max(0, campWoodKinds38.reduce((v, id2) => v + campDepotFree38(g, id2), 0) - 2 - campStreetReserve42(g));
    case "meat":
      return Math.max(0, (g.yard38?.stock.meat || 0) - 3);
    case "chair":
      return SettlementLogic.knownSite(g)?.delivered >= 1 && SettlementLogic.staffFreight(g, "query") ? 1 : 0;
    case "timber":
      return typeof campForestStock40 == "function" && !g.market40.atRidge && !g.market40.onTrain ? campRaftMarketStock43(g) : 0;
  }
  return 0;
}
function campMarketTake40(g, kind, n) {
  let qty = Math.min(campMarketAvailable40(g, kind), n);
  if (qty < campMarketOffers40[kind].minimum) return 0;
  if (kind === "timber") return campForestTake40(g, qty);
  if (kind === "chair") return SettlementLogic.staffFreight(g, "take") ? 1 : 0;
  if (kind === "meat")
    return g.yard38.stock.meat -= qty, qty;
  let left = qty;
  for (let id2 of campWoodKinds38)
    if (left -= campDepotTake38(g, id2, left), !left) break;
  return qty - left;
}
function campMarketReceipt40(g, kind, qty) {
  g.market40.sold[kind] += qty, campMarketCredit41(g, qty * campMarketOffers40[kind].price);
}
function campMarketCredit41(g, gross) {
  let s = g.market40, next = campMarketTiers40[s.level], saved = next ? Math.min(Math.floor(gross * 0.25), Math.max(0, next.coins - s.fund)) : 0;
  s.gross += gross, s.trades++, s.fund += saved, g.table += gross - saved - campStreetShare42(g, gross - saved), g.stats.earned += gross, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), next && s.trades >= next.trades && s.fund >= next.coins && (s.fund -= next.coins, s.level++), g.estateCommitted = !0;
}
function campMarketPay40(g, buyer) {
  let qty = campMarketTake40(g, buyer.kind, buyer.want);
  buyer.qty = qty, qty && (buyer.kind === "chair" && (buyer.wood = campDepotState38(g).last || "plank_oak"), buyer.kind === "timber" ? g.market40.atRidge += qty : campMarketReceipt40(g, buyer.kind, qty), g.estateCommitted = !0);
}
function campMarketInvite40(g) {
  let s = g.market40;
  if (!s.open || s.calls.length >= 1 + s.level) return !1;
  let extra = s.calls.length > 0;
  if (extra && !s.shifts && !s.rations) return !1;
  for (let offset = 0; offset < campMarketKinds40.length; offset++) {
    let index = (s.cursor + offset) % campMarketKinds40.length, kind = campMarketKinds40[index], offer = campMarketOffers40[kind];
    if (s.calls.some((c) => c.kind === kind)) continue;
    let qty = Math.min(offer.lots[s.level], campMarketAvailable40(g, kind));
    if (!(qty < offer.minimum))
      return extra && (s.shifts || (s.rations--, s.shifts = 3), s.shifts--), s.calls.push({ ...campMarketPerson40(null, offer.home), kind, phase: "walk", qty: 0, want: qty, left: 1.8 }), s.cursor = (index + 1) % campMarketKinds40.length, g.estateCommitted = !0, !0;
  }
  return !1;
}
function campMarketTrain40(g, stop) {
  let s = g.market40;
  if (!(!s || !g.forestLine38.rail)) {
    if (stop === "ridge" && s.atRidge && !s.onTrain && (s.onTrain = s.atRidge, s.atRidge = 0, g.estateCommitted = !0), stop === "return" && s.onTrain) {
      let qty = s.onTrain;
      s.onTrain = 0, campMarketReceipt40(g, "timber", qty);
    }
    if (s.level)
      if (stop === "camp" && s.open) {
        let room = 9 - s.rations - s.dock - s.clerk.qty - s.wagon, n = Math.max(0, Math.min(3 - s.wagon, room, (g.yard38.stock.meals || 0) - 2));
        n && (s.wagon += campYardTakeMeals38(g, n), g.estateCommitted = !0);
      } else stop === "woods" && s.wagon && (s.dock += s.wagon, s.wagon = 0, g.estateCommitted = !0);
  }
}
function campMarketTick40(g, dt) {
  let s = g.market40;
  if (!s || !(dt > 0) || !campMarketOpen40(g)) return;
  let c = s.clerk;
  s.level && (c.phase === "desk" && s.dock && (c.phase = "out", g.estateCommitted = !0), c.phase === "out" && campYardWalk38(g, c, campMarketRail40, dt, 2.1) ? (c.qty = Math.min(3, s.dock), s.dock -= c.qty, c.phase = "home", g.estateCommitted = !0) : c.phase === "home" && campYardWalk38(g, c, campMarketDoor40, dt, 1.89) && (s.rations += c.qty, c.qty = 0, c.phase = "desk", c.walking = !1, g.estateCommitted = !0));
  for (let i = s.calls.length - 1; i >= 0; i--) {
    let b = s.calls[i], offer = campMarketOffers40[b.kind];
    b.phase === "walk" && campYardWalk38(g, b, offer.shop, dt, 2.12, 0.55) ? (b.phase = "choose", b.left = 1.8, b.walking = !1, g.estateCommitted = !0) : b.phase === "choose" ? (b.left -= dt, b.left <= 0 && (b.phase = "leave", campMarketPay40(g, b), g.estateCommitted = !0)) : b.phase === "leave" && campYardWalk38(g, b, offer.home, dt, 1.9, 0.55) && (s.calls.splice(i, 1), g.estateCommitted = !0);
  }
  s.cool = Math.max(0, s.cool - dt), s.open && !s.cool && (s.cool = campMarketInvite40(g) ? 3.8 : 2.5);
}
function campMarketOffice40(second) {
  let b = new CampTimberBatch(), roof = second ? "#96634f" : "#4d7469", edge = second ? "#bb8a69" : "#81a294", beam = "#76553e";
  for (let x of [-1, 1]) for (let z of [-0.72, 0.72]) b.box(x, 0.14, z, 0.38, 0.28, 0.35, "#898a78");
  b.box(0, 0.29, 0, 2.38, 0.21, 1.83, beam);
  for (let i = 0; i < 8; i++) b.box(0, 0.47 + i * 0.196, 0, 2.26, 0.202, 1.66, i % 3 ? "#c49867" : "#b0855a");
  for (let x of [-1.11, 1.11]) for (let z of [-0.82, 0.82]) b.box(x, 1.16, z, 0.125, 1.67, 0.132, beam);
  ((x, z) => {
    b.box(x, 1.32, z, 0.53, 0.56, 0.065, "#623f30"), b.box(x, 1.32, z + 0.046, 0.442, 0.455, 0.046, "#b8c0a3"), b.box(x, 1.32, z + 0.077, 0.044, 0.48, 0.026, beam), b.box(x, 1.32, z + 0.079, 0.46, 0.04, 0.026, beam), b.box(x, 1.035, z + 0.1, 0.64, 0.075, 0.18, "#ddbb83");
  })(-0.59, 0.85), b.box(0.38, 1.06, 0.846, 0.62, 1.38, 0.09, beam);
  for (let j = 0; j < 4; j++) b.box(0.17 + j * 0.143, 1.05, 0.91, 0.133, 1.27, 0.05, "#947457");
  b.box(0.62, 1.04, 0.95, 0.048, 0.052, 0.046, "#cab585"), b.box(0.39, 0.296, 1, 0.87, 0.23, 0.44, "#a59b82"), b.box(0.39, 0.144, 1.28, 1.02, 0.2, 0.41, "#b1a58c");
  for (let z of [-0.85, 0.85]) b.face([-1.16, 1.97, z], [1.16, 1.97, z], [0, 2.68, z], "#bc8d5b");
  for (let side of [-1, 1]) {
    let e = 1.36 * side;
    for (let k = 0; k < 8; k++) {
      let a = -1.05 + k * 0.272;
      b.quad([0, 2.74, a], [0, 2.74, a + 0.272], [e, 1.95, a + 0.272], [e, 1.95, a], k % 3 ? roof : edge);
    }
    b.box(e, 1.94, 0, 0.078, 0.084, 2.23, beam);
  }
  if (b.box(0, 2.75, 0, 0.1, 0.09, 2.23, edge), b.box(0.73, 2.42, -0.4, 0.27, 0.74, 0.32, "#827e70"), b.box(0.73, 2.78, -0.4, 0.33, 0.1, 0.37, "#9a9584"), second) {
    for (let j = 0; j < 4; j++) b.box(-0.73 + j * 0.48, 0.62, 1.62, 0.46, 0.16, 0.58, "#b8915a");
    for (let x of [-0.88, 0.74])
      b.box(x, 0.44, 1.62, 0.12, 0.58, 0.38, beam), b.box(x, 1.13, 1.46, 0.06, 1.35, 0.06, beam);
    for (let j = 0; j < 8; j++) {
      let x = -1 + j * 0.256;
      b.quad([x, 1.84, 1.12], [x + 0.256, 1.84, 1.12], [x + 0.256, 1.67, 1.94], [x, 1.67, 1.94], j % 2 ? "#e5c58f" : "#778979");
    }
  } else {
    b.box(-1.58, 0.52, 0.9, 0.74, 0.13, 0.45, "#be955f");
    for (let x of [-1.81, -1.37]) b.box(x, 0.27, 0.9, 0.1, 0.49, 0.32, beam);
    b.box(-1.58, 0.61, 0.9, 0.32, 0.055, 0.25, "#ece0b7"), b.box(-1.48, 0.644, 0.9, 0.018, 0.014, 0.19, "#7e6748");
  }
  let mesh = b.mesh(second ? "Junction · cooperage and trade counter" : "Junction · clerk’s house");
  return mesh.position.set(second ? -12.66 : -9.52, 0, second ? -60.87 : -70.32), mesh;
}
function campMarketCrate40() {
  let b = new CampTimberBatch();
  for (let side of [-1, 1]) {
    for (let k = 0; k < 3; k++)
      b.box(0, 0.05 + k * 0.094, side * 0.195, 0.52, 0.083, 0.042, "#b99362"), b.box(side * 0.242, 0.05 + k * 0.094, 0, 0.039, 0.083, 0.39, "#a77d52");
    for (let x of [-0.205, 0.205]) b.box(x, 0.147, side * 0.216, 0.048, 0.31, 0.03, "#d3ac72");
  }
  for (let i = 0; i < 3; i++) b.box((i - 1) * 0.16, 0.291, 0, 0.153, 0.032, 0.4, "#c8a678");
  return b.mesh("Provision crate");
}
function campMarketWagon40() {
  let b = new CampTimberBatch();
  b.box(0, 0.42, 0, 1.05, 0.18, 2.1, "#73553d"), b.box(0, 0.4, 1.16, 0.1, 0.105, 0.38, "#62665b");
  for (let j = 0; j < 10; j++) b.box(0, 0.53, (j - 4.5) * 0.203, 1.04, 0.054, 0.198, "#b19262");
  for (let x of [-0.54, 0.54]) for (let z of [-0.76, 0.76]) b.box(x, 0.81, z, 0.083, 0.69, 0.086, "#776752");
  let root = new rt(), wheels = [];
  root.name = "Лесовозная платформа", root.add(b.mesh("Bolster flatcar"));
  for (let z of [-0.71, 0.71]) for (let sign of [-1, 1]) {
    let w = new CampTimberBatch();
    campCookRod35(w, [-0.055, 0, 0], [0.055, 0, 0], 0.235, 0.235, "#46504d", 12), campCookRod35(w, [sign * 0.055, 0, 0], [sign * 0.072, 0, 0], 0.105, 0.105, "#a68b60", 10);
    let m = w.mesh("Flatcar wheel");
    m.position.set(sign * 0.47, 0.27, z), wheels.push(m), root.add(m);
  }
  let t = new CampTimberBatch(), marks = [];
  for (let tier = 0; tier < 3; tier++) for (let i = 0; i < 4 - tier; i++) {
    let x = (i - (3 - tier) / 2) * 0.228, y = 0.684 + tier * 0.205, l = 0.96 - 0.046 * ((i + tier) % 3);
    campCookRod35(t, [x, y, -l], [x, y, l], 0.122, 0.114, i % 2 ? "#94734e" : "#8c664b", 9), campCookRod35(t, [x, y, l], [x, y, l + 0.022], 0.104, 0.103, "#ddbb7f", 9), campCookRod35(t, [x, y, -l], [x, y, -l - 0.018], 0.106, 0.105, "#c7a371", 9), marks.push(t.ps.length / 3);
  }
  let load = t.mesh("Merchant timber shipment");
  return root.add(load), { root, wheels, load, marks };
}
function campMarketRailView40(view, g, move) {
  let s = g.market40;
  if (!s || !g.forestLine38.rail || !(view.marketCar40 || g.store44?.shopFreight47 === "train" || s.onTrain || s.sold.timber || s.atRidge || g.benchOrders41?.ticket || g.benchOrders41?.orders || g.breadFair42?.setup && g.breadFair42.setup !== "closed")) return;
  let car = view.marketCar40 ??= campMarketWagon40();
  if (car.root.parent !== view.vehicle && view.vehicle.add(car.root), move(car, -5.8), car.load.visible = s.onTrain > 0, s.onTrain) {
    let size = Math.max(2, Math.min(9, Math.ceil(Math.sqrt(s.onTrain))));
    campDrawRange67(car.load.geometry, car.marks[size - 1]);
  }
}
function campMerchantLook40(id2) {
  let tailor = o1.cashier.forester, worker = a1.forester;
  return id2 === "meat" ? { key: "q:Casual_Female", height: 1.14, palette: { ...t1(5), Shirt: "#975e50", Pants: "#5c644e", Hair: "#6a4d37" } } : id2 === "chair" ? { key: "q:Casual_Male", height: 1.22, palette: { ...t1(3), Shirt: "#557e84", Pants: "#514c40", Hair: "#5a3d29" } } : id2 === "clerk" || id2 === "assistant" ? { ...tailor, height: id2 === "clerk" ? 1.19 : 1.13, palette: { ...tailor.palette, Shirt: id2 === "clerk" ? "#d4b988" : "#a8b198", ClothCap: id2 === "clerk" ? "#567266" : "#926b4c", Detail: "#7c6c4e" } } : { ...worker, height: id2 === "timber" ? 1.28 : 1.18, palette: { ...worker.palette, Vest: id2 === "timber" ? "#576557" : "#99794e", Shirt: "#bfa47c", Pants: "#4d5247", Hat: id2 === "timber" ? "#866247" : "#a58452" } };
}
function campMarketWaybill40() {
  let b = new CampTimberBatch();
  b.box(0, 0.018, 0, 0.23, 0.043, 0.16, "#815e40"), b.box(0, 0.049, 0, 0.195, 0.018, 0.147, "#eddbb2");
  for (let i = 0; i < 3; i++) b.box(-0.018, 0.06, -0.037 + i * 0.031, 0.122 - i * 0.015, 6e-3, 7e-3, "#847c61");
  return b.mesh("Timber tally book");
}
var campJoineryTable41 = { x: -29.15, z: -96.45, y: 0.64 }, campJoineryWood41 = { plank_pine: "#d8ad70", plank_birch: "#e8c991", plank_spruce: "#bd8d59", plank_oak: "#9f704a" };
function campJoineryBatchKit41(b, x = 0, y = 0, z = 0, ids = null) {
  let wood = ids ? ids.map((id2) => campJoineryWood41[id2]) : ["#c39a68", "#d4af78", "#c89b62"];
  for (let i = 0; i < 3; i++) b.box(x + (i - 1) * 0.018, y + 0.052, z + (i - 1) * 0.129, 1.36, 0.091, 0.118, wood[i]);
  for (let side of [-1, 1])
    b.box(x + side * 0.3, y + 0.125, z, 0.072, 0.066, 0.388, "#799185"), b.box(x + side * 0.43, y + 0.177, z, 0.42, 0.085, 0.265, ids ? wood[0] : "#9d764e"), b.box(x + side * 0.43, y + 0.223, z, 0.43, 0.025, 0.265, ids ? wood[1] : "#caab75");
  for (let i = 0; i < 2; i++) b.box(x - 0.062, y + 0.236, z + (0.5 - i) * 0.118, 1.16, 0.059, 0.102, ids ? wood[1 + i] : i ? "#b48e60" : "#c89f69");
  for (let dx2 of [-0.43, 0.38]) {
    b.box(x + dx2, y + 0.273, z - 2e-3, 0.047, 0.02, 0.407, "#b4986d");
    for (let side of [-1, 1]) b.box(x + dx2, y + 0.145, z + side * 0.201, 0.049, 0.258, 0.023, "#a78960");
    b.box(x + dx2, y + 0.019, z, 0.05, 0.02, 0.407, "#a78960");
    for (let knot of [-1, 1]) b.box(x + dx2 + knot * 0.016, y + 0.293, z + 0.035 + knot * 0.021, 0.069, 0.025, 0.031, "#d1b483", knot * 0.25);
  }
  b.box(x - 0.58, y + 0.104, z + 0.153, 0.165, 0.015, 0.078, "#e6cf9a");
}
function campJoineryKitModel41() {
  let b = new CampTimberBatch();
  return campJoineryBatchKit41(b), b.mesh("Bound garden-bench kit");
}
function campJoineryShingle41(batch, x12, x22, z02, z12, y02, y12) {
  let palette = ["#62877b", "#6d9080", "#719083", "#567b71", "#789689"];
  for (let j = 0; j < 4; j++) {
    let v02 = j / 4, v12 = (j + 1) / 4, za2 = z02 + (z12 - z02) * v02, zb2 = z02 + (z12 - z02) * v12 + 0.038, ya2 = y02 + (y12 - y02) * v02 + 0.015, yb2 = y02 + (y12 - y02) * v12 + 0.019, cut = [0];
    for (let k = 1; k < 7; k++) cut.push((k - (j % 2 ? 0.43 : 0)) / 7);
    cut.push(1);
    for (let i = 0; i < 7; i++) {
      let a = x12 + cut[i] * (x22 - x12), b = x12 + cut[i + 1] * (x22 - x12) - 9e-3, wiggle = Math.sin((i + 1) * 2.8 + j) * 0.013, shade = palette[(i * 3 + j * 2) % palette.length];
      batch.quad([a, ya2, za2], [b, ya2, za2], [b, yb2, zb2 + wiggle], [a, yb2, zb2 + wiggle], shade), batch.quad([a, yb2, zb2 + wiggle], [b, yb2, zb2 + wiggle], [b, yb2 - 0.035, zb2 + wiggle], [a, yb2 - 0.035, zb2 + wiggle], shade, 0.7);
    }
  }
}
function campJoineryLodge41() {
  let b = new CampTimberBatch(), wood = "#ac825a", post = "#74543e";
  b.box(0, 0.13, 0, 1.76, 0.22, 1.31, "#918a71");
  for (let j = 0; j < 8; j++) b.box(0, 0.302 + j * 0.168, 0, 1.72 + j % 2 * 0.028, 0.165, 1.27, j % 3 ? wood : "#bc9167");
  for (let x of [-0.815, 0.815]) b.box(x, 0.89, 0.659, 0.1, 1.37, 0.082, post);
  b.box(0.26, 0.811, 0.664, 0.55, 1.13, 0.09, "#634b38");
  for (let j = 0; j < 4; j++) b.box(0.075 + j * 0.123, 0.81, 0.72, 0.113, 1.04, 0.05, "#867c5b");
  b.box(0.44, 0.82, 0.756, 0.062, 0.038, 0.043, "#dab981"), b.box(-0.46, 1.06, 0.672, 0.45, 0.46, 0.09, post), b.box(-0.46, 1.06, 0.728, 0.369, 0.373, 0.023, "#a0b5a4"), b.box(-0.46, 1.06, 0.751, 0.036, 0.398, 0.023, "#f0d2a0"), b.box(-0.46, 1.06, 0.753, 0.394, 0.038, 0.028, "#efd09e"), b.box(-0.46, 0.812, 0.743, 0.53, 0.065, 0.137, "#d1b084"), b.box(0.26, 0.15, 0.8, 0.69, 0.15, 0.33, "#a99c82");
  for (let side of [-1, 1]) b.face([-0.88, 1.51, side * 0.644], [0.88, 1.51, side * 0.644], [0, 2.04, side * 0.644], "#a7835a");
  for (let k = 0; k < 7; k++) {
    let z = -0.81 + k * 0.235, c = ["#8d6856", "#a7775d", "#a67a61"][k % 3];
    for (let side of [-1, 1]) b.quad([0, 2.1, z], [0, 2.1, z + 0.232], [side * 1.02, 1.48, z + 0.232], [side * 1.02, 1.48, z], c);
  }
  b.box(0, 2.1, 0, 0.11, 0.095, 1.71, "#bc9972"), b.box(-0.51, 1.92, -0.24, 0.21, 0.57, 0.23, "#7b7d72"), b.box(-0.51, 2.21, -0.24, 0.28, 0.075, 0.3, "#a6a697");
  let mesh = b.mesh("Joiner’s cottage");
  return mesh.position.set(-30.05, 0.035, -100.78), mesh;
}
function campJoineryStructure41() {
  let b = new CampTimberBatch(), wood = "#a57b51", beam = "#75533c", cut = "#d5ad74", metal = "#62716b", bx2 = -0.48, bz = -2;
  for (let i = 0; i < 11; i++) b.box(bx2 - 0.97 + i * 0.194, 0.12, bz, 0.183, 0.1, 1.69, i % 3 ? wood : "#b58c60");
  for (let x of [-1.57, 0.61]) for (let z of [-2.84, -1.21]) {
    let y = z < -2 ? 2.1 : 1.78;
    b.box(x, 0.105, z, 0.208, 0.19, 0.208, "#938b73"), b.box(x, y * 0.5 + 0.11, z, 0.115, y, 0.13, beam), campCookRod35(b, [x, y - 0.29, z], [x + (x < 0 ? 0.28 : -0.28), y - 0.028, z], 0.036, 0.039, cut, 5);
  }
  b.box(bx2, 1.895, -1.21, 2.34, 0.13, 0.14, beam), b.box(bx2, 2.214, -2.84, 2.33, 0.13, 0.14, beam), campJoineryShingle41(b, -1.73, 0.78, -3.03, -1.02, 2.34, 1.94), b.box(bx2, 1.933, -1.01, 2.51, 0.085, 0.084, "#c89f69");
  for (let i = 0; i < 10; i++) b.box(-1.44 + i * 0.212, 1.02, -2.852, 0.202, 1.72, 0.093, i % 3 ? "#bc9367" : "#ac835a");
  for (let x of [-1.4, 0.47]) for (let z of [-2.49, -2.15]) b.box(x, 0.39, z, 0.1, 0.48, 0.11, beam);
  b.box(-0.45, 0.68, -2.32, 2.03, 0.096, 0.47, cut);
  for (let x of [-1.08, -0.76, -0.43])
    b.box(x, 1.18, -2.767, 0.05, 0.29, 0.034, metal), b.box(x, 1.367, -2.77, 0.075, 0.13, 0.055, "#79583d");
  b.box(0.07, 1.38, -2.756, 0.39, 0.05, 0.042, "#c89e62"), b.box(-0.092, 1.225, -2.756, 0.057, 0.29, 0.043, "#c89e62"), b.box(-0.45, 0.764, -2.29, 0.49, 0.041, 0.29, "#ede0b9"), b.box(-0.53, 0.79, -2.3, 0.13, 0.015, 0.07, "#a69269");
  for (let x of [-0.746, 0.746]) for (let z of [-0.24, 0.24]) b.box(x, 0.31, z, 0.122, 0.56, 0.126, beam, x * 0.036);
  for (let z of [-0.23, 0.23]) b.box(0, 0.256, z, 1.55, 0.093, 0.079, wood);
  for (let x of [-0.746, 0.746]) b.box(x, 0.27, 0, 0.117, 0.094, 0.54, cut);
  for (let z of [-0.278, -0.14, 0, 0.14, 0.278]) b.box(0, 0.598, z, 1.9, 0.082, 0.138, z < 0 ? "#c39867" : "#d2a875");
  b.box(0.61, 0.536, 0.361, 0.41, 0.151, 0.076, "#a5764b"), campCookRod35(b, [0.61, 0.536, 0.37], [0.61, 0.536, 0.424], 0.045, 0.045, "#5f655c", 8), campCookRod35(b, [0.548, 0.449, 0.427], [0.665, 0.609, 0.427], 0.015, 0.015, "#aa8658", 7);
  for (let x of [-0.83, -0.62, -0.39, -0.19, 0.1, 0.33]) b.box(x, 0.643, 0.237, 0.032, 6e-3, 0.031, "#795f43");
  for (let k = 0; k < 5; k++) for (let i = 0; i < 7; i++) {
    let curl = (t3) => [0.63 + k % 3 * 0.084 + 0.052 * Math.cos(t3), 0.046 + 0.026 * Math.sin(t3 * 1.3), 0.34 + Math.floor(k / 3) * 0.097 + t3 * 0.012 + 0.035 * Math.sin(t3)], t = i * 0.71 + 1.05 * k, a = curl(t), f = curl(t + 0.68);
    b.quad(a, [a[0] + 0.018, a[1] + 0.01, a[2]], [f[0] + 0.018, f[1] + 9e-3, f[2]], f, "#ddbd83");
  }
  let root = new rt();
  return root.name = "Springwood · joinery", root.position.set(campJoineryTable41.x, 0.01, campJoineryTable41.z), root.add(b.mesh("Joinery · roof, bench and fitted tools")), root;
}
function campJoineryStack41() {
  let b = new CampTimberBatch(), ends = [];
  for (let i = 0; i < 8; i++) {
    let z = -1.72 + i % 2 * 0.53, y = 0.159 + Math.floor(i / 2) * 0.304;
    campJoineryBatchKit41(b, -0.81, y, z), ends.push(b.ps.length / 3);
  }
  let m = b.mesh("Joinery · ready kits");
  return m.geometry.setDrawRange(0, 0), { m, ends };
}
function campJoineryBoards41(max = 3) {
  let b = new CampTimberBatch();
  for (let i = 0; i < max; i++) b.box(0, 0.037 + i * 0.073, i % 2 * 0.018, 1.16 - i % 2 * 0.07, 0.062, 0.219, "#ffffff");
  let mesh = b.mesh("Joinery · sawn boards");
  return mesh.userData.shading41 = new Float32Array(mesh.geometry.attributes.color.array), mesh;
}
function campJoineryBoardsLoad41(mesh, ids) {
  let count = ids?.length || 0;
  if (mesh.visible = count > 0, !count) return;
  let key = ids.join("|");
  if (key === mesh.userData.stock41) return;
  let pos = mesh.geometry.attributes.color, shading = mesh.userData.shading41, tint = new lt();
  for (let i = 0; i < count; i++) {
    tint.set(campJoineryWood41[ids[i]] || "#c29a69");
    for (let v = i * 36; v < (i + 1) * 36; v++) pos.setXYZ(v, tint.r * shading[v * 3], tint.g * shading[v * 3 + 1], tint.b * shading[v * 3 + 2]);
  }
  pos.needsUpdate = !0, mesh.geometry.setDrawRange(0, count * 36), mesh.userData.stock41 = key;
}
function campJoineryPlane41() {
  let b = new CampTimberBatch();
  return b.box(0, 0.036, 0, 0.25, 0.067, 0.083, "#825d3d"), b.box(0, 9e-3, 0, 0.254, 0.015, 0.088, "#84918a"), b.box(-0.029, 0.095, 0, 0.044, 0.119, 0.064, "#91998f", -0.39), b.box(0.077, 0.099, 0, 0.043, 0.1, 0.057, "#805437", -0.18), b.box(0.072, 0.152, 0, 0.061, 0.035, 0.066, "#aa7850"), b.box(-0.085, 0.091, 0, 0.051, 0.074, 0.052, "#b68c56"), b.mesh("Joinery · hand plane");
}
var campJoineryMix41 = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
function campJoineryFitting41(ids) {
  let colors = ids.map((id2) => campJoineryWood41[id2] || "#c59a64"), root = new rt(), bits = [];
  root.name = "Joinery · dry-fit assembly";
  function part(b, start, fit, packed) {
    let m = b.mesh("Joinery · bench component");
    root.add(m), bits.push({ m, start, fit, packed });
  }
  for (let side of [-1, 1]) {
    let b = new CampTimberBatch();
    for (let z of [-0.137, 0.137]) b.box(0, 0.175, z, 0.085, 0.35, 0.083, colors[1]);
    b.box(0, 0.33, 0, 0.095, 0.075, 0.39, "#799084"), b.box(0, 0.1, 0, 0.068, 0.065, 0.3, colors[2]), b.box(0, 0.428, -0.141, 0.081, 0.61, 0.076, colors[1], 0.01), part(b, [side * 0.55, 0.105, -0.01, 0, side * Math.PI * 0.5], [side * 0.48, 0.018, -5e-3, 0, 0], [side * 0.55, 0.146, 0.01, 0, side * Math.PI * 0.5]);
  }
  for (let i = 0; i < 3; i++) {
    let b = new CampTimberBatch();
    b.box(0, 0, 0, 1.38, 0.06, 0.097, colors[i]);
    for (let x of [-0.48, 0.48]) b.box(x, 0.032, 0, 0.021, 5e-3, 0.02, "#906945");
    part(b, [0, 0.056, -0.11 + i * 0.119, 0, 0], [0, 0.402, -0.12 + i * 0.122, 0, 0], [0, 0.055, -0.12 + i * 0.119, 0, 0]);
  }
  let back = new CampTimberBatch();
  back.box(0, 0, 0, 1.36, 0.124, 0.049, colors[2]), back.box(0, -0.137, 0, 1.36, 0.084, 0.046, colors[0]);
  for (let x of [-0.48, 0.48]) for (let y of [-0.137, 0]) back.box(x, y, 0.027, 0.021, 0.021, 6e-3, "#836642");
  return part(back, [0, 0.147, -0.108, Math.PI * 0.5, 0], [0, 0.688, -0.15, -0.03, 0], [0, 0.227, -0.064, Math.PI * 0.5, 0]), { root, bits, stamp: ids.join("|") };
}
function campJoineryFittingPose41(fit, f) {
  let assemble = campJoineryMix41((f - 0.27) / 0.32), stack = campJoineryMix41((f - 0.72) / 0.22);
  for (let p of fit.bits) {
    let v = (k) => {
      let dry = p.start[k] + (p.fit[k] - p.start[k]) * assemble;
      return dry + (p.packed[k] - dry) * stack;
    };
    p.m.position.set(v(0), v(1), v(2)), p.m.rotation.set(v(3), 0, v(4), "ZYX");
  }
}
function campJoineryChips41() {
  let b = new CampTimberBatch();
  b.quad([-0.017, 0, 0], [0.012, 5e-3, -9e-3], [0.042, 0.017, 0.015], [4e-3, 0.012, 0.037], "#d7b27b"), b.quad([4e-3, 0.012, 0.037], [0.042, 0.017, 0.015], [0.035, 0.025, 0.052], [-7e-3, 0.019, 0.055], "#e8c995");
  let source = b.mesh("Joinery · plane shaving"), chips = new ze(source.geometry, source.material, 6);
  return chips.name = "Joinery · plane shavings", chips.frustumCulled = !1, chips.castShadow = chips.receiveShadow = !1, chips;
}
function campJoineryAim41(bone, child, point, k) {
  bone.getWorldPosition(k.joint), child.getWorldPosition(k.tip), k.a.subVectors(k.tip, k.joint).normalize(), k.b.subVectors(point, k.joint).normalize(), k.delta.setFromUnitVectors(k.a, k.b), bone.getWorldQuaternion(k.pose), bone.parent.getWorldQuaternion(k.parent).invert(), bone.quaternion.copy(k.parent.multiply(k.delta).multiply(k.pose)), bone.updateWorldMatrix(!1, !0);
}
function campJoineryArm41(character, side, where, k) {
  let pair = character.joinerArms41 ??= Object.fromEntries(["L", "R"].map((s) => {
    let b = character.skinMesh?.skeleton?.bones || [], find = (t) => b.find((v) => v.name === t + s);
    return [s, [find("UpperArm"), find("LowerArm"), find("Fist")]];
  })), [shoulder, elbow, hand] = pair[side];
  if (!shoulder || !elbow || !hand) return;
  shoulder.getWorldPosition(k.base), elbow.getWorldPosition(k.el), hand.getWorldPosition(k.end);
  let l12 = k.base.distanceTo(k.el), l22 = k.end.distanceTo(k.el);
  k.axis.subVectors(where, k.base);
  let reach = k.axis.length();
  if (reach < 0.015 || l12 < 0.01 || l22 < 0.01) return;
  k.axis.divideScalar(reach);
  let d = Math.max(Math.abs(l12 - l22) + 1e-3, Math.min(l12 + l22 - 1e-3, reach));
  k.flank.set(side === "L" ? 0.61 : -0.61, -0.72, -0.32), character.body.getWorldQuaternion(k.pose), k.flank.applyQuaternion(k.pose), k.flank.addScaledVector(k.axis, -k.flank.dot(k.axis)).normalize();
  let projection = (d * d + l12 * l12 - l22 * l22) / (2 * d);
  k.mid.copy(k.base).addScaledVector(k.axis, projection).addScaledVector(k.flank, Math.sqrt(Math.max(0, l12 * l12 - projection * projection))), k.contact.copy(k.base).addScaledVector(k.axis, d), campJoineryAim41(shoulder, elbow, k.mid, k), campJoineryAim41(elbow, hand, k.contact, k);
}
var CampJoineryView41 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, stage.joineryView41 = this, this.quiet = matchMedia("(prefers-reduced-motion: reduce)");
    let k = this.solver = {};
    for (let key of ["joint", "tip", "a", "b", "base", "el", "end", "axis", "flank", "mid", "contact", "target"]) k[key] = new T();
    for (let key of ["delta", "pose", "parent"]) k[key] = new pe();
    this.dot = new rt();
  }
  create() {
    this.site = campJoineryStructure41(), this.stage.scene.add(this.site), this.lodge = campJoineryLodge41(), this.stage.scene.add(this.lodge), this.store = campJoineryStack41(), this.site.add(this.store.m), this.plane = campJoineryPlane41(), this.site.add(this.plane), this.chips = campJoineryChips41(), this.site.add(this.chips), this.planks = campJoineryBoards41(), this.site.add(this.planks), this.personLoad = campJoineryBoards41(), this.stage.scene.add(this.personLoad), this.personLoad.visible = !1;
  }
  async resident() {
    this.loading = !0;
    let look = a1.forester;
    try {
      let body = await Xe(look.key), c = new _n(body, { ...look.palette, Vest: "#826146", Pants: "#4c5653", Shirt: "#aeb399", Hat: "#697d64" }, 1.23, !1, { hide: look.hide });
      this.person = c, c.root.name = "Springwood · resident joiner", c.root.visible = !1, c.root.add(ui(0.34, 0.25)), this.stage.scene.add(c.root);
      let b = new CampTimberBatch();
      b.quad([-0.122, 0.741, 0.1], [0.12, 0.741, 0.1], [0.145, 0.409, 0.165], [-0.146, 0.409, 0.165], "#8f704c"), b.quad([-0.075, 0.548, 0.151], [0.06, 0.548, 0.151], [0.058, 0.467, 0.16], [-0.073, 0.467, 0.16], "#a68054"), b.box(-0.019, 0.555, 0.158, 0.018, 0.108, 0.015, "#cbb380", -0.12), c.root.add(b.mesh("Joinery · apron"));
    } catch {
      this.retry = performance.now() + 5e3;
    } finally {
      this.loading = !1;
    }
  }
  carrying(mesh, pos, yaw, ids) {
    campJoineryBoardsLoad41(mesh, ids), mesh.visible && (mesh.position.set(pos.x + 0.27 * Math.sin(yaw), 0.728, pos.z + 0.27 * Math.cos(yaw)), mesh.rotation.set(0, yaw, 0));
  }
  workpiece(j) {
    if (!j)
      return this.fit && (this.fit.root.visible = !1), 0;
    let ids = j.wood?.length === 3 ? j.wood : ["plank_pine", "plank_pine", "plank_pine"], key = ids.join("|");
    if (this.fit?.stamp !== key) {
      if (this.fit) {
        this.site.remove(this.fit.root);
        for (let bit of this.fit.bits)
          bit.m.geometry.dispose(), bit.m.material.dispose();
      }
      this.fit = campJoineryFitting41(ids), this.fit.root.position.y = campJoineryTable41.y, this.site.add(this.fit.root);
    }
    let f = Math.max(0, Math.min(1, 1 - j.left / (j.total || 1)));
    return this.fit.root.visible = !0, campJoineryFittingPose41(this.fit, f), f;
  }
  prepareHands(actor, p, phase, where, manual) {
    let k = this.solver, t = campJoineryTable41, contact = phase < 0.31, sx2 = Math.max(-0.72, Math.min(0.72, p.x - t.x)), sz = Math.max(-0.19, Math.min(0.19, p.z - t.z)), dx2 = t.x + sx2 - p.x, dz = t.z + sz - p.z, yaw = Math.atan2(dx2, dz);
    manual ? actor.body.rotation.y = yaw : actor.root.rotation.y = yaw, actor.root.updateWorldMatrix(!0, !0);
    let stroke = 0.5 - 0.5 * Math.cos(where * Math.PI * 2), x = sx2 * 0.73 + (this.quiet.matches ? 0 : (stroke - 0.5) * 0.216);
    this.plane.position.set(contact ? x : 0.635, contact ? 0.716 : 0.642, contact ? sz * 0.8 : -0.241);
    let y = contact ? 0.813 : phase < 0.72 ? 0.96 : 0.864;
    return k.target.set(t.x + x + 0.077, y + 0.01, t.z + (contact ? sz * 0.8 : sz * 0.62)), campJoineryArm41(actor, "R", k.target, k), k.target.set(t.x + sx2 * 0.68 - 0.155, t.y + 0.01 + (contact ? 0.067 : 0.23), t.z + sz * 0.68), campJoineryArm41(actor, "L", k.target, k), contact;
  }
  particles(p, phase, clock, active) {
    if (this.chips.visible = !!active && phase < 0.31 && !this.quiet.matches, !this.chips.visible) return;
    let from = this.plane.position, stroke = (clock % 1 + 1) % 1;
    for (let i = 0; i < 6; i++) {
      let f = (stroke + 0.87 - i * 0.065 + 1) % 1, visible = f < 0.42, x = from.x + f * 0.58, z = from.z + 0.046 * Math.sin(i * 4.16) + f * (0.12 + i * 0.021);
      this.dot.position.set(x, from.y + 0.02 + f * 0.64 - f * f * 1.5, z), this.dot.rotation.set(i * 0.78 + f * 8, f * 5, i + f * 4), this.dot.scale.setScalar(visible ? 1 : 0), this.dot.updateMatrix(), this.chips.setMatrixAt(i, this.dot.matrix);
    }
    this.chips.instanceMatrix.needsUpdate = !0;
  }
  update() {
    let g = this.g, j = g.joinery41, h = g.world.hero, t = campJoineryTable41, near = Math.hypot(h.x - t.x, h.z - t.z) < 33, inHands = j?.built && !g.passenger39?.aboard && j.hand?.length ? j.hand : null;
    if (inHands && !this.handLoad && (this.handLoad = campJoineryBoards41(), this.handLoad.name = "Joinery · carried by forester", this.stage.scene.add(this.handLoad)), this.handLoad && this.carrying(this.handLoad, h, h.rot || 0, inHands), !j?.built || !near) {
      this.site && (this.site.visible = this.lodge.visible = this.personLoad.visible = !1, this.person && (this.person.root.visible = !1));
      return;
    }
    this.site || this.create(), this.site.visible = !0, this.lodge.visible = !!j.staff;
    let now = g.time, dt = Math.max(0, Math.min(0.15, now - (this.last ?? now)));
    this.last = now;
    let ready = Math.min(8, Math.max(0, j.ready || 0));
    if (this.store.m.visible = ready > 0, ready) {
      let end = this.store.ends[ready - 1], geom = this.store.m.geometry;
      geom.drawRange.count !== end && geom.setDrawRange(0, end);
      for (let i = 0; i < ready; i++) campKitShade50(this.store.m, j.kits50[i], i);
    }
    this.planks.position.set(4.65, 0.135, -0.22), campJoineryBoardsLoad41(this.planks, j.parts);
    let f = this.workpiece(j.job), w = j.worker, working = !!j.job && !j.job.hand && w?.phase === "bench", heroJob = !!j.job?.hand && campJoineryNear41(g);
    this.heroJob = heroJob, this.heroPhase = f, this.clock = j.job ? (j.job.total - j.job.left) * 1.45 : 0, this.plane.position.set(0.635, 0.642, -0.241), j.staff && w && !this.person && !this.loading && !(this.retry > performance.now()) && this.resident(), this.personLoad.visible = !1;
    let p = this.person;
    if (p && (p.root.visible = !!j.staff && !!w, p.root.visible)) {
      let count = w.load?.length || 0, walking = w.walking;
      p.root.position.set(w.x, 0.03, w.z), p.root.rotation.y = w.rot || 0, p.play(walking && count && p.has("Walk_Carry") ? "Walk_Carry" : walking ? "Walk" : "Idle", 0.14), p.mixer.update(dt), this.carrying(this.personLoad, w, w.rot || 0, w.load), working && this.prepareHands(p, w, f, this.clock, !1);
    }
    this.particles(w, f, this.clock, working && p);
  }
  heroPose() {
    let stage = this.stage, h = this.g.world.hero, j = this.g.joinery41, actor = stage.hero?.char;
    if (!actor || !j?.built || this.g.passenger39?.aboard) return;
    let manual = this.site?.visible && this.heroJob && j.job?.hand, carrying = !!j.hand?.length;
    if (!manual && !carrying && !this.g.inn44?.fit?.hand || (stage.handAxe?.group && (this.axeWas = stage.handAxe.group.visible, stage.handAxe.group.visible = !1), !manual)) return;
    let f = this.heroPhase, t = campJoineryTable41, p = this.stage.hero.root.position, z = t.z + 0.47, x = Math.max(t.x - 0.69, Math.min(t.x + 0.69, h.x)), step = Math.min(1, Math.max(0, j.job.total - j.job.left) * 4 + 0.13);
    p.x = h.x + (x - h.x) * step, p.z = h.z + (z - h.z) * step, this.prepareHands(actor, p, f, this.clock, !0), this.particles(h, f, this.clock, !0);
  }
  restoreHero() {
    this.axeWas !== void 0 && (this.stage.handAxe?.group && (this.stage.handAxe.group.visible = this.axeWas), this.axeWas = void 0);
  }
}, CampMarketView40 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.people = /* @__PURE__ */ new Map(), this.assets = /* @__PURE__ */ new Map(), this.houses = [], this.built = 0;
  }
  async prepare(id2, entry) {
    entry.pending = !0;
    try {
      [entry.body, entry.chair] = await Promise.all([Xe(entry.look.key), id2 === "chair" ? Xe("q:PaddedChair") : null]);
    } catch {
      entry.retry = performance.now() + 5e3;
    } finally {
      entry.pending = !1;
    }
  }
  actor(id2) {
    if (this.people.has(id2)) return this.people.get(id2);
    let entry = this.assets.get(id2);
    if (entry || (entry = { look: campMerchantLook40(id2) }, this.assets.set(id2, entry)), !entry.body)
      return !entry.pending && !(entry.retry > performance.now()) && this.prepare(id2, entry), null;
    let look = entry.look, c = new _n(entry.body, look.palette, look.height, !1, { hide: look.hide });
    c.root.name = "market40-" + id2, this.stage.scene.add(c.root);
    let load = id2 === "chair" ? entry.chair.scene.clone(!0) : id2 === "timber" ? campMarketWaybill40() : id2 === "boards" ? campCraftModel38("boards").mesh("Purchased boards") : campMarketCrate40();
    return id2 === "chair" ? (load.name = "Purchased armchair", load.scale.setScalar(0.66), load.position.set(0.05, 0.57, 0.46)) : id2 === "boards" ? (load.scale.set(0.94, 0.73, 0.94), load.position.set(0.06, 0.67, 0.3)) : (load.scale.setScalar(id2 === "timber" ? 1 : 0.86), load.position.set(0.02, 0.7, 0.275)), c.root.add(load), this.people.set(id2, { c, load }), this.people.get(id2);
  }
  show(id2, p, walk, hold, work, dt) {
    let h = this.g.world.hero;
    if (Math.hypot(h.x - p.x, h.z - p.z) > 30) return;
    let actor = this.actor(id2);
    if (!actor) return;
    let { c, load } = actor;
    c.root.visible = !0, c.root.position.set(p.x, 0.045, p.z), c.root.rotation.y = p.rot || 0, hold && id2 === "chair" && campTintChair38(load, p.wood || "plank_oak"), c.play(walk ? hold && c.has("Walk_Carry") ? "Walk_Carry" : "Walk" : work && c.has("Interact") ? "Interact" : "Idle", 0.18), c.mixer.update(dt), load.visible = hold, hold && walk && (load.rotation.z = 0.018 * Math.sin(this.g.time * 5.2));
  }
  tick() {
    let g = this.g, s = g.market40;
    for (let a of this.people.values()) a.c.root.visible = !1;
    if (!s) return;
    let now = g.time, dt = Math.max(0, Math.min(0.16, now - (this.last ?? now)));
    if (this.last = now, !!campMarketOpen40(g)) {
      for (let i = this.built; i < s.level; i++) {
        let second = !!i, x = second ? -12.66 : -9.52, z = second ? -60.87 : -70.32;
        g.world.addObstacle({ x, z, r: 1.1, market40: !0 }), g.workers.estateNavKey = null, this.built++;
      }
      for (let i = 0; i < s.level; i++) {
        let near = Math.hypot(g.world.hero.x + 9, g.world.hero.z + 65) < 40;
        near && !this.houses[i] && (this.houses[i] = campMarketOffice40(!!i), this.stage.scene.add(this.houses[i])), this.houses[i] && (this.houses[i].visible = near);
      }
      for (let b of s.calls) this.show(b.kind, b, b.walking && b.phase !== "choose", b.phase === "leave" && b.qty > 0, b.phase === "choose", dt);
      s.level && this.show("clerk", s.clerk, s.clerk.walking && s.clerk.phase !== "desk", s.clerk.qty > 0, s.clerk.phase === "desk", dt), s.level === 2 && this.show("assistant", { x: -12.54, z: -59.48, rot: 0.43 }, !1, !1, s.calls.length > 1, dt);
    }
  }
}, CampMarketDesk40 = class {
  constructor(g, hud, journal, save, stop) {
    Object.assign(this, { g, hud, journal, save, stop });
  }
  open() {
    let g = this.g, w = estateWords;
    if (!campMarketOpen40(g)) {
      this.hud.openHabitat38("town");
      return;
    }
    this.stop();
    let r = this.panel = this.hud.mountSheet(
      "trade40",
      it.bag,
      w("Торговые ряды", "Market square"),
      '<div class="mk40-tiles"></div><div class="mk40-ledger"><b></b><progress></progress><p></p></div><p class="mk40-shift"></p><button class="mk40-main" type="button"></button>',
      "mk40-sheet"
    ), list = r.querySelector(".mk40-tiles");
    for (let kind of campMarketKinds40) {
      let offer = campMarketOffers40[kind], row = document.createElement("button");
      if (row.type = "button", row.dataset.customer = kind, row.innerHTML = '<canvas width="66" height="50" aria-hidden="true"></canvas><span><b></b><small></small></span><strong></strong>', kind === "meat") {
        let icon = document.createElement("i");
        icon.innerHTML = ia("meat"), icon.setAttribute("aria-hidden", "true"), row.firstChild.replaceWith(icon);
      } else
        row.firstChild.getContext("2d").drawImage(campGuideSprite38(offer.model), 27, kind === "chair" ? 37 : 62, 116, kind === "chair" ? 115 : 94, 0, 0, 66, 50);
      row.onclick = () => {
        let s = g.market40, customer = s.calls.find((v) => v.kind === kind), target = kind === "timber" && s.onTrain ? campNorthStops38.woods : customer || offer.shop;
        this.journal.navigateToTask({ spot: { x: target.x, z: target.z } }) && this.hud.closeSheet();
      }, list.append(row);
    }
    r.querySelector(".mk40-main").onclick = () => {
      let s = g.market40;
      s.open = !s.open, s.cool = 0, s.open && campMarketInvite40(g), g.estateCommitted = !0, this.save(), this.paint();
    }, this.paint();
  }
  paint() {
    let r = this.panel;
    if (!r?.isConnected) return;
    let g = this.g, s = g.market40, w = estateWords, set = (el2, v) => {
      el2.textContent !== v && (el2.textContent = v);
    };
    for (let row of r.querySelectorAll("[data-customer]")) {
      let kind = row.dataset.customer, o = campMarketOffers40[kind], b = s.calls.find((c) => c.kind === kind), locked = kind === "chair" && !(SettlementLogic.knownSite(g)?.delivered > 0) || kind === "timber" && !g.forestLine38.concession40?.open, supply = campMarketAvailable40(g, kind), inTransit = kind === "timber" && (s.onTrain || s.atRidge), n = b?.want || Math.min(o.lots[s.level], supply);
      set(row.querySelector("b"), w(...o.name));
      let status = b ? b.phase === "walk" ? w("Идёт за заказом", "Walking to collect") : b.phase === "choose" ? w("Осматривает товар", "Inspecting goods") : b.qty ? w("Заказ принят", "Order collected") : w("Уходит без покупки", "Leaving empty-handed") : locked ? kind === "chair" ? w("Сначала кресло на кордон", "Deliver a chair to the lodge") : w("Откройте Дальний бор", "Open Far Forest") : supply >= o.minimum ? w("Готово к продаже", "Ready to sell") : kind === "meat" ? w("На кухне останется 3", "Kitchen keeps 3") : kind === "boards" ? w("На стройку останется 2", "Builders keep 2") : w("Ждёт поставку", "Awaiting stock");
      inTransit && (status = s.onTrain ? w("В вагоне на разъезд", "On the train to the siding") : w("В штабеле к погрузке", "Stacked for the train")), set(row.querySelector("small"), w(...o.goods) + " · " + status), set(row.querySelector("strong"), inTransit || n ? "×" + (inTransit || n) : "—"), row.disabled = locked, row.setAttribute("aria-label", w(...o.name) + " · " + w(...o.goods) + " · " + status);
    }
    let goal = campMarketTiers40[s.level], bar = r.querySelector("progress");
    bar.hidden = !goal, set(r.querySelector(".mk40-ledger b"), s.level === 0 ? w("Приказчицкий дом", "Clerk’s house") : s.level === 1 ? w("Гостиный двор", "Merchants’ lodge") : w("Гостиный двор открыт", "Merchants’ lodge is open")), goal ? (bar.value = Math.min(s.trades / goal.trades, s.fund / goal.coins), bar.max = 1, set(r.querySelector(".mk40-ledger p"), w("Сделки ", "Sales ") + Math.min(s.trades, goal.trades) + "/" + goal.trades + " · " + w("На стройку ", "Building fund ") + s.fund + "/" + goal.coins + " " + w("мон.", "coins") + ". " + w("До четверти выручки идёт на новый дом.", "Up to a quarter of sales goes toward the new house."))) : set(r.querySelector(".mk40-ledger p"), w("Наняты два жителя. Вся выручка поступает в кассу.", "Two residents hired. All sales now go to the till.")), set(r.querySelector(".mk40-shift"), s.level ? w("Жители рядов ", "Market staff ") + s.level + " · " + w("Обеды ", "Meals ") + s.rations + (s.wagon + s.dock + s.clerk.qty ? " (+" + (s.wagon + s.dock + s.clerk.qty) + " " + w("в пути", "on the way") + ")" : "") + " · " + w("Сделки ", "Sales ") + s.trades : w("Покупатели приходят за готовым товаром.", "Customers come for goods you have in stock."));
    let btn = r.querySelector(".mk40-main");
    set(btn, s.open ? w("Закрыть приём заказов", "Close order book") : w("Открыть торговлю", "Open for trade")), btn.setAttribute("aria-pressed", String(s.open));
  }
  tick(now) {
    this.panel?.isConnected && now >= (this.next || 0) && (this.next = now + 450, this.paint());
  }
}, campBenchShop41 = { x: -28.25, z: -95.02 }, campBenchPort41 = { x: -19.06, z: -87.84 }, campBenchOffers41 = [
  { name: ["Лавка на разъезде", "Siding bench"], stop: "woods", qty: 1, price: 66 },
  { name: ["Платформа лагеря", "Camp platform"], stop: "camp", qty: 2, price: 132 },
  { name: ["Сад у разъезда", "Station garden"], stop: "woods", qty: 3, price: 210 },
  { name: ["Мебель для постоялого двора", "Coaching inn furniture"], stop: "camp", qty: 4, price: 280 }
], campBenchSites41 = [
  [{ x: 2.77, z: -56.92, yaw: 1.48 }],
  [{ x: 5.76, z: -13.65, yaw: -0.9 }, { x: 4.35, z: -15.42, yaw: -0.9 }],
  [{ x: -1.15, z: -69.94, yaw: -1.25 }, { x: -3.19, z: -71.41, yaw: 0.04 }, { x: -5.4, z: -70.77, yaw: 0.85 }],
  [{ x: 4.3, z: -9.05, yaw: 0 }]
], campBenchDocks41 = { woods: { x: 3.54, z: -58.12 }, camp: { x: 3.89, z: -11.66 } }, campBenchFurniture41 = campBenchSites41.slice(0, 3).flat();
function campBenchOffer41(s) {
  return campBenchOffers41[Math.min(3, s.orders)];
}
function campBenchPlace41(s, index) {
  let sites = campBenchSites41[Math.min(s.orders, 3)];
  return sites[Math.min(index, sites.length - 1)];
}
function campBenchSpot41(site, side = 0, front = 0) {
  let c = Math.cos(site.yaw), n = Math.sin(site.yaw);
  return { x: site.x + side * c + front * n, z: site.z - side * n + front * c, yaw: site.yaw };
}
function campBenchNPC41(raw, start, phases) {
  return { ...campMarketPerson40(raw, start), phase: phases.includes(raw?.phase) ? raw.phase : phases[0], load: raw?.load === 1 ? 1 : 0 };
}
function campBenchRestore41(raw) {
  let v = raw || {}, orders = campMarketQty40(v.orders, 1e7), s = {
    orders,
    finishes50: campKitList50(v.finishes50, 6),
    units: campMarketQty40(v.units, 4e7),
    gross: campMarketQty40(v.gross, 4e9),
    auto: orders > 0 && v.auto === !0,
    picker: campBenchNPC41(v.picker, campBenchShop41, ["home", "take", "dock"]),
    ticket: null,
    receipt69: null
  }, receipt = v.receipt69;
  receipt && typeof receipt == "object" && orders > 0 && Number(receipt.order) > 0 && Number(receipt.coins) > 0 && (s.receipt69 = { order: Math.min(orders, campMarketQty40(receipt.order, 1e7)), coins: campMarketQty40(receipt.coins, 1e7), kind: receipt.kind === "inn" ? "inn" : "bench" }), s.exit = v.exit && typeof v.exit == "object" ? {
    ...campMarketPerson40(v.exit, campBenchDocks41.woods),
    cart: v.exit.cart === !0,
    wood50: v.exit.cart === !0 ? campKitList50(v.exit.wood50, 4) : [],
    stop: v.exit.stop === "camp" ? "camp" : "woods",
    payDue: v.exit.cart === !0 ? campMarketQty40(v.exit.payDue, 280) : 0,
    phase: v.exit.phase === "unload" ? "unload" : "road",
    unloadLeft: v.exit.phase === "unload" ? Math.max(0, Math.min(2.4, Number(v.exit.unloadLeft) || 0)) : 0
  } : null;
  let t = v.ticket;
  if (!t || typeof t != "object")
    return s.picker.load = 0, s.picker.phase = "home", s;
  let offer = campBenchOffer41(s);
  return s.ticket = {
    dock: campMarketQty40(t.dock, offer.qty),
    car: campMarketQty40(t.car, offer.qty),
    landed: campMarketQty40(t.landed, offer.qty),
    placed: campMarketQty40(t.placed, offer.qty),
    time: Math.min(4, Math.max(0, Number(t.time) || 0)),
    worker: campBenchNPC41(t.worker, campBenchDocks41[offer.stop], ["wait", "place", "fit", "return"])
  }, s.ticket.wood50 = campKitList50(t.wood50, Math.min(offer.qty, campBenchCount41(s))), s;
}
function campBenchBook41(g) {
  let s = g.benchOrders41;
  if (!s || s.ticket || s.exit || !g.joinery41?.built || !g.forestLine38?.rail || s.orders >= 3 && !g.market40.open) return !1;
  let offer = campBenchOffer41(s);
  return s.ticket = { dock: 0, car: 0, landed: 0, placed: 0, wood50: [], time: 0, worker: campBenchNPC41(null, campBenchDocks41[offer.stop], ["wait"]) }, g.estateCommitted = !0, !0;
}
function campBenchSettled41(g, group, index) {
  let s = g.benchOrders41;
  return !!s && (s.orders > group || s.orders === group && (s.ticket?.placed || 0) > index);
}
function campBenchCount41(s) {
  let t = s.ticket;
  return t ? t.placed + t.dock + t.car + t.landed + t.worker.load + s.picker.load : 0;
}
function campBenchRail41(g, arrival) {
  let s = g.benchOrders41, t = s?.ticket;
  if (!(!t || !g.forestLine38?.rail))
    if (arrival === "ridge" && t.dock) {
      let room = 4 - t.car - (["platform", "rail"].includes(g.breadFair42?.setup) ? 1 : 0) - (g.store44?.shopFreight47 === "train" ? 1 : 0), count = Math.max(0, Math.min(room, t.dock));
      t.car += count, t.dock -= count, count && (g.estateCommitted = !0);
    } else t.car && (campBenchOffer41(s).stop === "woods" ? arrival === "return" : arrival === "camp") && (t.landed += t.car, t.car = 0, g.estateCommitted = !0);
}
function campBenchTick41(g, dt) {
  let s = g.benchOrders41;
  if (!s || !g.joinery41?.built || !(dt > 0)) return;
  if (!g.campBaggageShelf50) {
    for (let z of [-12.22, -11.14]) g.world.addObstacle({ x: 5.15, z, r: 0.49, baggage50: !0 });
    g.campBaggageShelf50 = !0, g.workers.estateNavKey = null;
  }
  let installed = s.orders >= 3 ? 6 : [0, 1, 3][s.orders] + (s.ticket?.placed || 0);
  for (let i = g.benchSolids41 || 0; i < installed; i++) {
    for (let side of [-0.4, 0.4]) {
      let p3 = campBenchSpot41(campBenchFurniture41[i], side, -0.06);
      g.world.addObstacle({ x: p3.x, z: p3.z, r: 0.29, bench41: !0 });
    }
    g.benchSolids41 = i + 1, g.workers.estateNavKey = null;
  }
  if (s.exit) {
    let cargo = s.exit, dest = cargo.cart ? campYardDoor38 : campBenchDocks41[cargo.stop];
    if (cargo.phase === "unload") {
      if (cargo.unloadLeft = Math.max(0, cargo.unloadLeft - dt), cargo.walking = !1, cargo.unloadLeft === 0) {
        if (cargo.payDue) {
          let amount = cargo.payDue;
          s.gross += amount, campMarketCredit41(g, amount), s.receipt69 = { order: s.orders, coins: amount, kind: "inn" }, cargo.payDue = 0;
        }
        s.exit = null, g.estateCommitted = !0;
      }
    } else campYardWalk38(g, cargo, dest, dt, cargo.cart ? 1.88 : 2.12, 0.45) && (cargo.cart ? (cargo.phase = "unload", cargo.unloadLeft = 2.4, cargo.walking = !1) : s.exit = null, g.estateCommitted = !0);
  }
  !s.ticket && s.auto && campBenchBook41(g);
  let t = s.ticket, p = s.picker, offer = campBenchOffer41(s);
  if (campShopFreightRunner47(g, p, dt) || (t && p.phase === "home" && g.joinery41.ready > (g.breadFair42?.setup === "order" ? 1 : 0) + campInnReserve44(g) && campBenchCount41(s) < offer.qty && (p.phase = "take"), p.phase === "take" && campYardWalk38(g, p, campBenchShop41, dt, 2.28, 0.38) ? t && g.joinery41.ready > (g.breadFair42?.setup === "order" ? 1 : 0) + campInnReserve44(g) && campBenchCount41(s) < offer.qty ? (t.wood50.push(campJoineryTakeKit50(g)), p.load = 1, p.phase = "dock", g.estateCommitted = !0) : p.phase = "home" : t && p.phase === "dock" && campYardWalk38(g, p, campBenchPort41, dt, 2.15, 0.42) ? (t.dock += p.load, p.load = 0, p.phase = "home", g.estateCommitted = !0) : p.phase === "home" && campYardWalk38(g, p, campBenchShop41, dt, 2.25, 0.44)), !t) return;
  let w = t.worker, landing = campBenchDocks41[offer.stop], site = campBenchPlace41(s, t.placed);
  if (w.phase === "wait" && t.landed)
    t.landed--, w.load = 1, w.phase = "place", g.estateCommitted = !0;
  else if (w.phase === "place" && campYardWalk38(g, w, campBenchSpot41(site, 0, 0.67), dt, 2, 0.34))
    w.phase = "fit", w.rot = site.yaw + Math.PI, w.walking = !1, t.time = s.orders < 3 ? 3.8 : 1.1, g.estateCommitted = !0;
  else if (w.phase === "fit") {
    if (t.time = Math.max(0, t.time - dt), t.time) return;
    if (w.load && s.orders < 3 && (s.finishes50[[0, 1, 3][s.orders] + t.placed] = t.wood50[t.placed] || null), t.placed += w.load, w.load = 0, w.phase = "return", t.placed === offer.qty) {
      let isCart = s.orders >= 3;
      s.exit = {
        x: w.x,
        z: w.z,
        rot: w.rot,
        stop: offer.stop,
        cart: isCart,
        wood50: isCart ? t.wood50 : [],
        phase: "road",
        unloadLeft: 0,
        payDue: isCart ? offer.price : 0
      }, s.units += t.placed, s.orders++, isCart || (s.gross += offer.price, campMarketCredit41(g, offer.price), s.receipt69 = { order: s.orders, coins: offer.price, kind: "bench" }), s.ticket = null;
    }
    g.estateCommitted = !0;
  } else w.phase === "return" && campYardWalk38(g, w, landing, dt, 2.23, 0.4) && (w.phase = "wait");
}
function campBenchGuestSeat41(g, t, i) {
  let group, index = 0;
  if (t.phase === "waitNorth") group = 0;
  else if (t.phase === "waitCamp" || t.phase === "shop51" && i === 1 && t.people[i].arrived)
    group = 1, index = i;
  else if (t.phase === "picnic41")
    group = 2, index = i;
  else return null;
  if (!campBenchSettled41(g, group, index)) return null;
  let seat = campBenchSites41[group][index];
  return campBenchSpot41(seat, group === 0 ? i ? 0.34 : -0.34 : 0, 0.035);
}
function campBenchWalkGoal41(g, t, i, route) {
  if (route === "avenue48") return campAvenueWalkingSpot48(g, i);
  let group, site, side = 0;
  return route === "north" && campBenchSettled41(g, 0, 0) && (group = 0, site = 0, side = i ? 0.34 : -0.34), route === "camp" && campBenchSettled41(g, 1, i) && (group = 1, site = i), route === "garden41" && (group = 2, site = i), group === void 0 ? campOutingStops39[route][i] : campBenchSpot41(campBenchSites41[group][site], side, 0.47);
}
function campBenchStatus41(g) {
  let s = g.benchOrders41, t = s.ticket, w = estateWords;
  if (!t && s.exit) {
    let due = s.exit.payDue > 0;
    return s.exit.phase === "unload" ? due ? w("Мебель разгружают у постоялого двора. Оплата после приёмки.", "Furniture is being unloaded at the inn. Payment follows delivery.") : w("Мебель разгружают. Заказ уже оплачен.", "The furniture is unloading. This order was already paid.") : s.exit.cart ? due ? w("Мебель везут в постоялый двор. Оплата после разгрузки.", "The furniture cart is heading to the inn. Payment follows unloading.") : w("Оплаченная мебель едет в постоялый двор.", "Paid furniture is on its way to the inn.") : w("Заказ оплачен. Мастер возвращается на станцию.", "Order paid. The fitter is returning to the station.");
  }
  return t ? t.worker.phase === "fit" ? s.orders < 3 ? w("Мастер собирает скамью на месте.", "The fitter is assembling the bench.") : w("Возчик принимает мебель.", "The carter is receiving the goods.") : t.landed || t.worker.load ? w("Комплекты на месте. Идёт разгрузка.", "The kits have arrived and are being unloaded.") : t.car ? w("В багажном вагоне · ", "On the train · ") + t.car : t.dock ? w("На платформе Ключевого бора · ", "On the Springwood platform · ") + t.dock : s.picker.load ? w("Носильщик идёт с комплектом к поезду.", "The porter is carrying a kit to the train.") : w("Ждём скамью из столярной мастерской.", "Waiting for a bench from the joinery.") : s.orders >= 3 && !g.market40.open ? w("Оптовые заказы ждут открытия торговых рядов.", "Open the market to receive wholesale orders.") : w("Готовые комплекты заберут прямо у столяра.", "The porter collects finished kits at the workshop.");
}
function campBenchParcelState65(cargo) {
  let unloading = cargo?.phase === "unload", left = unloading ? Math.max(0, Math.min(2.4, Number(cargo.unloadLeft) || 0)) : 2.4, remaining = Math.max(0, Math.min(4, Math.ceil(left / 0.6 - 1e-9))), progress = unloading && remaining ? Math.max(0, Math.min(1, remaining - left / 0.6)) : 0;
  return { remaining, unloaded: 4 - remaining, progress };
}
function campBenchShipment65(g) {
  let s = g.benchOrders41, t = s.ticket, o = campBenchOffer41(s), freight = s.exit?.cart ? s.exit : null, w = estateWords, parcels = freight ? campBenchParcelState65(freight) : null, max = freight ? 4 : s.exit ? campBenchOffers41[Math.max(0, Math.min(3, s.orders - 1))].qty : o.qty, count = freight ? freight.phase === "unload" ? parcels.unloaded : 4 : s.exit ? max : t?.placed || 0, phase = freight ? freight.phase === "unload" ? "unload" : "road" : s.exit ? "return" : t ? "assembly" : "offer", due = freight ? freight.payDue || 0 : s.exit ? 0 : o.price, title = freight ? w("Мебель постоялого двора", "Coaching inn furniture") : s.exit ? w("Заказ доставлен", "Order delivered") : w(...o.name), caption = phase === "road" ? w("В пути · 4/4", "In transit · 4/4") : phase === "unload" ? w("Принято · ", "Received · ") + count + "/4" : phase === "return" ? w("Заказ оплачен", "Order paid") : count + "/" + max + " " + w("компл.", "kits"), payout = due ? "+" + due : "✓", payoutLabel = freight && due ? w("Оплата после приёмки · ", "Payment on delivery · ") + due : s.exit && !due ? w("Оплачено", "Paid") : w("Цена заказа · ", "Order value · ") + due;
  return { count, max, phase, due, title, caption, payout, payoutLabel, status: freight || s.exit ? campBenchStatus41(g) : campJoineryOrderText50(g) };
}
function campBenchControl41(box, g, hud, save) {
  let w = estateWords;
  box.innerHTML = '<div class="bn41-heading"><b></b><small></small></div><progress></progress><p role="status"></p><div class="bn41-actions"><button type="button" data-bench41="book"></button><button type="button" data-bench41="auto"></button></div><output class="bn41-last" aria-live="polite" hidden></output>';
  let q = (s) => box.querySelector(s), book = q("[data-bench41=book]"), auto = q("[data-bench41=auto]"), sig = "", draw = () => {
    let s = g.benchOrders41;
    if (!s || (box.hidden = !g.joinery41.built, box.hidden)) return;
    let t = s.ticket, v = campBenchShipment65(g), reward = q("[data-bench65-reward]"), receipt = s.receipt69, parts = [qa(), s.orders, s.auto, v.phase, v.count, v.max, v.status, v.due, g.market40.open, !!reward, receipt?.order || 0, receipt?.coins || 0].join("|");
    if (parts === sig) return;
    sig = parts, q("b").textContent = v.title, q("small").textContent = v.caption + (reward ? "" : v.due ? " · " + v.payout + " " + w("мон.", "coins") : ""), q("progress").max = v.max, q("progress").value = v.phase === "return" ? v.max : v.count, q("progress").setAttribute("aria-label", v.caption), q("p").textContent = v.status;
    let last = q(".bn41-last");
    if (last && (last.hidden = !receipt, receipt)) {
      let label = w("Касса · заказ", "Till · order") + " №" + receipt.order + " · +" + receipt.coins + w(" мон.", " coins");
      last.textContent !== label && (last.textContent = label), last.setAttribute("aria-label", label);
    }
    reward && (reward.textContent = v.payout, reward.parentElement.setAttribute("aria-label", v.payoutLabel), reward.parentElement.title = v.payoutLabel), book.hidden = !!t || !!s.exit, book.textContent = s.orders >= 3 && !g.market40.open ? w("К торговым рядам", "Go to the market") : w("Принять заказ", "Accept order"), auto.hidden = !s.orders, auto.textContent = s.auto ? w("Заказы принимаются автоматически", "Accepting orders automatically") : w("Принимать следующие заказы", "Accept future orders"), auto.setAttribute("aria-pressed", String(s.auto));
  };
  return book.onclick = () => {
    if (g.benchOrders41.orders >= 3 && !g.market40.open) {
      hud.openMarket40();
      return;
    }
    campBenchBook41(g) && (pt.play("upgrade_bought", { vol: 0.32 }), save()), draw();
  }, auto.onclick = () => {
    let s = g.benchOrders41;
    s.orders && (s.auto = !s.auto, g.estateCommitted = !0, save(), draw());
  }, draw(), draw;
}
function campCivicBench41(ids = null) {
  let wood = ids?.map((id2) => campJoineryWood41[id2]), b = new CampTimberBatch(), paint = "#607d68", join = "#906b44", nut = "#c5a16c";
  for (let x of [-0.61, 0.61]) {
    for (let z of [-0.21, 0.22]) campCookRod35(b, [x, 0.015, z * 1.23], [x, 0.43, z], 0.049, 0.057, paint, 6);
    b.box(x, 0.38, 0, 0.125, 0.13, 0.58, join), campCookRod35(b, [x, 0.26, -0.17], [x, 0.88, -0.32], 0.049, 0.043, paint, 5);
  }
  b.box(0, 0.23, 0.11, 1.28, 0.07, 0.066, join);
  for (let i = 0; i < 3; i++) b.box(0, 0.474, -0.181 + i * 0.18, 1.64, 0.07, 0.167, wood ? wood[i] : i === 1 ? "#c09762" : "#b48858");
  for (let i = 0; i < 2; i++) b.box(0, 0.692 + i * 0.154, -0.269 - i * 0.034, 1.62, 0.127, 0.052, wood ? wood[i + 1] : i ? nut : "#bc925f");
  for (let x of [-0.61, 0.61]) for (let y of [0.69, 0.848]) campCookRod35(b, [x, y, -0.23], [x, y, -0.2], 0.016, 0.014, "#695b45", 7);
  return b.mesh("Estate · installed garden bench");
}
function campCivicGarden41() {
  let b = new CampTimberBatch(), beds = [[-0.65, -70.54, 0.15, "#b88978"], [-2.2, -72.17, 1.07, "#e7cb86"], [-4.3, -72.15, -0.04, "#b08ca0"]];
  for (let [x, z, a, bloom] of beds) {
    let cn2 = Math.cos(a), sn2 = Math.sin(a), pt2 = (u, v) => [x + cn2 * u - sn2 * v, z + sn2 * u + cn2 * v];
    for (let i = 0; i < 7; i++) {
      let [px2, pz] = pt2((i - 3) * 0.225, 0);
      b.box(px2, 0.095, pz, 0.27, 0.18, 0.28, i % 2 ? "#9a967c" : "#b3aa8c");
    }
    for (let i = 0; i < 12; i++) {
      let [px2, pz] = pt2((i % 6 - 2.5) * 0.25, Math.floor(i / 6) * 0.22 - 0.28), h = 0.2 + i * 7 % 4 * 0.04;
      if (campCookRod35(b, [px2, 0.04, pz], [px2 + 0.025, h, pz - 0.014], 0.011, 8e-3, "#66845e", 5), b.face([px2, 0.08, pz], [px2 - 0.083, 0.182, pz + 0.026], [px2, 0.19, pz], i % 3 ? "#688653" : "#94a16b"), b.face([px2, 0.09, pz], [px2 + 0.08, 0.21, pz - 0.034], [px2 + 0.01, 0.2, pz], "#84965e"), i % 3)
        for (let j = 0; j < 5; j++) {
          let r = j * 1.256;
          b.face([px2 + 0.025, h, pz - 0.014], [px2 + 0.025 + 0.052 * Math.cos(r), h + 0.027, pz - 0.014 + 0.052 * Math.sin(r)], [px2 + 0.025 + 0.049 * Math.cos(r + 0.98), h + 0.024, pz - 0.014 + 0.049 * Math.sin(r + 0.98)], bloom);
        }
    }
  }
  let mesh = b.mesh("Pine siding · planted garden");
  return mesh.castShadow = !1, mesh;
}
function campCivicVan41() {
  let car = campMarketWagon40();
  car.root.remove(car.load), car.load.geometry.dispose(), car.load.material.dispose(), car.root.name = "Pine railway · furniture van";
  let b = new CampTimberBatch();
  for (let x of [-0.54, 0.54]) for (let z of [-0.94, 0.94])
    b.box(x, 1.01, z, 0.071, 0.9, 0.079, "#897053"), b.box(x, 0.697, z, 0.09, 0.076, 0.096, "#6b7163");
  for (let side of [-1, 1])
    b.box(side * 0.546, 0.6, 0, 0.072, 0.1, 2.03, "#788d7c"), b.quad([0, 1.71, -1.05], [0, 1.71, 1.05], [side * 0.64, 1.49, 1.05], [side * 0.64, 1.49, -1.05], side < 0 ? "#639084" : "#4c776d"), b.box(side * 0.617, 1.48, 0, 0.058, 0.064, 2.12, "#d3af77");
  for (let z of [-0.948, 0.948]) for (let i = 0; i < 3; i++) b.box(0, 0.708 + i * 0.125, z, 1.08, 0.118, 0.058, i % 2 ? "#ae8b60" : "#ba976a");
  let frame = b.mesh("Canvas roof and end boards");
  car.root.add(frame);
  let kits = [];
  for (let i = 0; i < 4; i++) {
    let load = campJoineryKitModel41();
    load.rotation.y = Math.PI / 2, load.position.set((i % 2 - 0.5) * 0.443, 0.588 + Math.floor(i / 2) * 0.3, 0), kits.push(load), car.root.add(load);
  }
  return { ...car, kits };
}
function campBenchVanView41(view, g, move) {
  let s = g.benchOrders41;
  if (!s || !g.forestLine38.rail || !(view.benchVan41 || s.ticket || s.orders || g.store44?.shopFreight47 === "train" || g.breadFair42?.setup && g.breadFair42.setup !== "closed")) return;
  let car = view.benchVan41 ??= campCivicVan41();
  car.root.parent !== view.vehicle && view.vehicle.add(car.root), move(car, -8.14);
  for (let i = 0; i < car.kits.length; i++) campKitShade50(car.kits[i], i < (s.ticket?.car || 0) ? campBenchManifest50(s.ticket, "car", i) : null);
  car.kits.forEach((m, i) => m.visible = i < (s.ticket?.car || 0) + (g.breadFair42?.setup === "rail" ? 1 : 0) + (g.store44?.shopFreight47 === "train" ? 1 : 0));
}
function campBreadLane42(b, points, width) {
  campForestStrip40(b, points, width, 0.059, "#a89673"), campForestStrip40(b, points, width * 0.83, 0.063, "#bba984");
}
function campBreadMeadow42() {
  let b = new CampTimberBatch(), grass = new CampTimberBatch(), r = new za(42690), root = new rt();
  [
    [[-13, -62.65], [-15.2, -62.8], [-17.8, -63.36], [-20, -63.2], [-23.5, -62.54], [-26.8, -62.13], [-28.8, -62.33], [-31.9, -63.3], [-34.6, -63.15], [-37.5, -63.3], [-41.2, -63.2]],
    [[-21, -62.98], [-21.5, -61.5], [-22.9, -59.7], [-23.1, -58.5], [-21.5, -56.32], [-22.4, -55.75]],
    [[-24.3, -62.5], [-25.2, -60.7], [-25.75, -58.9], [-25.85, -56.4], [-26.5, -54.7]],
    [[-30, -62.7], [-30.5, -60.5], [-30.2, -58.4], [-30.5, -56.3], [-31.2, -55.25]],
    [[-27.1, -62.15], [-27.85, -62.76], [-28.25, -63.29]],
    [[-34.3, -63.15], [-33.4, -62.4], [-33.55, -60], [-35.2, -59.6], [-41.4, -59.61]]
  ].forEach((road, i) => campBreadLane42(b, road, i ? 0.37 : 0.75));
  let ring = [[-45, -52], [-46, -54.8], [-45.1, -58], [-45.55, -62.2], [-46.1, -67], [-44.4, -72.9], [-41.7, -73.9], [-37.3, -75.2], [-30.8, -74.1], [-27.2, -73.5], [-24.2, -74.6], [-19.3, -73.9], [-17.9, -71.6], [-16.05, -68], [-17, -64.5], [-16, -60.3], [-16.55, -56.2], [-16.3, -53.3], [-21.5, -52], [-26.3, -50.3], [-30.3, -50.9], [-35.8, -50], [-40.2, -51.2]];
  for (let i = 0; i < ring.length; i++) {
    let prev = ring[i], next = ring[(i + 1) % ring.length], mid = (p) => [-30.4 + (p[0] + 30.4) * 0.68, 0.035, -63.23 + (p[1] + 63.23) * 0.68], a = mid(prev), c = mid(next), d = [prev[0], 0.033, prev[1]], e = [next[0], 0.033, next[1]];
    grass.face([-30.4, 0.035, -63.23], a, c, "#8fa16b"), grass.face(a, d, e, i % 4 ? "#8ba16b" : "#899e67"), grass.face(e, c, a, "#8ba06a");
  }
  let colors = ["#85975e", "#81945c", "#879b5e", "#9ba66a"];
  for (let i = 0; i < 270; i++) {
    let seg = i % ring.length, p = ring[seg], q = ring[(seg + 1) % ring.length], t = r.next(), x = p[0] + (q[0] - p[0]) * t + (r.next() - 0.5) * 1.25, z = p[1] + (q[1] - p[1]) * t + (r.next() - 0.5) * 1.25;
    if (!(x > -17.8 && z > -65 && z < -60)) {
      for (let j = 0; j < 4; j++) {
        let dx2 = (r.next() - 0.5) * 0.28, dz = (r.next() - 0.5) * 0.25, h = 0.085 + r.next() * 0.2;
        grass.face([x + dx2 - 0.036, 0.034, z + dz], [x + dx2 + 0.04, 0.034, z + dz + 0.016], [x + dx2 + 0.063, h, z + dz + 0.068], colors[j]);
      }
      if (i % 9 === 0) {
        let h = 0.18 + r.next() * 0.08;
        campCookRod35(grass, [x, 0.038, z], [x + 0.044, h, z - 0.013], 0.012, 9e-3, "#899260", 5), campNorthCone38(grass, x + 0.043, z - 0.013, h - 0.045, 0.048, 0.066, i % 2 ? "#e3cd97" : "#c8be9f", i, 5);
      }
    }
  }
  let gr2 = grass.mesh("Rye meadow · verge");
  gr2.castShadow = !1, root.add(gr2);
  let path = b.mesh("Bakery lane · worn earth");
  return path.castShadow = !1, root.add(path), root.name = "Pine siding · bread quarter", root;
}
function campBreadFence42(b, x02, z02, x12, z12, n) {
  let run = (i) => [x02 + (x12 - x02) * i / n, z02 + (z12 - z02) * i / n];
  for (let i = 0; i <= n; i++) {
    let [x, z] = run(i);
    if (b.box(x, 0.38, z, 0.116, 0.68, 0.116, i % 2 ? "#9b835c" : "#a58c64", 0.022 * Math.sin(i)), campNorthCone38(b, x, z, 0.72, 0.095, 0.11, "#b9a279", 0, 4), i < n) {
      let [nx2, nz] = run(i + 1);
      for (let y of [0.28, 0.55]) campCookRod35(b, [x, y, z], [nx2, y + 0.035 * Math.sin(i + 1), nz], 0.027, 0.029, "#a28c68", 5);
    }
  }
}
function campBreadFieldFrame42() {
  let b = new CampTimberBatch();
  for (let [i, p] of campSlobodaPlots42.entries()) {
    let palette = ["#795d45", "#806248", "#886b4d"], v = (j, k, y = 0.068) => [p.x + j * 1.14, y, p.z + k * 0.92];
    b.quad(v(-1, -1), v(-1, 1), v(1, 1), v(1, -1), "#83664a");
    for (let j = 0; j < 5; j++) {
      let x = p.x + (j - 2) * 0.432;
      b.quad([x - 0.17, 0.073, p.z - 0.87], [x + 0.03, 0.112, p.z - 0.83], [x + 0.03, 0.115, p.z + 0.84], [x - 0.17, 0.074, p.z + 0.9], palette[(j + i) % 3]), b.quad([x + 0.03, 0.112, p.z - 0.83], [x + 0.18, 0.075, p.z - 0.88], [x + 0.18, 0.075, p.z + 0.85], [x + 0.03, 0.115, p.z + 0.84], "#927452");
    }
  }
  return campBreadFence42(b, -43.15, -67.05, -34, -67.03, 5), campBreadFence42(b, -43.15, -67.05, -43.18, -59.28, 4), campBreadFence42(b, -34, -67.03, -33.61, -65.1, 1), b.mesh("Village strip fields · ridges and split-rail fence");
}
function campBreadSeed42(index, ripe) {
  let b = new CampTimberBatch(), r = new za(4200 + index);
  for (let j = 0; j < 5; j++) for (let k = 0; k < 8; k++) {
    let x = (j - 2) * 0.432 + (r.next() - 0.5) * 0.1, z = (k - 3.5) * 0.212 + (r.next() - 0.5) * 0.07, h = 0.53 + r.next() * 0.22, leanX = 0.061 + (r.next() - 0.5) * 0.07, leanZ = 0.04 + (r.next() - 0.5) * 0.08, X = x + leanX, Z = z + leanZ, straw = ripe ? ["#cdae62", "#d8b864", "#bfa261"][(j + k) % 3] : "#7e994f", leaf = ripe ? "#c6a653" : "#70924d";
    b.quad([x - 0.014, 0, z], [x + 0.014, 0, z], [X + 9e-3, h, Z], [X - 0.01, h, Z], straw), b.quad([x, 0, z - 0.014], [x, 0, z + 0.014], [X, h, Z + 9e-3], [X, h, Z - 0.01], straw);
    for (let li2 = 0; li2 < 2; li2++) {
      let dir = (j + k + li2) % 2 ? 1 : -1, a = [x + leanX * 0.32, 0.24 * h, z + 8e-3], c = [x - 0.015 + dir * 0.117, 0.52 * h, z + dir * 0.09], d = [x + 0.027 + dir * 0.11, 0.57 * h, z + dir * 0.08], e = [x + dir * 0.26, 0.64 * h - 0.052, z + dir * 0.13];
      b.face(a, c, d, leaf), b.face(c, e, d, ripe ? "#d4b45e" : "#91ac61");
    }
    if (ripe)
      for (let v = 0; v < 4; v++) {
        let y = h - 0.115 + v * 0.039, cx2 = X + v * 6e-3;
        for (let side of [-1, 1]) {
          let base = [cx2, y, Z], tip = [cx2 + side * 0.038, y + 0.059, Z - 8e-3], ridge = [cx2 + side * 0.032, y + 0.027, Z + 0.021];
          b.face(base, ridge, tip, side < 0 ? "#d4a951" : "#ead188"), b.face(base, tip, [cx2 + side * 0.018, y + 0.038, Z - 0.026], side < 0 ? "#c09f50" : "#dab85d"), v > 1 && b.face(tip, [tip[0] + side * 0.027, tip[1] + 0.083, tip[2]], [tip[0] + 7e-3, tip[1] - 0.012, tip[2] + 3e-3], "#d8b968");
        }
      }
  }
  let m = b.mesh(ripe ? "Ripe rye · ears and awns" : "Rye seedlings");
  return m.castShadow = !1, m;
}
function campBreadHearth42() {
  let root = new rt(), b = new CampTimberBatch(), body = "#cba67c", clay = ["#ab7659", "#be8968", "#c5926d", "#a77156"], dark = "#624d43", rod = (a, c, r, s, color, n = 6) => campCookRod35(b, a, c, r, s, color, n);
  b.box(0, 0.17, 0, 2.14, 0.23, 1.77, "#898877"), b.box(0, 0.397, 0, 2.02, 0.31, 1.67, "#b5a385"), b.box(-0.73, 0.533, 0.675, 0.46, 0.225, 0.22, "#ab9475"), b.box(0.73, 0.533, 0.675, 0.46, 0.225, 0.22, "#ab9475"), b.box(0, 0.612, 0.08, 2.19, 0.14, 1.82, "#b09b7c");
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) b.box(-0.71 + 0.48 * i, 0.248 + j * 0.101, 0.841, 0.454, 0.09, 0.042, ["#a99a80", "#bfad8e", "#b9a78b"][(i + j) % 3]);
  let rx2 = 1, ry = 0.92, rz = 0.91;
  for (let k = 0; k < 4; k++) for (let j = 0; j < 12; j++) {
    let center = (j + 0.5) * Math.PI / 6;
    if (Math.cos(center) > 0.7 && k < 2) continue;
    let p = (v, a3) => [rx2 * Math.cos(v) * Math.sin(a3), 0.683 + ry * Math.sin(v), rz * Math.cos(v) * Math.cos(a3)], lo2 = k * Math.PI / 8, hi2 = (k + 1) * Math.PI / 8, a = j * Math.PI / 6, c = (j + 1) * Math.PI / 6;
    b.quad(p(lo2, a), p(lo2, c), p(hi2, c), p(hi2, a), [body, "#d4b18b", "#bc9d7c", "#ceb08b"][(j + 2 * k) % 4]);
  }
  b.box(0, 0.825, 0.47, 1.01, 0.351, 0.056, "#4f4138");
  let arch = (radius, a, z) => [radius * Math.cos(a), 0.87 + radius * Math.sin(a), z];
  for (let i = 0; i < 9; i++) {
    let a = Math.PI * i / 9, c = Math.PI * (i + 1) / 9;
    b.face([0, 0.87, 0.496], arch(0.483, a, 0.496), arch(0.483, c, 0.496), "#443b32"), b.quad(arch(0.48, a, 0.51), arch(0.48, c, 0.51), arch(0.48, c, 0.946), arch(0.48, a, 0.946), i < 4 ? "#785b46" : "#6a5344");
    let col = clay[i % 4], p = a + 0.011, q = c - 0.011;
    b.quad(arch(0.49, p, 0.967), arch(0.635, p, 0.967), arch(0.635, q, 0.967), arch(0.49, q, 0.967), col), b.quad(arch(0.635, p, 0.967), arch(0.635, q, 0.967), arch(0.635, q, 0.73), arch(0.635, p, 0.73), "#bc8d6c");
  }
  for (let side of [-1, 1]) for (let j = 0; j < 2; j++) b.box(side * 0.563, 0.721 + j * 0.091, 0.855, 0.147, 0.085, 0.222, clay[(j + 2) % 4]);
  b.box(0, 0.703, 0.83, 1.38, 0.081, 0.51, "#9b8268");
  for (let i = 0; i < 5; i++) {
    let y = 1.27 + i * 0.147;
    b.box(0.41, y, -0.28, 0.33, 0.136, 0.34, clay[i % 4]), b.box(0.4 + (i % 2 ? 0.045 : -0.05), y, -0.105, 0.014, 0.136, 0.012, "#d1b295");
  }
  b.box(0.41, 1.961, -0.28, 0.435, 0.099, 0.45, "#a2785f"), b.box(0.41, 2.014, -0.28, 0.24, 0.012, 0.255, "#534e42");
  for (let i = 0; i < 3; i++) b.box(-0.82 + i * 0.012, 0.722 + i * 0.074, -0.08, 0.36, 0.055, 0.92, i % 2 ? "#876644" : "#a67e4e");
  for (let x of [-1.18, -1.91]) for (let z of [-0.3, 0.2]) b.box(x, 0.354, z, 0.1, 0.64, 0.11, "#8c6d50");
  for (let i = 0; i < 4; i++) b.box(-1.55, 0.699, -0.4 + i * 0.176, 0.96, 0.088, 0.161, i % 2 ? "#c7a476" : "#d0ad7e");
  campCookVessel35(b, -1.53, -0.1, [[0.045, 0.744], [0.135, 0.743, "#947453"], [0.219, 0.847, "#b88b60"], [0.222, 0.883, "#d3a779"], [0.199, 0.89, "#cfb184"], [0.148, 0.837, "#ba996f"], [1e-3, 0.83, "#e5cda3"]], 10);
  let table = b.mesh("Village bakehouse · arch, flue and kneading trough");
  root.add(table);
  let ember = new CampTimberBatch();
  ember.box(0, 0.739, 0.655, 0.76, 0.018, 0.2, "#a05a39");
  for (let i = 0; i < 8; i++) {
    let x = -0.31 + i * 0.089, z = 0.65 + i % 3 * 0.035;
    ember.box(x, 0.757, z, 0.061, 0.018, 0.065, i % 3 ? "#e79d50" : "#d28142");
  }
  let charge = ember.mesh("Village oven · embers");
  charge.castShadow = !1, root.add(charge);
  let flicker = new CampTimberBatch();
  for (let i = 0; i < 4; i++) {
    let x = -0.22 + i * 0.14, z = 0.65 + 0.025 * (i % 2), h = 0.071 + i % 3 * 0.037;
    flicker.face([x - 0.046, 0, z], [x + 0.012, h, z - 0.027], [x + 0.048, 7e-3, z + 0.02], i % 2 ? "#e4a050" : "#eda95a"), flicker.face([x - 0.018, 0, z + 4e-3], [x + 0.016, h * 0.5, z - 0.015], [x + 0.035, 0, z + 0.013], "#f4ca78");
  }
  let fire = flicker.mesh("Village oven · little flame tongues");
  fire.castShadow = !1, fire.position.y = 0.757, root.add(fire);
  let stone = new CampTimberBatch();
  campCookVessel35(stone, 0, 0, [[0.05, 0.016], [0.258, 0.016, "#8f8976"], [0.276, 0.046, "#b0a78d"], [0.245, 0.104, "#ccbd9c"], [0.03, 0.104, "#c8b99b"], [0.028, 0.076, "#796d56"]], 12), stone.box(0.177, 0.158, 0.026, 0.045, 0.13, 0.049, "#906e4e");
  let millstone = stone.mesh("Village bakehouse · quern");
  return millstone.position.set(-1.63, 0.746, 0.175), root.add(millstone), { root, charge, fire, millstone };
}
function campBreadShade42() {
  let b = new CampTimberBatch(), r = new za(94621), trees = [[-31.4, -66.72, 1.05], [-21.7, -69.08, 0.94], [-24.7, -53.4, 0.83], [-35.4, -55.7, 1.07], [-40.77, -70.76, 0.96], [-20.37, -53.83, 0.91]];
  function crown(x, y, z, size, seed) {
    let point = (i, t, radius) => {
      let a = i * 2 * Math.PI / 7 + 0.19 * (t > 0), s = radius * (1 + 0.13 * Math.sin(i * 2.47 + seed));
      return [x + s * Math.cos(a), y + t * size + 0.1 * Math.sin(i * 1.46 + seed) * size, z + s * Math.sin(a) * 0.79];
    }, leaves = ["#799758", "#8aa461", "#92aa67", "#6c9158", "#819e62"];
    for (let i = 0; i < 7; i++) {
      let j = i + 1, c = leaves[(seed + i) % 5], lo2 = point(i, -0.24, size * 0.73), lon = point(j, -0.24, size * 0.73), mid = point(i, 0.04, size), mn2 = point(j, 0.04, size), top = point(i, 0.32, size * 0.61), tn = point(j, 0.32, size * 0.61);
      b.face([x, y - 0.39 * size, z], lon, lo2, "#72905b"), b.quad(lo2, lon, mn2, mid, c, 0.92), b.quad(mid, mn2, tn, top, c), b.face(top, tn, [x + 0.04 * size, y + 0.49 * size, z - 0.04 * size], leaves[(seed + i + 1) % 5]);
    }
  }
  for (let [i, tree] of trees.entries()) {
    let [x, z, s] = tree, Y = 2.04 * s;
    campCookRod35(b, [x, 0.03, z], [x - 0.056, Y * 0.7, z + 0.06], 0.126 * s, 0.083 * s, "#887861", 7), campCookRod35(b, [x - 0.056, Y * 0.7, z + 0.06], [x + 0.02, Y, z], 0.084 * s, 0.035 * s, "#94806a", 6);
    for (let j = 0; j < 4; j++) {
      let a = j * 1.69 + i * 0.73, dx2 = 0.54 * s * Math.cos(a), dz = 0.49 * s * Math.sin(a), h = Y + (j + i) % 3 * 0.11;
      campCookRod35(b, [x - 0.025, Y * 0.54, z + 0.022], [x + dx2, h, z + dz], 0.056 * s, 0.022 * s, "#8e775c", 6), crown(x + dx2, h + 0.1 * s, z + dz, 0.67 * s, (j + 3 * i) % 9);
    }
    crown(x, Y + 0.54 * s, z, 0.77 * s, i + 2);
  }
  let edges = [[[-17, -63.6], [-23.8, -63.49]], [[-18, -62.35], [-23.1, -61.89]], [[-24.3, -61.16], [-26, -60.95]], [[-29.5, -63.63], [-32.36, -64.34]], [[-32.76, -62.37], [-33.59, -62.46]], [[-33.9, -62.5], [-41.55, -62.35]], [[-33.63, -64.15], [-41.84, -64.2]], [[-26.34, -57.6], [-26.08, -55.45]], [[-33.04, -59.5], [-31.34, -58.9]], [[-31.77, -62], [-31.4, -59.65]]];
  for (let [i, points] of edges.entries())
    for (let j = 0; j < 18; j++) {
      let [p, q] = points, t = r.next(), x = p[0] + (q[0] - p[0]) * t + (r.next() - 0.5) * 0.17, z = p[1] + (q[1] - p[1]) * t + (r.next() - 0.5) * 0.17;
      if (j % 5 === 0) {
        campNorthCone38(b, x, z, 0.037, 0.041 + r.next() * 0.054, 0.045, "#b4a489", j, 6);
        continue;
      }
      for (let leaf = 0; leaf < 3; leaf++) {
        let sx2 = x + 0.04 * leaf, h = 0.08 + r.next() * 0.1;
        b.face([sx2 - 0.018, 0.033, z + 0.054], [sx2 + 0.03, 0.038, z - 0.03], [sx2 + 0.038, h, z - 0.057], leaf % 2 ? "#869960" : "#92a26a");
      }
      i % 2 === 0 && j % 4 === 1 && campNorthCone38(b, x + 0.045, z - 0.045, 0.13, 0.037, 0.042, j % 3 ? "#d5b37d" : "#dbcfa3", i, 6);
    }
  return b.mesh("Village meadow · young shade trees, herbs and stone");
}
function campBreadCottage42(i) {
  let b = new CampTimberBatch(), timber = ["#b7956e", "#ab865e", "#b78e68"][i], paint = ["#688b82", "#b07c64", "#849264"][i], roof = [["#587d77", "#698e81", "#769384"], ["#97715b", "#b48b6c", "#a77d63"], ["#6d7962", "#899177", "#7c846d"]][i], w = 1.12, l = 0.92;
  b.box(0, 0.168, 0, 2.2, 0.232, 1.84, "#898878");
  for (let y = 0; y < 7; y++) {
    let h = 0.36 + y * 0.168;
    for (let z of [-0.82, 0.82]) campCookRod35(b, [-1.08 - y % 2 * 0.033, h, z], [1.08 + y % 2 * 0.033, h, z], 0.125, 0.119, y % 3 ? timber : "#bd9972", 8);
    for (let x of [-1.01, 1.01]) campCookRod35(b, [x, h, -0.89], [x, h, 0.92], 0.126, 0.12, y % 3 ? "#947454" : timber, 8);
  }
  for (let z of [-l + 0.07, l - 0.07]) {
    b.face([-w, 1.42, z], [w, 1.42, z], [0, 2.13, z], timber);
    for (let j = -4; j <= 4; j++) {
      let h = 0.53 - Math.abs(j) * 0.1;
      b.box(j * 0.198, 1.49 + h * 0.5, z + Math.sign(z) * 0.012, 0.036, h, 0.046, "#a7815b");
    }
  }
  for (let side of [-1, 1]) for (let row = 0; row < 3; row++) {
    let t = row / 3, u = (row + 1) / 3, start = -1.09, end = 1.095, at = (v, z) => [side * 1.28 * v, 2.18 - 0.746 * v, z];
    for (let j = 0; j < 7; j++) {
      let a = start + (end - start) * j / 7, e = start + (end - start) * (j + 1) / 7 - 0.011;
      b.quad(at(t, a), at(t, e), at(u, e), at(u, a), roof[(j + row * 3 + i) % 3]);
    }
    b.quad(at(u, start), at(u, end), [side * (1.28 * u + 0.014), 2.152 - 0.746 * u, end], [side * (1.28 * u + 0.014), 2.152 - 0.746 * u, start], roof[0]);
  }
  b.box(0, 2.174, 0, 0.1, 0.09, 2.23, "#ccac7e");
  for (let z of [-1.079, 1.094]) for (let side of [-1, 1]) campCookRod35(b, [0, 2.168, z], [side * 1.292, 1.418, z], 0.046, 0.05, "#d1b386", 5);
  for (let x of [-0.86, 0.87]) b.box(x, 0.845, 0.948, 0.068, 1.085, 0.045, "#b99972");
  let dx2 = 0.42, wx2 = -0.43;
  b.box(dx2, 0.79, 0.947, 0.55, 1.01, 0.086, "#705f4b");
  for (let j = 0; j < 5; j++) b.box(dx2 + (j - 2) * 0.093, 0.79, 1, 0.089, 0.957, 0.032, paint);
  b.box(dx2, 1.306, 0.969, 0.649, 0.082, 0.079, "#e0c69a"), b.box(dx2 + 0.145, 0.813, 1.031, 0.048, 0.06, 0.037, "#dac383"), b.box(wx2, 0.969, 0.953, 0.51, 0.515, 0.092, "#d8bd90"), b.box(wx2, 0.966, 1.006, 0.412, 0.389, 0.028, "#698c87");
  for (let xx2 of [-0.1, 0.1]) b.box(wx2 + xx2, 1.046, 1.023, 0.16, 0.144, 0.014, "#aac0a8");
  b.box(wx2, 0.971, 1.038, 0.043, 0.411, 0.025, "#e2cda3"), b.box(wx2, 0.975, 1.039, 0.422, 0.04, 0.026, "#ddc59a");
  for (let side of [-1, 1]) {
    b.box(wx2 + side * 0.323, 0.957, 0.991, 0.117, 0.444, 0.058, paint);
    for (let y of [0.83, 1.08]) b.box(wx2 + side * 0.322, y, 1.027, 0.126, 0.027, 0.027, "#d1b98c");
  }
  b.box(wx2, 0.69, 1.009, 0.68, 0.093, 0.158, "#c9a77d"), b.box(dx2, 0.147, 1.098, 0.79, 0.2, 0.3, "#aca28c"), b.box(dx2, 0.086, 1.25, 0.84, 0.105, 0.27, "#bdb29a");
  let cx2 = i === 1 ? -0.63 : 0.56;
  for (let j = 0; j < 4; j++) b.box(cx2, 1.74 + j * 0.133, -0.26, 0.242, 0.124, 0.272, j % 2 ? "#b99173" : "#ac8167");
  b.box(cx2, 2.216, -0.26, 0.314, 0.082, 0.34, "#a58a72"), b.box(cx2, 2.26, -0.26, 0.151, 0.011, 0.156, "#6e685b"), b.box(wx2, 0.736, 1.095, 0.47, 0.095, 0.156, "#a38059");
  for (let k = 0; k < 8; k++) {
    let x = wx2 + (k - 3.5) * 0.049, h = 0.82 + k % 3 * 0.033;
    b.face([x - 0.021, 0.765, 1.11], [x + 0.026, 0.766, 1.146], [x + 0.024, h, 1.14], "#7d905f"), k % 2 && campNorthCone38(b, x + 0.016, 1.136, h - 0.034, 0.036, 0.047, i === 2 ? "#d8be7e" : "#cf9c80", k, 5);
  }
  for (let j = 0; j < 2; j++) for (let k = 0; k < 3 - j; k++) {
    let x = 1.17 + j * 0.12, z = -0.42 + 0.15 * k;
    campCookRod35(b, [x, 0.153 + j * 0.132, z], [x, 0.153 + j * 0.132, z + 0.37], 0.083, 0.081, "#9f7b55", 7);
  }
  let mesh = b.mesh("Bread quarter · " + ["grower’s cottage", "baker’s cottage", "porter’s cottage"][i]), p = campSlobodaHouses42[i];
  return mesh.position.set(p.x, 6e-3, p.z), mesh;
}
function campBreadLoaf42(b, x, y, z, w = 0.163) {
  let rings = [[0.68, 0.024], [1, 0.044], [0.99, 0.105], [0.81, 0.155], [0.45, 0.181], [0.06, 0.189]], n = 10, at = (row, k) => {
    let a = 2 * Math.PI * k / n;
    return [x + w * row[0] * Math.cos(a), y + row[1], z + w * 0.7 * row[0] * Math.sin(a)];
  };
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) b.quad(at(rings[i], k), at(rings[i], k + 1), at(rings[i + 1], k + 1), at(rings[i + 1], k), ["#a56f42", "#ba804a", "#cf9858", "#deb06b", "#deb67a"][i]);
  for (let side of [-1, 0, 1]) {
    let xx2 = x + side * w * 0.47, yy = y + 0.179 - 0.014 * Math.abs(side);
    b.quad([xx2 - w * 0.2, yy - 4e-3, z - 0.033], [xx2 - w * 0.13, yy + 3e-3, z - 0.038], [xx2 + w * 0.2, yy + 5e-3, z + 0.033], [xx2 + w * 0.12, yy + 2e-3, z + 0.041], "#e8c782");
  }
}
function campBreadLoad42(kind, n = 3) {
  let b = new CampTimberBatch(), ends = [];
  if (kind === "grain")
    campCookVessel35(b, 0, 0, [[0.055, 0.02], [0.126, 0.034, "#9e875c"], [0.173, 0.1, "#b69d72"], [0.181, 0.239, "#cdb48a"], [0.128, 0.345, "#d6bf94"], [0.052, 0.379, "#aa936f"], [0.094, 0.42, "#c2a97e"], [0.063, 0.478, "#ddc8a5"], [4e-3, 0.459, "#ba9e74"]], 9), campCookVessel35(b, 0, 0, [[0.049, 0.374], [0.057, 0.377, "#9c8056"], [0.056, 0.394, "#9c8056"]], 9), campCookRod35(b, [0.028, 0.388, 0.027], [0.089, 0.329, 0.086], 9e-3, 6e-3, "#a28860", 5);
  else {
    for (let x = 0; x < 4; x++) b.box((x - 1.5) * 0.091, 0.046, 0, 0.084, 0.072, 0.335, x % 2 ? "#b48c60" : "#c9a276");
    for (let side of [-1, 1])
      b.box(side * 0.186, 0.105, 0, 0.028, 0.106, 0.35, "#a98055"), b.box(0, 0.106, side * 0.16, 0.37, 0.107, 0.026, "#bf9769");
    ends.push(b.ps.length / 3);
    for (let i = 0; i < n; i++)
      campBreadLoaf42(b, (i % 2 - 0.49) * 0.146, 0.06 + Math.floor(i / 2) * 0.098, (i % 3 - 1) * 0.061, 0.121), ends.push(b.ps.length / 3);
  }
  let m = b.mesh(kind === "grain" ? "Miller’s sack" : "Crate of scored rye loaves");
  return m.userData.loafEnds = ends, m;
}
function campBreadPeel42() {
  let b = new CampTimberBatch();
  campCookRod35(b, [0, 0, -0.55], [0, -0.01, 0.12], 0.02, 0.018, "#a98b62", 7);
  let z = [0.04, 0.19, 0.4, 0.48], w = [0.026, 0.116, 0.111, 0.076];
  for (let i = 1; i < z.length; i++)
    b.quad([-w[i - 1], 0.011, z[i - 1]], [w[i - 1], 0.011, z[i - 1]], [w[i], 0.013, z[i]], [-w[i], 0.013, z[i]], i === 1 ? "#b69971" : "#c6a577");
  return b.mesh("Wood-fired bakery · peel");
}
function campBreadReapingTool42() {
  let b = new CampTimberBatch();
  campCookRod35(b, [0, 0, -0.18], [0, 0, 0.05], 0.03, 0.022, "#a88860", 7);
  let at = (a, r, y) => [r * Math.cos(a) - 0.13, y, 0.057 + r * Math.sin(a)];
  for (let k = 0; k < 7; k++) {
    let a = k * 0.39, c = (k + 1) * 0.39, width = 0.034 * (1 - k / 8);
    b.quad(at(a, 0.145, 1e-3), at(c, 0.145, 1e-3), at(c, 0.145 - width, 7e-3), at(a, 0.145 - width, 7e-3), k % 2 ? "#8e9b92" : "#a0aba0");
  }
  return b.mesh("Field sickle");
}
function campBreadHousehold42(i) {
  let b = new CampTimberBatch(), home = campSlobodaHouses42[i];
  if (i === 0) {
    let p = [-1.06, -1.1], q = [-2.42, -0.83], at = (t) => [p[0] + (q[0] - p[0]) * t, 1.08 - 0.32 * t * (1 - t), p[1] + (q[1] - p[1]) * t];
    for (let t of [0, 1]) {
      let [x3, y, z3] = at(t);
      campCookRod35(b, [x3, 0.035, z3], [x3, y + 0.133, z3], 0.041, 0.034, "#aa8c65", 7);
    }
    for (let k = 0; k < 10; k++) campCookRod35(b, at(k / 10), at((k + 1) / 10), 9e-3, 9e-3, "#cbb486", 5);
    for (let [j, t] of [0.2, 0.5, 0.78].entries()) {
      let size = j === 1 ? 0.129 : 0.089, top = at(t - size), end = at(t + size), col = ["#d8d2b3", "#83a099", "#d4b48a"][j], stripe = ["#9aaf9a", "#ded6b7", "#b99778"][j], h = j === 1 ? 0.48 : 0.34, point = (u, v) => {
        let dip = 0.031 * Math.sin(u * 3 * Math.PI), z3 = top[2] + (end[2] - top[2]) * u;
        return [top[0] + (end[0] - top[0]) * u, top[1] + (end[1] - top[1]) * u - v * h + 0.014 * Math.sin(u * 7.3) * v, z3 + 0.029 + dip + 0.058 * v];
      };
      for (let k = 0; k < 4; k++) {
        let lo2 = k / 4, hi2 = (k + 1) / 4;
        for (let [a, c, cl2] of [[0, 0.8, col], [0.8, 0.87, stripe], [0.87, 1, col]]) b.quad(point(lo2, a), point(hi2, a), point(hi2, c), point(lo2, c), cl2, 0.92 + 0.06 * (k % 2));
      }
      for (let t3 of [0.12, 0.84]) {
        let [x3, y, z3] = point(t3, 0);
        b.box(x3, y + 0.012, z3 + 0.014, 0.023, 0.075, 0.025, "#ab8757", 0.1);
      }
    }
    campCookVessel35(b, -2.03, -1.24, [[0.12, 0.051], [0.191, 0.059, "#a28b68"], [0.224, 0.305, "#b29a78"], [0.229, 0.33, "#9c9d8c"], [0.194, 0.331, "#d0bc93"], [0.181, 0.243, "#93866f"], [1e-3, 0.239, "#8caaa2"]], 12);
  } else if (i === 1) {
    for (let side of [-1, 1]) b.box(side * 0.34, 0.082, -1.16, 0.105, 0.085, 0.49, "#8c7659");
    for (let level = 0; level < 3; level++) for (let j = 0; j < 5 - level; j++) {
      let x = (j - (4 - level) * 0.5) * 0.176, z = -1.2 + j % 3 * 0.028, y = 0.191 + level * 0.139;
      campCookRod35(b, [x, y, z - 0.22], [x, y, z + 0.26], 0.103, 0.102, j % 2 ? "#927150" : "#9f7852", 6), campCookRod35(b, [x, y, z - 0.228], [x, y, z - 0.238], 0.085, 0.084, "#d9b47c", 6), campCookRod35(b, [x, y, z - 0.239], [x, y, z - 0.241], 0.041, 0.038, "#c49863", 6);
    }
    for (let side of [-1, 1]) b.box(side * 0.49, 0.31, -1.2, 0.058, 0.51, 0.076, "#a5835d", side * 0.053);
  } else {
    for (let d of [-0.32, 0.32]) for (let dx2 of [-0.16, 0.16]) b.box(0.087 + d, 0.16, -1.24 + dx2, 0.055, 0.27, 0.053, "#826d53");
    b.box(0.087, 0.32, -1.24, 0.85, 0.066, 0.39, "#b39065"), b.box(0.087, 0.46, -1.24 + 0.18, 0.85, 0.081, 0.055, "#9a7c55"), campCookVessel35(b, 0.68, -1.29, [[0.066, 0.031], [0.106, 0.034, "#986d55"], [0.158, 0.255, "#b98c71"], [0.167, 0.279, "#c79d81"], [0.131, 0.28, "#936f55"], [1e-3, 0.253, "#876d4e"]], 8);
    for (let j = 0; j < 7; j++) {
      let a = j * 2.23, h = 0.34 + j % 3 * 0.062, xx2 = 0.68 + 0.105 * Math.sin(a), zz = -1.29 + 0.104 * Math.cos(a);
      campCookRod35(b, [0.68, 0.254, -1.29], [xx2, h, zz], 0.012, 7e-3, "#7d9060", 5), campNorthCone38(b, xx2, zz, h - 0.021, 0.052, 0.063, j % 2 ? "#d6b481" : "#ba927b", j, 5);
    }
  }
  let m = b.mesh("Village household · " + ["fresh laundry", "stacked firewood", "yard seat"][i]);
  return m.position.set(home.x, 0, home.z), m;
}
function campBreadSurvey42() {
  let b = new CampTimberBatch(), wood = "#a4825e", beam = "#806348", x = -18.63, z = -65.62;
  for (let dx2 of [-0.66, 0.66]) for (let dz of [-0.35, 0.35]) {
    let h = dz < 0 ? 1.53 : 1.39;
    b.box(dx2, h * 0.5 + 0.035, dz, 0.074, h, 0.09, beam), b.box(dx2, 0.081, dz, 0.107, 0.104, 0.119, "#999481");
  }
  b.box(0, 0.41, -0.35, 1.37, 0.084, 0.08, "#aa8762");
  for (let j = 0; j < 7; j++) {
    let a = -0.81 + j * 0.234, c = a + 0.226;
    b.quad([a, 1.651, -0.49], [c, 1.651, -0.49], [c, 1.467, 0.515], [a, 1.467, 0.515], j % 3 === 0 ? "#82998b" : "#799183");
  }
  b.box(0, 1.454, 0.512, 1.65, 0.055, 0.053, "#bb9c73");
  for (let j = 0; j < 5; j++) b.box(0, 0.686, -0.23 + j * 0.111, 1.43, 0.077, 0.1, j % 3 ? "#c6a476" : "#b6956d");
  b.box(-0.46, 0.82, -0.116, 0.248, 0.185, 0.222, "#aa8056"), b.box(-0.46, 0.915, -0.116, 0.255, 0.035, 0.229, "#bf9a71"), b.box(0, 0.739, 0.09, 0.52, 0.025, 0.3, "#856b4b"), b.quad([-0.244, 0.763, -0.044], [-0.015, 0.787, -0.033], [-0.019, 0.788, 0.222], [-0.243, 0.759, 0.224], "#eadabc"), b.quad([-0.015, 0.787, -0.033], [0.243, 0.758, -0.04], [0.237, 0.76, 0.223], [-0.019, 0.788, 0.222], "#dacba7");
  for (let i = 0; i < 3; i++) {
    let point = 0.012 + i * 0.052;
    b.quad([-0.198, 0.769, point], [-0.066, 0.782, point + 0.011], [-0.064, 0.783, point + 0.018], [-0.199, 0.77, point + 7e-3], "#a39577");
  }
  b.box(0.463, 0.747, 0.047, 0.248, 0.024, 0.042, "#ac8557", -0.018), campCookRod35(b, [0.243, 0.763, 0.139], [0.413, 0.766, 0.191], 9e-3, 0.01, "#76664d", 5);
  let mesh = b.mesh("Village ledger · shelter, account book and timber measure");
  return mesh.position.set(x, 0.01, z), mesh;
}
function campDrawRange67(geometry, count, start = 0) {
  (geometry.drawRange.start !== start || geometry.drawRange.count !== count) && geometry.setDrawRange(start, count);
}
function campBreadShowLoad42(m, qty) {
  if (m.visible = qty > 0, qty && m.userData.loafEnds?.length) {
    let ends = m.userData.loafEnds;
    campDrawRange67(m.geometry, ends[Math.min(ends.length - 1, qty)]);
  }
}
function campBreadParcelRail42(view, g) {
  let s = g.sloboda42;
  if (!(!s?.houses || !view.coach39)) {
    if (!view.parcels42) {
      let b = new CampTimberBatch(), root = view.coach39.root, crates = [];
      for (let x of [-0.37, 0.37])
        campCookRod35(b, [x, 0.52, -0.78], [x, 0.79, -1.12], 0.027, 0.029, "#616a5d", 6), b.box(x, 0.708, -0.955, 0.067, 0.06, 0.39, "#795f43");
      for (let j = 0; j < 3; j++) b.box(0, 0.819, -0.927 - j * 0.1, 0.99, 0.049, 0.094, "#b99a70");
      b.box(0, 0.852, -1.176, 0.99, 0.065, 0.04, "#976e4e"), root.add(b.mesh("Brake coach · parcels shelf"));
      for (let i = 0; i < 2; i++) {
        let q = campBreadLoad42("bread", 6);
        q.name = "Brake coach · rye crate " + i, q.position.set((i - 0.5) * 0.419, 0.842, -1.041), q.scale.set(0.99, 0.93, 0.77), crates.push(q), root.add(q);
      }
      view.parcels42 = crates;
    }
    view.parcels42.forEach((q, i) => campBreadShowLoad42(q, Math.max(0, s.wagon - i * 6)));
  }
}
function campBreadShopShelf42() {
  let b = new CampTimberBatch();
  for (let x of [-0.48, 0.48]) for (let z of [-0.23, 0.23]) b.box(x, 0.21, z, 0.089, 0.36, 0.09, "#8d7453");
  for (let i = 0; i < 5; i++) b.box((i - 2) * 0.249, 0.408, 0, 0.233, 0.068, 0.59, i % 2 ? "#bd996c" : "#cba87a");
  let shelf = b.mesh("Village ovens · cooling shelf");
  return shelf.position.set(-26.42, 0.01, -64.04), shelf;
}
function campBreadSmoke42() {
  let b = new CampTimberBatch();
  campNorthCone38(b, 0, 0, -0.025, 0.1, 0.085, "#c4c5ad", 0, 6), campNorthCone38(b, 0.044, 0.016, -0.03, 0.077, 0.072, "#c4c5ad", 0.7, 6);
  let m = b.mesh("Village bakehouse · warm chimney smoke");
  return m.castShadow = m.receiveShadow = !1, m.material.transparent = !0, m.material.depthWrite = !1, m;
}
var campReachTail43 = [[-49.25, -68.3], [-50, -65.3], [-51.55, -62.1], [-54.25, -58.75], [-57.55, -56.8], [-61.4, -54.7], [-67, -53.15], [-76, -50.6]];
function campReachSurvey43() {
  let knots = [[-42.7, -105.8], [-40.42, -103.7], [-39.25, -100.3], [-38.95, -96.5], ...campRaftPath43, ...campReachTail43], marks = [0];
  for (let i = 1; i < knots.length; i++) marks.push(marks[i - 1] + Math.hypot(knots[i][0] - knots[i - 1][0], knots[i][1] - knots[i - 1][1]));
  let end = marks.at(-1), along = (d) => {
    d = Math.max(0, Math.min(end, d));
    let i = 1;
    for (; i < marks.length - 1 && marks[i] < d; ) i++;
    let a = knots[i - 1], c = knots[i], u = (d - marks[i - 1]) / (marks[i] - marks[i - 1]);
    return [a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u];
  };
  return { end, at(d, side = 0, y = 0.094) {
    let p = along(d), a = along(d - 0.59), c = along(d + 0.59), l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, k = Math.min(1, 0.11 + Math.max(0, d) * 0.16), broad = 2.24 + 0.54 * Math.min(1, d / end) + 0.13 * Math.sin(d * 0.282);
    return [p[0] + (c[1] - a[1]) / l * side * broad * k, y, p[1] - (c[0] - a[0]) / l * side * broad * k];
  } };
}
function campReachRock43(b, x, y, z, r, h, shade, angle) {
  let point = (i, top) => {
    let a = i * 6.283 / 7 + angle, s = r * (top ? 0.55 : 1) * (0.91 + 0.09 * Math.sin(i * 6.8 + angle));
    return [x + Math.cos(a) * s + (top ? 0.1 * r : 0), y + (top ? h * (0.9 + 0.09 * Math.sin(i * 2.1)) : 0), z + Math.sin(a) * s * 0.77];
  };
  for (let j = 0; j < 7; j++)
    b.quad(point(j, 0), point(j + 1, 0), point(j + 1, 1), point(j, 1), shade, 0.89 + 0.1 * Math.cos(j)), b.face(point(j, 1), point(j + 1, 1), [x + 0.075 * r, y + h * 1.08, z + 0.04 * r], shade, 1.07);
}
function campReachGround43(stage, g) {
  let root = new rt(), water = new CampTimberBatch(), bank = new CampTimberBatch(), trees = new CampTimberBatch(), railBank192 = new CampTimberBatch(), verge = new CampTimberBatch(), q = campReachSurvey43(), rng = new za(430711), flow77 = [], axis77 = [], waterCoords77 = (d, side) => {
    let c = q.at(d, 0), b = q.at(d, 1), dx2 = b[0] - c[0], dz = b[2] - c[2], width = Math.hypot(dx2, dz) || 1e-3;
    flow77.push(d, -side * width, (1 - Math.abs(side)) * width), axis77.push(-dz / width, dx2 / width);
  }, rows = Math.ceil(q.end / 0.92), edges = [-1, -0.82, -0.47, 0.08, 0.4, 0.8, 1], tints = ["#8eada0", "#77a299", "#568c88", "#528b86", "#70a097", "#96b4a2"];
  for (let j = 0; j < rows; j++) {
    let a = j * q.end / rows, c = (j + 1) * q.end / rows;
    for (let i = 0; i < edges.length - 1; i++) {
      let e = edges[i], v = edges[i + 1], base = 0.98 + 0.017 * Math.sin(j * 0.87 + i * 1.2);
      water.quad(q.at(a, e), q.at(c, e), q.at(c, v), q.at(a, v), tints[i], base), waterCoords77(a, e), waterCoords77(c, e), waterCoords77(c, v), waterCoords77(a, e), waterCoords77(c, v), waterCoords77(a, v);
    }
    for (let side of [-1, 1]) {
      let strip = (x, y, u, v, col) => bank.quad(q.at(a, side * x, y), q.at(c, side * x, y), q.at(c, side * u, v), q.at(a, side * u, v), col, 1 + 0.016 * Math.sin(j * 0.7 + side));
      strip(0.975, 0.097, 1.065, 0.124, "#a6aa86"), strip(1.065, 0.124, 1.16, 0.197, "#aa9f7c"), strip(1.16, 0.197, 1.32, 0.162, "#929d72"), strip(1.32, 0.162, 1.53, 0.08, "#849b68");
    }
  }
  for (let j = 0; j < 16; j++) for (let k = 0; k < 10; k++) {
    let x = -87 + k * 4, z = -110 + j * 4;
    bank.quad([x, 0.011, z], [x, 0.011, z + 4], [x + 4, 0.011, z + 4], [x + 4, 0.011, z], ["#829768", "#809366", "#84986b"][(j + k * 3) % 3]);
  }
  for (let j = 0; j < 168; j++) {
    let d = 1 + rng.next() * (q.end - 2), side = j % 2 ? 1 : -1, nearFlow = q.at(d, side);
    if (side === 1 && (nearFlow[2] > -95 && nearFlow[2] < -88.8 || nearFlow[2] > -77.6 && nearFlow[2] < -66.35)) continue;
    let p = q.at(d, side * (1.05 + rng.next() * 0.2));
    if (j % 5 === 0) {
      let r = 0.13 + rng.next() * 0.36;
      campReachRock43(verge, p[0], 0.101, p[2], r, r * (0.46 + rng.next() * 0.42), j % 2 ? "#969785" : "#889388", j * 0.49);
    } else {
      for (let m = 0; m < 4; m++) {
        let x = p[0] + (rng.next() - 0.5) * 0.21, z = p[2] + (rng.next() - 0.5) * 0.21, h = 0.14 + rng.next() * 0.22;
        verge.face([x - 0.028, 0.135, z], [x + 0.03, 0.135, z + 0.01], [x + 0.043, h + 0.08, z + 0.079], m % 2 ? "#8e9f6e" : "#7f9464");
      }
      j % 8 === 1 && campCookRod35(verge, [p[0], 0.114, p[2]], [p[0] + 0.035, 0.52, p[2] + 0.02], 0.013, 0.01, "#8c9369", 5);
    }
  }
  for (let j = 0; j < 88; j++) {
    let d = 0.35 + rng.next() * (q.end - 1), p = q.at(d, -(1.72 + rng.next() * 2.1));
    if (p[2] < -104 || p[0] > -37) continue;
    let h = 2.15 + rng.next() * 3.34;
    campNorthPine38(p[0] > -56 && p[0] < -36 && p[2] < -100.2 ? railBank192 : trees, p[0], p[2], h, j + 29);
  }
  for (let [i, p] of [[-53.8, -54.6], [-54.3, -55.05], [-56.1, -53.2], [-58.2, -52], [-59.1, -51.65], [-41.6, -104.65], [-43.6, -105.3]].entries()) campNorthPine38(p[1] < -100.2 ? railBank192 : trees, p[0], p[1], 3.55 + i % 3 * 0.47, i + 7);
  let waterMesh = water.mesh("Timber river · current and shallows"), clock = { value: 0 }, waterView77 = { stage, waterClock: clock }, wheel77 = { value: new Float32Array([-47.27, -73.525, 0, 0]) }, raftPose77 = { value: new Float32Array([0, 0, 0, 1]) }, raftShape77 = { value: new Float32Array([0, 1, 0.86, 0]) };
  waterMesh.geometry.setAttribute("reachFlow77", new ce(flow77, 3)), waterMesh.geometry.setAttribute("reachAxis77", new ce(axis77, 2)), waterMesh.castShadow = !1, waterMesh.material.onBeforeCompile = (shader) => {
    shader.uniforms.raftTime43 = clock, campWaterBind76(waterView77, shader), shader.uniforms.reachWheel77 = wheel77, shader.uniforms.reachRaftPose77 = raftPose77, shader.uniforms.reachRaftShape77 = raftShape77, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
    attribute vec3 reachFlow77;attribute vec2 reachAxis77;
    varying vec2 raftSite43;varying vec3 reachFlowV77;varying vec2 reachAxisV77;`).replace("#include <begin_vertex>", `#include <begin_vertex>
    raftSite43=(modelMatrix*vec4(transformed,1.)).xz;reachFlowV77=reachFlow77;reachAxisV77=reachAxis77;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
    varying vec2 raftSite43;varying vec3 reachFlowV77;varying vec2 reachAxisV77;
    uniform float raftTime43;uniform vec4 reachWheel77;uniform vec4 reachRaftPose77;uniform vec4 reachRaftShape77;
    ${campWaterGLSL76}`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 p=raftSite43;vec2 q=reachFlowV77.xy;
    vec2 axis=normalize(reachAxisV77);
    float n=.5+.27*sin(q.x*.36+q.y*.46),detail=.5+.25*sin(p.x*2.1+p.y*1.7);
    float footprint=max(length(dFdx(p)),length(dFdy(p)));
    float shore=reachFlowV77.z;
    vec3 water=llWater76(p,q,axis,raftTime43,shore,n,detail,.094,footprint);
    water=llWaterFoam77(water,llWaterWheel77(p,reachWheel77,raftTime43));
    water=llWaterRaft77(water,p,reachRaftPose77,reachRaftShape77,raftTime43);
    diffuseColor.rgb=water;`);
  }, waterMesh.material.customProgramCacheKey = () => "camp-reach-current-water77";
  let land = bank.mesh("Timber river · gravel and moss banks"), brush = verge.mesh("Timber river · reeds and riverstones"), forest = trees.mesh("Timber river · far bank pines");
  land.castShadow = !1, brush.castShadow = !1, forest.castShadow = !1;
  let offRail192 = railBank192.mesh("Timber river · pre-depot bank conifers");
  offRail192.castShadow = !1, stage.mineBank192 = offRail192, root.add(land, waterMesh, brush, forest, offRail192), root.name = "Forest timber reach";
  let tracks = new CampTimberBatch(), nav = estateWorkerNav(g.workers);
  for (let [from, to2, width] of [[campRaftScales43, campRaftBoom43, 0.65], [{ x: -37.4, z: -63.25 }, campRaftMill43, 0.47]]) {
    let pts = nav.path(from.x, from.z, to2.x, to2.z);
    if (!pts?.length) continue;
    let road = [[from.x, from.z], ...pts, [to2.x, to2.z]].filter((v, i, all) => !i || Math.hypot(v[0] - all[i - 1][0], v[1] - all[i - 1][1]) > 0.055);
    road.length > 1 && (campForestStrip40(tracks, road, width, 0.078, "#a99b78"), campForestStrip40(tracks, road, width * 0.69, 0.081, "#bdad88"));
  }
  if (tracks.ps.length) {
    let m = tracks.mesh("Timber river · portage lane");
    m.castShadow = !1, root.add(m);
  }
  return stage.scene.add(root), { root, clock, waterMesh, waterView77, wheel77, raftPose77, raftShape77 };
}
var campWaterWood43 = { pine: ["#916e4e", "#deba80", "#b49063"], birch: ["#b5b1a0", "#e4d4a5", "#bda980"], spruce: ["#765a42", "#cca674", "#a3835c"], oak: ["#70563f", "#b99873", "#967859"] };
function campReachLog43(b, x, y, z, length, r, k) {
  let pal = campWaterWood43[k], lo2 = z - length * 0.5, hi2 = z + length * 0.5;
  campCookRod35(b, [x, y, lo2], [x, y, hi2], r, r * 0.95, pal[0], 8);
  for (let [sign, at] of [[-1, lo2], [1, hi2]]) {
    let end = at + sign * 8e-3;
    campCookRod35(b, [x, y, at], [x, y, end], r * 0.86, r * 0.86, pal[1], 8), campCookRod35(b, [x + 9e-3, y - 7e-3, end], [x + 9e-3, y - 7e-3, end + sign * 3e-3], r * 0.45, r * 0.43, pal[2], 7);
  }
  if (k === "birch") for (let i = 0; i < 3; i++) {
    let dz = lo2 + length * (0.22 + i * 0.29);
    b.quad([x - 0.6 * r, y + 0.78 * r, dz], [x + 0.25 * r, y + 0.96 * r, dz - 0.016], [x + 0.26 * r, y + 0.96 * r, dz + 0.024], [x - 0.54 * r, y + 0.78 * r, dz + 0.035], "#777164");
  }
}
function campReachPeg43(b, x, z, height) {
  campCookRod35(b, [x, 0.045, z], [x + 0.015, height, z + 9e-3], 0.092, 0.074, "#826c4c", 7), campCookRod35(b, [x + 0.014, height - 0.05, z + 9e-3], [x + 0.015, height + 4e-3, z + 9e-3], 0.074, 0.068, "#c19f72", 7);
}
function campReachDock43() {
  let b = new CampTimberBatch(), x = -37.35, z = -91.22;
  for (let dx2 of [-0.61, 0.61]) for (let dz of [-1.02, 1.01]) campReachPeg43(b, x + dx2, z + dz, 0.61);
  for (let dx2 of [-0.59, 0.59]) b.box(x + dx2, 0.286, z, 0.14, 0.156, 2.54, "#74593d");
  for (let i = 0; i < 13; i++) b.box(x, 0.405, z + (i - 6) * 0.202, 1.64, 0.124, 0.191, i % 3 ? "#b69a6b" : "#ac8d60");
  for (let dz of [-0.56, 0.54]) campCookRod35(b, [-36.26, 0.2, z + dz], [-39.05, 0.16, z + dz], 0.101, 0.083, "#8d704e", 8);
  let boom = (a, c) => {
    campCookRod35(b, a, c, 0.13, 0.119, "#a48a60", 9);
    for (let t of [0.12, 0.86]) {
      let xx2 = a[0] + (c[0] - a[0]) * t, zz = a[2] + (c[2] - a[2]) * t;
      campReachPeg43(b, xx2, zz, 0.46);
    }
  };
  boom([-39.16, 0.176, -94.42], [-40.95, 0.176, -94.01]), boom([-40.95, 0.176, -94.01], [-41.34, 0.176, -91.55]);
  for (let zz of [-92.1, -90.47])
    campReachPeg43(b, -38.15, zz, 0.81), campCookRod35(b, [-38.15, 0.62, zz], [-38.34, 0.62, zz], 0.038, 0.038, "#565b51", 7);
  let wx2 = x + 0.02, wz = z - 1.04;
  campCookRod35(b, [wx2, 0.455, wz], [wx2, 0.86, wz], 0.145, 0.125, "#866b4e", 9);
  for (let q = 0; q < 4; q++) campCookRod35(b, [wx2, 0.55 + q * 0.047, wz], [wx2, 0.59 + q * 0.047, wz], 0.146, 0.146, q % 2 ? "#a58a63" : "#cbb08a", 11);
  return campCookRod35(b, [wx2 - 0.29, 0.833, wz], [wx2 + 0.29, 0.833, wz], 0.021, 0.023, "#5b6156", 8), b.mesh("Log landing · bound boom and capstan");
}
function campReachHouse43() {
  let h = campForestLodge40(0);
  return h.name = "Rafter’s bunkhouse", h.position.set(-35.9 + 16.9, 0, -94.28 + 113.3), h;
}
function campReachWheel43() {
  let b = new CampTimberBatch(), n = 14, at = (x, r, i) => [x, Math.cos(i * 2 * Math.PI / n) * r, Math.sin(i * 2 * Math.PI / n) * r];
  for (let side of [-1, 1]) for (let i = 0; i < n; i++) {
    let p = side * 0.268;
    b.quad(at(p, 0.88, i), at(p, 0.88, i + 1), at(p, 0.732, i + 1), at(p, 0.732, i), i % 3 ? "#866342" : "#a17c55"), b.quad(at(p, 0.88, i), at(p - 0.056 * side, 0.88, i), at(p - 0.056 * side, 0.88, i + 1), at(p, 0.88, i + 1), "#786044"), i % 2 === 0 && campCookRod35(b, at(p, 0.125, i), at(p, 0.8, i), 0.043, 0.058, "#94764f", 5);
    let pos = at(p, 0.8, i);
    campCookRod35(b, pos, [p + 0.01 * side, pos[1], pos[2]], 0.033, 0.033, "#c39e6b", 7);
  }
  for (let i = 0; i < n; i++)
    b.quad(at(-0.287, 0.83, i - 0.17), at(0.287, 0.83, i - 0.17), at(0.287, 1.005, i + 0.18), at(-0.287, 1.005, i + 0.18), i % 4 ? "#a18458" : "#bb9b69"), b.quad(at(-0.287, 0.98, i + 0.185), at(0.287, 0.98, i + 0.185), at(0.287, 1.01, i + 0.185), at(-0.287, 1.01, i + 0.185), "#69583e");
  campCookRod35(b, [-0.356, 0, 0], [0.43, 0, 0], 0.14, 0.137, "#6e614c", 9);
  for (let side of [-1, 1]) campCookRod35(b, [side * 0.27, 0, 0], [side * 0.337, 0, 0], 0.176, 0.173, "#ad9167", 9);
  let w = b.mesh("Water saw · fourteen paddle wheel");
  return w.position.set(-1.52, 1.03, 0.195), w;
}
function campReachMill43() {
  let root = new rt(), b = new CampTimberBatch(), roof = "#758a7d", beam = "#796244", trim = "#c9af80";
  for (let x of [-1.05, 0.92]) for (let z of [-1.31, 1.27])
    b.box(x, 0.24, z, 0.41, 0.39, 0.43, "#8b8974"), b.box(x, 1.3, z, 0.143, 1.99, 0.145, beam);
  for (let z of [-1.27, 1.3]) b.box(-0.08, 0.454, z, 2.31, 0.23, 0.141, "#7a6146");
  for (let k = 0; k < 13; k++) b.box(-0.06, 0.57, (k - 6) * 0.218, 2.26, 0.105, 0.203, k % 3 ? "#ae9164" : "#bca173");
  for (let j = 0; j < 6; j++)
    b.box(-0.057, 0.757 + 0.182 * j, -1.31, 2.23, 0.173, 0.112, j % 2 ? "#b89b72" : "#af9168"), b.box(0.956, 0.76 + 0.176 * j, -0.4, 0.09, 0.172, 1.77, j % 2 ? "#b19368" : "#ba9d71");
  for (let x of [-1.08, 1.015]) b.box(x, 2.16, -7e-3, 0.146, 0.16, 2.85, beam);
  for (let z of [-1.36, 1.36])
    b.box(-0.04, 2.17, z, 2.33, 0.156, 0.128, beam), b.box(-0.801, 1.91, z, 0.088, 0.64, 0.08, trim, -0.68);
  for (let side of [-1, 1]) {
    let at = (u, z) => [-0.02 + side * 1.35 * u, 2.89 - 0.68 * u, z];
    for (let j = 0; j < 9; j++) {
      let z = -1.55 + j * 0.346, col = j % 3 ? roof : "#84988a";
      b.quad(at(0, z), at(0, z + 0.337), at(1, z + 0.337), at(1, z), col);
    }
    b.box(-0.02 + side * 1.35, 2.18, 0, 0.082, 0.106, 3.16, beam);
  }
  b.box(-0.02, 2.88, 0, 0.121, 0.1, 3.21, "#a4ad95");
  let gx2 = 0.949, gz = -0.31;
  b.box(gx2 + 0.06, 1.425, gz, 0.052, 0.459, 0.51, "#685e48");
  for (let k of [-1, 0, 1]) b.box(gx2 + 0.096, 1.49, gz + 0.149 * k, 0.036, 0.27, 0.091, "#a7b5a1");
  for (let side of [-1, 1])
    b.box(side * 0.42, 0.862, 0.56, 0.109, 0.205, 1.95, beam), campCookRod35(b, [side * 0.42, 0.98, -0.49], [side * 0.42, 0.98, 1.75], 0.033, 0.033, "#6c7265", 8);
  b.box(-0.71, 1.38, 0.14, 0.12, 1.44, 0.13, trim), b.box(0.51, 1.38, 0.14, 0.12, 1.44, 0.13, trim), b.box(-0.1, 2.05, 0.14, 1.34, 0.11, 0.131, "#795e40"), campCookRod35(b, [-1.59, 1.03, 0.195], [-0.64, 1.03, 0.195], 0.086, 0.086, "#635f4c", 9);
  for (let i = 0; i < 8; i++) b.box(-0.063, 0.394, 1.43 + i * 0.173, 1.42, 0.09, 0.168, i % 2 ? "#ad8e64" : "#b79a6e");
  for (let [y, z, r] of [[1.03, 0.195, 0.145], [0.74, 0.145, 0.073]]) campCookRod35(b, [-0.68, y, z], [-0.56, y, z], r, r, "#817558", 12);
  for (let side of [-1, 1]) campCookRod35(b, [-0.61, 1.03, 0.195 + side * 0.145], [-0.61, 0.74, 0.145 + side * 0.073], 0.019, 0.018, "#635442", 5);
  let frame = b.mesh("Water saw · shingled mill and frame");
  root.add(frame);
  let wheel = campReachWheel43();
  root.add(wheel);
  let saw = new CampTimberBatch();
  for (let x of [-0.505, 0.337]) saw.box(x, 0, 0, 0.071, 0.754, 0.072, "#827057");
  saw.box(-0.084, 0.386, 0, 0.912, 0.082, 0.082, "#a99268"), saw.box(-0.084, -0.392, 0, 0.912, 0.077, 0.082, "#816c4c"), saw.box(-0.085, 0, 0, 0.071, 0.742, 0.047, "#818c89");
  for (let i = 0; i < 12; i++) saw.face([-0.121, -0.338 + i * 0.059, 0.03], [-0.155, -0.384 + i * 0.059, 0.03], [-0.12, -0.392 + i * 0.059, 0.03], "#9fa9a3");
  let sash = saw.mesh("Water saw · reciprocating blade");
  sash.position.set(0, 1.441, 0.145), root.add(sash);
  let eccentric = new CampTimberBatch();
  campCookRod35(eccentric, [-0.091, 0, 0], [0.045, 0, 0], 0.071, 0.071, "#7c8173", 9), campCookRod35(eccentric, [0, 0, 0], [0, 0.12, 0], 0.056, 0.035, "#937b57", 7), campCookRod35(eccentric, [0, 0.12, 0], [0.054, 0.12, 0], 0.036, 0.034, "#ac9470", 8);
  let crank = eccentric.mesh("Saw drive · crank pin");
  crank.position.set(-0.552, 0.74, 0.145), root.add(crank);
  let link = new CampTimberBatch();
  link.box(0, 0, 0, 0.046, 1, 0.053, "#8f7653");
  let rod = link.mesh("Saw drive · pitman");
  rod.scale.y = 0.31, root.add(rod);
  let roller = new CampTimberBatch();
  roller.box(-0.1, 0.987, 0, 1.05, 0.092, 1.6, "#ba9c70");
  for (let i of [-1, 1]) roller.box(-0.1, 1.045, i * 0.57, 1.1, 0.086, 0.137, "#8b7456");
  let bed = roller.mesh("Water saw · feed carriage");
  root.add(bed);
  let sawn = {};
  for (let k of campRaftGrades43) {
    let b3 = new CampTimberBatch();
    campReachLog43(b3, -0.1, 1.219, 0, 1.72, 0.145, k);
    let m = b3.mesh("Saw log · " + k);
    bed.add(m), sawn[k] = m;
  }
  return root.name = "Western reach · water sawmill", root.position.set(-45.75, 0, -73.72), { root, wheel, sash, crank, rod, bed, sawn };
}
function campReachRacks43() {
  return [0, 1, 2].map((i) => {
    let x = -42.55 + i * 1.2, z = -74, b = new CampTimberBatch(), wood = i ? "#7f694b" : "#8d7451";
    for (let sx2 of [-0.37, 0.37]) for (let sz of [-0.63, 0.63])
      b.box(sx2, 0.141, sz, 0.196, 0.254, 0.198, "#91917c"), b.box(sx2, 0.594, sz, 0.102, 1.02, 0.102, wood);
    for (let zz of [-0.71, 0.71]) b.box(0, 0.287, zz, 1.03, 0.137, 0.12, "#a28a63");
    for (let j = 0; j < 4; j++) b.box((j - 1.5) * 0.25, 0.37, 0, 0.236, 0.084, 1.62, j % 2 ? "#b0956c" : "#b99f73");
    if (i) {
      for (let j of [-1, 1]) b.box(j * 0.43, 1.46, -0.67, 0.093, 1.37, 0.092, wood);
      for (let k = 0; k < 5; k++) {
        let dx2 = (k - 2) * 0.223;
        b.quad([dx2 - 0.108, 2.11, -0.85], [dx2 + 0.108, 2.11, -0.85], [dx2 + 0.108, 1.85, 0.83], [dx2 - 0.108, 1.85, 0.83], k % 2 ? "#8a967e" : "#95a189");
      }
    }
    let m = b.mesh("Timber shed · bay " + (i + 1));
    return m.position.set(x, 0, z), m;
  });
}
function campReachCargoArt43(mix, shape, level = 0) {
  let b = new CampTimberBatch(), count = campRaftCount43(mix), kinds = campRaftGrades43;
  if (shape === "rack") {
    let spot = 0;
    for (let k of kinds) {
      let n = Math.min(8, Math.ceil((mix[k] || 0) / 4));
      for (let j = 0; j < n; j++, spot++) {
        let bay = spot % (level + 1), layer = Math.floor(spot / (level + 1)), x = -42.55 + bay * 1.2;
        b.box(x, 0.445 + layer * 0.08, -74, 0.76, 0.07, 1.45, campWaterWood43[k][1]), b.box(x, 0.458 + layer * 0.08, -73.263, 0.73, 0.017, 0.012, campWaterWood43[k][2]);
      }
    }
  } else {
    let unit = shape === "float" ? 1 : Math.max(1, Math.ceil(count / (shape === "cart" ? 8 : 14))), r = shape === "float" ? 0.113 : shape === "cart" ? 0.102 : 0.14, cargo = [];
    for (let k of kinds) for (let i = 0; i < Math.ceil(mix[k] / unit); i++) cargo.push(k);
    if (shape === "float") {
      let sections = Math.max(1, Math.ceil(cargo.length / 13)), per = Math.ceil(cargo.length / sections);
      for (let row = 0; row < sections; row++) {
        let cnt = Math.min(per, cargo.length - row * per), pitch = 0.231, z = (row - (sections - 1) * 0.5) * 1.6, w = cnt * pitch;
        for (let j = 0; j < cnt; j++) campReachLog43(b, (j - (cnt - 1) * 0.5) * pitch, 0.091, z + 0.024 * Math.sin(j * 2.71), 1.72 + 0.07 * Math.cos(j * 1.7), r, cargo[row * per + j]);
        for (let side of [-1, 1]) {
          let dz = z + side * 0.464;
          campCookRod35(b, [-w * 0.48, 0.208, dz], [w * 0.48, 0.208, dz], 0.033, 0.033, "#a18b60", 7);
          for (let xx2 of [-w * 0.39, 0, w * 0.39])
            campCookRod35(b, [xx2, 0.226, dz - 0.076], [xx2, 0.225, dz + 0.07], 0.014, 0.014, "#d3b28a", 6);
        }
        if (row) for (let side of [-1, 1]) campCookRod35(b, [side * w * 0.28, 0.16, z - 0.94], [side * w * 0.28 - 0.032, 0.17, z - 0.64], 0.025, 0.025, "#9b815b", 6);
      }
    } else {
      let max = shape === "cart" ? 4 : 6, per = Math.min(cargo.length, max);
      for (let [i, k] of cargo.entries()) {
        let row = Math.floor(i / per), x = (i % per - (per - 1) * 0.5) * r * 2 + row % 2 * r * 0.55;
        campReachLog43(b, x, (shape === "cart" ? 0.53 : 0.088) + r + row * r * 1.7, Math.cos(i * 1.2) * 0.032, shape === "cart" ? 1.49 : 1.77, r, k);
      }
    }
  }
  return b.mesh("Reach " + shape + " · timber");
}
var CampReachView43 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, stage.reachView43 = this, this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.loads = /* @__PURE__ */ new Map(), this.clock = 0, this.spin = 0;
  }
  init() {
    this.land = campReachGround43(this.stage, this.g), this.works = new rt(), this.land.root.add(this.works), this.dock = campReachDock43(), this.works.add(this.dock), this.mill = campReachMill43(), this.works.add(this.mill.root), this.home = campReachHouse43(), this.works.add(this.home), this.racks = campReachRacks43(), this.works.add(...this.racks), this.floating = new rt(), this.floating.name = "Western reach · timber raft", this.works.add(this.floating), this.intake = new rt(), this.intake.position.set(-47.64, 0.1, -71.2), this.intake.rotation.y = -0.075, this.works.add(this.intake), this.stock = new rt(), this.works.add(this.stock), this.carts = [];
  }
  cargo(key, mix, shape, holder, variant = 0) {
    let n = campRaftCount43(mix), signature = n ? campRaftGrades43.map((k) => mix[k] || 0).join("/") + ":" + variant : "", existing = this.loads.get(key);
    if (existing?.signature === signature || (existing && (holder.remove(existing.m), existing.m.geometry.dispose(), existing.m.material.dispose(), this.loads.delete(key)), !n)) return;
    let m = campReachCargoArt43(mix, shape, variant);
    key === "float" && (m.name = "Working river · raft logs and lashings"), holder.add(m), this.loads.set(key, { signature, m });
  }
  async loadActor() {
    this.fetching = !0;
    let look = a1.forester;
    try {
      let model = await Xe(look.key), c = new _n(model, { ...look.palette, Shirt: "#9c6d46", Vest: "#586b63", Pants: "#575e50", Hat: "#aa845b" }, 1.24, !1, { hide: look.hide });
      c.root.visible = !1, c.root.name = "Western reach · raftsman", c.root.add(ui(0.35, 0.24)), this.stage.scene.add(c.root), this.actor = c;
    } catch {
      this.retry = performance.now() + 4e3;
    } finally {
      this.fetching = !1;
    }
  }
  cart(idx, p, mix, on2) {
    let cart = this.carts[idx];
    if (!on2) {
      cart && (cart.root.visible = !1);
      return;
    }
    if (!cart) {
      cart = this.carts[idx] = campForestCart40();
      for (let m of cart.rows) m.visible = !1;
      cart.root.name = idx ? "Reach · rafter’s handcart" : "Reach · player handcart", this.stage.scene.add(cart.root);
    }
    let yaw = p.rot || 0, x = p.x - Math.sin(yaw) * 1.08, z = p.z - Math.cos(yaw) * 1.08;
    if (cart.lastX !== void 0) {
      let roll = Math.min(0.5, Math.hypot(x - cart.lastX, z - cart.lastZ)) / 0.29;
      for (let w of cart.wheels) w.rotation.x += roll;
    }
    cart.root.visible = !0, cart.root.position.set(x, 0.05, z), cart.root.rotation.y = yaw, cart.lastX = x, cart.lastZ = z, this.cargo("cart" + idx, mix, "cart", cart.root);
  }
  update() {
    let g = this.g, s = g.raft43, hero = g.world.hero, now = g.time, dt = Math.max(0, Math.min(0.18, now - (this.last ?? now)));
    if (this.last = now, !(s && campRaftReady43(g) && Math.abs(hero.x + 43) < 42 && Math.abs(hero.z + 79) < 45)) {
      this.land && (this.land.root.visible = !1, this.carts.forEach((c) => {
        c && (c.root.visible = !1);
      })), this.actor && (this.actor.root.visible = !1);
      return;
    }
    this.land || this.init(), this.land.root.visible = !0, this.works.visible = s.built, this.quiet.matches || (this.clock = (this.clock + dt) % 900, this.waterTime77 = ((this.waterTime77 || 0) + dt) % 256), campWaterTick76(this.land.waterView77, this.waterTime77 || 0);
    let wheel77 = this.land.wheel77.value, shape77 = this.land.raftShape77.value;
    if (wheel77[2] = 0, shape77[0] = 0, !s.built) return;
    this.home.visible = s.worker, this.racks.forEach((r, i) => r.visible = i <= s.level);
    let w = s.carrier, workerNear = s.worker && Math.hypot(w.x - hero.x, w.z - hero.z) < 28;
    if (workerNear && !this.actor && !this.fetching && !(this.retry > performance.now()) && this.loadActor(), this.actor && (this.actor.root.visible = workerNear, workerNear && (this.actor.root.position.set(w.x, 0.047, w.z), this.actor.root.rotation.y = w.rot || 0, this.actor.play(w.walking ? "Walk" : "Idle", 0.15), this.actor.mixer.update(dt))), this.cart(0, hero, s.hand, !!campRaftCount43(s.hand)), this.cart(1, w, w.load, workerNear && !!campRaftCount43(w.load)), this.floating.visible = !!s.raft, s.raft) {
      let p = campRaftAt43(s.raft.p), bob = this.quiet.matches ? 0 : 0.012 * Math.sin(this.clock * 2.1);
      this.floating.position.set(p.x, 0.089 + bob, p.z), this.floating.rotation.set(0, p.rot, this.quiet.matches ? 0 : 0.011 * Math.sin(this.clock * 1.58)), this.cargo("float", s.raft.cargo, "float", this.floating);
      let count = campRaftCount43(s.raft.cargo), rows = Math.max(1, Math.ceil(count / 13)), per = Math.ceil(count / rows), pose77 = this.land.raftPose77.value;
      pose77[0] = p.x, pose77[1] = p.z, pose77[2] = Math.sin(p.rot), pose77[3] = Math.cos(p.rot), shape77[0] = this.quiet.matches ? 0 : Math.min(1, Math.sin(Math.PI * Math.max(0, Math.min(1, s.raft.p))) * 5), shape77[1] = Math.max(0.18, per * 0.231 * 0.5), shape77[2] = 0.86 + (rows - 1) * 0.8;
    }
    let millNear = Math.hypot(hero.x - campRaftMill43.x, hero.z - campRaftMill43.z) < 33;
    if (this.mill.root.visible = millNear, millNear) {
      this.cargo("intake", s.intake, "intake", this.intake), this.cargo("rack", s.boards, "rack", this.stock, s.level);
      let job = s.saw;
      this.spin = (this.spin + dt * (job ? 1.76 : 0.15)) % (Math.PI * 2), this.mill.wheel.rotation.x = this.quiet.matches ? 0 : -this.spin, wheel77[2] = this.quiet.matches ? 0 : job ? 0.93 : 0.22, wheel77[3] = this.mill.wheel.rotation.x;
      let phase = job && !this.quiet.matches ? -2 * this.spin : Math.PI * 0.5;
      this.mill.crank.rotation.x = phase;
      let pinY = 0.74 + 0.12 * Math.cos(phase), pinZ = 0.145 + 0.12 * Math.sin(phase), dz = 0.145 - pinZ, dy = Math.sqrt(0.31 * 0.31 - dz * dz);
      this.mill.rod.position.set(-0.505, pinY + dy * 0.5, pinZ + dz * 0.5), this.mill.rod.rotation.x = Math.atan2(dz, dy), this.mill.sash.position.y = pinY + dy + 0.392, this.mill.bed.position.z = job && job.total > 0 ? 1.25 * (job.left / job.total) - 0.57 : 0.59;
      for (let k of campRaftGrades43) this.mill.sawn[k].visible = job?.kind === k;
    }
    this.stock.visible = this.intake.visible = millNear;
  }
}, campInnPaint44 = { timber: "#6c503d", edge: "#dec79a", blue: "#3d6767", roof: "#4a696b", stone: "#8b8676" };
function campInnBeam44(b, p, q, w, color) {
  campCookRod35(b, p, q, w, w, color, 6);
}
function campInnGable44(b, x, z, y, half, depth, rise, tones) {
  let tile = (side, u, v, dy = 0) => [x + side * u * half, y + (1 - u) * rise + dy, z + v * depth * 0.5];
  for (let side of [-1, 1]) {
    b.quad(tile(side, 0, -1, -0.07), tile(side, 1, -1, -0.07), tile(side, 1, 1, -0.07), tile(side, 0, 1, -0.07), "#765c48");
    for (let r = 0; r < 4; r++) {
      let lo2 = r / 4, hi2 = (r + 1) / 4;
      for (let k = 0; k < 11; k++) {
        let a = Math.max(-1, -1 + (k - r % 2 * 0.5) / 5), c = Math.min(1, -1 + (k + 1 - r % 2 * 0.5) / 5);
        if (c <= a) continue;
        let u = hi2 - 0.015 + k % 3 * 4e-3;
        b.quad(tile(side, lo2, a, 0.01), tile(side, lo2, c, 0.01), tile(side, u, c, 0.028), tile(side, u, a, 0.028), tones[(k * 7 + r * 5 + (side > 0 ? 1 : 0)) % tones.length]), b.quad(tile(side, u, c, 0.028), tile(side, u, a, 0.028), tile(side, u, a, -0.014), tile(side, u, c, -0.014), "#51605b");
      }
    }
    for (let v of [-1, 1]) campInnBeam44(b, tile(side, 0, v, 0.026), tile(side, 1.02, v, 0.012), 0.058, "#d1b489");
    b.box(x + side * half, y - 0.048, z, 0.082, 0.119, depth + 0.05, "#937c5c");
  }
  b.box(x, y + rise + 0.053, z, 0.113, 0.091, depth + 0.1, "#93a19a");
}
function campInnFrameWindow44(b, x, z, y, w = 0.6, h = 0.6) {
  let trim = "#cbb183", dark = "#604c3d", sh2 = "#557c75";
  b.box(x, y, z, w + 0.13, h + 0.14, 0.105, trim), b.box(x, y, z + 0.043, w + 0.054, h + 0.057, 0.099, dark);
  for (let dx2 of [-1, 1]) {
    b.box(x + dx2 * w * 0.25, y, z + 0.097, w * 0.45, h - 0.011, 0.01, dx2 < 0 ? "#789391" : "#94a8a0"), b.box(x + dx2 * (w * 0.5 + 0.131), y, z + 0.01, 0.173, h + 0.032, 0.07, sh2);
    for (let dy of [-0.19, 0.19]) b.box(x + dx2 * (w * 0.5 + 0.131), y + dy * h / 0.62, z + 0.051, 0.155, 0.036, 0.024, "#91a498");
  }
  b.box(x, y + 0.025, z + 0.114, w + 0.019, 0.041, 0.031, trim), b.box(x, y, z + 0.117, 0.04, h + 0.01, 0.033, trim), b.box(x, y - h * 0.5 - 0.074, z + 0.082, w + 0.32, 0.075, 0.213, "#e0c89d");
}
function campInnBoxGarden44(b, x, z, seed) {
  let rng = new za(seed), hues = ["#b67973", "#e2bf7c", "#e4d6a0", "#967e96"];
  b.box(x, 0.225, z, 0.88, 0.245, 0.3, "#8c674a"), b.box(x, 0.366, z, 0.94, 0.063, 0.345, "#b69470"), b.box(x, 0.403, z, 0.827, 0.018, 0.241, "#665a43");
  for (let k = 0; k < 13; k++) {
    let dx2 = (rng.next() - 0.5) * 0.73, dz = (rng.next() - 0.5) * 0.19, h = 0.47 + rng.next() * 0.21, p = [x + dx2, h, z + dz];
    campInnBeam44(b, [x + dx2 - 0.02, 0.405, z + dz], p, 0.013, "#687b52"), b.face([p[0] - 0.05, h - 0.13, p[2]], [p[0] + 0.025, h - 0.104, p[2]], [p[0] - 0.1, h - 0.05, p[2] + 0.026], "#86965d");
    for (let j = 0; j < 4; j++) {
      let a = j * Math.PI * 0.5;
      b.face(p, [p[0] + 0.055 * Math.cos(a - 0.38), h + 0.014, p[2] + 0.047 * Math.sin(a - 0.38)], [p[0] + 0.053 * Math.cos(a + 0.81), h + 0.028, p[2] + 0.052 * Math.sin(a + 0.81)], hues[(seed + k) % 4]);
    }
  }
}
function campInnLight44(b, x, y, z) {
  for (let [dx2, w] of [[-0.155, 0.254], [0.155, 0.254]])
    b.box(x + dx2, y, z, w, 0.46, 0.012, "#dcac64"), b.box(x + dx2, y + 0.126, z + 9e-3, w, 0.16, 0.01, "#f6d68f");
  b.box(x, y + 0.024, z + 0.018, 0.59, 0.042, 0.024, "#bd9762"), b.box(x, y, z + 0.02, 0.038, 0.48, 0.023, "#bc976c");
}
function campInnRoomArt44(i) {
  let root = new rt(), b = new CampTimberBatch(), lights = new CampTimberBatch(), setup = new CampTimberBatch(), front = 1, beams = campInnPaint44.timber;
  for (let side of [-1, 1]) for (let k = 0; k < 4; k++) {
    let z = (k - 1.5) * 0.49;
    b.box(side * 1.12, 0.165, z, 0.28, 0.26, 0.45, k % 2 ? "#98978a" : "#aaa18a");
  }
  b.box(0, 0.21, 0, 2.5, 0.27, 1.88, "#8f8878");
  for (let k = 0; k < 5; k++) b.box((k - 2) * 0.5, 0.213, front - 0.041, 0.467, 0.218, 0.12, k % 2 ? "#b0a48d" : "#a59b86");
  b.box(0, 0.341, 0, 2.58, 0.16, 2.012, "#71543e");
  let h = i === 0 ? 1.96 : 1.74, cols = i === 0 ? ["#b58c66", "#b59169", "#b9926b", "#a88260"] : ["#ba956d", "#c09d75", "#b5946c", "#c5a378"];
  for (let j = 0; j < 9; j++) {
    let dz = j % 2 * 0.045;
    b.box(0, 0.43 + (h - 0.38) / 9 * (j + 0.48), 0, 2.51 + dz, (h - 0.38) / 9 - 0.013, 1.99, cols[(j + i * 2) % 4]);
  }
  for (let xx2 of [-1, 1]) for (let zz of [-1, 1]) b.box(xx2 * 1.211, 1.11, zz * 0.969, 0.137, 1.53, 0.129, beams);
  b.box(0, h + 0.015, 0, 2.61, 0.13, 2.01, beams);
  let rise = i === 0 ? 1.15 : 0.8;
  for (let s of [-1, 1]) {
    let z = s * 0.997;
    b.face([-1.23, h + 0.02, z], [1.23, h + 0.02, z], [0, h + rise, z], i === 0 ? "#c4a480" : "#b89971");
    for (let side of [-1, 1])
      campInnBeam44(b, [side * 1.16, h + 0.035, z + s * 0.035], [0, h + rise - 0.043, z + s * 0.035], 0.046, "#846748");
  }
  if (i === 0) {
    let gl2 = (r, a, z) => [Math.cos(a) * r, 2.42 + Math.sin(a) * r, z];
    for (let k = 0; k < 8; k++) {
      let a = k * Math.PI / 4, c = a + Math.PI / 4;
      b.face([0, 2.42, 1.024], gl2(0.179, a, 1.024), gl2(0.179, c, 1.024), "#67898b"), b.quad(gl2(0.173, a, 1.042), gl2(0.221, a, 1.042), gl2(0.221, c, 1.042), gl2(0.173, c, 1.042), "#e2cb9a");
    }
    b.box(0, 2.42, 1.045, 0.035, 0.31, 0.024, "#ddbd86"), b.box(0, 2.42, 1.047, 0.305, 0.027, 0.024, "#ddbd86");
  }
  campInnGable44(b, 0, -0.01, h + 0.09, 1.41, 2.32, rise, ["#486c71", "#54747a", "#587b7c", "#597c79", "#63817e", "#5b7675"]);
  let winX = 0.6;
  campInnFrameWindow44(b, winX, 1.017, 1.22), campInnLight44(lights, winX, 1.22, 1.145), b.box(-0.514, 1.04, 1.035, 0.735, 1.36, 0.132, "#604c3b"), b.box(-0.514, 1.018, 1.104, 0.6, 1.24, 0.035, "#56766c");
  for (let j = 0; j < 4; j++) b.box(-0.742 + j * 0.151, 1, 1.128, 0.142, 1.135, 0.018, ["#668478", "#728b7c", "#658274", "#738b79"][j]);
  for (let yy of [0.545, 1.465]) b.box(-0.51, yy, 1.146, 0.586, 0.079, 0.045, "#899983");
  b.box(-0.31, 0.985, 1.161, 0.079, 0.04, 0.061, "#d2b581"), b.box(-0.514, 1.74, 1.065, 0.88, 0.086, 0.223, "#d6b989"), b.box(-0.51, 0.225, 1.18, 1.01, 0.2, 0.51, "#a59a82"), b.box(-0.51, 0.124, 1.49, 1.15, 0.141, 0.29, "#aea48d");
  for (let xx2 of [-0.95, 0.94]) b.box(xx2, 0.69, 1.01, 0.079, 0.63, 0.093, beams);
  if (i === 0) {
    for (let k = 0; k < 8; k++)
      b.box(0.71, 2.26 + k * 0.126, -0.44, 0.35, 0.123, 0.36, k % 3 ? "#977764" : "#ac8a74"), b.box(0.71 + (k % 2 ? 0.04 : -0.04), 2.26 + k * 0.126, -0.44 + 0.183, 0.02, 0.11, 0.015, "#c5ad91");
    b.box(0.71, 3.245, -0.44, 0.45, 0.1, 0.45, "#b59e88"), b.box(0.71, 3.303, -0.44, 0.244, 0.012, 0.22, "#554d43");
    for (let x3 of [-1.04, 0.05])
      b.box(x3, 1.055, 1.49, 0.066, 1.55, 0.073, beams), campInnBeam44(b, [x3, 1.48, 1.49], [x3, 1.8, 1.16], 0.035, "#a48a62");
    b.quad([-1.15, 1.94, 0.98], [0.19, 1.94, 0.98], [0.19, 1.78, 1.68], [-1.15, 1.78, 1.68], "#5c7c71"), b.box(-0.48, 1.76, 1.67, 1.37, 0.067, 0.074, "#cbb78b");
    let lx2 = -1.047, lz = 1.16;
    b.box(lx2, 1.39, lz, 0.156, 0.202, 0.15, "#e9c988");
    for (let dx2 of [-0.084, 0.084]) b.box(lx2 + dx2, 1.39, lz + 0.065, 0.019, 0.22, 0.022, "#6e614b");
    for (let y of [1.272, 1.512]) b.box(lx2, y, lz, 0.196, 0.04, 0.183, "#686858");
  } else
    for (let d of [-1, 1]) b.box(0.91 + d * 0.036, h + 0.78, -0.49, 0.047, 0.5, 0.102, "#71827a");
  if (i === 2) {
    let facets = [[-1.28, -0.69], [-1.62, -0.48], [-1.62, 0.034], [-1.28, 0.28]];
    for (let j = 0; j < 3; j++) {
      let a = facets[j], d = facets[j + 1], at = (p, y) => [p[0], y, p[1]];
      b.quad(at(a, 0.33), at(d, 0.33), at(d, 0.8), at(a, 0.8), "#b99368"), b.quad(at(a, 0.8), at(d, 0.8), at(d, 1.42), at(a, 1.42), j === 1 ? "#96b0aa" : "#789693"), campInnBeam44(b, at(a, 0.83), at(a, 1.47), 0.032, "#dfc79a"), campInnBeam44(b, at(a, 1.07), at(d, 1.07), 0.023, "#d4c09b"), b.face(at(a, 1.45), at(d, 1.45), [-1.18, 1.79, -0.18], "#65807b"), campInnBeam44(b, at(a, 0.798), at(d, 0.798), 0.047, "#dcc299");
    }
  } else if (i === 1)
    for (let x of [-0.2, 0, 0.2]) campInnBeam44(b, [x, 2.06, 1.03], [x * 0.38, 2.33 - Math.abs(x) * 0.8, 1.03], 0.041, "#8a7052");
  campInnBoxGarden44(b, 0.68, 1.3, 331 + i), i !== 2 && campInnFrameWindow44Side(b, -1.276, -0.1, 1.22);
  let house = b.mesh("Pine inn · room " + (i + 1));
  root.add(house);
  let warm = lights.mesh("Pine inn · occupied room " + (i + 1));
  warm.visible = !1, root.add(warm);
  for (let x of [-1.08, 1.08]) for (let z of [-0.74, 0.74])
    setup.box(x, 0.21, z, 0.26, 0.22, 0.26, "#999484"), setup.box(x, 0.88, z, 0.115, 1.28, 0.115, "#997651");
  for (let side of [-1, 1])
    setup.box(0, 1.44, side * 0.75, 2.29, 0.11, 0.095, "#b19569"), campInnBeam44(setup, [-1.06, 0.31, side * 0.75], [1.06, 1.41, side * 0.75], 0.039, "#c5a173");
  let frame = setup.mesh("Pine inn · frame " + (i + 1));
  root.add(frame);
  let center = campInnRooms44[i];
  return root.position.set(center.x, 0, center.z), root.name = "Pine inn · lodge " + (i + 1), { root, house, warm, frame };
}
function campInnFrameWindow44Side(b, x, z, y) {
  b.box(x, y, z, 0.07, 0.62, 0.682, "#bca480"), b.box(x - 0.052, y, z, 0.045, 0.498, 0.565, "#819997"), b.box(x - 0.082, y, z, 0.034, 0.536, 0.041, "#d0b998"), b.box(x - 0.081, y, z, 0.036, 0.036, 0.578, "#d0b998");
}
function campInnPatio44(i) {
  let b = new CampTimberBatch(), s = campInnRooms44[i], sx2 = s.x + 0.29, sz = s.z + 2.55;
  for (let dx2 of [-0.31, 0.31])
    b.box(sx2 + dx2, 0.245, sz, 0.076, 0.38, 0.3, "#806647"), b.box(sx2 + dx2, 0.51, sz + 0.165, 0.065, 0.67, 0.063, "#8e7459");
  for (let k = 0; k < 3; k++) b.box(sx2, 0.432, sz + (k - 1) * 0.095, 0.79, 0.055, 0.084, k % 2 ? "#c19c70" : "#b59466");
  b.box(sx2, 0.667, sz + 0.166, 0.78, 0.127, 0.055, "#648276");
  let tz = sz - 0.47;
  for (let xx2 of [-0.25, 0.25])
    b.box(sx2 + xx2, 0.374, tz, 0.086, 0.62, 0.12, "#8d7455"), b.box(sx2 + xx2, 0.101, tz, 0.14, 0.086, 0.41, "#9c8361");
  for (let k = 0; k < 3; k++) b.box(sx2, 0.711, tz + (k - 1) * 0.139, 0.78, 0.052, 0.133, k % 2 ? "#c5a47c" : "#d0b186");
  let m = b.mesh("Pine inn · breakfast bench " + (i + 1)), bowl = campOutingBowls39();
  bowl.name = "Pine inn · hot supper " + (i + 1), bowl.position.set(sx2, 0.738, tz + 5e-3), bowl.visible = !1;
  let luggage = campInnSuitcase44(i);
  return luggage.name = "Pine inn · luggage at door " + (i + 1), luggage.position.set(s.x - 0.963, 0.075, s.z + 1.54), luggage.rotation.y = 0.17 + i * 0.04, luggage.visible = !1, { m, bowl, luggage };
}
function campInnApproachArt44() {
  let b = new CampTimberBatch(), flowers = new CampTimberBatch(), corners = [[-32.88, -73.07], [-25, -72.88], [-24.55, -69.95], [-25.15, -67.64], [-32.95, -67.82], [-33.37, -69.65]];
  for (let i = 0; i < corners.length; i++) {
    let a = corners[i], c = corners[(i + 1) % corners.length];
    b.face([-28.92, 0.068, -70.39], [a[0], 0.058, a[1]], [c[0], 0.058, c[1]], i % 2 ? "#a99e7f" : "#a79e7d");
  }
  let road = [[-23.06, -62.59], [-22.03, -63.95], [-22.32, -65.71], [-23.1, -67.17], [-25.4, -68.57], [-27.37, -68.9], [-32.64, -68.91]];
  campForestStrip40(b, road, 0.71, 0.081, "#b3a283"), campForestStrip40(b, road, 0.47, 0.084, "#c0ad89");
  let rnd = new za(44547);
  for (let i = 0; i < 47; i++) {
    let x = -33.46 + rnd.next() * 8.65, z = -67.77 + rnd.next() * 0.45, h = 0.13 + rnd.next() * 0.15;
    for (let k = 0; k < 3; k++) {
      let dx2 = rnd.next() * 0.065 - 0.033;
      flowers.face([x + dx2 - 0.021, 0.046, z], [x + dx2 + 0.029, 0.045, z + 8e-3], [x + dx2 + 0.041, h * (1 - k * 0.14), z + k * 0.023], ["#849461", "#9ba06b", "#798d5d"][k]);
    }
    i % 6 === 0 && campNorthCone38(flowers, x, z, 0.041, 0.085, 0.039, "#a89b7e", i, 5);
  }
  let site = new CampTimberBatch();
  for (let [x, z] of [[-1.03, -0.82], [0.99, -0.82], [0.99, 0.85], [-1.03, 0.85]])
    site.box(x, 0.23, z, 0.086, 0.41, 0.093, "#987955"), site.box(x, 0.41, z, 0.095, 0.047, 0.102, "#d5b77e");
  for (let j = 0; j < 4; j++) site.box(0.624, 0.088 + j * 0.066, -0.03, 0.5, 0.06, 1.22, j % 2 ? "#b79669" : "#bf9e75", 8e-3 * j);
  let mat = site.mesh("Pine inn · surveyed site");
  mat.position.set(campInnRooms44[0].x, 0.023, campInnRooms44[0].z);
  let path = b.mesh("Pine inn · gravel and wagon track"), verge = flowers.mesh("Pine inn · meadow edge");
  return path.castShadow = verge.castShadow = !1, { path, verge, site: mat };
}
function campInnDormer44() {
  let b = new CampTimberBatch();
  b.box(0, 0.18, 0, 0.72, 0.42, 0.63, "#b2966f"), b.face([-0.36, 0.38, 0.316], [0.36, 0.38, 0.316], [0, 0.69, 0.316], "#d0b48c"), campInnGable44(b, 0, 0, 0.402, 0.44, 0.88, 0.31, ["#778a81", "#6b827c", "#82948b"]), b.box(0, 0.242, 0.34, 0.43, 0.27, 0.043, "#675642"), b.box(0, 0.239, 0.374, 0.345, 0.22, 0.023, "#e0c68a"), b.box(0, 0.245, 0.397, 0.041, 0.235, 0.024, "#bc9968");
  let m = b.mesh("Pine inn · keeper’s dormer");
  return m.position.set(-25.61, 2.46, -70.79), m;
}
function campInnSuitcase44(i) {
  let b = new CampTimberBatch(), leather = ["#9e6d47", "#577d75", "#aa8450"][i % 3];
  b.box(0, 0.158, 0, 0.351, 0.246, 0.154, leather), b.box(0, 0.244, 0, 0.36, 0.078, 0.162, leather);
  for (let dx2 of [-0.107, 0.107])
    b.box(dx2, 0.159, -0.081, 0.032, 0.246, 0.014, "#cea46b"), b.box(dx2, 0.158, 0.082, 0.032, 0.245, 0.014, "#d0a872"), b.box(dx2, 0.286, 0, 0.032, 0.018, 0.171, "#c5a16a"), b.box(dx2, 0.197, 0.095, 0.041, 0.034, 0.015, "#dac083");
  for (let dx2 of [-0.045, 0.045]) b.box(dx2, 0.305, 0, 0.021, 0.051, 0.026, "#755a43");
  return b.box(0, 0.335, 0, 0.107, 0.02, 0.025, "#826044"), b.mesh("Pine inn · travelling case");
}
function campInnCoach44() {
  let car = campMarketWagon40();
  car.root.remove(car.load), car.load.geometry.dispose(), car.load.material.dispose();
  let b = new CampTimberBatch();
  for (let end of [-1, 1]) {
    let z = end * 0.92;
    b.box(0, 0.748, z, 1.015, 0.317, 0.087, "#48706f"), b.box(0, 0.925, z, 1.09, 0.055, 0.105, "#d9b37e"), b.box(0, 0.682, z + end * 0.055, 0.32, 0.137, 0.019, "#8b6d47");
    for (let dx2 of [-0.35, 0.35]) b.box(dx2, 0.908, z - end * 0.12, 0.073, 0.64, 0.088, "#976f51");
    b.box(0, 1.07, z - end * 0.12, 0.88, 0.14, 0.07, "#b49b73"), b.box(0, 0.899, z - end * 0.27, 0.89, 0.093, 0.31, "#b4956f");
  }
  let length = 1.99;
  for (let x of [-0.52, 0.52]) {
    for (let z of [-0.89, 0.89]) b.box(x, 1.33, z, 0.053, 1.39, 0.064, "#93714c");
    b.box(x, 0.87, 0, 0.073, 0.055, length, "#d8b580");
  }
  for (let x of [-0.52, 0.52]) b.box(x, 1.907, 0, 0.065, 0.083, 2.035, "#cbb28a");
  for (let z of [-0.93, 0.37, 0.93]) for (let side of [-1, 1]) campInnBeam44(b, [0, 2.035, z], [side * 0.54, 1.92, z], 0.026, "#a28e70");
  for (let i = 0; i < 3; i++) for (let side of [-1, 1]) {
    let a = 0.36 + i * 0.228, c = a + 0.229;
    b.quad([0, 2.072, a], [0, 2.072, c], [side * 0.6, 1.937, c], [side * 0.6, 1.937, a], i % 2 ? "#668780" : "#587c78");
  }
  for (let side of [-1, 1])
    campCookRod35(b, [0, 2.035, 0.328], [side * 0.6, 1.923, 0.328], 0.054, 0.054, "#64877e", 9);
  b.box(0, 2.087, 0.698, 0.047, 0.039, 0.709, "#91a59a");
  let m = b.mesh("Inn · green clerestory coach");
  return car.root.add(m), car.root.name = "Inn · passenger coach", car;
}
function campInnRailArt44(view, g, move) {
  let inn = g.inn44;
  if (!inn || !g.forestLine38?.rail || !inn.rooms && !inn.trip) return;
  let coach = view.innCoach44 ??= campInnCoach44();
  coach.root.parent !== view.vehicle && view.vehicle.add(coach.root);
  let tail = view.wharfCar43 ? view.benchVan41 ? -10.49 : view.marketCar40 ? -8.13 : -5.8 : view.benchVan41 ? -8.14 : view.marketCar40 ? -5.8 : -3.6;
  coach.pose = move(coach, tail - 2.32);
}
function campInnMug44() {
  let b = new CampTimberBatch();
  campCookVessel35(b, 0, 0, [[1e-3, 0], [0.038, 9e-3, "#7b775f"], [0.048, 0.076, "#759288"], [0.051, 0.086, "#b4c5aa"], [0.044, 0.091, "#dccf9f"], [0.038, 0.081, "#5d4c3d"], [1e-3, 0.08, "#69533d"]], 10);
  for (let [a, c] of [[[0.043, 0.07, 0], [0.07, 0.069, 0]], [[0.07, 0.069, 0], [0.077, 0.053, 0]], [[0.077, 0.053, 0], [0.067, 0.035, 0]], [[0.067, 0.035, 0], [0.044, 0.034, 0]]]) campInnBeam44(b, a, c, 8e-3, "#95aa95");
  return b.mesh("Pine inn · enamel mug");
}
var CampInnView44 = class {
  constructor(stage, g) {
    this.g = g, this.stage = stage, stage.innView44 = this, this.people = /* @__PURE__ */ new Map(), this.solver = {};
    for (let key of ["joint", "tip", "a", "b", "base", "el", "end", "axis", "flank", "mid", "contact", "target"]) this.solver[key] = new T();
    for (let key of ["delta", "pose", "parent"]) this.solver[key] = new pe();
    this.quiet = matchMedia("(prefers-reduced-motion: reduce)");
  }
  near(p, dist) {
    let h = this.g.world.hero;
    return p && (p.x - h.x) ** 2 + (p.z - h.z) ** 2 < dist * dist;
  }
  init() {
    this.land = new rt(), this.land.name = "Pine siding · forest guesthouse", this.stage.scene.add(this.land);
    let ground = this.ground = campInnApproachArt44();
    this.land.add(ground.path, ground.verge, ground.site), this.rooms = [], this.patios = [], this.stacks = [];
  }
  room(index) {
    if (this.rooms[index]) return;
    let house = campInnRoomArt44(index), patio = campInnPatio44(index);
    this.rooms[index] = house, this.patios[index] = patio, this.land.add(house.root, patio.m, patio.bowl, patio.luggage);
  }
  setup(site) {
    this.land || this.init();
    let g = this.g, t = site.trip, f = site.fit, rooms = site.rooms;
    this.land.visible = !0, this.ground.path.visible = !!(rooms || f), this.ground.verge.visible = !!(rooms || f), this.ground.site.visible = rooms === 0 && !f, site.host && !this.dormer && (this.dormer = campInnDormer44(), this.land.add(this.dormer)), this.dormer && (this.dormer.visible = site.host);
    for (let i = 0; i < 3; i++) {
      let built = i < rooms, fitting = !!f && f.level === i + 1;
      if (!built && !fitting && !this.rooms[i]) continue;
      this.room(i);
      let h = this.rooms[i], patio = this.patios[i];
      h.root.visible = built || fitting, h.frame.visible = fitting;
      let placing = fitting && f.placed === f.need && f.left < 2.48;
      if (h.house.visible = built || placing, h.house.visible) {
        let n = h.house.geometry.attributes.position.count;
        campDrawRange67(h.house.geometry, built ? n : Math.max(3, 3 * Math.floor(n * (1 - f.left / 2.48) / 3)));
      }
      let occupied = !!t && i < t.size;
      h.warm.visible = built && occupied && t.phase === "stay", campInnServeVisual44(this, patio, built, t, i), patio.m.visible = built, patio.bowl.visible = built && occupied && t.phase === "supper" && t.food > i, patio.luggage.visible = built && occupied && (t.phase === "supper" || t.phase === "toRoom" || t.phase === "stay");
    }
    let piled = f?.placed || 0;
    for (; this.stacks.length < piled; ) {
      let k = this.stacks.length, v = campJoineryKitModel41();
      v.rotation.y = -0.11, v.name = "Pine inn · delivered furnishing kit", this.land.add(v), this.stacks.push(v);
    }
    for (let [k, v] of this.stacks.entries())
      if (v.visible = k < piled, v.visible) {
        let room = campInnRooms44[f.level - 1];
        v.position.set(room.x + 0.3, 0.095 + k * 0.29, room.z + 0.52);
      }
  }
  rig(i) {
    let v = this.people.get(i);
    if (v || (v = {}, this.people.set(i, v)), v.char || v.busy || v.retry > performance.now()) return v;
    let look = campMerchantLook40(["clerk", "meat", "chair", "timber"][i]), dye = [{ Shirt: "#d5bf8c", ClothCap: "#496f67", Pants: "#56574a" }, { Shirt: "#ab7158", Pants: "#5a6853" }, { Shirt: "#668c96", Pants: "#685d4c" }, { Shirt: "#b49b72", Vest: "#717c5a", Hat: "#9e7c4c" }][i];
    return v.busy = !0, Xe(look.key).then((asset) => {
      let c = new _n(asset, { ...look.palette, ...dye }, look.height, !1, { hide: look.hide });
      v.char = c, c.root.name = i ? "Pine inn · guest " + i : "Pine inn · housekeeper", c.root.visible = !1, c.root.add(ui(0.32, 0.24)), this.stage.scene.add(c.root), v.hip = c.skinMesh?.skeleton?.bones?.find((b) => b.name === "UpperLegL"), i ? (v.cup = campInnMug44(), v.cup.visible = !1, this.stage.scene.add(v.cup), v.case = campInnSuitcase44(i - 1), v.case.position.set(0.252, 0.215, 0.02), v.case.rotation.y = Math.PI * 0.5, c.root.add(v.case)) : (v.pack = campJoineryKitModel41(), v.pack.scale.setScalar(0.78), v.pack.position.set(9e-3, 0.63, 0.275), c.root.add(v.pack));
    }).catch(() => v.retry = performance.now() + 4e3).finally(() => v.busy = !1), v;
  }
  person(i, p, at, rot, mode, packed = !1, seatY = 0) {
    if (!this.near(at, 29)) return;
    let v = this.rig(i), c = v.char;
    if (!c) return;
    let sitting = mode === "supper" || mode === "coach";
    if (c.root.visible = !0, c.root.position.set(at.x, sitting ? seatY - 0.6 : 0.057, at.z), c.root.rotation.y = rot, campPoseSeated39(c, rot, !1), v.sipped) {
      for (let [joint, saved] of v.armResume) joint.quaternion.copy(saved);
      v.sipped = !1;
    }
    let walking = p.walking && !p.arrived && !sitting, move = walking ? packed && c.has("Walk_Carry") ? "Walk_Carry" : "Walk" : (mode === "fit" || mode === "serve") && c.has("Interact") ? "Interact" : "Idle";
    if (c.play(move, 0.16), c.mixer.update(this.dt), v.pack && (v.pack.visible = packed), v.case && (v.case.visible = mode === "travel", v.case.rotation.z = walking && !this.quiet.matches ? 0.095 * Math.sin(this.g.time * 5 + i) : 0), sitting && (campPoseSeated39(c, rot, !0), v.hip)) {
      let point = this.hipPoint ??= new T();
      v.hip.getWorldPosition(point), c.root.position.y += seatY - point.y;
    }
    if (v.cup && mode === "supper") {
      let bones = c.skinMesh?.skeleton?.bones || [], joints = v.sippingBones ??= ["UpperArmR", "LowerArmR", "FistR"].map((k) => bones.find((q) => q.name === k)), canSip = joints.every(Boolean) && !this.quiet.matches, phase = (this.g.time * 0.235 + i * 0.32) % 1, u = !canSip || phase < 0.2 || phase > 0.89 ? 0 : Math.min(1, (phase - 0.2) / 0.26, (0.89 - phase) / 0.22), lift = u * u * (3 - 2 * u), x = at.x - 0.179 + lift * 0.073, z = at.z - 0.471 + lift * 0.318, y = 0.739 + lift * 0.335;
      if (v.cup.visible = !0, v.cup.position.set(x, y, z), v.cup.rotation.z = -0.38 * lift, canSip) {
        let solver = this.solver;
        v.armResume ??= joints.slice(0, 2).map((b) => [b, new pe()]);
        for (let [joint, saved] of v.armResume) saved.copy(joint.quaternion);
        v.sipped = !0, solver.target.set(x + 0.062, y + 0.046, z + 0.014), campJoineryArm41(c, "R", solver.target, solver);
      }
    }
    c.body.rotation.z = mode === "supper" && !this.quiet.matches ? 0.017 * Math.sin(this.g.time * 1.37 + i) : 0;
  }
  manual(f) {
    let stage = this.stage, s = stage.hero?.root, carrying = !!f?.hand && !this.g.passenger39?.aboard;
    !s || !carrying && !this.hand || (carrying && !this.hand && (this.hand = campJoineryKitModel41(), this.hand.name = "Pine inn · carried furnishing kit", this.hand.position.set(5e-3, 0.66, 0.29), this.hand.scale.setScalar(0.79), s.add(this.hand)), this.hand && (this.hand.parent !== s && s.add(this.hand), this.hand.visible = carrying));
  }
  tick() {
    let g = this.g, s = g.inn44, now = g.time;
    this.dt = Math.max(0, Math.min(0.18, now - (this.last ?? now))), this.last = now;
    for (let v of this.people.values())
      v.char && (v.char.root.visible = !1), v.cup && (v.cup.visible = !1);
    if (this.manual(s?.fit), !s || !campInnOpen44(g)) {
      this.land && (this.land.visible = !1);
      return;
    }
    this.near(campInnDoor44, 34) ? this.setup(s) : this.land && (this.land.visible = !1);
    let t = s.trip;
    if (s.host && this.person(0, s.h, s.h, s.h.rot || 0, s.h.phase, s.h.load > 0), !t || t.phase === "stay") return;
    let riding = t.phase === "rideNorth" || t.phase === "rideHome", dining = t.phase === "supper", coach = this.stage.northLine38?.innCoach44, pose = coach?.pose;
    for (let [i, p] of t.people.entries())
      if (riding) {
        if (!pose || !coach.root.parent?.visible) continue;
        let dx2 = i === 0 ? -0.237 : i === 1 ? 0.237 : 8e-3, dz = i === 2 ? 0.65 : -0.65, a = pose.yaw, co2 = Math.cos(a), si2 = Math.sin(a);
        this.person(i + 1, p, { x: pose.x + dx2 * co2 + dz * si2, z: pose.z - dx2 * si2 + dz * co2 }, a + (i === 2 ? Math.PI : 0), "coach", !1, 1);
      } else dining ? this.person(i + 1, p, campInnSeats44[i], campInnSeats44[i].rot, "supper", !1, 0.486) : this.person(i + 1, p, p, p.rot || 0, t.phase === "toRoom" ? "room" : "travel");
  }
}, CampBreadQuarterView42 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.people = [], this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), stage.breadQuarterView42 = this;
    let k = this.rig = {};
    for (let key of ["joint", "tip", "a", "b", "base", "el", "end", "axis", "flank", "mid", "contact", "target"]) k[key] = new T();
    for (let key of ["delta", "pose", "parent"]) k[key] = new pe();
  }
  init() {
    this.land = campBreadMeadow42(), this.land.add(campBreadSurvey42()), this.stage.scene.add(this.land), this.farms = new rt(), this.land.add(this.farms);
    let h = this.hearth = campBreadHearth42();
    h.root.position.set(-28, 8e-3, -64.5), this.farms.add(h.root, campBreadFieldFrame42(), campBreadShopShelf42(), campBreadShade42()), this.stageCrates = [], this.ovenCrates = [], this.sacks = [], this.homes = [], this.household = [];
    let crate = campBreadLoad42("bread", 6), sack = campBreadLoad42("grain");
    for (let i = 0; i < 3; i++) {
      let stack = i ? crate.clone() : crate;
      stack.name = "Oven · ready bread", stack.geometry = i ? crate.geometry.clone() : crate.geometry, stack.position.set(-26.84 + i * 0.415, 0.452, -64.05), this.farms.add(stack), this.ovenCrates.push(stack);
      let platform = campBreadLoad42("bread", 6);
      platform.name = "Pine siding · bread dispatch", platform.position.set(3.92 + i % 2 * 0.42, 0.067 + Math.floor(i / 2) * 0.32, -57.27 - i % 2 * 0.21), this.stage.scene.add(platform), this.stageCrates.push(platform);
    }
    for (let i = 0; i < 6; i++) {
      let m = i ? sack.clone() : sack;
      m.position.set(-29.38 - i % 3 * 0.315, 0.065, -64.03 + Math.floor(i / 3) * 0.36), m.rotation.y = i * 1.44, this.sacks.push(m), this.farms.add(m);
    }
    for (let i = 0; i < 3; i++) {
      let m = campBreadCottage42(i);
      this.homes.push(m), this.land.add(m);
      let lived = campBreadHousehold42(i);
      this.household.push(lived), this.land.add(lived);
    }
    this.beds = campSlobodaPlots42.map((p, i) => {
      let seed = campBreadSeed42(i, !1), rye = campBreadSeed42(i, !0);
      for (let m of [seed, rye])
        m.position.set(p.x, 0.105, p.z), this.farms.add(m);
      return { seed, rye };
    }), this.smoke = [];
    for (let i = 0; i < 3; i++) {
      let m = campBreadSmoke42();
      this.smoke.push(m), h.root.add(m);
    }
    let lane = new CampTimberBatch();
    campBreadLane42(lane, [[-23.4, -62.58], [-23.65, -63.24], [-24.02, -64.61]], 0.4);
    let branch = lane.mesh("Meadow lane · market spur");
    branch.castShadow = !1, this.farms.add(branch);
  }
  async resident(slot, index) {
    slot.loading = !0;
    let look = index === 1 ? o1.cashier.forester : a1.forester, color = [{ Vest: "#8b9866", Shirt: "#d9c297", Pants: "#68715d", Hat: "#c1a36c" }, { Shirt: "#e1c8a0", ClothCap: "#b7bb99", Pants: "#746355", Vest: "#b18a73" }, { Vest: "#71897e", Shirt: "#c0ac83", Hat: "#758a7d", Pants: "#625e54" }][index];
    try {
      let model = await Xe(look.key), p = new _n(model, { ...look.palette, ...color }, index === 0 ? 1.19 : index === 1 ? 1.21 : 1.23, !1, { hide: look.hide });
      slot.body = p, p.root.name = "Bread quarter · resident " + campSlobodaRoles42[index], p.root.visible = !1, p.root.add(ui(0.34, 0.25)), this.stage.scene.add(p.root), slot.sack = campBreadLoad42("grain"), slot.crate = campBreadLoad42("bread", 6), slot.tool = index === 0 ? campBreadReapingTool42() : index === 1 ? campBreadPeel42() : null;
      for (let m of [slot.sack, slot.crate, slot.tool]) m && (m.visible = !1, this.stage.scene.add(m));
      if (index === 1) {
        let apron = new CampTimberBatch();
        apron.quad([-0.127, 0.738, 0.123], [0.119, 0.737, 0.125], [0.148, 0.386, 0.161], [-0.144, 0.392, 0.163], "#d2baa0"), apron.box(-0.027, 0.524, 0.162, 0.12, 0.072, 0.015, "#b89d7d"), p.root.add(apron.mesh("Baker · linen apron"));
      }
    } catch {
      slot.retry = performance.now() + 4e3;
    } finally {
      slot.loading = !1;
    }
  }
  loadPose(sack, crate, pos, yaw, grain, bread) {
    sack.visible = grain > 0, campBreadShowLoad42(crate, bread);
    let q = grain ? sack : bread ? crate : null;
    q && (q.position.set(pos.x + 0.245 * Math.sin(yaw), grain ? 0.626 : 0.672, pos.z + 0.245 * Math.cos(yaw)), q.rotation.y = yaw);
  }
  working(actor, pos, tool, kind, progress, manual) {
    let t = this.rig, q = progress, quiet = this.quiet.matches, yaw = Math.PI;
    manual ? actor.body.rotation.y = yaw : actor.root.rotation.y = yaw, actor.root.updateWorldMatrix(!0, !0);
    let x, z, y, r;
    if (kind === "reap") {
      let swing = quiet ? 0.5 : 0.5 - 0.5 * Math.cos(2 * Math.PI * q * 2);
      x = pos.x - 0.135 + (swing - 0.5) * 0.34, z = pos.z - 0.265 - 0.115 * (1 - swing), y = 0.45 + 0.12 * swing, r = 2.18 + swing * 1.57, actor.body.rotation.x = 0.15 + (quiet ? 0 : 0.062 * Math.sin(q * 6.28));
    } else {
      let reach = quiet ? 0.5 : 0.5 - 0.5 * Math.cos(q * 2 * Math.PI * 2);
      x = pos.x - 0.13, z = pos.z - 0.23 - 0.148 * reach, y = 0.747 + 0.04 * reach, r = Math.PI, actor.body.rotation.x = 0.058 + (quiet ? 0 : 0.037 * reach);
    }
    actor.root.updateWorldMatrix(!0, !0), t.target.set(x, y, z), campJoineryArm41(actor, "R", t.target, t);
    let anchor = actor.joinerArms41?.R[2];
    anchor && (anchor.getWorldPosition(t.target), tool.position.copy(t.target), tool.rotation.set(kind === "reap" ? -0.15 : 0.025, r, kind === "reap" ? 0.17 : 0, "YXZ"), kind === "fire" ? tool.translateZ(0.42) : tool.translateZ(0.13), t.target.set(pos.x + 0.145, kind === "reap" ? 0.474 : 0.764, pos.z - (kind === "reap" ? 0.265 : 0.264)), campJoineryArm41(actor, "L", t.target, t));
  }
  peopleView(s, h, dt) {
    for (let i = 0; i < 3; i++) {
      let w = s.people[i], slot = this.people[i];
      if (!(w && campForestNear40(w, h, 28))) {
        if (slot?.body) for (let m of [slot.body.root, slot.tool, slot.sack, slot.crate]) m && (m.visible = !1);
        continue;
      }
      if (slot || (slot = {}, this.people[i] = slot), !slot.body) {
        !slot.loading && !(slot.retry > performance.now()) && this.resident(slot, i);
        continue;
      }
      let p = slot.body;
      p.root.visible = !0, p.root.position.set(w.x, 0.04, w.z), p.root.rotation.y = w.rot || 0, p.body.rotation.x = 0;
      let work = w.phase === "reap" || w.phase === "fire" && s.oven && !s.oven.hand;
      if (work) {
        let f = w.phase === "reap" ? Math.min(1, Math.max(0, 1.8 - w.left) * 4) : Math.min(1, Math.max(0, s.oven.total - s.oven.left) * 4), goal = w.phase === "reap" ? campSlobodaField42(w.target) : campSlobodaOven42, side = w.phase === "reap" ? 0.3 : -0.28;
        p.root.position.x += (goal.x + side - w.x) * f, p.root.position.z += (goal.z - (w.phase === "reap" ? 0.06 : 0.45) - w.z) * f;
      }
      p.play(w.walking ? w.load && p.has("Walk_Carry") ? "Walk_Carry" : "Walk" : "Idle", 0.14), p.mixer.update(dt), this.loadPose(slot.sack, slot.crate, w, w.rot || 0, w.kind === "grain" ? w.load : 0, w.kind === "bread" ? w.load : 0), slot.tool && (slot.tool.visible = !!work, work && this.working(p, p.root.position, slot.tool, w.phase, w.phase === "reap" ? 1 - w.left / 1.8 : 1 - s.oven.left / s.oven.total, !1));
    }
  }
  contractView(s, h, dt) {
    let c = s.contract;
    if (!c) return;
    !this.materials && c.site.length && (this.materials = [0, 1, 2, 3].map((_, i) => {
      let m = campJoineryBoards41();
      return m.name = "Street commission · reserved timber", m.position.set(-20.83, 0.09 + Math.floor(i / 2) * 0.23, -64.53 + i % 2 * 0.38), this.farms.add(m), m;
    })), this.materials?.forEach((m, i) => campJoineryBoardsLoad41(m, c.site.slice(i * 3, i * 3 + 3)));
    let w = c.carrier, working = w?.phase === "fix";
    if (!(w && campForestNear40(w, h, 29) && (w.walking || w.load?.length || working || ["pickup", "build"].includes(w.phase)))) {
      this.builder && (this.builder.body && (this.builder.body.root.visible = !1), this.builder.load && (this.builder.load.visible = !1));
      return;
    }
    let a = this.builder ??= {};
    if (!a.body) {
      if (!a.loading && !(a.retry > performance.now())) {
        a.loading = !0;
        let look = a1.forester;
        Xe(look.key).then((m) => {
          a.body = new _n(m, { ...look.palette, Vest: "#846e52", Pants: "#5c6759", Hat: "#957c5a" }, 1.21, !1, { hide: look.hide }), a.body.root.name = "Street commission · carpenter", a.body.root.visible = !1, a.body.root.add(ui(0.34, 0.25)), a.load = campJoineryBoards41(), a.load.visible = !1, this.stage.scene.add(a.body.root, a.load);
        }).catch(() => {
          a.retry = performance.now() + 4e3;
        }).finally(() => {
          a.loading = !1;
        });
      }
      return;
    }
    let p = a.body;
    p.root.visible = !0, p.root.position.set(w.x, 0.041, w.z), p.root.rotation.y = w.rot, p.play(working && p.has("Interact") ? "Interact" : w.walking ? w.load.length && p.has("Walk_Carry") ? "Walk_Carry" : "Walk" : "Idle", 0.16), p.mixer.update(dt), campJoineryBoardsLoad41(a.load, w.load), a.load.visible && (a.load.position.set(w.x + 0.25 * Math.sin(w.rot), 0.724, w.z + 0.25 * Math.cos(w.rot)), a.load.rotation.y = w.rot);
  }
  update() {
    let g = this.g, s = g.sloboda42;
    if (!s || !campSlobodaReady42(g)) return;
    let h = g.world.hero, local = campForestNear40(h, campSlobodaOven42, 34), yard = campForestNear40(h, campSlobodaStation42, 26);
    if (!this.land) {
      if (!local && !yard) return;
      this.init();
    }
    let dt = Math.max(0, Math.min(0.15, g.time - (this.last ?? g.time)));
    this.last = g.time, this.land.visible = local, this.farms.visible = !!s.houses, this.previousHomes === void 0 && (this.previousHomes = s.houses), s.houses > this.previousHomes && (!this.quiet.matches && !this.wasFitting && (this.raised = { i: s.houses - 1, from: g.time }), this.previousHomes = s.houses);
    let fitting = s.contract?.carrier?.phase === "fix" && s.houses < 3;
    if (this.homes.forEach((m, i) => {
      let build = fitting && i === s.houses, raised = this.raised?.i === i;
      m.visible = i < s.houses || build;
      let amount = build ? Math.max(0.06, 1 - s.contract.carrier.left / 5) : raised ? Math.min(1, 0.08 + (g.time - this.raised.from) / 0.9) : 1;
      if (m.visible) {
        let vertices = m.geometry.attributes.position.count;
        campDrawRange67(m.geometry, Math.min(vertices, 3 * Math.floor(vertices * amount / 3)));
      }
      raised && amount >= 1 && (this.raised = null);
    }), this.wasFitting = fitting, this.contractView(s, h, dt), this.household.forEach((m, i) => m.visible = i < s.people.length), this.stageCrates.forEach((m, i) => campBreadShowLoad42(m, yard ? Math.max(0, s.dock - i * 6) : 0)), local && s.houses) {
      this.sacks.forEach((m, i) => m.visible = s.grain > i * 3), this.ovenCrates.forEach((m, i) => campBreadShowLoad42(m, Math.max(0, s.bread - i * 6))), this.beds.forEach(({ seed, rye }, i) => {
        let f = s.beds[i].growth;
        seed.visible = f < 0.76, rye.visible = !seed.visible, (seed.visible ? seed : rye).scale.set(0.63 + 0.37 * f, seed.visible ? 0.09 + 1.07 * f : 0.83 + 0.17 * f, 0.63 + 0.37 * f);
      });
      let oven = s.oven, active = !!oven && (!oven.hand || campSlobodaNear42(g, campSlobodaOven42));
      this.hearth.charge.visible = !!oven, this.hearth.fire.visible = active, active && (this.hearth.fire.scale.y = this.quiet.matches ? 0.73 : 0.82 + 0.18 * Math.sin(g.time * 9.3) + 0.13 * Math.sin(g.time * 5.2)), this.hearth.millstone.rotation.y = oven ? 1 - Math.min(1, oven.left / oven.total) : 0, this.smoke.forEach((m, i) => {
        if (m.visible = active && !this.quiet.matches, !m.visible) return;
        let t = (g.time * 0.45 + i / 3) % 1;
        m.position.set(0.41 + 0.31 * t, 2.019 + 0.73 * t, -0.28 - 0.11 * t), m.scale.setScalar(0.48 + 0.92 * t), m.material.opacity = 0.42 * Math.sin(Math.PI * t);
      });
    }
    this.peopleView(s, h, dt), (s.handGrain || s.handBread) && !this.hand && (this.hand = { sack: campBreadLoad42("grain"), crate: campBreadLoad42("bread", 6) }, this.stage.scene.add(this.hand.sack, this.hand.crate)), this.hand && this.loadPose(this.hand.sack, this.hand.crate, h, h.rot || 0, g.passenger39?.aboard ? 0 : s.handGrain, g.passenger39?.aboard ? 0 : s.handBread);
  }
  restoreHero() {
    this.axeWas !== void 0 && (this.stage.handAxe?.group && (this.stage.handAxe.group.visible = this.axeWas), this.axeWas = void 0), this.poseWas && this.stage.hero?.char && (this.stage.hero.char.body.rotation.x = 0, this.poseWas = !1), this.heroTool && (this.heroTool.visible = !1), this.heroPeel && (this.heroPeel.visible = !1);
  }
  heroPose() {
    let g = this.g, s = g.sloboda42, h = g.world.hero, p = this.stage.hero?.char;
    if (!s?.houses || !p || g.passenger39?.aboard) return;
    let reap = s.reap && campSlobodaNear42(g, campSlobodaField42(s.reap.target), 1.46), bake = s.oven?.hand && campSlobodaNear42(g, campSlobodaOven42);
    if (!reap && !bake && !s.handGrain && !s.handBread || (this.stage.handAxe?.group && (this.axeWas = this.stage.handAxe.group.visible, this.stage.handAxe.group.visible = !1), !reap && !bake)) return;
    this.heroTool || (this.heroTool = campBreadReapingTool42(), this.heroPeel = campBreadPeel42(), this.stage.scene.add(this.heroTool, this.heroPeel)), this.heroTool.visible = !!reap, this.heroPeel.visible = !!bake, this.poseWas = !0;
    let target = reap ? campSlobodaField42(s.reap.target) : campSlobodaOven42, pct = reap ? 1 - s.reap.left / 1.6 : 1 - s.oven.left / s.oven.total, work = reap ? "reap" : "fire", step = Math.min(1, 0.05 + pct * (reap ? 6 : 17)), actor = this.stage.hero.root.position, x = reap ? target.x : target.x + 0.07, z = reap ? target.z : target.z - 0.47;
    actor.x = h.x + (x - h.x) * step, actor.z = h.z + (z - h.z) * step, this.working(p, actor, reap ? this.heroTool : this.heroPeel, work, pct, !0);
  }
}, CampCivicView41 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.benches = [], this.ports = /* @__PURE__ */ new Map(), this.npcs = /* @__PURE__ */ new Map(), this.quiet = matchMedia("(prefers-reduced-motion: reduce)");
  }
  person(key, p, job, show) {
    let g = this.g;
    if (!p || !show || Math.hypot(g.world.hero.x - p.x, g.world.hero.z - p.z) > 30) {
      this.npcs.get(key)?.rig && (this.npcs.get(key).rig.root.visible = !1);
      return;
    }
    let entry = this.npcs.get(key);
    if (entry || (entry = {}, this.npcs.set(key, entry)), !entry.rig) {
      if (!entry.waiting && !(entry.retry > performance.now())) {
        entry.waiting = !0;
        let look = key === "maker" ? o1.cashier.forester : a1.forester;
        Xe(look.key).then((asset) => {
          entry.rig = new _n(asset, { ...look.palette, Vest: "#68857a", Shirt: key === "maker" ? "#b2926d" : "#ba945d", Hat: "#816445", ClothCap: "#6b8270" }, look.height * 0.99, !1, { hide: look.hide }), entry.rig.root.name = "Joinery freight · " + key, this.stage.scene.add(entry.rig.root), entry.package = campJoineryKitModel41(), entry.package.scale.setScalar(0.78), entry.package.position.set(0, 0.63, 0.31), entry.rig.root.add(entry.package);
        }).catch(() => entry.retry = performance.now() + 3500).finally(() => entry.waiting = !1);
      }
      return;
    }
    let c = entry.rig;
    c.root.visible = !0, c.root.position.set(p.x, 0.052, p.z), c.root.rotation.y = p.rot;
    let ticket = g.benchOrders41.ticket;
    entry.package && p.load ? campKitShade50(entry.package, key === "porter" ? ticket?.wood50?.at(-1) : campBenchManifest50(ticket, "fitter")) : entry.package && campKitShade50(entry.package, null);
    let fixing = p.phase === "fit" && job?.time > 0, carrying = p.load || key === "porter" && g.store44?.shopFreight47 === "toDock";
    c.play(p.walking ? carrying && c.has("Walk_Carry") ? "Walk_Carry" : "Walk" : fixing && c.has("Interact") ? "Interact" : "Idle", 0.16), c.mixer.update(this.dt), entry.package.visible = !!carrying && !fixing, fixing && !this.quiet.matches ? c.body.rotation.x = 0.14 + 0.035 * Math.sin(g.time * 4.6) : c.body.rotation.x = 0;
  }
  stock(name, spot, count, stage) {
    let meshes = this.ports.get(name), hero = this.g.world.hero, near = Math.hypot(hero.x - spot.x, hero.z - spot.z) < 32;
    if (!meshes) {
      if (!near || !count) return;
      meshes = [], this.ports.set(name, meshes);
    }
    for (; near && meshes.length < count; ) {
      let i = meshes.length, m = campJoineryKitModel41();
      m.position.set(spot.x, 0.062 + i * 0.291, spot.z), m.rotation.y = 0.14, m.name = name + " · " + (i + 1), this.stage.scene.add(m), meshes.push(m);
    }
    meshes.forEach((m, i) => {
      if (m.visible = near && i < count, m.visible) {
        let t = this.g.benchOrders41.ticket;
        campKitShade50(m, t && i < t[stage] ? campBenchManifest50(t, stage, i) : null);
      }
    });
  }
  trolley(s, hero) {
    let loading = s.orders >= 3 && s.ticket && campBenchOffer41(s).qty === 4, depart = s.exit?.cart ? s.exit : null, spot = depart || campBenchPlace41(s, 0);
    if (!((depart || loading) && Math.hypot(hero.x - spot.x, hero.z - spot.z) < 30)) {
      this.cart && (this.cart.root.visible = !1), this.cartOdometer41 = null;
      return;
    }
    if (!this.cart) {
      let cart2 = this.cart = campForestCart40();
      cart2.rows.forEach((m) => m.visible = !1), cart2.parcels = [];
      for (let i = 0; i < 4; i++) {
        let k = campJoineryKitModel41();
        k.scale.setScalar(0.89), k.rotation.y = Math.PI / 2, k.position.set((i % 2 - 0.5) * 0.4, 0.452 + Math.floor(i / 2) * 0.27, 0), cart2.parcels.push(k), cart2.root.add(k);
      }
      cart2.root.name = "Innkeeper’s furniture cart", this.stage.scene.add(cart2.root);
    }
    let cart = this.cart, rot = depart ? depart.rot : 0, fore = depart ? 1 : 0;
    for (let i = 0; i < cart.parcels.length; i++) campKitShade50(cart.parcels[i], (depart?.wood50 || s.ticket?.wood50)?.[i]);
    cart.root.visible = !0, cart.root.rotation.y = rot;
    let x = spot.x - Math.sin(rot) * fore, z = spot.z - Math.cos(rot) * fore, odo = this.cartOdometer41, distance = depart && odo?.trip === depart && depart.walking ? Math.hypot(depart.x - odo.x, depart.z - odo.z) : 0;
    distance > 1e-5 && distance < 1.6 && cart.wheels.forEach((m) => m.rotation.x = (m.rotation.x - distance / 0.29) % (Math.PI * 2)), depart ? odo?.trip === depart ? (odo.x = depart.x, odo.z = depart.z) : this.cartOdometer41 = { trip: depart, x: depart.x, z: depart.z } : this.cartOdometer41 = null, cart.root.position.set(x, 0.047 + (!this.quiet.matches && distance > 0 && distance < 1.6 ? 6e-3 * Math.sin(cart.wheels[0].rotation.x * 2) : 0), z);
    let unloading = depart?.phase === "unload", parcel = depart ? campBenchParcelState65(depart) : null, loadCount = parcel ? parcel.remaining : s.ticket?.placed || 0;
    cart.parcels.forEach((m, i) => {
      m.visible = i < loadCount;
      let p = unloading && i === loadCount - 1 && !this.quiet.matches ? parcel.progress : 0, e = p * p * (3 - 2 * p), side = i % 2 ? 1 : -1;
      m.position.set((i % 2 - 0.5) * 0.4 + side * 0.52 * e, 0.452 + Math.floor(i / 2) * 0.27 + 0.18 * Math.sin(p * Math.PI) - 0.16 * e, 0.38 * e);
    });
  }
  tick() {
    let g = this.g, s = g.benchOrders41;
    if (!s || !g.joinery41?.built) return;
    this.dt = Math.min(0.17, Math.max(0, g.time - (this.last ?? g.time))), this.last = g.time;
    let hero = g.world.hero, t = s.ticket, offer = campBenchOffer41(s);
    for (let group = 0, i = 0; group < 3; group++) for (let [slot, site] of campBenchSites41[group].entries()) {
      let mesh = this.benches[i], near = Math.hypot(hero.x - site.x, hero.z - site.z) < 33, placed = campBenchSettled41(g, group, slot), fitting = s.orders === group && t?.placed === slot && t.worker.phase === "fit";
      if (!mesh && (placed || fitting) && near && (mesh = campCivicBench41(campCivicFinish50(s, group, slot, i)), mesh.position.set(site.x, 0.052, site.z), mesh.rotation.y = site.yaw, this.stage.scene.add(mesh), this.benches[i] = mesh), mesh && (mesh.visible = near && (placed || fitting), mesh.visible)) {
        let vertices = mesh.geometry.attributes.position.count, progress = placed ? 1 : Math.max(0.08, 1 - t.time / 3.8), drawCount = Math.min(vertices, 3 * Math.floor(vertices * progress / 3));
        mesh.geometry.drawRange.count !== drawCount && mesh.geometry.setDrawRange(0, drawCount);
      }
      i++;
    }
    campBenchSettled41(g, 2, 0) && !this.garden && Math.hypot(hero.x + 2, hero.z + 70) < 29 && (this.garden = campCivicGarden41(), this.stage.scene.add(this.garden)), this.garden && (this.garden.visible = Math.hypot(hero.x + 2, hero.z + 70) < 35), this.stock("Joinery · Springwood dispatch", { x: -19.91, z: -87.81 }, (t?.dock || 0) + (g.store44?.shopFreight47 === "dock" ? 1 : 0), "dock");
    for (let [stop, dock] of Object.entries(campBenchDocks41)) this.stock("Joinery · " + stop, { x: dock.x + 0.74, z: dock.z - 0.37 }, (offer.stop === stop && t?.landed || 0) + (stop === "camp" && ["camp", "fetch"].includes(g.store44?.shopFreight47) ? 1 : 0), offer.stop === stop ? "landed" : "");
    this.person("porter", s.picker, null, !!(t || s.picker.walking || s.picker.load || g.store44?.shopFreight47 === "toDock")), this.person("maker", s.exit || t?.worker, t, !!s.exit || !!t && (t.landed || t.worker.phase !== "wait")), this.trolley(s, hero);
  }
}, campSlobodaArea42 = { id: "sloboda42", x0: -45, x1: -14, z0: -75, z1: -51 }, campSlobodaOffice42 = { x: -19.65, z: -63.2 }, campSlobodaOven42 = { x: -28, z: -62.8 }, campSlobodaStation42 = { x: 3.25, z: -57.75 }, campSlobodaPlots42 = [-61.4, -65.4].flatMap((z) => [-35, -38, -41].map((x) => ({ x, z }))), campSlobodaHouses42 = [{ x: -22.8, z: -57.4 }, { x: -27.1, z: -56.1 }, { x: -31.6, z: -56.8 }], campSlobodaCosts42 = [{ coins: 28, boards: 3 }, { coins: 52, boards: 6 }, { coins: 88, boards: 10 }], campSlobodaFees42 = [20, 36, 56], campSlobodaRoles42 = ["farmer", "baker", "porter"];
var campSlobodaSeed42 = [1, 0.57, 0.2, 0.36, 1, 0.72], campSlobodaCarry42 = 6;
function campSlobodaDoor42(i) {
  let o = campSlobodaHouses42[i];
  return { x: o.x, z: o.z + 1.55 };
}
function campSlobodaField42(i) {
  let o = campSlobodaPlots42[i];
  return { x: o.x, z: o.z + 0.84 };
}
function campSlobodaWorker42(raw, i) {
  let v = raw || {}, role = campSlobodaRoles42[i], kind = v.kind === "bread" ? "bread" : v.kind === "grain" ? "grain" : "", load = kind ? campMarketQty40(v.load, kind === "bread" ? campSlobodaCarry42 : 3) : 0, phase = load ? kind === "bread" ? "station" : "oven" : ["field", "reap", "fire", "collect", "return", "oven"].includes(v.phase) ? v.phase : "rest";
  return { ...campMarketPerson40(v, campSlobodaDoor42(i)), role, mealCredit: v.mealCredit === !0, kind: load ? kind : "", load, phase, target: campMarketQty40(v.target, 5), left: campForestLimit40(v.left, 2), shifts: campMarketQty40(v.shifts, 3) };
}
function campStreetRestore42(raw) {
  let r = raw || {}, p = r.carrier || {}, wood = (v, qty = 18) => Array.isArray(v) ? v.filter((id2) => campWoodKinds38.includes(id2)).slice(0, qty) : [], load = wood(p.load, 3), phase = load.length ? p.phase === "backDock" ? "backDock" : "site" : ["pickup", "fix", "returnSite"].includes(p.phase) ? p.phase : "home";
  return {
    active: r.active === !0,
    fund: campMarketQty40(r.fund, 252),
    site: wood(r.site),
    dock: wood(r.dock),
    returnDock: wood(r.returnDock),
    out: wood(r.out),
    back: wood(r.back),
    carrier: { ...campMarketPerson40(p, campSlobodaOffice42), load, phase, left: campForestLimit40(p.left, 5), walking: !1 }
  };
}
function campStreetNeed42(s) {
  return s.houses === s.people.length && campSlobodaCosts42[s.houses]?.boards || 0;
}
function campStreetReserve42(g) {
  let s = g.sloboda42, c = s?.contract;
  if (!c?.active) return 0;
  let atOffice = campWharfForStreet43(g) + c.site.length + c.out.length + c.dock.length + (c.carrier.phase === "site" ? c.carrier.load.length : 0);
  return Math.max(0, Math.min(3, campStreetNeed42(s) - atOffice));
}
function campStreetBudget42(s) {
  return campSlobodaCosts42.slice(s.houses).reduce((n, c) => n + c.coins, 0) + campSlobodaFees42.slice(s.people.length).reduce((n, c) => n + c, 0);
}
function campStreetRefund42(g) {
  let c = g.sloboda42.contract;
  c.fund && (g.table += c.fund, c.fund = 0, g.estateCommitted = !0);
}
function campStreetToggle42(g) {
  let s = g.sloboda42, c = s?.contract;
  return !c || !s.people.length || !c.active && s.people.length >= 3 ? !1 : (c.active = !c.active, c.active || campStreetRefund42(g), g.estateCommitted = !0, !0);
}
function campStreetShare42(g, net) {
  let s = g.sloboda42, c = s?.contract;
  if (!c?.active) return 0;
  let part = Math.max(0, Math.min(Math.floor(net * 0.25), campStreetBudget42(s) - c.fund));
  return c.fund += part, part;
}
function campStreetClean42(g) {
  let s = g.sloboda42;
  s.people.length === 3 && (s.contract.active = !1), s.contract.carrier.phase === "fix" && (s.contract.carrier.phase = "home"), campStreetRefund42(g);
}
function campStreetTick42(g, dt) {
  let s = g.sloboda42, c = s?.contract;
  if (!c || !s.houses || !campSlobodaReady42(g)) return;
  let w = c.carrier, active = c.active && s.people.length < 3, walk = (p) => campYardWalk38(g, w, p, dt, w.load.length ? 1.95 : 2.26, 0.45);
  if (w.walking = !1, w.load.length) {
    active || (w.phase = "backDock");
    let back = w.phase === "backDock";
    walk(back ? campSlobodaStation42 : campSlobodaOffice42) && ((back ? c.returnDock : c.site).push(...w.load.splice(0)), w.phase = "home", g.estateCommitted = !0);
    return;
  }
  if (!active) {
    c.dock.length && c.returnDock.push(...c.dock.splice(0)), c.site.length ? (w.phase = "returnSite", walk(campSlobodaOffice42) && (w.load = c.site.splice(0, 3), w.phase = "backDock", g.estateCommitted = !0)) : (w.phase = "home", Math.hypot(w.x - campSlobodaOffice42.x, w.z - campSlobodaOffice42.z) > 0.62 && walk(campSlobodaOffice42));
    return;
  }
  if (c.dock.length) {
    w.phase = "pickup", walk(campSlobodaStation42) && (w.load = c.dock.splice(0, 3), w.phase = "site", g.estateCommitted = !0);
    return;
  }
  if (s.houses > s.people.length) {
    let i = s.people.length, fee = campSlobodaFees42[i];
    if (c.fund >= fee && s.rations > 0 && walk(campSlobodaOffice42)) {
      c.fund -= fee, s.rations--;
      let next = campSlobodaWorker42(null, i);
      next.mealCredit = !0, s.people.push(next), s.people.length === 3 && campStreetClean42(g), g.estateCommitted = !0;
    } else w.phase = "home";
    return;
  }
  let cost = campSlobodaCosts42[s.houses];
  if (!cost || c.fund < cost.coins || c.site.length < cost.boards) {
    w.phase = "home", walk(campSlobodaOffice42);
    return;
  }
  let site = campSlobodaDoor42(s.houses);
  if (w.phase !== "fix") {
    w.phase = "build", walk(site) && (w.phase = "fix", w.left = 5, w.rot = Math.PI, g.estateCommitted = !0);
    return;
  }
  w.left = Math.max(0, w.left - dt), !w.left && (c.fund -= cost.coins, c.site.splice(0, cost.boards), s.houses++, campSlobodaGround42(g), w.phase = "home", g.estateCommitted = !0);
}
function campStreetRail42(g, stop) {
  let s = g.sloboda42, c = s?.contract;
  if (!c || !s.houses) return;
  if (stop === "woods") {
    c.out.length && ((c.active ? c.dock : c.returnDock).push(...c.out.splice(0)), g.estateCommitted = !0);
    return;
  }
  if (stop === "return") {
    c.returnDock.length && (c.back.push(...c.returnDock.splice(0)), g.estateCommitted = !0);
    return;
  }
  if (stop !== "camp") return;
  if (c.back.length)
    for (let i = 0; i < c.back.length; )
      campDepotReceive38(g, c.back[i], 1) ? c.back.splice(i, 1) : i++;
  if (!c.active) return;
  let local = campWharfForStreet43(g) + c.site.length + c.out.length + c.dock.length + (c.carrier.phase === "backDock" ? 0 : c.carrier.load.length), inUse = c.site.length + c.dock.length + c.out.length + c.carrier.load.length + c.returnDock.length + c.back.length, take = Math.min(3, 10 - inUse, campStreetNeed42(s) - local, campWoodKinds38.reduce((n, id2) => n + campDepotFree38(g, id2), 0) - 2);
  if (!(take <= 0))
    for (let id2 of campWoodKinds38) {
      let n = campDepotTake38(g, id2, take);
      for (let i = 0; i < n; i++) c.out.push(id2);
      if (take -= n, !take) break;
    }
}
function campSlobodaRestore42(raw) {
  let v = raw || {}, count = (k, n) => campMarketQty40(v[k], n), houses = count("houses", 3), people = (Array.isArray(v.people) ? v.people : []).slice(0, houses).map(campSlobodaWorker42), beds = campSlobodaSeed42.map((_, i) => ({ growth: campForestLimit40(v.beds?.[i]?.growth, 1) })), o = v.oven, total = o?.hand ? 6 : 8;
  return {
    houses,
    people,
    beds,
    contract: campStreetRestore42(v.contract),
    auto: v.auto !== !1,
    grain: count("grain", 18),
    bread: count("bread", 18),
    dock: count("dock", 18),
    wagon: count("wagon", 12),
    handGrain: count("handGrain", 3),
    handBread: count("handBread", 6),
    rations: count("rations", 8),
    mealOrder: count("mealOrder", 3),
    mealWagon: count("mealWagon", 8),
    handHarvest: count("handHarvest", 1e9),
    handBaked: count("handBaked", 1e9),
    made: count("made", 1e9),
    delivered: count("delivered", 1e9),
    wages: count("wages", 1e9),
    fed: count("fed", 1e9),
    oven: houses && o ? { hand: !!o.hand, total, left: campForestLimit40(o.left, total) } : null,
    reap: v.reap && houses ? { target: campMarketQty40(v.reap.target, 5), left: campForestLimit40(v.reap.left, 1.6) } : null
  };
}
function campSlobodaReady42(g) {
  return !!g.forestLine38?.rail && g.township38?.level >= 2 && g.isBuilt("gate_oak");
}
function campSlobodaNear42(g, p, r = 1.5) {
  return !g.passenger39?.aboard && !g.uf && campForestNear40(g.world.hero, p, r);
}
function campSlobodaBoards42(g) {
  return campYardPlankCount38(g) + (g.sloboda42?.contract?.site.length || 0);
}
function campSlobodaGround42(g) {
  let s = g.sloboda42;
  if (!(!s || !campSlobodaReady42(g))) {
    g.slobodaArea42 || (g.world.areas.push(campSlobodaArea42), g.world.addObstacle({ x: -18.63, z: -65.62, r: 0.5, sloboda42: !0 }), g.slobodaArea42 = !0, g.workers.estateNavKey = null);
    for (let i = g.slobodaHouses42 || 0; i < s.houses; i++) {
      if (!i)
        for (let [x, z, r] of [[-28, -64.5, 1.22], [-29.55, -64.55, 0.42], [-26.43, -64.1, 0.37], [-31.4, -66.72, 0.14], [-21.7, -69.08, 0.14], [-24.7, -53.4, 0.14], [-35.4, -55.7, 0.14], [-40.77, -70.76, 0.14], [-20.37, -53.83, 0.14]]) g.world.addObstacle({ x, z, r, sloboda42: !0 });
      let p = campSlobodaHouses42[i];
      g.world.addObstacle({ x: p.x, z: p.z, r: 1.03, sloboda42: !0 }), g.slobodaHouses42 = i + 1, g.workers.estateNavKey = null;
    }
  }
}
function campSlobodaBuild42(g) {
  let s = g.sloboda42, cost = campSlobodaCosts42[s.houses];
  if (!campSlobodaReady42(g) || !cost || s.houses > s.people.length || !campSlobodaNear42(g, campSlobodaOffice42) || g.coins < cost.coins || campSlobodaBoards42(g) < cost.boards) return !1;
  let left = cost.boards - s.contract.site.splice(0, cost.boards).length;
  for (let id2 of campYardPlankIds38(g)) {
    let n = Math.min(left, campYardBagFree38(g, id2));
    for (let i = 0; i < n; i++) g.bag.splice(g.bag.lastIndexOf(id2), 1);
    if (left -= n, left && (left -= campDepotTake38(g, id2, left)), !left) break;
  }
  return g.coins -= cost.coins, s.houses++, s.houses === 1 && (s.beds = campSlobodaSeed42.map((growth) => ({ growth }))), campStreetClean42(g), campSlobodaGround42(g), g.estateCommitted = !0, !0;
}
function campSlobodaHire42(g) {
  let s = g.sloboda42, i = s.people.length;
  return !campSlobodaReady42(g) || !s.handBaked || !campSlobodaNear42(g, campSlobodaOffice42) || i >= s.houses || g.coins < campSlobodaFees42[i] || g.yard38.stock.meals < 1 ? !1 : (g.coins -= campSlobodaFees42[i], campYardTakeMeals38(g, 1), s.mealOrder++, s.people.push(campSlobodaWorker42(null, i)), campStreetClean42(g), g.estateCommitted = !0, !0);
}
function campSlobodaRipest42(s, pos, exclude = -1) {
  let best = -1, distance = 1 / 0;
  for (let i = 0; i < s.beds.length; i++) {
    if (i === exclude || s.beds[i].growth < 1) continue;
    let p = campSlobodaPlots42[i], d = (p.x - pos.x) ** 2 + (p.z + 0.84 - pos.z) ** 2;
    d < distance && (best = i, distance = d);
  }
  return best;
}
function campSlobodaOpenPlot42(s, pos) {
  let farmer = s.people[0], busy = farmer && ["field", "reap"].includes(farmer.phase);
  return campSlobodaRipest42(s, pos, busy ? farmer.target : -1);
}
function campSlobodaFreeBread42(g) {
  let reserved = typeof campFairHeld42 == "function" ? campFairHeld42(g) : 0;
  return Math.max(0, g.sloboda42.bread - reserved);
}
function campSlobodaTarget42(g) {
  let s = g.sloboda42;
  if (!s || !campSlobodaReady42(g)) return null;
  let at = (p, kind) => ({ ...p, kind });
  if (!s.houses) return at(campSlobodaOffice42, "office");
  if (s.handBread) return at(campSlobodaStation42, "station");
  if (s.handGrain || s.oven?.hand) return at(campSlobodaOven42, "oven");
  let bakery = s.auto && s.people.length >= 2, farmer = s.auto && s.people.length >= 1;
  if (!bakery && (campSlobodaFreeBread42(g) > 0 || !s.oven && s.grain >= 3 && s.bread <= 14)) return at(campSlobodaOven42, "oven");
  if (!farmer && s.grain <= 15) {
    let i = campSlobodaOpenPlot42(s, g.world.hero);
    if (i >= 0) return at(campSlobodaField42(i), "field");
  }
  return null;
}
function campSlobodaStart42(g, s, hand) {
  return s.oven || s.grain < 3 || s.bread > 14 ? !1 : (s.grain -= 3, s.oven = { hand, total: hand ? 6 : 8, left: hand ? 6 : 8 }, g.estateCommitted = !0, !0);
}
function campSlobodaManual42(g, s, dt) {
  if (s.handBread) {
    if (campSlobodaNear42(g, campSlobodaStation42)) {
      let n = Math.min(s.handBread, 18 - s.dock);
      n && (s.dock += n, s.handBread -= n, g.estateCommitted = !0);
    }
    return;
  }
  if (campSlobodaNear42(g, campSlobodaOven42)) {
    if (s.handGrain) {
      let n = Math.min(s.handGrain, 18 - s.grain);
      n && (s.grain += n, s.handGrain -= n, g.estateCommitted = !0);
    }
    if (!s.handGrain && !s.oven?.hand && campSlobodaFreeBread42(g) > 0 && (!s.auto || s.people.length < 2)) {
      s.handBread = Math.min(campSlobodaCarry42, campSlobodaFreeBread42(g)), s.bread -= s.handBread, g.estateCommitted = !0;
      return;
    }
    (!s.auto || s.people.length < 2) && campSlobodaStart42(g, s, !0);
    return;
  }
  if (s.handGrain || s.grain > 15) return;
  let i = campSlobodaOpenPlot42(s, g.world.hero);
  if (i < 0 || !campSlobodaNear42(g, campSlobodaField42(i), 1.45)) {
    s.reap = null;
    return;
  }
  s.reap?.target !== i && (s.reap = { target: i, left: 1.6 }), s.reap.left = Math.max(0, s.reap.left - dt), !s.reap.left && (s.beds[i].growth = 0, s.handGrain = 3, s.handHarvest += 3, s.reap = null, g.estateCommitted = !0);
}
function campSlobodaCanPay42(g, s, w) {
  return w.shifts > 0 || (w.mealCredit || s.rations > 0) && g.coins >= 2;
}
function campSlobodaPay42(g, s, w) {
  if (!w.shifts) {
    if (!w.mealCredit && !s.rations || g.coins < 2) return !1;
    w.mealCredit ? w.mealCredit = !1 : s.rations--, s.fed++, g.coins -= 2, s.wages += 2, w.shifts = 4;
  }
  return w.shifts--, g.estateCommitted = !0, !0;
}
function campSlobodaStaff42(g, s, w, i, dt) {
  w.walking = !1;
  let walk = (spot, pace = 2.04, reach = 0.38) => campYardWalk38(g, w, spot, dt, pace, reach), rest = () => {
    w.phase = "return", walk(campSlobodaDoor42(i)) && (w.phase = "rest");
  };
  if (w.load) {
    let grain = w.kind === "grain", dest = grain ? campSlobodaOven42 : campSlobodaStation42, key = grain ? "grain" : "dock";
    if (w.phase = grain ? "oven" : "station", walk(dest, grain ? 1.89 : 2.16)) {
      let n = Math.min(w.load, 18 - s[key]);
      n && (w.load -= n, s[key] += n, g.estateCommitted = !0), w.load || (w.kind = "", w.phase = "return");
    }
    return;
  }
  if (w.role === "baker" && s.oven && !s.oven.hand) {
    w.phase = "fire", w.rot = Math.PI;
    return;
  }
  if (!s.auto || !campSlobodaCanPay42(g, s, w)) {
    rest();
    return;
  }
  if (w.role === "farmer") {
    if (s.grain > 15) {
      rest();
      return;
    }
    if (!["field", "reap"].includes(w.phase) || s.beds[w.target].growth < 1 || s.reap?.target === w.target) {
      let j = campSlobodaRipest42(s, w, s.reap?.target ?? -1);
      if (j < 0) {
        rest();
        return;
      }
      w.target = j, w.phase = "field", w.left = 1.8;
    }
    if (w.phase === "field") {
      walk(campSlobodaField42(w.target)) && (w.phase = "reap", w.rot = Math.PI);
      return;
    }
    if (w.left = Math.max(0, w.left - dt), w.left) return;
    campSlobodaPay42(g, s, w) && (s.beds[w.target].growth = 0, w.kind = "grain", w.load = 3, w.phase = "oven");
    return;
  }
  let canCarry = w.role === "porter" || s.people.length < 3, room = 18 - s.dock;
  if (canCarry && room > 0 && campSlobodaFreeBread42(g) > 0) {
    w.phase = "collect", walk(campSlobodaOven42) && campSlobodaPay42(g, s, w) && (w.load = Math.min(campSlobodaCarry42, room, campSlobodaFreeBread42(g)), w.kind = "bread", s.bread -= w.load, w.phase = "station");
    return;
  }
  if (w.role === "baker" && s.grain >= 3 && !s.oven && s.bread <= 14) {
    w.phase = "oven", walk(campSlobodaOven42) && campSlobodaPay42(g, s, w) && (campSlobodaStart42(g, s, !1), w.phase = "fire", w.rot = Math.PI);
    return;
  }
  rest();
}
function campSlobodaTick42(g, dt, away = !1) {
  let s = g.sloboda42;
  if (!s || !campSlobodaReady42(g) || !(dt > 0) || (campSlobodaGround42(g), !s.houses)) return;
  for (let bed of s.beds) bed.growth < 1 && (bed.growth = Math.min(1, bed.growth + dt / 78));
  away || campSlobodaManual42(g, s, dt);
  let oven = s.oven;
  oven && (!oven.hand || !away && campSlobodaNear42(g, campSlobodaOven42)) && (oven.left = Math.max(0, oven.left - dt), !oven.left && s.bread <= 14 && (s.bread += 4, s.made += 4, oven.hand && s.handBaked++, s.oven = null, g.estateCommitted = !0));
  for (let i = 0; i < s.people.length; i++) campSlobodaStaff42(g, s, s.people[i], i, dt);
  campStreetTick42(g, dt);
}
function campSlobodaRail42(g, stop) {
  let s = g.sloboda42;
  if (!(!s?.houses || !g.forestLine38.rail)) {
    if (stop === "camp") {
      let n = campYardReceive38(g, "meals", s.wagon);
      n && (s.wagon -= n, s.delivered += n, g.estateCommitted = !0);
      let room = 8 - s.rations - s.mealWagon, pre = Math.min(s.mealOrder, Math.max(0, room));
      if (pre && (s.mealWagon += pre, s.mealOrder -= pre, g.estateCommitted = !0), !s.people.length || !s.auto && !s.contract.active) return;
      let add = Math.max(0, Math.min(s.people.length + 1 - s.rations - s.mealWagon, room - pre, g.yard38.stock.meals - 2));
      add && (s.mealWagon += campYardTakeMeals38(g, add), g.estateCommitted = !0);
    } else if (stop === "woods" && s.mealWagon)
      s.rations += s.mealWagon, s.mealWagon = 0, g.estateCommitted = !0;
    else if (stop === "return") {
      let n = Math.min(12 - s.wagon, s.dock);
      n && (s.dock -= n, s.wagon += n, g.estateCommitted = !0);
    }
  }
}
var campFairStand42 = { x: -24, z: -66.1 }, campFairSeller42 = { x: -24.85, z: -65.4 }, campFairDock42 = { x: 3.16, z: -58.92 }, campFairJoinery42 = { x: -27.78, z: -95.39 }, campFairDispatch42 = { x: -18.41, z: -88.22 }, campFairRoutes42 = {
  town: [{ x: 3.17, z: -58.42 }, { x: 3.08, z: -59.17 }],
  camp: [{ x: 2.82, z: -12.92 }, { x: 3.29, z: -13.38 }],
  door: [{ x: 4.93, z: 1.37 }, { x: 5.52, z: 1.88 }],
  stall: [{ x: -23.69, z: -65.1 }, { x: -22.97, z: -65.01 }]
}, campFairSetup42 = ["closed", "order", "haul", "platform", "rail", "unload", "carry", "fit", "open"], campFairPhases42 = ["stock", "out", "waitCamp", "rideNorth", "toStall", "buy", "back", "waitTown", "rideHome", "home"];
function campFairRestore42(raw) {
  let q = raw || {}, cap = campMarketQty40, setup = campFairSetup42.includes(q.setup) ? q.setup : "closed", p = campMarketPerson40(q.seller, setup === "unload" ? campFairDock42 : campFairSeller42), s = {
    setup,
    runner: campMarketPerson40(q.runner, campFairJoinery42),
    returning: !!q.returning,
    seller: { ...p, work: ["fetch", "bring"].includes(q.seller?.work) ? q.seller.work : "stall", loaves: cap(q.seller?.loaves, 2) },
    time: Math.min(8, Math.max(0, Number(q.time) || 0)),
    trips: cap(q.trips, 1e7),
    sold: cap(q.sold, 2e7),
    berry: cap(q.berry, 2e7),
    earned: cap(q.earned, 3e8),
    auto: !!q.auto && !!q.trips,
    ticket: null,
    cool: Math.max(0, Math.min(45, Number(q.cool) || 0))
  }, v = q.ticket;
  if (setup !== "open" || !v || !campFairPhases42.includes(v.phase)) return s;
  let size = Math.max(1, cap(v.size, 2));
  return s.ticket = {
    phase: v.phase,
    size,
    claim: cap(v.claim, size),
    stock: cap(v.stock, size),
    berries: cap(v.berries, size),
    sold: cap(v.sold, size),
    people: Array.from({ length: size }, (_, i) => ({ ...campMarketPerson40(v.people?.[i], campFairRoutes42.door[i]), arrived: !!v.people?.[i]?.arrived }))
  }, s;
}
function campFairCan42(g) {
  return !!(g.sloboda42?.delivered >= 4 && g.forestLine38?.rail);
}
function campFairOrder42(g) {
  let f = g.breadFair42;
  return !f || f.setup !== "closed" || !campFairCan42(g) || !g.joinery41?.built ? !1 : (f.setup = "order", g.estateCommitted = !0, !0);
}
function campFairBook42(g) {
  let f = g.breadFair42;
  if (!f || f.setup !== "open" || f.ticket) return !1;
  let size = f.sold >= 2 && g.sloboda42.houses >= 2 ? 2 : 1;
  return f.ticket = { phase: "stock", size, claim: 0, stock: 0, berries: 0, sold: 0, people: Array.from({ length: size }, (_, i) => ({ ...campFairRoutes42.door[i], rot: -2.9, arrived: !1 })) }, f.cool = 0, g.estateCommitted = !0, !0;
}
function campFairOnTrain42(g) {
  let k = g.breadFair42?.ticket?.phase;
  return k === "rideNorth" || k === "rideHome";
}
function campFairHeld42(g) {
  let f = g.breadFair42, t = f?.ticket;
  return t?.phase !== "stock" || f.seller.loaves ? 0 : (!t.claim && g.sloboda42.bread >= t.size + 2 && (t.claim = t.size, g.estateCommitted = !0), Math.min(t.claim, g.sloboda42.bread));
}
function campFairParty42(t, phase, from) {
  t.phase = phase;
  for (let [i, p] of t.people.entries())
    p.arrived = !1, p.walking = !1, delete p._path, delete p._nav, from && Object.assign(p, campFairRoutes42[from][i]);
}
function campFairBoard42(g, t, stop) {
  let excursion = g.outings39?.trip?.phase;
  if (!(excursion === "toCamp" || excursion === "toTown")) {
    if (stop === "camp" && t.phase === "waitCamp") {
      let y = g.yard38.stock;
      y.berry >= t.size + 2 && (y.berry -= t.size, t.berries = t.size), campFairParty42(t, "rideNorth");
    } else if (stop === "return" && t.phase === "waitTown") campFairParty42(t, "rideHome");
    else return;
    g.estateCommitted = !0;
  }
}
function campFairRail42(g, stop) {
  let f = g.breadFair42;
  if (!f) return;
  stop === "ridge" && f.setup === "platform" && (g.benchOrders41?.ticket?.car || 0) + (g.store44?.shopFreight47 === "train" ? 1 : 0) < 4 ? (f.setup = "rail", g.estateCommitted = !0) : stop === "return" && f.setup === "rail" && (f.setup = "unload", g.estateCommitted = !0);
  let t = f.ticket;
  t && (stop === "woods" && t.phase === "rideNorth" ? (campFairParty42(t, "toStall", "town"), g.estateCommitted = !0) : stop === "camp" && t.phase === "rideHome" ? (campFairParty42(t, "home", "camp"), g.estateCommitted = !0) : campFairBoard42(g, t, stop));
}
function campFairServe42(g, f, t) {
  let n = Math.min(t.size, t.stock);
  if (!n) return !1;
  let berry = Math.min(t.berries, n), net = 7 * n + 5 * berry;
  return t.stock -= n, t.berries -= berry, t.sold = n, f.sold += n, f.berry += berry, f.earned += net, campMarketCredit41(g, net), campFairParty42(t, "back"), !0;
}
function campFairTick42(g, dt) {
  let f = g.breadFair42;
  if (!f || f.setup === "closed" || !campFairCan42(g) || !(dt > 0)) return;
  let p = f.seller, a = g.sloboda42;
  if (p.walking = !1, f.returning && campYardWalk38(g, f.runner, campFairJoinery42, dt, 2.1, 0.38) && (f.returning = !1, f.runner.walking = !1), f.setup === "order") {
    g.joinery41?.ready > 0 && campYardWalk38(g, f.runner, campFairJoinery42, dt, 2.1, 0.38) && (campJoineryTakeKit50(g), f.setup = "haul", g.estateCommitted = !0);
    return;
  }
  if (f.setup === "haul") {
    campYardWalk38(g, f.runner, campFairDispatch42, dt, 2.16, 0.4) && (f.setup = "platform", f.returning = !0, g.estateCommitted = !0);
    return;
  }
  if (f.setup === "platform" || f.setup === "rail") return;
  if (f.setup === "unload" && campYardWalk38(g, p, campFairDock42, dt, 2.24, 0.4)) {
    f.setup = "carry", g.estateCommitted = !0;
    return;
  }
  if (f.setup === "carry" && campYardWalk38(g, p, campFairSeller42, dt, 2.04, 0.39)) {
    f.setup = "fit", f.time = 3.4, p.rot = 2.2, g.estateCommitted = !0;
    return;
  }
  if (f.setup === "fit") {
    f.time = Math.max(0, f.time - dt), f.time === 0 && (f.setup = "open", g.estateCommitted = !0);
    return;
  }
  if (f.setup !== "open") return;
  if (g.fairSolid42 || (g.world.addObstacle({ x: campFairStand42.x, z: campFairStand42.z, r: 0.57, fair42: !0 }), g.workers.estateNavKey = null, g.fairSolid42 = !0), !f.ticket) {
    f.cool = Math.max(0, f.cool - dt), f.auto && !f.cool && campFairBook42(g);
    return;
  }
  let t = f.ticket;
  if (t.phase === "stock") {
    p.work === "stall" && campFairHeld42(g) === t.size && (p.work = "fetch"), p.work === "fetch" && campYardWalk38(g, p, campSlobodaOven42, dt, 2.1, 0.42) ? (campFairHeld42(g) === t.size ? (a.bread -= t.size, t.claim = 0, p.loaves = t.size, p.work = "bring") : p.work = "stall", g.estateCommitted = !0) : p.work === "bring" && campYardWalk38(g, p, campFairSeller42, dt, 2.05, 0.38) && (t.stock += p.loaves, p.loaves = 0, p.work = "stall", p.rot = 1.83, campFairParty42(t, "out"), g.estateCommitted = !0);
    return;
  }
  let line = g.forestLine38;
  if (line.wait > 0 && line.next === "woods" && line.distance < 0.015 && campFairBoard42(g, t, "camp"), line.wait > 0 && line.next === "camp" && Math.abs(line.distance - campNorthTrack38.woods) < 0.015 && campFairBoard42(g, t, "return"), t.phase === "buy") {
    f.time = Math.max(0, f.time - dt), f.time === 0 && campFairServe42(g, f, t);
    return;
  }
  let route = { out: "camp", toStall: "stall", back: "town", home: "door" }[t.phase];
  if (route) {
    for (let [i, guest] of t.people.entries()) !guest.arrived && campYardWalk38(g, guest, campFairRoutes42[route][i], dt, i ? 2.12 : 2.22, 0.32) && (guest.arrived = !0, guest.walking = !1);
    t.people.every((v) => v.arrived) && (t.phase === "out" ? campFairParty42(t, "waitCamp") : t.phase === "toStall" ? (campFairParty42(t, "buy"), f.time = 2.7, t.people.forEach((v) => v.rot = 3.08)) : t.phase === "back" ? campFairParty42(t, "waitTown") : (f.trips++, f.ticket = null, f.cool = 38), g.estateCommitted = !0);
  }
}
function campFairLoaf42() {
  let b = new CampTimberBatch();
  campCookVessel35(b, 0, 0, [[1e-3, 0], [0.111, 0.012, "#a66a38"], [0.15, 0.053, "#c18348"], [0.137, 0.109, "#d39a54"], [0.093, 0.147, "#e3b371"], [1e-3, 0.157, "#efd08a"]], 14);
  for (let i = -1; i <= 1; i++) campCookRod35(b, [-0.039 + i * 0.051, 0.144 - Math.abs(i) * 9e-3, -0.018], [-0.019 + i * 0.051, 0.148 - Math.abs(i) * 8e-3, 0.029], 9e-3, 7e-3, "#ae713d", 5);
  let m = b.mesh("Fresh sourdough loaf");
  return m.scale.set(1.42, 1.05, 0.83), m;
}
function campFairBasket42() {
  let b = new CampTimberBatch();
  campCookVessel35(b, 0, 0, [[1e-3, 4e-3], [0.125, 0.012, "#976f45"], [0.177, 0.06, "#bb925f"], [0.191, 0.101, "#a78051"], [0.188, 0.12, "#d4ad72"], [0.163, 0.115, "#9c7347"], [0.147, 0.052, "#956b42"], [1e-3, 0.046, "#9a7348"]], 14);
  for (let i = 0; i < 7; i++) {
    let a = i * Math.PI / 7, k = (i + 1) * Math.PI / 7;
    campCookRod35(b, [Math.cos(a) * 0.171, 0.105 + Math.sin(a) * 0.188, 0], [Math.cos(k) * 0.171, 0.105 + Math.sin(k) * 0.188, 0], 0.012, 0.012, "#b58a56", 5);
  }
  let basket = b.mesh("Wicker market basket"), loaf = campFairLoaf42();
  loaf.scale.multiplyScalar(0.7), loaf.position.set(0, 0.093, 0), basket.add(loaf);
  let fruit = new CampTimberBatch();
  for (let i = 0; i < 6; i++) {
    let a = i * 2.4, r = 0.048 * Math.sqrt(i);
    campCookVessel35(fruit, r * Math.cos(a), r * Math.sin(a), [[1e-3, 0.105], [0.039, 0.126, "#914953"], [0.043, 0.157, "#ad5e60"], [0.02, 0.181, "#c68075"], [1e-3, 0.183, "#777a54"]], 8);
  }
  let berries = fruit.mesh("Garden berries");
  return basket.add(berries), { mesh: basket, loaf, berries };
}
function campFairBooth42() {
  let root = new rt(), frame = new CampTimberBatch();
  for (let x of [-0.87, 0.87])
    frame.box(x, 0.99, -0.37, 0.072, 1.97, 0.076, "#896942"), frame.box(x, 0.89, 0.41, 0.069, 1.78, 0.066, "#98734a"), campCookRod35(frame, [x, 1.56, -0.365], [x, 1.81, 0.41], 0.032, 0.035, "#866141", 6);
  for (let k = 0; k < 10; k++) {
    let x = -1.06 + k * 0.212, n = x + 0.212, c = k % 2 ? "#ead29c" : "#a6644e";
    frame.quad([x, 1.98, -0.53], [n, 1.98, -0.53], [n, 1.87, 0.02], [x, 1.87, 0.02], c), frame.quad([x, 1.87, 0.02], [n, 1.87, 0.02], [n, 1.78, 0.56], [x, 1.78, 0.56], c), frame.quad([x, 1.78, 0.56], [n, 1.78, 0.56], [n, 1.7, 0.556], [x, 1.7, 0.556], c), frame.face([x, 1.7, 0.556], [n, 1.7, 0.556], [(x + n) / 2, 1.65, 0.554], c);
  }
  frame.box(0, 1.965, -0.42, 1.9, 0.072, 0.064, "#785c40");
  let bench = campCivicBench41(), stand = frame.mesh("Striped canvas and trestles");
  bench.position.y = 0.01, bench.scale.set(1.1, 1.28, 1.15), root.add(bench, stand);
  let loaves = [];
  for (let i = 0; i < 2; i++) {
    let m = campFairLoaf42();
    m.position.set((i - 0.5) * 0.43, 0.661, 0.065), root.add(m), loaves.push(m);
  }
  return root.position.set(campFairStand42.x, 0.042, campFairStand42.z), root.name = "Bread market · covered bench", { root, bench, stand, loaves };
}
var CampBreadFairView42 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.people = /* @__PURE__ */ new Map();
  }
  rig(i) {
    let v = this.people.get(i);
    return v || (v = { look: campMerchantLook40(i === 0 ? "clerk" : i === 3 ? "boards" : i === 1 ? "meat" : "chair") }, this.people.set(i, v)), v.c || !v.wait && !(v.retry > performance.now()) && (v.wait = !0, Xe(v.look.key).then((asset) => {
      let c = new _n(asset, v.look.palette, v.look.height, !1, { hide: v.look.hide });
      c.root.visible = !1, c.root.name = i ? "Bread market · traveller " + i : "Bread market · stallholder", this.stage.scene.add(c.root), v.c = c, v.pack = campFairBasket42(), v.pack.mesh.position.set(5e-3, 0.67, 0.27), c.root.add(v.pack.mesh), (!i || i === 3) && (v.kit = campJoineryKitModel41(), v.kit.scale.setScalar(0.77), v.kit.position.set(0.015, 0.69, 0.27), c.root.add(v.kit));
    }).catch(() => v.retry = performance.now() + 3500).finally(() => v.wait = !1)), v;
  }
  person(i, p, seat, carry, work) {
    let at = seat || p;
    if (!at || !this.near(at, 31)) return;
    let v = this.rig(i);
    if (!v.c) return;
    let c = v.c, chair = !!seat;
    c.root.visible = !0, c.root.position.set(at.x, chair ? seat.y : 0.05, at.z), c.root.rotation.y = chair ? seat.yaw : p.rot, campPoseSeated39(c, c.root.rotation.y, !1), c.play(!chair && p.walking ? carry && c.has("Walk_Carry") ? "Walk_Carry" : "Walk" : work && c.has("Interact") ? "Interact" : "Idle", 0.18), c.mixer.update(this.dt), chair && campPoseSeated39(c, seat.yaw, !0), v.pack.mesh.visible = carry === "loaf" || carry === "berry", v.pack.loaf.visible = carry === "loaf", v.pack.berries.visible = carry === "berry", v.kit && (v.kit.visible = carry === "kit");
  }
  near(p, dist) {
    let h = this.g.world.hero;
    return (p.x - h.x) ** 2 + (p.z - h.z) ** 2 < dist * dist;
  }
  tick() {
    let g = this.g, f = g.breadFair42;
    for (let v of this.people.values()) v.c && (v.c.root.visible = !1);
    if (!f || f.setup === "closed") return;
    this.dt = Math.max(0, Math.min(0.15, g.time - (this.last ?? g.time))), this.last = g.time;
    let visible = (f.setup === "fit" || f.setup === "open") && this.near(campFairStand42, 34);
    visible && !this.booth && (this.booth = campFairBooth42(), this.stage.scene.add(this.booth.root));
    let t = f.ticket;
    if (this.booth && (this.booth.root.visible = visible, this.booth.stand.visible = f.setup === "open" || f.time < 1.4, this.booth.loaves.forEach((v, i) => v.visible = i < (t?.stock || 0))), f.setup === "platform" && !this.dispatch && this.near(campFairDispatch42, 30) && (this.dispatch = campJoineryKitModel41(), this.dispatch.position.set(campFairDispatch42.x, 0.047, campFairDispatch42.z), this.stage.scene.add(this.dispatch)), this.dispatch && (this.dispatch.visible = f.setup === "platform" && this.near(campFairDispatch42, 30)), (f.setup === "haul" || f.returning) && this.person(3, f.runner, null, f.setup === "haul" ? "kit" : "", !1), f.setup === "unload" && !this.parcel && this.near(campFairDock42, 30) && (this.parcel = campJoineryKitModel41(), this.parcel.position.set(campFairDock42.x - 0.39, 0.047, campFairDock42.z - 0.38), this.stage.scene.add(this.parcel)), this.parcel && (this.parcel.visible = f.setup === "unload" && this.near(campFairDock42, 30)), ["unload", "carry", "fit", "open"].includes(f.setup) && this.person(0, f.seller, null, f.setup === "carry" ? "kit" : f.seller.loaves ? "loaf" : "", f.setup === "fit" || t?.phase === "buy"), !t || t.phase === "stock") return;
    let riding = campFairOnTrain42(g);
    for (let [i, p] of t.people.entries()) this.person(i + 1, p, riding ? campRidePose39(g, i ? "guest2" : "guest1") : null, t.sold ? "loaf" : t.berries ? "berry" : "", t.phase === "buy");
  }
};
function campBreadFairDesk42(box, g, hud, save) {
  let w = estateWords;
  box.innerHTML = '<div class="fair42-title"><b></b><small></small></div><p></p><div class="fair42-actions"><button data-fair42="main"></button><button data-fair42="auto"></button></div>';
  let q = (k) => box.querySelector(k), main = q("[data-fair42=main]"), auto = q("[data-fair42=auto]"), last = "", status = {
    order: ["Столяры готовят скамью. Её привезёт поезд из Ключевого бора.", "The next bench kit will travel from the joinery by rail."],
    haul: ["Носильщик несёт комплект от столярной к поезду.", "The porter is taking the bench kit to the train."],
    platform: ["Комплект ждёт грузового вагона в Ключевом бору.", "The bench kit is waiting on the Springwood platform."],
    rail: ["Скамья в мебельном вагоне.", "The bench is on the furniture van."],
    unload: ["Скамья на платформе. Продавец идёт за ней.", "The bench has arrived. The stallholder is collecting it."],
    carry: ["Продавец несёт скамью к пекарне.", "The stallholder is carrying the bench to the bakery."],
    fit: ["На скамью ставят навес.", "The stallholder is fitting the awning."],
    stock: ["Продавец возьмёт свежий хлеб. Две буханки остаются для лагеря.", "The seller collects fresh bread, leaving two loaves for camp."],
    out: ["Покупатели идут на вокзал лагеря.", "Shoppers are walking to the camp station."],
    waitCamp: ["Покупатели ждут поезд в слободу.", "Shoppers are waiting for the outbound train."],
    rideNorth: ["Покупатели едут в слободу.", "Shoppers are riding to the bakery."],
    toStall: ["От разъезда покупатели идут к пекарне.", "Shoppers are walking from the siding to the bakery."],
    buy: ["Покупатели выбирают хлеб у прилавка.", "Shoppers are buying bread at the stall."],
    back: ["Покупки упакованы. Гости возвращаются к поезду.", "The baskets are packed. Shoppers are returning to the train."],
    waitTown: ["На платформе ждут обратный поезд.", "The shoppers are waiting for the return train."],
    rideHome: ["Покупатели едут обратно в лагерь.", "The shoppers are riding back to camp."],
    home: ["Покупатели несут хлеб домой.", "Shoppers are carrying their bread home."]
  }, draw = () => {
    let f = g.breadFair42;
    if (!f || (box.hidden = !campFairCan42(g), box.hidden)) return;
    let t = f.ticket, stamp = [qa(), f.setup, t?.phase, t?.stock, f.sold, f.auto, f.trips, !!g.joinery41?.built, !!g.township38?.mill?.built].join("|");
    if (last === stamp) return;
    last = stamp;
    let workshop = g.joinery41?.built, project = f.setup === "closed", open = f.setup === "open";
    q("b").textContent = w("Хлебная ярмарка", "Bread fair"), q("small").textContent = f.sold ? w("Продано · ", "Sold · ") + f.sold : "", q("p").textContent = project ? w("Для прилавка нужен один комплект скамьи из столярной.", "The stall takes one bench kit from the joinery.") : open ? t ? w(...status[t.phase]) : w("За буханку хозяйство получает 7 монет, с ягодами из кладовой — 12.", "The estate earns 7 coins per loaf, or 12 with berries from the pantry.") : w(...status[f.setup]), main.hidden = !project && (!open || !!t || f.auto), main.textContent = project ? workshop ? w("Привезти прилавок", "Order a market bench") : g.township38?.mill?.built ? w("Открыть столярную", "Visit the joinery") : w("К цеху досок", "Visit the sawmill") : w("Позвать покупателей", "Invite shoppers"), auto.hidden = !f.trips, auto.textContent = f.auto ? w("Приём гостей включён", "Regular visits on") : w("Звать новых гостей", "Invite regular shoppers"), auto.setAttribute("aria-pressed", String(f.auto));
  };
  return main.onclick = () => {
    let f = g.breadFair42;
    if (f.setup === "closed" && !g.joinery41?.built) {
      g.township38?.mill?.built ? hud.openJoinery41() : hud.openHabitat38("town");
      return;
    }
    (f.setup === "closed" ? campFairOrder42(g) : campFairBook42(g)) && (pt.play("upgrade_bought", { vol: 0.3 }), save()), draw();
  }, auto.onclick = () => {
    let f = g.breadFair42;
    f.trips && (f.auto = !f.auto, g.estateCommitted = !0, save(), draw());
  }, draw(), draw;
}
var campRaftScales43 = { x: -18.1, z: -88.35 }, campRaftBoom43 = { x: -36.1, z: -91 }, campRaftMill43 = { x: -44.1, z: -71.3 }, campRaftPath43 = [[-39.7, -91], [-41.1, -87], [-43.3, -83.6], [-45.4, -80.7], [-47.7, -78.4], [-48.9, -75.3], [-49, -71.3]], campRaftGrades43 = ["pine", "birch", "spruce", "oak"], campRaftBanks43 = [
  { id: "raftboom43", x0: -37.3, x1: -31, z0: -97, z1: -82.6 },
  { id: "raftbank43", x0: -40, x1: -31, z0: -84.4, z1: -77.6 },
  { id: "raftbend43", x0: -42.7, x1: -31, z0: -79, z1: -74.3 },
  { id: "raftmill43", x0: -46.2, x1: -40, z0: -75.6, z1: -67 }
], campRaftCourse43 = (() => {
  let points = [], lengths = [0], keys = campRaftPath43;
  for (let i = 0; i < keys.length - 1; i++) {
    let a = keys[Math.max(0, i - 1)], b = keys[i], c = keys[i + 1], d = keys[Math.min(i + 2, keys.length - 1)];
    for (let j = 0; j < 8; j++) {
      let t = j / 8, coord = (k) => 0.5 * (2 * b[k] + (-a[k] + c[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t * t * t);
      points.push([coord(0), coord(1)]);
    }
  }
  points.push(keys.at(-1));
  for (let i = 1; i < points.length; i++) lengths[i] = lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return { points, lengths, end: lengths.at(-1) };
})();
function campRaftAt43(progress) {
  let c = campRaftCourse43, d = Math.max(0, Math.min(1, progress)) * c.end, index = 1;
  for (; index < c.lengths.length - 1 && c.lengths[index] < d; ) index++;
  let a = c.points[index - 1], b = c.points[index], t = (d - c.lengths[index - 1]) / (c.lengths[index] - c.lengths[index - 1]);
  return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, rot: Math.atan2(b[0] - a[0], b[1] - a[1]) };
}
var campRaftKits43 = [{ coins: 70, boards: 6, produced: 24 }, { coins: 135, boards: 10, produced: 96 }], campRaftCapacity43 = [24, 96, 256], campRaftLots43 = [8, 24, 48];
function campRaftCount43(mix) {
  return mix ? campForestCount40(mix) : 0;
}
function campRaftRoom43(g) {
  return campRaftCapacity43[g.raft43.level];
}
function campRaftBatch43(g) {
  return campRaftLots43[g.raft43.level];
}
function campRaftRestore43(raw) {
  let r = raw || {}, n = (field, limit) => campMarketQty40(r[field], limit), built = r.built === !0, level = built ? n("level", 2) : 0, worker = built && r.worker === !0, cargo = (v, cap) => campForestCargo40(built ? v : null, cap), lot = campRaftLots43[level], space = campRaftCapacity43[level], w = r.carrier || {}, log = cargo(r.raft?.cargo, lot), sw = r.saw || {}, sawTimes = [2.4, 1.15, 0.72], total = sawTimes.includes(sw.total) ? sw.total : sawTimes[level], carrier = { ...campMarketPerson40(w, campRaftBoom43), load: cargo(worker ? w.load : null, lot), phase: worker && ["scales", "boom", "home"].includes(w.phase) ? w.phase : "home", walking: !1 };
  return campRaftCount43(carrier.load) && (carrier.phase = "boom"), {
    built,
    level,
    worker,
    auto: worker && r.auto === !0,
    hand: cargo(r.hand, lot),
    carrier,
    raft: campRaftCount43(log) ? { cargo: log, manual: !!r.raft.manual, p: campForestLimit40(r.raft.p, 1) } : null,
    intake: cargo(r.intake, space),
    boards: cargo(r.boards, space),
    saw: built && campRaftGrades43.includes(sw.kind) ? { kind: sw.kind, total, left: campForestLimit40(sw.left, total) } : null,
    runs: n("runs", 1e9),
    manualRuns: n("manualRuns", 1e9),
    floated: n("floated", 1e10),
    produced: n("produced", 1e10),
    shipped: n("shipped", 1e10),
    used: n("used", 1e10),
    mealOrder: n("mealOrder", 1),
    mealWagon: n("mealWagon", 3),
    rations: n("rations", 3),
    shifts: n("shifts", 1),
    wages: n("wages", 1e10),
    fed: n("fed", 1e9),
    cursor: n("cursor", 3),
    sawCursor: n("sawCursor", 3)
  };
}
function campRaftReady43(g) {
  let a = g.forestLine38?.concession40;
  return !!(a?.open && (a.manual > 0 || g.raft43?.built) && campForestReady40(g));
}
function campRaftNear43(g, p, r = 1.35) {
  return !g.passenger39?.aboard && !g.uf && !HarborLogic.sailing(g) && campForestNear40(g.world.hero, p, r);
}
function campRaftGround43(g) {
  let s = g.raft43;
  if (!s || !campRaftReady43(g) || (g.raftLand43 || (g.world.areas.push(...campRaftBanks43), g.raftLand43 = !0, g.workers.estateNavKey = null), !s.built)) return;
  let solid = (x, z, r) => {
    g.world.addObstacle({ x, z, r, raft43: !0 }), g.workers.estateNavKey = null;
  };
  g.raftMillSolid43 || (solid(-45.75, -73.72, 1.13), solid(-42.55, -74, 0.56), g.raftMillSolid43 = !0), s.worker && !g.raftHomeSolid43 && (solid(-35.9, -94.28, 0.83), g.raftHomeSolid43 = !0);
  for (let i = g.raftRacks43 || 0; i < s.level; i++)
    solid(-41.35 + i * 1.15, -74, 0.45), g.raftRacks43 = i + 1;
}
function campRaftAvailable43(g) {
  let a = g.forestLine38?.concession40;
  if (!a?.open) return 0;
  let order = g.market40?.calls.find((b) => b.kind === "timber" && b.phase !== "leave");
  return Math.max(0, a.stock - 4 - (order?.want || 0));
}
function campRaftMarketStock43(g) {
  let stock = campForestStock40(g), s = g.raft43;
  if (!s?.built || s.raft || campRaftCount43(s.hand) || campRaftCount43(s.carrier.load) || campRaftVacancy43(g) < 4 || !(!s.manualRuns || s.auto && (s.shifts || s.rations && g.coins >= 2))) return stock;
  let sale = g.market40.calls.find((b) => b.kind === "timber" && b.phase !== "leave");
  return Math.min(stock, Math.max(0, stock - 8, sale?.want || 0));
}
function campRaftVacancy43(g) {
  let s = g.raft43;
  return Math.max(0, campRaftRoom43(g) - campRaftCount43(s.boards) - campRaftCount43(s.intake) - campRaftCount43(s.hand) - campRaftCount43(s.carrier.load) - campRaftCount43(s.raft?.cargo) - (s.saw ? 1 : 0));
}
function campRaftFreePlanks43(g) {
  return campYardPlankCount38(g);
}
function campRaftUseLocal43(g, left) {
  for (let item of campYardPlankIds38(g)) {
    let n = Math.min(left, campYardBagFree38(g, item));
    for (let i = 0; i < n; i++) g.bag.splice(g.bag.lastIndexOf(item), 1);
    if (left -= n, left && (left -= campDepotTake38(g, item, left)), !left) break;
  }
}
function campRaftBuild43(g) {
  let s = g.raft43;
  return s.built || !campRaftReady43(g) || !campRaftNear43(g, campRaftBoom43) || g.coins < 45 || campRaftFreePlanks43(g) < 4 ? !1 : (campRaftUseLocal43(g, 4), g.coins -= 45, s.built = !0, campRaftGround43(g), g.estateCommitted = !0, !0);
}
function campRaftHire43(g) {
  let s = g.raft43;
  return !s.built || s.worker || !s.manualRuns || !campRaftNear43(g, campRaftBoom43) || g.coins < 54 || g.yard38.stock.meals < 1 ? !1 : (campYardTakeMeals38(g, 1), g.coins -= 54, s.worker = !0, s.auto = !0, s.mealOrder = 1, campRaftGround43(g), g.estateCommitted = !0, !0);
}
function campRaftToggle43(g) {
  let s = g.raft43;
  return s.worker ? (s.auto = !s.auto, g.estateCommitted = !0, !0) : !1;
}
function campRaftDrawBoards43(g, n) {
  let s = g.raft43, out = [], left = Math.min(campRaftCount43(s.boards), campMarketQty40(n, campRaftRoom43(g)));
  for (let k of campRaftGrades43) {
    let qty = Math.min(left, s.boards[k]);
    s.boards[k] -= qty, left -= qty;
    for (let i = 0; i < qty; i++) out.push("plank_" + k);
    if (!left) break;
  }
  return out.length && (g.estateCommitted = !0), out;
}
function campRaftTakeBoards43(g, n) {
  let out = campRaftDrawBoards43(g, n);
  return g.raft43.shipped += out.length, out;
}
function campRaftUpgrade43(g) {
  let s = g.raft43, c = campRaftKits43[s.level];
  if (!s.built || !c || s.produced < c.produced || !campRaftNear43(g, campRaftMill43) || g.coins < c.coins || campRaftCount43(s.boards) + campRaftFreePlanks43(g) < c.boards) return !1;
  let used = campRaftDrawBoards43(g, c.boards).length;
  return s.used += used, campRaftUseLocal43(g, c.boards - used), g.coins -= c.coins, s.level++, campRaftGround43(g), g.estateCommitted = !0, !0;
}
function campRaftPickup43(g) {
  if (!g.raft43.built || !campRaftNear43(g, campRaftMill43)) return 0;
  let out = campRaftTakeBoards43(g, Math.max(0, g.cap - g.bag.length - g.pending.length));
  g.bag.push(...out);
  for (let id2 of out) g.itemSeen[id2] ??= g.time;
  return out.length;
}
function campRaftTarget43(g) {
  let s = g.raft43;
  return !s || !campRaftReady43(g) ? null : s.built ? campRaftCount43(s.hand) ? { ...campRaftBoom43, kind: "boom" } : s.raft || campRaftCount43(s.intake) || s.saw ? { ...campRaftMill43, kind: "mill" } : !s.auto && campRaftAvailable43(g) && campRaftVacancy43(g) ? { ...campRaftScales43, kind: "scales" } : campRaftCount43(s.boards) ? { ...campRaftMill43, kind: "mill" } : null : { ...campRaftBoom43, kind: "build" };
}
function campRaftDrawLogs43(g, load, qty) {
  let s = g.raft43, forest = g.forestLine38.concession40, left = qty;
  for (; left > 0; ) {
    let found = !1;
    for (let i = 0; i < campRaftGrades43.length; i++) {
      let j = (s.cursor + i) % 4, k = campRaftGrades43[j];
      if (forest.mix[k]) {
        forest.mix[k]--, forest.stock--, load[k]++, left--, s.cursor = (j + 1) % 4, found = !0;
        break;
      }
    }
    if (!found) break;
  }
  return qty > left && (g.estateCommitted = !0), qty - left;
}
function campRaftLaunch43(g, who, manual) {
  let s = g.raft43;
  if (s.raft || !campRaftCount43(who)) return !1;
  s.raft = { cargo: { ...who }, p: 0, manual };
  for (let k of campRaftGrades43) who[k] = 0;
  return g.estateCommitted = !0, !0;
}
function campRaftRail43(g, stop) {
  let s = g.raft43;
  if (s?.worker) {
    if (stop === "ridge") {
      let n = Math.min(s.mealWagon, 3 - s.rations);
      s.mealWagon -= n, s.rations += n, n && (g.estateCommitted = !0);
    } else if (stop === "camp" && (s.mealOrder && s.mealWagon + s.rations < 3 && (s.mealWagon++, s.mealOrder--, g.estateCommitted = !0), s.auto)) {
      let extra = Math.max(0, Math.min(2 - s.rations - s.mealWagon, g.yard38.stock.meals - 2));
      extra && (s.mealWagon += campYardTakeMeals38(g, extra), g.estateCommitted = !0);
    }
  }
}
function campRaftMillTick43(g, dt) {
  let s = g.raft43;
  if (!s.saw)
    for (let i = 0; i < 4; i++) {
      let j = (s.sawCursor + i) % 4, k = campRaftGrades43[j];
      if (!s.intake[k]) continue;
      let total = [2.4, 1.15, 0.72][s.level];
      s.intake[k]--, s.saw = { kind: k, left: total, total }, s.sawCursor = (j + 1) % 4, g.estateCommitted = !0;
      break;
    }
  let saw = s.saw;
  saw && (saw.left = Math.max(0, saw.left - dt), !saw.left && campRaftCount43(s.boards) < campRaftRoom43(g) && (s.boards[saw.kind]++, s.produced++, s.saw = null, g.estateCommitted = !0));
}
function campRaftTick43(g, dt, away = !1) {
  let s = g.raft43;
  if (!s || !(dt > 0) || !campRaftReady43(g) || (campRaftGround43(g), !s.built)) return;
  if (s.raft && (s.raft.p = Math.min(1, s.raft.p + dt / 18), s.raft.p >= 1)) {
    let r = s.raft;
    for (let k of campRaftGrades43) s.intake[k] += r.cargo[k];
    s.floated += campRaftCount43(r.cargo), s.runs++, r.manual && s.manualRuns++, s.raft = null, g.estateCommitted = !0;
  }
  campRaftMillTick43(g, dt);
  let w = s.carrier, busy = campRaftCount43(w.load) > 0;
  w.walking = !1;
  let hand = campRaftCount43(s.hand) > 0, batch = Math.min(campRaftBatch43(g), campRaftAvailable43(g), campRaftVacancy43(g));
  if (!away && hand && campRaftNear43(g, campRaftBoom43) ? campRaftLaunch43(g, s.hand, !0) : !away && !s.auto && !hand && !busy && !s.raft && batch > 0 && campRaftNear43(g, campRaftScales43) && campRaftDrawLogs43(g, s.hand, batch), !!s.worker) {
    if (busy) {
      w.phase = "boom", campYardWalk38(g, w, campRaftBoom43, dt, 2.46, 0.63) && campRaftLaunch43(g, w.load, !1) && (w.phase = "home");
      return;
    }
    if (!s.auto || hand || s.raft || batch < 4 || !s.shifts && (!s.rations || g.coins < 2)) {
      w.phase = "home", campForestNear40(w, campRaftBoom43, 1.1) || campYardWalk38(g, w, campRaftBoom43, dt, 2.45, 0.56);
      return;
    }
    w.phase = "scales", campYardWalk38(g, w, campRaftScales43, dt, 2.75, 0.5) && campRaftDrawLogs43(g, w.load, batch) && (s.shifts || (s.rations--, s.fed++, s.wages += 2, g.coins -= 2, s.shifts = 2), s.shifts--, w.phase = "boom", w.walking = !1);
  }
}
var campReachBlade43 = { x: -45.84, z: -73.575 };
function campReachStroke43(ctx) {
  let clip = ctx.createBuffer(1, Math.ceil(17419.5), 22050), samples = clip.getChannelData(0), noise = campNoise(43319), fibre = 0, wood = 0, teeth = 0;
  for (let i = 0; i < samples.length; i++) {
    let t = i / 22050, u = t / 0.79, pass = Math.sin(Math.PI * u), n = noise();
    fibre += 0.47 * (n - fibre), wood += 0.068 * (fibre - wood), teeth += 2 * Math.PI * (23 + 64 * pass) / 22050;
    let scrape = (0.69 - 0.31 * Math.cos(teeth)) * (0.63 * (fibre - wood) + 0.36 * wood) * pass ** 1.15, end = Math.max(0, t - 0.69), contact = end > 0 ? Math.sin(2 * Math.PI * 184 * end) * Math.exp(-end * 53) * Math.min(1, end / 6e-3) : 0;
    samples[i] = scrape + 0.105 * contact * Math.min(1, (0.79 - t) / 0.018);
  }
  return clip;
}
function campStopReachStroke43(state, immediate = !1) {
  if (!state?.voice) return;
  let { src, gain } = state.voice, now = state.ctx.currentTime;
  if (state.voice = null, immediate || state.ctx.state !== "running") {
    src.stop();
    return;
  }
  gain.gain.cancelScheduledValues(now), gain.gain.setTargetAtTime(0, now, 5e-3), src.stop(now + 0.032);
}
function campReachSawAudio43(view, active) {
  if (!view) return;
  let state = view.sawAudio43, ctx = pt.ctx, job = view.g.raft43?.saw, hero = view.g.world.hero, dx2 = campReachBlade43.x - hero.x, dz = campReachBlade43.z - hero.z;
  if (!active || !job || !view.mill?.root.visible || !view.land?.root.visible || !pt.sound || pt.soundLevel <= 0 || !ctx || ctx.state !== "running" || dx2 * dx2 + dz * dz >= Ze.sawFar * Ze.sawFar) {
    state && (campStopReachStroke43(state), state.cutting = !1);
    return;
  }
  state || (state = view.sawAudio43 = { ctx, game: view.g, stage: view.stage, clip: campReachStroke43(ctx), voice: null, cutting: !1 }, document.addEventListener("visibilitychange", () => {
    document.hidden && (campStopReachStroke43(state, !0), state.cutting = !1);
  }));
  let phase = view.spin * 2 % (2 * Math.PI), cutting = phase < Math.PI, offset = phase / (2 * 1.76), position = campSoundPosition(state, campReachBlade43, Ze.sawNear, Ze.sawFar), now = ctx.currentTime, level = 0.32 * Ze.sfx * position.gain;
  if (cutting && !state.cutting && offset < state.clip.duration - 0.045 && position.gain > 5e-3) {
    campStopReachStroke43(state);
    let src = ctx.createBufferSource(), gain = ctx.createGain(), pan = ctx.createStereoPanner?.();
    src.buffer = state.clip, src.connect(gain), gain.gain.setValueAtTime(0, now), gain.gain.setTargetAtTime(level, now, 0.012), pan ? (pan.pan.value = position.pan, gain.connect(pan).connect(pt.fxBus)) : gain.connect(pt.fxBus);
    let voice = state.voice = { src, gain, pan, level, panning: position.pan };
    src.onended = () => {
      src.disconnect(), gain.disconnect(), pan?.disconnect(), state.voice === voice && (state.voice = null);
    }, src.start(now, offset);
  } else if (state.voice) {
    let voice = state.voice;
    Math.abs(level - voice.level) > 3e-3 && (voice.level = level, voice.gain.gain.setTargetAtTime(level, now, 0.045)), voice.pan && Math.abs(position.pan - voice.panning) > 0.015 && (voice.panning = position.pan, voice.pan.pan.setTargetAtTime(position.pan, now, 0.04)), cutting || campStopReachStroke43(state);
  }
  state.cutting = cutting;
}
var campWharfShelf43 = { x: -43.18, z: -72.12 }, campWharfLanding43 = { x: -44.45, z: -68.82 }, campWharfRailDock43 = { x: 2.67, z: -58.97 }, campWharfPier43 = { id: "shippingPier43", x0: -47.6, x1: -45.4, z0: -70.39, z1: -68.09 }, campWharfPierApproach43 = { x: -45.78, z: -69.57 }, campWharfBollard43 = { x: -47.2, z: -69.59 }, campWharfLiftTime43 = 1.65;
function campWharfPierOpen43(g) {
  g.wharfPier43 || (g.world.areas.push(campWharfPier43), g.wharfPier43 = !0, g.workers.estateNavKey = null);
}
function campWharfGround43(g) {
  let f = g.wharf43;
  f && (f.hired || f.ticket || f.orders) && campWharfPierOpen43(g);
}
function campWharfOnDeck43(p) {
  return p.x >= -47.82 && p.x <= -45.44 && p.z >= -70.6 && p.z <= -67.91;
}
function campWharfMoor43(g, w, dt) {
  if (!campWharfOnDeck43(w) && !campYardWalk38(g, w, campWharfPierApproach43, dt, 2.07, 0.16))
    return !1;
  let dx2 = campWharfBollard43.x - w.x, dz = campWharfBollard43.z - w.z, d = Math.hypot(dx2, dz), step = Math.min(d, dt * 1.85);
  return d > 2e-3 && (w.x += dx2 * step / d, w.z += dz * step / d, w.rot = Math.atan2(dx2, dz), w.walking = !0), step < d ? !1 : (w.rot = -Math.PI * 0.5, w.walking = !1, !0);
}
var campWharfChannel43 = [[-48.71, -69.6], [-48.75, -68.42], [-49.25, -67.05], [-50, -65.3], [-51.55, -62.1], [-54.25, -58.75], [-57.55, -56.8], [-61.4, -54.7]], campWharfCargo43 = [12, 32, 64, 128], campWharfPrice43 = [7, 7, 8, 8];
function campWharfTerms43(f) {
  let i = Math.min(3, f.orders), size = campWharfCargo43[i], bonus = f.sold >= 1e4 ? 2 : f.sold >= 1e3 ? 1 : 0, nextVolume = [1e3, 1e4, null][bonus];
  return { size, price: size * (campWharfPrice43[i] + bonus), bonus, nextVolume };
}
function campWharfWood43(list, n) {
  return Array.isArray(list) ? list.filter((id2) => campWoodKinds38.includes(id2)).slice(0, n) : [];
}
function campWharfPerson43(v, at) {
  return { ...campMarketPerson40(v, at), walking: !1 };
}
function campWharfRestore43(raw) {
  let v = raw || {}, qty = campMarketQty40, w = v.dray || {}, load = campWharfWood43(w.load, 8), hired = v.hired === !0, orders = qty(v.orders, 1e7), f = {
    hired,
    line: hired && v.line !== !1,
    shifts: qty(v.shifts, 3),
    paidMeal: qty(v.paidMeal, 1),
    mealCar: qty(v.mealCar, 3),
    rations: qty(v.rations, 3),
    wages: qty(v.wages, 5e8),
    fed: qty(v.fed, 1e8),
    toCamp: qty(v.toCamp, 1e9),
    toStreet: qty(v.toStreet, 1e9),
    dock: campWharfWood43(v.dock, 16),
    car: campWharfWood43(v.car, 16),
    dray: { ...campWharfPerson43(w, campWharfLanding43), task: load.length ? w.task === "shop" ? "shop" : w.task === "street" ? "street" : "rail" : w.task === "collect" ? "collect" : "rest", load },
    orders,
    sold: qty(v.sold, 2e9),
    gross: qty(v.gross, 2e10),
    auto: !!orders && v.auto === !0,
    ticket: null,
    cool: campForestLimit40(v.cool, 32)
  }, t = v.ticket;
  if (!t || !["in", "load", "out"].includes(t.phase)) return f;
  let n = campWharfTerms43(f).size, stock = campWharfWood43(t.stock, n), lift = t.loader || {}, bundle = campWharfWood43(lift.load, Math.min(6, n - stock.length));
  return f.ticket = { phase: t.phase === "out" && stock.length !== n ? "load" : t.phase, p: campForestLimit40(t.p, 1), stock, loader: { ...campWharfPerson43(lift, campWharfLanding43), load: bundle, task: bundle.length ? lift.task === "stow" ? "stow" : "return" : lift.task === "pick" ? "pick" : "idle", lift: bundle.length ? campForestLimit40(lift.lift, 1) : 0 } }, f;
}
function campWharfReady43(g) {
  return !!(g.raft43?.built && g.raft43.produced > 0 && g.forestLine38?.rail);
}
function campWharfHire43(g) {
  let f = g.wharf43;
  return !f || f.hired || !campWharfReady43(g) || g.coins < 28 || g.yard38.stock.meals < 1 ? !1 : (campWharfPierOpen43(g), g.coins -= 28, campYardTakeMeals38(g, 1), f.paidMeal = 1, f.hired = !0, f.line = !0, g.estateCommitted = !0, !0);
}
function campWharfOrder43(g) {
  let f = g.wharf43;
  return !f || f.ticket || !campWharfReady43(g) ? !1 : (campWharfPierOpen43(g), f.ticket = { phase: "in", p: 1, stock: [], loader: { ...campWharfPerson43(null, campWharfLanding43), load: [], task: "idle", lift: 0 } }, f.cool = 0, g.estateCommitted = !0, !0);
}
function campWharfForStreet43(g) {
  let w = g.wharf43?.dray;
  return w?.task === "street" ? w.load.length : 0;
}
function campWharfStreetNeed43(g) {
  let s = g.sloboda42, c = s?.contract;
  if (!c?.active) return 0;
  let held = c.site.length + c.dock.length + c.out.length + (c.carrier.phase === "backDock" ? 0 : c.carrier.load.length);
  return Math.max(0, campStreetNeed42(s) - held);
}
function campWharfDepotNeed43(g) {
  let p = g.pads.get("saw_out"), f = g.wharf43;
  if (!p?.built) return 0;
  let goods = p.stock.filter((id2) => campWoodKinds38.includes(id2)).length, target = Math.max(0, Math.min(32, Math.floor(p.cap * 0.55), p.cap - 2));
  return Math.max(0, Math.min(target - goods, p.cap - p.stock.length - 2) - f.dock.length - f.car.length);
}
function campWharfPay43(g, f) {
  return f.shifts ? (f.shifts--, !0) : g.coins < 2 || !f.rations ? !1 : (g.coins -= 2, f.wages += 2, f.fed++, f.rations--, f.shifts = 3, !0);
}
function campWharfDray43(g, f, dt) {
  if (!f.hired) return;
  let w = f.dray, walk = (dst, speed) => campYardWalk38(g, w, dst, dt, speed, 0.42);
  if (w.walking = !1, w.load.length) {
    if (w.task === "shop") {
      if (walk(campJoineryRack41, 2.71)) {
        let s = g.store44, n = Math.min(w.load.length, campStoreSizes44[s.tier] - s.stock.length);
        n && (s.stock.push(...w.load.splice(0, n)), s.delivered += n, g.estateCommitted = !0), w.task = w.load.length ? "rail" : "rest";
      }
    } else if (w.task === "street") {
      if (!campWharfStreetNeed43(g)) w.task = "rail";
      else if (walk(campSlobodaOffice42, 2.65)) {
        let n = Math.min(w.load.length, campWharfStreetNeed43(g));
        g.sloboda42.contract.site.push(...w.load.splice(0, n)), f.toStreet += n, w.task = w.load.length ? "rail" : "rest", g.estateCommitted = !0;
      }
    } else if (walk(campWharfRailDock43, 2.73)) {
      let n = Math.min(w.load.length, 16 - f.dock.length);
      n > 0 && (f.dock.push(...w.load.splice(0, n)), g.estateCommitted = !0), w.task = w.load.length ? "rail" : "rest";
    }
    return;
  }
  let stock = campRaftCount43(g.raft43.boards), street = campWharfStreetNeed43(g), depot = campWharfDepotNeed43(g), route = campStoreRoute44(g, street, depot);
  if (f.line && stock > 0 && route && (f.rations && g.coins >= 2 || f.shifts)) {
    if (w.task = "collect", walk(campWharfShelf43, 2.88)) {
      let count = Math.min(8, stock, route === "shop" ? campStoreNeed44(g) : street || depot);
      campWharfPay43(g, f) && (w.load = campRaftTakeBoards43(g, count), w.task = route, route !== "street" && (g.store44.lastShop = route === "shop"), g.estateCommitted = !0);
    }
    return;
  }
  w.task = "rest", campYardDistance38(w, campWharfLanding43) > 0.55 && walk(campWharfLanding43, 2.64);
}
function campWharfTrain43(g, stop) {
  let f = g.wharf43;
  if (!f?.hired) return;
  if (stop === "return") {
    let n = Math.min(f.dock.length, 16 - f.car.length);
    n && (f.car.push(...f.dock.splice(0, n)), g.estateCommitted = !0);
    return;
  }
  if (stop === "woods") {
    let n = Math.min(f.mealCar, 3 - f.rations);
    n && (f.mealCar -= n, f.rations += n, g.estateCommitted = !0);
    return;
  }
  if (stop !== "camp") return;
  let depot = g.pads.get("saw_out");
  for (let i = 0; depot?.built && depot.cap - depot.stock.length > 2 && i < f.car.length; )
    campDepotReceive38(g, f.car[i], 1) ? (f.car.splice(i, 1), f.toCamp++, g.estateCommitted = !0) : i++;
  let prepaid = Math.min(f.paidMeal, 3 - f.rations - f.mealCar);
  if (prepaid > 0 && (f.mealCar += prepaid, f.paidMeal -= prepaid, g.estateCommitted = !0), f.line) {
    let n = Math.max(0, Math.min(2 - f.rations - f.mealCar, g.yard38.stock.meals - 2));
    n && (f.mealCar += campYardTakeMeals38(g, n), g.estateCommitted = !0);
  }
}
function campWharfBarge43(g, f, dt) {
  let t = f.ticket;
  if (!t) {
    f.cool = Math.max(0, f.cool - dt), !f.cool && f.auto && campWharfOrder43(g);
    return;
  }
  let offer = campWharfTerms43(f);
  if (t.phase === "in") {
    t.p = Math.max(0, t.p - dt / 16), t.p || (t.phase = "load", g.estateCommitted = !0);
    return;
  }
  if (t.phase === "out") {
    let hand = t.loader;
    if (hand.walking = !1, campYardDistance38(hand, campWharfLanding43) > 0.4 && campYardWalk38(g, hand, campWharfLanding43, dt, 2.29, 0.33), t.p = Math.min(1, t.p + dt / 19), t.p < 1) return;
    f.sold += t.stock.length, f.gross += offer.price, f.orders++, f.ticket = null, f.cool = 25, campMarketCredit41(g, offer.price), g.estateCommitted = !0;
    return;
  }
  let w = t.loader;
  if (w.walking = !1, w.load.length) {
    if (campWharfMoor43(g, w, dt)) {
      if (w.task = "stow", w.lift = Math.min(1, (w.lift || 0) + dt / campWharfLiftTime43), w.lift < 1) return;
      w.lift = 0, t.stock.push(...w.load.splice(0)), w.task = "idle", t.stock.length === offer.size && (t.phase = "out", t.p = 0), g.estateCommitted = !0;
    }
    return;
  }
  let surplus = campRaftCount43(g.raft43.boards) - 6;
  surplus > 0 ? (w.task = "pick", campYardWalk38(g, w, campWharfShelf43, dt, 2.34, 0.37) && (w.load = campRaftTakeBoards43(g, Math.min(6, surplus, offer.size - t.stock.length)), w.task = "return", g.estateCommitted = !0)) : (w.task = "idle", campYardDistance38(w, campWharfLanding43) > 0.55 && campYardWalk38(g, w, campWharfLanding43, dt, 2.04, 0.36));
}
function campWharfTick43(g, dt) {
  !g.wharf43 || !campWharfReady43(g) || !(dt > 0) || (campWharfDray43(g, g.wharf43, dt), campWharfBarge43(g, g.wharf43, dt));
}
var campWharfTints43 = campWoodSwatches38.map((v) => new lt(v));
function campWharfStack43(n, width, length, columns, thick) {
  let b = new CampTimberBatch(), w = width / columns;
  for (let i = 0; i < n; i++) {
    let row = Math.floor(i / columns), x = (i % columns - (columns - 1) / 2) * w;
    b.box(x, (row + 0.5) * thick, (i * 11 % 5 - 2) * 0.01, w * 0.935, thick * 0.93, length * (0.985 + i % 4 * 5e-3), "#ffffff");
  }
  let m = b.mesh("Sawn boards · individual species"), color = m.geometry.attributes.color, shades = color.array.slice();
  return m.geometry.setDrawRange(0, 0), m.userData.wood = "", { m, set(stock) {
    let k = stock.join("|");
    if (m.visible = !!stock.length, k !== m.userData.wood) {
      m.userData.wood = k, m.geometry.setDrawRange(0, Math.min(n, stock.length) * 36);
      for (let i = 0; i < Math.min(stock.length, n); i++) {
        let tint = campWharfTints43[campWoodKinds38.indexOf(stock[i])] || campWharfTints43[0];
        for (let v = i * 108; v < (i + 1) * 108; v += 3) {
          let shade = shades[v];
          color.array[v] = tint.r * shade, color.array[v + 1] = tint.g * shade, color.array[v + 2] = tint.b * shade;
        }
      }
      color.needsUpdate = !0;
    }
  } };
}
function campWharfShed43() {
  let b = new CampTimberBatch(), wood = "#906f50", paint = "#557875", rope = "#b59b70";
  for (let i = 0; i < 13; i++) b.box(-46.63, 0.205, -70.5 + i * 0.207, 2.36, 0.105, 0.197, i % 3 ? "#b99a70" : "#a88864");
  for (let x of [-47.66, -45.76]) for (let z of [-70.51, -68.13])
    campCookRod35(b, [x, -0.24, z], [x, 0.41, z], 0.085, 0.068, wood, 8), campCookRod35(b, [x, 0.32, z], [x, 0.35, z], 0.09, 0.088, rope, 8);
  for (let x of [-46.52, -45.39]) for (let z of [-69.92, -67.95]) b.box(x, 0.93, z, 0.078, 1.71, 0.085, wood);
  for (let i = 0; i < 9; i++) {
    let z = -70.11 + i * 0.265, q = z + 0.263;
    for (let side of [-1, 1]) b.quad([-45.96, 2.12, z], [-45.96, 2.12, q], [-45.96 + side * 0.8, 1.75, q], [-45.96 + side * 0.8, 1.75, z], (i + 1) % 3 ? paint : "#6a8780");
  }
  b.box(-45.96, 2.12, -68.91, 0.082, 0.073, 2.43, "#a8ada0");
  for (let x of [-46.5, -45.4]) campCookRod35(b, [x, 1.35, -69.94], [x, 1.75, -69.54], 0.037, 0.036, wood, 5);
  b.box(-45.89, 0.72, -68.06, 0.96, 0.085, 0.53, "#ad8b5e");
  for (let x of [-46.29, -45.52]) b.box(x, 0.45, -68.06, 0.077, 0.55, 0.4, wood);
  b.box(-45.77, 0.775, -68.09, 0.29, 0.041, 0.21, "#f0ddb8");
  for (let i = 0; i < 5; i++) b.box(-45.44 + i * 0.119, 0.205 - i * 0.036, -69.58, 0.129, 0.102, 1.19, i % 2 ? "#bd9d74" : "#a78962");
  campCookRod35(b, [-47.75, 0.31, -70.46], [-47.75, 0.31, -68.18], 0.074, 0.068, "#81694f", 8);
  for (let zz of [-70.2, -68.53]) campCookRod35(b, [-47.76, 0.48, zz], [-47.77, 0.092, zz], 0.064, 0.079, "#7d7a60", 8);
  b.box(-47.63, 0.47, -70.29, 0.29, 0.46, 0.28, "#8d7657"), campCookRod35(b, [-47.63, 0.33, -70.29], [-47.63, 2.53, -70.29], 0.108, 0.086, "#a28862", 9);
  for (let y of [0.59, 1.95, 2.42]) campCookRod35(b, [-47.63, y, -70.29], [-47.63, y + 0.056, -70.29], 0.113, 0.111, "#64736c", 9);
  return b.mesh("Lower river · shipping wharf");
}
function campWharfHoist43(stage) {
  let jib = new CampTimberBatch(), rope = new CampTimberBatch(), bridle = new CampTimberBatch();
  campCookRod35(jib, [0, 2.41, -0.23], [0, 2.41, 2.2], 0.076, 0.066, "#a98c62", 8), campCookRod35(jib, [0, 1.92, 0.01], [0, 2.41, 0.93], 0.058, 0.054, "#8f7556", 7), campCookRod35(jib, [0, 2.52, 0], [0, 2.48, 2.1], 0.013, 0.014, "#716d56", 5);
  let boom = jib.mesh("Wharf derrick · swinging jib");
  boom.position.set(-47.63, 0, -70.29), rope.box(0, 0.5, 0, 0.025, 1, 0.025, "#897b5f");
  let cable = rope.mesh("Wharf derrick · fall");
  for (let s of [-1, 1]) campCookRod35(bridle, [0, 0, s * 0.62], [0, 0.305, 0], 0.018, 0.016, "#bba57f", 6);
  campCookRod35(bridle, [0, 0.285, 0], [0, 0.39, 0], 0.027, 0.024, "#66716b", 7);
  let sling = bridle.mesh("Wharf derrick · board sling"), planks = Array.from({ length: 6 }, () => {
    let b = campWharfStack43(1, 0.17625, 2.17, 1, 0.064);
    return b.m.name = "Wharf · suspended board", b.m.visible = !1, b;
  });
  return stage.scene.add(boom, cable, sling, ...planks.map((b) => b.m)), { boom, cable, sling, planks, x: -47.425, y: 1.17, z: -69.59, yaw: 0 };
}
function campWharfDeckHeight43(p) {
  return campWharfOnDeck43(p) ? 0.258 : p.x > -45.45 && p.x < -44.92 && Math.abs(p.z + 69.58) < 0.6 ? 0.049 + 0.209 * (-44.92 - p.x) / 0.53 : 0.049;
}
function campWharfHull43() {
  let b = new CampTimberBatch(), root = new rt(), stations = [[-2.58, 0.15], [-2.27, 0.76], [-1.6, 0.94], [1.57, 0.94], [2.15, 0.72], [2.55, 0.12]];
  for (let j = 1; j < stations.length; j++) {
    let [a, u] = stations[j - 1], [z, v] = stations[j];
    for (let side of [-1, 1]) {
      let at = (d, w, y) => [side * w * (0.72 + 0.28 * y / 0.55), y, d];
      for (let [lo2, hi2, col] of [[-0.09, 0.22, "#52605a"], [0.22, 0.4, "#608175"], [0.4, 0.52, "#8e6249"], [0.52, 0.565, "#d1ab75"]])
        b.quad(at(a, u, lo2), at(z, v, lo2), at(z, v, hi2), at(a, u, hi2), col);
      b.quad([side * u * 0.945, 0.445, a], [side * v * 0.945, 0.445, z], [0, 0.445, z], [0, 0.445, a], j % 2 ? "#a88a64" : "#b0946d");
    }
  }
  for (let x of [-0.83, 0.83])
    b.box(x, 0.66, -0.22, 0.072, 0.37, 0.075, "#957958"), b.box(x, 0.66, 1.22, 0.072, 0.37, 0.075, "#957958");
  b.box(0, 0.7, -1.31, 1.15, 0.52, 0.88, "#78918a"), b.box(0, 1.12, -1.31, 1.09, 0.4, 0.84, "#d3bd96"), b.box(0, 1.17, -0.88, 0.85, 0.19, 0.03, "#607876");
  for (let x of [-0.544, 0.544]) b.box(x, 1.16, -1.31, 0.026, 0.2, 0.52, "#526e6c");
  b.box(0, 1.17, -0.858, 0.044, 0.24, 0.047, "#d4b68d"), campCookRod35(b, [0.34, 0.455, -1.98], [0.34, 0.94, -1.98], 0.045, 0.041, "#6d6960", 7), campCookRod35(b, [0.34, 0.93, -1.98], [0.12, 1.02, -1.88], 0.03, 0.027, "#9b8255", 6), b.box(0, 1.375, -1.3, 1.34, 0.091, 1.04, "#5d746b"), campCookRod35(b, [-0.37, 1.36, -1.47], [-0.37, 1.66, -1.47], 0.075, 0.067, "#5b5952", 9);
  for (let x of [-0.39, 0.39]) campCookRod35(b, [x, 0.46, 1.96], [x, 0.64, 1.96], 0.052, 0.057, "#626760", 7);
  for (let j = 0; j < 4; j++) {
    let x = (j - 1.5) * 0.28;
    campCookRod35(b, [x, 0.46, -2.02], [x, 0.71, -2.02], 0.026, 0.027, "#977d5d", 5);
  }
  campCookRod35(b, [-0.54, 0.72, -2.02], [0.54, 0.72, -2.02], 0.033, 0.031, "#b59772", 6);
  let hull = b.mesh("River scow · hull and wheelhouse");
  root.add(hull);
  let stack = campWharfStack43(128, 1.41, 2.17, 8, 0.064);
  stack.m.position.set(0, 0.459, 0.41), root.add(stack.m);
  let spray = new CampTimberBatch();
  for (let side of [-1, 1]) for (let i = 0; i < 4; i++) {
    let z = -2.37 - i * 0.33, x = side * (0.27 + i * 0.21);
    spray.quad([x, 0.022, z], [x + side * 0.095, 0.023, z + 0.07], [x + side * 0.3, 0.022, z - 0.31], [x + side * 0.26, 0.021, z - 0.32], i % 2 ? "#a4c1b1" : "#b2c9b3");
  }
  let wake = spray.mesh("River scow · stern wake");
  return wake.castShadow = wake.receiveShadow = !1, root.add(wake), root.name = "Lower river · timber barge", { root, stack, wake };
}
var campWharfCourse43 = campWharfChannel43.reduce((out, pos, i, all) => (i && out.push(out[i - 1] + Math.hypot(pos[0] - all[i - 1][0], pos[1] - all[i - 1][1])), out), [0]);
function campWharfPoint43(p) {
  let ds2 = campWharfCourse43, d = p * ds2.at(-1), i = 1;
  for (; i < ds2.length - 1 && ds2[i] < d; ) i++;
  let a = campWharfChannel43[i - 1], b = campWharfChannel43[i], t = (d - ds2[i - 1]) / (ds2[i] - ds2[i - 1]);
  return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, rot: Math.atan2(b[0] - a[0], b[1] - a[1]) };
}
function campWharfRailView43(view, g, move) {
  let f = g.wharf43;
  if (!f?.hired || !g.forestLine38?.rail) return;
  if (!view.wharfCar43) {
    let c = campMarketWagon40();
    c.root.remove(c.load), c.load.geometry.dispose(), c.load.material.dispose(), c.planks = campWharfStack43(16, 0.98, 1.77, 4, 0.075), c.planks.m.position.y = 0.565, c.root.add(c.planks.m), c.root.name = "Mill · plank flatcar", view.wharfCar43 = c;
  }
  let v = view.wharfCar43;
  v.root.parent !== view.vehicle && view.vehicle.add(v.root), move(v, view.benchVan41 ? -10.49 : view.marketCar40 ? -8.13 : -5.8), v.planks.set(f.car);
}
var CampWharfView43 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, stage.wharfView43 = this, this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.people = /* @__PURE__ */ new Map(), stage.extraUpdates.push(() => {
      if (!g.wharfPier43 || g.passenger39?.aboard || HarborLogic.sailing(g)) return;
      let h = campWharfDeckHeight43(g.world.hero);
      h > 0.05 && (stage.hero.root.position.y = h);
    });
  }
  near(p, n = 31) {
    let h = this.g.world.hero;
    return (p.x - h.x) ** 2 + (p.z - h.z) ** 2 < n * n;
  }
  person(id2, p, hold, y = 0.049) {
    if (!this.near(p)) return;
    let v = this.people.get(id2);
    if (v || (v = {}, this.people.set(id2, v)), !v.c) {
      if (!v.wait && !(v.retry > performance.now())) {
        v.wait = !0;
        let look = campMerchantLook40(id2 === "driver" ? "clerk" : "boards");
        Xe(look.key).then((asset) => {
          v.c = new _n(asset, { ...look.palette, Vest: id2 === "driver" ? "#817453" : "#687978", Hat: id2 === "stevedore" ? "#495f57" : "#927958", ...id2 === "stevedore" ? { Shirt: "#d5b98a" } : {} }, look.height, !1, { hide: look.hide });
          let c3 = v.c;
          c3.root.name = "Wharf · " + id2, c3.root.visible = !1, this.stage.scene.add(c3.root), id2 === "stevedore" && (v.pack = campWharfStack43(6, 1.41 * 3 / 8, 2.17, 3, 0.064), v.pack.m.position.set(0, 0.637, 0.226), v.pack.m.rotation.y = Math.PI / 2, c3.root.add(v.pack.m));
        }).catch(() => v.retry = performance.now() + 4e3).finally(() => v.wait = !1);
      }
      return;
    }
    let c = v.c;
    c.root.position.set(p.x, y, p.z), c.root.rotation.y = p.rot || 0, c.root.visible = !0;
    let carry = hold?.length;
    c.play(p.walking ? carry && c.has("Walk_Carry") ? "Walk_Carry" : "Walk" : p.task === "stow" && c.has("Interact") ? "Interact" : "Idle", 0.17), c.mixer.update(this.dt), v.pack && (v.pack.set(hold || []), v.pack.m.visible = !!carry && p.task !== "stow");
  }
  rig(t, near) {
    !this.hoist && near && (this.hoist = campWharfHoist43(this.stage));
    let h = this.hoist;
    if (!h) return;
    for (let m of [h.boom, h.cable, h.sling]) m.visible = near;
    let active = near && t?.phase === "load" && t.loader.task === "stow" && this.boat?.root.visible, hx2 = -47.425, hy = 1.17, hz = -69.59, yaw = 0;
    if (active) {
      let p = t.loader, boat = this.boat.root, blend2 = Math.min(1, Math.max(0, (p.lift - 0.17) / 0.66)), mix = blend2 * blend2 * (3 - 2 * blend2), raise = Math.min(1, p.lift / 0.2), lower = Math.min(1, (1 - p.lift) / 0.2), turn = boat.rotation.y * mix, sx2 = 0, sy = 0, sz = 0;
      for (let i = 0; i < h.planks.length; i++) {
        let a = h.planks[i], m = a.m;
        if (i >= p.load.length) {
          m.visible = !1;
          continue;
        }
        m.userData.wood !== p.load[i] && a.set([p.load[i]]);
        let idx = t.stock.length + i, dx2 = (idx % 8 - 3.5) * 1.41 / 8, dz = 0.41 + (idx * 11 % 5 - 2) * 0.01, dest = this.boardAt || (this.boardAt = boat.position.clone());
        dest.set(dx2, 0.459 + Math.floor(idx / 8) * 0.064, dz), boat.localToWorld(dest);
        let gripX = p.x - 0.226 + (i % 3 - 1) * 1.41 / 8, gripZ = p.z + (i * 11 % 5 - 2) * 0.01, fromY = 0.258 + 0.637 + Math.floor(i / 3) * 0.064, high = Math.max(fromY, dest.y) + 0.24;
        m.position.set(gripX + (dest.x - gripX) * mix, fromY + (high - fromY) * raise - (high - dest.y) * (1 - lower), gripZ + (dest.z - gripZ) * mix), m.rotation.set(0, turn, boat.rotation.z * mix), m.visible = !0, sx2 += m.position.x, sy = Math.max(sy, m.position.y + 0.065), sz += m.position.z;
      }
      hx2 = sx2 / p.load.length, hz = sz / p.load.length, hy = sy + 0.39, yaw = turn;
    } else for (let a of h.planks) a.m.visible = !1;
    let blend = active ? 1 : Math.min(1, this.dt * 3.1);
    h.x += (hx2 - h.x) * blend, h.y += (hy - h.y) * blend, h.z += (hz - h.z) * blend, h.yaw += (yaw - h.yaw) * blend, h.boom.rotation.y = Math.atan2(h.x - h.boom.position.x, h.z - h.boom.position.z), h.cable.position.set(h.x, h.y, h.z), h.cable.scale.y = Math.max(0.04, 2.4 - h.y), h.sling.position.set(h.x, h.y - 0.39, h.z), h.sling.rotation.y = h.yaw;
  }
  tick() {
    let g = this.g, f = g.wharf43;
    if (!f) return;
    this.dt = Math.max(0, Math.min(0.18, g.time - (this.last ?? g.time))), this.last = g.time;
    for (let v of this.people.values()) v.c && (v.c.root.visible = !1);
    if (!(f.hired || f.ticket || f.orders)) return;
    if (!this.shed && this.near(campWharfLanding43, 35) && (this.shed = campWharfShed43(), this.stage.scene.add(this.shed)), this.shed && (this.shed.visible = this.near(campWharfLanding43, 38)), f.hired) {
      this.person("driver", f.dray, null);
      let show = this.near(f.dray);
      if (show && !this.cart) {
        let c = campForestCart40();
        c.rows.forEach((m) => m.visible = !1), c.wood = campWharfStack43(8, 0.86, 1.59, 4, 0.079), c.wood.m.position.y = 0.46, c.root.add(c.wood.m), this.stage.scene.add(c.root), c.root.name = "Wharf · supply cart", this.cart = c;
      }
      if (this.cart) {
        let c = this.cart, p = f.dray, r = p.rot || 0;
        c.root.visible = show, show && (c.root.position.set(p.x - 0.91 * Math.sin(r), 0.048, p.z - 0.91 * Math.cos(r)), c.root.rotation.y = r, c.wood.set(p.load), p.walking && c.wheels.forEach((m) => m.rotation.x -= this.dt * 7));
      }
      !this.stock && f.dock.length && this.near(campWharfRailDock43) && (this.stock = campWharfStack43(16, 1.06, 1.67, 4, 0.075), this.stock.m.position.set(2.04, 0.062, -59.12), this.stage.scene.add(this.stock.m)), this.stock && (this.stock.set(f.dock), this.stock.m.visible = !!f.dock.length && this.near(campWharfRailDock43));
    }
    let t = f.ticket, hand = t && t.phase !== "in" ? t.loader : campWharfLanding43;
    if (this.person("stevedore", hand, hand.load, campWharfDeckHeight43(hand)), t) {
      let point = campWharfPoint43(t.p), show = this.near(point, 37);
      if (!this.boat && show && (this.boat = campWharfHull43(), this.stage.scene.add(this.boat.root)), this.boat) {
        let b = this.boat, riding = t.phase !== "load", quiet = this.quiet.matches;
        if (b.root.visible = show, show) {
          b.root.position.set(point.x, 0.094 + (quiet ? 0 : 0.019 * Math.sin(g.time * 1.56)), point.z), b.root.rotation.y = point.rot, b.root.rotation.z = quiet ? 0 : 9e-3 * Math.sin(g.time * 1.16);
          let r = point.rot, dx2 = 0.03, dz = -1.99;
          this.person("skipper", { x: point.x + dx2 * Math.cos(r) + dz * Math.sin(r), z: point.z - dx2 * Math.sin(r) + dz * Math.cos(r), rot: r + 0.36 }, null, b.root.position.y + 0.446), b.stack.set(t.stock), b.wake.visible = riding && !quiet, b.wake.rotation.y = t.phase === "in" ? Math.PI : 0, b.wake.scale.setScalar(0.94 + 0.05 * Math.sin(g.time * 2.54));
        }
      }
    } else this.boat && (this.boat.root.visible = !1);
    this.rig(t, !!this.shed?.visible);
  }
};
function campWharfDesk43(box, g, hud, save) {
  let w = estateWords;
  box.innerHTML = '<details class="wh43"><summary><strong></strong><small></small></summary><p class="wh43-line" role="status"></p><button type="button" data-wh43="driver"></button><div class="wh43-order"><b></b><span></span></div><p class="wh43-volume"></p><progress></progress><p class="wh43-sale" role="status"></p><div class="wh43-buttons"><button type="button" data-wh43="book"></button><button type="button" data-wh43="auto"></button></div></details>';
  let q = (k) => box.querySelector(k), text = (node, str) => {
    node.textContent !== str && (node.textContent = str);
  }, driver = q("[data-wh43=driver]"), book = q("[data-wh43=book]"), auto = q("[data-wh43=auto]"), number = new Intl.NumberFormat(w("ru", "en")), draw = () => {
    let f = g.wharf43;
    if (!f || (box.hidden = !campWharfReady43(g), box.hidden)) return;
    let t = f.ticket, cart = f.dray, offer = campWharfTerms43(f), progress = q("progress"), n = t?.stock.length || 0;
    text(q("strong"), w("Извоз и речные заказы", "Haulage and river trade")), text(q("summary small"), t ? n + "/" + offer.size : f.hired ? w("Извозчик", "Carter") : w("Открыть", "Open"));
    let line = f.hired ? cart.load.length ? (cart.task === "shop" ? w("К столяру · ", "To the joiner · ") : cart.task === "street" ? w("На стройку · ", "To the builders · ") : w("На платформу · ", "To the train · ")) + cart.load.length : f.car.length ? w("В вагоне до склада · ", "On the train to camp · ") + f.car.length : f.dock.length ? w("На платформе разъезда · ", "At the junction platform · ") + f.dock.length : f.line ? !f.shifts && !(f.rations && g.coins >= 2) ? w("Смена ждёт обед и 2 монеты. Обед приходит поездом.", "A shift needs two coins and a lunch from the camp train.") : campWharfStreetNeed43(g) || campWharfDepotNeed43(g) || campStoreNeed44(g) ? w("Извозчик заберёт следующую партию у пилы.", "The carter will collect the next load at the saw.") : w("На складах и стройке достаточно досок.", "The stockrooms and builders have enough planks.") : w("Новые рейсы приостановлены.", "New supply runs are paused.") : w("Извозчик снабжает стройку, столяра и склад лагеря. В лагерь доски едут поездом.", "The carter supplies the builders, joiner and camp depot. Planks reach camp by rail.");
    text(q(".wh43-line"), line), text(driver, f.hired ? f.line ? w("Приостановить извоз", "Pause haulage") : w("Возобновить извоз", "Resume haulage") : w("Нанять извозчика · 28 мон. и обед", "Hire carter · 28 coins and lunch")), driver.disabled = !f.hired && (g.coins < 28 || g.yard38.stock.meals < 1), driver.setAttribute("aria-pressed", String(f.hired && f.line)), text(q(".wh43-order b"), w("Заказ речника", "Boatman’s order"));
    let unit = offer.size === 32 || offer.size === 64 ? " доски · " : " досок · ";
    text(q(".wh43-order span"), offer.size + w(unit, " planks · ") + number.format(offer.price) + w(" мон.", " coins"));
    let volume = q(".wh43-volume");
    if (volume.hidden = !f.orders, f.orders) {
      let lifetime = number.format(f.sold), next = offer.nextVolume ? number.format(offer.nextVolume) : null;
      text(volume, next ? w(
        "Продано " + lifetime + " из " + next + " досок. Затем речники платят на монету больше за каждую доску.",
        lifetime + " of " + next + " planks sold. Reach this total to earn one more coin per plank."
      ) : w("Всего отгружено досок — " + lifetime + ". Надбавка за объём — 2 монеты за доску.", lifetime + " planks sold. The river trade pays 2 extra coins per plank."));
    }
    progress.hidden = !t, t && (progress.max = offer.size, progress.value = n);
    let sale = t ? t.phase === "in" ? w("Порожняя баржа подходит к причалу.", "The empty barge is approaching.") : t.phase === "out" ? w("Груз идёт вниз по реке. Расчёт после доставки.", "The cargo is heading downstream. Payment follows delivery.") : t.loader.load.length ? w("Грузчик несёт к борту доски · ", "The loader is bringing planks aboard · ") + t.loader.load.length : w("На борту · ", "Loaded aboard · ") + n + "/" + offer.size + (campRaftCount43(g.raft43.boards) <= 6 ? w(". Ждём доски сверх запаса.", ". Waiting for surplus planks.") : "") : w("Берут доски любой породы. На полке остаются шесть для хозяйства.", "Any species is accepted. Six planks stay at the mill.");
    text(q(".wh43-sale"), sale), book.hidden = !!t || f.auto, text(book, w("Вызвать баржу", "Call a barge")), auto.hidden = !f.orders, text(auto, f.auto ? w("Остановить новые заказы", "Pause new orders") : w("Принимать следующие", "Accept future orders")), auto.setAttribute("aria-pressed", String(f.auto));
  };
  return driver.onclick = () => {
    let f = g.wharf43;
    if (f.hired)
      f.line = !f.line, g.estateCommitted = !0;
    else if (!campWharfHire43(g)) return;
    save(), draw();
  }, book.onclick = () => {
    campWharfOrder43(g) && (save(), draw());
  }, auto.onclick = () => {
    let f = g.wharf43;
    f.orders && (f.auto = !f.auto, g.estateCommitted = !0, save(), draw());
  }, draw(), draw;
}
var campInnRooms44 = [-26.5, -29.2, -31.9].map((x) => ({ x, z: -71.1 })), campInnDoor44 = { x: -26.5, z: -69.25 }, campInnShop44 = { x: -27.78, z: -95.39 }, campInnCosts44 = [{ coins: 42, kits: 1, guests: 0 }, { coins: 78, kits: 2, guests: 1 }, { coins: 124, kits: 3, guests: 4 }], campInnSeats44 = campInnRooms44.map((p) => ({ x: p.x + 0.29, z: -68.55, rot: Math.PI })), campInnThreshold44 = campInnRooms44.map((p) => ({ x: p.x, z: -69.72, rot: Math.PI })), campInnPaths44 = {
  town: [{ x: 3.06, z: -57.3 }, { x: 2.35, z: -57.52 }, { x: 1.85, z: -58 }],
  camp: [{ x: 2.53, z: -12.86 }, { x: 2.73, z: -13.52 }, { x: 3.24, z: -13.92 }],
  gate: [{ x: 6.31, z: 1.72 }, { x: 5.59, z: 1.78 }, { x: 5.68, z: 2.48 }],
  supper: campInnSeats44,
  rooms: campInnThreshold44
}, campInnPhases44 = ["out", "waitCamp", "rideNorth", "toInn", "supper", "toRoom", "stay", "back", "waitTown", "rideHome", "home"], campInnRate44 = 38, campInnSmokePrice44 = 26;
function campInnSpecialOpen44(g) {
  return g.inn44?.rooms >= 2 && g.isBuilt("lodge") && !!g.pads.get("lodge_out")?.built;
}
function campInnSpecialFree44(g) {
  if (!campInnSpecialOpen44(g)) return 0;
  let pad = g.pads.get("lodge_out"), id2 = "meat_smoked", held = Math.max(0, campRiverHeld(g, id2) - g.bagCount(id2));
  return Math.max(0, Math.min(campOrderSpare(g, pad, id2), CampStock.forSale(g, pad, id2, !0)) - held - 2);
}
function campInnSpecialToggle44(g) {
  return campInnSpecialOpen44(g) ? (g.inn44.special = !g.inn44.special, g.estateCommitted = !0, !0) : !1;
}
function campInnPackSmoked44(g, t) {
  if (!g.inn44.special) return;
  let n = Math.min(t.size, campInnSpecialFree44(g));
  if (!n) return;
  let pad = g.pads.get("lodge_out");
  for (let i = 0; i < n; i++) pad.stock.splice(pad.stock.lastIndexOf("meat_smoked"), 1);
  t.smoked = n;
}
function campInnRestore44(raw) {
  let r = raw || {}, q = campMarketQty40, rooms = q(r.rooms, 3), host = rooms > 0 && r.host === !0, w = r.h || {}, state = {
    rooms,
    installed: q(r.installed, 6),
    host,
    h: { ...campMarketPerson40(w, campInnDoor44), load: 0, phase: "home", walking: !1 },
    credit: host ? q(r.credit, 1) : 0,
    auto: host && r.stays > 0 && r.auto === !0,
    stays: q(r.stays, 1e8),
    guests: q(r.guests, 3e8),
    gross: q(r.gross, 2e10),
    fed: q(r.fed, 3e8),
    wages: q(r.wages, 2e8),
    hostFed: q(r.hostFed, 1e8),
    cool: campForestLimit40(r.cool, 35),
    fit: null,
    trip: null
  };
  state.special = rooms >= 2 && r.special === !0, state.smokedServed = q(r.smokedServed, 3e8), state.smokedGross = q(r.smokedGross, 1e10);
  let c = campInnCosts44[rooms], f = r.fit;
  if (c && f && f.level === rooms + 1) {
    let placed = q(f.placed, c.kits), hand = q(f.hand, Math.min(1, c.kits - placed)), load = host ? q(w.load, Math.min(1, c.kits - placed - hand)) : 0;
    state.fit = { level: rooms + 1, need: c.kits, placed, hand, left: placed === c.kits ? campForestLimit40(f.left, 3.4) : 3.4 }, state.h.load = load, state.h.phase = load ? "carry" : placed === c.kits ? "fit" : w.phase === "collect" ? "collect" : "home";
  }
  let t = r.trip;
  if (rooms && t && campInnPhases44.includes(t.phase)) {
    let size = Math.max(1, q(t.size, rooms)), phase = t.phase;
    state.trip = { phase, size, food: q(t.food, size), smoked: ["rideNorth", "toInn", "supper"].includes(phase) ? q(t.smoked, size) : 0, servedSmoked: ["toRoom", "stay", "back", "waitTown", "rideHome", "home"].includes(phase) ? q(t.servedSmoked, size) : 0, left: campForestLimit40(t.left, 22), people: Array.from({ length: size }, (_, i) => {
      let p = t.people?.[i];
      return { ...campMarketPerson40(p, campInnPaths44.gate[i]), arrived: p?.arrived === !0, walking: !1, corner: q(p?.corner, 3) };
    }) };
  }
  return state;
}
function campInnOpen44(g) {
  return !!(campSlobodaReady42(g) && g.joinery41?.built && (g.joinery41.made > 0 || g.inn44?.rooms || g.inn44?.fit));
}
function campInnGround44(g) {
  let s = g.inn44;
  if (!(!s || !campInnOpen44(g)))
    for (let i = g.innSolids44 || 0; i < s.rooms; i++) {
      let p = campInnRooms44[i];
      g.world.addObstacle({ x: p.x, z: p.z, r: 1.02, inn44: !0 }), g.innSolids44 = i + 1, g.workers.estateNavKey = null;
    }
}
function campInnKits44(g) {
  return Math.max(0, (g.joinery41?.ready || 0) - (g.breadFair42?.setup === "order" ? 1 : 0));
}
function campInnReserve44(g) {
  let s = g.inn44, f = s?.fit;
  return f && f.placed + f.hand + s.h.load < f.need ? 1 : 0;
}
function campInnTarget44(g) {
  let s = g.inn44;
  if (!s || !campInnOpen44(g)) return null;
  let f = s.fit;
  if (f)
    return f.hand || f.placed + s.h.load >= f.need ? { ...campInnDoor44, kind: "door" } : { ...campInnShop44, kind: "shop" };
  let c = campInnCosts44[s.rooms];
  return c && s.guests >= c.guests ? { ...campInnDoor44, kind: "site" } : null;
}
function campInnJob44(g) {
  let s = g.inn44, c = s && campInnCosts44[s.rooms];
  return !s || !c || !campInnOpen44(g) || s.fit || !campSlobodaNear42(g, campInnDoor44, 1.25) || g.coins < c.coins || s.guests < c.guests ? !1 : (g.coins -= c.coins, s.fit = { level: s.rooms + 1, need: c.kits, placed: 0, hand: 0, left: 3.4 }, g.estateCommitted = !0, !0);
}
function campInnHire44(g) {
  let s = g.inn44;
  return !s?.stays || s.host || !campSlobodaNear42(g, campInnDoor44, 1.25) || g.coins < 36 || g.yard38.stock.meals < 1 ? !1 : (g.coins -= 36, campYardTakeMeals38(g, 1), s.host = !0, s.credit = 1, g.estateCommitted = !0, !0);
}
function campInnBook44(g) {
  let s = g.inn44;
  return !s?.rooms || s.trip || !campInnOpen44(g) ? !1 : (s.trip = { phase: "out", size: s.rooms, people: campInnPaths44.gate.slice(0, s.rooms).map((p) => ({ ...p, rot: -2.9, arrived: !1, walking: !1 })), food: 0, smoked: 0, servedSmoked: 0, left: 0 }, s.cool = 0, g.estateCommitted = !0, !0);
}
function campInnAuto44(g) {
  let s = g.inn44;
  return !s?.stays || !s.host ? !1 : (s.auto = !s.auto, g.estateCommitted = !0, !0);
}
function campInnWalk44(g, p, goal, dt, speed) {
  let dx2 = goal.x - p.x, dz = goal.z - p.z, d = Math.hypot(dx2, dz);
  if (d < 0.045)
    return p.walking = !1, !0;
  if (d < 1.05) {
    let n = Math.min(dt * speed, d);
    return p.x += dx2 * n / d, p.z += dz * n / d, p.rot = Math.atan2(dx2, dz), p.walking = n > 0, n === d;
  }
  return campYardWalk38(g, p, goal, dt, speed, 0.4) ? campYardDistance38(p, goal) < 0.05 : !1;
}
function campInnFit44(g, s, dt, away) {
  let f = s.fit, w = s.h;
  w.walking = !1, !(!f || (f.hand ? !away && campSlobodaNear42(g, campInnDoor44, 1.16) && (f.hand = 0, f.placed++, g.estateCommitted = !0) : !away && f.placed + w.load < f.need && campInnKits44(g) && campSlobodaNear42(g, campInnShop44, 1.16) && (campJoineryTakeKit50(g), f.hand = 1, g.estateCommitted = !0), s.host && w.load ? (w.phase = "carry", campYardWalk38(g, w, campInnDoor44, dt, 2.24, 0.42) && (f.placed++, w.load = 0, w.phase = "home", g.estateCommitted = !0)) : s.host && f.placed + f.hand < f.need && campInnKits44(g) && (w.phase = "collect", campYardWalk38(g, w, campInnShop44, dt, 2.46, 0.43) && (campJoineryTakeKit50(g), w.load = 1, w.phase = "carry", g.estateCommitted = !0)), f.placed !== f.need) || !(s.host ? campYardWalk38(g, w, campInnDoor44, dt, 2.3, 0.43) : !away && campSlobodaNear42(g, campInnDoor44, 1.25))) && (s.host && (w.phase = "fit", w.rot = Math.PI, w.walking = !1), f.left = Math.max(0, f.left - dt), f.left === 0 && (s.rooms = f.level, s.installed += f.need, s.fit = null, w.phase = "home", campInnGround44(g), g.estateCommitted = !0));
}
function campInnPhase44(g, t, phase, arrival) {
  t.phase = phase;
  for (let [i, p] of t.people.entries())
    arrival && Object.assign(p, campInnPaths44[arrival][i]), p.arrived = !1, p.walking = !1, p.corner = 0, delete p._path, delete p._nav;
  g.estateCommitted = !0;
}
function campInnRail44(g, stop) {
  let s = g.inn44, t = s?.trip;
  if (t)
    if (stop === "camp" && t.phase === "waitCamp") {
      let staff = s.host ? 1 : 0, paid = staff && s.credit ? 1 : 0, meals = t.size + staff - paid;
      if (g.yard38.stock.meals < meals + (s.auto ? 2 : 0) || staff && g.coins < 2) return;
      campYardTakeMeals38(g, meals), t.food = t.size, campInnPackSmoked44(g, t), staff && (g.coins -= 2, s.wages += 2, s.hostFed++, s.credit -= paid), campInnPhase44(g, t, "rideNorth");
    } else stop === "woods" && t.phase === "rideNorth" ? campInnPhase44(g, t, "toInn", "town") : stop === "return" && t.phase === "waitTown" ? campInnPhase44(g, t, "rideHome") : stop === "camp" && t.phase === "rideHome" && campInnPhase44(g, t, "home", "camp");
}
function campInnPassTable44(g, p, i, phase, dt) {
  let x = campInnRooms44[i].x - 0.43, zs2 = phase === "toRoom" ? [-68.54, -69.13, -69.72] : [-69.72, -69.13, -68.54], k = p.corner || 0;
  return k >= zs2.length ? !0 : (campInnWalk44(g, p, { x, z: zs2[k] }, dt, 2.1 + i * 0.08) && (p.corner = k + 1), !1);
}
function campInnHost44(g, s, dt) {
  if (!s.host || s.fit) return;
  let w = s.h, t = s.trip;
  w.phase = t?.phase === "toInn" ? "welcome" : t?.phase === "supper" ? "serve" : "home";
  let spot = w.phase === "serve" ? { x: -26.08, z: -69.19 } : w.phase === "welcome" ? campInnDoor44 : { x: -25.51, z: -69.62 };
  campYardWalk38(g, w, spot, dt, 1.82, 0.36), w.walking || (w.rot = w.phase === "serve" ? 0.16 : 0.39);
}
function campInnTick44(g, dt, away = !1) {
  let s = g.inn44;
  if (!s || !(dt > 0) || !campInnOpen44(g)) return;
  campInnFit44(g, s, dt, away), campInnHost44(g, s, dt);
  let t = s.trip;
  if (!t) {
    s.auto && (s.cool = Math.max(0, s.cool - dt), s.cool || campInnBook44(g));
    return;
  }
  let line = g.forestLine38;
  if (line.wait > 0 && line.next === "woods" && line.distance < 0.015 && campInnRail44(g, "camp"), line.wait > 0 && line.next === "camp" && Math.abs(line.distance - campNorthTrack38.woods) < 0.015 && campInnRail44(g, "return"), t.phase === "supper") {
    t.left = Math.max(0, t.left - dt), !t.left && t.food === t.size && (s.fed += t.food, t.food = 0, t.servedSmoked = t.smoked, s.smokedServed += t.smoked, t.smoked = 0, campInnPhase44(g, t, "toRoom"));
    return;
  }
  if (t.phase === "stay") {
    if (t.left = Math.max(0, t.left - dt), !t.left) {
      let premium = t.servedSmoked * campInnSmokePrice44, price = t.size * campInnRate44 + premium;
      s.smokedGross += premium, s.guests += t.size, s.stays++, s.gross += price, campMarketCredit41(g, price), campInnPhase44(g, t, "back");
    }
    return;
  }
  let path = { out: "camp", toInn: "supper", toRoom: "rooms", back: "town", home: "gate" }[t.phase];
  if (path) {
    for (let [i, p] of t.people.entries())
      !p.arrived && (t.phase === "toRoom" || t.phase === "back") && !campInnPassTable44(g, p, i, t.phase, dt) || !p.arrived && campInnWalk44(g, p, campInnPaths44[path][i], dt, 2.1 + i * 0.08) && (p.arrived = !0, p.walking = !1, (path === "supper" || path === "rooms") && (p.rot = Math.PI));
    t.people.every((p) => p.arrived) && (t.phase === "out" ? campInnPhase44(g, t, "waitCamp") : t.phase === "toInn" ? (campInnPhase44(g, t, "supper"), t.left = 6) : t.phase === "toRoom" ? (campInnPhase44(g, t, "stay"), t.left = 22) : t.phase === "back" ? campInnPhase44(g, t, "waitTown") : (s.trip = null, s.cool = 18, g.estateCommitted = !0));
  }
}
var campStoreSizes44 = [9, 24, 48], campStoreKits44 = [{ price: 30, wood: 3 }, { price: 64, wood: 6 }];
function campShopFreightRestore47(value) {
  return ["collect", "toDock", "dock", "train", "camp", "fetch", "carry", "stock"].includes(value) ? value : "idle";
}
function campShopKitStock47(g) {
  return g.store44?.shopFreight47 === "stock" ? 1 : 0;
}
function campShopFreightSet47(g, phase) {
  g.store44.shopFreight47 = phase, g.estateCommitted = !0;
}
function campShopTakeKit47(g) {
  return campShopKitStock47(g) ? (campShopFreightSet47(g, "idle"), !0) : !1;
}
function campShopFreightSpare47(g) {
  let book = g.benchOrders41, inn = g.inn44, fit = inn?.fit, civic = book.ticket ? Math.max(0, campBenchOffer41(book).qty - campBenchCount41(book)) : 0, lodging = fit ? Math.max(0, fit.need - fit.placed - fit.hand - inn.h.load) : 0, fair = g.breadFair42?.setup === "order" ? 1 : 0;
  return g.joinery41.ready > civic + lodging + fair;
}
function campShopFreightRunner47(g, p, dt) {
  let store = g.store44;
  if (!store) return !1;
  let enabled = g.forestLine38?.rail && g.yard38?.host && g.yard38.shift > 0 && g.yard38.shop47?.auto && g.yard38.shop47.orders > 0;
  return p.load || p.phase !== "home" ? !1 : (store.shopFreight47 === "idle" && enabled && campShopFreightSpare47(g) && campShopFreightSet47(g, "collect"), store.shopFreight47 === "collect" ? !enabled || !campShopFreightSpare47(g) ? (campShopFreightSet47(g, "idle"), !1) : (campYardWalk38(g, p, campBenchShop41, dt, 2.28, 0.38) && (campJoineryTakeKit50(g), campShopFreightSet47(g, "toDock")), !0) : store.shopFreight47 !== "toDock" ? !1 : (campYardWalk38(g, p, campBenchPort41, dt, 2.15, 0.42) && campShopFreightSet47(g, "dock"), !0));
}
function campShopFreightRail47(g, stop) {
  let phase = g.store44?.shopFreight47;
  g.forestLine38?.rail && (stop === "ridge" && phase === "dock" ? (g.benchOrders41?.ticket?.car || 0) + (g.breadFair42?.setup === "rail" ? 1 : 0) < 4 && campShopFreightSet47(g, "train") : stop === "camp" && phase === "train" && campShopFreightSet47(g, "camp"));
}
function campShopFreightPorter47(g, p, dt) {
  let a = g.yard38, store = g.store44;
  return !a?.host || !store || p.phase !== "idle" || p.qty ? !1 : (store.shopFreight47 === "camp" && campShopFreightSet47(g, "fetch"), store.shopFreight47 === "fetch" ? (campYardWalk38(g, p, campBenchDocks41.camp, dt, 2.9, 0.62) && campShopFreightSet47(g, "carry"), !0) : store.shopFreight47 !== "carry" ? !1 : (campYardWalk38(g, p, campYardSpot38, dt, 2.7, 0.7) && campShopFreightSet47(g, "stock"), !0));
}
function campShopFreightCaption47(g) {
  let w = estateWords;
  switch (g.store44?.shopFreight47) {
    case "collect":
    case "toDock":
      return w("Из столярной", "From the joinery");
    case "dock":
      return w("На платформе", "On the platform");
    case "train":
      return w("В поезде", "On the train");
    case "camp":
    case "fetch":
    case "carry":
      return w("Со станции", "From the station");
    case "stock":
      return w("Комплект в лавке", "Kit in the shop");
    default:
      return "";
  }
}
function campStoreRestore44(raw) {
  let r = raw || {}, qty = campMarketQty40, tier = qty(r.tier, 2);
  return {
    tier,
    accept: r.accept !== !1,
    lastShop: r.lastShop === !0,
    stock: campWharfWood43(r.stock, campStoreSizes44[tier]),
    shopFreight47: campShopFreightRestore47(r.shopFreight47),
    delivered: qty(r.delivered, 1e10),
    issued: qty(r.issued, 1e10),
    used: qty(r.used, 9)
  };
}
function campStoreOpen44(g) {
  return campPlankOpen50(g) || !!(campWharfReady43(g) && g.joinery41?.built && campJoineryOpen41(g));
}
function campStoreNeed44(g) {
  let s = g.store44;
  return s?.accept && campWharfReady43(g) && campStoreOpen44(g) ? Math.max(0, campStoreSizes44[s.tier] - s.stock.length - campPlankHeld50(g)) : 0;
}
function campStoreRoute44(g, street, depot) {
  let s = g.store44, shop = campStoreNeed44(g);
  return street ? "street" : shop && (!depot || !s.lastShop) ? "shop" : depot ? "rail" : "";
}
function campStoreStage44(g) {
  let s = g.store44, j = g.joinery41;
  if (!s?.stock.length || !campJoinerySupply41(g)) return;
  let n = Math.min(3 - j.parts.length, s.stock.length);
  n && (j.parts.push(...s.stock.splice(0, n)), s.issued += n, g.estateCommitted = !0);
}
function campStoreExpand44(g) {
  let s = g.store44, k = campStoreKits44[s.tier];
  if (!k || !campStoreOpen44(g) || !(g.wharf43?.hired || g.forestLine38.plank50?.hired) || !campJoineryNear41(g, campJoineryBench41, 1.6) || g.coins < k.price || s.stock.length + campJoineryBag41(g) < k.wood) return !1;
  let local = Math.min(k.wood, s.stock.length);
  s.stock.splice(s.stock.length - local, local), s.used += local;
  let need = k.wood - local;
  for (let id2 of campWoodKinds38) {
    let n = Math.min(need, campYardBagFree38(g, id2));
    for (let i = 0; i < n; i++) g.bag.splice(g.bag.lastIndexOf(id2), 1);
    if (need -= n, !need) break;
  }
  return g.coins -= k.price, s.tier++, g.estateCommitted = !0, !0;
}
var campStoreSite44 = { x: -22.95, z: -97.48 };
function campStoreGround44(g) {
  if (!(g.storeSolid44 || !(g.wharf43?.hired || campPlankOpen50(g)) || !campStoreOpen44(g))) {
    for (let dx2 of [-0.68, 0.68]) g.world.addObstacle({ x: campStoreSite44.x + dx2, z: campStoreSite44.z, r: 0.61, store44: !0 });
    g.storeSolid44 = !0, g.workers.estateNavKey = null;
  }
}
function campStoreRack44(level) {
  let b = new CampTimberBatch(), beam = "#99724b", iron = "#687673";
  for (let x of [-1.04, 1.04]) {
    for (let z of [-0.49, 0.5])
      b.box(x, 0.103, z, 0.28, 0.17, 0.27, "#969485"), b.box(x, 0.22, z, 0.162, 0.22, 0.163, beam);
    b.box(x, 0.279, 0, 0.146, 0.105, 1.26, "#ad8b62");
  }
  for (let z of [-0.48, 0.48]) b.box(0, 0.224, z, 2.39, 0.095, 0.105, "#89694d");
  for (let i = 0; i < 8; i++) b.box((i - 3.5) * 0.285, 0.296, 0, 0.268, 0.055, 1.16, i % 3 ? "#b49469" : "#c1a277");
  if (level) {
    for (let x of [-1.15, 1.15]) for (let z of [-0.54, 0.52])
      b.box(x, 0.69, z, 0.091, 0.98, 0.1, beam), b.box(x, 0.45, z, 0.099, 0.062, 0.11, iron), b.box(x, 1.155, z, 0.105, 0.053, 0.113, "#d4b284");
    b.box(0, 1.055, -0.54, 2.39, 0.11, 0.09, "#ac8657");
    for (let x of [-1.16, 1.16])
      campCookRod35(b, [x, 0.53, 0.51], [x, 1.02, -0.55], 0.041, 0.041, beam, 5), b.box(x, 1.067, 0, 0.105, 0.086, 1.16, "#a48256");
  }
  if (level === 2) {
    for (let x of [-1.16, 1.16])
      b.box(x, 1.48, -0.54, 0.096, 0.7, 0.11, beam), b.box(x, 1.35, 0.52, 0.096, 0.43, 0.11, beam), campCookRod35(b, [x, 1.765, -0.73], [x, 1.49, 0.67], 0.06, 0.062, beam, 6);
    campJoineryShingle41(b, -1.4, 1.4, -0.84, 0.68, 1.9, 1.59);
  }
  let tag = new CampTimberBatch();
  tag.box(0, 0.71, 0, 0.35, 0.25, 0.045, "#bb9a71");
  for (let i = 0; i < 3; i++) tag.box(0, 0.67 + i * 0.043, 0.028, 0.24, 0.027, 0.016, i % 2 ? "#65553e" : "#766048");
  tag.box(0, 0.49, -0.017, 0.055, 0.35, 0.057, beam);
  let r = new rt(), t = tag.mesh("Receiving bay · timber mark");
  return t.position.set(-1.04, 0, 0.63), r.add(b.mesh("Joiner · timber rack"), t), r;
}
function campStoreView44(view) {
  let g = view.g, s = g.store44, show = !!(s && (g.wharf43?.hired || campPlankOpen50(g)) && campStoreOpen44(g) && view.near(campStoreSite44, 31)), v = view.plankYard44;
  if (!show) {
    v && (v.root.visible = !1);
    return;
  }
  if (!v) {
    let root = new rt();
    root.position.set(campStoreSite44.x, 0, campStoreSite44.z), root.name = "Joinery · river timber bay", view.stage.scene.add(root);
    let wood = campWharfStack43(48, 1.03, 2.05, 6, 0.087);
    wood.m.rotation.y = Math.PI / 2, wood.m.position.y = 0.326, root.add(wood.m), v = view.plankYard44 = { root, wood, frames: [], revision: "" };
  }
  if (v.root.visible = !0, !v.frames[s.tier]) {
    let frame = campStoreRack44(s.tier);
    v.frames[s.tier] = frame, v.root.add(frame);
  }
  v.frames.forEach((frame, i) => frame.visible = i === s.tier);
  let rev = [s.delivered, s.issued, s.used, s.stock.length].join("/");
  v.revision !== rev && (v.wood.set(s.stock), v.revision = rev);
}
function campStoreControls44(box, g, desk) {
  let w = estateWords;
  box.innerHTML = '<details class="wh43 store44"><summary><strong></strong><small></small></summary><p class="store-status44" role="status"></p><p class="store-tally44"></p><div class="wh43-buttons"><button type="button" data-stock44="accept"></button><button type="button" data-stock44="expand"></button></div></details>';
  let q = (k) => box.querySelector(k), accept = q("[data-stock44=accept]"), expand = q("[data-stock44=expand]"), text = (el2, value) => {
    el2.textContent !== value && (el2.textContent = value);
  }, draw = () => {
    if (box.hidden = !(campStoreOpen44(g) || campPlankInfo50(g).open), box.hidden) return;
    let s = g.store44, d = g.wharf43, k = campStoreKits44[s.tier], enroute = d.dray.task === "shop" ? d.dray.load.length : 0, near = campJoineryNear41(g, campJoineryBench41, 1.6);
    text(q("strong"), w("Склад столяра", "Joiner’s stockroom")), text(q("summary small"), s.stock.length + " / " + campStoreSizes44[s.tier]);
    let state = d.hired ? enroute ? w("Извозчик в пути. Досок в тележке — ", "The carter is on the way. Planks aboard — ") + enroute : s.accept ? d.line ? s.stock.length >= campStoreSizes44[s.tier] ? w("Склад полон. Столяр берёт по три доски на комплект.", "The rack is full. The joiner takes three boards per kit.") : w("Извозчик привозит доски любой породы. Три доски идут на один мебельный комплект.", "The carter brings any wood species. Three boards make one furniture kit.") : w("Извозчик отдыхает. Смену можно возобновить на пристани.", "The carter is off duty. Resume haulage at the wharf.") : w("Приём досок с реки приостановлен.", "River deliveries are paused.") : w("Извозчик может привозить доски с водяной пилорамы.", "A carter can bring boards from the watermill.");
    text(q(".store-status44"), state);
    let tally = q(".store-tally44");
    tally.hidden = !s.delivered, text(tally, w("С реки · ", "From river · ") + s.delivered + w("   В мастерскую · ", "   To the bench · ") + s.issued), text(accept, !d.hired || !d.line ? w("К извозчику", "Visit the carter") : s.accept ? w("Приостановить подвоз", "Pause deliveries") : w("Принимать доски", "Accept boards")), accept.setAttribute("aria-pressed", String(d.hired && d.line && s.accept)), expand.hidden = !(d.hired || g.forestLine38?.plank50?.hired) || !k, expand.hidden || (text(expand, (near ? w("Расширить до ", "Expand to ") : w("К пристройке на ", "Visit site for ")) + campStoreSizes44[s.tier + 1] + w(" мест · ", " slots · ") + k.price + w(" мон. + ", " coins + ") + k.wood + w(" дос.", " planks")), expand.disabled = g.coins < k.price || s.stock.length + campJoineryBag41(g) < k.wood);
  };
  return accept.onclick = () => {
    let f = g.wharf43;
    if (!f.hired || !f.line) {
      campJoineryWharf50(desk);
      return;
    }
    g.store44.accept = !g.store44.accept, g.estateCommitted = !0, desk.save(), draw();
  }, expand.onclick = () => {
    if (!campJoineryNear41(g, campJoineryBench41, 1.6)) {
      desk.walk(campJoineryBench41, "expand44");
      return;
    }
    campStoreExpand44(g) && (desk.save(), pt.play("upgrade_bought", { vol: 0.48 }), draw());
  }, draw(), draw;
}
var campAvenueCrowns48 = /* @__PURE__ */ new Map();
function campAvenueCrown48(kind) {
  let prototype = campAvenueCrowns48.get(kind);
  if (prototype) return prototype.clone();
  let b = new CampTimberBatch(), birch = kind === "birch", pine = kind === "pine", spruce = kind === "spruce", bark = birch ? "#d7d8bf" : pine ? "#9b7150" : spruce ? "#675d49" : "#84684e", top = birch ? 2.43 : pine ? 2.15 : spruce ? 2.31 : 2.13, axis = [[0, 0, 0], [0.013, 0.57, 0.018], [-0.025, 1.22, 0.034], [0.036, top * 0.78, -0.014], [0.058, top, 0]], thickness = birch ? [0.063, 0.05, 0.036, 0.023, 8e-3] : spruce ? [0.078, 0.065, 0.048, 0.03, 9e-3] : [0.09, 0.074, 0.054, 0.03, 9e-3];
  for (let i = 0; i < axis.length - 1; i++) campCookRod35(b, axis[i], axis[i + 1], thickness[i], thickness[i + 1], bark, i ? 7 : 9);
  if (birch)
    for (let i = 0; i < 10; i++) {
      let a = i * 2.4 + 0.43, y = 0.17 + i * 0.11, r = 0.06 - i * 23e-4, front = [Math.cos(a) * r, y, 0.018 + Math.sin(a) * r], side = [Math.cos(a + 0.75) * r, y + 0.011, 0.018 + Math.sin(a + 0.75) * r];
      b.face(front, side, [Math.cos(a + 0.33) * (r + 2e-3), y + 0.029, 0.018 + Math.sin(a + 0.33) * (r + 2e-3)], i % 2 ? "#626856" : "#858c72");
    }
  if (pine || spruce) {
    let tiers = spruce ? 6 : 4, colors = spruce ? ["#345f52", "#47806a", "#5f9577"] : ["#3f6e55", "#588759", "#82a26a"];
    for (let l = 0; l < tiers; l++) {
      let y = (spruce ? 0.44 : 0.74) + l * (spruce ? 0.281 : 0.33), radius = (spruce ? 0.76 : 0.7) * (1 - l / (tiers + 0.7)), count = spruce ? 7 : 6;
      for (let j = 0; j < count; j++) {
        let a = j * Math.PI * 2 / count + l * 1.414, c = Math.cos(a), s = Math.sin(a), len = radius * (0.94 + 0.12 * Math.sin(a * 5 + l)), width = len * (spruce ? 0.37 : 0.25), p = (r, side, dy) => [c * r - s * side, y + dy, s * r + c * side], mid = p(len * 0.57, 0, spruce ? 0.045 : 0.11), tip = p(len, 0, spruce ? -0.06 : 0.18), twig = p(len * 0.3, 0, 0.095);
        campCookRod35(b, p(0.012, 0, 0), mid, 0.027, 0.011, bark, 5);
        for (let t of [-1, 1]) {
          let edge = p(len * 0.59, width * t, spruce ? -0.093 : 0.025), notch = p(len * 0.41, width * 0.56 * t, spruce ? -0.03 : 0.045), outer = p(len * 0.81, width * 0.52 * t, spruce ? -0.095 : 0.065), ridge = p(len * 0.65, width * 0.19 * t, spruce ? 0.073 : 0.177);
          b.face(twig, notch, ridge, colors[1]), b.face(notch, edge, ridge, colors[l % 2 ? 1 : 0]), b.face(edge, outer, ridge, colors[1]), b.face(outer, tip, ridge, colors[2]), b.face(ridge, tip, mid, colors[2]), b.face(twig, ridge, mid, colors[1]), b.face(edge, twig, mid, colors[0]);
        }
      }
    }
  } else {
    let paint = birch ? ["#67854f", "#83a455", "#a0b961", "#bfca77"] : ["#496d4d", "#638450", "#80a15b", "#9eaf63"], canopy = (x, y, z, r, h, seed) => {
      let belts = [];
      for (let [n, height] of [[0.12, -0.48], [0.81, -0.3], [1, 0.12], [0.62, 0.48]]) {
        let row = [];
        for (let j = 0; j < 8; j++) {
          let a = j * Math.PI / 4 + seed * 0.79, mod = 1 + 0.105 * Math.sin(j * 4.77 + seed);
          row.push([x + Math.cos(a) * r * n * mod, y + h * (height + 0.054 * Math.sin(j * 3.18 + seed)), z + Math.sin(a) * r * n * (1 + 0.08 * Math.sin(j - seed))]);
        }
        belts.push(row);
      }
      for (let level = 0; level < belts.length - 1; level++) for (let j = 0; j < 8; j++) {
        let k = (j + 1) % 8;
        b.quad(belts[level][j], belts[level + 1][j], belts[level + 1][k], belts[level][k], paint[level], 0.95 + 0.065 * Math.sin(j * 2.41 + seed));
      }
      for (let j = 0; j < 8; j++) b.face(belts[3][j], [x + r * 0.045, y + h * 0.62, z], belts[3][(j + 1) % 8], paint[3], 0.94 + 0.045 * Math.cos(j));
    }, count = birch ? 9 : 8;
    for (let j = 0; j < count; j++) {
      let level = j / (count - 1), a = j * 2.4 + 0.39, r = (birch ? 0.47 : 0.59) * (1 - level * 0.5), y = 0.87 + level * (birch ? 1.19 : 1.02), c = Math.cos(a), s = Math.sin(a), bend = [r * 0.61 * c, y + 0.16, r * 0.61 * s], tip = [r * c, y + 0.33, r * s];
      campCookRod35(b, [0, y - 0.13, 0.01], bend, 0.031 * (1 - level * 0.45), 0.017, bark, 6), campCookRod35(b, bend, tip, 0.021, 9e-3, birch ? "#aaa993" : bark, 5);
      let fork = [tip[0] - s * 0.16, tip[1] - 0.04, tip[2] + c * 0.16];
      campCookRod35(b, bend, fork, 0.013, 6e-3, bark, 5), canopy(tip[0], tip[1] + 0.12, tip[2], (birch ? 0.28 : 0.34) * (1 - level * 0.23), birch ? 0.43 : 0.4, j + 1), j % 2 === 0 && canopy(fork[0], fork[1] + 0.09, fork[2], birch ? 0.19 : 0.23, 0.31, j + 4);
    }
    canopy(0.04, top - 0.014, 0, birch ? 0.24 : 0.3, birch ? 0.35 : 0.38, 16);
  }
  return prototype = b.mesh("Junction young " + kind + " · summer crown"), campAvenueCrowns48.set(kind, prototype), prototype.clone();
}
function campAvenuePot48(kind) {
  let group = new rt(), b = new CampTimberBatch(), rod = (p, q, r, s, c) => campCookRod35(b, p, q, r, s, c, 10);
  rod([0, 0.012, 0], [0, 0.18, 0], 0.12, 0.155, "#a66a49"), rod([0, 0.155, 0], [0, 0.198, 0], 0.16, 0.16, "#ce8a62"), rod([0, 0.196, 0], [0, 0.202, 0], 0.139, 0.14, "#544137"), group.add(b.mesh("Clay pot and soil"));
  let tree = campNurseryTreeModel48(kind);
  return tree.position.y = 0.199, tree.scale.setScalar(0.78), group.add(tree), group;
}
function campAvenueBed48() {
  let bed = new CampTimberBatch(), rod = (p, q, r, s, c, n = 7) => campCookRod35(bed, p, q, r, s, c, n);
  rod([0, 0.025, 0], [0, 0.081, 0], 0.44, 0.43, "#7c5840", 12);
  for (let i = 0; i < 12; i++) {
    let t = i * Math.PI / 6, u = (i + 1) * Math.PI / 6;
    rod([0.47 * Math.cos(t), 0.078, 0.47 * Math.sin(t)], [0.47 * Math.cos(u), 0.078, 0.47 * Math.sin(u)], 0.053, 0.057, i % 3 ? "#c3ad88" : "#ad9676", 6);
  }
  for (let [x, z] of [[-0.28, 0.12], [0.24, -0.19]])
    rod([x, 0.045, z], [x * 1.05, 0.88, z * 1.05], 0.026, 0.023, "#a27a50"), rod([x * 1.03, 0.64, z * 1.03], [0, 0.61, 0], 0.014, 0.012, "#827359");
  for (let i = 0; i < 5; i++) {
    let angle = i * 2.41, x = 0.33 * Math.cos(angle), z = 0.32 * Math.sin(angle);
    rod([x, 0.08, z], [x + 0.012, 0.16, z + 0.014], 0.012, 7e-3, "#59804e", 5), i % 2 === 0 && rod([x + 0.012, 0.145, z + 0.014], [x + 0.012, 0.175, z + 0.014], 0.028, 0.022, "#e6c986", 5);
  }
  return bed.mesh("Stone tree ring, ties and wildflowers");
}
function campAvenueDraw48(view, elapsed) {
  let g = view.g, a = g.outings39?.avenue48;
  if (!a?.kinds.length) return;
  let scene = view.stage.scene, hero = g.world.hero, entries = view.avenueTrees48 ??= [], pots = view.avenuePots48 ??= [], moving = ["toRidge", "waitRidge", "down", "toSite", "plant"].includes(a.phase);
  for (let i = 0; i < a.kinds.length; i++) {
    let site = campAvenueSites48[i], showTree = i < a.planted && campForestNear40(hero, site, 36), e = entries[i];
    if (showTree && !e) {
      let root = new rt(), tree = campNurseryTreeModel48(a.kinds[i]);
      root.name = "Junction garden tree · " + a.kinds[i], tree.position.y = 0.085;
      let crown = campAvenueCrown48(a.kinds[i]);
      crown.rotation.y = tree.rotation.y = i * 0.78, root.position.set(site.x, 8e-3, site.z), root.add(campAvenueBed48(), tree, crown), scene.add(root), e = entries[i] = { root, tree, crown };
    }
    if (e && (e.root.visible = showTree, showTree)) {
      let age = Math.min(1, a.age[i] / 80), fraction = Math.max(0, Math.min(1, (age - 0.14) / 0.86)), crown = fraction * fraction * (3 - 2 * fraction), light = Math.min(1, Math.max(0, (age - 0.3) / 0.55)), shootSize = (1.36 + Math.min(0.61, age * 1.9)) * (1 - light * light * (3 - 2 * light));
      e.tree.visible = shootSize > 0.018, e.tree.visible && e.tree.scale.setScalar(shootSize), e.crown.visible = crown > 3e-3, e.crown.visible && (e.crown.scale.setScalar(crown), e.crown.position.y = 0.085 + 0.41 * (1 - crown));
    }
    let atBeds = i >= a.planted && !(moving && i === a.planted) && campForestNear40(hero, campNurseryGate48, 31);
    if (atBeds && !pots[i]) {
      let pot = pots[i] = campAvenuePot48(a.kinds[i]);
      pot.position.set(campNurseryGate48.x + 0.73 + 0.35 * i, 0.06, campNurseryGate48.z + 0.48), scene.add(pot);
    }
    pots[i] && (pots[i].visible = atBeds);
  }
  let w = a.worker, riding = a.phase === "up" || a.phase === "down", pose = riding ? campRidePath39(g) : w, sin = riding ? Math.sin(pose.yaw) : 0, cos = riding ? Math.cos(pose.yaw) : 1, x = riding ? pose.x + 0.34 * cos - 0.96 * sin : w.x, z = riding ? pose.z - 0.34 * sin - 0.96 * cos : w.z;
  if (!((a.planted < a.kinds.length || a.phase === "toTown") && campForestNear40(hero, { x, z }, 25))) {
    view.avenueWorker48 && (view.avenueWorker48.root.visible = !1);
    return;
  }
  if (!view.asset) {
    !view.loading && !(view.retry > performance.now()) && view.prepare();
    return;
  }
  let person = view.avenueWorker48;
  if (!person) {
    let look = view.look;
    person = view.avenueWorker48 = new _n(view.asset, { ...look.palette, Hat: "#976544", Vest: "#496c57", Shirt: "#e2bc85", Pants: "#58554d" }, look.height * 0.93, !1, { hide: look.hide }), person.root.name = "Junction gardener", person.parcels48 = {}, scene.add(person.root);
  }
  person.root.visible = !0, person.root.position.set(x, riding ? 0.51 : 0.052, z), person.root.rotation.y = riding ? pose.yaw + Math.PI : w.rot;
  let pack = a.kinds[a.planted];
  if (moving && pack && !person.parcels48[pack]) {
    let pot = person.parcels48[pack] = campAvenuePot48(pack);
    pot.position.set(0, 0.56, 0.29), person.root.add(pot);
  }
  for (let [k, parcel] of Object.entries(person.parcels48)) parcel.visible = moving && pack === k;
  let clip = !riding && w.walking ? moving && person.has("Walk_Carry") ? "Walk_Carry" : "Walk" : a.phase === "plant" && person.has("Interact") ? "Interact" : "Idle";
  person.play(clip, 0.16), person.mixer.update(elapsed);
}
var campFreightDockWood49 = /* @__PURE__ */ new Map();
function campFreightDockLog49(kind) {
  if (campFreightDockWood49.has(kind)) return campFreightDockWood49.get(kind);
  let b = new CampTimberBatch(), rod = (a, z, r, s, c, n = 10) => campCookRod35(b, a, z, r, s, c, n), [bark, rough, cut] = { log_birch: ["#dad6b9", "#666756", "#eee0ad"], log_spruce: ["#675d4b", "#4e493e", "#dbb885"], log_oak: ["#796047", "#514b3f", "#c99b64"], log_pine: ["#a17351", "#78553d", "#e5bd88"] }[kind];
  rod([0, 0, -0.66], [8e-3, 0, 0.66], 0.116, 0.105, bark);
  for (let sign of [-1, 1]) {
    let z = 0.66 * sign;
    rod([4e-3, 0, z], [4e-3, 0, z + 4e-3 * sign], 0.098, 0.096, cut), rod([4e-3, 3e-3, z + 4e-3 * sign], [4e-3, 3e-3, z + 7e-3 * sign], 0.052, 0.052, "#b68b61", 8), rod([4e-3, 3e-3, z + 7e-3 * sign], [4e-3, 3e-3, z + 9e-3 * sign], 0.041, 0.041, cut, 8);
  }
  for (let i = 0; i < 4; i++) {
    let z = -0.5 + i * 0.29, a = i * 1.69 + 0.32, x = 0.113 * Math.cos(a), y = 0.113 * Math.sin(a);
    kind === "log_birch" ? rod([x, y, z], [0.096 * Math.cos(a + 0.6), 0.105 * Math.sin(a + 0.6), z + 0.035], 0.012, 8e-3, rough, 5) : rod([x, y, z], [x * 0.97, y * 0.97, z + 0.16], 9e-3, 4e-3, rough, 5);
  }
  let mesh = b.mesh("Receiving · " + kind);
  return campFreightDockWood49.set(kind, mesh), mesh;
}
function campFreightDockSlots49(group, slots, items, position) {
  for (let i = 0; i < Math.max(items.length, slots.length); i++) {
    let kind = items[i], m = slots[i];
    if (!kind) {
      m && (m.visible = !1);
      continue;
    }
    if (!m || m.userData.kind !== kind) {
      let wood = campFreightDockLog49(kind);
      m ? (m.geometry = wood.geometry, m.material = wood.material) : (m = slots[i] = wood.clone(), group.add(m), m.position.set(...position(i))), m.userData.kind = kind;
    }
    m.visible = !0;
  }
}
function campFreightDockBuild49(view) {
  let rack = new rt(), b = new CampTimberBatch();
  for (let z of [-0.51, 0.5]) {
    b.box(0, 0.097, z, 1.46, 0.16, 0.17, "#806449");
    for (let x of [-0.67, 0.67])
      campCookRod35(b, [x, 0.08, z], [x * 1.06, 0.68, z], 0.058, 0.05, "#a78058", 7), b.box(x, 0.21, z, 0.121, 0.064, 0.127, "#555d52");
  }
  rack.add(b.mesh("Camp platform · timber skids")), rack.position.set(campFreightRack49.x, 0.024, campFreightRack49.z), view.stage.scene.add(rack);
  let cart = campForestCart40(!0);
  return cart.rows.forEach((m) => m.visible = !1), cart.root.name = "Camp station handcart", view.stage.scene.add(cart.root), { rack, cart, rackLogs: [], cartLogs: [], x: null, z: null };
}
function campFreightDockDraw49(view, elapsed) {
  let g = view.g, d = g.timberDepot38?.receiving49;
  if (!d) return;
  let hero = g.world.hero, w = d.worker, active = d.landed > 0, rackSeen = (active || g.forestLine38?.concession40?.freight49?.total > 0) && campForestNear40(hero, campFreightRack49, 29), cartSeen = active && campForestNear40(hero, w, 26), v = view.freightDock49;
  if (!v && !rackSeen && !cartSeen) return;
  if (v || (v = view.freightDock49 = campFreightDockBuild49(view)), v.rack.visible = rackSeen, v.cart.root.visible = cartSeen, rackSeen && campFreightDockSlots49(v.rack, v.rackLogs, d.platform, (i) => [(i % 4 - 1.5) * 0.252 + Math.floor(i / 4) % 2 * 0.033, 0.29 + Math.floor(i / 4) * 0.214, (i % 3 - 1) * 0.033]), !cartSeen) {
    v.person && (v.person.root.visible = !1), v.x = null;
    return;
  }
  campFreightDockSlots49(v.cart.root, v.cartLogs, d.cart, (i) => [(i < 3 ? i - 1 : i - 3.5) * 0.256, i < 3 ? 0.553 : 0.752, (i % 3 - 1) * 0.037]);
  let yaw = w.rot, trail = 1.04;
  if (v.cart.root.position.set(w.x + Math.sin(yaw) * trail, 0.034, w.z + Math.cos(yaw) * trail), v.cart.root.rotation.y = yaw + Math.PI, v.x != null && w.walking) {
    let dist = Math.min(0.5, Math.hypot(w.x - v.x, w.z - v.z));
    for (let wheel of v.cart.wheels) wheel.rotation.x -= dist / 0.29;
  }
  if (v.x = w.x, v.z = w.z, !view.asset) {
    !view.loading && !(view.retry > performance.now()) && view.prepare();
    return;
  }
  let c = v.person;
  if (!c) {
    let look = view.look;
    c = v.person = new _n(view.asset, { ...look.palette, Hat: "#885b40", Vest: "#41665e", Shirt: "#c3ab82", Pants: "#535751" }, look.height * 0.99, !1, { hide: look.hide }), c.root.name = "Camp station porter", view.stage.scene.add(c.root);
  }
  c.root.visible = !0, c.root.position.set(w.x, 0.052, w.z), c.root.rotation.y = yaw, c.play(w.walking ? c.has("Walk_Carry") ? "Walk_Carry" : "Walk" : d.phase === "loading" && c.has("Interact") ? "Interact" : "Idle", 0.14), c.mixer.update(elapsed);
}
var CampOutingView39 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.actor = [], this.quiet = matchMedia("(prefers-reduced-motion: reduce)");
  }
  async prepare() {
    this.loading = !0;
    try {
      this.look = a1.forester, this.asset = await Xe(this.look.key);
    } catch {
      this.retry = performance.now() + 5e3;
    } finally {
      this.loading = !1;
    }
  }
  makePerson(i) {
    let look = this.look, palette = i ? { Skin: "#d19a77", Hat: "#9d6040", Shirt: "#c79964", Vest: "#6a7962", Pants: "#535146" } : { Skin: "#edba90", Hat: "#d1a35c", Shirt: "#789c9a", Vest: "#486d6b", Pants: "#65544b" }, c = new _n(this.asset, { ...look.palette, ...palette }, look.height * (i ? 0.86 : 0.98), !1, { hide: look.hide });
    this.stage.scene.add(c.root), c.root.name = "excursion-guest-" + (i + 1), this.actor[i] = c, c.outingHip39 = c.skinMesh?.skeleton?.bones.find((b) => b.name === "UpperLegL");
    let bag = new CampTimberBatch();
    bag.box(0, 0.49, -0.168, 0.28, 0.32, 0.12, i ? "#8a5e40" : "#a27c4b"), bag.box(0, 0.615, -0.174, 0.29, 0.085, 0.14, "#ba9563");
    for (let x of [-0.081, 0.081]) bag.box(x, 0.48, -0.238, 0.027, 0.24, 0.018, "#d4b98d");
    return c.root.add(bag.mesh("Walking pack")), c;
  }
  tick() {
    let g = this.g, a = g.outings39;
    if (!a) return;
    let t = a.trip, hero = g.world.hero, terraceInView = Math.hypot(hero.x - 7.38, hero.z + 9.45) < 27;
    if (a.terrace && terraceInView && !this.deck && (this.deck = campOutingTerraceModel39(), this.stage.scene.add(this.deck)), this.deck && (this.deck.visible = terraceInView), t && t.phase === "lunch" && terraceInView && !this.bowls) {
      let b = campOutingBowls39();
      this.bowls = [b, b.clone()], this.bowls.forEach((v, i) => {
        v.position.set(7.06 + i * 0.66, 0.6, -9.63), this.stage.scene.add(v);
      });
    }
    this.bowls && this.bowls.forEach((v, i) => v.visible = terraceInView && t?.phase === "lunch" && i < t.size);
    let elapsed = this.last == null ? 0 : Math.max(0, Math.min(0.15, g.time - this.last));
    this.last = g.time, campAvenueDraw48(this, elapsed), campFreightDockDraw49(this, elapsed), campPlankDraw50(this, elapsed);
    for (let i = 0; i < 2; i++) {
      let p = t?.people[i], onTrain = p && ["toCamp", "toTown"].includes(t.phase), parkSeat = p && campBenchGuestSeat41(g, t, i), at = p, y = 0.048, yaw = p?.rot || 0;
      if (onTrain)
        typeof campRidePose39 == "function" ? (at = campRidePose39(g, i ? "guest2" : "guest1"), y = at.y, yaw = at.yaw) : (at = campNorthAt38(g.forestLine38.distance), y = 0.6, yaw = at.yaw);
      else if (parkSeat)
        at = parkSeat, y = 0.14, yaw = parkSeat.yaw;
      else if (t?.phase === "lunch" && p) {
        let settle = Math.min(1, Math.max(0, (7 - t.pause) / 0.72)), f = settle * settle * (3 - 2 * settle), bench = campOutingStops39.table[i];
        at = { x: p.x + (bench.x - p.x) * f, z: p.z + (bench.z - p.z) * f }, y = 0.045 + 0.14 * f, yaw = 0;
      }
      if (!at || Math.hypot(hero.x - at.x, hero.z - at.z) > 26) {
        this.actor[i] && (this.actor[i].root.visible = !1);
        continue;
      }
      if (!this.asset) {
        !this.loading && !(this.retry > performance.now()) && this.prepare();
        continue;
      }
      let c = this.actor[i] || this.makePerson(i), dining = t.phase === "lunch", pedestrian = !onTrain && p.walking && !p.arrived;
      if (c.root.visible = !0, c.root.position.set(at.x, y, at.z), c.root.rotation.y = yaw, t.phase === "browse57" && p.arrived && !this.quiet.matches) {
        let glance = Math.sin((campBrowseDuration57 - t.browseLeft57) * 1.12 + i * 1.7);
        c.root.rotation.y = yaw + glance * 0.3;
      }
      typeof campPoseSeated39 == "function" && campPoseSeated39(c, yaw, !1);
      let shopping = t.phase === "shop51" && i === 0 ? campCurrentShopper51(g) : null, carrying = shopping?.got.length && c.has("Walk_Carry");
      if (c.play(carrying ? "Walk_Carry" : pedestrian ? "Walk" : dining && c.has("Interact") ? "Interact" : "Idle", 0.18), carrying && (c.actions.get("Walk_Carry").timeScale = pedestrian ? 1 : 0), c.mixer.update(elapsed), (onTrain || parkSeat || dining && t.pause < 6.65) && typeof campPoseSeated39 == "function" && campPoseSeated39(c, yaw, !0), onTrain && campPlankSeatHeight50(c, c.root), campGuestParcel51(c, i === 0 && !!t.purchase51 && !onTrain && !parkSeat), shopping?.got.length) {
        let left = c.leftShopHand51 ??= c.model.getObjectByName("FistL"), right = c.rightShopHand51 ??= c.model.getObjectByName("FistR");
        if (left && right) {
          let at2 = shopping.grip51 ??= new T(), other = c.shopGripPoint51 ??= new T();
          left.getWorldPosition(at2), right.getWorldPosition(other), at2.lerp(other, 0.5);
        }
      }
      if (c.body.rotation.z = dining && !this.quiet.matches ? 0.025 * Math.sin(g.time * 1.8 + i) : 0, (dining || parkSeat) && c.outingHip39 && typeof campPoseSeated39 == "function") {
        let f = parkSeat ? 1 : Math.min(1, Math.max(0, (6.65 - t.pause) / 0.38)), point = this.hipPoint ??= new T();
        c.outingHip39.getWorldPosition(point), c.root.position.y += ((parkSeat ? 0.54 : 0.455) - point.y) * f;
      }
    }
  }
}, CampOutingDesk39 = class {
  constructor(g, hud, journal, save, stop) {
    Object.assign(this, { g, hud, journal, save, stop });
  }
  open() {
    this.stop();
    let w = estateWords;
    this.wrap = this.hud.mountSheet(
      "excursions39",
      it.bag,
      w("Лесные экскурсии", "Woodland excursions"),
      '<div class="ex39-ticket"><div class="ex39-ticket-head"><span></span><b></b></div><canvas width="450" height="116" aria-hidden="true"></canvas><div class="ex39-stops"><span></span><span></span><span></span></div></div><p class="ex39-status" role="status"></p><dl class="ex39-balance"><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div></dl><div class="ex39-actions"><button type="button" data-ex39="main"></button><button type="button" data-ex39="auto" hidden></button><button type="button" data-ex39="deck" hidden></button></div>',
      "ex39-sheet"
    ), this.q = (s) => this.wrap.querySelector(s);
    let labels = ["Разъезд", "Лагерь", "Кафе"], en2 = ["Junction", "Camp", "Café"];
    this.wrap.querySelectorAll(".ex39-stops span").forEach((e, i) => e.textContent = w(labels[i], en2[i])), this.wrap.addEventListener("click", (e) => {
      let btn = e.target.closest("button[data-ex39]");
      btn && this.act(btn.dataset.ex39);
    }), this.draw(!0);
  }
  go(spot) {
    return this.journal.navigateToTask({ spot }) ? (this.hud.closeSheet(), !0) : !1;
  }
  act(key) {
    let g = this.g, a = g.outings39;
    if (key === "auto" && a.completed)
      a.auto = !a.auto, this.save();
    else if (key === "deck") {
      if (!campYardNear38(g)) {
        this.go(campYardSpot38);
        return;
      }
      campOutingTerrace39(g) && (pt.play("upgrade_bought"), this.save());
    } else if (key === "main") {
      if (!a.trip && !campOutingOpen39(g)) {
        if (g.township38.level < 2) {
          this.hud.openHabitat38("town");
          return;
        }
        if (!g.forestLine38.rail) {
          this.hud.openForestLine38("camp");
          return;
        }
        this.hud.openYard38();
        return;
      }
      if (a.trip) {
        if (["toCamp", "toTown"].includes(a.trip.phase)) {
          this.go(campNorthStops38[a.trip.phase === "toCamp" ? "camp" : "woods"]);
          return;
        }
        this.go(campOutingWhere39(g));
        return;
      }
      if (!campOutingBook39(g)) {
        this.hud.openYard38();
        return;
      }
      pt.play("upgrade_bought", { vol: 0.32 }), this.save();
    }
    this.draw(!0);
  }
  draw(force = !1) {
    if (!this.wrap?.isConnected) return;
    let g = this.g, a = g.outings39, t = a.trip, phase = t?.phase, ready = campOutingOpen39(g), size = t?.size || (a.terrace ? 2 : 1), meals = g.yard38.stock.meals, w = estateWords, need = w("Для записи нужны ", "Booking needs ") + (size + 1) + w(" обеда в кладовой. Один останется для смены.", " pantry meals, including one for the crew."), text = (e, v) => {
      e.textContent !== v && (e.textContent = v);
    }, locked = g.township38.level < 2 ? w("Постройте дома у разъезда. Оттуда приедут первые гости.", "Build homes at the junction for the first visitors.") : g.forestLine38.rail ? w("Накормите первого гостя в лесном дворе.", "Serve the first visitor at the forest yard.") : w("Проложите рельсы от лагеря к разъезду.", "Lay rails from camp to the junction."), model = [phase, t?.purchase51?.paid, phase === "shop51" ? campGuestShoppingName51(g) : "", size, t?.plates, meals, ready, a.auto, a.terrace, a.completed, a.served, campYardNear38(g), Math.min(28, g.coins), Math.min(4, campYardPlankCount38(g)), qa()].join("|");
    if (!force && model === this.signature) return;
    this.signature = model, text(this.q(".ex39-ticket-head span"), w("Билет на обед", "Lunch excursion")), text(this.q(".ex39-ticket-head b"), w("Рейс ", "Trip ") + (a.completed + 1)), text(this.q(".ex39-status"), t ? campOutingCaption39(g) : ready ? meals < size + 1 ? need : campOutingCaption39(g) : locked);
    let cells = this.wrap.querySelectorAll(".ex39-balance div");
    text(cells[0].firstChild, t ? w("Обеды в брони", "Reserved meals") : w("Обеды в кладовой", "Pantry meals")), text(cells[0].lastChild, String(t ? t.plates : meals)), text(cells[1].firstChild, t && !t.plates ? w("Внесено в кассу", "Paid to the till") : w("Плата за рейс", "Fare for the party")), text(cells[1].lastChild, size * (t?.picnicPaid ? 19 : 14) + (t?.purchase51?.paid || 0) + " " + w("мон.", "coins")), text(this.q("[data-ex39=main]"), !ready && !t ? w("К следующей цели", "Find the next step") : t ? ["toCamp", "toTown"].includes(t.phase) ? w("Встретить на платформе", "Meet at the platform") : w("Дойти к гостям", "Walk to the visitors") : meals < size + 1 ? w("К лесному двору", "Open the forest yard") : size === 1 ? w("Пригласить гостя · 1 обед", "Invite one guest · 1 meal") : w("Пригласить двоих · 2 обеда", "Invite two guests · 2 meals"));
    let choice = this.q("[data-ex39=auto]");
    choice.hidden = !a.completed, choice.setAttribute("aria-pressed", String(a.auto)), text(choice, a.auto ? w("Регулярные рейсы включены", "Regular trips on") : w("Включить регулярные рейсы", "Run regular excursions"));
    let deck = this.q("[data-ex39=deck]");
    deck.hidden = !a.completed || a.terrace;
    let near = campYardNear38(g);
    deck.disabled = near && (g.coins < 28 || campYardPlankCount38(g) < 4), text(deck, near ? w("Веранда на двоих · 28 мон. и 4 доски", "Terrace for two · 28 coins and 4 planks") : w("К месту веранды", "Walk to the terrace site")), this.picture(phase);
  }
  picture(phase) {
    let canvas = this.q("canvas"), c = canvas.getContext("2d"), w = 450, h = 116;
    c.clearRect(0, 0, w, h);
    let sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#ccdbbc"), sky.addColorStop(1, "#e8d7a6"), c.fillStyle = sky, c.fillRect(0, 0, w, h);
    let path = (pts, fill) => {
      c.beginPath(), c.moveTo(...pts[0]), pts.slice(1).forEach((v) => c.lineTo(...v)), c.closePath(), c.fillStyle = fill, c.fill();
    };
    c.fillStyle = "#f9dfa0", c.beginPath(), c.arc(343, 21, 11, 0, 2 * Math.PI), c.fill();
    for (let j = 0; j < 2; j++) {
      let pts = [[0, 96]];
      for (let i = 0; i <= 30; i++) pts.push([i * 15, 45 + j * 13 + Math.sin(i * 0.6 + j) * 7]);
      pts.push([450, 100]), path(pts, j ? "#9cb89b" : "#b0c7a9");
    }
    for (let i = 0; i < 51; i++) {
      let x = i * 9, sz = 9 + i * 11 % 17, y = 74 + Math.sin(i * 0.85) * 5;
      path([[x - sz * 0.22, y], [x, y - sz], [x + sz * 0.22, y]], i % 3 ? "#83a78a" : "#759989");
    }
    path([[0, 91], [110, 75], [220, 83], [333, 72], [450, 81], [450, 116], [0, 116]], "#adbb8d");
    let draw = (id2, x, y, size) => c.drawImage(campGuideSprite38(id2), x - size * 0.5, y - size * 0.78, size, size);
    draw("house", 47, 90, 80), draw("kiosk", 391, 91, 88), c.strokeStyle = "#917d59", c.lineWidth = 3;
    for (let i = 0; i < 37; i++) {
      let x = i * 8 + 42;
      c.beginPath(), c.moveTo(x, 101), c.lineTo(x + 4, 108), c.stroke();
    }
    c.lineWidth = 1.8, c.strokeStyle = "#60756a";
    for (let y of [103, 108])
      c.beginPath(), c.moveTo(40, y), c.lineTo(337, y), c.stroke();
    let position = phase === "toCamp" ? 145 : phase === "toTown" ? 124 : ["toTable", "lunch", "toPlatform", "waitCamp"].includes(phase) ? 237 : 87;
    draw("train", position, 105, 68), phase === "lunch" ? draw("meal", 364, 98, 40) : ["toTable", "toPlatform", "waitCamp"].includes(phase) && draw("worker", 307, 103, 59);
  }
  tick(now) {
    this.hud.sheetKind === "excursions39" && this.hud.sheetOpen && now >= (this.next || 0) && (this.next = now + 400, this.draw());
  }
}, CampTravoisControl = class {
  constructor(g, hud, save, stop, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.stop = stop, this.blocked = blocked, this.selected = "meat";
  }
  tick(now) {
    let g = this.g;
    if (g.travoisDirty && (now >= (this.saveAt || 0) || !g.dropT) && (this.saveAt = now + 700, g.travoisDirty = !1, this.save()), now < (this.next || 0)) return;
    this.next = now + 145;
    let kind = g.journeyWalk?.quarry || g.rangerArrival;
    if (kind === "sledBench" || kind?.startsWith("sledStall-")) {
      let id2 = kind.slice(10), pad = g.pads.get(campHuntGoods[id2]?.market);
      !this.blocked() && (kind === "sledBench" ? campHuntAtBench(g) : pad?.built && g.onPad(pad)) && (kind !== "sledBench" && (this.selected = id2), this.stop(), g.huntFocus = null, this.open());
    }
    this.panel?.isConnected && this.draw();
  }
  go(pt2, tag) {
    this.hud.walkHunt?.(pt2, tag) ? this.hud.closeSheet() : this.notice = estateWords("Тропа перекрыта. Подойдите ближе.", "The trail is blocked. Move closer.");
  }
  open() {
    let g = this.g, s = g.travois, w = estateWords;
    if (!s || !g.isBuilt("workbench")) return;
    !s.cargo.includes(this.selected) && s.cargo.length && (this.selected = s.cargo[0]), this.notice = "";
    let panel = this.hud.mountSheet(
      "travois",
      it.bag,
      w("Охотничья волокуша", "Hunting travois"),
      '<div class="tv37-head"><i aria-hidden="true"></i><div><strong></strong><p></p></div></div><div class="tv37-items" role="group"></div><p class="tv37-hint"></p><div class="tv37-actions"></div><p class="tv37-receipt" role="status"></p>',
      "tv37-sheet"
    );
    this.panel = panel, wild46Tabs(panel, this.hud, "sled"), this.q = (k) => panel.querySelector(k);
    let pick = this.q(".tv37-items");
    pick.setAttribute("aria-label", w("Груз", "Cargo"));
    for (let [id2, def] of Object.entries(campHuntGoods)) {
      let b = document.createElement("button");
      b.type = "button", b.dataset.sledItem = id2, b.innerHTML = '<i aria-hidden="true">' + ia(id2) + "</i><span></span><b></b>", b.children[1].textContent = w(...def.name), pick.append(b), b.onclick = () => {
        this.selected = id2, this.notice = "", this.draw();
      };
    }
    this.actions = {};
    for (let id2 of ["buy", "bag", "cook", "market", "hitch", "return"]) {
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.sled = id2, btn.onclick = () => this.act(id2), this.actions[id2] = btn, this.q(".tv37-actions").appendChild(btn);
    }
    this.draw();
  }
  act(id2) {
    let g = this.g, s = g.travois, w = estateWords, item = this.selected, near = campHuntAtBench(g), pad = g.pads.get(campHuntGoods[item].market);
    if (this.notice = "", id2 === "buy" && !s.owned) {
      if (!near) {
        this.go(Cn, "sledBench");
        return;
      }
      campTravoisBuy(g) && (pt.play("upgrade_bought"), this.notice = w("Готова к выходу.", "Ready for the trail."), this.save());
    } else if (id2 === "bag") {
      let n = campTravoisTake(g, item);
      n && (this.notice = w("В рюкзаке +", "Moved to pack +") + n, pt.play("pickup_log", { vol: 0.35 }), this.save());
    } else if (id2 === "cook") {
      this.hud.openCampKitchen?.();
      return;
    } else if (id2 === "market" && pad?.built) {
      if (!g.onPad(pad)) {
        this.go(pad.spot, "sledStall-" + item);
        return;
      }
      let n = campTravoisPlace(g, item, pad);
      n && (this.notice = w("На прилавке +", "Placed on stall +") + n, pt.play("pickup_log", { vol: 0.35 }), this.save());
    } else if (id2 === "hitch" && s.owned && !s.cargo.length) {
      if (!near) {
        this.go(Cn, "sledBench");
        return;
      }
      s.hitched = !s.hitched, this.save();
    } else if (id2 === "return") {
      this.hud.openHuntPack?.(item);
      return;
    }
    this.draw();
  }
  draw() {
    if (!this.panel?.isConnected) return;
    let g = this.g, s = g.travois, w = estateWords, item = this.selected, n = campTravoisCount(g, item), pad = g.pads.get(campHuntGoods[item].market), write = (node, value) => {
      node.textContent !== value && (node.textContent = value);
    }, near = campHuntAtBench(g), eligible = campTravoisEligible(g);
    write(this.q(".tv37-head strong"), s.owned ? s.hitched ? w("В походе", "On the trail") : w("У верстака", "At the bench") : w("Ещё 8 мест для добычи", "Eight extra cargo slots")), write(this.q(".tv37-head p"), s.owned ? w("Груз ", "Cargo ") + s.cargo.length + "/8  ·  " + w("Рюкзак ", "Pack ") + (g.bag.length + g.pending.length) + "/" + g.cap : w("Сборка у верстака · 25 монет", "Build at the bench · 25 coins"));
    let picker = this.q(".tv37-items");
    picker.hidden = !s.owned;
    for (let b of picker.children)
      b.setAttribute("aria-pressed", String(b.dataset.sledItem === item)), write(b.lastChild, "×" + campTravoisCount(g, b.dataset.sledItem));
    let show = /* @__PURE__ */ new Set(), act = (id2, text, disabled = !1) => {
      let b = this.actions[id2];
      show.add(id2), write(b, text), b.disabled = disabled;
    }, hint = "";
    if (!s.owned)
      hint = eligible ? w("Когда рюкзак полон, подойдите к добыче. Мясо, шкуры, мех и рога лягут на полозья.", "When your pack fills up, walk up to game. Meat, hides, fur and antlers go on the sled.") : w("Получите первую печать егеря или улучшите ружьё до «Таёжного».", "Earn your first ranger seal or upgrade to the Taiga rifle."), eligible && g.coins < campTravoisPrice && (hint += " " + w("В кошельке ", "In your purse ") + g.coins + "/25."), act("buy", near ? w("Собрать · 25 мон.", "Build · 25 coins") : w("К верстаку", "Go to the bench"), !eligible || near && g.coins < campTravoisPrice);
    else {
      if (hint = s.hitched ? w("Волокуша забирает охотничью добычу, когда рюкзак заполнен.", "The sled takes nearby game once your pack is full.") : w("Волокуша ждёт у верстака.", "The travois is waiting at the workbench."), n && (hint = item === "meat" ? w("У костра можно готовить прямо из этого запаса.", "The fire can use meat directly from this load.") : w("Переложите в рюкзак для поручения или доставьте на прилавок.", "Move goods to your pack for a commission or deliver them to a stall."), act("bag", w("В рюкзак", "Move to pack"), g.bag.length + g.pending.length >= g.cap), item === "meat" && act("cook", w("К котелку", "Campfire kitchen")), pad?.built)) {
        let allow = campTravoisMarketQty(g, item);
        act("market", g.onPad(pad) ? w("Выложить на прилавок", "Stock this stall") : w(...campHuntGoods[item].stand), !allow || !g.padRoom(pad, item)), !allow && item === "hide" && (hint = w("Эти шкуры отложены на ружьё или поручение. Их можно взять в рюкзак.", "These hides are reserved for a rifle or commission. You can move them to your pack."));
      }
      s.cargo.length || act("hitch", near ? s.hitched ? w("Оставить у верстака", "Park at the bench") : w("Взять в поход", "Hitch up") : w("К верстаку", "Go to the bench"));
    }
    act("return", w("Охотничий рюкзак", "Hunter’s pack")), write(this.q(".tv37-hint"), hint);
    for (let [id2, b] of Object.entries(this.actions)) b.hidden = !show.has(id2);
    let note = this.q(".tv37-receipt");
    note.hidden = !this.notice, write(note, this.notice);
  }
};
function campTravoisFrame37() {
  let b = new CampTimberBatch(), rod = (a, c, r, R, col, edges = 7) => campCookRod35(b, a, c, r, R, col, edges);
  for (let side of [-1, 1]) {
    let x = 0.36 * side, ends = [[x, 0.11, -0.86], [x, 0.069, -0.68], [x, 0.073, 0.43], [x, 0.13, 0.65], [x, 0.25, 0.81], [x, 0.32, 0.84]];
    for (let i = 1; i < ends.length; i++) rod(ends[i - 1], ends[i], 0.054, i === 5 ? 0.031 : 0.054, "#8c5531", 8);
    rod([x, 0.12, -0.56], [x, 0.225, -0.51], 0.058, 0.057, "#986c42"), rod([x, 0.13, 0.35], [x, 0.23, 0.34], 0.055, 0.055, "#986c42"), rod([x, 0.25, -0.71], [x, 0.29, 0.58], 0.041, 0.038, "#deae69"), rod([x, 0.29, 0.52], [side * 0.24, 0.42, 0.86], 0.038, 0.028, "#a97648"), rod([side * 0.24, 0.42, 0.86], [side * 0.21, 0.43, 0.91], 0.036, 0.031, "#7a7062");
    for (let z of [-0.53, 0.4])
      b.box(x, 0.24, z, 0.118, 0.067, 0.071, "#685443"), b.box(x, 0.272, z, 0.065, 0.019, 0.022, "#d0a367");
  }
  for (let j = 0; j < 6; j++) {
    let z = -0.58 + j * 0.199;
    b.box(0, 0.218, z, 0.79, 0.087, 0.135, j % 2 ? "#b88652" : "#ce9c61");
    for (let x of [-0.29, 0.29]) b.box(x, 0.266, z, 0.027, 9e-3, 0.027, "#6b594b");
  }
  rod([-0.36, 0.34, -0.67], [0.36, 0.34, -0.67], 0.037, 0.033, "#9f6941");
  for (let side of [-1, 1]) rod([side * 0.36, 0.235, -0.64], [side * 0.36, 0.355, -0.68], 0.032, 0.029, "#8e6240");
  return b.mesh("Travois • ash frame");
}
function campTravoisLoad37() {
  let b = new CampTimberBatch(), ends = [0], goods = [
    [-0.17, -0.44, 0.265, 0.29, 0.22],
    [0.17, -0.43, 0.265, 0.28, 0.22],
    [-0.17, 0.03, 0.265, 0.29, 0.205],
    [0.17, 0.03, 0.265, 0.28, 0.21],
    [-0.11, -0.34, 0.444, 0.27, 0.15],
    [0.15, -0.2, 0.452, 0.25, 0.155],
    [-0.12, 0.12, 0.445, 0.23, 0.145],
    [0.07, -0.13, 0.57, 0.24, 0.135]
  ];
  for (let j = 0; j < goods.length; j++) {
    let [x, z, y, w, h] = goods[j], d = j < 4 ? 0.38 : 0.3, pal = ["#b88b5e", "#627b63", "#b88a66", "#845c42", "#d3aa6c", "#819280", "#956b4e", "#806349"], corners = (scale, height) => [[-0.43, -0.52], [-0.57, -0.22], [-0.49, 0.32], [-0.29, 0.49], [0.28, 0.52], [0.51, 0.31], [0.54, -0.22], [0.3, -0.5]].map(([u, v]) => [x + u * w * scale, height, z + v * d * scale]), base = corners(0.69, y), mid = corners(1.04, y + h * 0.5), top = corners(0.69, y + h);
    for (let i = 0; i < 8; i++) {
      let k = (i + 1) % 8;
      b.quad(base[i], base[k], mid[k], mid[i], pal[j], 0.78), b.quad(mid[i], mid[k], top[k], top[i], pal[j]), b.face(top[k], top[i], [x + 0.011, y + h * 1.1, z], pal[j], 1.05);
    }
    b.box(x, y + h * 1.06, z, 0.025, 0.014, d * 0.75, "#dbc29a"), b.box(x, y + h * 1.06, z, w * 0.77, 0.015, 0.022, "#e2cc9e");
    for (let side of [-1, 1]) campCookRod35(b, [x + side * w * 0.39, y + h * 1.04, z], [x + side * w * 0.52, y + h * 0.43, z], 0.011, 0.012, "#d1b488", 5);
    ends.push(b.ps.length / 3);
  }
  let mesh = b.mesh("Travois • bound provision sacks");
  return mesh.geometry.setDrawRange(0, 0), { mesh, ends };
}
var CampTravoisView = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.path = [], this.time = 0;
  }
  make() {
    this.root = new rt(), this.root.name = "camp-hunting-travois", this.frame = campTravoisFrame37(), this.root.add(this.frame);
    let { mesh, ends } = campTravoisLoad37();
    this.cargo = mesh, this.ends = ends, this.root.add(mesh);
    let r = new CampTimberBatch();
    campCookRod35(r, [0, 0, 0], [0, 1, 0], 0.012, 0.016, "#c0a675", 6);
    let left = r.mesh("Travois • tow lines");
    this.ropes = [left, new Ft(left.geometry, left.material)], this.up = new T(0, 1, 0), this.dir = new T(), this.shadow = ui(0.76, 0.17), this.shadow.scale.set(0.85, 1, 1.52), this.root.add(this.shadow), this.stage.scene.add(this.root, ...this.ropes);
  }
  tick(now) {
    let g = this.g, s = g.travois;
    if (!s?.owned) return;
    this.root || this.make();
    let h = g.world.hero, visible = !this.stage.selectCam && !HarborLogic.sailing(g) && !g.uf && !(s.hitched && g.passenger39?.aboard);
    this.root.visible = visible;
    let hitched = visible && s.hitched;
    for (let rope of this.ropes) rope.visible = hitched;
    if (!visible) {
      this.path.length = 0;
      return;
    }
    let count = s.cargo.length;
    if (this.cargo.visible = count > 0, this.count !== count && (this.cargo.geometry.setDrawRange(0, this.ends[count]), this.count = count), !hitched) {
      this.path.length = 0, this.root.position.set(-5.82, 0.012, 3.18), this.root.rotation.set(0, -0.4, 0);
      return;
    }
    let path = this.path, dt = Math.max(0, Math.min(0.16, now - this.time));
    this.time = now;
    let last = path[path.length - 1];
    if (!last || Math.hypot(h.x - last.x, h.z - last.z) > 4) {
      path.length = 0;
      let sx2 = Math.sin(h.rot), sz = Math.cos(h.rot);
      path.push({ x: h.x - 1.64 * sx2, z: h.z - 1.64 * sz }, { x: h.x, z: h.z }), this.yaw = h.rot, last = path[1];
    } else Math.hypot(h.x - last.x, h.z - last.z) > 0.095 && path.push({ x: h.x, z: h.z });
    let x = h.x, z = h.z, left = 1.52, tx2 = x, tz = z;
    for (let i = path.length - 1; i >= 0; i--) {
      let q = path[i], dx2 = q.x - x, dz = q.z - z, dist = Math.hypot(dx2, dz);
      if (dist >= left && dist > 0) {
        tx2 = x + dx2 * left / dist, tz = z + dz * left / dist, i > 1 && path.splice(0, i - 1);
        break;
      }
      tx2 = q.x, tz = q.z, left -= dist, x = q.x, z = q.z;
    }
    let angle = Math.atan2(h.x - tx2, h.z - tz);
    this.yaw += Math.atan2(Math.sin(angle - this.yaw), Math.cos(angle - this.yaw)) * (this.quiet.matches ? 1 : 1 - Math.exp(-dt * 13));
    let travel = h.speed || Math.hypot(h.vx || 0, h.vz || 0);
    this.root.position.set(tx2, 8e-3, tz), this.root.rotation.set(0, this.yaw, this.quiet.matches ? 0 : 0.016 * Math.min(1, travel / 3) * Math.sin(now * 14));
    let sn2 = Math.sin(this.yaw), cs2 = Math.cos(this.yaw);
    for (let i = 0; i < 2; i++) {
      let side = i ? 1 : -1, rope = this.ropes[i], rx2 = tx2 + cs2 * 0.21 * side + sn2 * 0.9, rz = tz - sn2 * 0.21 * side + cs2 * 0.9;
      rope.position.set(rx2, 0.43, rz), this.dir.set(h.x + side * 0.12 * Math.cos(h.rot) - rx2, 0.24, h.z - side * 0.12 * Math.sin(h.rot) - rz);
      let length = this.dir.length();
      rope.quaternion.setFromUnitVectors(this.up, this.dir.normalize()), rope.scale.y = length;
    }
  }
}, campYardSpot38 = { x: 8.25, z: -6.75 }, campYardPot38 = { x: 9.6, z: -6.72 }, campYardSeat38 = { x: 7.56, z: -8.55 }, campYardHedge38 = [{ x: 9.28, z: -10.55 }, { x: 6.9, z: -12.05 }, { x: 10.84, z: -11.48 }], campYardDoor38 = { x: 5.75, z: 3 }, campYardKeys38 = ["meat", "berry", "hide", "fur", "antler", "meals"], campYardTimber38 = ["pine", "birch", "oak", "spruce", "walnut", "cedar", "maple"].map((s) => "plank_" + s);
function campYardNumber38(v, max) {
  return Number.isFinite(v) ? Math.max(0, Math.min(max, v)) : 0;
}
function campYardKit38(raw, max) {
  let out = {};
  for (let key of campYardKeys38) out[key] = Math.floor(campYardNumber38(raw?.[key], max));
  return out;
}
var campShopGuestSpot47 = { x: 7.99, z: -6.05 }, campShopPrices47 = Object.freeze({ hide: 12, kit: 48 });
function campShopRestore47(raw, host) {
  let v = raw || {}, orders = campMarketQty40(v.orders, 1e10), valid = (key) => Object.hasOwn(campShopPrices47, key), active = valid(v.kind) && (["waiting", "packed"].includes(v.phase) || v.phase === "paid" && orders > 0), lastKind = orders && valid(v.lastKind) ? v.lastKind : "";
  return {
    orders,
    gross: campMarketQty40(v.gross, 5e11),
    lastKind,
    lastPrice: lastKind ? campShopPrices47[lastKind] : 0,
    auto: !!(host && orders && v.auto === !0),
    phase: active ? v.phase : "offer",
    kind: active ? v.kind : "",
    left: active && v.phase === "packed" ? campForestLimit40(v.left ?? 1.8, 1.8) : 0
  };
}
function campShopOpen47(g) {
  return !!(g.yard38?.guests && campYardReady38(g));
}
function campShopOffer47(g, manual) {
  let a = g.yard38, s = a.shop47, near = !!(!g.passenger39?.aboard && !g.uf && campYardNear38(g)), ranger = g.rangerTasks, bag = g.bagCount("hide"), gear = a.ranger && !a.gear ? 2 : 0, commission = ranger?.active && ranger.claimed === 2 && ranger.method === "hide" ? Math.max(0, campRangerLimit(ranger) - ranger.progress) : 0, claims = campRiverHeld(g, "hide") + campHideProtected(g) + commission, pantryStock = Math.max(0, a.stock.hide - gear - Math.max(0, claims - bag)), bagStock = Math.max(0, Math.min(campYardBagFree38(g, "hide"), bag - claims - Math.max(0, gear - a.stock.hide))), hides = pantryStock + (manual && near ? bagStock : 0), kits = s.orders ? campShopKitStock47(g) : 0, kind = s.kind || (kits > 0 && (s.lastKind !== "kit" || !hides) ? "kit" : "hide");
  return { kind, qty: 1, price: campShopPrices47[kind], stock: kind === "kit" ? kits : hides, bagStock, pantryStock, near };
}
function campShopInfo47(g) {
  let a = g.yard38, s = a.shop47, open = campShopOpen47(g), offer = campShopOffer47(g, !0);
  return {
    ...offer,
    open,
    phase: open ? s.phase : "closed",
    canAccept: open && s.phase === "offer" && offer.stock > 0,
    hasHost: a.host,
    canRepeat: open && a.host && s.orders > 0,
    onShift: a.host && a.shift > 0,
    auto: s.auto,
    orders: s.orders,
    gross: s.gross,
    lastKind: s.lastKind,
    lastPrice: s.lastPrice
  };
}
function campShopPack47(g, manual, expected) {
  let a = g.yard38, s = a.shop47;
  if (s.phase !== "offer" || !campShopOpen47(g) || !manual && !(s.auto && a.host && a.shift > 0)) return !1;
  let offer = campShopOffer47(g, manual);
  if (expected && expected !== offer.kind || offer.stock < 1) return !1;
  if (offer.kind === "kit") {
    if (!campShopTakeKit47(g)) return !1;
  } else if (offer.pantryStock > 0) a.stock.hide--;
  else {
    let index = g.bag.indexOf("hide");
    if (!manual || !offer.near || index < 0) return !1;
    g.bag.splice(index, 1);
  }
  return s.kind = offer.kind, s.phase = "waiting", s.left = 0, a.visit.phase === "idle" && (a.visit.pause = Math.min(a.visit.pause, 2.5)), g.estateCommitted = !0, !0;
}
function campShopAccept47(g, expectedKind) {
  return campShopPack47(g, !0, expectedKind);
}
function campShopToggle47(g) {
  let a = g.yard38, s = a.shop47;
  return !a.host || !s.orders || !campShopOpen47(g) ? !1 : (s.auto = !s.auto, g.estateCommitted = !0, !0);
}
function campShopHandOff47(g, dt) {
  let a = g.yard38, s = a.shop47, v = a.visit;
  if (s.phase !== "waiting" && s.phase !== "packed") return !1;
  if (!campYardWalk38(g, v, campShopGuestSpot47, dt, 2.4, 0.3)) return !0;
  if (v.walking = !1, v.rot = Math.atan2(7.94 - v.x, -6.97 - v.z), s.phase === "waiting")
    return s.phase = "packed", s.left = 1.8, g.estateCommitted = !0, !0;
  if (s.left = Math.max(0, s.left - dt), s.left > 0) return !0;
  let price = campShopPrices47[s.kind];
  return s.phase = "paid", s.orders++, s.gross += price, s.lastKind = s.kind, s.lastPrice = price, g.table += price, g.stats.earned += price, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), g.yardDirty38 = !0, g.estateCommitted = !0, !0;
}
function campShopExit47(g) {
  let s = g.yard38.shop47;
  s.phase === "paid" && (s.kind = "", s.phase = "offer", s.left = 0, g.estateCommitted = !0);
}
function campYardRestore38(raw) {
  let r = raw || {}, a = r.trip || {}, v = r.visit || {}, p = r.porter || {}, position = (v3, origin) => Number.isFinite(v3) && v3 >= -140 && v3 <= 100 ? v3 : origin;
  return {
    shop47: campShopRestore47(r.shop47, r.host === !0),
    garden39: campGardenRestore39(r.garden39),
    stock: campYardKit38(r.stock, 100),
    ranger: r.ranger === !0,
    cook: r.cook === !0,
    host: r.host === !0,
    housing: Math.floor(campYardNumber38(r.housing, 2)),
    gear: r.gear === !0,
    field: r.field === !0,
    served: Math.floor(campYardNumber38(r.served, 1e7)),
    guests: Math.floor(campYardNumber38(r.guests, 1e7)),
    shift: campYardNumber38(r.shift, 40),
    staffMeals: Math.floor(campYardNumber38(r.staffMeals, 1e7)),
    harvests: Math.floor(campYardNumber38(r.harvests, 1e7)),
    berries: campYardHedge38.map((_, i) => campYardNumber38(r.berries?.[i], 32)),
    pot: r.pot && ["meat", "berry"].includes(r.pot.item) ? { item: r.pot.item, remaining: campYardNumber38(r.pot.remaining, 9), hand: r.pot.hand === !0 } : null,
    trip: {
      x: position(a.x, campYardSpot38.x),
      z: position(a.z, campYardSpot38.z),
      rot: campYardNumber38(a.rot + Math.PI, 2 * Math.PI) - Math.PI,
      phase: ["out", "home"].includes(a.phase) ? a.phase : "idle",
      target: typeof a.target == "string" ? a.target.slice(0, 30) : "",
      pause: campYardNumber38(a.pause ?? 4, 30),
      load: campYardKit38(a.load, 20)
    },
    porter: {
      phase: ["deliver", "back", "toHearth", "returnMeals"].includes(p.phase) ? p.phase : "idle",
      x: position(p.x, 7.58),
      z: position(p.z, -8.38),
      rot: 0,
      item: ["toHearth", "returnMeals"].includes(p.phase) ? "meals" : ["hide", "fur", "antler", "meat", "berry"].includes(p.item) ? p.item : "hide",
      dest: typeof p.dest == "string" ? p.dest.slice(0, 20) : "",
      qty: Math.floor(campYardNumber38(p.qty, 3)),
      pause: campYardNumber38(p.pause, 15)
    },
    visit: { phase: ["enter", "eat", "leave"].includes(v.phase) ? v.phase : "idle", x: position(v.x, campYardDoor38.x), z: position(v.z, campYardDoor38.z), rot: 0, pause: campYardNumber38(v.pause ?? 12, 35) }
  };
}
function campYardGet38(g) {
  return g.yard38 || (g.yard38 = campYardRestore38(null));
}
function campYardCapacity38(g) {
  return 24 + campYardGet38(g).housing * 16;
}
function campYardReceive38(g, key, n) {
  if (!campYardKeys38.includes(key)) return 0;
  let a = campYardGet38(g), room = Math.max(0, campYardCapacity38(g) - a.stock[key]), delivered = Math.min(room, Math.floor(campYardNumber38(n, 1e7)));
  return a.stock[key] += delivered, key === "meals" && g.awayGoods46 && (g.awayGoods46.meals += delivered), delivered;
}
function campYardTakeMeals38(g, n) {
  let a = campYardGet38(g), v = Math.min(a.stock.meals, Math.floor(campYardNumber38(n, 1e7)));
  return a.stock.meals -= v, v;
}
function campYardFieldLesson38(g) {
  return campYardGet38(g).field || Object.values(g.rifleHunt?.kills || {}).some((n) => n > 0) || campBookCount37(g) > 0 || g.stats?.hunted > 0;
}
function campYardCookingLesson38(g) {
  return campYardGet38(g).served > 0 || g.campKitchen?.served > 0;
}
function campYardBeds38(g) {
  let a = campYardGet38(g);
  return +a.ranger + +a.cook + +a.host;
}
function campYardDistance38(p, q) {
  return Math.hypot(p.x - q.x, p.z - q.z);
}
function campYardReady38(g) {
  return g.isBuilt("workbench");
}
function campYardNear38(g) {
  return campYardDistance38(g.world.hero, campYardSpot38) < 1.3;
}
function campYardPlankIds38(g) {
  let ids = new Set(campYardTimber38);
  for (let i of g.bag) i.startsWith("plank_") && ids.add(i);
  return [...ids];
}
function campYardBagFree38(g, id2) {
  let held = Math.max(campRiverHeld(g, id2), id2 === "hide" ? campHideProtected(g) : 0);
  if (campRangerReserve(g, id2)) return 0;
  let recipe = campKitchenRecipes[g.journeyWalk?.kitchenRecipe];
  return Math.max(0, g.bagCount(id2) - Math.max(held, recipe?.[id2] || 0));
}
function campYardPlankCount38(g) {
  return campYardPlankIds38(g).reduce((n, id2) => n + campYardBagFree38(g, id2) + (typeof campDepotFree38 == "function" ? campDepotFree38(g, id2) : 0), 0);
}
function campYardBuy38(g, role) {
  let a = campYardGet38(g), beds = 1 + a.housing, used = campYardBeds38(g);
  if (!campYardReady38(g) || !campYardNear38(g)) return !1;
  if (role === "house") {
    if (a.housing >= 2) return !1;
    let price = a.housing ? 65 : 35, timber = a.housing ? 4 : 2;
    if (g.coins < price || campYardPlankCount38(g) < timber) return !1;
    let left = timber;
    for (let id2 of campYardPlankIds38(g)) {
      let free = campYardBagFree38(g, id2);
      for (let i = g.bag.length - 1; i >= 0 && left && free; i--) g.bag[i] === id2 && (g.bag.splice(i, 1), left--, free--);
      if (left && typeof campDepotTake38 == "function" && (left -= campDepotTake38(g, id2, left)), !left) break;
    }
    return g.coins -= price, a.housing++, !0;
  }
  if (role === "gear") {
    if (!a.ranger || a.gear || !g.isBuilt("gate_oak") || g.coins < 65 || a.stock.hide + campYardBagFree38(g, "hide") < 2) return !1;
    let need = 2;
    for (; need && a.stock.hide; )
      a.stock.hide--, need--;
    for (; need; )
      g.bag.splice(g.bag.indexOf("hide"), 1), need--;
    return g.coins -= 65, a.gear = !0, !0;
  }
  if (!["ranger", "cook", "host"].includes(role) || a[role] || used >= beds) return !1;
  let cost = { ranger: 35, cook: 45, host: 60 }[role];
  return g.coins < cost || role === "ranger" && !campYardFieldLesson38(g) || role === "cook" && !campYardCookingLesson38(g) || role === "host" && a.guests < 1 ? !1 : (g.coins -= cost, a[role] = !0, !0);
}
function campYardCook38(g, hand) {
  let a = campYardGet38(g);
  if (a.pot || !campYardReady38(g) || a.stock.meals > campYardCapacity38(g) - 2) return !1;
  let id2 = a.stock.meat > 0 ? "meat" : a.stock.berry > 0 ? "berry" : null;
  return id2 ? (a.stock[id2]--, a.pot = { item: id2, remaining: hand ? 5 : 8, hand }, !0) : !1;
}
function campYardDeposit38(g) {
  let a = campYardGet38(g);
  for (let key of ["meat", "berry"]) {
    let i = g.bag.indexOf(key);
    if (i >= 0 && campYardBagFree38(g, key) > 0 && campYardReceive38(g, key, 1))
      return g.bag.splice(i, 1), !0;
    let cargo = g.travois?.hitched && g.travois?.cargo, j = cargo ? cargo.indexOf(key) : -1;
    if (j >= 0 && campYardReceive38(g, key, 1))
      return cargo.splice(j, 1), !0;
  }
  return !1;
}
function campYardPack38(g) {
  if (!campYardNear38(g)) return 0;
  let a = campYardGet38(g), n = 0;
  for (let key of ["hide", "fur", "antler", "meat", "berry"]) for (; a.stock[key] > 0 && g.bag.length + g.pending.length < g.cap && (key === "meat" || key === "berry" || campLootCanCarry52(g, key)); )
    a.stock[key]--, g.bag.push(key), n++;
  return n && (g.yardPickupLock38 = !0), n;
}
var campYardEndpoint65 = /* @__PURE__ */ new WeakMap();
function campYardWalk38(g, a, dst, dt, speed, reach = 0.38) {
  if (campYardDistance38(a, dst) <= reach)
    return a.walking = !1, !0;
  let nav = estateWorkerNav(g.workers), col = nav.ci(dst.x), row = nav.cj(dst.z), endpoint = campYardEndpoint65.get(a);
  if (!endpoint || endpoint.nav !== nav || endpoint.col !== col || endpoint.row !== row) {
    let [i, j] = nav.nearestFree(col, row), [x, z] = nav.center(i, j);
    endpoint = { nav, col, row, tx: x, tz: z, blocked: !!nav.blocked[j * nav.nx + i] }, campYardEndpoint65.set(a, endpoint);
  }
  let { tx: tx2, tz } = endpoint;
  if (endpoint.blocked)
    return a.walking = !1, !1;
  (a._tx !== tx2 || a._tz !== tz || a._nav !== nav || !a._path?.length && !(a._retry > 0)) && (a._path = nav.path(a.x, a.z, tx2, tz), a._tx = tx2, a._tz = tz, a._nav = nav, a._retry = 1.5), a._retry = Math.max(0, (a._retry || 0) - dt);
  let left = dt * speed;
  for (a.walking = !1; left > 0 && a._path?.length; ) {
    let [x, z] = a._path[0], dx2 = x - a.x, dz = z - a.z, length = Math.hypot(dx2, dz);
    if (length < 0.035) {
      a._path.shift();
      continue;
    }
    let step = Math.min(left, length);
    a.x += dx2 * step / length, a.z += dz * step / length, a.rot = Math.atan2(dx2, dz), left -= step, a.walking = !0, step === length && a._path.shift();
  }
  return !a._path?.length && (campYardDistance38(a, dst) <= reach || Math.hypot(a.x - tx2, a.z - tz) <= 0.035 && campYardDistance38(a, dst) <= Math.max(reach, Math.hypot(tx2 - dst.x, tz - dst.z) + 0.18));
}
function campYardTarget38(g, id2) {
  let a = campYardGet38(g);
  if (id2?.startsWith("b")) {
    let i = Number(id2.slice(1));
    if (Number.isInteger(i) && campYardHedge38[i] && a.berries[i] === 0) return campYardHedge38[i];
  }
  return g.peaceful ? null : g.rifleHunt?.animals.find((v) => v.id === id2 && v.live && !v.respawn && v.hp > 0) || null;
}
function campYardPick38(g) {
  let a = campYardGet38(g), r = a.trip, cap = campYardCapacity38(g), animals = g.rifleHunt?.animals || [];
  if (!g.peaceful && a.stock.meat < cap - 3) {
    let live = animals.filter((v) => v.live && !v.respawn && v.hp > 0 && g.world.inAreas(v.x, v.z) && ["hide", "fur", "antler", "meat"].every((k) => a.stock[k] + (campGameQuarry[v.kind][k] || 0) <= cap));
    if (a.gear) {
      let large = live.filter((v) => v.kind === "bull" || v.kind === "moose"), next = large.find((v) => a.harvests % 3 === 2 ? v.id === "north38" : v.id === "marshmoose") || large[0];
      if (next) return next.id;
    }
    let fox = live.filter((v) => v.kind === "fox").sort((x, y) => campYardDistance38(r, x) - campYardDistance38(r, y))[0];
    if (fox) return fox.id;
  }
  if (a.stock.berry < cap - 3) {
    let i = a.berries.findIndex((n) => !n);
    if (i >= 0) return "b" + i;
  }
  return "";
}
function campYardRanger38(g, dt) {
  let a = campYardGet38(g), r = a.trip;
  if (a.ranger) {
    if (r.phase === "idle") {
      if (r.walking = !1, r.pause = Math.max(0, r.pause - dt), r.pause) return;
      let t = campYardPick38(g);
      if (!t) {
        r.pause = 3;
        return;
      }
      r.target = t, r.phase = "out", r.pause = 1.6;
    }
    if (r.phase === "out") {
      let target = campYardTarget38(g, r.target);
      if (!target) {
        r.phase = "home";
        return;
      }
      let berry = r.target.charAt(0) === "b" && r.target.length === 2, range = berry ? 0.9 : campRifleClear(g, r, target) ? 2.45 : 1.02;
      if (!campYardWalk38(g, r, target, dt, a.gear ? 3.25 : 2.5, range) || (r.walking = !1, r.rot = Math.atan2(target.x - r.x, target.z - r.z), r.pause -= dt, r.pause > 0)) return;
      if (berry) {
        let i = Number(r.target.slice(1));
        a.berries[i] = 28, r.load.berry += a.gear ? 4 : 3;
      } else {
        let def = campGameQuarry[target.kind];
        if (target.hp = Math.max(0, target.hp - (a.gear ? 22 : 7)), target.react = 0.16, target.alarm = 1.4, campYardDistance38(g.world.hero, r) < 18 && (g.yardFire38 = { level: a.gear ? 2 : 1, from: { x: r.x + 0.28 * Math.sin(r.rot), y: 0.93, z: r.z + 0.28 * Math.cos(r.rot) }, to: { x: target.x, y: target.kind === "fox" ? 0.44 : 1, z: target.z }, down: target.hp === 0 }), target.hp > 0) {
          r.pause = 1.2;
          return;
        }
        target.down = 1, target.respawn = target.kind === "fox" ? 36 : target.kind === "moose" ? 64 : 76, target.mode = "down";
        for (let key of ["meat", "hide", "fur", "antler"]) r.load[key] += def[key] || 0;
      }
      a.harvests++, r.phase = "home", g.yardDirty38 = !0;
    }
    if (r.phase === "home") {
      if (!campYardWalk38(g, r, campYardSpot38, dt, 2.7, 0.52)) return;
      let blocked = !1;
      for (let key of campYardKeys38) {
        let n = campYardReceive38(g, key, r.load[key]);
        r.load[key] -= n, r.load[key] && (blocked = !0);
      }
      if (r.walking = !1, blocked) return;
      r.phase = "idle", r.target = "", r.pause = a.gear ? 6 : 8, g.yardDirty38 = !0;
    }
  }
}
function campYardPorter38(g, dt) {
  let a = campYardGet38(g), p = a.porter;
  if (a.host && !(["fetch", "carry"].includes(g.store44?.shopFreight47) && campShopFreightPorter47(g, p, dt)) && !(campLunchPorter45(g, dt) || campShopFreightPorter47(g, p, dt))) {
    if (p.phase === "idle") {
      if (p.walking = !1, p.pause = Math.max(0, p.pause - dt), p.pause) return;
      let offers = [["hide", "tan_hide", 2], ["hide", "pad_hide", 3], ["fur", "pad_fur", 2], ["antler", "pad_hide", 1], ["meat", "lodge_meat", 5], ["berry", "jam_berry", 5], ["meat", "pad_meat", 7]];
      for (let [key, id2, reserve] of offers) {
        let pad = g.pads.get(id2), n = Math.min(3, a.stock[key] - reserve, pad?.built ? pad.cap - pad.stock.length : 0);
        if (!(n <= 0 || !g.padRoom(pad, key))) {
          a.stock[key] -= n, p.item = key, p.dest = id2, p.qty = n, p.phase = "deliver", g.yardDirty38 = !0;
          break;
        }
      }
      if (p.phase === "idle") {
        p.pause = 5;
        return;
      }
    }
    if (p.phase === "deliver") {
      let pad = g.pads.get(p.dest);
      if (pad?.built && campYardWalk38(g, p, pad.spot, dt, 2.9, 0.9)) {
        for (; p.qty && g.padRoom(pad, p.item); )
          pad.stock.push(p.item), p.qty--, g.stats.unloads++, g.itemSeen[p.item] === void 0 && (g.itemSeen[p.item] = g.time);
        p.phase = "back", g.yardDirty38 = !0;
      } else pad?.built || (p.phase = "back");
    }
    if (p.phase === "back" && campYardWalk38(g, p, campYardSpot38, dt, 2.9, 0.75)) {
      if (p.qty -= campYardReceive38(g, p.item, p.qty), p.qty) return;
      p.phase = "idle", p.pause = 5, g.yardDirty38 = !0;
    }
  }
}
function campYardVisitor38(g, dt, away = !1) {
  let a = campYardGet38(g), v = a.visit, s = a.shop47;
  if (s.auto && s.phase === "offer" && campShopPack47(g, !1), !(away && s.phase === "offer")) {
    if (v.phase === "idle") {
      if (s.phase === "offer" && (!campYardCookingLesson38(g) || a.stock.meals < 2) || (v.pause = Math.max(0, v.pause - dt), v.pause)) return;
      v.phase = "enter", v.x = campYardDoor38.x, v.z = campYardDoor38.z;
    }
    v.phase === "enter" && campYardWalk38(g, v, campYardSeat38, dt, 2.4, 0.48) && (a.stock.meals > 1 && campYardTakeMeals38(g, 1) ? (a.guests++, g.table += 9, g.stats.earned += 9, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), v.phase = "eat", v.pause = 4, g.yardDirty38 = !0) : v.phase = "leave"), v.phase === "eat" && (v.walking = !1, v.rot = 0.35, v.pause -= dt, v.pause <= 0 && (v.phase = "leave")), !(v.phase === "leave" && campShopHandOff47(g, dt)) && v.phase === "leave" && campYardWalk38(g, v, campYardDoor38, dt, 2.6, 0.55) && (campShopExit47(g), v.phase = "idle", v.pause = a.host ? 8 : 18, v.walking = !1);
  }
}
function campYardSolids38(g, a) {
  if (g.yardGeometry38 === a.housing) return;
  let w = g.world;
  if (g.yardGeometry38 == null) {
    w.addObstacle({ x: 9.82, z: -6, r: 0.56, yard38: !0 });
    for (let z of [-6.07, -5.43]) w.addObstacle({ x: 10.88, z, r: 0.28, yard38: !0 });
    w.addObstacle({ x: 7.38, z: -9.45, r: 0.48, yard38: !0 });
  }
  a.housing > 0 && (g.yardGeometry38 ?? 0) < 1 && w.addObstacle({ x: 10.72, z: -8.22, r: 0.84, yard38: !0 }), a.housing > 1 && (g.yardGeometry38 ?? 0) < 2 && w.addObstacle({ x: 11.55, z: -9.35, r: 0.6, yard38: !0 }), g.yardGeometry38 = a.housing, w.contactCache = null, g.workers.estateNavKey = null;
}
function campYardStep38(g, dt) {
  if (!campYardReady38(g) || dt <= 0) return;
  let a = campYardGet38(g), h = g.world.hero;
  campLunchHand45(g), campYardSolids38(g, a);
  for (let i = 0; i < a.berries.length; i++) a.berries[i] = Math.max(0, a.berries[i] - dt);
  if (campYardDistance38(h, campYardSpot38) > 1.55 && (g.yardPickupLock38 = !1), g.yardHandWait38 = Math.max(0, (g.yardHandWait38 || 0) - dt), !g.yardHandWait38 && !g.passenger39?.aboard) {
    let i = campYardHedge38.findIndex((b, i3) => !a.berries[i3] && campYardDistance38(h, b) < 1.12);
    i >= 0 && g.bag.length + g.pending.length < g.cap && campLootCanCarry52(g, "berry") ? (a.berries[i] = 28, g.bag.push("berry"), a.field = !0, g.events.push({ type: "toBag", item: "berry", x: campYardHedge38[i].x, y: 0.45, z: campYardHedge38[i].z, slot: g.bag.length - 1 }), g.yardHandWait38 = 0.6, g.yardDirty38 = !0) : !g.yardPickupLock38 && campYardDistance38(h, campYardSpot38) < 1.19 && campYardDeposit38(g) && (g.yardHandWait38 = 0.45, g.yardDirty38 = !0);
  }
  campGardenStep39(g, dt, !0);
  let rate = campYardKitchenShift38(g, dt, !g.passenger39?.aboard);
  campYardRanger38(g, dt * rate), campYardVisitor38(g, dt), campYardPorter38(g, dt * rate);
}
function campYardKitchenShift38(g, dt, manual) {
  let a = campYardGet38(g);
  a.shift = Math.max(0, a.shift - dt), (a.ranger || a.cook || a.host) && !a.shift && a.stock.meals > 0 && (campYardTakeMeals38(g, 1), a.staffMeals++, a.shift = 40, g.yardDirty38 = !0);
  let rate = a.shift ? 1.28 : 1;
  if (a.pot || (a.cook && (!a.garden39 || a.garden39.carrier.phase === "idle") ? campYardCook38(g, !1) : manual && campYardDistance38(g.world.hero, campYardPot38) < 1.08 && campYardCook38(g, !0)), a.pot) {
    let job = a.pot;
    if (job.remaining = Math.max(0, job.remaining - dt * (job.hand ? 1 : rate)), !job.remaining) {
      let qty = job.item === "meat" ? 3 : 2;
      a.stock.meals + qty <= campYardCapacity38(g) && (campYardReceive38(g, "meals", qty), job.hand && a.served++, a.pot = null, g.yardDirty38 = !0);
    }
  }
  return rate;
}
function campYardAway38(g, dt) {
  !Number.isFinite(dt) || dt <= 0 || !campYardReady38(g) || (campGardenStep39(g, dt, !1), campYardKitchenShift38(g, dt, !1), (g.yard38.shop47.phase !== "offer" || g.yard38.shop47.auto) && campYardVisitor38(g, dt, !0));
}
var campGardenPlots39 = [{ x: 5.85, z: -13.7 }, { x: 8.1, z: -13.7 }], campGardenStove39 = { x: 10.42, z: -6.45 }, campGardenBasket39 = 3;
function campGardenRestore39(raw) {
  let r = raw || {}, c = r.carrier || {}, count = (v, max) => Math.floor(campYardNumber38(v, max)), beds = Array.isArray(r.beds) ? r.beds.slice(0, 2).map((b) => {
    let fruit = count(b?.fruit, 3);
    return { fruit, remaining: fruit ? 0 : campYardNumber38(b?.remaining ?? 34, 40) };
  }) : [], phase = ["out", "pick", "home", "back"].includes(c.phase) ? c.phase : "idle", coord = (v, lo2, hi2, origin) => Number.isFinite(v) && v >= lo2 && v <= hi2 ? v : origin;
  return {
    beds,
    manual: count(r.manual, 1e7),
    delivered: count(r.delivered, 1e7),
    automatic: r.automatic !== !1,
    carrier: {
      phase: beds.length ? phase : "idle",
      target: count(c.target, 1),
      qty: phase === "home" ? count(c.qty, campGardenBasket39) : 0,
      x: coord(c.x, -16, 16, campGardenStove39.x),
      z: coord(c.z, -16, 16, campGardenStove39.z),
      rot: Number.isFinite(c.rot) ? c.rot : -1.12,
      wait: campYardNumber38(c.wait, 2)
    }
  };
}
function campGardenGet39(g) {
  let a = campYardGet38(g);
  return a.garden39 || (a.garden39 = campGardenRestore39());
}
function campGardenSpot39(i) {
  let p = campGardenPlots39[i];
  return { x: p.x, z: p.z + 0.73 };
}
function campGardenInfo39(g) {
  let a = campYardGet38(g), s = campGardenGet39(g), ready = s.beds.findIndex((b) => b.fruit > 0), i = ready >= 0 ? ready : s.beds.length > 1 && s.beds[1].remaining < s.beds[0].remaining ? 1 : 0, wild = Math.max(0, a.berries.findIndex((v) => v <= 0));
  return {
    beds: s.beds.length,
    ripe: s.beds.reduce((v, b) => v + b.fruit, 0),
    eta: s.beds.length ? Math.ceil(s.beds[i].remaining) : 0,
    carried: s.carrier.qty,
    onRoute: s.carrier.phase !== "idle",
    automated: !!(a.cook && s.manual && s.automatic),
    harvested: s.manual + s.delivered,
    hand: s.manual,
    bedSpot: s.beds.length ? campGardenSpot39(i) : campYardHedge38[wild]
  };
}
function campGardenTimber39(g, id2) {
  return campYardBagFree38(g, id2) + campDepotFree38(g, id2);
}
function campGardenPlan39(g) {
  let a = campYardGet38(g), s = campGardenGet39(g), second = s.beds.length === 1, prefix = second ? "plank_" : "log_", ids = ["pine", "birch", "spruce", "oak"].map((k) => prefix + k), price = second ? 32 : 18, wood = 2, timber = ids.reduce((n, id2) => n + campGardenTimber39(g, id2), 0), recipe = campKitchenRecipes[g.journeyWalk?.kitchenRecipe], pantry = Math.max(0, a.stock.berry - Math.max(0, (recipe?.berry || 0) - g.bagCount("berry"))), bag = campYardBagFree38(g, "berry"), berries = bag + pantry;
  return { ids, price, wood, timber, bag, berries, possible: s.beds.length < 2 && a.field && (!second || s.manual > 0) && g.coins >= price && timber >= wood && berries >= 1 };
}
function campGardenPlant39(g) {
  if (!campYardReady38(g) || !campYardNear38(g)) return !1;
  let s = campGardenGet39(g), a = campYardGet38(g), pay = campGardenPlan39(g);
  if (!pay.possible) return !1;
  let left = pay.wood;
  for (let id2 of pay.ids) {
    let fromBag = Math.min(left, campYardBagFree38(g, id2));
    for (let i = 0; i < fromBag; i++) g.bag.splice(g.bag.lastIndexOf(id2), 1);
    if (left -= fromBag, left && (left -= campDepotTake38(g, id2, left)), !left) break;
  }
  return pay.bag ? g.bag.splice(g.bag.lastIndexOf("berry"), 1) : a.stock.berry--, g.coins -= pay.price, s.beds.push({ fruit: 0, remaining: 12 }), g.yardDirty38 = !0, !0;
}
function campGardenHarvest39(g, i, n) {
  let s = campGardenGet39(g), b = s.beds[i];
  if (!b || n <= 0) return 0;
  let actual = Math.min(b.fruit, n);
  return actual ? (b.fruit -= actual, b.fruit || (b.remaining = 36 + 4 * i), g.yardDirty38 = !0, actual) : 0;
}
function campGardenStep39(g, dt, manual) {
  let a = campYardGet38(g), s = campGardenGet39(g);
  if (!s.beds.length) return;
  for (let i = 0; i < s.beds.length; i++) {
    let b = s.beds[i];
    if (b.fruit || (b.remaining = Math.max(0, b.remaining - dt), b.remaining || (b.fruit = campGardenBasket39, g.yardDirty38 = !0)), !manual || !b.fruit || g.bag.length + g.pending.length >= g.cap) continue;
    let h = g.world.hero, p = campGardenPlots39[i];
    if (campYardDistance38(h, p) > 1.12) continue;
    let n = campGardenHarvest39(g, i, Math.min(campLootCarryRoom52(g, "berry"), g.cap - g.bag.length - g.pending.length));
    for (let j = 0; j < n; j++)
      g.bag.push("berry"), g.events.push({ type: "toBag", item: "berry", x: p.x, y: 0.53, z: p.z, slot: g.bag.length - 1 });
    s.manual += n;
  }
  if (!a.cook || !s.manual) return;
  let c = s.carrier;
  if (c.phase === "idle") {
    if (c.walking = !1, !s.automatic || a.stock.meat + a.stock.berry >= 5) return;
    let i = s.beds.findIndex((b) => b.fruit > 0);
    if (i < 0) return;
    c.phase = "out", c.target = i, g.yardDirty38 = !0;
  }
  if (c.phase === "out") {
    !s.automatic || !s.beds[c.target]?.fruit ? c.phase = "back" : campYardWalk38(g, c, campGardenSpot39(c.target), dt, 2.25, 0.33) && (c.phase = "pick", c.wait = 1.25, c.walking = !1);
    return;
  }
  if (c.phase === "pick") {
    if (c.wait = Math.max(0, c.wait - dt), c.wait) return;
    s.automatic && (c.qty = campGardenHarvest39(g, c.target, Math.min(campGardenBasket39, campYardCapacity38(g) - a.stock.berry))), c.phase = c.qty ? "home" : "back", g.yardDirty38 = !0;
    return;
  }
  if (c.phase === "home") {
    if (!campYardWalk38(g, c, campYardSpot38, dt, 2.15, 0.42)) return;
    let n = campYardReceive38(g, "berry", c.qty);
    c.qty -= n, s.delivered += n, n && (g.yardDirty38 = !0), c.qty || (c.phase = "back");
    return;
  }
  c.phase === "back" && campYardWalk38(g, c, campGardenStove39, dt, 2.25, 0.38) && (c.phase = "idle", c.walking = !1, c.rot = -1.12, g.yardDirty38 = !0);
}
function campGardenBed39(index) {
  let root = new rt(), base = new CampTimberBatch(), plants = new CampTimberBatch(), blossoms = new CampTimberBatch(), ripe = new CampTimberBatch(), rod = (b, a, c, r, s, col) => campCookRod35(b, a, c, r, s, col, 6), soil = "#70513b", earth = "#8b6a48", split = "#ac814f", cut = "#d9ad72";
  root.name = "Café kitchen garden • " + (index + 1), base.box(0, 0.075, 0, 1.81, 0.135, 1.14, soil);
  for (let z of [-0.56, 0.56])
    base.box(0, 0.14, z, 1.87, 0.23, 0.065, split), base.box(0, 0.263, z, 1.88, 0.035, 0.081, cut);
  for (let x of [-0.9, 0.9]) {
    base.box(x, 0.14, 0, 0.072, 0.23, 1.1, "#976e46");
    for (let z of [-0.54, 0.54])
      base.box(x, 0.18, z, 0.09, 0.36, 0.09, "#95734b"), base.box(x, 0.37, z, 0.095, 0.023, 0.095, cut);
  }
  for (let i = 0; i < 5; i++) base.box(-0.68 + i * 0.34, 0.178, 0, 0.2, 0.075, 0.97, i % 2 ? earth : "#856044");
  for (let x of [-0.79, 0.79])
    rod(base, [x, 0.18, -0.43], [x * 0.91, 0.85, -0.38], 0.029, 0.024, "#a37d4c"), rod(base, [x * 0.94, 0.59, -0.42], [x * 0.94, 0.64, -0.42], 0.041, 0.042, "#d6b888");
  rod(base, [-0.78, 0.64, -0.4], [0.78, 0.64, -0.4], 0.018, 0.02, "#b7935c");
  let ends = [];
  for (let i = 0; i < 6; i++) {
    let x = -0.55 + i % 3 * 0.55, z = -0.19 + Math.floor(i / 3) * 0.38, y = 0.12 + 0.024 * ((i + index) % 3), angle = i * 2.28 + index;
    for (let j = 0; j < 4; j++) {
      let a = angle + j * 1.55, dx2 = 0.159 * Math.cos(a), dz = 0.144 * Math.sin(a), v = y + 0.17 + 0.055 * (j % 2);
      rod(plants, [x, 0.07, z], [x + dx2, v, z + dz], 0.016, 9e-3, "#796547");
      let tip = [x + dx2 * 1.4, v + 0.035, z + dz * 1.4], left = [x + dx2 * 0.55 - 0.09 * Math.sin(a), v + 0.025, z + dz * 0.55 + 0.09 * Math.cos(a)], right = [x + dx2 * 0.55 + 0.09 * Math.sin(a), v + 0.022, z + dz * 0.55 - 0.09 * Math.cos(a)], crease = [x + dx2 * 0.73, v + 0.065, z + dz * 0.73], stem = [x + dx2 * 0.1, v - 0.073, z + dz * 0.1];
      if (plants.face(stem, left, crease, j % 2 ? "#658a59" : "#577d53"), plants.face(stem, crease, right, "#416e50"), plants.face(crease, left, tip, "#83a36b"), plants.face(crease, tip, right, "#719765"), j < 2) {
        let fx2 = x + dx2 * 1.04, fz = z + dz, fy = v + 0.045;
        campCookVessel35(blossoms, fx2, fz, [[0.011, fy - 0.015], [0.026, fy + 5e-3, "#ded3ab"], [0.018, fy + 0.033, "#f0dec6"], [1e-3, fy + 0.043, "#cfad72"]], 5), campCookVessel35(ripe, fx2, fz, [[0.01, fy - 0.05], [0.062, fy - 0.02, "#454c70"], [0.061, fy + 0.026, "#585b89"], [0.032, fy + 0.062, "#7978a1"], [8e-3, fy + 0.057, "#4c4f6a"]], 7);
      }
    }
    i % 2 && ends.push(ripe.ps.length / 3);
  }
  index || (rod(base, [0.8, 0.14, 0.58], [0.8 - 0.02, 0.6, 0.58 - 0.04], 0.025, 0.023, "#a4804e"), base.box(0.8 - 0.02, 0.55, 0.58, 0.28, 0.155, 0.044, "#729083"), base.box(0.8 - 0.04, 0.54, 0.58 + 0.025, 0.085, 0.052, 0.012, "#efe1b3", 0.18), campCookVessel35(base, -1.05, -0.43, [[0.01, 0.02], [0.135, 0.03, "#4d7973"], [0.145, 0.22, "#79a199"], [0.12, 0.29, "#68938c"], [0.098, 0.29, "#a6b9a5"], [0.07, 0.245, "#395d58"]], 10), rod(base, [-1.13, 0.1, -0.43], [-1.3, 0.23, -0.46], 0.063, 0.035, "#82a79b"), rod(base, [-1.31, 0.235, -0.46], [-1.34, 0.25, -0.46], 0.049, 0.056, "#b9bb9a"));
  let frame = base.mesh("Raised timber and soil"), leaves = plants.mesh("Bilberry leaves"), flower = blossoms.mesh("Bilberry bloom"), fruit = ripe.mesh("Ripe crop");
  return root.position.set(campGardenPlots39[index].x, 0, campGardenPlots39[index].z), leaves.position.y = flower.position.y = fruit.position.y = 0.18, root.add(frame, leaves, flower, fruit), { root, leaves, flower, fruit, ends };
}
function campGardenCarry39() {
  let b = new CampTimberBatch(), y = 0.01;
  campCookVessel35(b, 0, 0, [[0.01, y], [0.145, y + 0.025, "#876745"], [0.199, y + 0.147, "#af8853"], [0.207, y + 0.179, "#d0a368"], [0.196, y + 0.192, "#c59961"], [0.174, y + 0.174, "#795e45"]], 12);
  for (let j = 0; j < 3; j++) campCookVessel35(b, 0, 0, [[0.154 + j * 0.014, y + 0.048 + j * 0.035], [0.16 + j * 0.014, y + 0.062 + j * 0.035, "#c39964"]], 12);
  for (let j = 0; j < 8; j++) {
    let end = (v) => [0.178 * Math.cos(v), y + 0.17 + 0.19 * Math.sin(v), 0];
    campCookRod35(b, end(j * Math.PI / 8), end((j + 1) * Math.PI / 8), 0.017, 0.017, "#a88855", 6);
  }
  for (let [x, z, h] of [[-0.08, 0, 0.162], [0.075, 0.05, 0.17], [0.02, -0.067, 0.195]]) campCookVessel35(b, x, z, [[0.017, h], [0.061, h + 0.019, "#505378"], [0.055, h + 0.068, "#66658c"], [0.02, h + 0.082, "#8382a4"]], 7);
  return b.mesh("Kitchen garden • full basket");
}
function campGardenPaint39(view, a, near) {
  let s = a.garden39;
  if (!s?.beds.length) return;
  let beds = view.gardenBeds39 ??= [];
  for (let i = 0; i < s.beds.length; i++) {
    beds[i] || (beds[i] = campGardenBed39(i), view.root.add(beds[i].root));
    let bed = beds[i], data = s.beds[i], growth = data.fruit ? 1 : 1 - Math.min(1, data.remaining / (36 + 4 * i));
    bed.root.visible = near, near && (bed.leaves.scale.set(1, 0.57 + 0.43 * growth, 1), bed.flower.visible = !data.fruit && growth > 0.5, bed.fruit.visible = data.fruit > 0, campDrawRange67(bed.fruit.geometry, data.fruit ? bed.ends[data.fruit - 1] : 0));
  }
  let c = s.carrier;
  !view.gardenBasket39 && c.qty && (view.gardenBasket39 = campGardenCarry39(), view.root.add(view.gardenBasket39));
  let basket = view.gardenBasket39;
  if (basket && (basket.visible = near && c.qty > 0, basket.visible)) {
    let sway = view.g.time * 7, sn2 = Math.sin(c.rot), co2 = Math.cos(c.rot);
    basket.position.set(c.x + co2 * 0.26 + sn2 * 0.1, 0.47 + (c.walking ? 0.021 * Math.sin(sway) : 0), c.z - sn2 * 0.26 + co2 * 0.1), basket.rotation.set(0, c.rot, c.walking ? 0.062 * Math.sin(sway) : 0);
  }
}
function campGardenMount39(d) {
  let w = estateWords, card = document.createElement("section");
  card.className = "garden39-card", card.innerHTML = '<div class="garden39-emblem" aria-hidden="true">' + ia("berry") + '</div><div class="garden39-text"><strong></strong><small></small></div><div class="garden39-buttons"><button type="button" data-garden39="visit"></button><button type="button" data-garden39="plant"></button><button type="button" data-garden39="auto"></button></div>', d.q(".yard38-tools").before(card), d.gardenCard = card, card.querySelector("strong").textContent = w("Кухонный огород", "Kitchen garden"), card.addEventListener("click", (e) => {
    let button = e.target.closest("[data-garden39]");
    if (!button) return;
    let g = d.g, s = campGardenGet39(g), act = button.dataset.garden39;
    if (act === "visit") {
      d.hud.walkGarden39();
      return;
    }
    if (act === "auto") {
      s.automatic = !s.automatic, g.yardDirty38 = !0, d.save(), d.draw();
      return;
    }
    if (!campYardNear38(g)) {
      d.go(campYardSpot38, "yardStore38");
      return;
    }
    campGardenPlant39(g) && (pt.play("upgrade_bought"), d.save(), d.draw());
  });
}
function campGardenDraw39(d) {
  let w = estateWords, g = d.g, a = campYardGet38(g), s = campGardenGet39(g), card = d.gardenCard;
  if (!card || (card.hidden = !a.field && !s.beds.length, card.hidden)) return;
  let n = s.beds.length, I = campGardenInfo39(g), plan = n < 2 ? campGardenPlan39(g) : null, btn = (id2) => card.querySelector("[data-garden39=" + id2 + "]"), visit = btn("visit"), plant = btn("plant"), auto = btn("auto"), write = (node, txt) => {
    node.textContent !== txt && (node.textContent = txt);
  }, status = "";
  if (n ? I.carried ? status = w("В корзине повара · ", "Cook’s basket · ") + I.carried : I.onRoute ? status = w("Повар на тропе к огороду.", "The cook is on the garden path.") : s.manual ? status = I.ripe ? w("Спело ягод · ", "Ripe berries · ") + I.ripe : w("До урожая · ", "Next crop · ") + I.eta + w(" с", "s") : status = w("Снимите первый урожай сами.", "Pick the first crop yourself.") : status = w("Две жерди и ягода для первой грядки.", "Two logs and a berry start the first bed."), n && (!s.manual || I.carried || I.onRoute) && I.eta && !I.ripe && (status += " · " + I.eta + w(" с", "s")), write(card.querySelector("small"), status), visit.hidden = !n && plan.berries > 0, write(visit, n ? w("К грядке", "Visit bed") : w("За ягодой", "Find a berry")), plant.hidden = !plan || n === 1 && !s.manual, !plant.hidden) {
    plant.disabled = !plan.possible;
    let need = w(...n ? ["2 доски", "2 planks"] : ["2 бревна", "2 logs"]);
    write(plant, (n ? w("Вторая грядка", "Second bed") : w("Посадить", "Plant bed")) + " · " + plan.price + " " + w("мон.", "coins") + " · " + need + " · 1 " + w("ягода", "berry"));
  }
  auto.hidden = !n || !s.manual || !a.cook, auto.hidden || (auto.setAttribute("aria-pressed", String(s.automatic)), write(auto, s.automatic ? w("Сбор поваром ✓", "Cook picks ✓") : w("Поручить повару", "Assign cook"))), card.dataset.gardenState = I.ripe ? "ripe" : n ? "growing" : "empty";
}
function campTownText46(el2, value) {
  let text = String(value);
  el2.textContent !== text && (el2.textContent = text);
}
function campTownTabs46(panel, hud, g, active) {
  let sheet = panel.querySelector(".sheet"), w = estateWords;
  sheet.classList.add("town46-sheet", "town46-pair");
  let head = sheet.querySelector(".sheet-h"), tabs = document.createElement("nav");
  tabs.className = "town46-tabs", tabs.setAttribute("aria-label", w("Двор и костёр", "Yard and campfire")), head.append(tabs);
  for (let [id2, label, open] of [["yard", w("Лесной двор", "Forest yard"), () => hud.openYard38()], ["fire", w("У костра", "Campfire"), () => hud.openCampKitchen()]]) {
    let b = document.createElement("button");
    b.type = "button", b.textContent = label, b.dataset.townTab46 = id2, id2 === active && b.setAttribute("aria-current", "page"), b.onclick = () => {
      id2 !== active && open();
    }, tabs.append(b);
  }
}
function campYardMount46(d) {
  let p = d.panel, g = d.g, w = estateWords, q = d.q;
  campTownTabs46(p, d.hud, g, "yard");
  let card = document.createElement("section");
  card.className = "town46-card town46-stove", card.innerHTML = '<i class="town46-pot" aria-hidden="true"></i><div class="town46-pot-copy"><h3></h3><small></small><progress max="1" hidden></progress></div><button type="button" data-yard-pot46></button>', q(".yard38-strip").after(card), card.querySelector("h3").textContent = w("Очаг и повар", "Cooking hearth"), card.querySelector("button").onclick = () => d.act("pot"), d.foodOrder53 = campFoodCard53(d.hud, g, "yard", card);
  let crew = document.createElement("section");
  crew.className = "town46-card town46-home", crew.innerHTML = '<h3></h3><div class="town46-people"></div>', q(".yard38-crew").before(crew);
  for (let key of ["ranger", "cook", "host"]) crew.lastChild.append(d.buttons[key]);
  crew.append(d.buttons.house);
  let store = document.createElement("details");
  store.className = "town46-card town46-pantry", store.innerHTML = "<summary></summary>", store.firstChild.textContent = w("Кладовая и снабжение", "Pantry & supplies"), q(".yard38-tools").before(store), store.append(q(".yard38-head"), q(".yard38-ledger"), d.buttons.gear, q(".yard38-tools"));
  let qfield = q(".yard38-next");
  q(".yard38-main").prepend(qfield);
}
function campYardDraw46(d) {
  let g = d.g, a = campYardGet38(g), q = d.q, w = estateWords, s = a.stock, card = q(".town46-stove"), pot = a.pot, used = campYardBeds38(g), free = used < 1 + a.housing, field = campYardFieldLesson38(g), cook = campYardCookingLesson38(g), order = campFoodOrder53(g);
  d.foodOrder53(order);
  let remaining = pot ? Math.ceil(pot.remaining) : 0, near = campYardDistance38(g.world.hero, campYardPot38) < 1.08, note = pot ? remaining ? w("Готовится · ", "Cooking · ") + remaining + w(" с", " s") : w("Готово · кладовая полна", "Ready · pantry full") : s.meals >= campYardCapacity38(g) - 1 ? w("Кладовая полна", "Pantry full") : s.meat + s.berry ? a.cook ? w("Повар на смене", "Cook on duty") : w("Припасы готовы", "Ingredients ready") : w("Нужны мясо или ягоды", "Needs meat or berries");
  campTownText46(card.querySelector("h3"), pot ? pot.item === "meat" ? w("Мясная похлёбка", "Meat stew") : w("Ягодная каша", "Berry porridge") : w("Очаг и повар", "Cooking hearth"));
  let idle = a.cook && !pot && !s.meat && !s.berry && s.meals < campYardCapacity38(g) - 1 ? order.meals >= order.target ? w("Обеды готовы", "Meals ready") : order.incoming ? w("Ждём доставку", "Awaiting supplies") : note : note;
  campTownText46(card.querySelector("small"), idle);
  let bar = card.querySelector("progress");
  bar.hidden = !pot, pot && (bar.value = 1 - pot.remaining / (pot.hand ? 5 : 8), bar.setAttribute("aria-label", w("Готовность обеда", "Meal progress")));
  let fire = card.querySelector("button"), visitHearth = !!(a.cook || pot);
  campTownText46(fire, visitHearth ? near ? w("У очага", "At the hearth") : w("К очагу", "Visit hearth") : w("Готовить", "Cook")), fire.disabled = visitHearth ? near : !s.meat && !s.berry || s.meals >= campYardCapacity38(g) - 1;
  let crew = q(".town46-home");
  campTownText46(crew.querySelector("h3"), w("Жильё · ", "Housing · ") + used + "/" + (1 + a.housing));
  for (let [id2, role, fee, lesson, required] of [
    ["ranger", w("Егерь", "Ranger"), 35, field, w("Нужна ягода", "Pick a berry")],
    ["cook", w("Повар", "Cook"), 45, cook, w("Нужен обед", "Cook a meal")],
    ["host", w("Снабженец", "Steward"), 60, a.guests > 0, w("Нужен гость", "Serve a guest")]
  ]) {
    let b = d.buttons[id2], hired = a[id2], status = hired ? w("На смене", "On duty") : lesson ? free ? w("Нанять · ", "Hire · ") + fee : w("Нет мест", "No bed") : required, stamp = [hired, b.disabled, status, role].join("|");
    if (b.dataset.stamp !== stamp) {
      b.dataset.stamp = stamp, b.replaceChildren();
      let image = document.createElement("i"), title = document.createElement("strong"), line = document.createElement("small");
      image.setAttribute("aria-hidden", "true"), title.textContent = role, line.textContent = status, b.append(image, title, line), b.classList.toggle("town46-employed", hired), b.setAttribute("aria-label", role + " · " + status);
    }
  }
  let next = q(".yard38-next"), visit = d.buttons.visit, learn = d.buttons.learn;
  if (next.hidden = learn.hidden && visit.hidden, next.hidden || campTownText46(next, field ? !cook && !pot && s.meat + s.berry ? w("Припасы для первого обеда готовы", "Ready for your first meal") : cook ? w("Приём припасов", "Pantry delivery") : w("Отнесите припасы во двор", "Bring provisions to the yard") : w("Соберите первые ягоды", "Pick the first berries")), d.gardenCard && !d.gardenCard.hidden) {
    let c = campGardenGet39(g), i = campGardenInfo39(g), v = d.gardenCard.querySelector("[data-garden39=visit]");
    campTownText46(d.gardenCard.querySelector("strong"), w("Ягодник", "Berry patch")), c.beds.length && i.ripe && (campTownText46(d.gardenCard.querySelector("small"), w("Грядки · ", "Beds · ") + c.beds.length + w("  •  Спело · ", "  •  Ripe · ") + i.ripe), campTownText46(v, w("Собрать", "Gather")));
  }
}
function campBreadMount46(d) {
  let p = d.panel, w = estateWords, q = (k) => p.querySelector(k);
  p.querySelector(".sheet").classList.add("town46-sheet");
  let banner = document.createElement("div");
  banner.className = "town46-bakery", banner.setAttribute("aria-hidden", "true"), q(".sl42-stores").before(banner);
  let row = q(".sl42-stores");
  row.classList.add("town46-card");
  for (let [i, icon] of ["wheat", "oven", "loaf"].entries()) row.children[i].dataset.breadArt = icon;
  let staff = document.createElement("section");
  staff.className = "town46-card town46-staff";
  for (let [i, id2] of ["farmer", "baker", "carter"].entries()) {
    let role = document.createElement("div"), name = [w("Земледелец", "Farmer"), w("Пекарь", "Baker"), w("Возчик", "Carter")][i];
    role.dataset.breadArt = id2, role.innerHTML = '<i aria-hidden="true"></i><b></b><small></small>', role.querySelector("b").textContent = name, staff.append(role);
  }
  row.after(staff);
  let controls = document.createElement("section");
  controls.className = "town46-card town46-work", staff.after(controls), controls.append(q(".sl42-town"), q(".sl42-progress"), q(".sl42-hint"), q(".sl42-actions"));
  let contract = q(".sl42-contract"), bar = document.createElement("progress"), title = document.createElement("h3");
  title.textContent = w("Подряд улицы", "Street contract"), bar.max = 1, bar.setAttribute("aria-label", w("Средства на следующий дом", "Funding for the next home")), contract.prepend(title, bar), q(".sl42-fair").classList.add("town46-card"), contract.classList.add("town46-card");
}
function campBreadDraw46(d, plan) {
  let g = d.g, s = g.sloboda42, q = (k) => d.panel.querySelector(k), w = estateWords, cells = q(".sl42-stores").children, labels = [w("Снопы", "Sheaves"), w("Печь", "Oven"), w("Хлеб", "Bread")];
  [s.grain, s.oven ? Math.ceil(s.oven.left) + w(" с", " s") : w("Свободна", "Idle"), s.bread].forEach((v, i) => {
    campTownText46(cells[i].querySelector("strong"), v), campTownText46(cells[i].querySelector("small"), labels[i]);
  });
  for (let [i, role] of [...q(".town46-staff").children].entries()) {
    let p = s.people[i], active = !!p && s.auto && (!!p.load || campSlobodaCanPay42(g, s, p));
    role.classList.toggle("town46-unhired", !p), role.classList.toggle("town46-on", active), campTownText46(role.querySelector("small"), active ? w("На смене", "On duty") : p ? w("Отдыхает", "Off duty") : w("Свободно", "Vacant"));
  }
  campTownText46(q(".sl42-town b"), w("Жители · ", "Residents · ") + s.people.length + "/" + s.houses), campTownText46(q(".sl42-town span"), w("В пути · ", "In transit · ") + (s.dock + s.wagon));
  let hint = q(".sl42-hint"), tip = d.notice || plan.note;
  if (!d.notice)
    if (plan.main === "work") {
      let t = campSlobodaTarget42(g);
      tip = t?.kind === "station" ? w("Корзина готова к отправке", "Bread basket ready") : t?.kind === "field" ? w("Рожь созрела", "Rye is ripe") : s.oven ? w("Подождите у печи", "Stay by the oven") : s.handGrain ? w("Снопы в руках", "Carrying sheaves") : w("Печь в слободе", "Hamlet oven");
    } else plan.main === "build" && !d.missing("build") ? tip = w("Дом откроет место для жителя", "A cottage adds one bed") : plan.main === "hire" && !d.missing("hire") ? tip = w("Есть свободное жильё", "Vacant cottage") : s.people.length === 3 && !s.handBread && !s.handGrain && (tip = s.auto ? w("Бригада работает", "Crew on duty") : w("Бригада отдыхает", "Crew resting"));
  campTownText46(hint, tip);
  let c = s.contract, sec = q(".sl42-contract");
  if (!sec.hidden && c) {
    let need = campStreetNeed42(s), cost = need ? campSlobodaCosts42[s.houses]?.coins : campSlobodaFees42[s.people.length], b = sec.querySelector("button"), bar = sec.querySelector("progress");
    b.setAttribute("aria-label", w("Отчислять четверть выручки на строительство", "Save a quarter of trade receipts for housing")), bar.hidden = !(c.active && cost), bar.hidden || (bar.value = Math.min(1, c.fund / cost));
  }
}
function campAwayView46(hud, coins, callback, notes, report) {
  hud.openOffline(coins, callback);
  let p = hud.sheet, box = p.querySelector(".off"), sheet = p.querySelector(".sheet"), w = estateWords, button = box.querySelector("[data-k=take]");
  sheet.classList.add("town46-sheet", "town46-away");
  let count = (n) => Math.round(n).toLocaleString(qa() === "ru" ? "ru-RU" : "en-US"), amount = report?.income || coins, hero = document.createElement("section");
  hero.className = "town46-gold";
  let art = document.createElement("i");
  art.setAttribute("aria-hidden", "true"), hero.append(art);
  let num = box.querySelector(".off-n"), time = box.querySelector(".off-t");
  amount ? (num.querySelector("b").textContent = "+" + count(amount), num.setAttribute("aria-label", w("Выручка · ", "Revenue · ") + count(amount))) : (num.hidden = !0, hero.classList.add("town46-no-coins"));
  let secs = Math.floor(report?.seconds || 0), minutes = Math.floor(secs / 60);
  if (time.textContent = secs ? w("Время отсутствия · ", "Time away · ") + (minutes ? count(minutes) + w(" мин", " min") : count(secs) + w(" с", " s")) : w("Смена завершена", "Shift complete"), report?.northCappedSeconds) {
    let credited = count(report.northCappedSeconds / 60);
    time.append(document.createElement("br"), w("Северный посёлок · учтено " + credited + " мин", "Northern settlement · " + credited + " min counted"));
  }
  hero.append(num, time), box.prepend(hero);
  let grid = document.createElement("div");
  grid.className = "town46-away-goods";
  for (let [key, icon, label] of [["boards", "board", w("Доски", "Planks")], ["guests", "bed", w("Гости", "Guests")], ["meals", "meal", w("Подано обедов", "Meals served")], ["nurseryLogs", "log", w("Брёвна из питомника", "Nursery logs")], ["avenueTrees", "nursery48", w("Деревья на аллее", "Garden trees")], ["kits50", "kit", w("Мебельные комплекты", "Furniture kits")]]) {
    let qty = report?.[key] || 0;
    if (!qty) continue;
    let tile = document.createElement("span");
    tile.dataset.awayGoods = key, tile.innerHTML = '<i aria-hidden="true"></i><b></b><small></small>', key === "nurseryLogs" || key === "avenueTrees" || key === "kits50" ? (tile.firstChild.className = "eh46-icon", tile.firstChild.dataset.eart = icon) : tile.firstChild.style.setProperty("--goods", "var(--town46-" + icon + ")"), tile.querySelector("b").textContent = "+" + count(qty), tile.lastChild.textContent = label, grid.append(tile);
  }
  grid.childElementCount && button.before(grid);
  let lines = [...notes || []];
  if (report?.guestShop51 && lines.push(estateWords("Покупки экскурсантов · ", "Tourist purchases · ") + count(report.guestShop51)), report?.stocked50 && lines.push(w("Столярная приняла досок · ", "Planks received at the joinery · ") + count(report.stocked50)), report?.orders50 && lines.push(w("Выполнено мебельных заказов · ", "Furniture orders filled · ") + count(report.orders50)), (report?.freightSaw || report?.freightStored) && lines.push(w("Тележка из депо · на пилораму ", "Station cart · sawmill ") + count(report.freightSaw) + w(", на склад ", ", depot ") + count(report.freightStored)), report?.shopSales && lines.push(w("Покупки в лавке · ", "Shop purchases · ") + count(report.shopSales)), report?.pantry && lines.push(w("В кладовую поступило обедов · ", "Meals delivered to the pantry · ") + count(report.pantry)), lines.length) {
    let detail = document.createElement("details"), list = document.createElement("ul"), sum = document.createElement("summary");
    detail.className = "town46-notes", sum.textContent = w("Отчёт смены", "Shift report"), list.className = "estate-return";
    for (let note of lines) {
      let li2 = document.createElement("li");
      li2.textContent = note, list.append(li2);
    }
    detail.append(sum, list), button.before(detail);
  }
  button.textContent = w("К игре", "Resume");
}
function campShopWords47(info) {
  let w = estateWords;
  return info.open ? info.phase === "waiting" ? w("Ждём покупателя", "Waiting for the buyer") : info.phase === "packed" ? w("Заказ готов к выдаче", "Packed for pickup") : info.phase === "paid" ? w("Покупатель забрал заказ", "Order collected") : w("Заказ гостя", "Guest order") : w("Накормите первого гостя во дворе", "Serve the first guest in the yard");
}
function campShopYardEntry47(desk) {
  let w = estateWords, entry = document.createElement("button");
  entry.type = "button", entry.className = "shop47-yard-link", entry.dataset.shop47 = "visit", entry.innerHTML = campEstateIcon46("kiosk") + "<span><b>" + w("Лавка лесного двора", "Woodland shop") + '</b><small></small></span><i aria-hidden="true">›</i>', desk.panel.querySelector(".town46-home").after(entry), entry.onclick = () => desk.hud.openYardShop47("yard"), desk.shopEntry47 = entry;
}
function campShopSheet47(desk, source) {
  let g = desk.g, hud = desk.hud, w = estateWords;
  if (!campYardReady38(g)) return;
  desk.stop();
  let art = campEstateIcon46, goods = art("hide"), title = w("Лавка лесного двора", "Woodland shop"), body = '<div class="shop47-body"><section class="shop47-order"><div class="shop47-counter"><span class="shop47-awning" aria-hidden="true"></span><div class="shop47-product">' + goods + '</div><div class="shop47-spec"><small data-shop-label></small><h3 data-shop-name></h3><span class="shop47-quantity" data-shop-qty></span></div></div><div class="shop47-slip"><p class="shop47-status" role="status" data-shop-state></p><div class="shop47-price">' + art("coin") + "<span><b data-shop-price></b><small>" + w("В кассу", "To till") + '</small></span></div></div><button class="shop47-confirm" type="button" data-shop-accept></button></section><button class="shop47-shift" type="button" role="switch" data-shop-auto><i class="shop47-portrait" aria-hidden="true"></i><span><b>' + w("Автозаказы", "Repeat orders") + '</b><small data-shop-worker></small></span><i class="shop47-toggle" aria-hidden="true"></i></button><div class="shop47-freight" data-shop-transit hidden>' + art("kit") + "<span>" + w("Мебель", "Furniture") + '</span><b></b></div><div class="shop47-receipt" data-shop-ledger><span></span><b>' + art("coin") + "<em></em></b></div></div>", wrap = hud.mountSheet("yard-shop47", art("kiosk"), title, body, "shop47-sheet");
  if (desk.shopPanel47 = wrap, source === "yard") {
    let head = wrap.querySelector(".sheet-h"), back = head.querySelector(".eh46-back");
    back || (back = hud.estate46.backButton("", () => {
    }), head.querySelector(".ico").hidden = !0, head.prepend(back)), back.setAttribute("aria-label", w("Назад в Лесной двор", "Back to the forest yard")), back.title = back.getAttribute("aria-label"), back.onclick = () => {
      hud.openYard38();
      let entry = desk.shopEntry47;
      entry?.isConnected && (entry.focus({ preventScroll: !0 }), entry.scrollIntoView({ block: "nearest" }));
    };
  }
  let q = (k) => wrap.querySelector(k);
  q("[data-shop-accept]").onclick = () => {
    let button = q("[data-shop-accept]");
    if (button.dataset.walk === "1") {
      desk.go(campYardSpot38, "shopVisit47") || (wrap.shopRouteFailedUntil = performance.now() + 2600, campShopDraw47(desk));
      return;
    }
    campShopAccept47(g, button.dataset.kind) && (pt.play("pickup_log", { vol: 0.26 }), desk.save()), campShopDraw47(desk);
  }, q("[data-shop-auto]").onclick = () => {
    campShopToggle47(g) && desk.save(), campShopDraw47(desk);
  }, campShopDraw47(desk);
}
function campShopDraw47(desk) {
  let panel = desk.shopPanel47, entry = desk.shopEntry47;
  if (!panel?.isConnected && !entry?.isConnected) return;
  let info = campShopInfo47(desk.g), w = estateWords, kit = info.kind === "kit", goods = kit ? w("Комплект мебели", "Furniture kit") : info.qty === 1 ? w("Шкура", "Hide") : w("Шкуры", "Hides");
  if (entry?.isConnected) {
    let badge = info.phase === "offer" ? goods + " × " + info.qty : campShopWords47(info);
    campTownText46(entry.querySelector("small"), badge);
  }
  if (!panel?.isConnected) return;
  let q = (k) => panel.querySelector(k), hero = q(".shop47-product i"), confirm = q("[data-shop-accept]"), shift = q("[data-shop-auto]");
  hero.dataset.eart = kit ? "kit" : "hide", campTownText46(q("[data-shop-label]"), campShopWords47(info)), campTownText46(q("[data-shop-name]"), goods), campTownText46(q("[data-shop-qty]"), w("Заказ · ", "Order · ") + info.qty), campTownText46(q("[data-shop-price]"), "+" + info.price.toLocaleString(qa()));
  let status = info.phase === "waiting" || info.phase === "packed" ? w("Отложено для гостя · ", "Reserved for pickup · ") + info.qty : info.phase === "paid" ? w("Оплата в кассе", "Paid to the till") : w("Свободно · ", "Available · ") + info.stock, walk = info.phase === "offer" && !info.canAccept && !kit && !info.near && info.bagStock >= info.qty, freight = desk.g.store44?.shopFreight47, transit = q("[data-shop-transit]"), caption = freight && freight !== "idle" && freight !== "stock" ? campShopFreightCaption47(desk.g) : "";
  transit.hidden = !caption, caption && campTownText46(transit.querySelector("b"), caption);
  let reserved = !kit && info.phase === "offer" && info.stock === 0 && info.bagStock === 0 && desk.g.yard38.stock.hide + desk.g.bagCount("hide") > 0, detail = walk ? w("В рюкзаке · ", "In pack · ") + info.bagStock : reserved ? w("Шкуры в резерве", "Hides are reserved") : status;
  campTownText46(q("[data-shop-state]"), performance.now() < panel.shopRouteFailedUntil ? w("Тропа пока закрыта", "Path unavailable") : detail);
  let offer = info.phase === "offer";
  confirm.dataset.kind = info.kind, confirm.hidden = info.open && !offer, confirm.disabled = !(info.canAccept || walk), confirm.dataset.walk = walk ? "1" : "0";
  let action = walk ? w("К прилавку", "Go to counter") : info.canAccept ? w("Принять заказ", "Accept order") : info.open ? w("Ждём товар", "Awaiting stock") : w("Лавка закрыта", "Shop locked");
  campTownText46(confirm, action), shift.disabled = !info.canRepeat, shift.setAttribute("aria-checked", String(info.auto));
  let reason = info.canRepeat ? info.auto ? info.onShift ? w("Снабженец на смене", "Steward on duty") : w("Смене нужен обед", "Meal needed for shift") : w("Снабженец готов", "Steward ready") : info.orders ? w("Нужен снабженец", "Hire the steward") : w("После первого заказа", "After the first sale");
  campTownText46(q("[data-shop-worker]"), reason), q("[data-shop-ledger]").hidden = info.orders === 0, info.orders && (campTownText46(q("[data-shop-ledger]>span"), w("Продажи · ", "Sales · ") + info.orders.toLocaleString(qa())), campTownText46(q("[data-shop-ledger] em"), "+" + info.gross.toLocaleString(qa())));
}
var CampYardDesk38 = class {
  constructor(g, hud, save, stop, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.stop = stop, this.blocked = blocked;
  }
  go(spot, tag) {
    return this.hud.walkHunt?.(spot, tag) ? (this.target = tag, this.hud.closeSheet(), !0) : !1;
  }
  open() {
    let g = this.g, w = estateWords;
    if (!campYardReady38(g)) return;
    this.inside = campYardNear38(g);
    let panel = this.hud.mountSheet(
      "yard38",
      it.bag,
      w("Лесной двор", "Forest yard"),
      '<div class="yard38-head"><div class="yard38-picture" aria-hidden="true"></div><div><small></small><strong></strong></div></div><div class="yard38-strip"></div><p class="yard38-next"></p><p class="yard38-ledger" hidden></p><div class="yard38-main"></div><div class="yard38-crew"></div><div class="yard38-tools"></div>',
      "yard38-sheet"
    );
    this.panel = panel, this.q = (sel) => panel.querySelector(sel), this.buttons = {};
    let outing = document.createElement("button");
    outing.type = "button", outing.className = "ex39-entry", outing.dataset.outing39 = "yard", this.q(".yard38-tools").after(outing), outing.onclick = () => this.hud.openOutings39();
    for (let [area, ids] of [["main", ["learn", "visit"]], ["crew", ["ranger", "cook", "house", "host", "gear"]], ["tools", ["supply", "pack"]]])
      for (let id2 of ids) {
        let b = document.createElement("button");
        b.type = "button", b.dataset.yard38 = id2, this.q(".yard38-" + area).append(b), this.buttons[id2] = b, b.onclick = () => this.act(id2);
      }
    campGardenMount39(this), campYardMount46(this), campShopYardEntry47(this), this.draw();
  }
  act(id2) {
    let g = this.g, a = campYardGet38(g);
    if (id2 === "learn") {
      let i = a.berries.findIndex((v) => !v);
      this.go(campYardHedge38[Math.max(0, i)], "yardBerry38");
      return;
    }
    if (id2 === "visit" || id2 === "supply") {
      this.go(campYardSpot38, "yardStore38");
      return;
    }
    if (id2 === "pot") {
      this.go(campYardPot38, "yardPot38");
      return;
    }
    if (!campYardNear38(g)) {
      this.go(campYardSpot38, "yardStore38");
      return;
    }
    id2 === "pack" ? campYardPack38(g) && (pt.play("pickup_log", { vol: 0.38 }), this.save()) : campYardBuy38(g, id2) && (pt.play("upgrade_bought"), this.save()), this.draw();
  }
  draw() {
    let g = this.g, a = campYardGet38(g), s = a.stock, w = estateWords, near = campYardNear38(g), field = campYardFieldLesson38(g), cooking = campYardCookingLesson38(g), used = campYardBeds38(g), beds = 1 + a.housing, free = used < beds, planks = campYardPlankCount38(g), write = (n, text) => {
      n.textContent !== text && (n.textContent = text);
    };
    write(this.q(".yard38-head small"), a.housing === 0 ? w("Палаточный лагерь", "Tent camp") : a.housing === 1 ? w("Дом лесников", "Foresters’ lodge") : w("Лесная слобода", "Woodland hamlet")), write(this.q(".yard38-head strong"), w("Места ", "Beds ") + used + "/" + beds + "  ·  " + w("Гости ", "Guests ") + a.guests);
    let outing = this.q("[data-outing39]");
    outing.hidden = !(g.township38?.level >= 1 || g.forestLine38?.rail), outing.hidden || write(outing, w("Лесные экскурсии", "Woodland excursions") + (g.outings39?.trip ? " · " + campOutingCaption39(g) : ""));
    let items = [["meat", w("Мясо", "Meat"), s.meat], ["berry", w("Ягоды", "Berries"), s.berry], ["hide", w("Шкуры", "Hides"), s.hide], ["meals", w("Обеды", "Meals"), s.meals]], strip = this.q(".yard38-strip");
    if (!strip.children.length) for (let [id2, label] of items) {
      let span = document.createElement("span");
      span.innerHTML = '<i aria-hidden="true">' + (id2 === "meals" ? this.bowl() : ia(id2)) + "</i><b></b><small></small>", span.lastChild.textContent = label, strip.append(span);
    }
    items.forEach(([id2, label, count], i) => {
      write(strip.children[i].children[1], String(count)), write(strip.children[i].children[2], label);
    });
    let ledger = this.q(".yard38-ledger");
    ledger.hidden = !cooking;
    let labels = { yardMeals45: ["общая кладовая", "common pantry"], pad_hide: ["прилавок шкур", "hide stall"], tan_hide: ["дубильня", "tannery"], pad_fur: ["меховой прилавок", "fur stall"], jam_berry: ["варочная", "preserve kitchen"], lodge_meat: ["коптильня", "smokehouse"], pad_meat: ["мясной прилавок", "meat stall"] };
    if (cooking) {
      let port = a.porter, route = port.qty && labels[port.dest];
      write(ledger, campLunchCaption45(g) || (g.campKitchen?.delivered45 ? w("С костра доставлено ", "Delivered from the fire ") + g.campKitchen.delivered45 + " · " : "") + (route ? w("Груз ", "Delivery ") + port.qty + " → " + w(...route) : a.shift ? w("Смена сыта · ускорение ещё ", "Shift fed · boost for ") + Math.ceil(a.shift) + w(" с", "s") + "  ·  " + w("Гость +9 мон.", "Guest +9 coins") : w("Смена ×1 обед · гость +9 мон. в кассу", "Shift ×1 meal · guest +9 coins at the till")));
    }
    let set = (id2, label, disabled = !1, hidden = !1) => {
      let b = this.buttons[id2];
      b.hidden = hidden, b.disabled = disabled, ["ranger", "cook", "host"].includes(id2) || campTownText46(b, label);
    }, carries = g.bagCount("berry") + g.bagCount("meat") + campTravoisCount(g, "meat");
    campGardenDraw39(this), set("learn", w("К черничнику", "To the berry patch"), !1, field && (carries > 0 || s.meat + s.berry > 0 || cooking));
    let pot = field && !cooking && (s.meat + s.berry > 0 || !!a.pot);
    set("visit", pot ? w("К котелку", "To the cooking pot") : w("К лесному двору", "Walk to the yard"), !1, !pot && near || !field), this.buttons.visit.onclick = () => this.act(pot ? "pot" : "visit");
    let employ = (id2, label, cost, lesson, needed) => {
      let hired = a[id2], suffix = hired ? w("на смене", "on shift") : lesson ? free ? cost + " " + w("мон.", "coins") : w("нужна кровать", "needs a bed") : needed;
      set(id2, label + " · " + suffix, hired || !lesson || !free || g.coins < cost);
    };
    employ("ranger", w("Егерь", "Ranger"), 35, field, w("соберите ягоду", "gather a berry")), employ("cook", w("Повар", "Cook"), 45, cooking, w("приготовьте обед", "cook a meal")), employ("host", w("Снабженец кафе", "Café steward"), 60, a.guests > 0, w("угостите гостя", "serve a guest")), this.buttons.host.hidden = !a.housing || !cooking;
    let timber = a.housing ? 4 : 2, price = a.housing ? 65 : 35;
    set("house", (a.housing ? w("Пристройка", "Annex") : w("Домик", "Cabin")) + " · +1 " + w("место", "bed") + " · " + price + " + " + timber + " " + w("доски", "planks"), g.coins < price || planks < timber, a.housing >= 2 || !field && !cooking), set("gear", w("Дальние угодья", "Northern range") + " · " + (a.gear ? w("снаряжён", "equipped") : w("65 + 2 шкуры", "65 + 2 hides")), a.gear || g.coins < 65 || s.hide + campYardBagFree38(g, "hide") < 2, !a.ranger || !g.isBuilt("gate_oak")), set("supply", w("Сдать припасы", "Unload provisions") + " · " + carries, !carries, !cooking);
    let room = g.cap - g.bag.length - g.pending.length, packable = s.meat + s.berry + ["hide", "fur", "antler"].reduce((n, id2) => n + (s[id2] ? Math.min(s[id2], campLootCarryRoom52(g, id2)) : 0), 0);
    set("pack", w("Забрать в рюкзак", "Collect in pack") + " · " + Math.max(0, Math.min(room, packable)), !packable || room <= 0, !field), campYardDraw46(this), this.shopEntry47?.isConnected && campShopDraw47(this);
  }
  bowl() {
    return '<svg viewBox="0 0 40 32" width="27" height="23" fill="none"><path d="M4 14h32c-1 8-7 13-15 13S6 23 4 14Z" fill="#c58849" stroke="#67492f" stroke-width="2"/><path d="M6 16h28M12 26h16" stroke="#f4cf91" stroke-width="2"/><path d="M12 10c-3-4 3-4 1-8m8 8c-2-3 3-5 1-8m6 8c-2-2 2-4 1-6" stroke="#ab7954" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  tick(now) {
    let g = this.g;
    if (!campYardReady38(g) || (g.yardDirty38 && now >= (this.saveAt || 0) && (this.saveAt = now + 1800, g.yardDirty38 = !1, this.save()), now < (this.checkAt || 0))) return;
    this.checkAt = now + 160, this.panel?.isConnected ? this.draw() : this.shopPanel47?.isConnected && campShopDraw47(this);
    let tag = g.journeyWalk?.quarry || g.rangerArrival || this.target, near = campYardNear38(g);
    if (tag === "gardenBed39" && !this.blocked() && this.gardenAt39 && campYardDistance38(g.world.hero, this.gardenAt39) < 1 && (campGardenGet39(g).manual > (this.gardenStart39 ?? 0) || g.bag.length + g.pending.length >= g.cap || !campGardenInfo39(g).ripe)) {
      this.stop(), g.rangerArrival = null, g.huntFocus = null, this.target = null, this.gardenAt39 = null, this.open();
      return;
    }
    if (this.inside === void 0 && (this.inside = near), near || (this.inside = !1), g.dispatchGuide39 || this.blocked() || !near && tag !== "yardBerry38" && tag !== "yardPot38") return;
    let a = campYardGet38(g), atStore = (tag === "yardStore38" || tag === "shopVisit47") && near, atBerry = tag === "yardBerry38" && a.field && campYardHedge38.some((q) => campYardDistance38(q, g.world.hero) < 1.14), atPot = tag === "yardPot38" && campYardDistance38(g.world.hero, campYardPot38) < 1.15;
    if (atStore || atBerry || atPot || near && !this.inside && !tag && Math.hypot(g.world.hero.vx || 0, g.world.hero.vz || 0) < 0.22) {
      this.dwell || (this.dwell = now);
      let wait = atStore ? 1250 : atPot ? 1100 : 700;
      if (now - this.dwell < wait) return;
      (atStore || atBerry || atPot) && (this.stop(), g.rangerArrival = null, g.huntFocus = null, this.target = null), this.inside = near, this.dwell = 0, tag === "shopVisit47" ? this.hud.openYardShop47("yard") : this.open();
    } else this.dwell = 0;
  }
};
function campYardHearth53() {
  let root = new rt(), frame = new CampTimberBatch(), rack = new CampTimberBatch(), x = 0.19, z = -0.16, rod = (a, b, r, s, c) => campCookRod35(frame, a, b, r, s, c, 8);
  root.name = "Forest yard · field kitchen", root.position.set(9.7, 0.025, -5.96), campCookVessel35(frame, x, z, [
    [1e-3, 0.608],
    [0.21, 0.613, "#3e302b"],
    [0.32, 0.684, "#473c38"],
    [0.419, 0.803, "#465858"],
    [0.438, 0.913, "#526d69"],
    [0.418, 1.005, "#48635e"],
    [0.437, 1.016, "#839184"],
    [0.437, 1.044, "#adc0ab"],
    [0.397, 1.046, "#c6c6a9"],
    [0.385, 1.012, "#47534c"],
    [0.308, 0.739, "#333b36"],
    [1e-3, 0.677, "#373831"]
  ], 24);
  for (let side of [-1, 1]) {
    let ax2 = x + side * 0.77;
    rod([ax2, 0.015, z - 0.205], [ax2 - side * 0.09, 1.524, z - 0.22], 0.069, 0.048, "#805a3c"), rod([ax2 - side * 0.09, 1.27, z - 0.22], [ax2 - side * 0.112, 1.546, z - 0.09], 0.045, 0.027, "#aa744b"), rod([x + side * 0.403, 0.928, z], [x + side * 0.448, 0.956, z - 3e-3], 0.048, 0.04, "#b99059"), rod([x + side * 0.432, 0.956, z], [x + side * 0.315, 1.163, z - 0.037], 0.017, 0.018, "#56625a"), rod([x + side * 0.315, 1.163, z - 0.037], [x + side * 0.087, 1.315, z - 0.1], 0.018, 0.018, "#667268"), rod([x + side * 0.087, 1.315, z - 0.1], [x, 1.33, z - 0.115], 0.018, 0.018, "#899180");
  }
  rod([x - 0.8, 1.466, z - 0.161], [x + 0.82, 1.487, z - 0.161], 0.037, 0.04, "#564d44"), rod([x + 0.02, 1.495, z - 0.16], [x - 0.029, 1.329, z - 0.117], 0.02, 0.017, "#61665a"), rod([x - 0.029, 1.329, z - 0.117], [x + 0.035, 1.34, z - 0.109], 0.018, 0.013, "#a79573");
  for (let sz of [-0.33, 0.65]) {
    for (let sx2 of [1.01, 1.35]) frame.box(sx2, 0.309, sz, 0.085, 0.56, 0.086, "#7f5a3b");
    frame.box(1.18, 0.531, sz, 0.51, 0.1, 0.105, "#8c694b");
  }
  for (let i = 0; i < 3; i++) frame.box(1 + i * 0.18, 0.611, 0.16, 0.172, 0.086, 1.35, i === 1 ? "#c79865" : "#d3ae79");
  frame.box(1.18, 0.661, 0.16, 0.34, 0.014, 1.13, "#759388"), frame.box(1.18, 0.67, 0.61, 0.342, 8e-3, 0.026, "#dcc59a");
  let body = frame.mesh("Cast-iron pot, sawn serving shelf");
  root.add(body);
  for (let i = 0; i < 3; i++) {
    let sz = 0.16 + (i - 1) * 0.37;
    campCookVessel35(rack, 1.18, sz, [
      [0.077, 0.67],
      [0.1, 0.691, "#936d47"],
      [0.151, 0.768, "#c69361"],
      [0.157, 0.801, "#eed1a0"],
      [0.14, 0.805, "#f5dfa9"],
      [0.128, 0.781, "#93693c"],
      [1e-3, 0.781, "#d9a04d"]
    ], 16), campCookBerry35(rack, 1.18 + 0.041, 0.782, sz + 0.025, 0.03, "#d3874c"), campCookLeaf35(rack, 1.18 - 0.064, 0.783, sz, 1, 0.081, "#789658");
  }
  let servings = rack.mesh("Meals on the pass");
  servings.castShadow = !1;
  let servingVertices = servings.geometry.attributes.position.count / 3;
  root.add(servings);
  let clock = { value: 0 }, bed = campHearthBed34(clock);
  campHearthHeat59(body, bed.strength), bed.mesh.scale.set(0.87, 0.9, 0.85), root.add(bed.mesh);
  let flames = campHearthFlames34(clock, { value: 1 }, { value: -1 }, !0);
  flames.scale.set(0.97, 0.86, 0.97), flames.renderOrder = 2, flames.name = "Field kitchen · fire under the pot", root.add(flames);
  let dishes = {};
  for (let id2 of ["meat", "berry"]) {
    let dish;
    if (id2 === "meat") dish = campCookFood35("stew");
    else {
      let b = new CampTimberBatch();
      campCookVessel35(b, 0, 0, [[1e-3, -0.014], [0.333, -5e-3, "#956651"], [0.329, 3e-3, "#b87c64"], [1e-3, 3e-3, "#c88b70"]], 22);
      for (let [bx2, bz, r] of [[-0.1, -0.14, 0.041], [-0.04, -0.13, 0.034], [0.113, 0.098, 0.044], [0.159, 0.139, 0.031], [-0.178, 0.095, 0.035]])
        campCookBerry35(b, bx2, 0.013, bz, r, "#645477");
      campCookLeaf35(b, -0.1, 0.012, 0.12, 0.84, 0.093, "#93a56a"), dish = b.mesh("Bilberry porridge");
    }
    dish.position.set(x, 0.99, z), dish.scale.setScalar(1.14), dish.castShadow = !1, root.add(dish), dishes[id2] = dish;
  }
  let cover = new CampTimberBatch();
  campCookVessel35(cover, 0, 0, [[1e-3, 0], [0.434, 3e-3, "#64766c"], [0.44, 0.018, "#a1ad94"], [0.358, 0.06, "#819387"], [0.17, 0.11, "#73867b"], [1e-3, 0.117, "#96a495"]], 22), campCookVessel35(cover, 0, 0, [[0.336, 0.066], [0.325, 0.074, "#a6b09c"], [0.305, 0.077, "#798e7f"]], 22);
  for (let side of [-1, 1]) campCookRod35(cover, [side * 0.085, 0.114, 0], [side * 0.085, 0.19, 0], 0.027, 0.023, "#897451", 8);
  campCookRod35(cover, [-0.108, 0.194, 0], [0.108, 0.194, 0], 0.032, 0.032, "#b38b5f", 10);
  let lid = cover.mesh("Banked kettle lid");
  root.add(lid);
  let breath = campKitchenBreath35();
  return breath.position.set(x, 0.996, z), breath.scale.set(1.1, 1.39, 1.1), root.add(breath), { root, bed, flames, clock, breath, dishes, lid, servings, servingVertices, quiet: matchMedia("(prefers-reduced-motion: reduce)") };
}
function campYardHearthPaint53(hearth, a, time, near) {
  if (hearth.root.visible = near, !near) return;
  let pot = a.pot, active = !!(pot && pot.remaining > 0), held = !!pot && !active, shown = Math.min(3, a.stock.meals), quiet = hearth.quiet.matches, t = quiet ? time * 0.2 : time;
  hearth.clock.value = t, hearth.bed.strength.value = active ? quiet ? 0.88 : 0.97 + 0.11 * Math.sin(t * 3.2) : held ? 0.27 : 0.035, hearth.flames.visible = active, hearth.breath.visible = active, hearth.servings.visible = shown > 0, campDrawRange67(hearth.servings.geometry, hearth.servingVertices * shown), held ? (hearth.lid.position.set(0.19, 1.049, -0.16), hearth.lid.rotation.set(0, 0, 0)) : (hearth.lid.position.set(-0.584, 0.34, 0.44), hearth.lid.rotation.set(0.13, -0.4, -1.04));
  for (let id2 of ["meat", "berry"]) hearth.dishes[id2].visible = active && pot.item === id2;
  if (active) {
    let progress = 1 - Math.min(1, pot.remaining / (pot.hand ? 5 : 8)), u = hearth.breath.material.uniforms;
    u.uClock.value = t, u.uQuiet.value = quiet ? 0.59 : 1, u.uSteam.value = 0.62 + 0.56 * progress;
    let dish = hearth.dishes[pot.item];
    dish.rotation.y = 0.095 * Math.sin(t * 1.26), dish.userData.cook && (dish.userData.cook.move.value = 0.13 * Math.sin(t * 2.1), dish.userData.cook.heat.value = progress);
  }
}
function campYardFurniture38() {
  let b = new CampTimberBatch(), rod = (p, q, r, v, c) => campCookRod35(b, p, q, r, v, c, 8), x = 7.38, z = -9.45;
  for (let dx2 of [-0.99, 0.99]) for (let dz of [-0.5, 0.5])
    rod([x + dx2, 0.03, z + dz], [x + dx2, 1.66, z + dz], 0.055, 0.045, "#866143"), b.box(x + dx2, 0.17, z + dz, 0.125, 0.08, 0.125, "#ad9366");
  for (let n = 0; n < 8; n++) {
    let a = x - 1.13 + n * 0.282, c = a + 0.284, col = n % 3 === 1 ? "#d8b777" : "#71958a";
    b.quad([a, 1.65, z - 0.68], [c, 1.65, z - 0.68], [c, 1.98, z], [a, 1.98, z], col), b.quad([a, 1.98, z], [c, 1.98, z], [c, 1.65, z + 0.68], [a, 1.65, z + 0.68], col), b.quad([a, 1.65, z + 0.68], [c, 1.65, z + 0.68], [c, 1.51, z + 0.7], [a, 1.54, z + 0.7], col, 0.94);
  }
  let X = 7.38, Z = -9.45;
  for (let dx2 of [-0.58, 0.58]) for (let dz of [-0.28, 0.28]) b.box(X + dx2, 0.27, Z + dz, 0.085, 0.52, 0.09, "#79533b");
  for (let i = 0; i < 3; i++) b.box(X, 0.54, Z - 0.22 + i * 0.22, 1.45, 0.11, 0.207, ["#c39a67", "#d5ac78"][i % 2]);
  for (let side of [-1, 1]) {
    b.box(X, 0.31, Z + 0.65 * side, 1.31, 0.095, 0.28, "#b48154");
    for (let dx2 of [-0.48, 0.48]) b.box(X + dx2, 0.16, Z + 0.65 * side, 0.12, 0.3, 0.13, "#825b40");
  }
  campCookVessel35(b, X, Z, [[0.07, 0.6], [0.1, 0.64, "#8b5940"], [0.065, 0.81, "#96a892"]], 12);
  for (let i = 0; i < 3; i++)
    rod([X, 0.77, Z], [X - 0.07 + 0.065 * i, 0.94 + 0.05 * (i % 2), Z + 0.028 * i], 0.011, 9e-3, "#73805b"), b.box(X - 0.07 + 0.065 * i, 0.96 + 0.05 * (i % 2), Z + 0.028 * i, 0.084, 0.055, 0.064, ["#eac789", "#c58d68", "#e2bb73"][i]);
  let X22 = 7.94, Z22 = -6.97;
  for (let dx2 of [-0.37, 0.37]) for (let dz of [-0.25, 0.25]) b.box(X22 + dx2, 0.26, Z22 + dz, 0.065, 0.49, 0.065, "#845837");
  for (let i = 0; i < 3; i++) {
    for (let dz of [-0.25, 0.25]) b.box(X22, 0.11 + i * 0.13, Z22 + dz, 0.78, 0.101, 0.045, "#b18a58");
    for (let dx2 of [-0.37, 0.37]) b.box(X22 + dx2, 0.11 + i * 0.13, Z22, 0.045, 0.1, 0.52, "#9e794b");
  }
  return b.mesh("Forest yard · pantry, café and outdoor kitchen");
}
function campYardCabin38(annex) {
  let b = new CampTimberBatch(), x = annex ? 11.55 : 10.72, z = annex ? -9.35 : -8.22, w = annex ? 1.28 : 1.93, d = annex ? 1.25 : 1.7, h = annex ? 1.1 : 1.31;
  for (let i = 0; i < 7; i++) {
    let y = 0.14 + i * (h - 0.1) / 7, col = ["#a87849", "#be8d57", "#b0814e"][i % 3];
    for (let dz of [-d / 2, d / 2]) b.box(x, y, z + dz, w + 0.12, h / 7 * 0.96, 0.14, col);
    for (let dx2 of [-w / 2, w / 2]) b.box(x + dx2, y, z, 0.14, h / 7 * 0.96, d + 0.08, col);
  }
  for (let dx2 of [-w / 2, w / 2]) for (let dz of [-d / 2, d / 2]) b.box(x + dx2, 0.12, z + dz, 0.22, 0.22, 0.21, "#8c8878");
  let X = w / 2 + 0.18, Z = d / 2 + 0.2;
  for (let row = 0; row < 6; row++) {
    let za2 = z - Z + 2 * Z * row / 6, zb2 = za2 + 2 * Z / 6 + 0.01, C = ["#59766d", "#547066", "#637d70"][row % 3];
    for (let side of [-1, 1]) b.quad([x, h + 0.54, za2], [x, h + 0.54, zb2], [x + side * X, h - 0.015, zb2], [x + side * X, h - 0.015, za2], C);
  }
  for (let dz of [-1, 1]) b.face([x - w / 2, h - 0.053, z + dz * d / 2], [x + w / 2, h - 0.053, z + dz * d / 2], [x, h + 0.49, z + dz * d / 2], "#a27b50");
  return b.box(x, h + 0.52, z, 0.11, 0.09, d + 0.44, "#a18154"), b.box(x + 0.25, 0.52, z + d / 2 + 0.08, 0.48, 0.92, 0.07, "#70563d"), b.box(x + 0.25, 0.51, z + d / 2 + 0.125, 0.39, 0.82, 0.035, "#8a9c80"), b.box(x + 0.36, 0.49, z + d / 2 + 0.15, 0.05, 0.046, 0.05, "#dfb563"), b.box(x - 0.46, 0.73, z + d / 2 + 0.09, 0.39, 0.4, 0.085, "#584c3a"), b.box(x - 0.46, 0.73, z + d / 2 + 0.141, 0.3, 0.31, 0.04, "#dbba77"), b.box(x - 0.46, 0.73, z + d / 2 + 0.165, 0.033, 0.34, 0.037, "#785c42"), b.box(x + 0.25, 0.105, z + d / 2 + 0.24, 0.61, 0.14, 0.31, "#a0957d"), annex || (b.box(x + 0.52, h + 0.32, z - 0.31, 0.21, 0.58, 0.22, "#857a67"), b.box(x + 0.52, h + 0.62, z - 0.31, 0.27, 0.075, 0.27, "#aca38a")), b.mesh(annex ? "Foresters’ lodge · sleeping annex" : "Foresters’ lodge · cedar roof");
}
function campYardShrub38() {
  let b = new CampTimberBatch(), f = new CampTimberBatch();
  for (let i = 0; i < 8; i++) {
    let angle = i * 2.4, x = 0.29 * Math.cos(angle), z = 0.27 * Math.sin(angle), y = 0.28 + 0.11 * (i % 3);
    campCookRod35(b, [0, 0.06, 0], [x, y, z], 0.029, 0.014, "#7e6444", 6), campCookVessel35(b, x, z, [[0.04, y - 0.15], [0.21, y - 0.07, "#588567"], [0.215, y + 0.046, "#659873"], [0.075, y + 0.13, "#78a176"]], 7);
    for (let j = 0; j < 2; j++) {
      let bx2 = x + 0.13 * Math.cos(angle + j), bz = z + 0.13 * Math.sin(angle + j);
      campCookVessel35(f, bx2, bz, [[0.012, y + 0.072], [0.047, y + 0.094, "#484e75"], [0.045, y + 0.13, "#65678d"], [0.021, y + 0.15, "#8d90aa"]], 7);
    }
  }
  return [b.mesh("Bilberry patch"), f.mesh("Ripe bilberries")];
}
function campYardBundle38() {
  let b = new CampTimberBatch();
  for (let i = 0; i < 3; i++) b.box(0, 0.1 + 0.053 * i, -0.055, 0.33, 0.046, 0.235, "#a97b49");
  for (let x of [-0.12, 0.12]) b.box(x, 0.18, -0.055, 0.028, 0.16, 0.25, "#d1b478");
  return b.mesh("Ranger’s pannier");
}
var campStallOrigin47 = { x: 7.94, z: -6.97 };
function campStallCounter47() {
  let b = new CampTimberBatch(), root = new rt();
  root.name = "Forest yard · trading counter";
  for (let x of [-0.42, 0.42])
    campCookRod35(b, [x, 0.035, -0.26], [x, 1.76, -0.26], 0.054, 0.044, "#7c583e", 8), b.box(x, 0.13, -0.26, 0.124, 0.21, 0.12, "#8f8674"), campCookRod35(b, [x, 1.23, -0.25], [x, 1.47, 0.26], 0.033, 0.031, "#bd965f", 6), campCookRod35(b, [x, 0.35, -0.19], [x, 0.55, 0.17], 0.037, 0.038, "#865f41", 6);
  b.box(0, 1.64, -0.26, 0.96, 0.072, 0.085, "#916740"), b.box(0, 1.49, 0.28, 1.06, 0.05, 0.057, "#a98454");
  for (let k = 0; k < 5; k++) b.box(0, 0.53, -0.28 + k * 0.135, 1.05, 0.085, 0.133, ["#bd8d5b", "#c79b67", "#ae8055"][k % 3]);
  b.box(0, 0.47, 0.282, 1.04, 0.08, 0.052, "#896041");
  for (let x of [-0.42, 0.42])
    campCookRod35(b, [x, 0.465, 0.304], [x, 0.465, 0.317], 0.017, 0.017, "#d6b06d", 8);
  let widths = [0.17, 0.045, 0.165, 0.045, 0.366, 0.045, 0.165, 0.045, 0.17], colors = ["#a44e38", "#e6c79c", "#bd6446", "#e8c99d", "#ac543d", "#e8c99d", "#bd6446", "#e6c79c", "#a44e38"], x02 = -widths.reduce((n, w) => n + w, 0) / 2;
  for (let i = 0; i < widths.length; i++) {
    let x12 = x02 + widths[i], color = colors[i], ridge = (x, k) => [x, [1.76, 1.631, 1.541, 1.51][k] - 0.02 * (1 - Math.min(1, (x / 0.61) ** 2)), [-0.44, -0.13, 0.11, 0.32][k]];
    for (let k = 0; k < 3; k++) b.quad(ridge(x02, k + 1), ridge(x12, k + 1), ridge(x12, k), ridge(x02, k), color);
    let lip = (x, drop) => [x, ridge(x, 3)[1] - drop, 0.333], mid = (x02 + x12) / 2, lo2 = 0.079 + 0.018 * Math.min(1, widths[i] / 0.1);
    b.quad(ridge(x02, 3), ridge(mid, 3), lip(mid, lo2), lip(x02, 0.069), color, 0.89), b.quad(ridge(mid, 3), ridge(x12, 3), lip(x12, 0.069), lip(mid, lo2), color, 0.89), x02 = x12;
  }
  b.box(0.12, 0.585, 5e-3, 0.68, 0.024, 0.35, "#687b68");
  for (let x of [-0.23, 0.47]) b.box(x, 0.608, 5e-3, 0.024, 0.052, 0.39, "#99764e");
  for (let z of [-0.18, 0.19]) b.box(0.12, 0.607, z, 0.71, 0.053, 0.023, "#ba935e");
  campCookVessel35(b, -0.365, 0.075, [[0.065, 0.575], [0.067, 0.594, "#956e3e"], [0.06, 0.603, "#e5b96b"], [0.032, 0.65, "#b88846"], [0.018, 0.659, "#edc880"]], 12), campCookRod35(b, [-0.365, 0.651, 0.075], [-0.365, 0.708, 0.075], 0.012, 0.019, "#634632", 8), root.add(b.mesh("Waxed canvas, service bell and cedar countertop"));
  let sign = campTimberSign40("coin", 0.295, 0.56, null, !0);
  return sign.position.z = 0.277, root.add(sign), root.userData.plaque = sign, root.position.set(campStallOrigin47.x, 0, campStallOrigin47.z), root;
}
function campStallGoods47(kind) {
  if (kind === "kit") {
    let mesh2 = campJoineryKitModel41();
    return mesh2.scale.setScalar(0.62), mesh2.castShadow = !1, mesh2;
  }
  let b = new CampTimberBatch();
  for (let [y, z, r, col] of [[0.071, -0.047, 0.072, "#905936"], [0.068, 0.068, 0.065, "#c28752"]]) {
    campCookRod35(b, [-0.213, y, z], [0.205, y, z], r * 0.93, r, col, 12), campCookRod35(b, [0.205, y, z], [0.21, y, z], r * 0.78, r * 0.77, "#e3bc85", 12), campCookRod35(b, [0.21, y, z], [0.213, y, z], r * 0.47, r * 0.43, "#8d5c3c", 10), campCookRod35(b, [0.213, y, z], [0.215, y, z], r * 0.21, r * 0.18, "#d4a775", 9);
    for (let x of [-0.118, 0.112]) campCookRod35(b, [x - 0.011, y, z], [x + 0.011, y, z], r * 1.025, r * 1.025, "#dabb83", 12);
  }
  b.quad([-0.163, 0.077, 0.118], [0.168, 0.077, 0.118], [0.15, 0.037, 0.151], [-0.174, 0.052, 0.146], "#b87848");
  let mesh = b.mesh("Rolled dressed hides");
  return mesh.castShadow = !1, mesh;
}
function campStallView47(view, near, dt) {
  let g = view.g;
  if (!(near && campShopOpen47(g))) {
    view.stall47 && (view.stall47.visible = !1), view.stallGoods47 && (view.stallGoods47.visible = !1);
    return;
  }
  if (!view.stall47) {
    view.stall47 = campStallCounter47(), view.root.add(view.stall47);
    let goods2 = new rt();
    goods2.name = "Forest yard · shop parcel", view.root.add(goods2), view.stallGoods47 = goods2, view.stallKinds47 = {}, view.stallQuiet47 = matchMedia("(prefers-reduced-motion: reduce)");
  }
  let counter = view.stall47, goods = view.stallGoods47, a = g.yard38, s = a.shop47;
  counter.visible = !0, counter.userData.plaque.visible = g.township38?.signs !== !1;
  let carried = s?.phase === "paid" && a.visit.phase !== "idle", offered = s?.phase === "waiting" || s?.phase === "packed", stocked = campShopKitStock47(g) > 0;
  if (stocked && !view.stallStock47) {
    let stock = campStallGoods47("kit");
    stock.position.set(0.11, 0.6, 5e-3), stock.rotation.y = -0.17, counter.add(stock), view.stallStock47 = stock;
  }
  view.stallStock47 && (view.stallStock47.visible = stocked);
  let kind = offered || carried ? s.kind : "";
  if (goods.visible = kind === "hide" || kind === "kit", !goods.visible) {
    view.stallPaid47 = null;
    return;
  }
  if (!view.stallKinds47[kind]) {
    let prop = campStallGoods47(kind);
    view.stallKinds47[kind] = prop, goods.add(prop);
  }
  for (let id2 in view.stallKinds47) view.stallKinds47[id2].visible = id2 === kind;
  let shelfX = campStallOrigin47.x + 0.11, shelfZ = campStallOrigin47.z + 5e-3, shelfY = 0.6 + (stocked ? 0.19 : 0);
  if (!carried) {
    goods.position.set(shelfX, shelfY, shelfZ), goods.rotation.set(0, -0.17, 0), view.stallPaid47 = null, view.stallShelfOrder47 = s.orders;
    return;
  }
  let v = a.visit, still = view.stallQuiet47.matches;
  view.stallPaid47 !== s.orders && (view.stallPaid47 = s.orders, view.stallTransfer47 = still || view.stallShelfOrder47 !== s.orders - 1 || Math.hypot(v.x - shelfX, v.z - shelfZ) > 1.05 ? 1 : 0, view.stallShelfOrder47 = null), view.stallTransfer47 = still ? 1 : Math.min(1, view.stallTransfer47 + dt / 0.34);
  let u = view.stallTransfer47, t = u * u * (3 - 2 * u), wave = still || !v.walking ? 0 : Math.sin(g.time * 7.1), handX = v.x + 0.31 * Math.sin(v.rot), handZ = v.z + 0.31 * Math.cos(v.rot);
  goods.position.set(shelfX + (handX - shelfX) * t, shelfY + (0.65 + 0.015 * wave - shelfY) * t + 0.086 * Math.sin(Math.PI * t), shelfZ + (handZ - shelfZ) * t), goods.rotation.set(0, -0.17 + (v.rot + 0.17) * t, 0.025 * wave * t);
}
var CampYardView38 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.actors = {};
  }
  build() {
    let r = new rt();
    r.name = "Lesnoy · forest settlement", this.stage.scene.add(r), this.root = r, this.cabin = campYardCabin38(!1), this.annex = campYardCabin38(!0), r.add(campYardFurniture38(), this.cabin, this.annex);
    let shrub = campYardShrub38();
    this.fruit = [];
    for (let [i, p] of campYardHedge38.entries()) {
      let plant = shrub[0].clone(), fruit = shrub[1].clone();
      plant.position.set(p.x, 0.025, p.z), fruit.position.copy(plant.position), plant.rotation.y = fruit.rotation.y = i * 0.76, this.fruit.push(fruit), r.add(plant, fruit);
    }
    this.hearth53 = campYardHearth53(), r.add(this.hearth53.root), this.bundle = campYardBundle38(), r.add(this.bundle), this.bundle.visible = !1, this.parcel = this.bundle.clone(), this.parcel.visible = !1, r.add(this.parcel), this.gun = campRifleProp(1), this.gun.visible = !1, r.add(this.gun);
  }
  async load() {
    this.loading = !0;
    try {
      let look = a1[this.g.heroKind] || a1.forester;
      this.asset = await Xe(look.key), this.look = look;
    } catch {
      this.retry = performance.now() + 9e3;
    } finally {
      this.loading = !1;
    }
  }
  actor(id2, visible, x, z, rot, walking, dt) {
    let person = this.actors[id2];
    if (visible && !person && this.asset) {
      let c = { ranger: ["#536e50", "#b39867"], cook: ["#d1c6a5", "#9a6652"], host: ["#72a398", "#8f7650"], visitor: ["#ab765c", "#cfaa6f"] }[id2];
      person = new _n(this.asset, { ...this.look.palette, Shirt: c[0], Vest: id2 === "cook" ? "#809285" : c[0], Hat: c[1] }, this.look.height * (id2 === "visitor" ? 0.96 : 1), !1, { hide: this.look.hide }), person.root.add(ui(0.34, 0.24)), person.root.name = "forest-yard-" + id2, this.root.add(person.root), this.actors[id2] = person;
    }
    if (!person || (person.root.visible = visible, !visible)) return;
    person.root.position.set(x, 0.045, z), person.root.rotation.y = rot;
    let garden = id2 === "cook" && this.g.yard38.garden39?.carrier, picking = garden && garden.phase === "pick", work = id2 === "cook" && (picking || this.g.yard38.pot && (!garden || garden.phase === "idle")), buying = id2 === "visitor" ? this.g.yard38.shop47?.phase : null, freight = id2 === "host" && this.g.store44?.shopFreight47 === "carry", carrying = (buying === "paid" || freight) && person.has("Walk_Carry");
    person.play(walking ? carrying ? "Walk_Carry" : "Walk" : (work || buying === "packed") && person.has("Interact") ? "Interact" : "Idle"), person.mixer.update(Math.min(dt, 0.13)), id2 === "cook" && (person.body.rotation.z = work ? 0.039 * Math.sin(this.g.time * 3.3) : 0, person.body.rotation.x = picking ? 0.21 : 0);
  }
  tick(dt) {
    if (!campYardReady38(this.g)) return;
    campLunchView45(this), dt = Math.max(0, Math.min(0.2, this.g.time - (this.motionAt39 ?? this.g.time))), this.motionAt39 = this.g.time;
    let h = this.g.world.hero, a = campYardGet38(this.g), near = campYardDistance38(h, campYardSpot38) < 27, r = a.trip, v = a.visit;
    if (!near && !this.root || (this.root || this.build(), this.root.visible = near || a.ranger && campYardDistance38(h, r) < 21, !this.root.visible)) return;
    campYardHearthPaint53(this.hearth53, a, this.g.time, near), this.cabin.visible = a.housing > 0, this.annex.visible = a.housing > 1, this.fruit.forEach((q, i) => q.visible = !a.berries[i]), !this.asset && !this.loading && !(this.retry > performance.now()) && (a.ranger || a.cook || v.phase !== "idle") && this.load(), this.actor("ranger", a.ranger && campYardDistance38(h, r) < 23, r.x, r.z, r.rot, r.walking, dt), campGardenPaint39(this, a, near);
    let gardenCook = a.garden39?.carrier, gardening = gardenCook && gardenCook.phase !== "idle";
    this.actor("cook", near && a.cook, gardening ? gardenCook.x : campGardenStove39.x, gardening ? gardenCook.z : campGardenStove39.z, gardening ? gardenCook.rot : -1.12, gardening && gardenCook.walking, dt), this.actor("host", a.host && campYardDistance38(h, a.porter) < 23, a.porter.x, a.porter.z, a.porter.rot, a.porter.walking, dt), this.actor("visitor", near && v.phase !== "idle", v.x, v.z, v.rot, v.walking, dt), campStallView47(this, near, dt), this.g.yardFire38 && (campRifleRig(this.stage).start(this.g.yardFire38), this.g.yardFire38 = null), this.gun.visible = a.ranger && !this.g.peaceful && r.phase === "out" && !/^b[0-2]$/.test(r.target) && campYardDistance38(h, r) < 20, this.gun.visible && (this.gun.position.set(r.x + 0.15 * Math.cos(r.rot), r.walking ? 0.69 : 0.9, r.z - 0.15 * Math.sin(r.rot)), this.gun.rotation.order = "YXZ", this.gun.rotation.set(r.walking ? -0.45 : 0, r.rot, 0));
    let haulingKit = a.host && this.g.store44?.shopFreight47 === "carry" && campYardDistance38(h, a.porter) < 21;
    if (haulingKit && !this.shopKit47 && (this.shopKit47 = campJoineryKitModel41(), this.shopKit47.scale.setScalar(0.76), this.root.add(this.shopKit47)), this.shopKit47 && (this.shopKit47.visible = haulingKit, haulingKit)) {
      let p = a.porter;
      this.shopKit47.position.set(p.x + 0.32 * Math.sin(p.rot), 0.6, p.z + 0.32 * Math.cos(p.rot)), this.shopKit47.rotation.y = p.rot;
    }
    if (this.parcel.visible = a.host && a.porter.phase !== "returnMeals" && a.porter.qty > 0 && campYardDistance38(h, a.porter) < 21, this.parcel.visible) {
      let porter = a.porter;
      this.parcel.position.set(porter.x + 0.25 * Math.sin(porter.rot), 0.55, porter.z + 0.25 * Math.cos(porter.rot)), this.parcel.rotation.y = porter.rot;
    }
    this.bundle.visible = a.ranger && Object.values(r.load).some((v3) => v3 > 0) && campYardDistance38(h, r) < 20, this.bundle.visible && (this.bundle.position.set(r.x - Math.sin(r.rot) * 0.26, 0.6, r.z - Math.cos(r.rot) * 0.26), this.bundle.rotation.y = r.rot);
  }
}, CampQuarryTrail35 = class {
  constructor(stage, g, parent, hud, walker) {
    this.stage = stage, this.game = g, this.parent = parent, this.hud = hud, this.walker = walker, this.tracks = /* @__PURE__ */ new Map(), this.geometry = /* @__PURE__ */ new Map(), this.at = -1, this.quiet = matchMedia("(prefers-reduced-motion: reduce)"), this.point = new T(), this.matrix = new vt(), this.badge = document.createElement("button"), this.badge.type = "button", this.badge.hidden = !0, this.badge.className = "camp-loot-pin";
    let face = document.createElement("span"), icon = document.createElement("i");
    icon.setAttribute("aria-hidden", "true"), icon.innerHTML = it.bag || ia("hide"), this.label = document.createElement("b"), face.append(icon, this.label), this.badge.append(face), parent.append(this.badge), this.badge.addEventListener("click", (e) => {
      e.stopPropagation();
      let g3 = this.game, at = this.preferred(campLootPickable52(g3, this.displayPile.filter((d) => g3.drops.includes(d))));
      if (at)
        if (g3.bagFull() && !campTravoisRoom(g3)) {
          let receiver = campHuntUnload(g3);
          if (receiver && hud.walkHunt?.(receiver, "unload")) return;
          hud.openHuntPack ? hud.openHuntPack() : hud.openHuntingDesk?.();
        } else hud.walkHunt?.(at, "loot");
    }), this.displayPile = [], this.observed = null, this.routeAnimal = null, this.pickup = null;
  }
  group(drop, stock) {
    return campLootPickable52(this.game, stock.filter((d) => d.from === "hunt" && d.quarry === drop.quarry && Math.hypot(d.x - drop.x, d.z - drop.z) <= 1.5));
  }
  preferred(pile) {
    let g = this.game, h = g.world.hero, needs = campRangerNeedsHide(g) || campRifles[g.rifleHunt.level]?.hide > g.bagCount("hide") + (g.rifleHunt.benchHides || 0), best = null, score = 1 / 0;
    for (let d of pile) {
      let cost = Math.hypot(d.x - h.x, d.z - h.z) - (needs && d.item === "hide" ? 1e3 : 0);
      cost < score && (score = cost, best = d);
    }
    return best;
  }
  follow(at, kind) {
    let g = this.game;
    this.routeAnimal = Object.hasOwn(campGameQuarry, kind) && campWildTargets(g, kind).includes(at) ? at : null, this.routeKind = kind, this.routePoint = { x: at.x, z: at.z }, this.lastRoute = g.time, this.activeUntil = g.time + 60, this.pickup = kind === "loot" ? this.group(at, g.drops) : null, g.huntHideClaim35 = kind === "loot" && at.item === "hide" ? at : null;
  }
  hide() {
    this.mesh && (this.mesh.visible = !1), this.scuff && (this.scuff.visible = !1), this.badge.hidden = !0;
  }
  sample(a, kind, now) {
    let p = this.tracks.get(a);
    p || (p = { x: a.x, z: a.z, time: now, left: 0, marks: [], seen: now, foot: 0 }, this.tracks.set(a, p));
    let dx2 = a.x - p.x, dz = a.z - p.z, distance = Math.hypot(dx2, dz), dt = now - p.time;
    if (p.seen = now, p.time = now, distance < 5e-4) return;
    if (dt > 1.4 || distance > 5) {
      p.x = a.x, p.z = a.z, p.left = 0, p.marks.length = 0;
      return;
    }
    let stride = kind === "moose" ? 0.99 : kind === "bull" ? 0.79 : kind === "deer" ? 0.84 : kind === "hare" ? 0.64 : kind === "boar" ? 0.59 : 0.52, ux2 = dx2 / distance, uz = dz / distance, yaw = Math.atan2(ux2, uz), hero = this.game.world.hero, hx2 = a.x - hero.x, hz = a.z - hero.z;
    dt > 5e-3 && distance / dt > 1.8 && ux2 * hx2 + uz * hz > Math.hypot(hx2, hz) * 0.3 && now - (p.kick?.time ?? -5) > 0.44 && (p.kick = { x: a.x, z: a.z, ux: ux2, uz, time: now });
    for (let pos = stride - p.left; pos <= distance + 1e-5; pos += stride) {
      let offset = kind === "hare" ? 0 : (p.foot++ % 2 ? 1 : -1) * (kind === "moose" ? 0.235 : kind === "bull" ? 0.19 : 0.11);
      p.marks.push({ x: p.x + ux2 * pos + uz * offset, z: p.z + uz * pos - ux2 * offset, yaw, time: now }), p.marks.length > 18 && p.marks.shift();
    }
    p.x = a.x, p.z = a.z, p.left = (p.left + distance) % stride;
  }
  observe(now) {
    let g = this.game, h = g.world.hero, kind = g.huntFocus, active = null, closest = 13;
    for (let species of Object.keys(campGameQuarry))
      if (g.isBuilt(campGameQuarry[species].gate))
        for (let a of campWildTargets(g, species)) {
          let dist = Math.hypot(h.x - a.x, h.z - a.z);
          dist > 18 || (this.sample(a, species, now), species === kind && dist < closest && (active = a, closest = dist));
        }
    for (let [a, p] of this.tracks) now - p.seen > 4 && this.tracks.delete(a);
    kind === this.routeKind && this.routeAnimal && (campWildTargets(g, kind).includes(this.routeAnimal) ? active = Math.hypot(h.x - this.routeAnimal.x, h.z - this.routeAnimal.z) < 13 ? this.routeAnimal : null : (this.routeAnimal = null, active = null)), this.observed = active, this.showTracks(active, kind, now);
  }
  showTracks(a, kind, now) {
    let marks = this.tracks.get(a)?.marks;
    if (!marks?.length) {
      this.mesh && (this.mesh.visible = !1);
      return;
    }
    this.geometry.has(kind) || this.geometry.set(kind, campSpoorGeometry35(kind)), this.mesh || (this.mesh = new ze(this.geometry.get(kind), new we({ vertexColors: !0, side: oi, transparent: !0, opacity: 0.83, depthWrite: !1 }), 18), this.mesh.name = "Fresh quarry tracks", this.mesh.frustumCulled = !1, this.mesh.renderOrder = 2, this.stage.scene.add(this.mesh)), this.mesh.geometry = this.geometry.get(kind);
    let count = 0;
    for (let m of marks) {
      if (now - m.time > 15) continue;
      let c = Math.cos(m.yaw), s = Math.sin(m.yaw), size = kind === "hare" ? 1.08 : 1.27;
      this.matrix.set(c * size, 0, s * size, m.x, 0, 1, 0, 0.107, -s * size, 0, c * size, m.z, 0, 0, 0, 1), this.mesh.setMatrixAt(count++, this.matrix);
    }
    this.mesh.count = count, this.mesh.visible = count > 0, this.mesh.instanceMatrix.needsUpdate = !0;
  }
  drawScuff(now) {
    let kick = this.tracks.get(this.observed)?.kick, age = kick ? now - kick.time : 1;
    if (!kick || age < 0 || age > 0.44 || this.quiet.matches || this.game.peaceful || !this.game.rifleHunt.enabled) {
      this.scuff && (this.scuff.visible = !1);
      return;
    }
    if (!this.scuff) {
      let b = new CampTimberBatch(), rim = [[-0.11, 0, 0], [-0.03, 0, -0.09], [0.12, 0, -0.034], [0.065, 0, 0.085], [-0.035, 0, 0.115]];
      for (let i = 0; i < rim.length; i++)
        b.face([-0.021, 0.095, 0.015], rim[(i + 1) % rim.length], rim[i], i % 2 ? "#bea36a" : "#a98a54"), b.face([0.016, -0.023, 0], rim[i], rim[(i + 1) % rim.length], "#8c713f");
      let geo = new ke();
      geo.setAttribute("position", new ce(b.ps, 3)), geo.setAttribute("color", new ce(b.cs, 3)), this.scuff = new ze(geo, new we({ vertexColors: !0, side: oi }), 3), this.scuff.name = "Earth kicked by fleeing quarry", this.scuff.frustumCulled = !1, this.stage.scene.add(this.scuff);
    }
    let u = age / 0.44;
    for (let i = 0; i < 3; i++) {
      let side = (i - 1) * (0.06 + 0.15 * u), behind = 0.17 + u * (0.22 + 0.09 * i), x = kick.x - kick.ux * behind + kick.uz * side, z = kick.z - kick.uz * behind - kick.ux * side, scale = (1 - 0.72 * u) * (i === 1 ? 1.18 : 0.76);
      this.matrix.set(scale, 0, 0, x, 0, scale, 0, 0.1 + Math.sin(Math.PI * u) * (0.19 + 0.06 * i), 0, 0, scale, z, 0, 0, 0, 1), this.scuff.setMatrixAt(i, this.matrix);
    }
    this.scuff.instanceMatrix.needsUpdate = !0, this.scuff.visible = !0;
  }
  keepRoute(now) {
    let g = this.game, h = g.world.hero;
    if (g.huntFocus !== this.routeKind || now > this.activeUntil) {
      this.routeAnimal = null, this.pickup = null, g.huntHideClaim35 = null;
      return;
    }
    if (now - this.lastRoute < 1.1 || g.heroLocked()) return;
    let a = this.routeAnimal, study = !!g.bookLook37 && g.bookLook37 === this.routeKind;
    if (study && !this.walker.path.length || (a && (study || g.rifleHunt.enabled && !g.peaceful) && campWildTargets(g, this.routeKind).includes(a) && Math.hypot(a.x - h.x, a.z - h.z) > (study ? 5.4 : campRifles[g.rifleHunt.level - 1].range - 0.1) && Math.hypot(a.x - this.routePoint.x, a.z - this.routePoint.z) > 2 && (this.lastRoute = now, this.walker.destination(a.x, a.z, null) && (g.journeyWalk = { quarry: this.routeKind }, this.routePoint = { x: a.x, z: a.z })), !this.pickup || this.walker.path.length)) return;
    if (this.pickup = campLootPickable52(g, this.pickup.filter((d) => g.drops.includes(d))), g.bagFull() && !campTravoisRoom(g) || !this.pickup.length) {
      this.pickup = null, g.huntHideClaim35 = null;
      return;
    }
    if (Math.hypot(this.routePoint.x - h.x, this.routePoint.z - h.z) > 1.85 || this.pickup.some((d) => Math.hypot(d.x - h.x, d.z - h.z) <= B.drops.pickR && !campHoldHuntSlot35(g, d))) return;
    let next = this.preferred(this.pickup);
    this.lastRoute = now, next && this.walker.destination(next.x, next.z, null) && (g.journeyWalk = { quarry: "loot" }, g.huntHideClaim35 = next.item === "hide" ? next : null, this.routePoint = { x: next.x, z: next.z });
  }
  findPile() {
    let g = this.game, h = g.world.hero, selected = g.rifleHunt.choice, near = campLootPickable52(g, g.drops.filter((d) => d.from === "hunt" && Math.hypot(d.x - h.x, d.z - h.z) < 12)), nearest = null, best = 1 / 0;
    for (let d of near) {
      let cost = Math.hypot(d.x - h.x, d.z - h.z) - (d.quarry === selected ? 15 : 0);
      cost < best && (best = cost, nearest = d);
    }
    this.displayPile = nearest ? this.group(nearest, near) : [], this.canUnload = !!(nearest && g.bagFull() && !campTravoisRoom(g) && campHuntUnload(g));
  }
  positionBadge() {
    let pile = this.displayPile;
    if (!pile.length) {
      this.badge.hidden = !0;
      return;
    }
    let g = this.game, held = g.bagFull() && !campTravoisRoom(g), w = this.parent.clientWidth, hg2 = this.parent.clientHeight, x = 0, z = 0;
    for (let d of pile)
      x += d.x, z += d.z;
    x /= pile.length, z /= pile.length;
    let pt2 = this.point.set(x, 0.85, z).project(this.stage.camera), sx2 = (pt2.x + 1) * w / 2, sy = (1 - pt2.y) * hg2 / 2;
    if (pt2.z < -1 || pt2.z > 1 || sx2 < 12 || sx2 > w - 12 || sy < 65 || sy > hg2 - 55 || this.hud.sheetOpen) {
      this.badge.hidden = !0;
      return;
    }
    let label = held ? this.canUnload ? estateWords("К разгрузке", "Unload pack") : estateWords("Открыть рюкзак", "Open pack") : g.bagFull() ? estateWords("На волокушу", "Load sled") : estateWords("Забрать", "Collect");
    label += " · " + pile.length;
    let changed = this.label.textContent !== label;
    changed && (this.label.textContent = label), this.badge.classList.toggle("pack-full", held);
    let species = campGameQuarry[pile[0].quarry]?.name;
    this.badge.setAttribute("aria-label", (species ? estateWords(...species) + " · " : "") + label), this.badge.hidden = !1, (changed || !this.badgeWidth) && (this.badgeWidth = this.badge.offsetWidth);
    let half = this.badgeWidth / 2;
    this.badge.style.transform = "translate(" + Math.round(Math.max(half + 3, Math.min(w - half - 3, sx2))) + "px," + Math.round(sy) + "px) translate(-50%,-100%)";
  }
  tick(blocked) {
    let g = this.game, now = g.time;
    if (blocked || this.stage.selectCam || this.stage.lookAt || !g.rifleHunt?.level && !g.bookLook37) {
      this.hide(), this.at = -1;
      return;
    }
    (this.at < 0 || now < this.at || now - this.at >= 0.095) && (this.at = now, g.bookLook37 || !g.peaceful && g.rifleHunt.enabled ? this.observe(now) : this.mesh && (this.mesh.visible = !1), this.keepRoute(now), this.findPile()), this.drawScuff(now), this.positionBadge();
  }
}, CampMoose37 = class {
  constructor() {
    this.root = new rt(), this.root.name = "wild-moose";
    let bones = [], origins = [], indices = [], weights = [], batch = new CampTimberBatch(), bone = (name, pivot, parent = -1) => {
      let b = new zu(), p = parent < 0 ? [0, 0, 0] : origins[parent];
      return b.name = name, b.position.set(pivot[0] - p[0], pivot[1] - p[1], pivot[2] - p[2]), parent >= 0 && bones[parent].add(b), bones.push(b), origins.push(pivot), bones.length - 1;
    }, body = bone("withers", [0, 1.13, 0]), neck = bone("neck", [0, 1.38, 0.38], body), head = bone("poll", [0, 1.77, 0.7], neck), ears = [-1, 1].map((s) => bone("ear" + s, [s * 0.125, 1.86, 0.66], head)), tail = bone("tail", [0, 1.32, -0.83], body), tri = (a, b, c, col, shade = 1) => {
      batch.face(a.slice(0, 3), b.slice(0, 3), c.slice(0, 3), col, shade);
      for (let v of [a, b, c])
        indices.push(v[3], 0, 0, 0), weights.push(1, 0, 0, 0);
    }, quad = (a, b, c, d, col, shade = 1) => {
      tri(a, b, c, col, shade), tri(a, c, d, col, shade);
    }, loft = (rows, facets, palette) => {
      let rings = rows.map(([x, y, z, w, h, j]) => Array.from({ length: facets }, (_, i) => {
        let theta = i * 2 * Math.PI / facets;
        return [x + w * Math.cos(theta), y + h * Math.sin(theta), z, j];
      }));
      for (let k = 1; k < rings.length; k++) for (let i = 0; i < facets; i++) {
        let n = (i + 1) % facets, a = rings[k - 1], b = rings[k], v = Math.sin((i + 0.5) * 2 * Math.PI / facets), shade = 0.968 + 0.046 * Math.sin((k * 13 + i * 17) * 2.378), color = Array.isArray(palette) ? palette[v > 0.56 ? 0 : v > -0.17 ? 1 : v > -0.72 ? 2 : 3] : palette(k, i, v);
        quad(a[i], a[n], b[n], b[i], color, shade);
      }
      for (let k of [0, rings.length - 1]) for (let i = 0; i < facets; i++) {
        let row = rows[k], a = rings[k][i], b = rings[k][(i + 1) % facets], o = [row[0], row[1], row[2], row[5]], col = Array.isArray(palette) ? palette[1] : palette(k, i, 0);
        k ? tri(o, a, b, col) : tri(o, b, a, col);
      }
    }, tube = (rows, sides = 7) => {
      let rings = rows.map((r, i) => {
        let prev = rows[Math.max(0, i - 1)], next = rows[Math.min(rows.length - 1, i + 1)], axis = new T(next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]).normalize(), u = new T(1, 0, 0);
        Math.abs(axis.x) > 0.86 && u.set(0, 0, 1), u.addScaledVector(axis, -u.dot(axis)).normalize();
        let v = new T().crossVectors(axis, u).normalize();
        return Array.from({ length: sides }, (_, k) => {
          let t = k * 2 * Math.PI / sides, du2 = Math.cos(t) * r[3], dv = Math.sin(t) * r[4];
          return [r[0] + u.x * du2 + v.x * dv, r[1] + u.y * du2 + v.y * dv, r[2] + u.z * du2 + v.z * dv, r[5]];
        });
      });
      for (let i = 1; i < rings.length; i++) for (let k = 0; k < sides; k++) {
        let a = rings[i - 1], b = rings[i], n = (k + 1) % sides;
        quad(a[k], a[n], b[n], b[k], rows[i][6], 0.95 + 0.064 * Math.cos(k * 2.12 + 0.31 * i));
      }
      for (let i of [0, rings.length - 1]) for (let k = 0; k < sides; k++) {
        let r = rows[i], a = rings[i][k], b = rings[i][(k + 1) % sides], o = [r[0], r[1], r[2], r[5]];
        i ? tri(o, a, b, r[6]) : tri(o, b, a, r[6]);
      }
    };
    loft([
      [0, 1.22, -0.91, 0.08, 0.14, body],
      [0, 1.21, -0.78, 0.255, 0.27, body],
      [0, 1.18, -0.56, 0.34, 0.34, body],
      [0, 1.2, -0.2, 0.345, 0.36, body],
      [0, 1.24, 0.1, 0.355, 0.41, body],
      [0, 1.3, 0.35, 0.337, 0.439, body],
      [0, 1.32, 0.52, 0.299, 0.375, body],
      [0, 1.33, 0.66, 0.215, 0.24, neck]
    ], 10, ["#725442", "#634735", "#513b30", "#4c3830"]), loft(
      [
        [0, 1.46, 0.27, 0.21, 0.193, body],
        [0, 1.52, 0.43, 0.244, 0.23, neck],
        [0, 1.61, 0.58, 0.205, 0.215, neck],
        [0, 1.7, 0.73, 0.176, 0.198, head],
        [0, 1.74, 0.81, 0.143, 0.143, head]
      ],
      10,
      ["#5c4439", "#523b30", "#44332d", "#332c28"]
    );
    for (let [y, z, w, h, j] of [[1.58, -0.02, 0.1, 0.06, body], [1.64, 0.11, 0.109, 0.083, body], [1.69, 0.25, 0.116, 0.1, body], [1.72, 0.39, 0.11, 0.081, neck], [1.75, 0.49, 0.088, 0.047, neck]]) {
      let top = [0, y + h, z - 0.065, j], base = [0, y + 0.035, z + 0.13, j];
      for (let s of [-1, 1]) quad([s * w, y - 0.069, z - 0.11, j], top, base, [s * w * 0.69, y - 0.04, z + 0.105, j], s > 0 ? "#4d392e" : "#534032");
    }
    tube([[0, 1.36, -0.8, 0.08, 0.076, body, "#5f4332"], [0, 1.29, -0.91, 0.08, 0.078, tail, "#674936"], [0, 1.18, -0.965, 0.037, 0.046, tail, "#4c372c"]], 7), loft(
      [
        [0, 1.762, 0.65, 0.132, 0.14, head],
        [0, 1.79, 0.77, 0.21, 0.195, head],
        [0, 1.76, 0.93, 0.199, 0.184, head],
        [0, 1.691, 1.067, 0.155, 0.135, head],
        [0, 1.624, 1.218, 0.159, 0.118, head],
        [0, 1.591, 1.35, 0.182, 0.152, head],
        [0, 1.563, 1.432, 0.159, 0.116, head],
        [0, 1.545, 1.473, 0.102, 0.066, head]
      ],
      10,
      (k, i, v) => k >= 5 ? v > 0.25 ? "#8a7261" : v > -0.65 ? "#7b6456" : "#695441" : v > 0.48 ? "#775947" : v > -0.22 ? "#654939" : v > -0.8 ? "#624737" : "#745843"
    ), loft(
      [[0, 1.475, 1.144, 0.105, 0.043, head], [0, 1.455, 1.3, 0.133, 0.042, head], [0, 1.467, 1.393, 0.105, 0.035, head]],
      8,
      ["#9a785b", "#9c785c", "#806047", "#725941"]
    ), tube([
      [0, 1.56, 0.84, 0.096, 0.108, head, "#49352c"],
      [0, 1.423, 0.894, 0.097, 0.111, head, "#49382f"],
      [0, 1.278, 0.91, 0.068, 0.081, head, "#4f3d31"],
      [0, 1.17, 0.894, 0.051, 0.052, head, "#5c4839"],
      [0, 1.115, 0.907, 0.016, 0.019, head, "#44362d"]
    ], 8);
    for (let s of [-1, 1]) {
      let patch = (outline2, col) => {
        let a = outline2.map(([x, y, z]) => [s * x, y, z, head]);
        for (let i = 1; i < a.length - 1; i++) tri(a[0], a[i], a[i + 1], col);
      };
      patch([[0.17, 1.608, 1.315], [0.18, 1.629, 1.344], [0.174, 1.635, 1.374], [0.168, 1.624, 1.403], [0.155, 1.598, 1.43], [0.165, 1.585, 1.414], [0.179, 1.594, 1.367]], "#ab8970"), patch([[0.176, 1.608, 1.33], [0.182, 1.623, 1.349], [0.175, 1.626, 1.374], [0.169, 1.615, 1.398], [0.16, 1.598, 1.421], [0.169, 1.593, 1.401], [0.181, 1.601, 1.366]], "#362f2a"), patch([[0.18, 1.816, 0.889], [0.202, 1.852, 0.901], [0.196, 1.863, 0.931], [0.183, 1.841, 0.968], [0.192, 1.817, 0.946]], "#9c7558"), loft([
        [s * 0.189, 1.833, 0.872, 0.016, 0.018, head],
        [s * 0.201, 1.833, 0.903, 0.028, 0.032, head],
        [s * 0.188, 1.834, 0.941, 0.011, 0.014, head]
      ], 8, ["#342c24", "#211f1c", "#231e19", "#35291f"]), patch([[0.219, 1.838, 0.899], [0.226, 1.847, 0.906], [0.223, 1.846, 0.916], [0.222, 1.837, 0.916]], "#eee1b7");
      let j = ears[s > 0 ? 1 : 0], p = (x, y, z) => [s * x, y, z, j], ear = [p(0.122, 1.87, 0.669), p(0.228, 1.997, 0.615), p(0.416, 2.064, 0.533), p(0.37, 1.923, 0.547), p(0.192, 1.843, 0.598)], crown = p(0.274, 1.95, 0.628), back = p(0.283, 1.95, 0.546);
      for (let k = 0; k < 5; k++)
        tri(ear[k], ear[(k + 1) % 5], crown, k < 2 ? "#85654e" : "#6a4e39"), tri(ear[(k + 1) % 5], ear[k], back, "#4a382f");
      tri(p(0.198, 1.889, 0.633), p(0.378, 2.026, 0.565), p(0.263, 1.957, 0.647), "#b98e73"), tri(p(0.198, 1.889, 0.633), p(0.263, 1.957, 0.647), p(0.311, 1.925, 0.617), "#95705b"), tube([
        [s * 0.111, 1.935, 0.759, 0.049, 0.049, head, "#745738"],
        [s * 0.186, 2.017, 0.733, 0.054, 0.056, head, "#91744e"],
        [s * 0.315, 2.068, 0.676, 0.047, 0.048, head, "#a3885b"],
        [s * 0.462, 2.127, 0.626, 0.073, 0.069, head, "#b59970"]
      ], 7);
      let outline = [
        [0.313, 2.065, 0.7],
        [0.373, 2.093, 0.81],
        [0.468, 2.16, 0.89],
        [0.457, 2.139, 0.789],
        [0.555, 2.196, 0.85],
        [0.625, 2.26, 0.92],
        [0.603, 2.202, 0.786],
        [0.689, 2.252, 0.766],
        [0.782, 2.344, 0.777],
        [0.748, 2.253, 0.681],
        [0.815, 2.296, 0.623],
        [0.898, 2.404, 0.604],
        [0.849, 2.276, 0.54],
        [0.918, 2.375, 0.433],
        [0.861, 2.259, 0.445],
        [0.829, 2.233, 0.408],
        [0.857, 2.298, 0.292],
        [0.783, 2.195, 0.364],
        [0.691, 2.143, 0.378],
        [0.679, 2.192, 0.243],
        [0.619, 2.093, 0.381],
        [0.486, 2.057, 0.449],
        [0.382, 2.052, 0.576]
      ], hub = [s * 0.616, 2.14, 0.58, head], bottom = [hub[0], hub[1] - 0.032, hub[2], head], up2 = outline.map(([x, y, z]) => [s * x, y + (s < 0 ? 0.014 * Math.sin(7 * x + 2 * z) : 0), z, head]), low = up2.map((a) => [a[0], a[1] - 0.016, a[2], head]), inner = up2.map((a) => {
        let x = a[0] * 0.67 + hub[0] * 0.33, z = a[2] * 0.67 + hub[2] * 0.33;
        return [x, 2.147 + (Math.abs(x) - 0.616) * 0.32 + (z - 0.58) * 0.047, z, head];
      });
      for (let i = 0; i < up2.length; i++) {
        let n = (i + 1) % up2.length;
        tri(hub, inner[i], inner[n], i < 3 ? "#b59970" : "#c2ac87"), quad(inner[i], up2[i], up2[n], inner[n], i % 5 < 2 ? "#ccb894" : "#c8b28b"), tri(bottom, low[n], low[i], "#a18c6b"), quad(up2[i], low[i], low[n], up2[n], i > 6 && i < 19 ? "#e0ceb1" : "#b8a281");
      }
      tube([
        [s * 0.201, 2.028, 0.728, 0.038, 0.04, head, "#9d805b"],
        [s * 0.238, 2.083, 0.833, 0.038, 0.036, head, "#c4a97d"],
        [s * 0.292, 2.16, 0.949, 0.01, 0.01, head, "#d9bf91"]
      ], 6), tube([[s * 0.244, 2.094, 0.855, 0.027, 0.026, head, "#b99b70"], [s * 0.344, 2.152, 0.9, 0.01, 0.011, head, "#d3b789"]], 5);
    }
    this.legs = [];
    for (let fore of [!0, !1]) for (let s of [-1, 1]) {
      let z = fore ? 0.377 : -0.556, x = s * (fore ? 0.222 : 0.218), hipY = fore ? 1.265 : 1.229, kneeZ = z + (fore ? 0.022 : 0.132), kneeY = fore ? 0.641 : 0.733, hip = bone((fore ? "front-" : "hind-") + s, [x, hipY, z], body), knee = bone("knee" + hip, [x, kneeY, kneeZ], hip), hockZ = fore ? z - 0.043 : z - 0.112, hockY = fore ? 0.19 : 0.358, hock = bone("fetlock" + hip, [x, hockY, hockZ], knee);
      tube([
        [x, hipY + 0.07, z, 0.119, fore ? 0.159 : 0.179, body, "#6b503c"],
        [x, hipY - 0.11, z, 0.126, fore ? 0.152 : 0.18, hip, "#654936"],
        [x, fore ? 0.86 : 0.918, fore ? z - 0.018 : z + 0.066, 0.087, fore ? 0.097 : 0.117, hip, "#71543e"],
        [x, kneeY, kneeZ, 0.069, 0.084, knee, "#846b50"],
        [x, fore ? 0.52 : 0.626, fore ? z - 5e-3 : z + 0.066, 0.052, 0.056, knee, "#a99680"],
        [x, hockY, hockZ, 0.046, 0.054, hock, "#ae9c87"],
        [x, 0.146, hockZ + 0.024, 0.044, 0.047, hock, "#b8aa94"],
        [x, 0.101, hockZ + 0.048, 0.045, 0.044, hock, "#8b775e"]
      ], 8);
      for (let toe of [-1, 1]) {
        let footX = x + toe * 0.023, hoofZ = hockZ + 0.085;
        loft(
          [
            [footX, 0.068, hoofZ - 0.046, 0.034, 0.056, hock],
            [footX, 0.058, hoofZ - 4e-3, 0.038, 0.056, hock],
            [footX + toe * 4e-3, 0.043, hoofZ + 0.074, 0.034, 0.036, hock],
            [footX + toe * 5e-3, 0.031, hoofZ + 0.103, 0.021, 0.022, hock]
          ],
          7,
          ["#51483e", "#453d36", "#39342e", "#342d28"]
        );
      }
      this.legs.push({ hip: bones[hip], knee: bones[knee], hock: bones[hock], side: s, fore });
    }
    let geometry = new ke();
    geometry.setAttribute("position", new ce(batch.ps, 3)), geometry.setAttribute("color", new ce(batch.cs, 3)), geometry.setAttribute("skinIndex", new fc(indices, 4)), geometry.setAttribute("skinWeight", new ce(weights, 4)), geometry.computeVertexNormals(), geometry.computeBoundingSphere();
    let skin = new Mc(geometry, new _s({ vertexColors: !0, side: oi }));
    skin.name = "marsh-moose-hide", skin.frustumCulled = !1, skin.castShadow = !0, skin.receiveShadow = !0, skin.add(bones[body]), skin.updateMatrixWorld(!0), skin.bind(new qc(bones)), this.skin = skin, this.body = bones[body], this.neck = bones[neck], this.head = bones[head], this.ears = ears.map((i) => bones[i]), this.tail = bones[tail], this.shadow = ui(1, 0.26), this.shadow.scale.set(0.51, 1, 0.91), this.root.add(this.shadow, skin), this.clock = 0, this.cycle = 0.32, this.gait = 0, this.graze = 0, this.warn = 0, this.fall = 0, this.oldX = null;
  }
  update(a, dt, quiet) {
    let step = Math.max(0, Math.min(0.17, dt)), k = 1 - Math.exp(-step * 7);
    this.clock += step;
    let cx2 = a.x, cz = a.z, moved = this.oldX === null ? 0 : Math.hypot(cx2 - this.oldX, cz - this.oldZ);
    this.oldX = cx2, this.oldZ = cz;
    let run = a.mode === "run", walk = a.mode === "walk", down = a.down > 0;
    this.gait += ((walk || run ? 1 : 0) - this.gait) * k, this.warn += ((a.mode === "warn" ? 1 : 0) - this.warn) * k, this.graze += ((a.mode === "idle" || a.mode === "graze" ? 1 : 0) - this.graze) * k, down ? this.fall = Math.min(1, this.fall + step * (quiet ? 8 : 2.45)) : this.fall = 0, this.cycle += Math.min(0.45, moved) * (run ? 4.7 : 5.2);
    let phase = this.cycle, t = this.clock, amp = quiet ? 0.36 : 1, fall = this.fall * this.fall * (3 - 2 * this.fall), bob = Math.cos(phase * 2) * this.gait;
    this.skin.rotation.z = -1.29 * fall, this.skin.position.x = -0.12 * fall, this.skin.position.y = 0.2 * fall, this.shadow.scale.x = 0.51 + 0.19 * fall, this.body.position.y = 1.13 + amp * (0.012 * Math.sin(t * 2.15) + bob * (run ? 0.046 : 0.022)), this.body.rotation.x = bob * (run ? 0.032 : 0.01) * amp + 0.025 * this.warn, this.neck.rotation.x = this.graze * (0.55 + amp * 0.16 * Math.sin(t * 1.23)) - 0.2 * this.warn + this.gait * (run ? 0.12 : 0.025) + bob * 0.029 * amp, this.neck.rotation.y = this.graze * Math.sin(t * 0.79) * 0.12 * amp, this.head.rotation.x = this.graze * (0.146 + 0.09 * Math.cos(t * 1.23) * amp) - 0.1 * this.warn, this.head.rotation.y = this.warn * 0.035 * Math.sin(t * 3) * amp, this.neck.rotation.z = Math.max(0, Math.min(1, (a.react || 0) * 3)) * 0.09 * amp, this.tail.rotation.x = (-0.07 + 0.13 * Math.sin(t * 3.5) * this.gait) * amp;
    for (let [i, ear] of this.ears.entries()) {
      let s = i ? 1 : -1, beat = Math.max(0, Math.sin(t * 3.1 + i * 2.2)) ** 14;
      ear.rotation.z = s * (0.15 * this.warn + 0.08 * beat * amp), ear.rotation.y = s * (this.warn * 0.39 - 0.22 * beat * amp);
    }
    for (let leg of this.legs) {
      let offset = leg.side > 0 ? Math.PI : 0, delay = leg.fore ? 0 : run ? 2.66 : 1.53, p = phase + offset + delay, move = this.gait * (quiet ? 0.7 : 1), lift = Math.max(0, Math.cos(p));
      leg.hip.rotation.x = Math.sin(p) * (run ? 0.57 : 0.35) * move, leg.knee.rotation.x = lift * move * (leg.fore ? 0.39 : -0.33), leg.hock.rotation.x = lift * move * (leg.fore ? -0.11 : 0.48);
    }
  }
}, CampQuarryView = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.mooseMotion = window.matchMedia("(prefers-reduced-motion: reduce)"), this.views = /* @__PURE__ */ new Map(), this.loading = /* @__PURE__ */ new Map(), this.failed = /* @__PURE__ */ new Map();
  }
  tick(dt) {
    let r = this.g.rifleHunt;
    if (r)
      for (let b of r.animals) {
        let h = this.g.world.hero, near = b.live && Math.hypot(h.x - b.x, h.z - b.z) < 23, visible = near && (!b.respawn || b.down > 0), view = this.views.get(b.id);
        if (b.kind === "moose") {
          !view && visible && (view = new CampMoose37(), this.stage.scene.add(view.root), this.views.set(b.id, view)), view && (view.root.visible = visible, visible ? (view.root.position.set(b.x, 0.025, b.z), view.root.rotation.y = b.rot, view.update(b, dt, this.mooseMotion.matches)) : (view.oldX = null, view.fall = 0));
          continue;
        }
        if (!view && visible && !this.loading.has(b.id) && !(this.failed.get(b.id) > performance.now()) && (this.loading.set(b.id, !0), trailModel(b.kind === "fox" ? "HuntingFox" : "WildBull").then((pack) => {
          let height = b.kind === "fox" ? 0.74 : 1.56, ch2 = $l(new _n(pack, {}, height), height);
          ch2.root.add(ui(b.kind === "fox" ? 0.31 : 0.62, 0.28)), ch2.root.name = "wild-" + b.kind, this.stage.scene.add(ch2.root), this.views.set(b.id, ch2), ch2.root.position.set(b.x, 0.045, b.z), ch2.root.visible = !1;
        }).catch(() => this.failed.set(b.id, performance.now() + 15e3)).finally(() => this.loading.delete(b.id))), !view || (view.root.visible = visible, !visible)) continue;
        view.root.position.set(b.x, 0.045, b.z), view.root.rotation.y = b.rot;
        let pose = b.down ? "Death" : b.mode === "warn" ? "Attack_Headbutt" : b.react ? "Idle_HitReact_Left" : b.mode === "run" ? "Gallop" : b.mode === "walk" ? "Walk" : b.kind === "bull" ? "Eating" : "Idle";
        view.play(pose, 0.15), view.mixer.update(dt);
      }
  }
}, campQuarryGround = { hare: [6, -3], fox: [6.1, -5.2], boar: [1.5, -27], deer: [-28, 0.5], wolf: [-39, 8], moose: [-11.6, -34.8], bull: [5.1, -30.3] };
function campHuntUnload(g) {
  let h = g.world.hero, best = null, dist = 1 / 0;
  for (let p of g.pads.values()) {
    if (!p.built || p.spot.out || !g.bag.some((id2) => p.spot.accepts.includes(id2) && g.padRoom(p, id2) && !campOrderKeeps(g, p, id2))) continue;
    let d = Math.hypot(h.x - p.spot.x, h.z - p.spot.z);
    d < dist && (dist = d, best = p.spot);
  }
  return best;
}
var campHuntGoods = {
  meat: { name: ["Мясо", "Meat"], market: "pad_meat", stand: ["Мясной прилавок", "Meat stall"] },
  hide: { name: ["Шкуры", "Hides"], market: "pad_hide", stand: ["Шкурный прилавок", "Hide stall"] },
  fur: { name: ["Мех", "Fur"], market: "pad_fur", stand: ["Меховой прилавок", "Fur stall"] },
  antler: { name: ["Рога", "Antlers"], market: "pad_hide", stand: ["Шкурный прилавок", "Hide stall"] }
};
function campHideBalance(g) {
  return g.bagCount("hide") + (g.rifleHunt?.benchHides || 0);
}
function campHideProtected(g) {
  let r = g.rifleHunt, next = r && campRifles[r.level];
  return r?.keepHides && next ? Math.max(0, next.hide - r.benchHides) : 0;
}
function campBenchTransfer(g, deposit) {
  let r = g.rifleHunt, next = r && campRifles[r.level];
  if (!next || !r.level || !campHuntAtBench(g)) return 0;
  if (deposit) {
    let amount2 = Math.min(next.hide - r.benchHides, g.bagCount("hide"));
    if (amount2 <= 0) return 0;
    let left = amount2;
    for (let i = g.bag.length - 1; i >= 0 && left; i--) g.bag[i] === "hide" && (g.bag.splice(i, 1), left--);
    return r.benchHides += amount2, amount2;
  }
  let amount = Math.min(r.benchHides, Math.max(0, g.cap - g.bag.length - g.pending.length));
  for (let i = 0; i < amount; i++) g.bag.push("hide");
  return r.benchHides -= amount, amount && (r.holdBench52 = !0), amount;
}
function campOpenHuntPack(hud, g, preferred) {
  if (!g.rifleHunt || !g.isBuilt("workbench")) return;
  let w = estateWords, k = qa() === "ru" ? 0 : 1, r = g.rifleHunt, selected = Object.hasOwn(campHuntGoods, preferred) ? preferred : Object.keys(campHuntGoods).find((id2) => g.bagCount(id2) > 0) || "meat", wrap = hud.mountSheet("hunter-pack", it.bag || ia("hide"), w("Охотничий рюкзак", "Hunter’s pack"), `
 <div class="hp35-load"><span>${w("Занято мест", "Pack space")}</span><strong></strong><i><b></b></i></div>
 <div class="hp35-supplies" role="group" aria-label="${w("Выбор трофея", "Select an item")}"></div>
 <section class="hp35-goods"><h3></h3><p class="hp35-note"></p><div class="hp35-actions">
 <button type="button" data-pack-cook></button><button type="button" data-pack-market></button><button type="button" data-pack-tan></button></div></section>
 <section class="hp35-locker" hidden><h3></h3><p></p><button class="hp35-toggle" type="button" data-pack-keep><i aria-hidden="true"></i><span></span></button>
 <div class="hp35-actions"><button type="button" data-pack-bench></button><button type="button" data-pack-back></button></div></section>
 <button type="button" class="hr-entry tv37-entry" data-pack-sled></button><p class="hp35-status" role="status"></p><button type="button" class="hp35-return" data-pack-desk></button>`, "hp35-sheet"), q = (s) => wrap.querySelector(s), picker = q(".hp35-supplies"), status = q(".hp35-status"), label = (b, s) => {
    b.textContent !== s && (b.textContent = s);
  };
  function path(spot, kind) {
    return spot && hud.walkHunt?.(spot, kind) ? (hud.closeSheet(), !0) : (status.textContent = w("Сюда пока нет прохода.", "There is no clear path here yet."), !1);
  }
  for (let [id2, good] of Object.entries(campHuntGoods)) {
    let b = document.createElement("button");
    b.type = "button", b.dataset.packItem = id2, b.innerHTML = '<i class="ic" aria-hidden="true">' + ia(id2) + "</i><span>" + good.name[k] + "</span><b></b>", picker.append(b), b.onclick = () => {
      selected = id2, status.textContent = "", draw();
    };
  }
  function drawsPad(button, id2, title) {
    let pad = g.pads.get(id2);
    if (button.hidden = !pad?.built, button.hidden) return;
    let qty = g.bagCount(selected), protectedHere = selected === "hide" && qty <= campHideProtected(g);
    button.disabled = !qty || protectedHere || !g.padRoom(pad, selected), label(button, title);
  }
  function draw() {
    let good = campHuntGoods[selected], next = campRifles[r.level], qty = g.bagCount(selected), used = g.bag.length + g.pending.length;
    label(q(".hp35-load strong"), used + " / " + g.cap), q(".hp35-load b").style.width = Math.min(100, 100 * used / g.cap) + "%";
    for (let b of picker.children)
      b.setAttribute("aria-pressed", String(b.dataset.packItem === selected)), label(b.lastChild, "×" + g.bagCount(b.dataset.packItem));
    label(q(".hp35-goods h3"), good.name[k]);
    let note = { meat: w("Приготовьте у костра или отнесите на мясной прилавок.", "Cook it at the fire or carry it to the meat stall."), hide: w("Шкуры идут на улучшение ружья, выделку кожи и продажу.", "Use hides for rifle upgrades, tanning or trade."), fur: w("Покупатели забирают мех с прилавка у охотничьего домика.", "Shoppers buy fur at the stall by the hunting lodge."), antler: w("Выставьте рога на шкурном прилавке. Выручку заберите у кассы.", "Carry antlers to the hide stall to sell them.") }[selected], route = qty ? campLootRoute52(g, selected) : null;
    !g.pads.get(good.market)?.built && selected !== "meat" && (note = route?.kind === "bench" ? w("Сырая шкура для следующего улучшения.", "A raw hide for the next upgrade.") : w("Прилавок пока закрыт.", "The stall is still closed.")), selected === "hide" && qty && qty <= campHideProtected(g) && (note += " " + w("Шкуры в рюкзаке отложены для оружейника.", "Your carried hides are reserved for the gunsmith.")), label(q(".hp35-note"), note), q("[data-pack-cook]").hidden = selected !== "meat" || !hud.openCampKitchen, label(q("[data-pack-cook]"), w("К котелку", "Campfire kitchen")), drawsPad(q("[data-pack-market]"), good.market, good.stand[k] + " · " + Math.round(B.prices[selected] * g.priceK) + " " + w("мон.", "coins"));
    let main = q("[data-pack-market]");
    route ? (main.hidden = !1, main.disabled = !1, route.pad?.spot.id !== good.market && label(main, route.label)) : main.disabled = !0;
    let tan = q("[data-pack-tan]");
    tan.hidden = !0, selected === "hide" && drawsPad(tan, "tan_hide", w("В кожевню", "To the tannery"));
    let locker = q(".hp35-locker");
    if (locker.hidden = selected !== "hide" || !r.level || !next, !locker.hidden) {
      let near = campHuntAtBench(g), held = r.benchHides;
      label(locker.querySelector("h3"), w("Для ружья «", "For the ") + next.name[k] + w("»", " rifle")), label(locker.querySelector("p"), w("На верстаке ", "At the bench ") + held + " / " + next.hide + " · " + w("Улучшение ", "Upgrade ") + next.cost + " " + w("мон.", "coins"));
      let keep = q("[data-pack-keep]");
      keep.setAttribute("aria-pressed", String(r.keepHides)), label(keep.lastChild, w("Беречь шкуры при разгрузке", "Keep upgrade hides when unloading"));
      let put = q("[data-pack-bench]");
      label(put, near ? w("Оставить шкуры", "Store hides") : w("К оружейному верстаку", "Go to rifle bench")), put.disabled = near && (!qty || held >= next.hide);
      let take = q("[data-pack-back]");
      take.hidden = !near || !held, take.disabled = used >= g.cap, label(take, w("Вернуть в рюкзак", "Take back"));
    }
    label(q("[data-pack-sled]"), campTravoisLink(g)), label(q("[data-pack-desk]"), w("Охотничий стол", "Hunting lodge"));
  }
  q("[data-pack-sled]").onclick = () => hud.openTravois?.(), q("[data-pack-cook]").onclick = () => hud.openCampKitchen?.(), q("[data-pack-market]").onclick = () => {
    let route = campLootRoute52(g, selected);
    route && path(route.spot, route.kind === "ranger" ? "rangerBoard" : "unload") && route.kind === "ranger" && g.journeyWalk && (g.journeyWalk.rangerGoods = selected);
  }, q("[data-pack-tan]").onclick = () => path(g.pads.get("tan_hide")?.spot, "unload"), q("[data-pack-keep]").onclick = () => {
    r.keepHides = !r.keepHides, status.textContent = "", hud.saveHunt?.(), draw();
  }, q("[data-pack-bench]").onclick = () => {
    if (!campHuntAtBench(g)) {
      path(Cn, "bench") && (g.huntBenchPack = !0);
      return;
    }
    let n = campBenchTransfer(g, !0);
    n && (hud.saveHunt?.(), status.textContent = w("Оставлено на верстаке · ", "Stored at the bench · ") + n), draw();
  }, q("[data-pack-back]").onclick = () => {
    let n = campBenchTransfer(g, !1);
    n && (hud.saveHunt?.(), status.textContent = w("Возвращено в рюкзак · ", "Returned to your pack · ") + n), draw();
  }, q("[data-pack-desk]").onclick = () => hud.openHuntingDesk?.(), draw();
  let refresh = () => {
    wrap.isConnected && (draw(), setTimeout(refresh, 650));
  };
  setTimeout(refresh, 650);
}
function campHuntAtBench(g) {
  return Math.hypot(g.world.hero.x - Cn.x, g.world.hero.z - Cn.z) <= Cn.r + 0.45;
}
function campHuntPay(g) {
  let r = g.rifleHunt, offer = campRifles[r.level];
  if (!offer || !g.isBuilt("workbench") || !campHuntAtBench(g) || g.coins < offer.cost || campHideBalance(g) < offer.hide) return !1;
  let saved = Math.min(offer.hide, r.benchHides);
  r.benchHides -= saved;
  let n = offer.hide - saved;
  for (let i = g.bag.length - 1; n && i >= 0; i--) g.bag[i] === "hide" && (g.bag.splice(i, 1), n--);
  return g.coins -= offer.cost, r.level++, r.level === 3 && (r.keepHides = !1), r.enabled = !0, r.cool = 0.25, !0;
}
function campQuarryYield(def, k) {
  return [[def.meat, ["мясо", "meat"]], [def.hide, ["шкуры", "hides"]], [def.fur, ["мех", "fur"]], [def.antler, ["рога", "antlers"]]].filter(([n]) => n).map(([n, names]) => names[k] + " ×" + n).join(" · ");
}
function campRifleIcon(level) {
  return typeof campRifleBadge == "function" ? campRifleBadge(level) : it.star;
}
function wild46Tabs(wrap, hud, selected) {
  let nav = document.createElement("nav"), w = estateWords;
  nav.className = "wild46-tabs", nav.setAttribute("aria-label", w("Егерская служба", "Ranger station"));
  let tabs = [
    ["ranger", w("Егерь", "Ranger"), () => hud.openRangerTasks()],
    ["album", w("Альбом", "Album"), () => hud.openFieldbook37()],
    ["sled", w("Волокуша", "Travois"), () => hud.openTravois()]
  ];
  for (let [id2, title, open] of tabs) {
    let btn = document.createElement("button");
    btn.type = "button", btn.textContent = title, btn.dataset.wild46Tab = id2, id2 === selected ? btn.setAttribute("aria-current", "page") : btn.onclick = open, nav.append(btn);
  }
  wrap.querySelector(".sheet-h").after(nav);
}
function wild46SetupAlbum(book, receipt) {
  let q = book.q, w = estateWords, bar = document.createElement("div"), back = document.createElement("button");
  bar.className = "wild46-awards";
  for (let award of campBookAwards37) {
    let stop = document.createElement("span");
    stop.innerHTML = '<i aria-hidden="true"></i><small>' + award.count + " <b>(+" + award.coins + ")</b></small>", bar.append(stop);
  }
  q(".fb37-index").after(bar), q(".fb37-prize").removeChild(q(".fb37-prize > i")), q(".fb37-prize").querySelector("span").setAttribute("role", "status"), bar.after(q(".fb37-prize")), back.type = "button", back.className = "wild46-back", back.textContent = "‹ " + w("Все виды", "All species"), q(".fb37-page").before(back), book.detail46 = !!receipt, back.onclick = () => {
    book.detail46 = !1, book.draw();
    let current = q('[data-book-kind="' + book.selected + '"]');
    current?.focus({ preventScroll: !0 }), current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
}
function wild46Album(book, g, state, count, total) {
  let q = book.q, w = estateWords, detail = book.detail46;
  q(".fb37-grid").hidden = detail, q(".fb37-page").hidden = !detail, q(".fb37-actions").hidden = !detail, q(".wild46-back").hidden = !detail, q(".fb37-index").hidden = detail, q(".wild46-awards").hidden = detail, q(".fb37-index span").textContent = w("Виды", "Species"), q(".wild46-awards").style.setProperty("--wild46-progress", 100 * count / total + "%");
  for (let [i, stop] of Array.from(q(".wild46-awards").children).entries())
    stop.dataset.state = i < state.claimed ? "claimed" : count >= campBookAwards37[i].count ? "ready" : "next";
  q(".fb37-prize").hidden = !(campBookAwards37[state.claimed]?.count <= count), q(".fb37-page").dataset.open = String(g.isBuilt(campGameQuarry[book.selected].gate));
}
function wild46QuarryArrows(wrap, picker) {
  let arrows = Array.from(wrap.querySelectorAll("[data-wild46-step]"));
  function update() {
    wrap.isConnected && (arrows[0].disabled = picker.scrollLeft < 2, arrows[1].disabled = picker.scrollLeft + picker.clientWidth >= picker.scrollWidth - 2);
  }
  for (let btn of arrows) btn.onclick = () => {
    let step = picker.firstElementChild?.getBoundingClientRect().width || 90;
    picker.scrollBy({ left: (step + 8) * 2 * Number(btn.dataset.wild46Step), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  };
  if (picker.addEventListener("scroll", update, { passive: !0 }), requestAnimationFrame(update), typeof ResizeObserver == "function") {
    let ro2 = new ResizeObserver(() => {
      wrap.isConnected ? update() : ro2.disconnect();
    });
    ro2.observe(picker);
  }
}
function wild46PenPreview(planner, rect) {
  let field = planner.field, kind = planner.kind, prior = planner.view.penPreview46, stamp = rect ? [field, kind, rect.x, rect.z, rect.w, rect.h].join() : "";
  if ((prior?.stamp || "") === stamp) return;
  if (planner.dirty = !0, planner.view.dirty = !0, !rect) {
    planner.view.penPreview46 = null;
    return;
  }
  let pen = { kind, until: [] }, box = Meadow.bounds(rect), count = Meadow.founders(rect, kind), width = box.x1 - box.x0, depth = box.z1 - box.z0, cols = Math.min(count, Math.max(1, Math.round(Math.sqrt(count * width / depth)))), rows = Math.ceil(count / cols), poses = [];
  for (let i = 0; i < count; i++) {
    let row = Math.floor(i / cols), inRow = Math.min(cols, count - row * cols);
    poses.push({
      pen,
      slot: i,
      x: box.x0 + (i % cols + 0.5) / inRow * width,
      z: box.z0 + (row + 0.5) / rows * depth,
      angle: 0.8 + i * 2.22,
      scale: 1,
      phase: 0.53 + i * 0.31,
      speed: 0,
      tended: !0
    });
  }
  planner.view.penPreview46 = { kind, stamp, poses };
}
function campOpenHuntDesk(hud, g) {
  let r = g.rifleHunt, w = estateWords, k = qa() === "ru" ? 0 : 1;
  if (!r || !g.isBuilt("workbench")) return;
  let wrap = hud.mountSheet("hunting-desk", campRifleIcon(Math.max(1, r.level)), w("Охотничий стол", "Hunting lodge"), `
 <nav class="hunt36-links wild46-desk-links"><button type="button" data-hunt-pack></button><button type="button" data-hunt-book><span></span></button><button type="button" data-hunt-ranger></button></nav>
 <section class="wild46-gear"><div class="hr-line"><div class="hr-art" aria-hidden="true"></div><div><small></small><h3></h3><p></p></div></div>
 <div class="hr-tools"><button type="button" data-hunt-auto></button></div></section>
 <div class="wild46-target-head"><h3>${w("Цели", "Quarry")}</h3><div><button data-wild46-step="-1" type="button" aria-label="${w("Предыдущие звери", "Previous animals")}">‹</button><button data-wild46-step="1" type="button" aria-label="${w("Следующие звери", "Next animals")}">›</button></div></div>
 <div class="hr-species" role="group" aria-label="${w("Выбрать зверя", "Choose quarry")}"></div>
 <div class="hr-record"><strong></strong><span></span><p></p></div><div class="wild46-fee"></div>
 <div class="hr-route"><button type="button" data-hunt-buy></button><button type="button" data-hunt-route></button><button type="button" hidden data-hunt-loot></button></div>
 <p class="hr-notice" role="status"></p>`, "hr-sheet"), q = (s) => wrap.querySelector(s), picker = q(".hr-species"), buy = q("[data-hunt-buy]"), auto = q("[data-hunt-auto]"), go2 = q("[data-hunt-route]"), loot = q("[data-hunt-loot]"), book = q("[data-hunt-book]");
  book.onclick = () => hud.openFieldbook37(r.choice);
  let commissions = q("[data-hunt-ranger]");
  commissions.onclick = () => hud.openRangerTasks?.();
  let supplies = q("[data-hunt-pack]");
  supplies.onclick = () => hud.openHuntPack?.(), wild46QuarryArrows(wrap, picker);
  let message = "";
  for (let [kind, animal] of Object.entries(campGameQuarry)) {
    let b = document.createElement("button");
    b.type = "button", b.dataset.quarry = kind, b.innerHTML = '<i class="quarry-plate ' + kind + '" aria-hidden="true"></i><span>' + animal.name[k] + '</span><small aria-hidden="true">' + Object.keys(campHuntGoods).filter((id2) => animal[id2]).slice(0, 3).map((id2) => '<i class="wild46-goods">' + ia(id2) + "</i>").join("") + "</small>", picker.append(b), b.onclick = () => {
      r.choice = kind, message = "", hud.saveHunt?.(), draw();
    };
  }
  let pickDrop = () => {
    let h = g.world.hero, all = campLootPickable52(g, g.drops.filter((d) => d.from === "hunt")), matching = all.filter((d) => d.quarry === r.choice), pile = matching.length ? matching : all, hides = campRangerNeedsHide(g) || campRifles[r.level]?.hide > campHideBalance(g) ? pile.filter((d) => d.item === "hide") : [];
    return (hides.length ? hides : pile).sort((a, b) => Math.hypot(a.x - h.x, a.z - h.z) - Math.hypot(b.x - h.x, b.z - h.z))[0];
  };
  function draw() {
    let next = campRifles[r.level], current = campRifles[Math.max(0, r.level - 1)], animal = campGameQuarry[r.choice], unlocked = g.isBuilt(animal.gate), at = campHuntAtBench(g);
    book.lastElementChild.textContent = w("Альбом", "Album") + " " + campBookCount37(g) + "/" + campBookKinds37.length, commissions.textContent = w("Егерь", "Ranger"), supplies.textContent = g.bag.length + g.pending.length + "/" + g.cap, supplies.setAttribute("aria-label", w("Рюкзак · ", "Pack · ") + supplies.textContent);
    let art = q(".hr-art");
    art.dataset.grade !== String(r.level) && (art.dataset.grade = r.level, art.innerHTML = campRifleIcon(Math.max(1, r.level))), q(".hr-line small").textContent = r.level ? w("Ур. ", "Lv. ") + r.level + " / 3" : w("У верстака", "At the bench"), q(".hr-line h3").textContent = current.name[k], q(".hr-line p").textContent = w("Урон ", "Damage ") + current.damage + " · " + w("Дальность ", "Range ") + current.range.toLocaleString(qa()) + w(" м", " m"), buy.hidden = !next, buy.disabled = !!next && at && (g.coins < next.cost || campHideBalance(g) < next.hide), next && (buy.textContent = at ? r.level ? w("Улучшить", "Upgrade") : w("Взять ружьё", "Claim rifle") : w("К верстаку", "To the bench"));
    let fees = q(".wild46-fee");
    fees.hidden = !next || !r.level, !fees.hidden && fees.dataset.tier !== String(r.level) && (fees.dataset.tier = r.level, fees.innerHTML = '<span><i class="wild46-coin"></i>' + next.cost + '</span><span><i class="wild46-hide"></i>' + next.hide + "</span>", fees.setAttribute("aria-label", w("Цена улучшения · ", "Upgrade cost · ") + next.cost + w(" монет · шкуры ", " coins · hides ") + next.hide)), fees.hidden || (fees.children[0].classList.toggle("short", g.coins < next.cost), fees.children[1].classList.toggle("short", campHideBalance(g) < next.hide)), auto.hidden = !r.level, auto.textContent = w("Автострельба", "Auto-fire"), auto.setAttribute("aria-pressed", String(r.enabled));
    for (let b of picker.children)
      b.setAttribute("aria-pressed", String(r.choice === b.dataset.quarry)), b.classList.toggle("hr-locked", !g.isBuilt(campGameQuarry[b.dataset.quarry].gate));
    q(".hr-record strong").textContent = animal.name[k], q(".hr-record span").textContent = w("Добыто · ", "Harvested · ") + r.kills[r.choice], q(".hr-record p").textContent = campQuarryYield(animal, k);
    let full = g.bagFull() && !campTravoisRoom(g), unload = full && campHuntUnload(g), targets = unlocked ? campWildTargets(g, r.choice) : [], drop = pickDrop(), missing = unlocked && !targets.length, den = r.animals.filter((a) => a.kind === r.choice && a.live && a.respawn > 0), wait = den.length ? Math.ceil(Math.min(...den.map((a) => a.respawn))) : 0, record = q(".hr-record span");
    missing && wait ? record.textContent += w(" · Новые следы через ", " · Fresh tracks in ") + wait + w(" с", " s") : r.choice === "moose" && (record.textContent += w(" · Дальняя поляна Дубравы", " · Far oak clearing")), go2.disabled = !unlocked || !r.level, go2.textContent = unlocked ? missing ? w("К поляне зверя", "Visit the clearing") : w("По следам · ", "Track · ") + animal.name[k] : animal.gate === "gate_oak" ? w("Откройте дубовую рощу", "Open the oak grove") : w("Откройте ельник", "Open the spruce forest"), loot.hidden = !drop && !full, loot.disabled = full && !unload, loot.textContent = full ? w("К разгрузке", "Unload pack") : w("Забрать добычу", "Collect game");
    let status = "";
    g.peaceful ? status = w("Мирный режим · стрельба выключена", "Peaceful mode · firing disabled") : full ? status = w("Рюкзак полон · разгрузите добычу", "Pack full · unload game") : missing && !wait ? status = w("На поляне пока тихо", "No fresh tracks yet") : !r.enabled && r.level && (status = w("Поход по следам включит автострельбу", "Tracking turns on auto-fire")), q(".hr-notice").textContent = message || status;
  }
  buy.onclick = () => {
    if (!campHuntAtBench(g)) {
      hud.walkHunt?.({ x: Cn.x, z: Cn.z }, "bench") ? hud.closeSheet() : (message = w("К верстаку сейчас нет прохода.", "There is no path to the workbench right now."), draw());
      return;
    }
    campHuntPay(g) && (message = w("Снаряжение готово. Выберите зверя.", "Your rifle is ready. Choose some game."), hud.saveHunt?.(), pt.play("upgrade_bought")), draw();
  }, auto.onclick = () => {
    r.enabled = !r.enabled, message = "", hud.saveHunt?.(), draw();
  }, go2.onclick = () => {
    if (!r.level || !g.isBuilt(campGameQuarry[r.choice].gate)) return;
    let h = g.world.hero, list = campWildTargets(g, r.choice).sort((a, b) => Math.hypot(h.x - a.x, h.z - a.z) - Math.hypot(h.x - b.x, h.z - b.z)), at = campQuarryGround[r.choice];
    hud.walkHunt?.(list[0] || { x: at[0], z: at[1] }, r.choice) ? (r.enabled = !0, hud.saveHunt?.(), hud.closeSheet()) : (message = w("Тропа пока закрыта.", "The path is currently blocked."), draw());
  }, loot.onclick = () => {
    if (g.bagFull() && !campTravoisRoom(g)) {
      let at = campHuntUnload(g);
      at && hud.walkHunt?.(at, "unload") ? hud.closeSheet() : (message = w("Нет свободного пути к месту разгрузки.", "There is no clear path to an unloading point."), draw());
      return;
    }
    let d = pickDrop();
    d && hud.walkHunt?.(d, "loot") ? hud.closeSheet() : (message = d ? w("К добыче сейчас нет прохода.", "There is no path to the game right now.") : w("Добыча уже подобрана.", "The game has already been collected."), draw());
  }, draw(), requestAnimationFrame(() => {
    let b = picker.querySelector("[aria-pressed=true]");
    b && wrap.isConnected && (picker.scrollLeft = Math.max(0, b.offsetLeft - picker.offsetLeft - (picker.clientWidth - b.clientWidth) / 2));
  });
  let refresh = () => {
    wrap.isConnected && (draw(), window.setTimeout(refresh, 900));
  };
  window.setTimeout(refresh, 900);
}
var campKitchenRecipes = {
  skillet: { name: ["Мясо на углях", "Ember-grilled meat"], meat: 1, berry: 0, time: 8, unlock: 0, coins: 12, extra: 3, rations: 1, act: ["Перевернуть", "Turn the meat"] },
  stew: { name: ["Охотничья похлёбка", "Hunter’s stew"], meat: 2, berry: 0, time: 12, unlock: 1, coins: 28, extra: 6, rations: 2, act: ["Помешать", "Stir the pot"] },
  berry: { name: ["Жаркое с брусникой", "Lingonberry roast"], meat: 2, berry: 1, time: 16, unlock: 3, coins: 42, extra: 9, rations: 3, act: ["Полить соком", "Baste the roast"] }
}, campKitchenSpot = { x: 0.45, z: 1.62 };
function campLunchYield45(job) {
  return campKitchenRecipes[job.recipe].rations + Number(job.turned);
}
function campLunchQueue45(g, job) {
  let k = g.campKitchen, qty = campLunchYield45(job);
  if (campYardGet38(g).host) {
    if (k.benchMeals45 + qty > 8) return !1;
    k.benchMeals45 += qty;
  } else {
    if (k.handMeals45) return !1;
    k.handMeals45 = qty;
  }
  return !0;
}
function campLunchHand45(g) {
  let k = g.campKitchen;
  if (!k?.handMeals45 || g.passenger39?.aboard || campYardDistance38(g.world.hero, campYardSpot38) > 1.19) return;
  let given = campYardReceive38(g, "meals", k.handMeals45);
  given && (k.handMeals45 -= given, k.delivered45 += given, g.campKitchenDirty = !0, g.yardDirty38 = !0);
}
function campLunchPorter45(g, dt) {
  let a = campYardGet38(g), p = a.porter, k = g.campKitchen;
  if (!k || !a.host) return !1;
  let room = campYardCapacity38(g) - a.stock.meals;
  if (p.phase === "idle" && !p.qty && k.benchMeals45 > 0 && room > 0 && (p.phase = "toHearth", p.dest = "hearth45", p.item = "meals", p.pause = 0, g.yardDirty38 = !0), p.phase === "toHearth") {
    if (campYardWalk38(g, p, campKitchenSpot, dt, 2.9, 0.8)) {
      let n = Math.min(3, k.benchMeals45, Math.max(0, room));
      k.benchMeals45 -= n, p.qty = n, p.phase = "returnMeals", p.dest = "yardMeals45", g.yardDirty38 = !0;
    }
    return !0;
  }
  if (p.phase !== "returnMeals") return !1;
  if (campYardWalk38(g, p, campYardSpot38, dt, 2.9, 0.78)) {
    let given = campYardReceive38(g, "meals", p.qty);
    p.qty -= given, given && (k.delivered45 += given, g.yardDirty38 = !0), p.qty || (p.phase = "idle", p.item = "hide", p.dest = "", p.pause = 2, g.yardDirty38 = !0);
  }
  return !0;
}
function campLunchCaption45(g) {
  let k = g.campKitchen, p = campYardGet38(g).porter, w = estateWords;
  return k.handMeals45 ? w("Корзина в руках", "Basket in hand") + " · " + k.handMeals45 : p.phase === "returnMeals" && p.qty ? w("Снабженец несёт обеды", "Steward carrying meals") + " · " + p.qty : k.benchMeals45 ? w("У костра на выдаче", "At the fire for pickup") + " · " + k.benchMeals45 : "";
}
function campLunchButton45(button, g, ready, walkable) {
  let k = g.campKitchen, host = campYardGet38(g).host, w = estateWords;
  if (button.hidden = !ready && !k.handMeals45, button.hidden) return;
  let copy, disabled = !1;
  if (k.handMeals45)
    copy = campYardNear38(g) && campYardGet38(g).stock.meals >= campYardCapacity38(g) ? w("Кладовая полна", "Pantry full") : w("Отнести во двор", "Carry to the yard") + " · " + k.handMeals45, disabled = !walkable;
  else {
    let n = campLunchYield45(k.job);
    disabled = host && k.benchMeals45 + n > 8, copy = disabled ? w("Выдача заполнена", "Pickup bench full") : (host ? w("Снабженцу", "For the steward") : w("Для двора", "For the yard")) + " ×" + n;
  }
  button.disabled = disabled, button.textContent !== copy && (button.textContent = copy);
}
function campLunchBasket45() {
  let b = new CampTimberBatch(), n = 14, at = (i, scale, y) => [Math.cos(i / n * 2 * Math.PI) * 0.235 * scale, y, Math.sin(i / n * 2 * Math.PI) * 0.171 * scale], wicker = ["#b87f40", "#c68e50", "#ab753f", "#d0a161"];
  for (let row = 0; row < 5; row++) for (let i = 0; i < n; i++) {
    let t = row / 5, l = 0.78 + 0.22 * t, y = 0.025 + row * 0.046;
    b.quad(at(i, l, y), at(i + 1, l, y), at(i + 1, l + 0.044, y + 0.046), at(i, l + 0.044, y + 0.046), wicker[(i + row) % 4]);
  }
  for (let i = 0; i < n; i++) {
    let cap = at(i, 1, 0.255), next = at(i + 1, 1, 0.255), top = at(i, 0.98, 0.275);
    b.quad(cap, next, at(i + 1, 0.98, 0.275), top, "#976638"), b.face(top, at(i + 1, 0.98, 0.275), [0, 0.3, 0], i % 4 === 0 ? "#b44837" : "#edd9ad");
  }
  for (let i = 0; i < 10; i++) {
    let a = i * Math.PI / 10, c = (i + 1) * Math.PI / 10;
    campCookRod35(b, [0.19 * Math.cos(a), 0.255 + 0.23 * Math.sin(a), -0.018], [0.19 * Math.cos(c), 0.255 + 0.23 * Math.sin(c), -0.018], 0.019, 0.019, "#795437", 6);
  }
  return b.mesh("Covered willow meal basket");
}
function campLunchView45(v) {
  let g = v.g, k = g.campKitchen, a = g.yard38, p = a?.porter;
  if (!k || !p) return;
  let inTransit = p.phase === "returnMeals" && p.qty > 0;
  if (!v.lunch45) {
    if (!k.handMeals45 && !k.benchMeals45 && !inTransit) return;
    let hand2 = campLunchBasket45(), bench2 = hand2.clone(), steward2 = hand2.clone();
    v.stage.scene.add(hand2, bench2, steward2), v.lunch45 = { hand: hand2, bench: bench2, steward: steward2 };
  }
  let { hand, bench, steward } = v.lunch45, h = g.world.hero;
  function carry(mesh, actor, visible, side) {
    if (mesh.visible = !!visible, !visible) return;
    let dir = actor.rot || 0, s = Math.sin(dir), c = Math.cos(dir), bob = actor.walking || Math.hypot(actor.vx || 0, actor.vz || 0) > 0.1 ? 0.035 * Math.sin(g.time * 9) : 0;
    mesh.position.set(actor.x + side * c + 0.085 * s, 0.32 + bob, actor.z - side * s + 0.085 * c), mesh.rotation.set(0, dir, -bob);
  }
  carry(hand, h, k.handMeals45 && !g.passenger39?.aboard, 0.36), carry(steward, p, inTransit && campYardDistance38(h, p) < 24, 0.33), bench.visible = k.benchMeals45 > 0 && campYardDistance38(h, campKitchenSpot) < 28, bench.visible && (bench.position.set(campKitchenSpot.x - 0.87, 0.065, campKitchenSpot.z - 0.18), bench.rotation.y = -0.4);
}
function campKitchenNear(g) {
  let h = g.world.hero;
  return Math.hypot(h.x - gt.campfire.x, h.z - gt.campfire.z) <= 2.28;
}
function campKitchenRestore(raw) {
  let count = (value, max) => Number.isSafeInteger(value) ? Math.max(0, Math.min(max, value)) : 0, served = count(raw?.served, 1e7), rations = count(raw?.rations, 3), original = raw?.job, job = null;
  return original && Object.hasOwn(campKitchenRecipes, original.recipe) && Number.isFinite(original.started) && original.started > 0 && (job = { recipe: original.recipe, started: Math.min(Date.now(), Math.floor(original.started)), turned: original.turned === !0 }), { served, rations, job, handMeals45: count(raw?.handMeals45, 4), benchMeals45: count(raw?.benchMeals45, 8), delivered45: count(raw?.delivered45, 1e7) };
}
function campKitchenProgress(g, now = Date.now()) {
  let job = g.campKitchen?.job;
  return job ? Math.max(0, Math.min(1, (now - job.started) / (campKitchenRecipes[job.recipe].time * 1e3))) : 0;
}
function campKitchenPhase(g, now = Date.now()) {
  let job = g.campKitchen?.job;
  if (!job) return "idle";
  let p = campKitchenProgress(g, now);
  return p >= 1 ? "ready" : p >= 0.85 || job.turned ? "finish" : p >= 0.34 ? "turn" : "cook";
}
function campKitchenCanStart(g, id2) {
  let def = campKitchenRecipes[id2], k = g.campKitchen;
  return !!def && !!k && !k.job && g.isBuilt("workbench") && campKitchenNear(g) && k.served >= def.unlock && g.bagCount("meat") + campTravoisCount(g, "meat") + campYardGet38(g).stock.meat >= def.meat && g.bagCount("berry") + campYardGet38(g).stock.berry >= def.berry;
}
function campKitchenStart(g, id2) {
  if (!campKitchenCanStart(g, id2)) return !1;
  let def = campKitchenRecipes[id2], need = { meat: def.meat, berry: def.berry }, cargo = g.travois?.cargo;
  for (let i = (cargo?.length || 0) - 1; i >= 0 && need.meat; i--)
    cargo[i] === "meat" && (cargo.splice(i, 1), need.meat--);
  for (let i = g.bag.length - 1; i >= 0; i--) {
    let item = g.bag[i];
    (item === "meat" || item === "berry") && need[item] > 0 && (g.bag.splice(i, 1), need[item]--);
  }
  for (let item of ["meat", "berry"]) campYardGet38(g).stock[item] -= need[item];
  return g.campKitchen.job = { recipe: id2, started: Date.now(), turned: !1 }, !0;
}
function campKitchenServe(g, mode) {
  let k = g.campKitchen, job = k?.job;
  if (!job || !campKitchenNear(g) || campKitchenPhase(g) !== "ready" || !["sell", "pack", "yard"].includes(mode)) return 0;
  let def = campKitchenRecipes[job.recipe], value = mode === "yard" ? campLunchYield45(job) : mode === "sell" ? def.coins + (job.turned ? def.extra : 0) : def.rations;
  return mode === "pack" && k.rations + value > 3 || mode === "yard" && !campLunchQueue45(g, job) ? 0 : (mode === "sell" && job.turned && campRangerRecord(g, 1), k.job = null, k.served++, mode === "pack" ? k.rations += value : mode === "sell" && (g.table += value, g.stats.earned += value, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time)), value);
}
function campKitchenEat(g) {
  let k = g.campKitchen;
  !k?.rations || g.hearts <= 0 || g.hearts >= g.maxHearts || Math.hypot(g.world.hero.x - gt.campfire.x, g.world.hero.z - gt.campfire.z) <= B.hearts.campfireR || (k.rations--, g.hearts++, g.campKitchenDirty = !0, g.events.push({ type: "kitchenRation", left: k.rations }));
}
function campKitchenSound(kind, volume = 1) {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running" || document.hidden) return;
  let key = "camp-cook-" + kind;
  if (!pt.buf.has(key)) {
    let metal = kind === "serve" || kind === "ready", liquid = kind === "simmer", start = kind === "start", duration = metal ? 0.62 : liquid ? 0.66 : start ? 0.51 : 0.44, buffer = pt.ctx.createBuffer(1, Math.ceil(22050 * duration), 22050), samples = buffer.getChannelData(0), seed = 9171, soft = 0, previous = 0;
    for (let i = 0; i < samples.length; i++) {
      let t = i / 22050;
      seed = seed * 16807 % 2147483647;
      let noise = seed / 1073741824 - 1;
      soft = 0.84 * soft + 0.16 * noise;
      let high = noise - previous;
      if (previous = noise, metal) {
        let first = kind === "ready" ? 640 : 480, echo = Math.max(0, t - 0.104);
        samples[i] = 0.14 * Math.exp(-t * 15) * Math.sin(2 * Math.PI * first * t) + 0.15 * Math.exp(-t * 23) * Math.sin(2 * Math.PI * first * 2.51 * t) + (t > 0.104 ? 0.12 * Math.exp(-echo * 15) * Math.sin(2 * Math.PI * (first * 1.49) * echo) : 0);
      } else if (liquid) {
        let beat = t % 0.19;
        samples[i] = Math.sin(Math.PI * t / duration) ** 2 * (0.18 * soft + 0.1 * Math.exp(-35 * beat) * Math.sin(2 * Math.PI * (330 + 1400 * beat) * beat));
      } else if (start)
        samples[i] = (0.3 * high + 0.12 * soft) * (1 - Math.exp(-t * 70)) * Math.exp(-t * 6.2) + 0.12 * Math.exp(-t * 23) * Math.sin(2 * Math.PI * 317 * t);
      else {
        let pulse = t % 0.212;
        samples[i] = (0.14 * soft + 0.09 * Math.sin(2 * Math.PI * 1120 * t)) * Math.exp(-pulse * 27) + 0.075 * high * Math.sin(t / duration * Math.PI) ** 2;
      }
    }
    pt.buf.set(key, buffer);
  }
  pt.play(key, { vol: volume });
}
function campKitchenRoomTone(site, phase, now) {
  let g = site.game;
  if (!(!g.campKitchen.job || !campKitchenNear(g) || document.hidden)) {
    if (phase === "ready") {
      site.lastPhase && site.lastPhase !== "ready" && site.lastPhase !== "idle" && campKitchenSound("ready", 0.52);
      return;
    }
    phase === "idle" || now < (site.nextKitchenSound || 0) || (site.nextKitchenSound = now + 2800, campKitchenSound(g.campKitchen.job.recipe === "stew" ? "simmer" : "start", 0.14));
  }
}
var CampCooksite = class {
  constructor(g, hud, parent, save, blocked, stop) {
    this.game = g, this.hud = hud, this.save = save, this.blocked = blocked, this.stop = stop, this.next = 0, this.lastPhase = "";
    let button = document.createElement("button");
    button.type = "button", button.className = "cj-worksite ck-local", button.hidden = !0, button.dataset.kitchenLocal = "", button.innerHTML = '<i class="ck-dish-art stew" aria-hidden="true"></i><b></b>', button.onclick = () => this.game.campKitchen.job ? this.showHearth() : this.open(), parent.appendChild(button), this.local = button, this.buildHearthView(parent);
  }
  buildHearthView(parent) {
    let view = document.createElement("section");
    view.className = "hearth36", view.hidden = !0, view.innerHTML = '<div class="hearth36-line"><i aria-hidden="true"></i><div class="hearth36-copy"><strong></strong><span data-hearth-status role="status"></span></div><button type="button" data-hearth-leave></button></div><div class="hearth36-meter" aria-hidden="true"><i></i><b></b></div><div class="hearth36-row"><span data-hearth-time aria-hidden="true"></span><button type="button" data-hearth-act></button><button type="button" data-hearth-pack></button><button hidden type="button" data-lunch45></button></div>', parent.appendChild(view), this.hearth = view;
    let q = (s) => view.querySelector(s);
    this.hearthParts = { art: q(".hearth36-line>i"), name: q("strong"), status: q("[data-hearth-status]"), time: q("[data-hearth-time]"), meter: q(".hearth36-meter"), needle: q(".hearth36-meter b"), act: q("[data-hearth-act]"), pack: q("[data-hearth-pack]"), leave: q("[data-hearth-leave]") };
    let { act, pack, leave } = this.hearthParts;
    this.lunchButton45 = q("[data-lunch45]"), this.lunchButton45.onclick = () => this.sendLunch45(), leave.onclick = () => this.hideHearth(!0), act.onclick = () => {
      if (this.hearth.hidden) return;
      if (this.blocked() || !campKitchenNear(this.game)) {
        this.hideHearth(!1);
        return;
      }
      let phase = campKitchenPhase(this.game);
      if (phase === "turn") this.tendMeal();
      else if (phase === "ready") this.finish("sell");
      else if (phase === "idle") {
        this.open();
        return;
      }
      this.paintHearth();
    }, pack.onclick = () => {
      if (!(this.hearth.hidden || this.blocked() || !campKitchenNear(this.game))) {
        if (this.game.campKitchen.job) this.finish("pack");
        else if (this.sale && this.game.table > 0) {
          this.hideHearth(!1), this.hud.campWalkToTill?.();
          return;
        }
        this.paintHearth();
      }
    }, document.addEventListener("keydown", (e) => {
      this.hearth.hidden || e.key !== "Escape" || (e.preventDefault(), e.stopImmediatePropagation(), this.hideHearth(!0));
    }, !0), document.addEventListener("visibilitychange", () => {
      document.hidden && this.hideHearth(!1);
    });
  }
  showHearth() {
    let g = this.game;
    !campKitchenNear(g) || !g.campKitchen.job || (this.hud.closeSheet(), this.hearth.setAttribute("aria-label", estateWords("Готовка у костра", "Campfire cooking")), this.hearthParts.leave.textContent = estateWords("Отойти", "Step away"), this.stop(), this.choice = g.campKitchen.job.recipe, g.huntFocus = null, g.hearthView36 = !0, this.hearth.hidden = !1, this.local.hidden = !0, this.hearth.parentElement.classList.add("hearth-view36"), this.paintHearth(), this.hearthParts.leave.focus({ preventScroll: !0 }));
  }
  hideHearth(restore) {
    this.hearth.hidden || (this.game.hearthView36 = !1, this.hearth.hidden = !0, this.hearth.parentElement.classList.remove("hearth-view36"), restore && !this.blocked() && campKitchenNear(this.game) && (this.local.hidden = !1, this.local.focus({ preventScroll: !0 })));
  }
  tendMeal() {
    let g = this.game, job = g.campKitchen.job;
    !job || !campKitchenNear(g) || campKitchenPhase(g) !== "turn" || (job.turned = !0, this.save(), campKitchenSound("stir", 0.64));
  }
  paintHearth() {
    if (this.hearth.hidden) return;
    let g = this.game, k = g.campKitchen, job = k.job, id2 = job?.recipe || this.choice, def = campKitchenRecipes[id2];
    if (!def) {
      this.hideHearth(!1);
      return;
    }
    let focusBefore = document.activeElement, hadFocus = this.hearth.contains(focusBefore), p = this.hearthParts, w = estateWords, now = Date.now(), phase = campKitchenPhase(g, now), fraction = campKitchenProgress(g, now), write = (el2, t) => {
      el2.textContent !== t && (el2.textContent = t);
    };
    this.hearth.dataset.phase = phase;
    let art = "ck-dish-art " + id2;
    p.art.className !== art && (p.art.className = art), write(p.name, w(...def.name)), p.act.hidden = !1, p.act.disabled = !1, p.pack.disabled = !1, p.pack.hidden = phase !== "ready", p.meter.hidden = !job, p.time.hidden = !job;
    let status, action;
    if (phase === "idle")
      status = this.notice || w("Блюдо подано", "Meal served"), action = w("Выбрать рецепт", "Choose a recipe"), p.pack.hidden = !(this.sale && g.table > 0), p.pack.hidden || write(p.pack, w("К кассе", "To the till"));
    else {
      p.needle.style.left = fraction * 100 + "%";
      let left = Math.ceil((1 - fraction) * def.time);
      if (write(p.time, phase === "ready" ? w("Готово", "Ready") : left + w(" с", " s")), phase === "ready") {
        let price = def.coins + (job.turned ? def.extra : 0);
        status = job.turned ? w("Румяная корочка. Можно подавать.", "Golden finish. Ready to serve.") : w("Можно подавать", "Ready to serve"), action = w("Подать · ", "Serve · ") + price + w(" мон.", " coins"), p.pack.disabled = k.rations + def.rations > 3, write(p.pack, p.pack.disabled ? w("Запас полон", "Pouch full") : w("Паёк ×", "Pack ×") + def.rations);
      } else phase === "turn" ? (status = w("Самое время!", "Now’s the time!"), action = w(...def.act) + " · +" + def.extra) : (status = job.turned ? w("Подрумянено · +", "Golden finish · +") + def.extra + w(" мон.", " coins") : phase === "finish" ? w("Ещё немного, и можно подавать", "Almost ready to serve") : w("Дождитесь золотой отметки", "Wait for the golden band"), action = w(...def.act), p.act.disabled = !0);
    }
    campLunchButton45(this.lunchButton45, g, phase === "ready", !0), write(p.status, status), write(p.act, action), hadFocus && (focusBefore.disabled || focusBefore.hidden) && !p.leave.disabled && p.leave.focus({ preventScroll: !0 });
  }
  tick(now) {
    let g = this.game;
    if (g.campKitchenDirty && (g.campKitchenDirty = !1, this.save()), now < this.next) return;
    if (this.next = now + 125, !g.campKitchen || !g.isBuilt("workbench")) {
      this.local.hidden = !0;
      return;
    }
    let phase = campKitchenPhase(g);
    if (!this.hearth.hidden)
      if (this.blocked() || !campKitchenNear(g)) this.hideHearth(!1);
      else {
        this.paintHearth(), campKitchenRoomTone(this, phase, now), this.lastPhase = phase;
        return;
      }
    if ((g.journeyWalk?.quarry === "kitchen" || g.rangerArrival === "kitchen") && campKitchenNear(g) && !this.blocked() && (this.stop(), g.huntFocus = null, this.open()), this.local.hidden = this.blocked() || !campKitchenNear(g) || !(g.bagCount("meat") || g.campKitchen.job || g.campKitchen.served || g.rifleHunt?.level), !this.local.hidden) {
      let text = phase === "ready" ? estateWords("Блюдо готово", "Meal ready") : phase === "turn" ? estateWords("Проверить жар", "Tend the fire") : estateWords("У костра", "Campfire");
      this.local.lastChild.textContent !== text && (this.local.lastChild.textContent = text);
    }
    this.panel?.isConnected ? this.draw() : this.panel = null, campKitchenRoomTone(this, phase, now), this.lastPhase = phase;
  }
  open() {
    let g = this.game;
    if (!g.campKitchen || !g.isBuilt("workbench")) return;
    this.hideHearth(!1);
    let w = estateWords, k = g.campKitchen;
    this.choice = k.job?.recipe || (Object.hasOwn(campKitchenRecipes, this.choice) ? this.choice : "skillet"), this.notice = "";
    let panel = this.hud.mountSheet(
      "camp-kitchen",
      '<i class="ck-dish-art stew" aria-hidden="true"></i>',
      w("У костра", "Campfire kitchen"),
      '<div class="ck-head"><i aria-hidden="true"></i><div><small></small><h3></h3><p></p></div></div><div class="ck-picks" role="group" aria-label="' + w("Выбор блюда", "Choose a dish") + '"></div><div class="ck-main"><p class="ck-stock"></p><div class="ck-meter" hidden><span></span></div><p class="ck-hint"></p></div><div class="ck-actions"><button type="button" data-kitchen-act></button><button hidden type="button" data-kitchen-pack></button></div><button type="button" hidden data-kitchen-lunch45></button><button type="button" hidden data-kitchen-watch></button><p class="ck-receipt" role="status"></p><button type="button" hidden data-kitchen-till></button>',
      "ck-sheet"
    );
    this.panel = panel, campTownTabs46(panel, this.hud, g, "fire"), this.q = (s) => panel.querySelector(s);
    for (let [id2, def] of Object.entries(campKitchenRecipes)) {
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.kitchenRecipe = id2, btn.textContent = w(...def.name), btn.onclick = () => {
        k.job || (this.choice = id2, this.notice = "", this.draw());
      }, this.q(".ck-picks").appendChild(btn);
    }
    this.q("[data-kitchen-act]").onclick = () => {
      if (this.servedAt && performance.now() - this.servedAt < 450) return;
      let job = k.job;
      if (!campKitchenNear(g)) {
        this.route();
        return;
      }
      if (job) {
        if (campKitchenPhase(g) === "turn" && !job.turned)
          this.tendMeal();
        else if (campKitchenPhase(g) === "ready") {
          this.finish("sell");
          return;
        }
      } else {
        if (!campKitchenStart(g, this.choice)) return;
        this.notice = "", this.sale = !1, this.save(), campKitchenSound("start", 0.58), this.showHearth();
        return;
      }
      this.draw();
    }, this.q("[data-kitchen-lunch45]").onclick = () => this.sendLunch45(), this.q("[data-kitchen-watch]").onclick = () => this.showHearth(), this.q("[data-kitchen-pack]").onclick = () => this.finish("pack"), this.q("[data-kitchen-till]").onclick = () => this.hud.campWalkToTill?.(), this.sale = !1, this.draw();
  }
  route() {
    this.hud.walkHunt?.(campKitchenSpot, "kitchen") ? (this.game.campKitchen.job || (this.game.journeyWalk.kitchenRecipe = this.choice), this.hud.closeSheet()) : (this.notice = estateWords("К костру пока нет прохода.", "The path to the fire is blocked."), this.draw());
  }
  sendLunch45() {
    let g = this.game, k = g.campKitchen;
    if (!(!k.handMeals45 && (this.finish("yard"), this.paintHearth(), !k.handMeals45))) {
      if (campYardNear38(g) && campYardGet38(g).stock.meals >= campYardCapacity38(g)) {
        this.notice = estateWords("Кладовая полна. Обеды останутся в корзине.", "Pantry full. Your basket will keep the meals."), this.draw();
        return;
      }
      this.hud.walkHunt?.(campYardSpot38, "yardStore38") ? (this.hideHearth(!1), this.hud.closeSheet()) : (this.notice = estateWords("Корзина у вас. Подойдите к кладовой лесного двора.", "Basket packed. Walk to the forest yard pantry."), this.draw(), this.paintHearth());
    }
  }
  finish(mode) {
    let g = this.game, job = g.campKitchen.job, paid = campKitchenServe(g, mode);
    if (!paid || !job) return;
    this.servedAt = performance.now(), this.save(), campKitchenSound("serve", 0.55), mode === "sell" && pt.play("coin", { vol: 0.42 }), this.sale = mode === "sell";
    let w = estateWords, k = g.campKitchen;
    this.notice = mode === "yard" ? campLunchCaption45(g) : this.sale ? w("В кассе +", "Till +") + paid + w(" мон.", " coins.") : w("Паёк собран. В дорогу ", "Rations packed. Pouch ") + k.rations + "/3.";
    let next = Object.values(campKitchenRecipes).find((def) => def.unlock === k.served);
    next && (this.notice += " " + w("Новый рецепт — ", "New recipe — ") + w(...next.name) + "."), this.draw();
  }
  draw() {
    let g = this.game, k = g.campKitchen, job = k.job, id2 = job?.recipe || this.choice, def = campKitchenRecipes[id2];
    if (!def || !this.panel?.isConnected) return;
    let focusBefore = document.activeElement, hadFocus = this.panel.contains(focusBefore), w = estateWords, q = this.q, now = Date.now(), phase = campKitchenPhase(g, now), p = campKitchenProgress(g, now), local = campKitchenNear(g), write = (sel, text) => {
      let node = q(sel);
      node.textContent !== text && (node.textContent = text);
    };
    campLunchButton45(q("[data-kitchen-lunch45]"), g, local && phase === "ready", !0);
    let watch = q("[data-kitchen-watch]");
    watch.hidden = !local || !job, watch.hidden || write("[data-kitchen-watch]", w("Смотреть у огня", "Watch by the fire"));
    let art = q(".ck-head>i");
    art.classList.contains(id2) || (art.className = "ck-dish-art " + id2), write(".ck-head small", w("ПОЛЕВАЯ КУХНЯ", "FIELD KITCHEN") + " · " + (Object.keys(campKitchenRecipes).indexOf(id2) + 1) + "/3"), write(".ck-head h3", w(...def.name)), write(".ck-head p", w("Выручка ", "Serves for ") + def.coins + "–" + (def.coins + def.extra) + w(" мон.", " coins") + " · " + w("паёк ×", "ration ×") + def.rations);
    let picks = q(".ck-picks");
    picks.hidden = !!job;
    for (let b of picks.children)
      b.setAttribute("aria-pressed", String(id2 === b.dataset.kitchenRecipe)), b.classList.toggle("ck-locked", campKitchenRecipes[b.dataset.kitchenRecipe].unlock > k.served);
    let action = q("[data-kitchen-act]"), pack = q("[data-kitchen-pack]"), meter = q(".ck-meter"), left = Math.max(0, Math.ceil((1 - p) * def.time)), locked = k.served < def.unlock;
    if (action.disabled = !1, pack.hidden = phase !== "ready" || !local, meter.hidden = !job, meter.dataset.phase = phase, job) {
      meter.firstChild.style.transform = "scaleX(" + p + ")";
      let label = phase === "ready" ? w("Можно подавать", "Ready to serve") : phase === "turn" ? w(...def.act) : job.turned ? w("Доводится на углях", "Finishing on the embers") : w("На огне", "Over the fire");
      write(".ck-stock", label + (phase === "ready" ? "" : " · " + left + w(" с", " s")));
    } else {
      let freight = campTravoisCount(g, "meat"), pantry = campYardGet38(g).stock, ingredients = w("Мясо ", "Meat ") + (g.bagCount("meat") + freight + pantry.meat) + "/" + def.meat;
      freight && (ingredients += " · " + w("на волокуше ", "on sled ") + freight), pantry.meat && (ingredients += " · " + w("во дворе ", "in pantry ") + pantry.meat), def.berry && (ingredients += " · " + w("Ягоды ", "Berries ") + (g.bagCount("berry") + pantry.berry) + "/" + def.berry), write(".ck-stock", ingredients + " · " + def.time + w(" с", " s"));
    }
    let hint, button;
    if (!local)
      button = w("Дойти к костру", "Walk to the campfire"), hint = phase === "ready" ? w("Готовое блюдо ждёт у костра.", "Your meal is waiting by the fire.") : w("Готовьте из припасов в рюкзаке у костра в центре лагеря.", "Cook from your pack at the fire in the centre of camp.");
    else if (!job)
      button = w("Готовить", "Cook"), action.disabled = !campKitchenCanStart(g, id2), locked ? hint = w("Для открытия подайте блюда · ", "Meals to unlock · ") + k.served + "/" + def.unlock : g.bagCount("meat") + campTravoisCount(g, "meat") + campYardGet38(g).stock.meat < def.meat ? hint = w("Принесите мясо в рюкзаке. Его дают заяц и лисица.", "Bring meat in your pack. A hare or fox will supply it.") : g.bagCount("berry") + campYardGet38(g).stock.berry < def.berry ? hint = w("Откройте Варочную и соберите ягоды с кустов в Дубраве.", "Pick berries from oak-grove bushes once the jam kitchen opens.") : hint = w("Можно подать за монеты или взять паёк в поход.", "Serve for coins or pack a ration for the trail.");
    else if (phase === "ready") {
      let price = def.coins + (job.turned ? def.extra : 0);
      button = w("Подать · ", "Serve · ") + price + w(" мон.", " coins"), pack.disabled = k.rations + def.rations > 3, write("[data-kitchen-pack]", w("Взять паёк ×", "Pack ration ×") + def.rations), hint = w("Продажа пополнит кассу. Паёк вернёт 1 сердце после ранения. Запас ", "Sales go to the till. Each ration restores 1 heart after a hit. Pouch ") + k.rations + "/3.";
    } else phase === "turn" ? (button = w(...def.act) + " · +" + def.extra + w(" мон.", " coins"), hint = w("Самое время — блюдо получится румяным.", "Good heat for a golden finish.")) : (button = job.turned ? w("Подрумянено · +", "Golden finish · +") + def.extra + w(" мон.", " coins") : w("Готовится", "Cooking"), action.disabled = !0, hint = job.turned ? w("Можно отойти. Готовое блюдо дождётся вас.", "You can head out. Your meal will keep by the fire.") : phase === "finish" ? w("Блюдо скоро будет готово.", "Almost ready to serve.") : w("Следите за жаром или оставьте блюдо готовиться.", "Tend the heat for a bonus or let the meal cook."));
    !job && this.servedAt && performance.now() - this.servedAt < 450 && (action.disabled = !0), write("[data-kitchen-act]", button), write(".ck-hint", hint), write(".ck-receipt", this.notice || campLunchCaption45(g) || w("Подано ", "Served ") + k.served + " · " + w("Походный запас ", "Ration pouch ") + k.rations + "/3");
    let till = q("[data-kitchen-till]");
    till.hidden = !(this.sale && g.table > 0), till.hidden || write("[data-kitchen-till]", w("Забрать выручку у кассы", "Collect takings at the till")), hadFocus && (!this.panel.contains(document.activeElement) || focusBefore.disabled || !focusBefore.getClientRects().length) && [action, pack, till, q('.ck-picks [aria-pressed="true"]'), q('[data-k="close"]')].find((control) => control && !control.disabled && control.getClientRects().length)?.focus({ preventScroll: !0 });
  }
}, campRangerBook = [
  { title: ["Лисья поляна", "The fox clearing"], reward: 25, art: "fox", goal: ["Понаблюдайте за лисицей или зайцем вблизи. Добытый зверь тоже засчитывается.", "Watch a fox or hare up close. A successful hunt also counts."] },
  { title: ["Ужин для смены", "Supper for the crew"], reward: 45, art: "stew", goal: ["Подайте блюдо, за которым успели присмотреть. Можно помочь иначе и принести к костру три полена.", "Serve a meal you tended at the fire. You can also help by bringing three logs to the kitchen."] },
  { title: ["Снарядить дозор", "Outfit the patrol"], reward: 75, art: "hide", goal: ["Принесите егерю две шкуры для сумок или три доски для настила. Припасы можно сдавать частями.", "Bring the ranger two hides for satchels or three planks for a walkway. Small deliveries count."] }
];
function campRangerRestore(raw) {
  let step = Number.isSafeInteger(raw?.claimed) ? Math.max(0, Math.min(3, raw.claimed)) : 0, active = step < 3 && raw?.active === !0, method = step === 2 && raw?.method === "plank" ? "plank" : "hide", limit = step === 2 ? method === "hide" ? 2 : 3 : 1, progress = active && Number.isSafeInteger(raw?.progress) ? Math.max(0, Math.min(limit, raw.progress)) : 0;
  return { claimed: step, active, progress, method };
}
function campRangerLimit(s) {
  return s.claimed === 2 ? s.method === "hide" ? 2 : 3 : 1;
}
function campRangerStatus(g) {
  let s = g.rangerTasks;
  return !s || !g.isBuilt("workbench") ? "closed" : s.claimed >= 3 ? "complete" : s.active ? s.progress >= campRangerLimit(s) ? "ready" : "active" : "offer";
}
function campRangerRecord(g, step) {
  let s = g.rangerTasks;
  return !s?.active || s.claimed !== step || s.progress ? !1 : (s.progress = 1, g.rangerTaskDirty = !0, !0);
}
function campRangerAccept(g) {
  let s = g.rangerTasks;
  return campRangerStatus(g) !== "offer" ? !1 : (s.active = !0, s.progress = 0, s.method = s.claimed === 2 && g.peaceful ? "plank" : "hide", !0);
}
function campRangerClaim(g) {
  if (campRangerStatus(g) !== "ready" || !campRangerNearBoard(g)) return 0;
  let s = g.rangerTasks, coins = campRangerBook[s.claimed].reward;
  return s.claimed++, s.active = !1, s.progress = 0, s.method = "hide", g.coins += coins, g.stats.earned += coins, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), coins;
}
function campRangerGoods(id2, material) {
  return material === "log" ? typeof id2 == "string" && id2.startsWith("log_") : material === "plank" ? typeof id2 == "string" && id2.startsWith("plank_") : material === "hide" && id2 === "hide";
}
function campRangerCarried(g, material) {
  return g.bag.reduce((n, id2) => n + Number(campRangerGoods(id2, material)), 0);
}
function campRangerDeliver(g, material) {
  let s = g.rangerTasks;
  if (campRangerStatus(g) !== "active") return 0;
  let logs = material === "log" && s.claimed === 1 && campKitchenNear(g);
  if (!logs && (s.claimed !== 2 || material !== s.method || !campRangerNearBoard(g))) return 0;
  let reserve = material === "hide" ? campHideProtected(g) : 0, available = Math.max(0, campRangerCarried(g, material) - reserve), count = logs ? available >= 3 ? 3 : 0 : Math.min(available, campRangerLimit(s) - s.progress);
  if (!count) return 0;
  let left = count;
  for (let i = g.bag.length - 1; i >= 0 && left; i--) campRangerGoods(g.bag[i], material) && (g.bag.splice(i, 1), left--);
  return logs ? s.progress = 1 : s.progress += count, count;
}
function campRangerReserve(g, item) {
  let material = g.journeyWalk?.rangerGoods, s = g.rangerTasks;
  if (!material || !s?.active || !campRangerGoods(item, material)) return !1;
  let needed = s.claimed === 1 && material === "log" ? 3 : s.claimed === 2 && material === s.method ? campRangerLimit(s) - s.progress : 0;
  return needed > 0 && campRangerCarried(g, material) <= needed + (material === "hide" ? campHideProtected(g) : 0);
}
function campRangerNeedsHide(g) {
  let s = g.rangerTasks;
  return !!s?.active && s.claimed === 2 && s.method === "hide" && s.progress < 2 && Math.max(0, g.bagCount("hide") - campHideProtected(g)) < 2 - s.progress;
}
function campRangerHoldSlot(g, item) {
  if (item.item === "hide" || g.cap - g.bag.length - g.pending.length !== 1 || !campRangerNeedsHide(g)) return !1;
  let h = g.world.hero, following = g.huntFocus === "loot" || Object.hasOwn(campGameQuarry, g.huntFocus), r = B.drops.pickR + (following ? 0.65 : 0);
  return g.drops.some((d) => d.from === "hunt" && d.item === "hide" && d.life > 0 && Math.hypot(d.x - h.x, d.z - h.z) <= r);
}
function campRangerButton(g) {
  let s = g.rangerTasks, w = estateWords, phase = campRangerStatus(g);
  return phase === "ready" ? w("К егерю · награда ", "Ranger · reward ") + campRangerBook[s.claimed].reward : phase === "active" ? w("Поручение · ", "Commission · ") + w(...campRangerBook[s.claimed].title) : w("Поручения егеря", "Ranger commissions");
}
var campRangerBoardSpot = { x: -3.15, z: 2.9 };
function campRangerNearBoard(g) {
  let h = g.world.hero;
  return Math.hypot(h.x - campRangerBoardSpot.x, h.z - campRangerBoardSpot.z) <= 1.4;
}
