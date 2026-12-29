function campRangerQuarry(g, visible) {
  let hero = g.world.hero, best = null, range = visible ? 5.2 : 1 / 0;
  for (let kind of ["fox", "hare"]) for (let animal of campWildTargets(g, kind)) {
    let distance = Math.hypot(animal.x - hero.x, animal.z - hero.z);
    distance < range && (!visible || campRifleClear(g, hero, animal)) && (best = { kind, animal }, range = distance);
  }
  return best;
}
var CampRangerDesk = class {
  constructor(g, hud, save, blocked, stop, journal) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.stop = stop, this.journal = journal, this.next = 0, this.sighting = null, this.notice = "";
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 140;
    let g = this.g, s = g.rangerTasks;
    if (!s || !g.isBuilt("workbench")) return;
    let blocked = this.blocked();
    if (!blocked && s.claimed === 0 && s.active && !s.progress) {
      let quarry = campRangerQuarry(g, !0)?.animal;
      !quarry || this.sighting !== quarry ? (this.sighting = quarry, this.since = g.time) : g.time - this.since >= 0.85 && campRangerRecord(g, 0);
    } else this.sighting = null;
    g.rangerTaskDirty && (g.rangerTaskDirty = !1, this.save());
    let route = g.journeyWalk?.quarry || g.rangerArrival;
    !blocked && (route === "rangerBoard" && campRangerNearBoard(g) || route === "rangerFuel" && campKitchenNear(g)) && (this.stop(), g.huntFocus = null, this.open()), this.panel?.isConnected && this.draw();
  }
  route(point, kind, goods) {
    return point && this.hud.walkHunt?.(point, kind) ? (goods && (this.g.journeyWalk.rangerGoods = goods), this.hud.closeSheet(), !0) : (this.notice = estateWords("Проход пока закрыт. Подойдите ближе и попробуйте снова.", "The path is blocked. Move closer and try again."), this.draw(), !1);
  }
  wood() {
    let g = this.g, h = g.world.hero, tree = g.nearestTree(h.x, h.z, 50);
    if (tree && this.journal.navigateToTask({ trees: [tree] })) {
      this.hud.closeSheet();
      return;
    }
    this.notice = estateWords("Поблизости нет взрослого дерева.", "There is no mature tree nearby."), this.draw();
  }
  hideSource() {
    let g = this.g, w = estateWords;
    if (g.bagFull()) {
      let pad = campHuntUnload(g);
      return pad ? { label: w("Разгрузить рюкзак", "Unload the pack"), spot: pad, route: "unload" } : g.bagCount("meat") ? { label: w("Освободить место у костра", "Use meat at the fire"), open: () => this.hud.openCampKitchen?.() } : { label: w("Открыть рюкзак", "Open hunter’s pack"), open: () => this.hud.openHuntPack?.() };
    }
    let h = g.world.hero, drop = null, dist = 1 / 0;
    for (let d of g.drops) {
      if (d.from !== "hunt" || d.item !== "hide") continue;
      let r = Math.hypot(h.x - d.x, h.z - d.z);
      r < dist && (drop = d, dist = r);
    }
    return drop ? { label: w("Подобрать шкуру", "Collect a hide"), spot: drop, route: "loot" } : { label: w("Охотничий стол", "Hunting lodge"), open: () => this.hud.openHuntingDesk?.() };
  }
  supply() {
    let g = this.g;
    if (g.rangerTasks.method === "hide") {
      let source = this.hideSource();
      source.spot ? this.route(source.spot, source.route) : source.open();
      return;
    }
    let pad = g.pads.get("saw_out");
    if (pad?.built && (pad.stock.some((id2) => campRangerGoods(id2, "plank")) || g.bag.some((id2) => campRangerGoods(id2, "log")))) {
      let source = pad.stock.some((id2) => campRangerGoods(id2, "plank")) ? pad : g.pads.get("saw_in");
      this.route(source?.spot, "rangerSaw");
      return;
    }
    this.wood();
  }
  act(id2) {
    if (this.coolUntil > performance.now()) return;
    let g = this.g, s = g.rangerTasks, phase = campRangerStatus(g), w = estateWords, deposit = (material) => {
      campRangerDeliver(g, material) && (this.save(), pt.play("coin", { vol: 0.28 }));
    };
    if (this.notice = "", id2 === "accept" && campRangerAccept(g))
      this.save();
    else if (id2 === "claim" && phase === "ready") {
      if (!campRangerNearBoard(g)) {
        this.route(campRangerBoardSpot, "rangerBoard");
        return;
      }
      let coins = campRangerClaim(g);
      coins && (this.save(), pt.play("coin", { vol: 0.55 }), this.notice = w("Получено ", "Received ") + coins + w(" монет.", " coins."));
    } else if (id2 === "track" && phase === "active" && s.claimed === 0) {
      let quarry = campRangerQuarry(g, !1), den = campQuarryGround.fox;
      this.route(quarry?.animal || { x: den[0], z: den[1] }, quarry?.kind || "fox");
      return;
    } else if (id2 === "cook" && phase === "active" && s.claimed === 1) {
      this.hud.openCampKitchen?.();
      return;
    } else if (id2 === "fuel" && phase === "active" && s.claimed === 1) {
      if (campRangerCarried(g, "log") < 3) {
        this.wood();
        return;
      }
      if (!campKitchenNear(g)) {
        this.route(campKitchenSpot, "rangerFuel", "log");
        return;
      }
      deposit("log");
    } else if ((id2 === "hide" || id2 === "plank") && phase === "active" && s.claimed === 2 && !s.progress)
      s.method = id2, this.save();
    else if (id2 === "supply" && phase === "active" && s.claimed === 2) {
      this.supply();
      return;
    } else if (id2 === "pack") {
      this.hud.openHuntPack?.("hide");
      return;
    } else if (id2 === "give" && phase === "active" && s.claimed === 2) {
      if (!campRangerNearBoard(g)) {
        this.route(campRangerBoardSpot, "rangerBoard", s.method);
        return;
      }
      deposit(s.method);
    }
    this.coolUntil = performance.now() + 280, this.draw();
  }
  open() {
    let g = this.g;
    if (campRangerStatus(g) === "closed") return;
    let w = estateWords, panel = this.hud.mountSheet(
      "ranger-commissions",
      it.journal || it.star,
      w("Поручения егеря", "Ranger commissions"),
      '<ol class="r36-trail"></ol><div class="r36-card"><div class="r36-art" aria-hidden="true"></div><div><small></small><h3></h3><b class="r36-reward"></b></div></div><p class="r36-goal"></p><div class="r36-method"></div><p class="r36-state"></p><div class="r36-actions"></div><p class="r36-notice" role="status"></p>',
      "ranger36-sheet"
    );
    this.panel = panel, wild46Tabs(panel, this.hud, "ranger"), this.notice = "", this.q = (sel) => panel.querySelector(sel), this.buttons = {};
    let trail = this.q(".r36-trail");
    trail.setAttribute("aria-label", w("Ход поручений", "Commission progress"));
    for (let i = 0; i < 3; i++) {
      let li2 = document.createElement("li");
      li2.title = w(...campRangerBook[i].title), trail.append(li2);
    }
    for (let id2 of ["hide", "plank", "accept", "claim", "track", "cook", "fuel", "give", "supply", "pack"]) {
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.ranger = id2, btn.hidden = !0, btn.onclick = () => this.act(id2), this.buttons[id2] = btn, this.q(id2 === "hide" || id2 === "plank" ? ".r36-method" : ".r36-actions").append(btn);
    }
    this.draw();
  }
  draw() {
    let g = this.g, s = g.rangerTasks, q = this.q, w = estateWords, phase = campRangerStatus(g);
    if (!this.panel?.isConnected || !s || phase === "closed") return;
    let previous = document.activeElement, hadFocus = this.panel.contains(previous), completed = phase === "complete", step = Math.min(2, s.claimed), work = campRangerBook[step], write = (node, value) => {
      node.textContent !== value && (node.textContent = value);
    }, art = q(".r36-art"), image = completed ? "done" : work.art;
    art.dataset.image !== image && (art.dataset.image = image, art.innerHTML = image === "fox" ? '<i class="quarry-plate fox"></i>' : image === "stew" ? '<i class="ck-dish-art stew"></i>' : image === "hide" ? ia("hide") : it.star);
    for (let i = 0; i < 3; i++) {
      let li2 = q(".r36-trail").children[i], done = i < s.claimed, isCurrent = !completed && i === step;
      li2.classList.toggle("r36-done", done), li2.classList.toggle("r36-current", isCurrent), isCurrent ? li2.setAttribute("aria-current", "step") : li2.removeAttribute("aria-current"), write(li2, (done ? "✓ " : "") + [w("Поляна", "Clearing"), w("Ужин", "Supper"), w("Дозор", "Patrol")][i]);
    }
    write(q(".r36-card small"), completed ? w("Поручения выполнены", "Commissions completed") : w("Поручение ", "Commission ") + (step + 1) + " / 3"), write(q(".r36-card h3"), completed ? w("Друг лесного дозора", "Friend of the forest patrol") : w(...work.title)), write(q(".r36-reward"), completed ? w("Три печати егеря", "Three ranger seals") : w("Награда · ", "Reward · ") + work.reward + w(" монет", " coins")), write(q(".r36-goal"), completed ? w("На стойке егеря появились все три печати. Дозор готов к выходу.", "All three seals are on the ranger board. The patrol is ready to set out.") : w(...work.goal));
    let show = /* @__PURE__ */ new Set(), button = (id2, label, disabled = !1) => {
      show.add(id2);
      let b = this.buttons[id2];
      write(b, label), b.disabled = disabled;
    }, status = "";
    if (phase === "offer" && button("accept", w("Взять поручение", "Accept commission")), phase === "ready" && (status = w("Можно забрать награду у стойки возле верстака.", "Your reward is at the ranger board beside the workbench."), button("claim", campRangerNearBoard(g) ? w("Забрать ", "Collect ") + work.reward + w(" монет", " coins") : w("К стойке егеря", "Go to the ranger board"))), phase === "active" && step === 0 && (status = w("Подойдите к зверю и задержитесь на секунду.", "Get close to the animal and watch for a moment."), button("track", w("По следам зверя", "Follow the tracks"))), phase === "active" && step === 1) {
      let n = Math.min(campRangerCarried(g, "log"), 3);
      status = w("Дрова в рюкзаке · ", "Logs in your pack · ") + n + "/3", button("cook", w("Кухня у костра", "Campfire kitchen")), button("fuel", n < 3 ? w("За дровами", "Gather firewood") : campKitchenNear(g) ? w("Оставить три полена", "Deliver three logs") : w("Отнести дрова к костру", "Carry logs to the fire"));
    }
    if (phase === "active" && step === 2) {
      let hide = s.method === "hide", carried = campRangerCarried(g, s.method), reserve = hide ? Math.min(carried, campHideProtected(g)) : 0, at = campRangerNearBoard(g), usable = carried - reserve;
      button("hide", w("Шкуры", "Hides"), s.progress > 0 && !hide), button("plank", w("Доски", "Planks"), s.progress > 0 && hide), this.buttons.hide.setAttribute("aria-pressed", String(hide)), this.buttons.plank.setAttribute("aria-pressed", String(!hide)), status = w("Сдано ", "Delivered ") + s.progress + "/" + campRangerLimit(s) + w(" · В рюкзаке ", " · In pack ") + carried, g.bagFull() && !usable && (status += w(" · Рюкзак полон", " · Pack full")), reserve && (status += w(" · Для ружья ", " · For the rifle ") + reserve, button("pack", w("Настроить запас шкур", "Manage reserved hides"))), button("give", at ? w("Сдать припасы", "Deliver supplies") : w("К стойке егеря", "Go to the ranger board"), at && !usable);
      let pad = g.pads.get("saw_out"), hasBoards = pad?.built && pad.stock.some((id2) => campRangerGoods(id2, "plank"));
      button("supply", hide ? this.hideSource().label : hasBoards ? w("За досками", "Collect planks") : campRangerCarried(g, "log") > 0 && pad?.built ? w("К лесопилке", "Visit the sawmill") : w("За древесиной", "Gather timber"));
    }
    for (let [id2, btn] of Object.entries(this.buttons)) {
      let hidden = !show.has(id2);
      btn.hidden !== hidden && (btn.hidden = hidden);
    }
    let state = q(".r36-state");
    state.hidden = !status, write(state, status);
    let receipt = q(".r36-notice");
    write(receipt, this.notice), receipt.hidden = !this.notice, q(".r36-method").hidden = !show.has("hide"), hadFocus && (previous.disabled || !previous.getClientRects().length) && (Object.values(this.buttons).find((b) => !b.hidden && !b.disabled) || q("[data-k=close]"))?.focus({ preventScroll: !0 });
  }
}, CampRangerBoard36 = class {
  constructor(stage, game, hud, walk) {
    this.stage = stage, this.game = game, this.hud = hud, this.walk = walk, this.root = new rt(), this.root.name = "ranger-noticeboard", this.root.position.set(-3.22, 0, 1.87), this.root.rotation.y = 0.08, this.root.visible = !1, this.motion = window.matchMedia("(prefers-reduced-motion: reduce)"), this.key = "", this.nextCheck = 0, this.changed = -2e3, this.hits = [], stage.scene.add(this.root);
  }
  makeFrame() {
    let b = new CampTimberBatch(), timber = "#71482d", edge = "#b6804e", spruce = "#245454", brass = "#d9a84d";
    b.box(-0.61, 0.78, -0.08, 0.13, 1.56, 0.17, timber), b.box(0.61, 0.78, -0.08, 0.13, 1.56, 0.17, timber);
    for (let x of [-0.61, 0.61])
      b.box(x, 0.09, -0.08, 0.2, 0.17, 0.24, "#645340"), b.box(x, 0.57, -0.055, 0.137, 0.055, 0.19, edge);
    b.box(0, 0.84, -0.08, 1.38, 0.12, 0.15, timber), b.box(0, 1.68, -0.05, 1.56, 0.14, 0.21, edge);
    for (let [z, eave, color] of [[0.24, 1.74, "#39716d"], [-0.25, 1.74, spruce]]) {
      b.quad([-0.85, 1.86, 0], [0.85, 1.86, 0], [0.85, eave, z], [-0.85, eave, z], color), b.quad([-0.85, eave, z], [0.85, eave, z], [0.85, eave - 0.045, z], [-0.85, eave - 0.045, z], spruce);
      for (let x of [-0.85, 0.85]) b.face([x, 1.86, 0], [x, eave, z], [x, 1.71, 0], edge);
      for (let x of [-0.62, -0.26, 0.11, 0.47])
        b.quad([x, 1.865, 0], [x + 0.017, 1.865, 0], [x + 0.017, eave + 5e-3, z], [x, eave + 5e-3, z], "#507f72");
    }
    b.box(0, 1.859, 0, 1.73, 0.022, 0.045, "#82a295");
    for (let x of [-0.53, 0.53]) b.box(x, 1.6, 0.1, 0.07, 0.22, 0.07, brass);
    this.frame = b.mesh("ranger-noticeboard-frame"), this.root.add(this.frame), this.hinge = new rt(), this.hinge.position.set(0, 1.565, 0.075), this.restAngle = -0.19, this.hinge.rotation.x = this.restAngle, this.root.add(this.hinge);
  }
  makeNotices(claimed, phase) {
    let b = new CampTimberBatch(), ink = "#344f49", forest = "#286354", brass = "#dfab50";
    b.box(0, -0.405, 0, 1.48, 0.87, 0.11, "#593f2c");
    for (let i = 0; i < 3; i++) b.box(0, -0.141 - i * 0.264, 0.061, 1.41, 0.254, 0.029, ["#355953", "#33564e", "#3e5d51"][i]);
    b.box(0, -0.818, 0.059, 1.51, 0.055, 0.093, "#aa7c50");
    let drawing = (cx2, cy, angle) => {
      let ca2 = Math.cos(angle), sa = Math.sin(angle), point = (x, y, z) => [cx2 + x * ca2 - y * sa, cy + y * ca2 + x * sa, z], poly = (points, color, z) => {
        for (let i = 1; i < points.length - 1; i++) b.face(point(...points[0], z), point(...points[i], z), point(...points[i + 1], z), color);
      };
      return { poly, disk: (x, y, r, color, z, n = 7) => poly(Array.from({ length: n }, (_, i) => {
        let a = Math.PI * 0.5 + i * 2 * Math.PI / n;
        return [x + r * Math.cos(a), y + r * Math.sin(a)];
      }), color, z), strip: (x12, y12, x22, y22, w, color, z) => {
        let dx2 = x22 - x12, dy = y22 - y12, len = Math.hypot(dx2, dy), sx2 = -dy / len * w / 2, sy = dx2 / len * w / 2;
        poly([[x12 + sx2, y12 + sy], [x22 + sx2, y22 + sy], [x22 - sx2, y22 - sy], [x12 - sx2, y12 - sy]], color, z);
      } };
    };
    for (let i = 0; i < 3; i++) {
      let x = (i - 1) * 0.448, { poly, disk, strip } = drawing(x, -0.408 + [0, 0.017, -0.012][i], [-0.069, 0.058, -0.04][i]), paper = ["#f2dfb8", "#ead5aa", "#f0ddb0"][i];
      if (poly([[-0.195, 0.305], [0.192, 0.305], [0.192, -0.24], [0.138, -0.305], [-0.195, -0.305]], "#af9672", 0.083), poly([[-0.195, 0.305], [0.188, 0.305], [0.188, -0.223], [0.116, -0.279], [-0.195, -0.29]], paper, 0.088), poly([[0.188, -0.223], [0.116, -0.279], [0.123, -0.206]], "#fff0c8", 0.091), disk(0, 0.249, 0.025, "#7e633e", 0.103), disk(-4e-3, 0.255, 0.016, "#ddb478", 0.105), i === 0)
        poly([[-0.129, 0.145], [-0.016, 0.103], [-0.107, 0.044]], "#b75c32", 0.104), poly([[0.127, 0.145], [0.012, 0.103], [0.107, 0.042]], "#b75c32", 0.104), poly([[-0.129, 0.07], [-0.074, 0.125], [0.076, 0.124], [0.129, 0.07], [0, -0.086]], "#b86235", 0.106), poly([[-0.114, 0.043], [-0.044, 0.02], [0, -0.069]], "#fff1c9", 0.108), poly([[0.114, 0.043], [0.044, 0.02], [0, -0.069]], "#fff1c9", 0.108), poly([[-0.023, -0.054], [0.023, -0.054], [0, -0.084]], ink, 0.11);
      else if (i === 1) {
        for (let [ax2, ay, bx2, by] of [[-0.12, 0.014, -0.097, 0.105], [-0.097, 0.105, -0.04, 0.146], [-0.04, 0.146, 0.05, 0.146], [0.05, 0.146, 0.098, 0.1], [0.098, 0.1, 0.12, 0.014]]) strip(ax2, ay, bx2, by, 0.015, ink, 0.102);
        poly([[-0.122, 0.034], [0.122, 0.034], [0.104, -0.057], [0.057, -0.086], [-0.061, -0.086], [-0.103, -0.057]], forest, 0.104), strip(-0.128, 0.036, 0.128, 0.036, 0.022, ink, 0.106), strip(-0.082, -0.062, -0.019, -0.07, 0.014, "#d0b070", 0.108);
      } else {
        for (let [ax2, ay, bx2, by] of [[-0.124, 0.035, -0.068, 0.125], [-0.068, 0.125, 0.053, 0.154], [0.053, 0.154, 0.115, 0.049]]) strip(ax2, ay, bx2, by, 0.017, ink, 0.102);
        poly([[-0.122, 0.062], [0.116, 0.062], [0.116, -0.066], [0.092, -0.087], [-0.099, -0.087], [-0.122, -0.064]], "#986741", 0.105), poly([[-0.128, 0.074], [0.123, 0.074], [0.094, 4e-3], [7e-3, -0.036], [-0.102, 2e-3]], "#b68554", 0.107), poly([[-0.02, 0], [0.019, 0], [0.019, -0.046], [-0.02, -0.046]], ink, 0.108), disk(0, -6e-3, 0.013, brass, 0.109);
      }
      strip(-0.1, -0.132, 0.099, -0.132, 0.012, "#b49c75", 0.105), strip(-0.07, -0.165, 0.061, -0.165, 0.01, "#b49c75", 0.106), i < claimed ? (poly([[0.038, -0.17], [0.125, -0.165], [0.156, -0.291], [0.1, -0.258], [0.057, -0.29]], forest, 0.112), disk(0.083, -0.167, 0.071, "#8c633a", 0.114, 9), disk(0.082, -0.161, 0.059, brass, 0.115, 9), strip(0.053, -0.161, 0.074, -0.184, 0.013, ink, 0.118), strip(0.074, -0.184, 0.114, -0.134, 0.013, ink, 0.118)) : i === claimed && (phase === "active" || phase === "ready") && poly([[-0.151, 0.309], [-0.067, 0.309], [-0.067, 0.155], [-0.11, 0.191], [-0.151, 0.155]], phase === "ready" ? brass : "#558575", 0.114);
    }
    return b.mesh("ranger-pinned-notices");
  }
  refresh(now) {
    this.frame || this.makeFrame();
    let phase = campRangerStatus(this.game), claimed = this.game.rangerTasks?.claimed || 0, key = claimed + "-" + phase;
    if (this.key === key) return;
    let next = this.makeNotices(claimed, phase);
    this.paper && (this.hinge.remove(this.paper), this.paper.geometry.dispose(), this.paper.material.dispose(), this.changed = now), this.paper = next, this.hinge.add(next), this.key = key;
  }
  pick(ray) {
    if (!this.root.visible || !this.frame || !this.hud.openRangerTasks) return !1;
    this.root.updateWorldMatrix(!0, !0), this.hits.length = 0;
    let cast = { ray, near: 0, far: 44 };
    if (this.paper.raycast(cast, this.hits), this.frame.raycast(cast, this.hits), !this.hits.length) return !1;
    let nearest = this.hits.reduce((d, hit) => Math.min(d, hit.distance), 44);
    return this.walk.treeAtRay(nearest) ? !1 : (campRangerNearBoard(this.game) ? (this.walk.cancel(), this.hud.openRangerTasks()) : this.hud.walkHunt(campRangerBoardSpot, "rangerBoard"), !0);
  }
  tick(now) {
    let h = this.game.world.hero;
    if (now >= this.nextCheck && (this.nextCheck = now + 180, this.root.visible = this.game.isBuilt("workbench") && Math.abs(h.x - this.root.position.x) < 18 && Math.abs(h.z - this.root.position.z) < 20, this.root.visible && this.refresh(now)), !this.root.visible) return;
    let t = (now - this.changed) / 1e3;
    this.hinge.rotation.x = this.restAngle + (t < 0.95 && !this.motion.matches ? Math.sin(t * 18) * Math.exp(-4.6 * t) * 0.072 : 0);
  }
}, campBookKinds37 = ["hare", "fox", "boar", "bull", "deer", "wolf", "moose"], campBookAwards37 = [{ count: 3, coins: 45 }, { count: 5, coins: 85 }, { count: 7, coins: 140 }], campBookPlaces37 = {
  hare: ["Травяная опушка", "Grassy clearing"],
  fox: ["Лисья поляна", "Fox clearing"],
  boar: ["Дубрава", "Oak grove"],
  bull: ["Старая дубрава", "Old oak grove"],
  deer: ["Еловая опушка", "Spruce clearing"],
  wolf: ["Глубокий ельник", "Deep spruce forest"],
  moose: ["Дальняя поляна дубравы", "Far oak clearing"]
}, campBookNotes37 = {
  hare: ["Длинные уши и пара близких отпечатков выдают зайца в траве.", "Long ears and paired tracks give the hare away in the grass."],
  fox: ["При остановке низкая мордочка скрывается в траве. Рыжий хвост остаётся на виду.", "When the fox stops, its long nose disappears into the grass. The russet tail stays in sight."],
  boar: ["Короткие ноги, широкая голова и светлые клыки над самой травой.", "Short legs, a broad head and pale tusks just above the grass."],
  bull: ["Широкие плечи легко узнать по тяжёлой поступи и коротким загнутым рогам.", "Broad shoulders roll with each heavy step beneath a pair of curved horns."],
  deer: ["Тонкие ветвистые рога заметны даже между еловых стволов.", "Slender branching antlers stand out between the spruce trunks."],
  wolf: ["Острые уши остаются высоко над густым серым воротником.", "Pointed ears stand high above the thick grey ruff."],
  moose: ["Высокий загривок, длинная морда и широкие рога, похожие на ладони.", "High shoulders, a long muzzle and wide palm-shaped antlers."]
};
function campBookRestore37(raw, g) {
  let pages = {}, legacy = { hare: "hunted", boar: "boars", deer: "deer", wolf: "wolves" };
  for (let kind of campBookKinds37) {
    let mark = raw?.pages?.[kind];
    mark === "seen" || mark === "hunt" ? pages[kind] = mark : raw == null && ((g?.rifleHunt?.kills?.[kind] || 0) > 0 || (g?.stats?.[legacy[kind]] || 0) > 0) && (pages[kind] = "hunt");
  }
  let earned = campBookAwards37.filter((r) => r.count <= Object.keys(pages).length).length;
  return { pages, claimed: Number.isInteger(raw?.claimed) ? Math.max(0, Math.min(earned, raw.claimed)) : 0 };
}
function campBookCount37(g) {
  return Object.keys(g.fieldbook37?.pages || {}).length;
}
function campBookNearest37(g, kind, max, clear) {
  let h = g.world.hero, best = null, distance = max;
  for (let animal of campWildTargets(g, kind)) {
    let d = Math.hypot(animal.x - h.x, animal.z - h.z);
    d < distance && (!clear || campRifleClear(g, h, animal)) && (best = animal, distance = d);
  }
  return best;
}
var CampFieldbook37 = class {
  constructor(g, hud, stage, parent, save, blocked, stop) {
    this.game = g, this.hud = hud, this.stage = stage, this.parent = parent, this.save = save, this.blocked = blocked, this.stop = stop, this.position = new T(), this.next = 0, this.selected = "", this.subject = null, this.ready = !1;
    let bar = document.createElement("section");
    bar.hidden = !0, bar.className = "fb37-watch", bar.innerHTML = '<div class="fb37-live"><i aria-hidden="true"></i><div><b></b><small role="status"></small></div></div><button type="button" data-book-shot></button><button type="button" data-book-back></button>', parent.append(bar), this.bar = bar, this.watchName = bar.querySelector("b"), this.watchHint = bar.querySelector("small"), this.shot = bar.querySelector("[data-book-shot]"), this.back = bar.querySelector("[data-book-back]"), this.shot.onclick = () => this.take(), this.back.onclick = () => this.open(this.selected), this.pin = document.createElement("i"), this.pin.className = "fb37-frame", this.pin.hidden = !0, this.pin.setAttribute("aria-hidden", "true"), parent.append(this.pin), document.addEventListener("visibilitychange", () => {
      document.hidden && this.leave();
    }), document.addEventListener("keydown", (e) => {
      !this.game.bookLook37 || e.key !== "Escape" || (e.preventDefault(), e.stopImmediatePropagation(), this.open(this.selected));
    }, !0);
  }
  label(node, value) {
    node.textContent !== value && (node.textContent = value);
  }
  open(kind, note = "") {
    this.leave();
    let g = this.game, w = estateWords;
    if (!g.fieldbook37 || !g.isBuilt("workbench")) return;
    this.selected = Object.hasOwn(campGameQuarry, kind) ? kind : campBookKinds37.find((key) => Object.hasOwn(campGameQuarry, key) && !g.fieldbook37.pages[key] && g.isBuilt(campGameQuarry[key].gate)) || "hare";
    let panel = this.hud.mountSheet(
      "fieldbook",
      '<i class="fb37-book-icon" aria-hidden="true"></i>',
      w("Альбом следопыта", "Tracker’s fieldbook"),
      '<div class="fb37-index"><span></span><b></b></div><div class="fb37-grid" role="group"></div><section class="fb37-page"><div class="fb37-photo" aria-hidden="true"><i></i></div><div><small></small><h3></h3><em></em></div><p></p></section><div class="fb37-actions"><button type="button" data-book-go></button><button type="button" data-book-desk></button></div><div class="fb37-prize"><i aria-hidden="true">✦</i><span></span><button type="button" data-book-claim></button></div><p class="fb37-note" role="status"></p>',
      "fb37-sheet"
    );
    this.panel = panel, this.q = (sel) => panel.querySelector(sel), this.notice = note, wild46Tabs(panel, this.hud, "album"), wild46SetupAlbum(this, note);
    let grid = this.q(".fb37-grid");
    grid.setAttribute("aria-label", w("Страницы альбома", "Select a fieldbook page")), this.q(".fb37-index span").textContent = w("Заполнено страниц", "Pages recorded");
    for (let key of campBookKinds37) {
      if (!campGameQuarry[key]) continue;
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.bookKind = key, btn.innerHTML = '<i aria-hidden="true"></i><span></span><em aria-hidden="true"></em>', btn.querySelector("span").textContent = w(...campGameQuarry[key].name), btn.onclick = () => {
        this.selected = key, this.notice = "", this.detail46 = !0, this.draw(), this.q(".wild46-back").focus({ preventScroll: !0 }), this.q(".sheet").scrollTop = 0;
      }, grid.append(btn);
    }
    this.q("[data-book-go]").onclick = () => this.begin();
    let desk = this.q("[data-book-desk]");
    desk.textContent = w("К столу", "Lodge"), desk.onclick = () => this.hud.openHuntingDesk(), this.q("[data-book-claim]").onclick = () => this.claim(), this.draw();
  }
  draw() {
    if (!this.panel?.isConnected) return;
    let g = this.game, s = g.fieldbook37, key = this.selected, def = campGameQuarry[key], w = estateWords, q = this.q, count = campBookCount37(g), total = this.q(".fb37-grid").childElementCount, mark = s.pages[key], unlocked = g.isBuilt(def.gate);
    q(".fb37-index b").textContent = count + " / " + total;
    for (let btn of q(".fb37-grid").children) {
      let k = btn.dataset.bookKind, seen = !!s.pages[k];
      btn.setAttribute("aria-pressed", String(k === key)), btn.setAttribute("aria-label", w(...campGameQuarry[k].name) + " · " + (seen ? w("страница заполнена", "page recorded") : w("нет зарисовки", "no sketch yet")));
      let open = g.isBuilt(campGameQuarry[k].gate), state = s.pages[k];
      btn.dataset.open = String(open), btn.dataset.mark = state || "", btn.firstChild.className = "quarry-plate " + k, btn.lastChild.textContent = state === "hunt" ? w("Добыт", "Hunted") : state ? w("Замечен", "Seen") : open ? w("Следы", "Tracks") : w("Закрыто", "Locked");
    }
    wild46Album(this, g, s, count, total), q(".fb37-page").classList.toggle("recorded", !!mark), q(".fb37-photo i").className = (mark ? "quarry-plate " : "fb37-sil ") + key, q(".fb37-page small").textContent = w(...campBookPlaces37[key]), q(".fb37-page h3").textContent = w(...def.name), q(".fb37-page em").textContent = mark === "hunt" ? w("Из прежних вылазок", "From earlier outings") : mark ? w("Полевая зарисовка", "Field sketch") : w("Нужна зарисовка", "Sketch missing"), q(".fb37-page p").textContent = mark ? w(...campBookNotes37[key]) : w("Подойдите по следам. Когда зверь появится в рамке, нажмите «Зарисовать».", "Follow the tracks. When the animal is framed, tap “Sketch”.");
    let go2 = q("[data-book-go]");
    go2.disabled = !unlocked, go2.textContent = unlocked ? mark ? w("Наблюдать снова", "Observe again") : w("По следам", "Follow the tracks") : def.gate === "gate_oak" ? w("Откройте дубраву", "Open the oak grove") : w("Откройте ельник", "Open the spruce forest");
    let award = campBookAwards37[s.claimed], claim = q("[data-book-claim]");
    claim.hidden = !award || count < award.count, q(".fb37-prize span").textContent = award ? (count >= award.count ? w("Премия за ", "Reward for ") : w("Следующая премия · ", "Next reward · ")) + award.count + w(" стр.", " pages") + " · " + award.coins + w(" мон.", " coins") : w("Альбом собран. Все премии получены.", "Fieldbook complete. All rewards collected."), claim.textContent = w("Забрать", "Collect");
    let note = q(".fb37-note");
    note.hidden = !this.notice, note.textContent = this.notice;
  }
  claim() {
    let g = this.game, s = g.fieldbook37, award = campBookAwards37[s.claimed];
    !award || campBookCount37(g) < award.count || (s.claimed++, g.coins += award.coins, g.stats.earned += award.coins, g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), this.save(), pt.play("coin", { vol: 0.55 }), this.notice = estateWords("Получено ", "Received ") + award.coins + estateWords(" монет.", " coins."), this.draw(), this.q("[data-book-claim]").hidden && this.q("[data-book-go]:not(:disabled)")?.focus({ preventScroll: !0 }));
  }
  chooseRoute() {
    let g = this.game, kind = this.selected, den = campQuarryGround[kind], target = campBookNearest37(g, kind, 1 / 0, !1);
    return this.hud.walkHunt?.(target || { x: den[0], z: den[1] }, kind);
  }
  begin() {
    let g = this.game, kind = this.selected, w = estateWords;
    if (g.isBuilt(campGameQuarry[kind].gate)) {
      if (!this.chooseRoute()) {
        this.notice = w("Тропа закрыта. Подойдите к поляне с другой стороны.", "The trail is blocked. Try another approach."), this.draw();
        return;
      }
      g.bookLook37 = kind, g.bookSubject37 = null, this.subject = null, this.ready = !1, this.since = 0, this.hud.closeSheet(), this.bar.hidden = !1, this.parent.classList.add("fb37-watching"), this.bar.setAttribute("aria-label", w("Наблюдение за зверем", "Wildlife observation")), this.back.textContent = w("Альбом", "Fieldbook"), this.watchName.textContent = w(...campGameQuarry[kind].name), this.bar.querySelector(".fb37-live i").className = "quarry-plate " + kind, this.next = 0, this.tick(performance.now()), this.back.focus({ preventScroll: !0 });
    }
  }
  leave() {
    let g = this.game;
    g.bookLook37 && (g.journeyWalk?.quarry === g.bookLook37 && this.stop(), g.huntFocus === g.bookLook37 && (g.huntFocus = null), g.bookLook37 = null, g.bookSubject37 = null, this.subject = null, this.ready = !1, this.pin.hidden = !0, this.bar.hidden = !0, this.parent.classList.remove("fb37-watching"));
  }
  framed(a) {
    if (!a) return null;
    let kind = this.selected, heights = { hare: 0.36, fox: 0.49, boar: 0.59, deer: 0.86, wolf: 0.58, bull: 0.92, moose: 1.28 }, v = this.position.set(a.x, heights[kind], a.z).project(this.stage.camera);
    return v.z > -1 && v.z < 1 && Math.abs(v.x) < 0.9 && v.y > -0.56 && v.y < 0.72 ? v : null;
  }
  tick(now) {
    let g = this.game, kind = g.bookLook37;
    if (!kind) return;
    if (this.blocked() || g.hearthView36) {
      this.leave();
      return;
    }
    if (now < this.next) return;
    this.next = now + 90;
    let a = campBookNearest37(g, kind, 6.5, !0);
    g.bookSubject37 = a;
    let point = this.framed(a), w = estateWords;
    point ? (g.journeyWalk?.quarry === kind && this.stop(), this.pin.hidden = !1, this.pin.style.left = (point.x + 1) * 50 + "%", this.pin.style.top = (1 - point.y) * 50 + "%", this.subject !== a && (this.subject = a, this.since = now), this.ready = now - this.since >= 850) : (this.subject = null, this.since = 0, this.ready = !1, this.pin.hidden = !0), this.pin.classList.toggle("steady", this.ready);
    let walking = g.journeyWalk?.quarry === kind;
    this.shot.disabled = !!point && !this.ready || !point && walking, this.label(this.watchHint, point ? this.ready ? w("Зверь в поле зрения", "Animal in view") : w("Присмотритесь…", "Watch closely…") : walking ? w("Идём к поляне", "Walking to the clearing") : w("Ищите зверя на поляне", "Look around the clearing")), this.label(this.shot, point ? w("Зарисовать", "Sketch") : walking ? w("В пути", "On the trail") : w("Найти след", "Find tracks"));
  }
  take() {
    let g = this.game, kind = g.bookLook37;
    if (!kind || this.blocked()) return;
    let now = performance.now();
    if (this.next = 0, this.tick(now), !this.ready || !this.subject) {
      !this.subject && !g.journeyWalk?.quarry && this.chooseRoute();
      return;
    }
    g.fieldbook37.pages[kind] !== "seen" ? (g.fieldbook37.pages[kind] = "seen", this.save(), pt.play("quest_complete", { vol: 0.3 })) : pt.play("ui_click", { vol: 0.3 }), this.open(kind, estateWords("Зарисовка сохранена.", "Sketch recorded."));
  }
};
function campSketchPose37(stage, dt) {
  let g = stage.gameRef, actor = stage.hero.char, h = g?.world.hero, a = g?.bookSubject37, rig = stage.bookRig37;
  if (!actor || !a || !g.bookLook37 || g.rifleBlocked || h.speed > 0.55 || g.heroLocked()) {
    rig?.root.visible && (rig.root.visible = !1, stage.handAxe && !stage.rifleRig34?.tool.visible && (stage.handAxe.group.visible = rig.axeVisible));
    return;
  }
  if (!rig) {
    let cover = new CampTimberBatch(), ink = "#526447";
    for (let side of [-1, 1])
      cover.box(0.102 * side, 0, 0, 0.208, 0.024, 0.294, "#654836", side * 0.08), cover.box(0.102 * side, 0.014, 0, 0.199, 0.018, 0.285, "#c2ad7e", side * 0.08), cover.box(0.101 * side, 0.029, -3e-3, 0.197, 0.014, 0.274, "#efe4bd", side * 0.08), cover.box(0.115 * side, 0.049, -0.075, 0.137, 4e-3, 8e-3, ink, side * 0.08), cover.box(0.107 * side, 0.05, -0.046, 0.109, 4e-3, 6e-3, "#8c8b68", side * 0.08);
    cover.box(0, 0.023, 0, 0.019, 0.034, 0.3, "#7c6140"), cover.box(-0.042, 0.039, 0.153, 0.022, 9e-3, 0.056, "#9d6049");
    let pencil = new CampTimberBatch();
    campCookRod35(pencil, [0, 0, 0], [0.013, 0.025, -8e-3], 2e-3, 7e-3, "#353a32", 6), campCookRod35(pencil, [0.013, 0.025, -8e-3], [0.077, 0.149, -0.05], 8e-3, 0.01, "#9d6336", 6);
    let root = new rt(), pen = pencil.mesh("fieldbook-pencil");
    root.name = "tracker-open-fieldbook", root.add(cover.mesh("fieldbook-pages"), pen), stage.scene.add(root), root.visible = !1, rig = stage.bookRig37 = { root, pen, hand: new T(), quiet: matchMedia("(prefers-reduced-motion: reduce)") };
  }
  rig.root.visible || (rig.axeVisible = stage.handAxe?.group.visible, rig.root.visible = !0), stage.handAxe && (stage.handAxe.group.visible = !1), actor !== rig.actor && (rig.actor = actor, rig.arms = riverArmPair(actor));
  let yaw = Math.atan2(a.x - h.x, a.z - h.z), blend = 1 - Math.exp(-Math.min(0.22, dt) * 8);
  h.rot = campAngleMix(h.rot, yaw, blend), actor.body.rotation.y = campAngleMix(actor.body.rotation.y, yaw, blend), actor.root.updateWorldMatrix(!0, !0);
  let facing = actor.body.rotation.y, height = g.heroKind === "goblin" ? 0.67 : 0.84;
  rig.root.position.set(h.x + 0.27 * Math.sin(facing), height, h.z + 0.27 * Math.cos(facing)), rig.root.rotation.set(-0.39, facing, -0.05, "YXZ");
  let dx2 = rig.quiet.matches ? 0 : 0.021 * Math.sin(g.time * 8), dz = rig.quiet.matches ? 0 : 0.011 * Math.sin(g.time * 5.1);
  rig.pen.position.set(0.074 + dx2, 0.053, 0.019 + dz), rig.root.updateWorldMatrix(!0, !0), rig.arms && (rig.hand.set(-0.185, -1e-3, -0.031), rig.root.localToWorld(rig.hand), riverGrip(rig.arms, rig.arms.left, rig.hand.x, rig.hand.y, rig.hand.z), rig.hand.set(0.116 + dx2, 0.12, -4e-3 + dz), rig.root.localToWorld(rig.hand), riverGrip(rig.arms, rig.arms.right, rig.hand.x, rig.hand.y, rig.hand.z));
}
var campNorthAreas38 = [
  { id: "north38", x0: -17, x1: 30, z0: -76.6, z1: -43.2 },
  { id: "ridge38", x0: -34, x1: 29, z0: -108, z1: -75.2 }
], campNorthStops38 = { camp: { x: 2.8, z: -11.8 }, woods: { x: 4.1, z: -57.5 }, ridge: { x: -17, z: -88 } }, campNorthRoute38 = [[3.85, -11.55], [2.55, -13.15], [0.76, -15.75], [0.9, -18.2], [2.3, -21.6], [3.7, -26.8], [2.9, -32.8], [3.5, -38.2], [6, -44.7], [6.5, -49], [5.45, -53.5], [5.45, -57.5], [5.55, -62.6], [3.25, -69.4], [-0.5, -74.6], [-4.9, -80.1], [-11.4, -85.3], [-15.5, -88.6]], campNorthKinds38 = ["pine", "birch", "spruce", "oak"], campNorthGoods38 = new Set(campNorthKinds38.map((k) => "log_" + k)), campNorthTrack38 = (() => {
  let pts = [], dist = [0];
  for (let i = 0; i < campNorthRoute38.length - 1; i++) {
    let prev = campNorthRoute38[Math.max(0, i - 1)], a = campNorthRoute38[i], b = campNorthRoute38[i + 1], next = campNorthRoute38[Math.min(campNorthRoute38.length - 1, i + 2)];
    for (let j = 0; j < 7; j++) {
      let u = j / 7, interpolate = (k) => 0.5 * (2 * a[k] + (-prev[k] + b[k]) * u + (2 * prev[k] - 5 * a[k] + 4 * b[k] - next[k]) * u * u + (-prev[k] + 3 * a[k] - 3 * b[k] + next[k]) * u * u * u);
      pts.push([interpolate(0), interpolate(1)]);
    }
  }
  pts.push(campNorthRoute38.at(-1));
  for (let i = 1; i < pts.length; i++) dist.push(dist[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, dist, woods: dist[77], end: dist.at(-1) };
})();
function campNorthAt38(distance) {
  let t = campNorthTrack38, d = Math.max(0, Math.min(t.end, distance)), l = 1, h = t.dist.length - 1;
  for (; l < h; ) {
    let m = l + h >> 1;
    t.dist[m] < d ? l = m + 1 : h = m;
  }
  let a = t.pts[l - 1], b = t.pts[l], f = (d - t.dist[l - 1]) / (t.dist[l] - t.dist[l - 1]);
  return { x: a[0] + f * (b[0] - a[0]), z: a[1] + f * (b[1] - a[1]), yaw: Math.atan2(b[0] - a[0], b[1] - a[1]) };
}
var campForestArea40 = { id: "concession40", x0: -55, x1: 32, z0: -163, z1: -106.4 }, campForestScales40 = { x: -17, z: -88 }, campForestCamp40 = { x: -14, z: -112.3 }, campForestRoad40 = [[-17, -88], [-15.6, -94.5], [-16.4, -100], [-15, -105.8], [-14, -112.3], [-10, -119.5], [-10.6, -130], [-15, -139], [-20, -151], [-23, -160]], campForestBranches40 = [[[-10, -119.5], [-2, -121.8], [6, -128], [15.2, -130.7], [23.3, -138]], [[-15, -139], [-24, -135], [-34, -134], [-42, -141], [-48, -150]]], campForestYields40 = { pine: 9, birch: 7, spruce: 11, oak: 13 }, campForestKinds40 = Object.keys(campForestYields40);
function campForestSize40(t) {
  return 1.04 + t.idx % 7 * 0.065;
}
function campForestNear40(p, q, r) {
  return !!p && (p.x - q.x) ** 2 + (p.z - q.z) ** 2 <= r * r;
}
function campForestInside40(x, z) {
  let a = campForestArea40;
  return x >= a.x0 && x <= a.x1 && z >= a.z0 && z <= a.z1;
}
function campForestTrailGap40(x, z, paths) {
  let best = 1e5;
  for (let path of paths) for (let i = 1; i < path.length; i++) {
    let p = path[i - 1], q = path[i], dx2 = q[0] - p[0], dz = q[1] - p[1], k = Math.max(0, Math.min(1, ((x - p[0]) * dx2 + (z - p[1]) * dz) / (dx2 * dx2 + dz * dz)));
    best = Math.min(best, (x - p[0] - k * dx2) ** 2 + (z - p[1] - k * dz) ** 2);
  }
  return Math.sqrt(best);
}
function campForestSeed40(g) {
  let rng = new za(402611), all = [], a = campForestArea40, paths = [campForestRoad40, ...campForestBranches40];
  for (let i = 0, tries = 0; i < 168 && tries < 5e3; tries++) {
    let x = i === 0 ? -11.6 : a.x0 + 1.8 + rng.next() * (a.x1 - a.x0 - 3.6), z = i === 0 ? -112.9 : a.z0 + 1.8 + rng.next() * (a.z1 - a.z0 - 3.6);
    if (i && (campForestTrailGap40(x, z, paths) < 1.52 || campForestNear40({ x, z }, campForestCamp40, 4.85) || all.some((v) => (v.x - x) ** 2 + (v.z - z) ** 2 < 3.3 ** 2))) continue;
    let r = rng.next(), kind = i ? x < -27 ? r < 0.65 ? "spruce" : "pine" : x > 4 ? r < 0.6 ? "birch" : r < 0.82 ? "oak" : "pine" : r < 0.5 ? "pine" : r < 0.8 ? "spruce" : "oak" : "pine", hp2 = B.trees[kind].hp, t = { id: "far40-" + i, idx: g.trees.length, x, z, r: 0.4 + i % 5 * 0.042, hp: hp2, maxHp: hp2, state: "grown", t: 0, fallX: 0, fallZ: 1, hitT: 0, by: 0, kind, zone: a.id };
    all.push(t), g.northTrees38.push(t), g.trees.push(t), i++;
  }
  g.timberTrees40 = all;
}
function campForestLimit40(v, n) {
  return Number.isFinite(v) ? Math.max(0, Math.min(n, v)) : 0;
}
function campForestInt40(v, n) {
  return Math.floor(campForestLimit40(v, n));
}
function campForestCargo40(raw, cap) {
  let bag = {}, space = cap;
  for (let k of campForestKinds40)
    bag[k] = campForestInt40(raw?.[k], space), space -= bag[k];
  return bag;
}
function campForestCount40(c) {
  return c.pine + c.birch + c.spruce + c.oak;
}
var campNurserySites48 = [{ x: -3.85, z: -117.9 }, { x: -1.15, z: -117.9 }, { x: -3.85, z: -115.1 }, { x: -1.15, z: -115.1 }], campNurseryGate48 = { x: -2.5, z: -120.1 }, campNurseryRest48 = { x: -4.28, z: -119.4 }, campNurseryRules48 = { pine: { seconds: 32, yield: 8 }, birch: { seconds: 24, yield: 7 }, spruce: { seconds: 48, yield: 11 }, oak: { seconds: 64, yield: 14 } }, campNurseryHirePrice48 = 65;
function campNurseryRestore48(raw) {
  let r = raw || {}, w = r.worker || {}, kind = (k) => typeof k == "string" && Object.hasOwn(campNurseryRules48, k) ? k : "pine", bounded = campForestLimit40, num = campForestInt40, plots = campNurserySites48.map((spot, i) => {
    let v = r.plots?.[i] || {}, k = kind(v.kind), phase = ["growing", "grown", "falling"].includes(v.phase) ? v.phase : "empty", max = B.trees[k].hp;
    return {
      ...spot,
      kind: k,
      phase,
      state: phase,
      id: "nursery48-" + i,
      zone: "nursery48",
      idx: -1,
      nurseryYaw48: i * 1.73 + 0.31,
      r: 0.34,
      maxHp: max,
      hp: phase === "grown" ? Math.max(1e-3, bounded(v.hp ?? max, max)) : 0,
      age: phase === "growing" ? bounded(v.age, campNurseryRules48[k].seconds) : phase === "falling" ? bounded(v.age, B.trees[k].fallSec) : 0,
      fallX: Number.isFinite(v.fallX) ? Math.max(-1, Math.min(1, v.fallX)) : 0,
      fallZ: Number.isFinite(v.fallZ) ? Math.max(-1, Math.min(1, v.fallZ)) : 1,
      hitT: 0
    };
  }), hired = r.hired === !0, load = hired ? num(w.load, 14) : 0, target = Number.isInteger(w.target) && w.target >= 0 && w.target < plots.length ? w.target : -1, job = hired && num(w.ration, 3) > 0 && target !== -1 && ["plant", "tend", "harvest", "cut"].includes(w.phase) ? w.phase : "home", coord = (v, lo2, hi2, fallback) => Number.isFinite(v) && v >= lo2 && v <= hi2 ? v : fallback;
  return {
    plots,
    hired,
    auto: hired && r.auto === !0,
    selected: kind(r.selected),
    planted: num(r.planted, 1e9),
    manual: num(r.manual, 1e9),
    harvested: num(r.harvested, 1e9),
    logCount: num(r.logCount, 1e10),
    worker: {
      phase: load ? "haul" : job,
      target: load ? -1 : target,
      kind: kind(w.kind),
      load,
      ration: hired ? num(w.ration, 3) : 0,
      time: bounded(w.time, 8),
      x: coord(w.x, -57, 35, campNurseryRest48.x),
      z: coord(w.z, -165, -83, campNurseryRest48.z),
      rot: Number.isFinite(w.rot) ? w.rot : 0,
      walking: !1
    }
  };
}
function campNurseryInfo48(g) {
  let a = g.forestLine38?.concession40, n = a?.nursery48, w = n?.worker, open = !!a?.open, near = open && campForestNear40(g.world.hero, campNurseryGate48, 2), canPay = g.coins >= campNurseryHirePrice48 && (g.yard38?.stock.meals || 0) >= 1;
  return {
    open,
    near,
    selected: n?.selected || "pine",
    plots: (n?.plots || []).map((p) => {
      let duration = campNurseryRules48[p.kind].seconds, remaining = p.phase === "growing" ? Math.max(0, duration - p.age) : 0;
      return { kind: p.kind, phase: p.phase, age: p.age, hp: p.hp, remaining, progress: p.phase === "growing" ? p.age / duration : p.phase === "grown" ? 1 : 0 };
    }),
    canPlant: !!(near && n.plots.some((p) => p.phase === "empty")),
    canHire: !!(open && !n.hired && n.manual && canPay),
    canPay,
    canToggle: !!(open && n.hired),
    hired: !!n?.hired,
    auto: !!n?.auto,
    manual: n?.manual || 0,
    planted: n?.planted || 0,
    harvested: n?.harvested || 0,
    logCount: n?.logCount || 0,
    handsFull: !!a && campForestCount40(a.hand) > 17,
    food: a?.larder || 0,
    rations: w?.ration || 0,
    hirePrice: campNurseryHirePrice48,
    hireMeal: 1,
    workerPhase: w?.phase || "home"
  };
}
function campNurserySelect48(g, kind) {
  let a = g.forestLine38?.concession40;
  return !a?.open || typeof kind != "string" || !Object.hasOwn(campNurseryRules48, kind) ? !1 : (a.nursery48.selected = kind, g.estateCommitted = !0, !0);
}
function campNurserySow48(g, n, p, kind) {
  return p.phase !== "empty" || typeof kind != "string" || !Object.hasOwn(campNurseryRules48, kind) ? !1 : (p.phase = p.state = "growing", p.age = 0, p.kind = kind, p.hp = 0, p.maxHp = B.trees[kind].hp, p.hitT = 0, delete p.kerfYaw, n.planted++, g.estateCommitted = !0, !0);
}
function campNurseryPlant48(g, kind) {
  let a = g.forestLine38?.concession40;
  if (!a?.open || !campForestNear40(g.world.hero, campNurseryGate48, 2)) return !1;
  let n = a.nursery48, p = n.plots.find((p3) => p3.phase === "empty");
  return p ? campNurserySow48(g, n, p, kind ?? n.selected) : !1;
}
function campNurseryHire48(g) {
  if (!campNurseryInfo48(g).canHire) return !1;
  let a = g.forestLine38.concession40, n = a.nursery48;
  return campYardTakeMeals38(g, 1) !== 1 ? !1 : (g.coins -= campNurseryHirePrice48, a.mealOrder++, n.hired = !0, n.auto = !0, g.estateCommitted = !0, !0);
}
function campNurseryToggle48(g) {
  let a = g.forestLine38?.concession40, n = a?.nursery48;
  return !a?.open || !n.hired ? !1 : (n.auto = !n.auto, g.estateCommitted = !0, !0);
}
function campNurseryAxeTree48(g, native, x, z, radius) {
  let a = g.forestLine38?.concession40;
  if (!a?.open || Math.abs(x - campNurseryGate48.x) > 8 || Math.abs(z - campNurseryGate48.z) > 10) return native;
  let room = 32 - campForestCount40(a.hand), best = native, reach = native ? Math.hypot(x - native.x, z - native.z) - native.r : radius;
  for (let p of a.nursery48.plots) {
    if (p.phase !== "grown" || campNurseryRules48[p.kind].yield > room) continue;
    let distance = Math.hypot(x - p.x, z - p.z) - p.r;
    distance < reach && (best = p, reach = distance);
  }
  return best;
}
function campNurseryFell48(g, p, x, z, by) {
  let a = g.forestLine38?.concession40, n = a?.nursery48;
  if (!a?.open || p.phase !== "grown" || !n.plots.includes(p)) return !1;
  let count = campNurseryRules48[p.kind].yield, w = n.worker;
  if (by === 0) {
    if (campForestCount40(a.hand) + count > 32) return !1;
    a.hand[p.kind] += count, g.stats.heroTrees++, n.manual++;
  } else if (by === -448 && n.hired && w.phase === "cut" && n.plots[w.target] === p && !w.load)
    w.kind = p.kind, w.load = count, w.phase = "haul", w.target = -1, w.time = 0, w.ration--, w._path = null;
  else return !1;
  let dx2 = p.x - x, dz = p.z - z, d = Math.hypot(dx2, dz);
  return p.fallX = d > 0.02 ? dx2 / d : 0, p.fallZ = d > 0.02 ? dz / d : 1, p.phase = p.state = "falling", p.age = 0, p.hp = 0, p.hitT = 0, a.harvested += count, n.harvested++, n.logCount += count, campAvenueCut48(g, p.kind, n.harvested), g.stats.lastProgress = Math.max(g.time, g.stats.lastProgress), g.estateCommitted = !0, !0;
}
function campNurseryTick48(g, dt, offline) {
  let a = g.forestLine38.concession40, n = a.nursery48;
  if (!n) return;
  for (let p3 of n.plots)
    if (p3.hitT = Math.max(0, p3.hitT - dt), p3.phase === "growing") {
      if (p3.age += dt, p3.age < campNurseryRules48[p3.kind].seconds) continue;
      p3.phase = p3.state = "grown", p3.age = 0, p3.hp = p3.maxHp, g.estateCommitted = !0;
    } else if (p3.phase === "falling") {
      if (p3.age += dt, p3.age < B.trees[p3.kind].fallSec) continue;
      p3.phase = p3.state = "empty", p3.age = 0, g.stats.treesCut++, g.estateCommitted = !0, !offline && campForestNear40(g.world.hero, p3, 20) && g.events.push({ type: "fell", tree: p3 });
    }
  if (!n.hired) return;
  let w = n.worker;
  if (w.walking = !1, w.phase === "haul") {
    if (campYardWalk38(g, w, campForestScales40, dt, 3, 1)) {
      let accepted = campForestAccept40(a, w.kind, w.load);
      w.load -= accepted, accepted && (g.estateCommitted = !0), w.load || (w.phase = "home", w._path = null);
    }
    return;
  }
  if (!n.auto) {
    w.phase = "home", w.target = -1, w.time = 0, campYardWalk38(g, w, campNurseryRest48, dt, 2.6, 0.45);
    return;
  }
  if (w.phase === "home") {
    let ready = n.plots.findIndex((p3) => p3.phase === "grown" && (offline || g.axe.target !== p3 && !campForestNear40(g.world.hero, p3, 2.2))), cutting = ready >= 0 && a.stock < campForestCapacity40(a), target = cutting ? ready : n.plots.findIndex((p3) => p3.phase === "empty");
    if (target < 0 || !w.ration && !a.larder) {
      campYardWalk38(g, w, campNurseryRest48, dt, 2.6, 0.45);
      return;
    }
    w.ration || (a.larder--, a.fed++, w.ration = 3), w.target = target, w.time = 0, w.phase = cutting ? "harvest" : "plant", w._path = null;
  }
  let p = n.plots[w.target], planting = w.phase === "plant" || w.phase === "tend";
  if (!p || p.phase !== (planting ? "empty" : "grown") || !planting && !offline && g.axe.target === p) {
    w.phase = "home", w.target = -1, w.time = 0;
    return;
  }
  if (w.phase === "plant" || w.phase === "harvest") {
    campYardWalk38(g, w, p, dt, 2.9, planting ? 0.7 : 1.05) && (w.phase = planting ? "tend" : "cut", w.time = 0, w.walking = !1);
    return;
  }
  w.rot = Math.atan2(p.x - w.x, p.z - w.z);
  let previous = w.time;
  w.time += dt, planting ? w.time >= 1.5 && campNurserySow48(g, n, p, n.selected) && (w.ration--, w.phase = "home", w.target = -1, w.time = 0) : (!offline && Math.floor(previous * 1.15) !== Math.floor(w.time * 1.15) && campForestNear40(g.world.hero, p, 17) && (p.hitT = 0.18, g.events.push({ type: "hit", tree: p })), w.time >= 3.7 && g.fellTree(p, w.x, w.z, -448));
}
var campFreightPrice49 = 58, campFreightRoll49 = 5.4, campFreightRelease49 = 0.38;
function campFreightRestore49(raw, oldWagon = 0) {
  let r = raw || {}, take = (v, limit) => Array.isArray(v) ? v.filter((k) => campNorthGoods38.has(k)).slice(0, limit) : [], wagon = take(r.wagon, Math.max(0, 12 - oldWagon)), pile = take(r.pile, 12 - wagon.length), trips = campForestInt40(r.trips, 1e8), hired = r.hired === !0 && trips > 0, travel = pile.length ? wagon.length ? 1 : campForestLimit40(r.travel, 1) : 0;
  return {
    pile,
    wagon,
    travel,
    lift: travel === 1 ? campForestInt40(r.lift, Math.min(pile.length, 12 - oldWagon - wagon.length)) : 0,
    hired,
    auto: hired && r.auto === !0,
    rations: hired ? campForestInt40(r.rations, 2) : 0,
    cursor: campForestInt40(r.cursor, 3),
    total: campForestInt40(r.total, 1e10),
    delivered: campForestInt40(r.delivered, 1e10),
    trips
  };
}
function campFreightAvailable49(g) {
  let a = g.forestLine38?.concession40;
  if (!a?.open) return 0;
  let reserved = g.market40?.calls.find((b) => b.kind === "timber" && b.phase !== "leave" && !b.qty)?.want || 0, mill = g.raft43;
  if (mill?.built) {
    let hand = campRaftCount43(mill.hand), cart = campRaftCount43(mill.carrier.load);
    (!mill.manualRuns || mill.auto && mill.worker && (mill.shifts || mill.rations && g.coins >= 2)) && !mill.raft && !hand && !cart && campRaftVacancy43(g) >= 4 && (reserved += 4 + Math.min(campRaftBatch43(g), campRaftVacancy43(g)));
  }
  return Math.max(0, a.stock - reserved);
}
function campFreightBatch49(a) {
  return [6, 9, 12, 12][campForestTier40(a)];
}
function campFreightInfo49(g) {
  let s = g.forestLine38, a = s?.concession40, d = a?.freight49, open = !!(s?.started && s.rail && a?.open), near = !!(open && !g.passenger39?.aboard && !g.uf && campForestNear40(g.world.hero, campForestScales40, 2.2)), stock = a?.stock || 0, available = open ? campFreightAvailable49(g) : 0, platform = d?.pile.length || 0, wagon = d?.wagon.length || 0, cargo = platform + wagon, phase = platform && wagon ? "mixed" : wagon ? "train" : platform ? d.travel < 1 ? "haul" : "platform" : "idle", hired = !!d?.hired, auto = !!d?.auto, food = a?.larder || 0, rations = d?.rations || 0, receiving = g.timberDepot38?.receiving49, waiting = wagon > 0 && receiving && typeof campFreightLocalCap49 == "function" && receiving.platform.length >= campFreightLocalCap49(g) ? "space" : cargo ? phase === "train" || phase === "mixed" ? "delivery" : phase === "platform" ? "train" : "" : available ? auto && !food && !rations ? "food" : "" : stock ? "reserve" : "stock";
  return {
    open,
    near,
    stock,
    available,
    reserved: stock - available,
    capacity: a ? campFreightBatch49(a) : 6,
    phase,
    cargo,
    platform,
    wagon,
    sent: d?.total || 0,
    delivered: d?.delivered || 0,
    trips: d?.trips || 0,
    hired,
    auto,
    rations,
    food,
    cost: campFreightPrice49,
    mealCost: 1,
    canOrder: near && !cargo && available > 0,
    canHire: near && !hired && d.trips > 0 && g.coins >= campFreightPrice49 && g.yard38.stock.meals > 0,
    canToggle: open && hired,
    waiting
  };
}
function campFreightReserve49(g, a, available) {
  let d = a.freight49;
  if (d.pile.length || d.wagon.length || available <= 0) return 0;
  let count = Math.min(available, campFreightBatch49(a));
  for (let i = 0; i < count; i++) {
    let j = d.cursor;
    for (let turn = 0; turn < 4 && !a.mix[campForestKinds40[j]]; turn++) j = (j + 1) % 4;
    let kind = campForestKinds40[j];
    if (!a.mix[kind]) break;
    a.mix[kind]--, a.stock--, d.pile.push("log_" + kind), d.cursor = (j + 1) % 4;
  }
  return d.pile.length && (d.travel = 0, d.lift = 0, d.total += d.pile.length, g.estateCommitted = !0), d.pile.length;
}
function campFreightOrder49(g) {
  let info = campFreightInfo49(g);
  return info.canOrder && campFreightReserve49(g, g.forestLine38.concession40, info.available) > 0;
}
function campFreightHire49(g) {
  if (!campFreightInfo49(g).canHire) return !1;
  let a = g.forestLine38.concession40;
  return campYardTakeMeals38(g, 1) !== 1 ? !1 : (g.coins -= campFreightPrice49, a.mealOrder++, a.freight49.hired = !0, a.freight49.auto = !0, g.estateCommitted = !0, !0);
}
function campFreightToggle49(g) {
  let d = g.forestLine38?.concession40?.freight49;
  return d?.hired ? (d.auto = !d.auto, g.estateCommitted = !0, !0) : !1;
}
function campFreightTick49(g, dt) {
  let s = g.forestLine38, a = s?.concession40, d = a?.freight49;
  if (!s?.rail || !s.started || !a?.open || !d || !(dt > 0) || (d.pile.length && d.travel < 1 && (d.travel = Math.min(1, d.travel + dt / campFreightRoll49), d.travel === 1 && (g.estateCommitted = !0)), !d.auto || !d.hired || d.pile.length || d.wagon.length || !(d.rations || a.larder))) return;
  let available = campFreightAvailable49(g);
  available < 1 || !campFreightReserve49(g, a, available) || (d.rations || (a.larder--, a.fed++, d.rations = 3), d.rations--, g.estateCommitted = !0);
}
function campFreightLift49(g, oldAvailable) {
  let s = g.forestLine38, d = s.concession40?.freight49;
  if (!d?.pile.length || d.travel !== 1 || !s.rail) return;
  let room = campFreightTrainRoom49(s, !1), other = oldAvailable + s.queue.length, fair = room - Math.min(other, Math.floor(room / 2));
  d.lift = Math.min(d.pile.length, fair), d.lift && (g.estateCommitted = !0);
}
function campFreightCrane49(g, dt) {
  let s = g.forestLine38, d = s.concession40?.freight49;
  if (!d?.lift) return;
  if (!s.rail || s.next !== "return" || Math.abs(s.distance - campNorthTrack38.end) > 0.02) {
    d.lift = 0;
    return;
  }
  if (s.wait - dt > campFreightRelease49) return;
  let n = Math.min(d.lift, campFreightTrainRoom49(s, !1));
  d.wagon.push(...d.pile.splice(0, n)), d.lift = 0, d.pile.length || (d.travel = 0), g.estateCommitted = !0;
}
function campFreightTrainRoom49(s, includeLift) {
  let d = s.concession40?.freight49;
  return Math.max(0, (s.rail ? 12 : 4) - s.load.length - (d?.wagon.length || 0) - (s.plank50?.wagon.length || 0) - (includeLift && d?.lift || 0) - (typeof campEmpireRailWeight75 == "function" ? campEmpireRailWeight75(s) : 0));
}
function campFreightArrive49(g) {
  let s = g.forestLine38, d = s.concession40?.freight49;
  if (!d?.wagon.length) return 0;
  let moved = 0;
  for (let i = 0; i < d.wagon.length; ) {
    let item = d.wagon[i];
    if (!campFreightUnload49(g, item)) {
      i++;
      continue;
    }
    d.wagon.splice(i, 1), d.delivered++, moved++;
  }
  return moved && (!d.wagon.length && !d.pile.length && d.trips++, g.estateCommitted = !0), moved;
}
function campForestRestore40(raw, oldWagon = 0) {
  let r = raw || {}, num = (k, n) => campForestInt40(r[k], n), state = { freight49: campFreightRestore49(r.freight49, oldWagon), nursery48: campNurseryRestore48(r.nursery48), open: r.open === !0, harvested: num("harvested", 1e9), delivered: num("delivered", 1e9), manual: num("manual", 1e9), fed: num("fed", 1e8), mealOrder: num("mealOrder", 5), mealWagon: num("mealWagon", 5), larder: num("larder", 5), mix: campForestCargo40(r.mix, 9600), hand: campForestCargo40(r.hand, 32), residents: [] };
  if (state.stock = campForestCount40(state.mix), state.open && Array.isArray(r.residents))
    for (let [i, w] of r.residents.slice(0, 3).entries()) {
      if (!w || typeof w != "object") continue;
      let kind = campForestKinds40.includes(w.kind) ? w.kind : "pine", load = campForestInt40(w.load, 20), x = Number.isFinite(w.x) && w.x >= -57 && w.x <= 35 ? w.x : campForestScales40.x, z = Number.isFinite(w.z) && w.z >= -165 && w.z <= -83 ? w.z : campForestScales40.z;
      state.residents.push({
        x,
        z,
        kind,
        load,
        target: typeof w.target == "string" && /^far40-\d{1,3}$/.test(w.target) ? w.target : "",
        phase: load ? "haul" : ["out", "cut"].includes(w.phase) ? w.phase : "idle",
        ration: campForestInt40(w.ration, 3),
        time: campForestLimit40(w.time, 8),
        wait: campForestLimit40(w.wait, 6),
        rot: Number.isFinite(w.rot) ? w.rot : 0
      });
    }
  return state;
}
function campForestStock40(g) {
  return g.forestLine38?.concession40?.stock || 0;
}
function campForestTake40(g, qty) {
  let a = g.forestLine38?.concession40;
  if (!a?.open) return 0;
  let remaining = Math.min(a.stock, campForestInt40(qty, 1e8)), accepted = remaining;
  for (let kind of campForestKinds40) {
    let n = Math.min(remaining, a.mix[kind]);
    a.mix[kind] -= n, remaining -= n;
  }
  return a.stock -= accepted, accepted;
}
function campForestTier40(a) {
  return a.harvested >= 1e4 ? 3 : a.harvested >= 1e3 ? 2 : a.harvested >= 100 ? 1 : 0;
}
function campForestCapacity40(a) {
  return [240, 800, 2400, 9600][campForestTier40(a)];
}
function campForestReady40(g) {
  return g.forestLine38?.rail && g.township38?.level >= 2 && g.isBuilt("gate_oak");
}
function campForestGround40(g) {
  let a = g.forestLine38?.concession40;
  if (!(!a?.open || !campForestReady40(g))) {
    if (!g.forestGround40) {
      g.world.areas.push(campForestArea40);
      for (let tree of g.timberTrees40) g.world.addObstacle({ x: tree.x, z: tree.z, r: tree.r });
      g.forestGround40 = !0, g.workers.estateNavKey = null;
    }
    for (let i = g.forestHomes40 || 0; i < a.residents.length; i++)
      g.world.addObstacle({ x: -16.9 - i * 2.65, z: -113.3 + (i === 1 ? 0.6 : 0), r: 0.94 }), g.forestHomes40 = i + 1, g.workers.estateNavKey = null;
  }
}
function campForestOpen40(g) {
  let a = g.forestLine38?.concession40;
  return !a || a.open || !campForestReady40(g) || g.coins < 60 || !campForestNear40(g.world.hero, campForestScales40, 2.2) ? !1 : (g.coins -= 60, a.open = !0, campForestGround40(g), !0);
}
function campForestHire40(g) {
  let a = g.forestLine38?.concession40;
  if (!a?.open || !a.manual || !campForestNear40(g.world.hero, campForestScales40, 2.2)) return !1;
  let index = a.residents.length, cost = [42, 80, 145][index], room = Math.min(3, g.township38.level - 1, 1 + campForestTier40(a)), beds = Math.max(room, campForestTier40(a) >= 2 && g.township38.level >= 3 ? 3 : 0);
  return index >= beds || g.coins < cost || g.yard38.stock.meals < 1 ? !1 : (g.coins -= cost, campYardTakeMeals38(g, 1), a.mealOrder++, a.residents.push({ x: campForestScales40.x + 0.3 * index, z: campForestScales40.z + 0.12 * index, kind: "pine", load: 0, target: "", phase: "idle", ration: 0, time: 0, wait: 1, rot: 0 }), !0);
}
function campForestMealStop40(g, station) {
  let a = g.forestLine38?.concession40;
  if (!a?.residents.length && !a?.nursery48?.hired && !a?.freight49?.hired) return;
  if (station === "ridge") {
    let n3 = Math.min(a.mealWagon, 5 - a.larder);
    a.mealWagon -= n3, a.larder += n3;
    return;
  }
  if (station !== "camp") return;
  let paid = Math.min(a.mealOrder, 5 - a.mealWagon);
  a.mealWagon += paid, a.mealOrder -= paid;
  let goal = Math.min(5, (a.residents.length || a.nursery48?.hired || a.freight49?.auto ? 1 : 0) + a.residents.length + (a.nursery48?.hired ? 1 : 0) + (a.freight49?.auto ? 1 : 0)), need = Math.max(0, goal - a.larder - a.mealWagon), n = Math.min(need, Math.max(0, g.yard38.stock.meals - 2));
  n > 0 && (a.mealWagon += campYardTakeMeals38(g, n));
}
function campForestRegion40(g) {
  let h = g.world.hero, s = g.forestLine38;
  if (campInnAtDoor44(g, h)) return "inn44";
  let river = campRaftDistrict43(g, h);
  if (river) return river;
  let a42 = campSlobodaArea42;
  if (campSlobodaReady42(g) && h.x >= a42.x0 && h.x <= a42.x1 && h.z >= a42.z0 && h.z <= a42.z1) return "sloboda42";
  if (s?.concession40?.open && campForestInside40(h.x, h.z)) return "concession40";
  if (h.z > -43 || h.z < -109 || !g.isBuilt("gate_oak")) return "";
  let a = campNorthAreas38.find((a3) => h.x >= a3.x0 && h.x <= a3.x1 && h.z >= a3.z0 && h.z <= a3.z1);
  return a && (a.id === "north38" || s?.rail) ? a.id : "";
}
function campForestAccept40(a, kind, n) {
  let count = Math.max(0, Math.min(n, campForestCapacity40(a) - a.stock));
  return a.mix[kind] += count, a.stock += count, a.delivered += count, count;
}
function campForestTrainLoad64(g) {
  let line = g.forestLine38;
  return line?.rail ? Math.max(0, Math.min(12, 18 - line.ridge.length, campFreightAvailable49(g))) : 0;
}
function campForestTransfer40(g) {
  let a = g.forestLine38?.concession40, s = g.forestLine38;
  if (!a?.open || !campForestNear40(g.world.hero, campForestScales40, 2.2) || !s.rail) return 0;
  let limit = campForestTrainLoad64(g), n = 0;
  for (let k of campForestKinds40) for (; a.mix[k] && n < limit; )
    s.ridge.push("log_" + k), a.mix[k]--, a.stock--, n++;
  return n;
}
function campForestFell40(g, t, by) {
  let a = g.forestLine38?.concession40;
  if (!a?.open || t.zone !== campForestArea40.id) return;
  let count = campForestYields40[t.kind] + t.idx % 3;
  if (by === 0)
    a.hand[t.kind] += count, g.stats.heroTrees++, a.harvested += count;
  else if (by <= -400 && by >= -402) {
    let w = a.residents[-400 - by];
    if (!w) return;
    w.load = count, w.kind = t.kind, w.phase = "haul", w.target = "", w.ration--, w.time = 0, w._path = null, a.harvested += count;
  }
}
function campForestTarget40(g, w, index = 0) {
  let hero = g.world.hero, res = g.forestLine38.concession40.residents, best = null, score = 1 / 0;
  for (let t of g.timberTrees40) {
    if (t.state !== "grown" || t.hp < t.maxHp || t.golden || w && campForestNear40(hero, t, 2.5) || res.some((r) => r !== w && r.target === t.id)) continue;
    let grove = index === 1 ? { x: -31, z: -126 } : index === 2 ? { x: 5, z: -124 } : campForestCamp40, cost = w ? Math.hypot(t.x - grove.x, t.z - grove.z) + Math.hypot(t.x - w.x, t.z - w.z) * 0.22 : Math.hypot(t.x - hero.x, t.z - hero.z);
    cost < score && (score = cost, best = t);
  }
  return best;
}
function campForestTick40(g, dt, offline = !1) {
  let a = g.forestLine38?.concession40;
  if (!a?.open || dt <= 0 || !campForestReady40(g)) return;
  let home = campForestScales40;
  if (campForestGround40(g), campNurseryTick48(g, dt, offline), campFreightTick49(g, dt), !offline && campForestNear40(g.world.hero, home, 1.9)) {
    for (let k of campForestKinds40) if (a.hand[k]) {
      let n = campForestAccept40(a, k, a.hand[k]);
      a.hand[k] -= n, a.manual += n;
    }
  }
  if (offline)
    for (let t of g.timberTrees40) {
      if (t.state === "grown") continue;
      t.t += dt;
      let def = B.trees[t.kind];
      t.state === "falling" && t.t >= def.fallSec ? (t.state = "stump", t.t = 0, g.stats.treesCut++) : t.state === "stump" && t.t >= def.sproutDelay ? (t.state = "growing", t.t = 0) : t.state === "growing" && t.t >= def.regrow && (t.state = "grown", t.hp = t.maxHp, t.t = 0);
    }
  for (let [index, w] of a.residents.entries()) {
    if (w.walking = !1, w.phase === "haul") {
      campYardWalk38(g, w, home, dt, 3.6, 1) && (w.load -= campForestAccept40(a, w.kind, w.load), w.load || (w.phase = "idle", w.wait = 1.4, w._path = null));
      continue;
    }
    if (w.phase === "idle") {
      if ((w.wait = Math.max(0, w.wait - dt)) > 0 || a.stock >= campForestCapacity40(a)) continue;
      if (!w.ration) {
        if (a.larder < 1) {
          w.wait = 2;
          continue;
        }
        a.larder--, w.ration = 3, a.fed++;
      }
      let t3 = campForestTarget40(g, w, index);
      if (!t3) {
        w.wait = 2;
        continue;
      }
      w.target = t3.id, w.phase = "out", w.time = 0, w._path = null;
    }
    let t = g.timberTrees40[Number(w.target.slice(6))];
    if (!t || t.id !== w.target || t.state !== "grown" || !offline && g.axe.target === t) {
      w.phase = "idle", w.target = "", w.wait = 1;
      continue;
    }
    if (w.phase === "out" && campYardWalk38(g, w, t, dt, 3.45, 1.14) && (w.phase = "cut", w.walking = !1), w.phase === "cut") {
      w.rot = Math.atan2(t.x - w.x, t.z - w.z);
      let previous = w.time;
      w.time += dt, !offline && Math.floor(previous * 1.18) !== Math.floor(w.time * 1.18) && campForestNear40(g.world.hero, t, 18) && (t.hitT = 0.16, t.impactDX = t.x - w.x, t.impactDZ = t.z - w.z, g.events.push({ type: "hit", tree: t })), w.time >= 4 + t.idx % 3 * 0.55 && g.fellTree(t, w.x, w.z, -400 - index);
    }
  }
}
function campForestStrip40(b, path, width, height, color) {
  let edge = (i, sgn) => {
    let p = path[i], prev = path[Math.max(0, i - 1)], next = path[Math.min(path.length - 1, i + 1)], dx2 = next[0] - prev[0], dz = next[1] - prev[1], len = Math.hypot(dx2, dz) || 1;
    return [p[0] - sgn * dz * width / len, height, p[1] + sgn * dx2 * width / len];
  };
  for (let i = 1; i < path.length; i++) b.quad(edge(i - 1, 1), edge(i, 1), edge(i, -1), edge(i - 1, -1), color);
}
function campForestLodge40(index) {
  let b = new CampTimberBatch(), x = -16.9 - index * 2.65, z = -113.3 + (index === 1 ? 0.6 : 0), side = 1.06, face = z + 0.85;
  b.box(x, 0.16, z, 2.17, 0.28, 1.88, "#777b66");
  for (let j = 0; j < 5; j++) {
    let y = 0.4 + j * 0.199;
    for (let dx2 of [-0.97, 0.97]) campCookRod35(b, [x + dx2, y, z - 0.88], [x + dx2, y, z + 0.9], 0.133, 0.13, j % 2 ? "#936b48" : "#a37c54", 7);
    for (let dz of [-0.77, 0.77]) campCookRod35(b, [x - side, y, z + dz], [x + side, y, z + dz], 0.127, 0.127, "#a37a52", 7);
  }
  for (let dz of [-0.9, 0.9]) b.face([x - 1.13, 1.28, z + dz], [x + 1.13, 1.28, z + dz], [x, 1.99, z + dz], "#ad855b");
  for (let j of [-1, 1]) {
    b.quad([x, 2.05, z - 1.04], [x, 2.05, z + 1.04], [x + j * 1.27, 1.32, z + 1.04], [x + j * 1.27, 1.32, z - 1.04], ["#557263", "#6b7765", "#647970"][index]);
    for (let dz of [-0.92, -0.5, -0.08, 0.34, 0.76]) campCookRod35(b, [x, 2.066, z + dz], [x + j * 1.25, 1.33, z + dz], 0.025, 0.025, "#728477", 5);
  }
  return b.box(x + 0.4, 0.69, face + 0.04, 0.47, 0.93, 0.085, "#5c4936"), b.box(x + 0.45, 0.68, face + 0.104, 0.045, 0.052, 0.04, "#dabb7f"), b.box(x - 0.46, 0.88, face + 0.059, 0.51, 0.49, 0.072, "#d9bf89"), b.box(x - 0.46, 0.88, face + 0.107, 0.37, 0.33, 0.035, "#628281"), b.box(x - 0.46, 0.88, face + 0.134, 0.039, 0.33, 0.02, "#ddc28d"), b.box(x + 0.64, 1.79, z - 0.37, 0.27, 0.69, 0.29, "#977660"), b.box(x + 0.64, 2.14, z - 0.37, 0.35, 0.09, 0.36, "#8c6754"), b.box(x + 0.4, 0.17, face + 0.23, 0.72, 0.15, 0.45, "#b18d63"), b.mesh("concession-resident-cottage-" + (index + 1));
}
var campFormaCartParts62 = { Body: ["pQaWCMQHAH8AAwwHpQaWCEz3AH8AAwwH/wWWCEz3AH8AAwwH/wWWCMQHAH8AAwwHpQb5BsQHAIEAAwwH/wX5BsQHAIEAAwwH/wX5Bkz3AIEAAwwHpQb5Bkz3AIEAAwwHzgYXB8QHfwAAAwwHzgYXB0z3fwAAAwwHzgZ4CEz3fwAAAwwHzgZ4CMQHfwAAAwwH1gUXB0z3gQAAAwwH1gUXB8QHgQAAAwwH1gV4CMQHgQAAAwwH1gV4CEz3gQAAAwwH/wUXB+IHAAB/AwwHpQYXB+IHAAB/AwwHpQZ4COIHAAB/AwwH/wV4COIHAAB/AwwHpQYXBy73AACBAwwH/wUXBy73AACBAwwH/wV4CC73AACBAwwHpQZ4CC73AACBAwwHpQb5Bkz3S5oAAwwHzgYXB0z3S5oAAwwHzgYXB8QHS5oAAwwHpQb5BsQHS5oAAwwHpQb5BsQHAKZaAwwHpQYXB+IHAKZaAwwH/wUXB+IHAKZaAwwH/wX5BsQHAKZaAwwHzgZ4CMQHSwBmAwwHpQZ4COIHSwBmAwwHpQYXB+IHSwBmAwwHzgYXB8QHSwBmAwwH/wX5Bkz3AKamAwwH/wUXBy73AKamAwwHpQYXBy73AKamAwwHpQb5Bkz3AKamAwwHzgYXB0z3SwCaAwwHpQYXBy73SwCaAwwHpQZ4CC73SwCaAwwHzgZ4CEz3SwCaAwwH/wX5BsQHtZoAAwwH1gUXB8QHtZoAAwwH1gUXB0z3tZoAAwwH/wX5Bkz3tZoAAwwH1gV4CEz3tQCaAwwH/wV4CC73tQCaAwwH/wUXBy73tQCaAwwH1gUXB0z3tQCaAwwH1gUXB8QHtQBmAwwH/wUXB+IHtQBmAwwH/wV4COIHtQBmAwwH1gV4CMQHtQBmAwwHpQaWCMQHS2YAAwwHzgZ4CMQHS2YAAwwHzgZ4CEz3S2YAAwwHpQaWCEz3S2YAAwwH/wWWCMQHAFpaAwwH/wV4COIHAFpaAwwHpQZ4COIHAFpaAwwHpQaWCMQHAFpaAwwHpQaWCEz3AFqmAwwHpQZ4CC73AFqmAwwH/wV4CC73AFqmAwwH/wWWCEz3AFqmAwwH/wWWCEz3tWYAAwwH1gV4CEz3tWYAAwwH1gV4CMQHtWYAAwwH/wWWCMQHtWYAAwwHpQb5BsQHO7BQAwwHzgYXB8QHO7BQAwwHpQYXB+IHO7BQAwwHpQb5Bkz3O7CwAwwHpQYXBy73O7CwAwwHzgYXB0z3O7CwAwwH/wX5Bkz3xbCwAwwH1gUXB0z3xbCwAwwH/wUXBy73xbCwAwwH/wX5BsQHxbBQAwwH/wUXB+IHxbBQAwwH1gUXB8QHxbBQAwwHpQaWCMQHO1BQAwwHpQZ4COIHO1BQAwwHzgZ4CMQHO1BQAwwHpQaWCEz3O1CwAwwHzgZ4CEz3O1CwAwwHpQZ4CC73O1CwAwwH/wWWCEz3xVCwAwwH/wV4CC73xVCwAwwH1gV4CEz3xVCwAwwH/wWWCMQHxVBQAwwH1gV4CMQHxVBQAwwH/wV4COIHxVBQAwwHpQaSCsQHAH8ABRIJpQaSCkz3AH8ABRIJ/wWSCkz3AH8ABRIJ/wWSCsQHAH8ABRIJpQb1CMQHAIEABRIJ/wX1CMQHAIEABRIJ/wX1CEz3AIEABRIJpQb1CEz3AIEABRIJzgYTCcQHfwAABRIJzgYTCUz3fwAABRIJzgZ0Ckz3fwAABRIJzgZ0CsQHfwAABRIJ1gUTCUz3gQAABRIJ1gUTCcQHgQAABRIJ1gV0CsQHgQAABRIJ1gV0Ckz3gQAABRIJ/wUTCeIHAAB/BRIJpQYTCeIHAAB/BRIJpQZ0CuIHAAB/BRIJ/wV0CuIHAAB/BRIJpQYTCS73AACBBRIJ/wUTCS73AACBBRIJ/wV0Ci73AACBBRIJpQZ0Ci73AACBBRIJpQb1CEz3S5oABRIJzgYTCUz3S5oABRIJzgYTCcQHS5oABRIJpQb1CMQHS5oABRIJpQb1CMQHAKZaBRIJpQYTCeIHAKZaBRIJ/wUTCeIHAKZaBRIJ/wX1CMQHAKZaBRIJzgZ0CsQHSwBmBRIJpQZ0CuIHSwBmBRIJpQYTCeIHSwBmBRIJzgYTCcQHSwBmBRIJ/wX1CEz3AKamBRIJ/wUTCS73AKamBRIJpQYTCS73AKamBRIJpQb1CEz3AKamBRIJzgYTCUz3SwCaBRIJpQYTCS73SwCaBRIJpQZ0Ci73SwCaBRIJzgZ0Ckz3SwCaBRIJ/wX1CMQHtZoABRIJ1gUTCcQHtZoABRIJ1gUTCUz3tZoABRIJ/wX1CEz3tZoABRIJ1gV0Ckz3tQCaBRIJ/wV0Ci73tQCaBRIJ/wUTCS73tQCaBRIJ1gUTCUz3tQCaBRIJ1gUTCcQHtQBmBRIJ/wUTCeIHtQBmBRIJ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8fgjBpgFAFqmIggC8fhHBrwFAFqmIggC8fhHBrwFtWYAIggCwfgjBrwFtWYAIggCwfgjBqUGtWYAIggC8fhHBqUGtWYAIggCDwclBaUGO7BQIggCPwdJBaUGO7BQIggCDwdJBckGO7BQIggCDwclBbwFO7CwIggCDwdJBZgFO7CwIggCPwdJBbwFO7CwIggC8fglBbwFxbCwIggCwfhJBbwFxbCwIggC8fhJBZgFxbCwIggC8fglBaUGxbBQIggC8fhJBckGxbBQIggCwfhJBaUGxbBQIggCDwdHBqUGO1BQIggCDwcjBskGO1BQIggCPwcjBqUGO1BQIggCDwdHBrwFO1CwIggCPwcjBrwFO1CwIggCDwcjBpgFO1CwIggC8fhHBrwFxVCwIggC8fgjBpgFxVCwIggCwfgjBrwFxVCwIggC8fhHBqUGxVBQIggCwfgjBqUGxVBQIggC8fgjBskGxVBQIggCDwdHBvv4AH8AIggCDwdHBhL4AH8AIggC8fhHBhL4AH8AIggC8fhHBvv4AH8AIggCDwclBfv4AIEAIggC8fglBfv4AIEAIggC8fglBRL4AIEAIggCDwclBRL4AIEAIggCPwdJBfv4fwAAIggCPwdJBRL4fwAAIggCPwcjBhL4fwAAIggCPwcjBvv4fwAAIggCwfhJBRL4gQAAIggCwfhJBfv4gQAAIggCwfgjBvv4gQAAIggCwfgjBhL4gQAAIggC8fhJBR/5AAB/IggCDwdJBR/5AAB/IggCDwcjBh/5AAB/IggC8fgjBh/5AAB/IggCDwdJBe73AACBIggC8fhJBe73AACBIggC8fgjBu73AACBIggCDwcjBu73AACBIggCDwclBRL4S5oAIggCPwdJBRL4S5oAIggCPwdJBfv4S5oAIggCDwclBfv4S5oAIggCDwclBfv4AKZaIggCDwdJBR/5AKZaIggC8fhJBR/5AKZaIggC8fglBfv4AKZaIggCPwcjBvv4SwBmIggCDwcjBh/5SwBmIggCDwdJBR/5SwBmIggCPwdJBfv4SwBmIggC8fglBRL4AKamIggC8fhJBe73AKamIggCDwdJBe73AKamIggCDwclBRL4AKamIggCPwdJBRL4SwCaIggCDwdJBe73SwCaIggCDwcjBu73SwCaIggCPwcjBhL4SwCaIggC8fglBfv4tZoAIggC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jwHJBrUHAH8AThcEywPyBbUHAIEAThcEjwHyBbUHAIEAThcEjwHyBVv3AIEAThcEywPyBVv3AIEAThcE9AMQBrUHfwAAThcE9AMQBlv3fwAAThcE9AOrBlv3fwAAThcE9AOrBrUHfwAAThcEZwEQBlv3gQAAThcEZwEQBrUHgQAAThcEZwGrBrUHgQAAThcEZwGrBlv3gQAAThcEjwEQBtMHAAB/ThcEywMQBtMHAAB/ThcEywOrBtMHAAB/ThcEjwGrBtMHAAB/ThcEywMQBj33AACBThcEjwEQBj33AACBThcEjwGrBj33AACBThcEywOrBj33AACBThcEywPyBVv3S5oAThcE9AMQBlv3S5oAThcE9AMQBrUHS5oAThcEywPyBbUHS5oAThcEywPyBbUHAKZaThcEywMQBtMHAKZaThcEjwEQBtMHAKZaThcEjwHyBbUHAKZaThcE9AOrBrUHSwBmThcEywOrBtMHSwBmThcEywMQBtMHSwBmThcE9AMQBrUHSwBmThcEjwHyBVv3AKamThcEjwEQBj33AKamThcEywMQBj33AKamThcEywPyBVv3AKamThcE9AMQBlv3SwCaThcEywMQBj33SwCaThcEywOrBj33SwCaThcE9AOrBlv3SwCaThcEjwHyBbUHtZoAThcEZwEQBrUHtZoAThcEZwEQBlv3tZoAThcEjwHyBVv3tZoAThcEZwGrBlv3tQCaThcEjwGrBj33tQCaThcEjwEQBj33tQCaThcEZwEQBlv3tQCaThcEZwEQBrUHtQBmThcEjwEQBtMHtQBmThcEjwGrBtMHtQBmThcEZwGrBrUHtQBmThcEywPJBrUHS2YAThcE9AOrBrUHS2YAThcE9AOrBlv3S2YAThcEywPJBlv3S2YAThcEjwHJBrUHAFpaThcEjwGrBtMHAFpaThcEywOrBtMHAFpaThcEywPJBrUHAFpaThcEywPJBlv3AFqmThcEywOrBj33AFqmThcEjwGrBj33AFqmThcEjwHJBlv3AFqmThcEjwHJBlv3tWYAThcEZwGrBlv3tWYAThcEZwGrBrUHtWYAThcEjwHJBrUHtWYAThcEywPyBbUHO7BQThcE9AMQBrUHO7BQThcEywMQBtMHO7BQThcEywPyBVv3O7CwThcEywMQBj33O7CwThcE9AMQBlv3O7CwThcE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fQWbBOwFS5sSThcEfQXUBocSALdoThcEfQX+BqQSALdoThcEtgT+BqQSALdoThcEtgTUBocSALdoThcEfQWXB4kSSxJlThcEfQX+BqQSSxJlThcErgX4BoESSxJlThcErgWRB2YSSxJlThcEtgSbBOwFAJi3ThcEtgS4BMIFAJi3ThcEfQW4BMIFAJi3ThcEfQWbBOwFAJi3ThcErgW/BOYFS+6bThcEfQW4BMIFS+6bThcEfQVSBacFS+6bThcErgVYBcsFS+6bThcEtgTUBocStZsSThcEhgT4BoEStZsSThcEhgS/BOYFtZsSThcEtgSbBOwFtZsSThcEtgRSBacFte6bThcEtgS4BMIFte6bThcEhgS/BOYFte6bThcEhgRYBcsFte6bThcEhgT4BoEStRJlThcEtgT+BqQStRJlThcEtgSXB4kStRJlThcEhgSRB2YStRJlThcErgWRB2YSS2XuThcErgVYBcsFS2XuThcEfQV7BcQFS2XuThcEfQW0B2ASS2XuThcEtgS0B2ASAGhJThcEtgSXB4kSAGhJThcEfQWXB4kSAGhJThcEfQW0B2ASAGhJThcEfQV7BcQFAEmYThcEfQVSBacFAEmYThcEtgRSBacFAEmYThcEtgR7BcQFAEmYThcEtgR7BcQFtWXuThcEhgRYBcsFtWXuThcEhgSRB2YStWXuThcEtgS0B2AStWXuThcEfQXUBocSO79cThcErgX4BoESO79cThcEfQX+BqQSO79cThcEfQWbBOwFO6S/ThcEfQW4BMIFO6S/ThcErgW/BOYFO6S/ThcEtgSbBOwFxaS/ThcEhgS/BOYFxaS/ThcEtgS4BMIFxaS/ThcEtgTUBocSxb9cThcEtgT+BqQSxb9cThcEhgT4BoESxb9cThcEfQW0B2ASO1xBThcEfQWXB4kSO1xBThcErgWRB2YSO1xBThcEfQV7BcQFO0GkThcErgVYBcsFO0GkThcEfQVSBacFO0GkThcEtgR7BcQFxUGkThcEtgRSBacFxUGkThcEhgRYBcsFxUGkThcEtgS0B2ASxVxBThcEhgSRB2YSxVxBThcEtgSXB4kSxVxBThcESvu0B2ASAH3qThcESvt7BcQFAH3qThcEg/p7BcQFAH3qThcEg/q0B2ASAH3qThcESvvUBocSAIMWThcEg/rUBocSAIMWThcEg/qbBOwFAIMWThcESvubBOwFAIMWThcEevv4BoESfwAAThcEevu/BOYFfwAAThcEevtYBcsFfwAAThcEevuRB2YSfwAAThcEUvr4BoESgQAAThcEUvqRB2YSgQAAThcEUvpYBcsFgQAAThcEUvq/BOYFgQAAThcEg/r+BqQSABZ9ThcESvv+BqQSABZ9ThcESvuXB4kSABZ9ThcEg/qXB4kSABZ9ThcESvu4BMIFAOqDThcEg/q4BMIFAOqDThcEg/pSBacFAOqDThcESvtSBacFAOqDThcEevu/BOYFS5sSThcEevv4BoESS5sSThcESvvUBocSS5sSThcESvubBOwFS5sSThcESvvUBocSALdoThcESvv+BqQSALdoThcEg/r+BqQSALdoThcEg/rUBocSALdoThcESvuXB4kSSxJlThcESvv+BqQSSxJlThcEevv4BoESSxJlThcEevuRB2YSSxJlThcEg/qbBOwFAJi3ThcEg/q4BMIFAJi3ThcESvu4BMIFAJi3ThcESvubBOwFAJi3ThcEevu/BOYFS+6bThcESvu4BMIFS+6bThcESvtSBacFS+6bThcEevtYBcsFS+6bThcEg/rUBocStZsSThcEUvr4BoEStZsSThcEUvq/BOYFtZsSThcEg/qbBOwFtZsSThcEg/pSBacFte6bThcEg/q4BMIFte6bThcEUvq/BOYFte6bThcEUvpYBcsFte6bThcEUvr4BoEStRJlThcEg/r+BqQStRJlThcEg/qXB4kStRJlThcEUvqRB2YStRJlThcEevuRB2YSS2XuThcEevtYBcsFS2XuThcESvt7BcQFS2XuThcESvu0B2ASS2XuThcEg/q0B2ASAGhJThcEg/qXB4kSAGhJThcESvuXB4kSAGhJThcESvu0B2ASAGhJThcESvt7BcQFAEmYThcESvtSBacFAEmYThcEg/pSBacFAEmYThcEg/p7BcQFAEmYThcEg/p7BcQFtWXuThcEUvpYBcsFtWXuThcEUvqRB2YStWXuThcEg/q0B2AStWXuThcESvvUBocSO79cThcEevv4BoESO79cThcESvv+BqQSO79cThcESvubBOwFO6S/ThcESvu4BMIFO6S/ThcEevu/BOYFO6S/ThcEg/qbBOwFxaS/ThcEUvq/BOYFxaS/ThcEg/q4BMIFxaS/ThcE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VQcpC6cHAAB/ThcEgwYpC6cHAAB/ThcEVQfNBb0GAACBThcEgwbNBb0GAACBThcEgwYpC70GAACBThcEVQcpC70GAACBThcEVQepBeEGS5oAThcEhgfNBeEGS5oAThcEhgfNBYMHS5oAThcEVQepBYMHS5oAThcEVQepBYMHAKZaThcEVQfNBacHAKZaThcEgwbNBacHAKZaThcEgwapBYMHAKZaThcEhgcpC4MHSwBmThcEVQcpC6cHSwBmThcEVQfNBacHSwBmThcEhgfNBYMHSwBmThcEgwapBeEGAKamThcEgwbNBb0GAKamThcEVQfNBb0GAKamThcEVQepBeEGAKamThcEhgfNBeEGSwCaThcEVQfNBb0GSwCaThcEVQcpC70GSwCaThcEhgcpC+EGSwCaThcEgwapBYMHtZoAThcEUgbNBYMHtZoAThcEUgbNBeEGtZoAThcEgwapBeEGtZoAThcEUgYpC+EGtQCaThcEgwYpC70GtQCaThcEgwbNBb0GtQCaThcEUgbNBeEGtQCaThcEUgbNBYMHtQBmThcEgwbNBacHtQBmThcEgwYpC6cHtQBmThcEUgYpC4MHtQBmThcEVQdNC4MHS2YAThcEhgcpC4MHS2YAThcEhgcpC+EGS2YAThcEVQdNC+EGS2YAThcEgwZNC4MHAFpaThcEgwYpC6cHAFpaThcEVQcpC6cHAFpaThcEVQdNC4MHAFpaThcEVQdNC+EGAFqmThcEVQcpC70GAFqmThcEgwYpC70GAFqmThcEgwZNC+EGAFqmThcEgwZNC+EGtWYAThcEUgYpC+EGtWYAThcEUgYpC4MHtWYAThcEgwZNC4MHtWYAThcEVQepBYMHO7BQThcEhgfNBYMHO7BQThcEVQfNBacHO7BQThcEVQepBeEGO7CwThcEVQfNBb0GO7CwThcEhgfNBeEGO7CwThcEgwapBeEGxbCwThcEUgbNBeEGxbCwThcEgwbNBb0GxbCwThcEgwapBYMHxbBQThcEgwbNBacHxbBQThcEUgbNBYMHxbBQThcEVQdNC4MHO1BQThcEVQcpC6cHO1BQThcEhgcpC4MHO1BQThcEVQdNC+EGO1CwThcEhgcpC+EGO1CwThcEVQcpC70GO1CwThcEgwZNC+EGxVCwThcEgwYpC70GxVCwThcEUgYpC+EGxVCwThcEgwZNC4MHxVBQThcEUgYpC4MHxVBQThcEgwYpC6cHxVBQThcEVQdNC1z4AH8AThcEVQdNC7v3AH8AThcEgwZNC7v3AH8AThcEgwZNC1z4AH8AThcEVQepBVz4AIEAThcEgwapBVz4AIEAThcEgwapBbv3AIEAThcEVQepBbv3AIEAThcEhgfNBVz4fwAAThcEhgfNBbv3fwAAThcEhgcpC7v3fwAAThcEhgcpC1z4fwAAThcEUgbNBbv3gQAAThcEUgbNBVz4gQAAThcEUgYpC1z4gQAAThcEUgYpC7v3gQAAThcEgwbNBYD4AAB/ThcEVQfNBYD4AAB/ThcEVQcpC4D4AAB/ThcEgwYpC4D4AAB/ThcEVQfNBZf3AACBThcEgwbNBZf3AACBThcEgwYpC5f3AACBThcEVQcpC5f3AACBThcEVQepBbv3S5oAThcEhgfNBbv3S5oAThcEhgfNBVz4S5oAThcEVQepBVz4S5oAThcEVQepBVz4AKZaThcEVQfNBYD4AKZaThcEgwbNBYD4AKZaThcEgwapBVz4AKZaThcEhgcpC1z4SwBmThcEVQcpC4D4SwBmThcEVQfNBYD4SwBmThcEhgfNBVz4SwBmThcEgwapBbv3AKamThcEgwbNBZf3AKamThcEVQfNBZf3AKamThcEVQepBbv3AKamThcEhgfNBbv3SwCaThcEVQfNBZf3SwCaThcEVQcpC5f3SwCaThcEhgcpC7v3SwCaThcEgwapBVz4tZoAThcEUgbNBVz4tZoAThcEUgbNBbv3tZoAThcEgwapBbv3tZoAThcEUgYpC7v3tQCaThcEgwYpC5f3tQCaThcEgwbNBZf3tQCaThcEUgbNBbv3tQCaThcEUgbNBVz4tQBmThcEgwbNBYD4tQBmThcEgwYpC4D4tQBmThcEUgYpC1z4tQBmThcEVQdNC1z4S2YAThcEhgcpC1z4S2YAThcEhgcpC7v3S2YAThcEVQdNC7v3S2YAThcEgwZNC1z4AFpaThcEgwYpC4D4AFpaThcEVQcpC4D4AFpaThcEVQdNC1z4AFpaThcEVQdNC7v3AFqmThcEVQcpC5f3AFqmThcEgwYpC5f3AFqmThcEgwZNC7v3AFqmThcEgwZNC7v3tWYAThcEUgYpC7v3tWYAThcEUgYpC1z4tWYAThcEgwZNC1z4tWYAThcEVQepBVz4O7BQThcEhgfNBVz4O7BQThcEVQfNBYD4O7BQThcEVQepBbv3O7CwThcEVQfNBZf3O7CwThcEhgfNBbv3O7CwThcEgwapBbv3xbCwThcEUgbNBbv3xbCwThcEgwbNBZf3xbCwThcEgwapBVz4xbBQThcEgwbNBYD4xbBQThcEUgbNBVz4xbBQThcEVQdNC1z4O1BQThcEVQcpC4D4O1BQThcEhgcpC1z4O1BQThcEVQdNC7v3O1CwThcEhgcpC7v3O1CwThcEVQcpC5f3O1CwThcEgwZNC7v3xVCwThcEgwYpC5f3xVCwThcEUgYpC7v3xVCwThcEgwZNC1z4xVBQThcEUgYpC1z4xVBQThcEgwYpC4D4xVBQThcEfflNC4MHAH8AThcEfflNC+EGAH8AThcEq/hNC+EGAH8AThcEq/hNC4MHAH8AThcEffmpBYMHAIEAThcEq/ipBYMHAIEAThcEq/ipBeEGAIEAThcEffmpBeEGAIEAThcErvnNBYMHfwAAThcErvnNBeEGfwAAThcErvkpC+EGfwAAThcErvkpC4MHfwAAThcEevjNBeEGgQAAThcEevjNBYMHgQAAThcEevgpC4MHgQAAThcEevgpC+EGgQAAThcEq/jNBacHAAB/ThcEffnNBacHAAB/ThcEffkpC6cHAAB/ThcEq/gpC6cHAAB/ThcEffnNBb0GAACBThcEq/jNBb0GAACBThcEq/gpC70GAACBThcEffkpC70GAACBThcEffmpBeEGS5oAThcErvnNBeEGS5oAThcErvnNBYMHS5oAThcEffmpBYMHS5oAThcEffmpBYMHAKZaThcEffnNBacHAKZaThcEq/jNBacHAKZaThcEq/ipBYMHAKZaThcErvkpC4MHSwBmThcEffkpC6cHSwBmThcEffnNBacHSwBmThcErvnNBYMHSwBmThcEq/ipBeEGAKamThcEq/jNBb0GAKamThcEffnNBb0GAKamThcEffmpBeEGAKamThcErvnNBeEGSwCaThcEffnNBb0GSwCaThcEffkpC70GSwCaThcErvkpC+EGSwCaThcEq/ipBYMHtZoAThcEevjNBYMHtZoAThcEevjNBeEGtZoAThcEq/ipBeEGtZoAThcEevgpC+EGtQCaThcEq/gpC70GtQCaThcEq/jNBb0GtQCaThcEevjNBeEGtQCaThcEevjNBYMHtQBmThcEq/jNBacHtQBmThcEq/gpC6cHtQBmThcEevgpC4MHtQBmThcEfflNC4MHS2YAThcErvkpC4MHS2YAThcErvkpC+EGS2YAThcEfflNC+EGS2YAThcEq/hNC4MHAFpaThcEq/gpC6cHAFpaThcEffkpC6cHAFpaThcEfflNC4MHAFpaThcEfflNC+EGAFqmThcEffkpC70GAFqmThcEq/gpC70GAFqmThcEq/hNC+EGAFqmThcEq/hNC+EGtWYAThcEevgpC+EGtWYAThcEevgpC4MHtWYAThcEq/hNC4MHtWYAThcEffmpBYMHO7BQThcErvnNBYMHO7BQThcEffnNBacHO7BQThcEffmpBeEGO7CwThcEffnNBb0GO7CwThcErvnNBeEGO7CwThcEq/ipBeEGxbCwThcEevjNBeEGxbCwThcEq/jNBb0GxbCwThcEq/ipBYMHxbBQThcEq/jNBacHxbBQThcEevjNBYMHxbBQThcEfflNC4MHO1BQThcEffkpC6cHO1BQThcErvkpC4MHO1BQThcEfflNC+EGO1CwThcErvkpC+EGO1CwThcEffkpC70GO1CwThcEq/hNC+EGxVCwThcEq/gpC70GxVCwThcEevgpC+EGxVCwThcEq/hNC4MHxVBQThcEevgpC4MHxVBQThcEq/gpC6cHxVBQThcEfflNC1z4AH8AThcEfflNC7v3AH8AThcEq/hNC7v3AH8AThcEq/hNC1z4AH8AThcEffmpBVz4AIEAThcEq/ipBVz4AIEAThcEq/ipBbv3AIEAThcEffmpBbv3AIEAThcErvnNBVz4fwAAThcErvnNBbv3fwAAThcErvkpC7v3fwAAThcErvkpC1z4fwAAThcEevjNBbv3gQAAThcEevjNBVz4gQAAThcEevgpC1z4gQAAThcEevgpC7v3gQAAThcEq/jNBYD4AAB/ThcEffnNBYD4AAB/ThcEffkpC4D4AAB/ThcEq/gpC4D4AAB/ThcEffnNBZf3AACBThcEq/jNBZf3AACBThcEq/gpC5f3AACBThcEffkpC5f3AACBThcEffmpBbv3S5oAThcErvnNBbv3S5oAThcErvnNBVz4S5oAThcEffmpBVz4S5oAThcEffmpBVz4AKZaThcEffnNBYD4AKZaThcEq/jNBYD4AKZaThcEq/ipBVz4AKZaThcErvkpC1z4SwBmThcEffkpC4D4SwBmThcEffnNBYD4SwBmThcErvnNBVz4SwBmThcEq/ipBbv3AKamThcEq/jNBZf3AKamThcEffnNBZf3AKamThcEffmpBbv3AKamThcErvnNBbv3SwCaThcEffnNBZf3SwCaThcEffkpC5f3SwCaThcErvkpC7v3SwCaThcEq/ipBVz4tZoAThcEevjNBVz4tZoAThcEevjNBbv3tZoAThcEq/ipBbv3tZoAThcEevgpC7v3tQCaThcEq/gpC5f3tQCaThcEq/jNBZf3tQCaThcEevjNBbv3tQCaThcEevjNBVz4tQBmThcEq/jNBYD4tQBmThcEq/gpC4D4tQBmThcEevgpC1z4tQBmThcEfflNC1z4S2YAThcErvkpC1z4S2YAThcErvkpC7v3S2YAThcEfflNC7v3S2YAThcEq/hNC1z4AFpaThcEq/gpC4D4AFpaThcEffkpC4D4AFpaThcEfflNC1z4AFpaThcEfflNC7v3AFqmThcEffkpC5f3AFqmThcEq/gpC5f3AFqmThcEq/hNC7v3AFqmThcEq/hNC7v3tWYAThcEevgpC7v3tWYAThcEevgpC1z4tWYAThcEq/hNC1z4tWYAThcEffmpBVz4O7BQThcErvnNBVz4O7BQThcEffnNBYD4O7BQThcEffmpBbv3O7CwThcEffnNBZf3O7CwThcErvnNBbv3O7CwThcEq/ipBbv3xbCwThcEevjNBbv3xbCwThcEq/jNBZf3xbCwThcEq/ipBVz4xbBQThcEq/jNBYD4xbBQThcEevjNBVz4xbBQThcEfflNC1z4O1BQThcEffkpC4D4O1BQThcErvkpC1z4O1BQThcEfflNC7v3O1CwThcErvkpC7v3O1CwThcEffkpC5f3O1CwThcEq/hNC7v3xVCwThcEq/gpC5f3xVCwThcEevgpC7v3xVCwThcEq/hNC1z4xVBQThcEevgpC1z4xVBQThcEq/gpC4D4xVBQThcEqgX/BUUIAH8ACQIBqgX/BQj3AH8ACQIBigT/BQj3AH8ACQIBigT/BUUIAH8ACQIBqgWKBEUIAIEACQIBigSKBEUIAIEACQIBigSKBAj3AIEACQIBqgWKBAj3AIEACQIB2gWuBEUIfwAACQIB2gWuBAj3fwAACQIB2gXcBQj3fwAACQIB2gXcBUUIfwAACQIBWQSuBAj3gQAACQIBWQSuBEUIgQAACQIBWQTcBUUIgQAACQIBWQTcBQj3gQAACQIBigSuBGkIAAB/CQIBqgWuBGkIAAB/CQIBqgXcBWkIAAB/CQIBigTcBWkIAAB/CQIBqgWuBOT2AACBCQIBigSuBOT2AACBCQIBigTcBeT2AACBCQIBqgXcBeT2AACBCQIBqgWKBAj3S5oACQIB2gWuBAj3S5oACQIB2gWuBEUIS5oACQIBqgWKBEUIS5oACQIBqgWKBEUIAKZaCQIBqgWuBGkIAKZaCQIBigSuBGkIAKZaCQIBigSKBEUIAKZaCQIB2gXcBUUISwBmCQIBqgXcBWkISwBmCQIBqgWuBGkISwBmCQIB2gWuBEUISwBmCQIBigSKBAj3AKamCQIBigSuBOT2AKamCQIBqgWuBOT2AKamCQIBqgWKBAj3AKamCQIB2gWuBAj3SwCaCQIBqgWuBOT2SwCaCQIBqgXcBeT2SwCaCQIB2gXcBQj3SwCaCQIBigSKBEUItZoACQIBWQSuBEUItZoACQIBWQSuBAj3tZoACQIBigSKBAj3tZoACQIBWQTcBQj3tQCaCQIBigTcBeT2tQCaCQIBigSuBOT2tQCaCQIBWQSuBAj3tQCaCQIBWQSuBEUItQBmCQIBigSuBGkItQBmCQIBigTcBWkItQBmCQIBWQTcBUUItQBmCQIBqgX/BUUIS2YACQIB2gXcBUUIS2YACQIB2gXcBQj3S2YACQIBqgX/BQj3S2YACQIBigT/BUUIAFpaCQIBigTcBWkIAFpaCQIBqgXcBWkIAFpaCQIBqgX/BUUIAFpaCQIBqgX/BQj3AFqmCQIBqgXcBeT2AFqmCQIBigTcBeT2AFqmCQIBigT/BQj3AFqmCQIBigT/BQj3tWYACQIBWQTcBQj3tWYACQIBWQTcBUUItWYACQIBigT/BUUItWYACQIBqgWKBEUIO7BQCQIB2gWuBEUIO7BQCQIBqgWuBGkIO7BQCQIBqgWKBAj3O7CwCQIBqgWuBOT2O7CwCQIB2gWuBAj3O7CwCQIBigSKBAj3xbCwCQIBWQSuBAj3xbCwCQIBigSuBOT2xbCwCQIBigSKBEUIxbBQCQIBigSuBGkIxbBQCQIBWQSuBEUIxbBQCQIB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6Qg2BfAAfwAAAgMD6QjWBAoBfwAAAgMD6Qh2BPAAfwAAAgMD6QgwBKoAfwAAAgMD6QgXBEsAfwAAAgMD6QgwBOv/fwAAAgMDgAeDCqIHAH8AAgMDgAeDCsIGAH8AAgMDWAaDCsIGAH8AAgMDWAaDCqIHAH8AAgMDgAfcCaIHAIEAAgMDWAbcCaIHAIEAAgMDWAbcCcIGAIEAAgMDgAfcCcIGAIEAAgMDmAfuCaIHfwAAAgMDmAfuCcIGfwAAAgMDmAdxCsIGfwAAAgMDmAdxCqIHfwAAAgMDQAbuCcIGgQAAAgMDQAbuCaIHgQAAAgMDQAZxCqIHgQAAAgMDQAZxCsIGgQAAAgMDWAbuCbQHAAB/AgMDgAfuCbQHAAB/AgMDgAdxCrQHAAB/AgMDWAZxCrQHAAB/AgMDgAfuCbAGAACBAgMDWAbuCbAGAACBAgMDWAZxCrAGAACBAgMDgAdxCrAGAACBAgMDgAfcCcIGS5oAAgMDmAfuCcIGS5oAAgMDmAfuCaIHS5oAAgMDgAfcCaIHS5oAAgMDgAfcCaIHAKZaAgMDgAfuCbQHAKZaAgMDWAbuCbQHAKZaAgMDWAbcCaIHAKZaAgMDmAdxCqIHSwBmAgMDgAdxCrQHSwBmAgMDgAfuCbQHSwBmAgMDmAfuCaIHSwBmAgMDWAbcCcIGAKamAgMDWAbuCbAGAKamAgMDgAfuCbAGAKamAgMDgAfcCcIGAKamAgMDmAfuCcIGSwCaAgMDgAfuCbAGSwCaAgMDgAdxCrAGSwCaAgMDmAdxCsIGSwCaAgMDWAbcCaIHtZoAAgMDQAbuCaIHtZoAAgMDQAbuCcIGtZoAAgMDWAbcCcIGtZoAAgMDQAZxCsIGtQCaAgMDWAZxCrAGtQCaAgMDWAbuCbAGtQCaAgMDQAbuCcIGtQCaAgMDQAbuCaIHtQBmAgMDWAbuCbQHtQBmAgMDWAZxCrQHtQBmAgMDQAZxCqIHtQBmAgMDgAeDCqIHS2YAAgMDmAdxCqIHS2YAAgMDmAdxCsIGS2YAAgMDgAeDCsIGS2YAAgMDWAaDCqIHAFpaAgMDWAZxCrQHAFpaAgMDgAdxCrQHAFpaAgMDgAeDCqIHAFpaAgMDgAeDCsIGAFqmAgMDgAdxCrAGAFqmAgMDWAZxCrAGAFqmAgMDWAaDCsIGAFqmAgMDWAaDCsIGtWYAAgMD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Qfj+BwEHgQAARhwDgvidBwEHfwAARhwDgvjNB+0GfwAARhwDgvj+BwEHfwAARhwDgvgSCDIHfwAARhwDgvj+B2MHfwAARhwDgvjNB3cHfwAARhwDgvidB2MHfwAARhwDgviJBzIHfwAARhwDQfjNB8f3ADGLRhwDQfj+B9v3ADGLRhwDgvj+B9v3ADGLRhwDgvjNB8f3ADGLRhwDQfj+B9v3AHXPRhwDQfgSCAz4AHXPRhwDgvgSCAz4AHXPRhwDgvj+B9v3AHXPRhwDQfgSCAz4AHUxRhwDQfj+Bzz4AHUxRhwDgvj+Bzz4AHUxRhwDgvgSCAz4AHUxRhwDQfj+Bzz4ADF1RhwDQfjNB1H4ADF1RhwDgvjNB1H4ADF1RhwDgvj+Bzz4ADF1RhwDQfjNB1H4AM91RhwDQfidBzz4AM91RhwDgvidBzz4AM91RhwDgvjNB1H4AM91RhwDQfidBzz4AIsxRhwDQfiJBwz4AIsxRhwDgviJBwz4AIsxRhwDgvidBzz4AIsxRhwDQfiJBwz4AIvPRhwDQfidB9v3AIvPRhwDgvidB9v3AIvPRhwDgviJBwz4AIvPRhwDQfidB9v3AM+LRhwDQfjNB8f3AM+LRhwDgvjNB8f3AM+LRhwDgvidB9v3AM+LRhwDQfjNB8f3gQAARhwDQfidB9v3gQAARhwDQfiJBwz4gQAARhwDQfidBzz4gQAARhwDQfjNB1H4gQAARhwDQfj+Bzz4gQAARhwDQfgSCAz4gQAARhwDQfj+B9v3gQAARhwDgvidB9v3fwAARhwDgvjNB8f3fwAARhwDgvj+B9v3fwAARhwDgvgSCAz4fwAARhwDgvj+Bzz4fwAARhwDgvjNB1H4fwAARhwDgvidBzz4fwAARhwDgviJBwz4fwAARhwD", "AAABAAIAAAACAAMABAAFAAYABAAGAAcACAAJAAoACAAKAAsADAANAA4ADAAOAA8AEAARABIAEAASABMAFAAVABYAFAAWABcAGAAZABoAGAAaABsAHAAdAB4AHAAeAB8AIAAhACIAIAAiACMAJAAlACYAJAAmACcAKAApACoAKAAqACsALAAtAC4ALAAuAC8AMAAxADIAMAAyADMANAA1ADYANAA2ADcAOAA5ADoAOAA6ADsAPAA9AD4APAA+AD8AQABBAEIAQABCAEMARABFAEYARABGAEcASABJAEoASwBMAE0ATgBPAFAAUQBSAFMAVABVAFYAVwBYAFkAWgBbAFwAXQBeAF8AYABhAGIAYABiAGMAZABlAGYAZABmAGcAaABpAGoAaABqAGsAbABtAG4AbABuAG8AcABxAHIAcAByAHMAdAB1AHYAdAB2AHcAeAB5AHoAeAB6AHsAfAB9AH4AfAB+AH8AgACBAIIAgACCAIMAhACFAIYAhACGAIcAiACJAIoAiACKAIsAjACNAI4AjACOAI8AkACRAJIAkACSAJMAlACVAJYAlACWAJcAmACZAJoAmACaAJsAnACdAJ4AnACeAJ8AoAChAKIAoACiAKMApAClAKYApACmAKcAqACpAKoAqwCsAK0ArgCvALAAsQCyALMAtAC1ALYAtwC4ALkAugC7ALwAvQC+AL8AwADBAMIAwADCAMMAxADFAMYAxADGAMcAyADJAMoAyADKAMsAzADNAM4AzADOAM8A0ADRANIA0ADSANMA1ADVANYA1ADWANcA2ADZANoA2ADaANsA3ADdAN4A3ADeAN8A4ADhAOIA4ADiAOMA5ADlAOYA5ADmAOcA6ADpAOoA6ADqAOsA7ADtAO4A7ADuAO8A8ADxAPIA8ADyAPMA9AD1APYA9AD2APcA+AD5APoA+AD6APsA/AD9AP4A/AD+AP8AAAEBAQIBAAECAQMBBAEFAQYBBAEGAQcBCAEJAQoBCwEMAQ0BDgEPARABEQESARMBFAEVARYBFwEYARkBGgEbARwBHQEeAR8BIAEhASIBIAEiASMBJAElASYBJAEmAScBKAEpASoBKAEqASsBLAEtAS4BLAEuAS8BMAExATIBMAEyATMBNAE1ATYBNAE2ATcBOAE5AToBOAE6ATsBPAE9AT4BPAE+AT8BQAFBAUIBQAFCAUMBRAFFAUYBRAFGAUcBSAFJAUoBSAFKAUsBTAFNAU4BTAFOAU8BUAFRAVIBUAFSAVMBVAFVAVYBVAFWAVcBWAFZAVoBWAFaAVsBXAFdAV4BXAFeAV8BYAFhAWIBYAFiAWMBZAFlAWYBZAFmAWcBaAFpAWoBawFsAW0BbgFvAXABcQFyAXMBdAF1AXYBdwF4AXkBegF7AXwBfQF+AX8BgAGBAYIBgAGCAYMBhAGFAYYBhAGGAYcBiAGJAYoBiAGKAYsBjAGNAY4BjAGOAY8BkAGRAZIBkAGSAZMBlAGVAZYBlAGWAZcBmAGZAZoBmAGaAZsBnAGdAZ4BnAGeAZ8BoAGhAaIBoAGiAaMBpAGlAaYBpAGmAacBqAGpAaoBqAGqAasBrAGtAa4BrAGuAa8BsAGxAbIBsAGyAbMBtAG1AbYBtAG2AbcBuAG5AboBuAG6AbsBvAG9Ab4BvAG+Ab8BwAHBAcIBwAHCAcMBxAHFAcYBxAHGAccByAHJAcoBywHMAc0BzgHPAdAB0QHSAdMB1AHVAdYB1wHYAdkB2gHbAdwB3QHeAd8B4AHhAeIB4AHiAeMB5AHlAeYB5AHmAecB6AHpAeoB6AHqAesB7AHtAe4B7AHuAe8B8AHxAfIB8AHyAfMB9AH1AfYB9AH2AfcB+AH5AfoB+AH6AfsB/AH9Af4B/AH+Af8BAAIBAgICAAICAgMCBAIFAgYCBAIGAgcCCAIJAgoCCAIKAgsCDAINAg4CDAIOAg8CEAIRAhICEAISAhMCFAIVAhYCFAIWAhcCGAIZAhoCGAIaAhsCHAIdAh4CHAIeAh8CIAIhAiICIAIiAiMCJAIlAiYCJAImAicCKAIpAioCKwIsAi0CLgIvAjACMQIyAjMCNAI1AjYCNwI4AjkCOgI7AjwCPQI+Aj8CQAJBAkICQAJCAkMCRAJFAkYCRAJGAkcCSAJJAkoCSAJKAksCTAJNAk4CTAJOAk8CUAJRAlICUAJSAlMCVAJVAlYCVAJWAlcCWAJZAloCWAJaAlsCXAJdAl4CXAJeAl8CYAJhAmICYAJiAmMCZAJlAmYCZAJmAmcCaAJpAmoCaAJqAmsCbAJtAm4CbAJuAm8CcAJxAnICcAJyAnMCdAJ1AnYCdAJ2AncCeAJ5AnoCeAJ6AnsCfAJ9An4CfAJ+An8CgAKBAoICgAKCAoMChAKFAoYChAKGAocCiAKJAooCiwKMAo0CjgKPApACkQKSApMClAKVApYClwKYApkCmgKbApwCnQKeAp8CoAKhAqICoAKiAqMCpAKlAqYCpAKmAqcCqAKpAqoCqAKqAqsCrAKtAq4CrAKuAq8CsAKxArICsAKyArMCtAK1ArYCtAK2ArcCuAK5AroCuAK6ArsCvAK9Ar4CvAK+Ar8CwALBAsICwALCAsMCxALFAsYCxALGAscCyALJAsoCyALKAssCzALNAs4CzALOAs8C0ALRAtIC0ALSAtMC1ALVAtYC1ALWAtcC2ALZAtoC2ALaAtsC3ALdAt4C3ALeAt8C4ALhAuIC4ALiAuMC5ALlAuYC5ALmAucC6ALpAuoC6wLsAu0C7gLvAvAC8QLyAvMC9AL1AvYC9wL4AvkC+gL7AvwC/QL+Av8CAAMBAwIDAAMCAwMDBAMFAwYDBAMGAwcDCAMJAwoDCAMKAwsDDAMNAw4DDAMOAw8DEAMRAxIDEAMSAxMDFAMVAxYDFAMWAxcDGAMZAxoDGAMaAxsDHAMdAx4DHAMeAx8DIAMhAyIDIAMiAyMDJAMlAyYDJAMmAycDKAMpAyoDKAMqAysDLAMtAy4DLAMuAy8DMAMxAzIDMAMyAzMDNAM1AzYDNAM2AzcDOAM5AzoDOAM6AzsDPAM9Az4DPAM+Az8DQANBA0IDQANCA0MDRANFA0YDRANGA0cDSANJA0oDSwNMA00DTgNPA1ADUQNSA1MDVANVA1YDVwNYA1kDWgNbA1wDXQNeA18DYANhA2IDYANiA2MDZANlA2YDZANmA2cDaANpA2oDaANqA2sDbANtA24DbANuA28DcANxA3IDcANyA3MDdAN1A3YDdAN2A3cDeAN5A3oDeAN6A3sDfAN9A34DfAN+A38DgAOBA4IDgAOCA4MDhAOFA4YDhAOGA4cDiAOJA4oDiAOKA4sDjAONA44DjAOOA48DkAORA5IDkAOSA5MDlAOVA5YDlAOWA5cDmAOZA5oDmAOaA5sDnAOdA54DnAOeA58DoAOhA6IDoAOiA6MDpAOlA6YDpAOmA6cDqAOpA6oDqwOsA60DrgOvA7ADsQOyA7MDtAO1A7YDtwO4A7kDugO7A7wDvQO+A78DwAPBA8IDwAPCA8MDxAPFA8YDxAPGA8cDyAPJA8oDyAPKA8sDzAPNA84DzAPOA88D0APRA9ID0APSA9MD1APVA9YD1APWA9cD2APZA9oD2APaA9sD3APdA94D3APeA98D4APhA+ID4APiA+MD5APlA+YD5APmA+cD6APpA+oD6APqA+sD7APtA+4D7APuA+8D8APxA/ID8APyA/MD9AP1A/YD9AP2A/cD+AP5A/oD+AP6A/sD/AP9A/4D/AP+A/8DAAQBBAIEAAQCBAMEBAQFBAYEBAQGBAcECAQJBAoECwQMBA0EDgQPBBAEEQQSBBMEFAQVBBYEFwQYBBkEGgQbBBwEHQQeBB8EIAQhBCIEIAQiBCMEJAQlBCYEJAQmBCcEKAQpBCoEKAQqBCsELAQtBC4ELAQuBC8EMAQxBDIEMAQyBDMENAQ1BDYENAQ2BDcEOAQ5BDoEOAQ6BDsEPAQ9BD4EPAQ+BD8EQARBBEIEQARCBEMERARFBEYERARGBEcESARJBEoESARKBEsETARNBE4ETAROBE8EUARRBFIEUARSBFMEVARVBFYEVARWBFcEWARZBFoEWARaBFsEXARdBF4EXAReBF8EYARhBGIEYARiBGMEZARlBGYEZARmBGcEaARpBGoEawRsBG0EbgRvBHAEcQRyBHMEdAR1BHYEdwR4BHkEegR7BHwEfQR+BH8EgASBBIIEgASCBIMEhASFBIYEhASGBIcEiASJBIoEiASKBIsEjASNBI4EjASOBI8EkASRBJIEkASSBJMElASVBJYElASWBJcEmASZBJoEmASaBJsEnASdBJ4EnASeBJ8EoAShBKIEoASiBKMEpASlBKYEpASmBKcEqASpBKoEqASqBKsErAStBK4ErASuBK8EsASxBLIEsASyBLMEtAS1BLYEtAS2BLcEuAS5BLoEuAS6BLsEvAS9BL4EvAS+BL8EwATBBMIEwATCBMMExATFBMYExATGBMcEyATJBMoEywTMBM0EzgTPBNAE0QTSBNME1ATVBNYE1wTYBNkE2gTbBNwE3QTeBN8E4AThBOIE4ATiBOME5ATlBOYE5ATmBOcE6ATpBOoE6ATqBOsE7ATtBO4E7ATuBO8E8ATxBPIE8ATyBPME9AT1BPYE9AT2BPcE+AT5BPoE+AT6BPsE/AT9BP4E/AT+BP8EAAUBBQIFAAUCBQMFBAUFBQYFBAUGBQcFCAUJBQoFCAUKBQsFDAUNBQ4FDAUOBQ8FEAURBRIFEAUSBRMFFAUVBRYFFAUWBRcFGAUZBRoFGAUaBRsFHAUdBR4FHAUeBR8FIAUhBSIFIAUiBSMFJAUlBSYFJAUmBScFKAUpBSoFKwUsBS0FLgUvBTAFMQUyBTMFNAU1BTYFNwU4BTkFOgU7BTwFPQU+BT8FQAVBBUIFQAVCBUMFRAVFBUYFRAVGBUcFSAVJBUoFSAVKBUsFTAVNBU4FTAVOBU8FUAVRBVIFUAVSBVMFVAVVBVYFVAVWBVcFWAVZBVoFWAVaBVsFXAVdBV4FXAVeBV8FYAVhBWIFYAViBWMFZAVlBWYFZAVmBWcFaAVpBWoFaAVqBWsFbAVtBW4FbAVuBW8FcAVxBXIFcAVyBXMFdAV1BXYFdAV2BXcFeAV5BXoFeAV6BXsFfAV9BX4FfAV+BX8FgAWBBYIFgAWCBYMFhAWFBYYFhAWGBYcFiAWJBYoFiwWMBY0FjgWPBZAFkQWSBZMFlAWVBZYFlwWYBZkFmgWbBZwFnQWeBZ8FoAWhBaIFoAWiBaMFpAWlBaYFpAWmBacFqAWpBaoFqAWqBasFrAWtBa4FrAWuBa8FsAWxBbIFsAWyBbMFtAW1BbYFtAW2BbcFuAW5BboFuAW6BbsFvAW9Bb4FvAW+Bb8FwAXBBcIFwAXCBcMFxAXFBcYFxAXGBccFyAXJBcoFyAXKBcsFzAXNBc4FzAXOBc8F0AXRBdIF0AXSBdMF1AXVBdYF1AXWBdcF2AXZBdoF2AXaBdsF3AXdBd4F3AXeBd8F4AXhBeIF4AXiBeMF5AXlBeYF5AXmBecF6AXpBeoF6wXsBe0F7gXvBfAF8QXyBfMF9AX1BfYF9wX4BfkF+gX7BfwF/QX+Bf8FAAYBBgIGAAYCBgMGBAYFBgYGBAYGBgcGCAYJBgoGCAYKBgsGDAYNBg4GDAYOBg8GEAYRBhIGEAYSBhMGFAYVBhYGFAYWBhcGGAYZBhoGGAYaBhsGHAYdBh4GHAYeBh8GIAYhBiIGIAYiBiMGJAYlBiYGJAYmBicGKAYpBioGKAYqBisGLAYtBi4GLAYuBi8GMAYxBjIGMAYyBjMGNAY1BjYGNAY2BjcGOAY5BjoGOAY6BjsGPAY9Bj4GPAY+Bj8GQAZBBkIGQAZCBkMGRAZFBkYGRAZGBkcGSAZJBkoGSwZMBk0GTgZPBlAGUQZSBlMGVAZVBlYGVwZYBlkGWgZbBlwGXQZeBl8GYAZhBmIGYAZiBmMGZAZlBmYGZAZmBmcGaAZpBmoGaAZqBmsGbAZtBm4GbAZuBm8GcAZxBnIGcAZyBnMGdAZ1BnYGdAZ2BncGeAZ5BnoGeAZ6BnsGfAZ9Bn4GfAZ+Bn8GgAaBBoIGgAaCBoMGhAaFBoYGhAaGBocGiAaJBooGiAaKBosGjAaNBo4GjAaOBo8GkAaRBpIGkAaSBpMGlAaVBpYGlAaWBpcGmAaZBpoGmAaaBpsGnAadBp4GnAaeBp8GoAahBqIGoAaiBqMGpAalBqYGpAamBqcGqAapBqoGqwasBq0GrgavBrAGsQayBrMGtAa1BrYGtwa4BrkGuga7BrwGvQa+Br8GwAbBBsIGwAbCBsMGxAbFBsYGxAbGBscGyAbJBsoGyAbKBssGzAbNBs4GzAbOBs8G0AbRBtIG0AbSBtMG1AbVBtYG1AbWBtcG2AbZBtoG2AbaBtsG3AbdBt4G3AbeBt8G4AbhBuIG4AbiBuMG5AblBuYG5AbmBucG6AbpBuoG6AbqBusG7AbtBu4G7AbuBu8G8AbxBvIG8AbyBvMG9Ab1BvYG9Ab2BvcG+Ab5BvoG+Ab6BvsG/Ab9Bv4G/Ab+Bv8GAAcBBwIHAAcCBwMHBAcFBwYHBAcGBwcHCAcJBwoHCwcMBw0HDgcPBxAHEQcSBxMHFAcVBxYHFwcYBxkHGgcbBxwHHQceBx8HIAchByIHIAciByMHJAclByYHJAcmBycHKAcpByoHKAcqBysHLActBy4HLAcuBy8HMAcxBzIHMAcyBzMHNAc1BzYHNAc2BzcHOAc5BzoHOAc6BzsHPAc9Bz4HPAc+Bz8HQAdBB0IHQAdCB0MHRAdFB0YHRAdGB0cHSAdJB0oHSAdKB0sHTAdNB04HTAdOB08HUAdRB1IHUAdSB1MHVAdVB1YHVAdWB1cHWAdZB1oHWAdaB1sHXAddB14HXAdeB18HYAdhB2IHYAdiB2MHZAdlB2YHZAdmB2cHaAdpB2oHawdsB20HbgdvB3AHcQdyB3MHdAd1B3YHdwd4B3kHegd7B3wHfQd+B38HgAeBB4IHgAeCB4MHhAeFB4YHhAeGB4cHiAeJB4oHiAeKB4sHjAeNB44HjAeOB48HkAeRB5IHkAeSB5MHlAeVB5YHlAeWB5cHmAeZB5oHmAeaB5sHnAedB54HnAeeB58HoAehB6IHoAeiB6MHpAelB6YHpAemB6cHqAepB6oHqAeqB6sHrAetB64HrAeuB68HsAexB7IHsAeyB7MHtAe1B7YHtAe2B7cHuAe5B7oHuAe6B7sHvAe9B74HvAe+B78HwAfBB8IHwAfCB8MHxAfFB8YHxAfGB8cHyAfJB8oHywfMB80HzgfPB9AH0QfSB9MH1AfVB9YH1wfYB9kH2gfbB9wH3QfeB98H4AfhB+IH4AfiB+MH5AflB+YH5AfmB+cH6AfpB+oH6AfqB+sH7AftB+4H7AfuB+8H8AfxB/IH8AfyB/MH9Af1B/YH9Af2B/cH+Af5B/oH+Af6B/sH/Af9B/4H/Af+B/8HAAgBCAIIAAgCCAMIBAgFCAYIBAgGCAcICAgJCAoICAgKCAsIDAgNCA4IDAgOCA8IEAgRCBIIEAgSCBMIFAgVCBYIFAgWCBcIGAgZCBoIGAgaCBsIHAgdCB4IHAgeCB8IIAghCCIIIAgiCCMIJAglCCYIJAgmCCcIKAgpCCoIKwgsCC0ILggvCDAIMQgyCDMINAg1CDYINwg4CDkIOgg7CDwIPQg+CD8IQAhBCEIIQAhCCEMIRAhFCEYIRAhGCEcISAhJCEoISAhKCEsITAhNCE4ITAhOCE8IUAhRCFIIUAhSCFMIVAhVCFYIVAhWCFcIWAhZCFoIWAhaCFsIXAhdCF4IXAheCF8IYAhhCGIIYAhiCGMIZAhlCGYIZAhmCGcIaAhpCGoIaAhqCGsIbAhtCG4IbAhuCG8IcAhxCHIIcAhyCHMIdAh1CHYIdAh2CHcIeAh5CHoIeAh6CHsIfAh9CH4IfAh+CH8IgAiBCIIIgAiCCIMIhAiFCIYIhAiGCIcIiAiJCIoIiwiMCI0IjgiPCJAIkQiSCJMIlAiVCJYIlwiYCJkImgibCJwInQieCJ8IoAihCKIIoAiiCKMIoQikCKUIoQilCKIIpAimCKcIpAinCKUIpgioCKkIpgipCKcIqAiqCKsIqAirCKkIqgisCK0IqgitCKsIrAiuCK8IrAivCK0IrgiwCLEIrgixCK8IsAiyCLMIsAizCLEIsgi0CLUIsgi1CLMItAi2CLcItAi3CLUItgigCKMItgijCLcIuAi5CLoIuAi6CLsIuAi7CLwIuAi8CL0IuAi9CL4IuAi+CL8IuAi/CMAIuAjACMEIuAjBCMIIwgjDCLgIxAjFCMYIxAjGCMcIxAjHCMgIxAjICMkIxAjJCMoIxAjKCMsIxAjLCMwIxAjMCM0IxAjNCM4IzgjPCMQI0AjRCNII0AjSCNMI1AjVCNYI1AjWCNcI2AjZCNoI2AjaCNsI3AjdCN4I3AjeCN8I4AjhCOII4AjiCOMI5AjlCOYI5AjmCOcI6AjpCOoI6AjqCOsI7AjtCO4I7AjuCO8I8AjxCPII8AjyCPMI9Aj1CPYI9Aj2CPcI+Aj5CPoI+Aj6CPsI/Aj9CP4I/Aj+CP8IAAkBCQIJAAkCCQMJBAkFCQYJBAkGCQcJCAkJCQoJCAkKCQsJDAkNCQ4JDAkOCQ8JEAkRCRIJEAkSCRMJFAkVCRYJFAkWCRcJGAkZCRoJGwkcCR0JHgkfCSAJIQkiCSMJJAklCSYJJwkoCSkJKgkrCSwJLQkuCS8JMAkxCTIJMAkyCTMJNAk1CTYJNAk2CTcJOAk5CToJOAk6CTsJPAk9CT4JPAk+CT8JQAlBCUIJQAlCCUMJRAlFCUYJRAlGCUcJSAlJCUoJSAlKCUsJTAlNCU4JTAlOCU8JUAlRCVIJUAlSCVMJVAlVCVYJVAlWCVcJWAlZCVoJWAlaCVsJXAldCV4JXAleCV8JYAlhCWIJYAliCWMJZAllCWYJZAlmCWcJaAlpCWoJaAlqCWsJbAltCW4JbAluCW8JcAlxCXIJcAlyCXMJdAl1CXYJdAl2CXcJeAl5CXoJewl8CX0Jfgl/CYAJgQmCCYMJhAmFCYYJhwmICYkJigmLCYwJjQmOCY8JkAmRCZIJkAmSCZMJlAmVCZYJlAmWCZcJmAmZCZoJmAmaCZsJnAmdCZ4JnAmeCZ8JoAmhCaIJoAmiCaMJpAmlCaYJpAmmCacJqAmpCaoJqAmqCasJrAmtCa4JrAmuCa8JsAmxCbIJsAmyCbMJtAm1CbYJtAm2CbcJuAm5CboJuAm6CbsJvAm9Cb4JvAm+Cb8JwAnBCcIJwAnCCcMJxAnFCcYJxAnGCccJyAnJCcoJyAnKCcsJzAnNCc4JzAnOCc8J0AnRCdIJ0AnSCdMJ1AnVCdYJ1AnWCdcJ2AnZCdoJ2wncCd0J3gnfCeAJ4QniCeMJ5AnlCeYJ5wnoCekJ6gnrCewJ7QnuCe8J8AnxCfIJ8AnyCfMJ9An1CfYJ9An2CfcJ+An5CfoJ+An6CfsJ/An9Cf4J/An+Cf8JAAoBCgIKAAoCCgMKBAoFCgYKBAoGCgcKCAoJCgoKCAoKCgsKDAoNCg4KDAoOCg8KEAoRChIKEAoSChMKFAoVChYKFAoWChcKGAoZChoKGAoaChsKHAodCh4KHAoeCh8KIAohCiIKIAoiCiMKJAolCiYKJAomCicKKAopCioKKAoqCisKLAotCi4KLAouCi8KMAoxCjIKMAoyCjMKNAo1CjYKNAo2CjcKOAo5CjoKOwo8Cj0KPgo/CkAKQQpCCkMKRApFCkYKRwpICkkKSgpLCkwKTQpOCk8KUApRClIKUApSClMKVApVClYKVApWClcKWApZCloKWApaClsKXApdCl4KXApeCl8KYAphCmIKYApiCmMKZAplCmYKZApmCmcKaAppCmoKaApqCmsKbAptCm4KbApuCm8KcApxCnIKcApyCnMKcApzCnQKcAp0CnUKcAp1CnYKdgp3CnAKeAp5CnoKeAp6CnsKeAp7CnwKeAp8Cn0KeAp9Cn4Kfgp/CngKgAqBCoIKgAqCCoMKhAqFCoYKhAqGCocKiAqJCooKiAqKCosKjAqNCo4KjAqOCo8KkAqRCpIKkAqSCpMKlAqVCpYKlAqWCpcKmAqZCpoKmAqaCpsKnAqdCp4KnAqeCp8KoAqhCqIKoAqiCqMKoAqjCqQKoAqkCqUKoAqlCqYKpgqnCqAKqAqpCqoKqAqqCqsKqAqrCqwKqAqsCq0KqAqtCq4KrgqvCqgKsAqxCrIKsAqyCrMKtAq1CrYKtAq2CrcKuAq5CroKuAq6CrsKvAq9Cr4KvAq+Cr8KwArBCsIKwArCCsMKxArFCsYKxArGCscKyArJCsoKyArKCssKzArNCs4KzArOCs8K0ArRCtIK0ArSCtMK0ArTCtQK0ArUCtUK0ArVCtYK1grXCtAK2ArZCtoK2AraCtsK2ArbCtwK2ArcCt0K2ArdCt4K3grfCtgK4ArhCuIK4AriCuMK5ArlCuYK5ArmCucK6ArpCuoK6ArqCusK7ArtCu4K7AruCu8K8ArxCvIK8AryCvMK9Ar1CvYK9Ar2CvcK+Ar5CvoK+Ar6CvsK/Ar9Cv4K/Ar+Cv8KAAsBCwILAAsCCwMLAAsDCwQLAAsECwULAAsFCwYLBgsHCwALCAsJCwoLCAsKCwsLCAsLCwwLCAsMCw0LCAsNCw4LDgsPCwgL", [0, 0, 0]], Wheel_L: ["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sADDAjT8AEuZIggCUP9NAtb8ALVnIggCsABNAtb8ALVnIggCsADDAjT8fwAAIggCsABNAtb8fwAAIggCUP9NAtb8gQAAIggCUP/DAjT8gQAAIggCUP/MAz39AGe1IggCsADMAz39AGe1IggCUP8qA7P9AJlLIggCsAAqA7P9AJlLIggCsADMAz39fwAAIggCsAAqA7P9fwAAIggCUP/MAz39gQAAIggCUP8qA7P9gQAAIggCUP93BI3+AHnZIggCsAB3BI3+AHnZIggCsAC5A8r+AIcnIggCUP+5A8r+AIcnIggCsAB3BI3+fwAAIggCsAC5A8r+fwAAIggCUP+5A8r+gQAAIggCUP93BI3+gQAAIggCUP+yBAAAAH8AIggCsACyBAAAAH8AIggCUP/qAwAAAIEAIggCsADqAwAAAIEAIggCsACyBAAAfwAAIggCsADqAwAAfwAAIggCUP/qAwAAgQAAIggCUP+yBAAAgQAAIggCUP93BHMBAHknIggCsAB3BHMBAHknIggCUP+5AzYBAIfZIggCsAC5AzYBAIfZIggCsAB3BHMBfwAAIggCsAC5AzYBfwAAIggCUP93BHMBgQAAIggCUP+5AzYBgQAAIggCUP/MA8MCAGdLIggCsADMA8MCAGdLIggCUP8qA00CAJm1IggCsAAqA00CAJm1IggCsADMA8MCfwAAIggCsAAqA00CfwAAIggCUP/MA8MCgQAAIggCUP8qA00CgQAAIggCUP/DAswDAEtnIggCsADDAswDAEtnIggCUP9NAioDALWZIggCsABNAioDALWZIggCsADDAswDfwAAIggCsABNAioDfwAAIggCUP9NAioDgQAAIggCUP/DAswDgQAAIggCUP9zAXcEACd5IggCsABzAXcEACd5IggCUP82AbkDANmHIggCsAA2AbkDANmHIggCsABzAXcEfwAAIggCsAA2AbkDfwAAIggCUP82AbkDgQAAIggCUP9zAXcEgQAAIggCUP8AALIEAAB/IggCsAAAALIEAAB/IggCUP8AAOoDAACBIggCsAAAAOoDAACBIggCsAAAALIEfwAAIggCsAAAAOoDfwAAIggCUP8AAOoDgQAAIggCUP8AALIEgQAAIggCUP+N/ncEANl5IggCsACN/ncEANl5IggCUP/K/rkDACeHIggCsADK/rkDACeHIggCsACN/ncEfwAAIggCsADK/rkDfwAAIggCUP+N/ncEgQAAIggCUP/K/rkDgQAAIggCUP89/cwDALVnIggCsAA9/cwDALVnIggCUP+z/SoDAEuZIggCsACz/SoDAEuZIggCsAA9/cwDfwAAIggCsACz/SoDfwAAIggCUP89/cwDgQAAIggCUP+z/SoDgQAAIggCUP80/MMCAJlLIggCsAA0/MMCAJlLIggCUP/W/E0CAGe1IggCsADW/E0CAGe1IggCsAA0/MMCfwAAIggCsADW/E0CfwAAIggCUP80/MMCgQAAIggCUP/W/E0CgQAAIggCUP+J+3MBAIcnIggCsACJ+3MBAIcnIggCUP9H/DYBAHnZIggCsABH/DYBAHnZIggCsACJ+3MBfwAAIggCsABH/DYBfwAAIggCUP+J+3MBgQAAIggCUP9H/DYBgQAAIggCUP9O+wAAAIEAIggCsABO+wAAAIEAIggCUP8W/AAAAH8AIggCsAAW/AAAAH8AIggCsABO+wAAfwAAIggCsAAW/AAAfwAAIggCUP9O+wAAgQAAIggCUP8W/AAAgQAAIggCUP+J+43+AIfZIggCsACJ+43+AIfZIggCUP9H/Mr+AHknIggCsABH/Mr+AHknIggCsACJ+43+fwAAIggCsABH/Mr+fwAAIggCUP+J+43+gQAAIggCUP9H/Mr+gQAAIggCUP80/D39AJm1IggCsAA0/D39AJm1IggCUP/W/LP9AGdLIggCsADW/LP9AGdLIggCsAA0/D39fwAAIggCsADW/LP9fwAAIggCUP80/D39gQAAIggCUP/W/LP9gQAAIggCUP89/TT8ALWZIggCsAA9/TT8ALWZIggCUP+z/db8AEtnIggCsACz/db8AEtnIggCsAA9/TT8fwAAIggCsACz/db8fwAAIggCUP89/TT8gQAAIggCUP+z/db8gQAAIggCUP+N/on7ANmHIggCsACN/on7ANmHIggCUP/K/kf8ACd5IggCsADK/kf8ACd5IggCsACN/on7fwAAIggCsADK/kf8fwAAIggCUP+N/on7gQAAIggCUP/K/kf8gQAAIggCCf8AAPD+AACBCQIBCf+IABT/AECSCQIB9wCIABT/AECSCQIB9wAAAPD+AACBCQIBCf/sAHj/AG7ACQIB9wDsAHj/AG7ACQIBCf8QAQAAAH8ACQIB9wAQAQAAAH8ACQIBCf/sAIgAAG5ACQIB9wDsAIgAAG5ACQIBCf+IAOwAAEBuCQIB9wCIAOwAAEBuCQIBCf8AABABAAB/CQIB9wAAABABAAB/CQIBCf94/+wAAMBuCQIB9wB4/+wAAMBuCQIBCf8U/4gAAJJACQIB9wAU/4gAAJJACQIBCf/w/gAAAIEACQIB9wDw/gAAAIEACQIBCf8U/3j/AJLACQIB9wAU/3j/AJLACQIBCf94/xT/AMCSCQIB9wB4/xT/AMCSCQIBCf8AAPD+gQAACQIBCf94/xT/gQAACQIBCf8U/3j/gQAACQIBCf/w/gAAgQAACQIBCf8U/4gAgQAACQIBCf94/+wAgQAACQIBCf8AABABgQAACQIBCf+IAOwAgQAACQIBCf/sAIgAgQAACQIBCf8QAQAAgQAACQIBCf/sAHj/gQAACQIBCf+IABT/gQAACQIB9wB4/xT/fwAACQIB9wAAAPD+fwAACQIB9wCIABT/fwAACQIB9wDsAHj/fwAACQIB9wAQAQAAfwAACQIB9wDsAIgAfwAACQIB9wCIAOwAfwAACQIB9wAAABABfwAACQIB9wB4/+wAfwAACQIB9wAU/4gAfwAACQIB9wDw/gAAfwAACQIB9wAU/3j/fwAACQIBSwDKA5/+AHXPThcESwCoA0z+AHXPThcEtf+oA0z+AHXPThcEtf/KA5/+AHXPThcESwBY/LQBAIsxThcEtf9Y/LQBAIsxThcEtf82/GEBAIsxThcESwA2/GEBAIsxThcEXwBm/K4BfwAAThcEXwBE/FwBfwAAThcEXwCaA1L+fwAAThcEXwC8A6T+fwAAThcEof9m/K4BgQAAThcEof+8A6T+gQAAThcEof+aA1L+gQAAThcEof9E/FwBgQAAThcEtf9s/LwBADF1ThcESwBs/LwBADF1ThcESwDCA7L+ADF1ThcEtf/CA7L+ADF1ThcESwA+/E4BAM+LThcEtf8+/E4BAM+LThcEtf+UA0T+AM+LThcESwCUA0T+AM+LThcESwA2/GEBS6InThcEXwBE/FwBS6InThcEXwBm/K4BS6InThcESwBY/LQBS6InThcESwBY/LQBAM91ThcESwBs/LwBAM91ThcEtf9s/LwBAM91ThcEtf9Y/LQBAM91ThcESwDCA7L+SydeThcESwBs/LwBSydeThcEXwBm/K4BSydeThcEXwC8A6T+SydeThcEtf82/GEBAIvPThcEtf8+/E4BAIvPThcESwA+/E4BAIvPThcESwA2/GEBAIvPThcESwA+/E4BS9miThcESwCUA0T+S9miThcEXwCaA1L+S9miThcEXwBE/FwBS9miThcEof9m/K4BtaInThcEof9E/FwBtaInThcEtf82/GEBtaInThcEtf9Y/LQBtaInThcEof+aA1L+tdmiThcEtf+UA0T+tdmiThcEtf8+/E4BtdmiThcEof9E/FwBtdmiThcEof9m/K4BtSdeThcEtf9s/LwBtSdeThcEtf/CA7L+tSdeThcEof+8A6T+tSdeThcESwDKA5/+S17ZThcEXwC8A6T+S17ZThcEXwCaA1L+S17ZThcESwCoA0z+S17ZThcEtf/KA5/+AHUxThcEtf/CA7L+AHUxThcESwDCA7L+AHUxThcESwDKA5/+AHUxThcESwCoA0z+ADGLThcESwCUA0T+ADGLThcEtf+UA0T+ADGLThcEtf+oA0z+ADGLThcEof+aA1L+tV7ZThcEof+8A6T+tV7ZThcEtf/KA5/+tV7ZThcEtf+oA0z+tV7ZThcESwBY/LQBO9VoThcEXwBm/K4BO9VoThcESwBs/LwBO9VoThcESwA2/GEBO5jVThcESwA+/E4BO5jVThcEXwBE/FwBO5jVThcEtf82/GEBxZjVThcEof9E/FwBxZjVThcEtf8+/E4BxZjVThcEtf9Y/LQBxdVoThcEtf9s/LwBxdVoThcEof9m/K4BxdVoThcESwDKA5/+O2grThcESwDCA7L+O2grThcEXwC8A6T+O2grThcESwCoA0z+OyuYThcEXwCaA1L+OyuYThcESwCUA0T+OyuYThcEtf+oA0z+xSuYThcEtf+UA0T+xSuYThcEof+aA1L+xSuYThcEtf/KA5/+xWgrThcEof+8A6T+xWgrThcEtf/CA7L+xWgrThcESwC0AVj8ADGLThcESwBhATb8ADGLThcEtf9hATb8ADGLThcEtf+0AVj8ADGLThcESwCf/soDAM91ThcEtf+f/soDAM91ThcEtf9M/qgDAM91ThcESwBM/qgDAM91ThcEXwCk/rwDfwAAThcEXwBS/poDfwAAThcEXwBcAUT8fwAAThcEXwCuAWb8fwAAThcEof+k/rwDgQAAThcEof+uAWb8gQAAThcEof9cAUT8gQAAThcEof9S/poDgQAAThcEtf+y/sIDAHUxThcESwCy/sIDAHUxThcESwC8AWz8AHUxThcEtf+8AWz8AHUxThcESwBE/pQDAIvPThcEtf9E/pQDAIvPThcEtf9OAT78AIvPThcESwBOAT78AIvPThcESwBM/qgDS9leThcEXwBS/poDS9leThcEXwCk/rwDS9leThcESwCf/soDS9leThcESwCf/soDADF1ThcESwCy/sIDADF1ThcEtf+y/sIDADF1ThcEtf+f/soDADF1ThcESwC8AWz8S14nThcESwCy/sIDS14nThcEXwCk/rwDS14nThcEXwCuAWb8S14nThcEtf9M/qgDAIsxThcEtf9E/pQDAIsxThcESwBE/pQDAIsxThcESwBM/qgDAIsxThcESwBE/pQDS6LZThcESwBOAT78S6LZThcEXwBcAUT8S6LZThcEXwBS/poDS6LZThcEof+k/rwDtdleThcEof9S/poDtdleThcEtf9M/qgDtdleThcEtf+f/soDtdleThcEof9cAUT8taLZThcEtf9OAT78taLZThcEtf9E/pQDtaLZThcEof9S/poDtaLZThcEof+k/rwDtV4nThcEtf+y/sIDtV4nThcEtf+8AWz8tV4nThcEof+uAWb8tV4nThcESwC0AVj8SyeiThcEXwCuAWb8SyeiThcEXwBcAUT8SyeiThcESwBhATb8SyeiThcEtf+0AVj8AHXPThcEtf+8AWz8AHXPThcESwC8AWz8AHXPThcESwC0AVj8AHXPThcESwBhATb8AM+LThcESwBOAT78AM+LThcEtf9OAT78AM+LThcEtf9hATb8AM+LThcEof9cAUT8tSeiThcEof+uAWb8tSeiThcEtf+0AVj8tSeiThcEtf9hATb8tSeiThcESwCf/soDOytoThcEXwCk/rwDOytoThcESwCy/sIDOytoThcESwBM/qgDO5grThcESwBE/pQDO5grThcEXwBS/poDO5grThcEtf9M/qgDxZgrThcEof9S/poDxZgrThcEtf9E/pQDxZgrThcEtf+f/soDxStoThcEtf+y/sIDxStoThcEof+k/rwDxStoThcESwC0AVj8O2jVThcESwC8AWz8O2jVThcEXwCuAWb8O2jVThcESwBhATb8O9WYThcEXwBcAUT8O9WYThcESwBOAT78O9WYThcEtf9hATb8xdWYThcEtf9OAT78xdWYThcEof9cAUT8xdWYThcEtf+0AVj8xWjVThcEof+uAWb8xWjVThcEtf+8AWz8xWjVThcESwCf/jb8AM+LThcESwBM/lj8AM+LThcEtf9M/lj8AM+LThcEtf+f/jb8AM+LThcESwC0AagDADF1ThcEtf+0AagDADF1ThcEtf9hAcoDADF1ThcESwBhAcoDADF1ThcEXwCuAZoDfwAAThcEXwBcAbwDfwAAThcEXwBS/mb8fwAAThcEXwCk/kT8fwAAThcEof+uAZoDgQAAThcEof+k/kT8gQAAThcEof9S/mb8gQAAThcEof9cAbwDgQAAThcEtf+8AZQDAHXPThcESwC8AZQDAHXPThcESwCy/j78AHXPThcEtf+y/j78AHXPThcESwBOAcIDAIsxThcEtf9OAcIDAIsxThcEtf9E/mz8AIsxThcESwBE/mz8AIsxThcESwBhAcoDSydeThcEXwBcAbwDSydeThcEXwCuAZoDSydeThcESwC0AagDSydeThcESwC0AagDAHUxThcESwC8AZQDAHUxThcEtf+8AZQDAHUxThcEtf+0AagDAHUxThcESwCy/j78S17ZThcESwC8AZQDS17ZThcEXwCuAZoDS17ZThcEXwCk/kT8S17ZThcEtf9hAcoDAM91ThcEtf9OAcIDAM91ThcESwBOAcIDAM91ThcESwBhAcoDAM91ThcESwBOAcIDS6InThcESwBE/mz8S6InThcEXwBS/mb8S6InThcEXwBcAbwDS6InThcEof+uAZoDtSdeThcEof9cAbwDtSdeThcEtf9hAcoDtSdeThcEtf+0AagDtSdeThcEof9S/mb8taInThcEtf9E/mz8taInThcEtf9OAcIDtaInThcEof9cAbwDtaInThcEof+uAZoDtV7ZThcEtf+8AZQDtV7ZThcEtf+y/j78tV7ZThcEof+k/kT8tV7ZThcESwCf/jb8S9miThcEXwCk/kT8S9miThcEXwBS/mb8S9miThcESwBM/lj8S9miThcEtf+f/jb8ADGLThcEtf+y/j78ADGLThcESwCy/j78ADGLThcESwCf/jb8ADGLThcESwBM/lj8AIvPThcESwBE/mz8AIvPThcEtf9E/mz8AIvPThcEtf9M/lj8AIvPThcEof9S/mb8tdmiThcEof+k/kT8tdmiThcEtf+f/jb8tdmiThcEtf9M/lj8tdmiThcESwC0AagDO2grThcEXwCuAZoDO2grThcESwC8AZQDO2grThcESwBhAcoDO9VoThcESwBOAcIDO9VoThcEXwBcAbwDO9VoThcEtf9hAcoDxdVoThcEof9cAbwDxdVoThcEtf9OAcIDxdVoThcEtf+0AagDxWgrThcEtf+8AZQDxWgrThcEof+uAZoDxWgrThcESwCf/jb8OyuYThcESwCy/j78OyuYThcEXwCk/kT8OyuYThcESwBM/lj8O5jVThcEXwBS/mb8O5jVThcESwBE/mz8O5jVThcEtf9M/lj8xZjVThcEtf9E/mz8xZjVThcEof9S/mb8xZjVThcEtf+f/jb8xSuYThcEof+k/kT8xSuYThcEtf+y/j78xSuYThcESwBY/Ez+AIvPThcESwA2/J/+AIvPThcEtf82/J/+AIvPThcEtf9Y/Ez+AIvPThcESwDKA2EBAHUxThcEtf/KA2EBAHUxThcEtf+oA7QBAHUxThcESwCoA7QBAHUxThcEXwC8A1wBfwAAThcEXwCaA64BfwAAThcEXwBE/KT+fwAAThcEXwBm/FL+fwAAThcEof+8A1wBgQAAThcEof9m/FL+gQAAThcEof9E/KT+gQAAThcEof+aA64BgQAAThcEtf/CA04BADGLThcESwDCA04BADGLThcESwBs/ET+ADGLThcEtf9s/ET+ADGLThcESwCUA7wBAM91ThcEtf+UA7wBAM91ThcEtf8+/LL+AM91ThcESwA+/LL+AM91ThcESwCoA7QBS14nThcEXwCaA64BS14nThcEXwC8A1wBS14nThcESwDKA2EBS14nThcESwDKA2EBAHXPThcESwDCA04BAHXPThcEtf/CA04BAHXPThcEtf/KA2EBAHXPThcESwBs/ET+SyeiThcESwDCA04BSyeiThcEXwC8A1wBSyeiThcEXwBm/FL+SyeiThcEtf+oA7QBADF1ThcEtf+UA7wBADF1ThcESwCUA7wBADF1ThcESwCoA7QBADF1ThcESwCUA7wBS9leThcESwA+/LL+S9leThcEXwBE/KT+S9leThcEXwCaA64BS9leThcEof+8A1wBtV4nThcEof+aA64BtV4nThcEtf+oA7QBtV4nThcEtf/KA2EBtV4nThcEof9E/KT+tdleThcEtf8+/LL+tdleThcEtf+UA7wBtdleThcEof+aA64BtdleThcEof+8A1wBtSeiThcEtf/CA04BtSeiThcEtf9s/ET+tSeiThcEof9m/FL+tSeiThcESwBY/Ez+S6LZThcEXwBm/FL+S6LZThcEXwBE/KT+S6LZThcESwA2/J/+S6LZThcEtf9Y/Ez+AM+LThcEtf9s/ET+AM+LThcESwBs/ET+AM+LThcESwBY/Ez+AM+LThcESwA2/J/+AIsxThcESwA+/LL+AIsxThcEtf8+/LL+AIsxThcEtf82/J/+AIsxThcEof9E/KT+taLZThcEof9m/FL+taLZThcEtf9Y/Ez+taLZThcEtf82/J/+taLZThcESwDKA2EBO2jVThcEXwC8A1wBO2jVThcESwDCA04BO2jVThcESwCoA7QBOytoThcESwCUA7wBOytoThcEXwCaA64BOytoThcEtf+oA7QBxStoThcEof+aA64BxStoThcEtf+UA7wBxStoThcEtf/KA2EBxWjVThcEtf/CA04BxWjVThcEof+8A1wBxWjVThcESwBY/Ez+O9WYThcESwBs/ET+O9WYThcEXwBm/FL+O9WYThcESwA2/J/+O5grThcEXwBE/KT+O5grThcESwA+/LL+O5grThcEtf82/J/+xZgrThcEtf8+/LL+xZgrThcEof9E/KT+xZgrThcEtf9Y/Ez+xdWYThcEof9m/FL+xdWYThcEtf9s/ET+xdWYThcE", "AAABAAIAAAACAAMAAQAEAAUAAQAFAAIABAAGAAcABAAHAAUABgAIAAkABgAJAAcACAAKAAsACAALAAkACgAMAA0ACgANAAsADAAOAA8ADAAPAA0ADgAQABEADgARAA8AEAASABMAEAATABEAEgAUABUAEgAVABMAFAAWABcAFAAXABUAFgAAAAMAFgADABcAGAAZABoAGAAaABsAGAAbABwAGAAcAB0AGAAdAB4AGAAeAB8AGAAfACAAGAAgACEAGAAhACIAIgAjABgAJAAlACYAJAAmACcAJAAnACgAJAAoACkAJAApACoAJAAqACsAJAArACwAJAAsAC0AJAAtAC4ALgAvACQAMAAxADIAMAAyADMANAA1ADYANAA2ADcAOAA5ADoAOAA6ADsAPAA9AD4APAA+AD8AMQBAAEEAMQBBADIAQgA0ADcAQgA3AEMAOQBEAEUAOQBFADoAPwA+AEYAPwBGAEcAQABIAEkAQABJAEEAQgBDAEoAQgBKAEsARABMAE0ARABNAEUARwBGAE4ARwBOAE8ASABQAFEASABRAEkAUgBLAEoAUgBKAFMAVABVAE0AVABNAEwAVgBPAE4AVgBOAFcAUABYAFkAUABZAFEAWgBSAFMAWgBTAFsAXABdAFUAXABVAFQAXgBWAFcAXgBXAF8AWABgAGEAWABhAFkAYgBaAFsAYgBbAGMAXABkAGUAXABlAF0AXgBfAGYAXgBmAGcAYABoAGkAYABpAGEAagBiAGMAagBjAGsAZABsAG0AZABtAGUAbgBnAGYAbgBmAG8AcABxAGkAcABpAGgAcgBqAGsAcgBrAHMAdAB1AG0AdABtAGwAdgBuAG8AdgBvAHcAcAB4AHkAcAB5AHEAegByAHMAegBzAHsAdAB8AH0AdAB9AHUAdgB3AH4AdgB+AH8AeACAAIEAeACBAHkAggB6AHsAggB7AIMAfACEAIUAfACFAH0AfwB+AIYAfwCGAIcAgACIAIkAgACJAIEAigCCAIMAigCDAIsAjACNAIUAjACFAIQAjgCHAIYAjgCGAI8AiACQAJEAiACRAIkAkgCKAIsAkgCLAJMAlACVAI0AlACNAIwAlgCOAI8AlgCPAJcAkACYAJkAkACZAJEAmgCSAJMAmgCTAJsAnACdAJUAnACVAJQAngCWAJcAngCXAJ8AmACgAKEAmAChAJkAogCaAJsAogCbAKMApAClAJ0ApACdAJwApgCeAJ8ApgCfAKcAoACoAKkAoACpAKEAqgCiAKMAqgCjAKsApACsAK0ApACtAKUArgCmAKcArgCnAK8AqACwALEAqACxAKkAsgCqAKsAsgCrALMArAC0ALUArAC1AK0ArgCvALYArgC2ALcAsAC4ALkAsAC5ALEAugCyALMAugCzALsAtAC8AL0AtAC9ALUAtwC2AL4AtwC+AL8AuADAAMEAuADBALkAwgC6ALsAwgC7AMMAvADEAMUAvADFAL0AvwC+AMYAvwDGAMcAwADIAMkAwADJAMEAygDCAMMAygDDAMsAzADNAMUAzADFAMQAzgDHAMYAzgDGAM8AyAAwADMAyAAzAMkANQDKAMsANQDLADYAOAA7AM0AOADNAMwAPADOAM8APADPAD0A0ADRANIA0ADSANMA1ADVANYA1ADWANcA2ADZANoA2ADaANsA3ADdAN4A3ADeAN8A0QDgAOEA0QDhANIA4gDUANcA4gDXAOMA2ADkAOUA2ADlANkA3ADfAOYA3ADmAOcA4ADoAOkA4ADpAOEA6gDiAOMA6gDjAOsA5ADsAO0A5ADtAOUA7gDnAOYA7gDmAO8A6ADwAPEA6ADxAOkA6gDrAPIA6gDyAPMA7AD0APUA7AD1AO0A7gDvAPYA7gD2APcA8AD4APkA8AD5APEA+gDzAPIA+gDyAPsA9AD8AP0A9AD9APUA9wD2AP4A9wD+AP8A+AAAAQEB+AABAfkAAgH6APsAAgH7AAMBBAEFAf0ABAH9APwABgH/AP4ABgH+AAcBAAEIAQkBAAEJAQEBCgECAQMBCgEDAQsBDAENAQUBDAEFAQQBDgEGAQcBDgEHAQ8BEAERAQkBEAEJAQgBEgEKAQsBEgELARMBDAEUARUBDAEVAQ0BDgEPARYBDgEWARcBEAEYARkBEAEZAREBGgESARMBGgETARsBFAEcAR0BFAEdARUBFwEWAR4BFwEeAR8BGAEgASEBGAEhARkBIgEaARsBIgEbASMBHAEkASUBHAElAR0BHwEeASYBHwEmAScBIAEoASkBIAEpASEBKgEiASMBKgEjASsBLAEtASUBLAElASQBLgEnASYBLgEmAS8BKAEwATEBKAExASkBMgEqASsBMgErATMBNAE1AS0BNAEtASwBNgEuAS8BNgEvATcBMAE4ATkBMAE5ATEBOgEyATMBOgEzATsBPAE9ATUBPAE1ATQBPgE2ATcBPgE3AT8BOAFAAUEBOAFBATkBQgE6ATsBQgE7AUMBRAFFAT0BRAE9ATwBRgE+AT8BRgE/AUcBQAFIAUkBQAFJAUEBSgFCAUMBSgFDAUsBTAFNAUUBTAFFAUQBTgFGAUcBTgFHAU8BSAFQAVEBSAFRAUkBUgFKAUsBUgFLAVMBTAFUAVUBTAFVAU0BVgFOAU8BVgFPAVcBUAFYAVkBUAFZAVEBWgFSAVMBWgFTAVsBXAFdAVUBXAFVAVQBXgFWAVcBXgFXAV8BWAFgAWEBWAFhAVkBYgFaAVsBYgFbAWMBXAFkAWUBXAFlAV0BZgFeAV8BZgFfAWcBYAFoAWkBYAFpAWEBagFiAWMBagFjAWsBbAFtAWUBbAFlAWQBbgFmAWcBbgFnAW8BaAHQANMAaAHTAGkB1QBqAWsB1QBrAdYAbAHbANoAbAHaAG0B3QBuAW8B3QBvAd4AcAFxAXIBcAFyAXMBcQF0AXUBcQF1AXIBdAF2AXcBdAF3AXUBdgF4AXkBdgF5AXcBegF7AXkBegF5AXgBegF8AX0BegF9AXsBfAF+AX8BfAF/AX0BfgGAAYEBfgGBAX8BgAGCAYMBgAGDAYEBggGEAYUBggGFAYMBhAGGAYcBhAGHAYUBhgFwAXMBhgFzAYcBiAGJAYoBiAGKAYsBiAGLAYwBiAGMAY0BiAGNAY4BiAGOAY8BiAGPAZABiAGQAZEBiAGRAZIBkgGTAYgBlAGVAZYBlAGWAZcBlAGXAZgBlAGYAZkBlAGZAZoBlAGaAZsBlAGbAZwBlAGcAZ0BlAGdAZ4BngGfAZQBoAGhAaIBoAGiAaMBpAGlAaYBpAGmAacBqAGpAaoBqAGqAasBrAGtAa4BrAGuAa8BsAGxAbIBsAGyAbMBtAG1AbYBtAG2AbcBuAG5AboBuAG6AbsBvAG9Ab4BvAG+Ab8BwAHBAcIBwAHCAcMBxAHFAcYBxAHGAccByAHJAcoByAHKAcsBzAHNAc4BzAHOAc8B0AHRAdIB0AHSAdMB1AHVAdYB1AHWAdcB2AHZAdoB2AHaAdsB3AHdAd4B3AHeAd8B4AHhAeIB4AHiAeMB5AHlAeYB5AHmAecB6AHpAeoB6wHsAe0B7gHvAfAB8QHyAfMB9AH1AfYB9wH4AfkB+gH7AfwB/QH+Af8BAAIBAgICAAICAgMCBAIFAgYCBAIGAgcCCAIJAgoCCAIKAgsCDAINAg4CDAIOAg8CEAIRAhICEAISAhMCFAIVAhYCFAIWAhcCGAIZAhoCGAIaAhsCHAIdAh4CHAIeAh8CIAIhAiICIAIiAiMCJAIlAiYCJAImAicCKAIpAioCKAIqAisCLAItAi4CLAIuAi8CMAIxAjICMAIyAjMCNAI1AjYCNAI2AjcCOAI5AjoCOAI6AjsCPAI9Aj4CPAI+Aj8CQAJBAkICQAJCAkMCRAJFAkYCRAJGAkcCSAJJAkoCSwJMAk0CTgJPAlACUQJSAlMCVAJVAlYCVwJYAlkCWgJbAlwCXQJeAl8CYAJhAmICYAJiAmMCZAJlAmYCZAJmAmcCaAJpAmoCaAJqAmsCbAJtAm4CbAJuAm8CcAJxAnICcAJyAnMCdAJ1AnYCdAJ2AncCeAJ5AnoCeAJ6AnsCfAJ9An4CfAJ+An8CgAKBAoICgAKCAoMChAKFAoYChAKGAocCiAKJAooCiAKKAosCjAKNAo4CjAKOAo8CkAKRApICkAKSApMClAKVApYClAKWApcCmAKZApoCmAKaApsCnAKdAp4CnAKeAp8CoAKhAqICoAKiAqMCpAKlAqYCpAKmAqcCqAKpAqoCqwKsAq0CrgKvArACsQKyArMCtAK1ArYCtwK4ArkCugK7ArwCvQK+Ar8CwALBAsICwALCAsMCxALFAsYCxALGAscCyALJAsoCyALKAssCzALNAs4CzALOAs8C0ALRAtIC0ALSAtMC1ALVAtYC1ALWAtcC2ALZAtoC2ALaAtsC3ALdAt4C3ALeAt8C4ALhAuIC4ALiAuMC5ALlAuYC5ALmAucC6ALpAuoC6ALqAusC7ALtAu4C7ALuAu8C8ALxAvIC8ALyAvMC9AL1AvYC9AL2AvcC+AL5AvoC+AL6AvsC/AL9Av4C/AL+Av8CAAMBAwIDAAMCAwMDBAMFAwYDBAMGAwcDCAMJAwoDCwMMAw0DDgMPAxADEQMSAxMDFAMVAxYDFwMYAxkDGgMbAxwDHQMeAx8D", [0.5078700113296509, 0.30222000330686566, 0.01825000027194619]], Wheel_R: ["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sADDAjT8AEuZIggCUP9NAtb8ALVnIggCsABNAtb8ALVnIggCsADDAjT8fwAAIggCsABNAtb8fwAAIggCUP9NAtb8gQAAIggCUP/DAjT8gQAAIggCUP/MAz39AGe1IggCsADMAz39AGe1IggCUP8qA7P9AJlLIggCsAAqA7P9AJlLIggCsADMAz39fwAAIggCsAAqA7P9fwAAIggCUP/MAz39gQAAIggCUP8qA7P9gQAAIggCUP93BI3+AHnZIggCsAB3BI3+AHnZIggCsAC5A8r+AIcnIggCUP+5A8r+AIcnIggCsAB3BI3+fwAAIggCsAC5A8r+fwAAIggCUP+5A8r+gQAAIggCUP93BI3+gQAAIggCUP+yBAAAAH8AIggCsACyBAAAAH8AIggCUP/qAwAAAIEAIggCsADqAwAAAIEAIggCsACyBAAAfwAAIggCsADqAwAAfwAAIggCUP/qAwAAgQAAIggCUP+yBAAAgQAAIggCUP93BHMBAHknIggCsAB3BHMBAHknIggCUP+5AzYBAIfZIggCsAC5AzYBAIfZIggCsAB3BHMBfwAAIggCsAC5AzYBfwAAIggCUP93BHMBgQAAIggCUP+5AzYBgQAAIggCUP/MA8MCAGdLIggCsADMA8MCAGdLIggCUP8qA00CAJm1IggCsAAqA00CAJm1IggCsADMA8MCfwAAIggCsAAqA00CfwAAIggCUP/MA8MCgQAAIggCUP8qA00CgQAAIggCUP/DAswDAEtnIggCsADDAswDAEtnIggCUP9NAioDALWZIggCsABNAioDALWZIggCsADDAswDfwAAIggCsABNAioDfwAAIggCUP9NAioDgQAAIggCUP/DAswDgQAAIggCUP9zAXcEACd5IggCsABzAXcEACd5IggCUP82AbkDANmHIggCsAA2AbkDANmHIggCsABzAXcEfwAAIggCsAA2AbkDfwAAIggCUP82AbkDgQAAIggCUP9zAXcEgQAAIggCUP8AALIEAAB/IggCsAAAALIEAAB/IggCUP8AAOoDAACBIggCsAAAAOoDAACBIggCsAAAALIEfwAAIggCsAAAAOoDfwAAIggCUP8AAOoDgQAAIggCUP8AALIEgQAAIggCUP+N/ncEANl5IggCsACN/ncEANl5IggCUP/K/rkDACeHIggCsADK/rkDACeHIggCsACN/ncEfwAAIggCsADK/rkDfwAAIggCUP+N/ncEgQAAIggCUP/K/rkDgQAAIggCUP89/cwDALVnIggCsAA9/cwDALVnIggCUP+z/SoDAEuZIggCsACz/SoDAEuZIggCsAA9/cwDfwAAIggCsACz/SoDfwAAIggCUP89/cwDgQAAIggCUP+z/SoDgQAAIggCUP80/MMCAJlLIggCsAA0/MMCAJlLIggCUP/W/E0CAGe1IggCsADW/E0CAGe1IggCsAA0/MMCfwAAIggCsADW/E0CfwAAIggCUP80/MMCgQAAIggCUP/W/E0CgQAAIggCUP+J+3MBAIcnIggCsACJ+3MBAIcnIggCUP9H/DYBAHnZIggCsABH/DYBAHnZIggCsACJ+3MBfwAAIggCsABH/DYBfwAAIggCUP+J+3MBgQAAIggCUP9H/DYBgQAAIggCUP9O+wAAAIEAIggCsABO+wAAAIEAIggCUP8W/AAAAH8AIggCsAAW/AAAAH8AIggCsABO+wAAfwAAIggCsAAW/AAAfwAAIggCUP9O+wAAgQAAIggCUP8W/AAAgQAAIggCUP+J+43+AIfZIggCsACJ+43+AIfZIggCUP9H/Mr+AHknIggCsABH/Mr+AHknIggCsACJ+43+fwAAIggCsABH/Mr+fwAAIggCUP+J+43+gQAAIggCUP9H/Mr+gQAAIggCUP80/D39AJm1IggCsAA0/D39AJm1IggCUP/W/LP9AGdLIggCsADW/LP9AGdLIggCsAA0/D39fwAAIggCsADW/LP9fwAAIggCUP80/D39gQAAIggCUP/W/LP9gQAAIggCUP89/TT8ALWZIggCsAA9/TT8ALWZIggCUP+z/db8AEtnIggCsACz/db8AEtnIggCsAA9/TT8fwAAIggCsACz/db8fwAAIggCUP89/TT8gQAAIggCUP+z/db8gQAAIggCUP+N/on7ANmHIggCsACN/on7ANmHIggCUP/K/kf8ACd5IggCsADK/kf8ACd5IggCsACN/on7fwAAIggCsADK/kf8fwAAIggCUP+N/on7gQAAIggCUP/K/kf8gQAAIggCCf8AAPD+AACBCQIBCf+IABT/AECSCQIB9wCIABT/AECSCQIB9wAAAPD+AACBCQIBCf/sAHj/AG7ACQIB9wDsAHj/AG7ACQIBCf8QAQAAAH8ACQIB9wAQAQAAAH8ACQIBCf/sAIgAAG5ACQIB9wDsAIgAAG5ACQIBCf+IAOwAAEBuCQIB9wCIAOwAAEBuCQIBCf8AABABAAB/CQIB9wAAABABAAB/CQIBCf94/+wAAMBuCQIB9wB4/+wAAMBuCQIBCf8U/4gAAJJACQIB9wAU/4gAAJJACQIBCf/w/gAAAIEACQIB9wDw/gAAAIEACQIBCf8U/3j/AJLACQIB9wAU/3j/AJLACQIBCf94/xT/AMCSCQIB9wB4/xT/AMCSCQIBCf8AAPD+gQAACQIBCf94/xT/gQAACQIBCf8U/3j/gQAACQIBCf/w/gAAgQAACQIBCf8U/4gAgQAACQIBCf94/+wAgQAACQIBCf8AABABgQAACQIBCf+IAOwAgQAACQIBCf/sAIgAgQAACQIBCf8QAQAAgQAACQIBCf/sAHj/gQAACQIBCf+IABT/gQAACQIB9wB4/xT/fwAACQIB9wAAAPD+fwAACQIB9wCIABT/fwAACQIB9wDsAHj/fwAACQIB9wAQAQAAfwAACQIB9wDsAIgAfwAACQIB9wCIAOwAfwAACQIB9wAAABABfwAACQIB9wB4/+wAfwAACQIB9wAU/4gAfwAACQIB9wDw/gAAfwAACQIB9wAU/3j/fwAACQIBSwDKA5/+AHXPThcESwCoA0z+AHXPThcEtf+oA0z+AHXPThcEtf/KA5/+AHXPThcESwBY/LQBAIsxThcEtf9Y/LQBAIsxThcEtf82/GEBAIsxThcESwA2/GEBAIsxThcEXwBm/K4BfwAAThcEXwBE/FwBfwAAThcEXwCaA1L+fwAAThcEXwC8A6T+fwAAThcEof9m/K4BgQAAThcEof+8A6T+gQAAThcEof+aA1L+gQAAThcEof9E/FwBgQAAThcEtf9s/LwBADF1ThcESwBs/LwBADF1ThcESwDCA7L+ADF1ThcEtf/CA7L+ADF1ThcESwA+/E4BAM+LThcEtf8+/E4BAM+LThcEtf+UA0T+AM+LThcESwCUA0T+AM+LThcESwA2/GEBS6InThcEXwBE/FwBS6InThcEXwBm/K4BS6InThcESwBY/LQBS6InThcESwBY/LQBAM91ThcESwBs/LwBAM91ThcEtf9s/LwBAM91ThcEtf9Y/LQBAM91ThcESwDCA7L+SydeThcESwBs/LwBSydeThcEXwBm/K4BSydeThcEXwC8A6T+SydeThcEtf82/GEBAIvPThcEtf8+/E4BAIvPThcESwA+/E4BAIvPThcESwA2/GEBAIvPThcESwA+/E4BS9miThcESwCUA0T+S9miThcEXwCaA1L+S9miThcEXwBE/FwBS9miThcEof9m/K4BtaInThcEof9E/FwBtaInThcEtf82/GEBtaInThcEtf9Y/LQBtaInThcEof+aA1L+tdmiThcEtf+UA0T+tdmiThcEtf8+/E4BtdmiThcEof9E/FwBtdmiThcEof9m/K4BtSdeThcEtf9s/LwBtSdeThcEtf/CA7L+tSdeThcEof+8A6T+tSdeThcESwDKA5/+S17ZThcEXwC8A6T+S17ZThcEXwCaA1L+S17ZThcESwCoA0z+S17ZThcEtf/KA5/+AHUxThcEtf/CA7L+AHUxThcESwDCA7L+AHUxThcESwDKA5/+AHUxThcESwCoA0z+ADGLThcESwCUA0T+ADGLThcEtf+UA0T+ADGLThcEtf+oA0z+ADGLThcEof+aA1L+tV7ZThcEof+8A6T+tV7ZThcEtf/KA5/+tV7ZThcEtf+oA0z+tV7ZThcESwBY/LQBO9VoThcEXwBm/K4BO9VoThcESwBs/LwBO9VoThcESwA2/GEBO5jVThcESwA+/E4BO5jVThcEXwBE/FwBO5jVThcEtf82/GEBxZjVThcEof9E/FwBxZjVThcEtf8+/E4BxZjVThcEtf9Y/LQBxdVoThcEtf9s/LwBxdVoThcEof9m/K4BxdVoThcESwDKA5/+O2grThcESwDCA7L+O2grThcEXwC8A6T+O2grThcESwCoA0z+OyuYThcEXwCaA1L+OyuYThcESwCUA0T+OyuYThcEtf+oA0z+xSuYThcEtf+UA0T+xSuYThcEof+aA1L+xSuYThcEtf/KA5/+xWgrThcEof+8A6T+xWgrThcEtf/CA7L+xWgrThcESwC0AVj8ADGLThcESwBhATb8ADGLThcEtf9hATb8ADGLThcEtf+0AVj8ADGLThcESwCf/soDAM91ThcEtf+f/soDAM91ThcEtf9M/qgDAM91ThcESwBM/qgDAM91ThcEXwCk/rwDfwAAThcEXwBS/poDfwAAThcEXwBcAUT8fwAAThcEXwCuAWb8fwAAThcEof+k/rwDgQAAThcEof+uAWb8gQAAThcEof9cAUT8gQAAThcEof9S/poDgQAAThcEtf+y/sIDAHUxThcESwCy/sIDAHUxThcESwC8AWz8AHUxThcEtf+8AWz8AHUxThcESwBE/pQDAIvPThcEtf9E/pQDAIvPThcEtf9OAT78AIvPThcESwBOAT78AIvPThcESwBM/qgDS9leThcEXwBS/poDS9leThcEXwCk/rwDS9leThcESwCf/soDS9leThcESwCf/soDADF1ThcESwCy/sIDADF1ThcEtf+y/sIDADF1ThcEtf+f/soDADF1ThcESwC8AWz8S14nThcESwCy/sIDS14nThcEXwCk/rwDS14nThcEXwCuAWb8S14nThcEtf9M/qgDAIsxThcEtf9E/pQDAIsxThcESwBE/pQDAIsxThcESwBM/qgDAIsxThcESwBE/pQDS6LZThcESwBOAT78S6LZThcEXwBcAUT8S6LZThcEXwBS/poDS6LZThcEof+k/rwDtdleThcEof9S/poDtdleThcEtf9M/qgDtdleThcEtf+f/soDtdleThcEof9cAUT8taLZThcEtf9OAT78taLZThcEtf9E/pQDtaLZThcEof9S/poDtaLZThcEof+k/rwDtV4nThcEtf+y/sIDtV4nThcEtf+8AWz8tV4nThcEof+uAWb8tV4nThcESwC0AVj8SyeiThcEXwCuAWb8SyeiThcEXwBcAUT8SyeiThcESwBhATb8SyeiThcEtf+0AVj8AHXPThcEtf+8AWz8AHXPThcESwC8AWz8AHXPThcESwC0AVj8AHXPThcESwBhATb8AM+LThcESwBOAT78AM+LThcEtf9OAT78AM+LThcEtf9hATb8AM+LThcEof9cAUT8tSeiThcEof+uAWb8tSeiThcEtf+0AVj8tSeiThcEtf9hATb8tSeiThcESwCf/soDOytoThcEXwCk/rwDOytoThcESwCy/sIDOytoThcESwBM/qgDO5grThcESwBE/pQDO5grThcEXwBS/poDO5grThcEtf9M/qgDxZgrThcEof9S/poDxZgrThcEtf9E/pQDxZgrThcEtf+f/soDxStoThcEtf+y/sIDxStoThcEof+k/rwDxStoThcESwC0AVj8O2jVThcESwC8AWz8O2jVThcEXwCuAWb8O2jVThcESwBhATb8O9WYThcEXwBcAUT8O9WYThcESwBOAT78O9WYThcEtf9hATb8xdWYThcEtf9OAT78xdWYThcEof9cAUT8xdWYThcEtf+0AVj8xWjVThcEof+uAWb8xWjVThcEtf+8AWz8xWjVThcESwCf/jb8AM+LThcESwBM/lj8AM+LThcEtf9M/lj8AM+LThcEtf+f/jb8AM+LThcESwC0AagDADF1ThcEtf+0AagDADF1ThcEtf9hAcoDADF1ThcESwBhAcoDADF1ThcEXwCuAZoDfwAAThcEXwBcAbwDfwAAThcEXwBS/mb8fwAAThcEXwCk/kT8fwAAThcEof+uAZoDgQAAThcEof+k/kT8gQAAThcEof9S/mb8gQAAThcEof9cAbwDgQAAThcEtf+8AZQDAHXPThcESwC8AZQDAHXPThcESwCy/j78AHXPThcEtf+y/j78AHXPThcESwBOAcIDAIsxThcEtf9OAcIDAIsxThcEtf9E/mz8AIsxThcESwBE/mz8AIsxThcESwBhAcoDSydeThcEXwBcAbwDSydeThcEXwCuAZoDSydeThcESwC0AagDSydeThcESwC0AagDAHUxThcESwC8AZQDAHUxThcEtf+8AZQDAHUxThcEtf+0AagDAHUxThcESwCy/j78S17ZThcESwC8AZQDS17ZThcEXwCuAZoDS17ZThcEXwCk/kT8S17ZThcEtf9hAcoDAM91ThcEtf9OAcIDAM91ThcESwBOAcIDAM91ThcESwBhAcoDAM91ThcESwBOAcIDS6InThcESwBE/mz8S6InThcEXwBS/mb8S6InThcEXwBcAbwDS6InThcEof+uAZoDtSdeThcEof9cAbwDtSdeThcEtf9hAcoDtSdeThcEtf+0AagDtSdeThcEof9S/mb8taInThcEtf9E/mz8taInThcEtf9OAcIDtaInThcEof9cAbwDtaInThcEof+uAZoDtV7ZThcEtf+8AZQDtV7ZThcEtf+y/j78tV7ZThcEof+k/kT8tV7ZThcESwCf/jb8S9miThcEXwCk/kT8S9miThcEXwBS/mb8S9miThcESwBM/lj8S9miThcEtf+f/jb8ADGLThcEtf+y/j78ADGLThcESwCy/j78ADGLThcESwCf/jb8ADGLThcESwBM/lj8AIvPThcESwBE/mz8AIvPThcEtf9E/mz8AIvPThcEtf9M/lj8AIvPThcEof9S/mb8tdmiThcEof+k/kT8tdmiThcEtf+f/jb8tdmiThcEtf9M/lj8tdmiThcESwC0AagDO2grThcEXwCuAZoDO2grThcESwC8AZQDO2grThcESwBhAcoDO9VoThcESwBOAcIDO9VoThcEXwBcAbwDO9VoThcEtf9hAcoDxdVoThcEof9cAbwDxdVoThcEtf9OAcIDxdVoThcEtf+0AagDxWgrThcEtf+8AZQDxWgrThcEof+uAZoDxWgrThcESwCf/jb8OyuYThcESwCy/j78OyuYThcEXwCk/kT8OyuYThcESwBM/lj8O5jVThcEXwBS/mb8O5jVThcESwBE/mz8O5jVThcEtf9M/lj8xZjVThcEtf9E/mz8xZjVThcEof9S/mb8xZjVThcEtf+f/jb8xSuYThcEof+k/kT8xSuYThcEtf+y/j78xSuYThcESwBY/Ez+AIvPThcESwA2/J/+AIvPThcEtf82/J/+AIvPThcEtf9Y/Ez+AIvPThcESwDKA2EBAHUxThcEtf/KA2EBAHUxThcEtf+oA7QBAHUxThcESwCoA7QBAHUxThcEXwC8A1wBfwAAThcEXwCaA64BfwAAThcEXwBE/KT+fwAAThcEXwBm/FL+fwAAThcEof+8A1wBgQAAThcEof9m/FL+gQAAThcEof9E/KT+gQAAThcEof+aA64BgQAAThcEtf/CA04BADGLThcESwDCA04BADGLThcESwBs/ET+ADGLThcEtf9s/ET+ADGLThcESwCUA7wBAM91ThcEtf+UA7wBAM91ThcEtf8+/LL+AM91ThcESwA+/LL+AM91ThcESwCoA7QBS14nThcEXwCaA64BS14nThcEXwC8A1wBS14nThcESwDKA2EBS14nThcESwDKA2EBAHXPThcESwDCA04BAHXPThcEtf/CA04BAHXPThcEtf/KA2EBAHXPThcESwBs/ET+SyeiThcESwDCA04BSyeiThcEXwC8A1wBSyeiThcEXwBm/FL+SyeiThcEtf+oA7QBADF1ThcEtf+UA7wBADF1ThcESwCUA7wBADF1ThcESwCoA7QBADF1ThcESwCUA7wBS9leThcESwA+/LL+S9leThcEXwBE/KT+S9leThcEXwCaA64BS9leThcEof+8A1wBtV4nThcEof+aA64BtV4nThcEtf+oA7QBtV4nThcEtf/KA2EBtV4nThcEof9E/KT+tdleThcEtf8+/LL+tdleThcEtf+UA7wBtdleThcEof+aA64BtdleThcEof+8A1wBtSeiThcEtf/CA04BtSeiThcEtf9s/ET+tSeiThcEof9m/FL+tSeiThcESwBY/Ez+S6LZThcEXwBm/FL+S6LZThcEXwBE/KT+S6LZThcESwA2/J/+S6LZThcEtf9Y/Ez+AM+LThcEtf9s/ET+AM+LThcESwBs/ET+AM+LThcESwBY/Ez+AM+LThcESwA2/J/+AIsxThcESwA+/LL+AIsxThcEtf8+/LL+AIsxThcEtf82/J/+AIsxThcEof9E/KT+taLZThcEof9m/FL+taLZThcEtf9Y/Ez+taLZThcEtf82/J/+taLZThcESwDKA2EBO2jVThcEXwC8A1wBO2jVThcESwDCA04BO2jVThcESwCoA7QBOytoThcESwCUA7wBOytoThcEXwCaA64BOytoThcEtf+oA7QBxStoThcEof+aA64BxStoThcEtf+UA7wBxStoThcEtf/KA2EBxWjVThcEtf/CA04BxWjVThcEof+8A1wBxWjVThcESwBY/Ez+O9WYThcESwBs/ET+O9WYThcEXwBm/FL+O9WYThcESwA2/J/+O5grThcEXwBE/KT+O5grThcESwA+/LL+O5grThcEtf82/J/+xZgrThcEtf8+/LL+xZgrThcEof9E/KT+xZgrThcEtf9Y/Ez+xdWYThcEof9m/FL+xdWYThcEtf9s/ET+xdWYThcE", "AAABAAIAAAACAAMAAQAEAAUAAQAFAAIABAAGAAcABAAHAAUABgAIAAkABgAJAAcACAAKAAsACAALAAkACgAMAA0ACgANAAsADAAOAA8ADAAPAA0ADgAQABEADgARAA8AEAASABMAEAATABEAEgAUABUAEgAVABMAFAAWABcAFAAXABUAFgAAAAMAFgADABcAGAAZABoAGAAaABsAGAAbABwAGAAcAB0AGAAdAB4AGAAeAB8AGAAfACAAGAAgACEAGAAhACIAIgAjABgAJAAlACYAJAAmACcAJAAnACgAJAAoACkAJAApACoAJAAqACsAJAArACwAJAAsAC0AJAAtAC4ALgAvACQAMAAxADIAMAAyADMANAA1ADYANAA2ADcAOAA5ADoAOAA6ADsAPAA9AD4APAA+AD8AMQBAAEEAMQBBADIAQgA0ADcAQgA3AEMAOQBEAEUAOQBFADoAPwA+AEYAPwBGAEcAQABIAEkAQABJAEEAQgBDAEoAQgBKAEsARABMAE0ARABNAEUARwBGAE4ARwBOAE8ASABQAFEASABRAEkAUgBLAEoAUgBKAFMAVABVAE0AVABNAEwAVgBPAE4AVgBOAFcAUABYAFkAUABZAFEAWgBSAFMAWgBTAFsAXABdAFUAXABVAFQAXgBWAFcAXgBXAF8AWABgAGEAWABhAFkAYgBaAFsAYgBbAGMAXABkAGUAXABlAF0AXgBfAGYAXgBmAGcAYABoAGkAYABpAGEAagBiAGMAagBjAGsAZABsAG0AZABtAGUAbgBnAGYAbgBmAG8AcABxAGkAcABpAGgAcgBqAGsAcgBrAHMAdAB1AG0AdABtAGwAdgBuAG8AdgBvAHcAcAB4AHkAcAB5AHEAegByAHMAegBzAHsAdAB8AH0AdAB9AHUAdgB3AH4AdgB+AH8AeACAAIEAeACBAHkAggB6AHsAggB7AIMAfACEAIUAfACFAH0AfwB+AIYAfwCGAIcAgACIAIkAgACJAIEAigCCAIMAigCDAIsAjACNAIUAjACFAIQAjgCHAIYAjgCGAI8AiACQAJEAiACRAIkAkgCKAIsAkgCLAJMAlACVAI0AlACNAIwAlgCOAI8AlgCPAJcAkACYAJkAkACZAJEAmgCSAJMAmgCTAJsAnACdAJUAnACVAJQAngCWAJcAngCXAJ8AmACgAKEAmAChAJkAogCaAJsAogCbAKMApAClAJ0ApACdAJwApgCeAJ8ApgCfAKcAoACoAKkAoACpAKEAqgCiAKMAqgCjAKsApACsAK0ApACtAKUArgCmAKcArgCnAK8AqACwALEAqACxAKkAsgCqAKsAsgCrALMArAC0ALUArAC1AK0ArgCvALYArgC2ALcAsAC4ALkAsAC5ALEAugCyALMAugCzALsAtAC8AL0AtAC9ALUAtwC2AL4AtwC+AL8AuADAAMEAuADBALkAwgC6ALsAwgC7AMMAvADEAMUAvADFAL0AvwC+AMYAvwDGAMcAwADIAMkAwADJAMEAygDCAMMAygDDAMsAzADNAMUAzADFAMQAzgDHAMYAzgDGAM8AyAAwADMAyAAzAMkANQDKAMsANQDLADYAOAA7AM0AOADNAMwAPADOAM8APADPAD0A0ADRANIA0ADSANMA1ADVANYA1ADWANcA2ADZANoA2ADaANsA3ADdAN4A3ADeAN8A0QDgAOEA0QDhANIA4gDUANcA4gDXAOMA2ADkAOUA2ADlANkA3ADfAOYA3ADmAOcA4ADoAOkA4ADpAOEA6gDiAOMA6gDjAOsA5ADsAO0A5ADtAOUA7gDnAOYA7gDmAO8A6ADwAPEA6ADxAOkA6gDrAPIA6gDyAPMA7AD0APUA7AD1AO0A7gDvAPYA7gD2APcA8AD4APkA8AD5APEA+gDzAPIA+gDyAPsA9AD8AP0A9AD9APUA9wD2AP4A9wD+AP8A+AAAAQEB+AABAfkAAgH6APsAAgH7AAMBBAEFAf0ABAH9APwABgH/AP4ABgH+AAcBAAEIAQkBAAEJAQEBCgECAQMBCgEDAQsBDAENAQUBDAEFAQQBDgEGAQcBDgEHAQ8BEAERAQkBEAEJAQgBEgEKAQsBEgELARMBDAEUARUBDAEVAQ0BDgEPARYBDgEWARcBEAEYARkBEAEZAREBGgESARMBGgETARsBFAEcAR0BFAEdARUBFwEWAR4BFwEeAR8BGAEgASEBGAEhARkBIgEaARsBIgEbASMBHAEkASUBHAElAR0BHwEeASYBHwEmAScBIAEoASkBIAEpASEBKgEiASMBKgEjASsBLAEtASUBLAElASQBLgEnASYBLgEmAS8BKAEwATEBKAExASkBMgEqASsBMgErATMBNAE1AS0BNAEtASwBNgEuAS8BNgEvATcBMAE4ATkBMAE5ATEBOgEyATMBOgEzATsBPAE9ATUBPAE1ATQBPgE2ATcBPgE3AT8BOAFAAUEBOAFBATkBQgE6ATsBQgE7AUMBRAFFAT0BRAE9ATwBRgE+AT8BRgE/AUcBQAFIAUkBQAFJAUEBSgFCAUMBSgFDAUsBTAFNAUUBTAFFAUQBTgFGAUcBTgFHAU8BSAFQAVEBSAFRAUkBUgFKAUsBUgFLAVMBTAFUAVUBTAFVAU0BVgFOAU8BVgFPAVcBUAFYAVkBUAFZAVEBWgFSAVMBWgFTAVsBXAFdAVUBXAFVAVQBXgFWAVcBXgFXAV8BWAFgAWEBWAFhAVkBYgFaAVsBYgFbAWMBXAFkAWUBXAFlAV0BZgFeAV8BZgFfAWcBYAFoAWkBYAFpAWEBagFiAWMBagFjAWsBbAFtAWUBbAFlAWQBbgFmAWcBbgFnAW8BaAHQANMAaAHTAGkB1QBqAWsB1QBrAdYAbAHbANoAbAHaAG0B3QBuAW8B3QBvAd4AcAFxAXIBcAFyAXMBcQF0AXUBcQF1AXIBdAF2AXcBdAF3AXUBdgF4AXkBdgF5AXcBegF7AXkBegF5AXgBegF8AX0BegF9AXsBfAF+AX8BfAF/AX0BfgGAAYEBfgGBAX8BgAGCAYMBgAGDAYEBggGEAYUBggGFAYMBhAGGAYcBhAGHAYUBhgFwAXMBhgFzAYcBiAGJAYoBiAGKAYsBiAGLAYwBiAGMAY0BiAGNAY4BiAGOAY8BiAGPAZABiAGQAZEBiAGRAZIBkgGTAYgBlAGVAZYBlAGWAZcBlAGXAZgBlAGYAZkBlAGZAZoBlAGaAZsBlAGbAZwBlAGcAZ0BlAGdAZ4BngGfAZQBoAGhAaIBoAGiAaMBpAGlAaYBpAGmAacBqAGpAaoBqAGqAasBrAGtAa4BrAGuAa8BsAGxAbIBsAGyAbMBtAG1AbYBtAG2AbcBuAG5AboBuAG6AbsBvAG9Ab4BvAG+Ab8BwAHBAcIBwAHCAcMBxAHFAcYBxAHGAccByAHJAcoByAHKAcsBzAHNAc4BzAHOAc8B0AHRAdIB0AHSAdMB1AHVAdYB1AHWAdcB2AHZAdoB2AHaAdsB3AHdAd4B3AHeAd8B4AHhAeIB4AHiAeMB5AHlAeYB5AHmAecB6AHpAeoB6wHsAe0B7gHvAfAB8QHyAfMB9AH1AfYB9wH4AfkB+gH7AfwB/QH+Af8BAAIBAgICAAICAgMCBAIFAgYCBAIGAgcCCAIJAgoCCAIKAgsCDAINAg4CDAIOAg8CEAIRAhICEAISAhMCFAIVAhYCFAIWAhcCGAIZAhoCGAIaAhsCHAIdAh4CHAIeAh8CIAIhAiICIAIiAiMCJAIlAiYCJAImAicCKAIpAioCKAIqAisCLAItAi4CLAIuAi8CMAIxAjICMAIyAjMCNAI1AjYCNAI2AjcCOAI5AjoCOAI6AjsCPAI9Aj4CPAI+Aj8CQAJBAkICQAJCAkMCRAJFAkYCRAJGAkcCSAJJAkoCSwJMAk0CTgJPAlACUQJSAlMCVAJVAlYCVwJYAlkCWgJbAlwCXQJeAl8CYAJhAmICYAJiAmMCZAJlAmYCZAJmAmcCaAJpAmoCaAJqAmsCbAJtAm4CbAJuAm8CcAJxAnICcAJyAnMCdAJ1AnYCdAJ2AncCeAJ5AnoCeAJ6AnsCfAJ9An4CfAJ+An8CgAKBAoICgAKCAoMChAKFAoYChAKGAocCiAKJAooCiAKKAosCjAKNAo4CjAKOAo8CkAKRApICkAKSApMClAKVApYClAKWApcCmAKZApoCmAKaApsCnAKdAp4CnAKeAp8CoAKhAqICoAKiAqMCpAKlAqYCpAKmAqcCqAKpAqoCqwKsAq0CrgKvArACsQKyArMCtAK1ArYCtwK4ArkCugK7ArwCvQK+Ar8CwALBAsICwALCAsMCxALFAsYCxALGAscCyALJAsoCyALKAssCzALNAs4CzALOAs8C0ALRAtIC0ALSAtMC1ALVAtYC1ALWAtcC2ALZAtoC2ALaAtsC3ALdAt4C3ALeAt8C4ALhAuIC4ALiAuMC5ALlAuYC5ALmAucC6ALpAuoC6ALqAusC7ALtAu4C7ALuAu8C8ALxAvIC8ALyAvMC9AL1AvYC9AL2AvcC+AL5AvoC+AL6AvsC/AL9Av4C/AL+Av8CAAMBAwIDAAMCAwMDBAMFAwYDBAMGAwcDCAMJAwoDCwMMAw0DDgMPAxADEQMSAxMDFAMVAxYDFwMYAxkDGgMbAxwDHQMeAx8D", [-0.5078700113296509, 0.30222000330686566, 0.01825000027194619]] }, campFormaCartCache62 = null;
function campFormaCartFrame62(root, wheels) {
  if (!campFormaCartCache62) {
    let material = new _s({ vertexColors: !0 }), parts = [], bytes = (value) => Uint8Array.from(atob(value), (letter) => letter.charCodeAt(0));
    for (let [name, [vertices, indices, origin]] of Object.entries(campFormaCartParts62)) {
      let v = bytes(vertices), dv = new DataView(v.buffer), p = [], n = [], c = [];
      for (let i = 0; i < v.length; i += 12) for (let k = 0; k < 3; k++)
        p.push(dv.getInt16(i + k * 2, !0) / 4096), n.push(dv.getInt8(i + 6 + k) / 127), c.push(v[i + 9 + k] / 255);
      let ib2 = bytes(indices), view = new DataView(ib2.buffer), idx = [];
      for (let i = 0; i < ib2.length; i += 2) idx.push(view.getUint16(i, !0));
      let geo = new ke();
      geo.setAttribute("position", new ce(p, 3)), geo.setAttribute("normal", new ce(n, 3)), geo.setAttribute("color", new ce(c, 3)), geo.setIndex(idx), geo.computeBoundingSphere(), parts.push({ name, geo, origin, material });
    }
    campFormaCartCache62 = parts;
  }
  for (let { name, geo, origin, material } of campFormaCartCache62) {
    let m = new Ft(geo, material);
    m.name = "Forma · " + name, m.position.set(...origin), m.castShadow = m.receiveShadow = !0, root.add(m), name !== "Body" && wheels.push(m);
  }
}
function campForestCart40(porterGrips = !1, formaFrame = !1) {
  let root = new rt(), b = new CampTimberBatch(), strokes = "#6e513e", wheels = [];
  if (formaFrame)
    campFormaCartFrame62(root, wheels);
  else {
    for (let x of [-0.35, 0.35])
      if (b.box(x, 0.31, 0.03, 0.09, 0.13, 1.35, strokes), porterGrips) {
        let side = Math.sign(x);
        campCookRod35(b, [x, 0.32, 0.42], [side * 0.155, 0.445, 0.72], 0.043, 0.033, "#947452", 7), campCookRod35(b, [side * 0.155, 0.445, 0.72], [side * 0.143, 0.445, 0.88], 0.037, 0.033, "#aa875d", 8);
      } else campCookRod35(b, [x, 0.32, 0.42], [x, 0.68, 1.25], 0.046, 0.039, "#947452", 6);
    for (let z of [-0.53, -0.32, -0.11, 0.1, 0.31, 0.52]) b.box(0, 0.4, z, 0.91, 0.076, 0.193, "#ae8359");
    for (let x of [-0.42, 0.42]) for (let z of [-0.52, 0.5]) b.box(x, 0.58, z, 0.082, 0.47, 0.077, strokes);
    campCookRod35(b, [-0.61, 0.27, 0], [0.61, 0.27, 0], 0.045, 0.045, "#4b514b", 8);
    for (let side of [-1, 1]) {
      let w = new CampTimberBatch(), x = 0.54 * side;
      campCookRod35(w, [-0.049, 0, 0], [0.049, 0, 0], 0.29, 0.29, "#695749", 12), campCookRod35(w, [-0.055, 0, 0], [0.055, 0, 0], 0.235, 0.235, "#a0835f", 12);
      for (let i = 0; i < 3; i++) {
        let s = i * Math.PI / 3;
        campCookRod35(w, [side * 0.06, 0.22 * Math.cos(s), 0.22 * Math.sin(s)], [side * 0.06, -0.22 * Math.cos(s), -0.22 * Math.sin(s)], 0.018, 0.018, "#6e5842", 5);
      }
      let m = w.mesh("concession-cart-wheel");
      m.position.set(x, 0.29, 0), root.add(m), wheels.push(m);
    }
    root.add(b.mesh("concession-cart-frame"));
  }
  let rows = [];
  for (let j = 0; j < 3; j++) {
    let q = new CampTimberBatch();
    for (let i = 0; i < 3 - j; i++) {
      let x = (i - (2 - j) * 0.5) * 0.275, y = 0.56 + j * 0.22, z = j % 2 * 0.05;
      campCookRod35(q, [x, y, -0.8 + z], [x, y, 0.74 + z], 0.146, 0.139, i % 2 ? "#956c49" : "#886648", 9);
      for (let end of [-0.805 + z, 0.746 + z])
        campCookRod35(q, [x, y, end - 6e-3], [x, y, end + 6e-3], 0.127, 0.126, "#dfb985", 9), campCookRod35(q, [x, y, end - 8e-3], [x, y, end + 8e-3], 0.064, 0.061, "#c99b68", 8);
    }
    let m = q.mesh("concession-cart-lumber");
    root.add(m), rows.push(m);
  }
  return { root, wheels, rows };
}
function campEmpireGroundTiles76(areas, step = 3) {
  if (!areas.length) return [];
  let minX = Math.floor(Math.min(...areas.map((a) => a.x0)) / step) * step, maxX = Math.ceil(Math.max(...areas.map((a) => a.x1)) / step) * step, minZ = Math.floor(Math.min(...areas.map((a) => a.z0)) / step) * step, maxZ = Math.ceil(Math.max(...areas.map((a) => a.z1)) / step) * step, out = [];
  for (let z = minZ; z < maxZ; z += step) for (let x = minX; x < maxX; x += step) {
    let xs2 = [x, Math.min(x + step, maxX)], zs2 = [z, Math.min(z + step, maxZ)];
    for (let a of areas)
      a.x0 > x && a.x0 < xs2[1] && xs2.push(a.x0), a.x1 > x && a.x1 < xs2[1] && xs2.push(a.x1), a.z0 > z && a.z0 < zs2[1] && zs2.push(a.z0), a.z1 > z && a.z1 < zs2[1] && zs2.push(a.z1);
    let ux2 = [...new Set(xs2)].sort((a, b) => a - b), uz = [...new Set(zs2)].sort((a, b) => a - b);
    for (let zi2 = 0; zi2 < uz.length - 1; zi2++) for (let xi2 = 0; xi2 < ux2.length - 1; xi2++) {
      let x02 = ux2[xi2], x12 = ux2[xi2 + 1], z02 = uz[zi2], z12 = uz[zi2 + 1], cx2 = (x02 + x12) / 2, cz = (z02 + z12) / 2;
      areas.some((a) => cx2 >= a.x0 && cx2 < a.x1 && cz >= a.z0 && cz < a.z1) && out.push([x02, z02, x12, z12]);
    }
  }
  return out;
}
function campEmpireGroundColor76(x, z, colors) {
  let hash = Math.imul(Math.trunc(x * 10) | 0, 374761393) + Math.imul(Math.trunc(z * 10) | 0, 668265263) | 0;
  return colors[(hash >>> 0) % colors.length];
}
function campForestBuild40(stage, g) {
  let root = new rt(), floor = new CampTimberBatch(), path = new CampTimberBatch(), r = new za(401142), colors = ["#819865", "#829968", "#839b6a", "#829768", "#84996a"], points = [];
  for (let j = 0; j <= 25; j++) {
    points[j] = [];
    for (let i = 0; i <= 32; i++) points[j][i] = [-80 + i * 4 + (r.next() - 0.5) * 0.85, 0.061, -195 + j * 4 + (r.next() - 0.5) * 0.85];
  }
  for (let j = 0; j < 25; j++) for (let i = 0; i < 32; i++) {
    let a3 = points[j][i], b = points[j + 1][i], c = points[j + 1][i + 1], d = points[j][i + 1];
    for (let p of [a3, b, c, a3, c, d]) {
      let shade = Math.max(0, Math.min(4, Math.floor(2.5 + 1.24 * Math.sin(p[0] * 0.087) + 1.24 * Math.cos(p[2] * 0.103))));
      floor.tint.set(colors[shade]), floor.ps.push(...p), floor.cs.push(floor.tint.r, floor.tint.g, floor.tint.b);
    }
  }
  let m = floor.mesh("distant-bor-ground");
  m.castShadow = !1, root.add(campTerrainTiles181(m, 24));
  let nav = estateWorkerNav(g.workers), a = campForestScales40, t = campForestCamp40, leg = nav.path(a.x, a.z, t.x, t.z), road = leg?.length ? [[a.x, a.z], ...leg, ...campForestRoad40.slice(5)] : campForestRoad40;
  for (let [i, line] of [road, ...campForestBranches40, ...campEmpireFrontierPaths72(g)].entries())
    campForestStrip40(path, line, i ? 0.72 : 0.98, 0.083, "#9d946e"), campForestStrip40(path, line, i ? 0.54 : 0.75, 0.091, "#bcaa7d");
  let sections = /* @__PURE__ */ new Map(), sector = (x, z) => {
    let id2 = Math.floor(x / 20) + "," + Math.floor(z / 20);
    return sections.has(id2) || sections.set(id2, new CampTimberBatch()), sections.get(id2);
  };
  for (let i = 0; i < 480; i++) {
    let x = -69 + r.next() * 117, z = -181 + r.next() * 77;
    campForestInside40(x, z) || z > -108 || campEmpireClearing72(g, x, z) || campNorthPine38(sector(x, z), x, z, 4 + r.next() * 4.9, i);
  }
  let clearedNursery48 = new CampTimberBatch();
  for (let i = 0; i < 950; i++) {
    let x = -54 + r.next() * 85, z = -162 + r.next() * 54;
    if (campForestTrailGap40(x, z, [road, ...campForestBranches40]) < 1) continue;
    let b = x > -6.25 && x < 0.05 && z > -121.6 && z < -114.23 ? clearedNursery48 : sector(x, z), h = 0.08 + r.next() * 0.22;
    if (i % 18 === 0) {
      campNorthCone38(b, x, z, 0.068, h * 1.5, h * 1.55, "#879282", r.next() * 6, 6);
      continue;
    }
    for (let j = 0; j < 4; j++) {
      let dx2 = (r.next() - 0.5) * 0.3, dz = (r.next() - 0.5) * 0.24;
      b.face([x + dx2 - 0.053, 0.067, z + dz], [x + dx2 + 0.05, 0.067, z + dz], [x + dx2 + 0.09, 0.064 + h + j * 0.012, z + dz - 0.06], j % 2 ? "#77935b" : "#69895b");
    }
  }
  let expansion = Math.min(campEmpireVisitLimit72, g.estateEmpire70?.regions.length || 0);
  if (expansion >= 9) {
    let north = new CampTimberBatch(), rng = new za(750318), land = [...campEmpireFrontierAreas72.filter((a3) => a3.openAt >= 9 && a3.openAt <= expansion)];
    for (let [x, z, X, Z] of campEmpireGroundTiles76(land)) {
      let c = campEmpireGroundColor76(x, z, colors);
      north.quad([x, 0.066, z], [x, 0.066, Z], [X, 0.066, Z], [X, 0.066, z], c);
    }
    let n = north.mesh("Northern industrial territories · continuous terrain");
    n.castShadow = !1, root.add(campTerrainTiles181(n, 24));
    for (let j = 0; j < land.length; j++) {
      let a3 = land[j], claimed = land.slice(0, j);
      for (let i = 0; i < 100; i++) {
        let x = a3.x0 + rng.next() * (a3.x1 - a3.x0), z = a3.z0 + rng.next() * (a3.z1 - a3.z0);
        claimed.some((p) => x >= p.x0 && x < p.x1 && z >= p.z0 && z < p.z1) || campEmpireClearing72(g, x, z) || campNorthPine38(sector(x, z), x, z, 4.2 + rng.next() * 4.1, i);
      }
    }
  }
  for (let [id2, b] of sections) {
    let brush = b.mesh("concession-understory-" + id2);
    brush.castShadow = !1, root.add(brush);
  }
  let roadMesh = path.mesh("concession-haul-tracks");
  roadMesh.castShadow = !1, root.add(roadMesh);
  let scales = new CampTimberBatch(), sx2 = -18.55, sz = -89.35;
  for (let z of [-0.52, 0.5]) scales.box(sx2, 0.105, sz + z, 2.28, 0.19, 0.19, "#6c5943");
  for (let j = 0; j < 10; j++) scales.box(sx2 - 0.99 + j * 0.22, 0.24, sz, 0.206, 0.1, 1.3, j % 2 ? "#a37d53" : "#b18c60");
  for (let x of [sx2 - 1.02, sx2 + 1.02]) scales.box(x, 0.67, sz - 0.56, 0.11, 0.92, 0.12, "#80674b");
  scales.box(sx2 + 1.02, 0.97, sz - 0.56, 0.3, 0.12, 0.17, "#a18660"), root.add(scales.mesh("concession-scaling-deck"));
  let lodges = [0, 1, 2].map((i) => campForestLodge40(i));
  root.add(...lodges);
  let piles = [];
  for (let j = 0; j < 4; j++) {
    let q = new CampTimberBatch();
    for (let i = 0; i < 4 - j; i++) {
      let x = sx2 + (i - (3 - j) * 0.5) * 0.3, y = 0.42 + j * 0.245;
      campCookRod35(q, [x, y, sz - 0.65], [x, y, sz + 0.65], 0.16, 0.15, i % 2 ? "#94704d" : "#795e44", 9), campCookRod35(q, [x, y, sz + 0.65], [x, y, sz + 0.66], 0.135, 0.136, "#ddb980", 9);
    }
    let m3 = q.mesh("concession-weighed-stock");
    root.add(m3), piles.push(m3);
  }
  return stage.scene.add(root), { root, lodges, piles };
}
var campNurseryShoots48 = /* @__PURE__ */ new Map();
function campNurseryTreeModel48(kind) {
  let master = campNurseryShoots48.get(kind);
  if (!master) {
    let b = new CampTimberBatch(), pine = kind === "pine", fir = kind === "spruce", birch = kind === "birch", wood = birch ? "#cfb99b" : fir ? "#785b42" : "#946646", tones = pine ? ["#365f4a", "#4c8059", "#82ad6f"] : fir ? ["#2c594d", "#467c66", "#70a18a"] : birch ? ["#60894e", "#82a854", "#b5c66c"] : ["#477450", "#639150", "#94ac57"], peak = fir ? 0.53 : birch ? 0.51 : pine ? 0.48 : 0.44;
    if (campCookRod35(b, [0, 0, 0], [-0.018, 0.245, 8e-3], 0.026, 0.016, wood, 6), campCookRod35(b, [-0.018, 0.245, 8e-3], [0.023, peak, 0], 0.016, 6e-3, wood, 5), pine || fir) {
      let levels = fir ? 4 : 3;
      for (let level = 0; level < levels; level++) {
        let y = (fir ? 0.125 : 0.235) + level * (fir ? 0.099 : 0.095), span = (fir ? 0.18 : 0.16) * (1 - level * 0.19), count = fir ? 5 : 4;
        for (let j = 0; j < count; j++) {
          let a = level * 1.51 + j * Math.PI * 2 / count, c = Math.cos(a), s = Math.sin(a), lift = (fir ? -0.015 : 0.047) + level * 2e-3, p = [-0.013 + c * span * 0.19, y + 0.018, 4e-3 + s * span * 0.19], tip = [c * span, y + lift, s * span];
          campCookRod35(b, [-0.01, y, 0], tip, 0.012, 4e-3, wood, 4);
          for (let k = -1; k <= 1; k++) {
            let reach = 0.94 - Math.abs(k) * 0.1, side = k * 0.042, v = [tip[0] * reach - s * side, tip[1] + (fir ? 0.042 : 0.065) - Math.abs(k) * 0.012, tip[2] * reach + c * side], u = [p[0] + c * 0.024 - s * (side - 0.014), p[1] - 0.018, p[2] + s * 0.024 + c * (side - 0.014)], t = [p[0] + c * 0.024 - s * (side + 0.014), p[1] + 5e-3, p[2] + s * 0.024 + c * (side + 0.014)];
            b.face(u, t, v, tones[(level + j + k + 4) % 3]), b.face(u, v, p, tones[0]);
          }
        }
      }
    } else {
      let count = birch ? 9 : 7;
      for (let j = 0; j < count; j++) {
        let a = j * 2.399 + 0.4, c = Math.cos(a), s = Math.sin(a), y = 0.135 + j * 0.036, len = (birch ? 0.145 : 0.171) * (1 - j * 0.049), w = (birch ? 0.049 : 0.065) * (1 - j * 0.035), point = (v, t, h) => [c * v - s * t, y + h, s * v + c * t], root = point(0.036, 0, 0.016), bud = point(len + 0.062, 0, 0.071), ridge = point(len * 0.79, 0, 0.077);
        if (campCookRod35(b, [-0.01, y, 0], root, 9e-3, 5e-3, wood, 4), birch) {
          let l = point(len * 0.65, -w, 0.043), r = point(len * 0.65, w, 0.037);
          b.face(root, l, ridge, tones[1]), b.face(l, bud, ridge, tones[2]), b.face(root, ridge, r, tones[0]), b.face(ridge, bud, r, tones[1]);
        } else
          for (let side of [-1, 1]) {
            let border = [root, point(0.063, w * 0.61 * side, 0.027), point(0.077, w * 0.37 * side, 0.039), point(0.112, w * side, 0.046), point(0.13, w * 0.59 * side, 0.048), point(0.16, w * 0.68 * side, 0.062), bud];
            for (let k = 0; k < border.length - 1; k++) b.face(ridge, border[k], border[k + 1], tones[side === 1 ? 2 : 1], 1 - 0.04 * (k % 3));
          }
      }
    }
    master = b.mesh("Nursery seed stock · " + kind), campNurseryShoots48.set(kind, master);
  }
  return master.clone();
}
function campNurseryBedArt48(b, p, index) {
  let x = p.x, z = p.z, turn = index * 0.61, ring = (r, y, i) => {
    let a = i * Math.PI / 6, n = 1 + 0.046 * Math.sin(i * 6.6 + turn);
    return [x + Math.cos(a) * r * 0.93 * n, y, z + Math.sin(a) * r * 0.78 * n];
  };
  for (let j = 0; j < 12; j++) {
    let n = j + 1;
    b.quad(ring(1.1, 0.071, j), ring(1.1, 0.071, n), ring(0.92, 0.142, n), ring(0.92, 0.142, j), "#907557", 0.94 + 0.06 * Math.cos(j)), b.quad(ring(0.92, 0.142, j), ring(0.92, 0.142, n), ring(0.71, 0.152, n), ring(0.71, 0.152, j), j % 3 ? "#896849" : "#8d6c4c"), b.face(ring(0.71, 0.152, j), ring(0.71, 0.152, n), [x, 0.145, z], j % 3 ? "#88674b" : "#8e6d4f");
  }
  for (let dx2 of [-0.55, -0.35, 0.35, 0.55]) {
    let length = Math.abs(dx2) > 0.5 ? 0.36 : 0.49, amplitude = 0.025 * Math.sin(dx2 * 8 + turn);
    for (let k = 0; k < 3; k++) {
      let za2 = -length + 2 * length * k / 3, zb2 = za2 + 2 * length / 3, xa2 = x + dx2 + amplitude * Math.sin(k + turn), xb2 = x + dx2 + amplitude * Math.sin(k + 1 + turn), width = k === 1 ? 0.044 : 0.037;
      b.quad([xa2 - width, 0.155, z + za2], [xa2, 0.168, z + za2], [xb2, 0.168, z + zb2], [xb2 - width, 0.155, z + zb2], "#9b7957"), b.quad([xa2, 0.168, z + za2], [xa2 + width * 0.8, 0.155, z + za2], [xb2 + width * 0.8, 0.155, z + zb2], [xb2, 0.168, z + zb2], "#7a5b43");
    }
  }
  for (let end of [-1, 1]) {
    let dz = end * 0.79;
    campCookRod35(b, [x - 0.6, 0.161, z + dz], [x + 0.62, 0.158, z + dz + 0.025], 0.053, 0.047, "#a5875e", 7);
    for (let dx2 of [-0.52, 0.54]) campCookRod35(b, [x + dx2, 0.086, z + dz], [x + dx2 + 0.017, 0.25, z + dz], 0.044, 0.038, "#8a6949", 6);
  }
  for (let k = 0; k < 13; k++) {
    let a = k * 2.4 + turn, r = 0.43 + 0.27 * (0.5 + 0.5 * Math.sin(k * 1.81)), cx2 = x + Math.cos(a) * r, cz = z + Math.sin(a) * r * 0.78;
    b.face([cx2 - 0.028, 0.155, cz - 0.011], [cx2 + 0.052, 0.164, cz + 0.015], [cx2 + 0.029, 0.152, cz + 0.043], k % 3 ? "#b0936c" : "#695740");
  }
}
function campNurseryYardArt48() {
  let root = new rt(), yard = new CampTimberBatch();
  root.name = "Far Forest · native tree nursery";
  let gate = campNurseryGate48, c = campNurserySites48;
  for (let [i, p] of c.entries()) campNurseryBedArt48(yard, p, i);
  let middle = (c[0].x + c[1].x) / 2;
  campForestStrip40(yard, [[gate.x - 0.59, gate.z - 1.1], [gate.x, gate.z], [middle, (c[0].z + c[2].z) / 2 - 0.12], [middle, c[2].z + 0.69]], 0.44, 0.07, "#b3a27b");
  for (let dz of [-0.17, 0.15]) campForestStrip40(yard, [[gate.x - 0.65, gate.z - 1.18 + dz], [gate.x + 0.05, gate.z + dz], [middle + 0.11, c[0].z + 0.3 + dz]], 0.055, 0.075, "#ac9b73");
  root.add(yard.mesh("Larch edging · hand raked seed beds"));
  let furniture = new CampTimberBatch(), x = -5.3, z = -119.3, rod = (a, d, r12, r22, col, n = 7) => campCookRod35(furniture, [x + a[0], a[1], z + a[2]], [x + d[0], d[1], z + d[2]], r12, r22, col, n), box = (dx2, y, dz, w, h, d, col) => furniture.box(x + dx2, y, z + dz, w, h, d, col), wood = "#a57b51", dark = "#72543e", trim = "#c6a270";
  for (let i of [-1, 1]) for (let j of [-1, 1])
    rod([i * 0.72, 0.085, j * 0.37], [i * 0.72, j < 0 ? 1.91 : 1.71, j * 0.37], 0.071, 0.057, dark), j === 1 && rod([i * 0.72, 1.34, j * 0.37], [i * 0.43, 1.63, j * 0.37], 0.048, 0.04, wood);
  for (let dy of [0.36, 0.82]) {
    for (let i of [-0.25, 0, 0.25]) box(0, dy, i, 1.66, 0.081, 0.236, i ? wood : trim);
    for (let i of [-0.71, 0.71]) box(i, dy - 0.077, 0, 0.08, 0.088, 0.75, dark);
  }
  for (let dz of [-0.39, 0.39]) box(0, 1.73 - dz * 0.25, dz, 1.78, 0.1, 0.094, wood);
  campJoineryShingle41(furniture, x - 0.94, x + 0.94, z - 0.6, z + 0.59, 1.99, 1.68);
  for (let i of [-0.94, 0.94]) rod([i, 1.98, -0.61], [i, 1.68, 0.61], 0.045, 0.045, "#8b7151");
  box(0, 1.69, 0.6, 1.98, 0.075, 0.062, "#ac8860");
  for (let [px2, pz, r] of [[-0.51, 0.12, 0.1], [-0.28, 0.08, 0.085], [-0.57, -0.14, 0.077]])
    campCookVessel35(furniture, x + px2, z + pz, [[0.075, 0.863], [r, 0.863 + 0.142, "#bf7951"], [r + 0.012, 0.863 + 0.145, "#e9ab75"], [r + 0.012, 0.863 + 0.174, "#bd7a53"], [r - 0.01, 0.863 + 0.178, "#e5a978"], [r - 0.016, 0.863 + 0.148, "#8b553c"], [3e-3, 0.863 + 0.145, "#775b42"]], 10);
  box(0.4, 0.886, 0.04, 0.5, 0.057, 0.32, dark);
  for (let dz of [-0.14, 0.19]) box(0.4, 0.956, dz, 0.55, 0.13, 0.042, wood);
  for (let dx2 of [0.14, 0.66]) box(dx2, 0.955, 0.025, 0.046, 0.13, 0.36, trim);
  for (let dx2 of [0.31, 0.49]) for (let dz of [-0.027, 0.096])
    rod([dx2, 0.967, dz], [dx2 + 0.01, 1.07, dz], 0.011, 6e-3, "#729053", 5), furniture.face([x + dx2, 1.01, z + dz], [x + dx2 - 0.026, 1.036, z + dz + 0.021], [x + dx2 - 0.048, 1.07, z + dz - 4e-3], "#8caa65"), furniture.face([x + dx2, 1.023, z + dz], [x + dx2 + 0.018, 1.063, z + dz - 0.016], [x + dx2 + 0.054, 1.073, z + dz + 5e-3], "#71955d");
  let bx2 = x + 0.37, bz = z + 0.06;
  campCookVessel35(furniture, bx2, bz, [[0.14, 0.402], [0.156, 0.438, "#557c74"], [0.151, 0.63, "#779791"], [0.144, 0.648, "#9faea0"], [0.09, 0.651, "#608279"]], 11), rod([0.24, 0.47, 0.13], [0.1, 0.64, 0.2], 0.05, 0.026, "#75948a"), rod([0.105, 0.633, 0.2], [0.069, 0.67, 0.22], 0.055, 0.059, "#aca68b", 8);
  for (let k = 0; k < 6; k++) {
    let side = (i) => [0.37 + 0.105 * Math.cos(i * Math.PI / 6), 0.633 + 0.14 * Math.sin(i * Math.PI / 6), 0.063];
    rod(side(k), side(k + 1), 0.014, 0.014, "#788c7b", 5);
  }
  rod([-0.85, 0.15, 0.3], [-0.66, 1.13, -0.02], 0.022, 0.026, "#ba945f", 6), furniture.quad([x - 0.96, 0.255, z + 0.27], [x - 0.78, 0.267, z + 0.28], [x - 0.79, 0.14, z + 0.338], [x - 0.88, 0.09, z + 0.344], "#86908a"), root.add(furniture.mesh("Shingled potting bench · seed flats and watering can"));
  let plaque = campTimberSign40("sapling48", 0.82, 0.98);
  return plaque.name = "Painted seedling sign", plaque.position.set(gate.x + 0.88, 0.065, gate.z + 0.31), plaque.rotation.y = 0.22, root.add(plaque), { root, plaque };
}
var CampNurseryView48 = class {
  constructor(view) {
    this.forest = view, this.stage = view.stage, this.g = view.g, this.yard = campNurseryYardArt48(), this.stage.scene.add(this.yard.root), this.saplings = [], this.models = /* @__PURE__ */ new Map(), this.matrix = new vt(), this.pos = new T(), this.scale = new T(), this.axis = new T(), this.rot = new pe(), this.tilt = new pe(), this.hinge = new T(), this.cuts = new CampTimberCuts({ gold: {} }), this.yard.root.add(this.cuts.group);
  }
  stand(kind) {
    let existing = this.models.get(kind);
    if (existing) return existing;
    let source = (kind === "pine" ? this.stage.trees.mesh : this.stage.trees[kind]) || this.stage.trees.mesh, geo = campCutGeometry(source.geometry), count = campNurserySites48.length, tree = new ze(geo, source.material, count);
    tree.name = "Cultivated stand · " + kind, tree.receiveShadow = !0, tree.castShadow = !0, tree.frustumCulled = !1, tree.count = 0;
    let section = this.stage.trees.cuts.sources.get(source)?.section;
    if (section) {
      let attr = new Ql(new Float32Array(4 * count), 4);
      geo.setAttribute("aWoodCut", attr);
      let faces = campCutFaces(section, count);
      this.cuts.group.add(faces), this.cuts.sources.set(tree, { attr, faces, section, capped: 0 });
    }
    return this.models.set(kind, tree), this.yard.root.add(tree), tree;
  }
  beds(n) {
    let quiet = this.cuts.quiet.matches;
    this.cuts.start();
    for (let tree of this.models.values()) tree.count = 0;
    for (let [i, p] of n.plots.entries()) {
      let germ = p.phase === "growing", active = germ || p.phase === "grown" || p.phase === "falling", progress = germ ? Math.min(1, p.age / campNurseryRules48[p.kind].seconds) : 1, shoot = this.saplings[i];
      if (germ && progress < 0.38) {
        (!shoot || shoot.userData.kind48 !== p.kind) && (shoot && this.yard.root.remove(shoot), shoot = this.saplings[i] = campNurseryTreeModel48(p.kind), shoot.userData.kind48 = p.kind, shoot.position.set(p.x, 0.155, p.z), shoot.rotation.y = i * 1.74, this.yard.root.add(shoot)), shoot.visible = !0;
        let size2 = (0.47 + 2.46 * Math.min(progress, 0.24)) * (1 - Math.max(0, (progress - 0.24) / 0.14));
        shoot.scale.setScalar(Math.max(0.01, size2));
      } else shoot && (shoot.visible = !1);
      if (!active || progress <= 0.23) continue;
      let stage = (progress - 0.23) / 0.77, transition = Math.min(1, (progress - 0.23) / 0.13), size = (0.105 + 0.65 * stage * stage * (3 - 2 * stage)) * transition, tree = this.stand(p.kind), angle = i * 1.73 + 0.31, slot = tree.count++;
      if (this.rot.setFromAxisAngle(Xt.DEFAULT_UP, angle), p.phase === "falling") {
        let u = Math.min(1, p.age / B.trees[p.kind].fallSec), tilt = quiet ? 1.47 * u : u < 0.86 ? 1.48 * (u / 0.86) ** 2.15 : 1.48 - 0.095 * Math.sin((u - 0.86) / 0.14 * Math.PI);
        this.axis.set(p.fallZ, 0, -p.fallX).normalize(), this.tilt.setFromAxisAngle(this.axis, tilt), this.rot.premultiply(this.tilt);
      } else if (p.hitT > 0 && !quiet) {
        let phase = p.hitT / 0.18, hero = this.g.world.hero;
        this.axis.set(p.impactDZ ?? p.z - hero.z, 0, -(p.impactDX ?? p.x - hero.x)).normalize(), this.tilt.setFromAxisAngle(this.axis, 0.068 * phase * Math.sin((1 - phase) * Math.PI * 2)), this.rot.premultiply(this.tilt);
      }
      if (this.pos.set(p.x, 0.149, p.z), p.phase === "falling") {
        let h = campCutHeight * size;
        this.hinge.set(0, h, 0).applyQuaternion(this.rot), this.pos.sub(this.hinge), this.pos.y += h;
      }
      this.scale.setScalar(size), this.matrix.compose(this.pos, this.rot, this.scale), campForestMat203(tree, slot, this.matrix), this.cuts.apply(tree, slot, p, angle, this.matrix);
    }
    for (let tree of this.models.values())
      tree.visible = tree.count > 0, campForestFlush203(tree.instanceMatrix);
    this.cuts.finish();
  }
  async loadGardener() {
    this.pending = !0;
    try {
      let look = a1.forester, asset = await Xe(look.key), p = new _n(asset, { ...look.palette, Shirt: "#95ab80", Vest: "#5f795b", Hat: "#b69966", ClothCap: "#b69966", Pants: "#686c59" }, look.height * 0.98, !1, { hide: look.hide });
      p.root.name = "Far Forest · tree planter", p.root.visible = !1, p.root.add(ui(0.36, 0.25)), this.stage.scene.add(p.root), this.person = p, this.pose = { char: p };
      let fist = p.skinMesh?.skeleton.bones.find((b3) => b3.name === "FistR");
      if (fist) {
        let axe = campCrewAxe();
        axe.visible = !1, this.stage.scene.add(axe), this.tool = { axe, fist, grip: new T(), toolScale: 0.92, yaw: 0 };
      }
      let carrier = new rt(), b = new CampTimberBatch();
      campCookVessel35(b, 0, 0, [[0.071, 0], [0.113, 0.055, "#af8f64"], [0.096, 0.145, "#c3a573"], [0.084, 0.148, "#786044"], [3e-3, 0.151, "#705640"]], 9), campCookVessel35(b, 0, 0, [[0.106, 0.07], [0.106, 0.08, "#826a46"]], 9), carrier.add(b.mesh("Burlap root ball")), this.carrier = carrier, p.root.add(carrier), carrier.visible = !1;
    } catch {
      this.retry = performance.now() + 6e3;
    } finally {
      this.pending = !1;
    }
  }
  gardener(n, dt) {
    let w = n.worker, h = this.g.world.hero, visible = n.hired && campForestNear40(w, h, 28), cut = w.phase === "cut" && n.plots[w.target];
    if (this.forest.cart(4, w, visible && w.phase === "haul" && w.load > 0, w.load, w.rot), !visible) {
      this.person && (this.person.root.visible = !1), this.tool && (this.tool.axe.visible = !1);
      return;
    }
    if (!this.person) {
      !this.pending && !(this.retry > performance.now()) && this.loadGardener();
      return;
    }
    let p = this.person;
    p.root.visible = !0, p.root.position.set(w.x, 0.071, w.z), p.root.rotation.y = w.rot;
    let planting = w.phase === "plant" || w.phase === "tend", bend = w.phase === "tend" ? Math.sin(Math.min(1, w.time / 1.5) * Math.PI) : 0, work = { workTree: cut || null, workPhase: w.time * 1.15 % 1, bag: [] };
    if (!cut || !campSetWorkPose(this.pose, work)) {
      let move = planting && p.has("Walk_Carry") ? "Walk_Carry" : "Walk";
      p.play(w.walking ? move : (planting || cut) && p.has("Interact") ? "Interact" : "Idle", 0.16);
    }
    p.body.rotation.x = 0.27 * bend, p.mixer.update(dt), this.tool && (this.tool.axe.visible = !!cut, cut && (this.tool.yaw = w.rot, campCrewPlaceTool(this.tool, work, work.workPhase))), this.carrier.visible = planting, planting && (this.carried?.userData.kind48 !== n.selected && (this.carried && this.carrier.remove(this.carried), this.carried = campNurseryTreeModel48(n.selected), this.carried.userData.kind48 = n.selected, this.carried.scale.setScalar(0.56), this.carried.position.y = 0.14, this.carrier.add(this.carried)), this.carrier.position.set(0.013, 0.56 - 0.23 * bend, 0.29 + 0.12 * bend));
  }
  tick(dt) {
    let n = this.g.forestLine38.concession40.nursery48, near = !!n && campForestNear40(this.g.world.hero, campNurseryGate48, 30);
    this.yard.root.visible = near, near && (this.yard.plaque.visible = this.g.township38?.signs !== !1, this.beds(n)), n && this.gardener(n, dt);
  }
};
function campNurseryDraw48(view, dt) {
  let n = view.g.forestLine38?.concession40?.nursery48;
  if (n) {
    if (!view.nursery48) {
      if (!campForestNear40(view.g.world.hero, campNurseryGate48, 30) && !(n.hired && campForestNear40(view.g.world.hero, n.worker, 28))) return;
      view.nursery48 = new CampNurseryView48(view);
    }
    view.nursery48.tick(dt);
  }
}
function campCartReleaseArms62(actor) {
  let pose = actor.cartArms62;
  if (pose?.applied) {
    for (let pair of pose.bones) pair.bone.quaternion.copy(pair.base);
    pose.applied = !1;
  }
}
function campCartGrip62(actor) {
  let cart = actor.cartPull62, ch2 = actor.char;
  if (!cart || !ch2) return;
  let pose = actor.cartArms62;
  if (!pose || pose.char !== ch2) {
    let arms = riverArmPair(ch2);
    if (!arms) return;
    let bones = [arms.left.upper, arms.left.lower, arms.right.upper, arms.right.lower].map((bone) => ({ bone, base: bone.quaternion.clone() }));
    actor.cartArms62 = pose = { char: ch2, arms, bones, point: new T(), applied: !1 };
  }
  for (let pair of pose.bones) pair.base.copy(pair.bone.quaternion);
  cart.updateWorldMatrix(!0, !1);
  let aim = (arm, side) => {
    let p = pose.point.set(side * 0.319, 0.442, 1.082).applyMatrix4(cart.matrixWorld);
    riverGrip(pose.arms, arm, p.x, p.y, p.z);
  };
  aim(pose.arms.left, 1), aim(pose.arms.right, -1), pose.applied = !0;
}
var CampForestView40 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.actors = [], this.carts = [];
  }
  cart(i, p, show, qty, yaw) {
    let actor = i ? this.actors[i - 1] : this.stage.hero, cart = this.carts[i];
    if (!show) {
      actor && (actor.cartPull62 = null), cart && (cart.root.visible = !1);
      return;
    }
    cart || (cart = this.carts[i] = campForestCart40(!1, !0), cart.root.name = i ? "resident-logging-cart-" + i : "hero-logging-cart", this.stage.scene.add(cart.root));
    let x = p.x - Math.sin(yaw) * 1.07, z = p.z - Math.cos(yaw) * 1.07;
    cart.root.visible = !0, cart.last && (cart.roll = (cart.roll || 0) + Math.min(0.5, Math.hypot(x - cart.last.x, z - cart.last.z)) / (0.414 * 0.73)), cart.last = { x, z }, cart.root.position.set(x, 0.059, z), cart.root.rotation.y = yaw;
    for (let wh2 of cart.wheels) wh2.rotation.x = cart.roll || 0;
    cart.rows.forEach((m, j) => m.visible = qty > j * 5), actor && (actor.cartPull62 = cart.root);
  }
  update() {
    let g = this.g, a = g.forestLine38?.concession40, h = g.world.hero;
    if (!a?.open) return;
    let elapsed = Math.max(0, Math.min(0.16, g.time - (this.when ?? g.time)));
    this.when = g.time;
    let near = h.z < -62, builtRegions = g.estateEmpire70?.regions.length || 0, frontier = builtRegions >= 5 ? Math.min(campEmpireVisitLimit72, builtRegions) : 0;
    this.land && near && this.frontier72 !== frontier && (this.land.root.traverse((node) => {
      node.geometry?.dispose?.(), Array.isArray(node.material) ? node.material.forEach((m) => m?.dispose?.()) : node.material?.dispose?.();
    }), this.land.root.parent?.remove(this.land.root), this.land = null), !this.land && near && (this.land = campForestBuild40(this.stage, g), this.frontier72 = frontier), this.land && (this.land.root.visible = near, this.land.lodges.forEach((m, i) => m.visible = i < a.residents.length), this.land.piles.forEach((m, i) => m.visible = a.stock > [0, 7, 23, 55][i])), campNurseryDraw48(this, elapsed);
    let hand = campForestCount40(a.hand);
    this.cart(0, h, near && hand > 0 && !g.passenger39?.aboard, hand, h.rot || 0);
    for (let [i, p] of a.residents.entries()) {
      let show = near && campForestNear40(p, h, 32), walk = p.walking;
      if (this.cart(i + 1, p, show && p.phase === "haul", p.load, p.rot), !show) {
        let c3 = this.actors[i];
        c3 && (c3.root.visible = !1, c3.rig && (c3.rig.axe.visible = !1));
        continue;
      }
      let c = this.actors[i];
      c || (c = this.actors[i] = new iA(), c.root.name = "concession-forester-" + (i + 1), c.root.scale.setScalar(0.91 + i * 0.034), this.stage.scene.add(c.root), c.load(i === 2 ? "goblin" : "forester").then(() => {
        c.setOutline(!1);
        let fist = c.char?.skinMesh?.skeleton.bones.find((b) => b.name === "FistR");
        if (fist) {
          let axe = campCrewAxe();
          this.stage.scene.add(axe), c.rig = { fist, axe, grip: new T(), toolScale: 0.93, yaw: 0 };
        }
      }).catch(() => {
      }));
      let working = p.phase === "cut", tree = working ? g.timberTrees40[Number(p.target.slice(6))] : null, model = { x: p.x, z: p.z, rot: p.rot, speed: walk ? 3 : 0, max: 3.45, bag: [], workTree: tree, workPhase: p.time * 1.18 % 1 };
      c.root.visible = !0, c.update(elapsed, model, g.time), c.rig && (c.rig.yaw = p.rot, campCrewPlaceTool(c.rig, model, working ? model.workPhase : -1));
    }
  }
}, campJoineryBench41 = { x: -29.15, z: -95.65 }, campJoineryRack41 = { x: -24.5, z: -96.65 }, campJoineryPlace41 = { x: -29.86, z: -96.12 }, campJoineryHome41 = { x: -29.86, z: -99.68 }, campJoineryLimit41 = 8;
function campKitWood50(ids) {
  return Array.isArray(ids) && ids.length === 3 && ids.every((id2) => campWoodKinds38.includes(id2)) ? ids.slice() : null;
}
function campKitList50(list, n) {
  return Array.from({ length: n }, (_, i) => campKitWood50(list?.[i]));
}
function campJoineryRecipe50(g) {
  let s = g.joinery41, ids = s?.job?.wood || [s?.hand, s?.worker?.load, s?.parts].find((v) => v?.length) || [];
  return [ids[0] || "", ids[1] || "", ids[2] || ""];
}
function campJoineryTakeKit50(g) {
  let s = g.joinery41;
  return s.ready <= 0 ? null : (s.ready--, s.kits50.shift() || null);
}
function campBenchManifest50(t, stage, index = 0) {
  if (!t?.wood50) return null;
  let held = t.worker?.load || 0, first = { placed: 0, fitter: t.placed, landed: t.placed + held, car: t.placed + held + t.landed, dock: t.placed + held + t.landed + t.car };
  return t.wood50[first[stage] + index] || null;
}
function campCivicFinish50(s, group, slot, globalSlot) {
  return s.finishes50[globalSlot] || (s.orders === group ? s.ticket?.wood50?.[slot] : null);
}
var campKitTints50 = /* @__PURE__ */ new Map();
function campKitColorDirty67(attr, start, count) {
  if (!attr.addUpdateRange || !Array.isArray(attr.updateRanges)) {
    attr.needsUpdate = !0;
    return;
  }
  let lo2 = start, hi2 = start + count, ranges = attr.updateRanges;
  for (let i = 0; i < ranges.length; ) {
    let r = ranges[i], end = r.start + r.count;
    r.start <= hi2 && end >= lo2 ? (lo2 = Math.min(lo2, r.start), hi2 = Math.max(hi2, end), ranges.splice(i, 1), i = 0) : i++;
  }
  attr.addUpdateRange(lo2, hi2 - lo2), attr.needsUpdate = !0;
}
function campKitShade50(mesh, wood, slot = 0) {
  let data = mesh.userData, refs = data.woodRefs50 ??= [], recipe = wood || null;
  if ((refs[slot] || null) === recipe) return;
  refs[slot] = recipe;
  let key = wood?.join("/") || "", marks = data.woods50 ??= [];
  if ((marks[slot] || "") === key) return;
  let colors = campKitTints50.get(key);
  if (!colors) {
    let batch = new CampTimberBatch();
    campJoineryBatchKit41(batch, 0, 0, 0, wood), colors = new Float32Array(batch.cs), campKitTints50.set(key, colors);
  }
  let attr = mesh.geometry.attributes.color, offset = slot * colors.length;
  attr.array.set(colors, offset), campKitColorDirty67(attr, offset, colors.length), marks[slot] = key;
}
function campJoineryRestore41(raw) {
  let r = raw || {}, nw = r.worker || {}, wood = (list) => Array.isArray(list) ? list.filter((id2) => campWoodKinds38.includes(id2)).slice(0, 3) : [], kit = (list) => {
    let v = wood(list);
    return v.length === 3 ? v : [];
  }, count = campForestInt40, staff = r.built === !0 && r.staff === !0, bound = (v, low, high, defaultValue) => Number.isFinite(v) && v >= low && v <= high ? v : defaultValue, crafting = kit(r.job?.wood), handWork = !!r.job?.hand, job = r.built && crafting.length && (handWork || staff) ? { hand: handWork, wood: crafting, total: handWork ? 6 : 8, left: bound(r.job.left, 0, handWork ? 6 : 8, handWork ? 6 : 8) } : null, load = !job && staff ? kit(nw.load) : [], hand = !job && !load.length ? kit(r.hand) : [], phase = job && !job.hand ? "bench" : load.length ? "toBench" : staff && nw.phase === "collect" ? "collect" : "home";
  return {
    built: r.built === !0,
    staff,
    auto: staff && r.auto === !0,
    parts: wood(r.parts),
    hand,
    job,
    ready: count(r.ready, campJoineryLimit41),
    kits50: campKitList50(r.kits50, count(r.ready, campJoineryLimit41)),
    made: count(r.made, 1e9),
    handmade: count(r.handmade, 1e9),
    fed: count(r.fed, 1e8),
    wages: count(r.wages, 1e9),
    shifts: count(r.shifts, 2),
    rations: count(r.rations, 3),
    mealOrder: count(r.mealOrder, 1),
    mealWagon: count(r.mealWagon, 3),
    species: count(r.species, 3),
    worker: { x: bound(nw.x, -37, -18, campJoineryHome41.x), z: bound(nw.z, -108, -85, campJoineryHome41.z), rot: bound(nw.rot, -7, 7, 0), phase, load, walking: !1 }
  };
}
function campJoineryOpen41(g) {
  return !!(g.forestLine38?.rail && g.township38?.mill?.built);
}
function campJoineryNear41(g, spot = campJoineryBench41, r = 1.25) {
  return !g.passenger39?.aboard && !g.uf && campForestNear40(g.world.hero, spot, r);
}
function campJoineryBag41(g) {
  return campWoodKinds38.reduce((sum, id2) => sum + campYardBagFree38(g, id2), 0);
}
function campJoinerySolids41(g, s) {
  g.joinBenchSolid41 || (g.world.addObstacle({ x: -29.15, z: -96.51, r: 0.55, joinery41: !0 }), g.joinBenchSolid41 = !0, g.workers.estateNavKey = null), s.staff && !g.joinHomeSolid41 && (g.world.addObstacle({ x: -30.05, z: -100.7, r: 0.73, joinery41: !0 }), g.joinHomeSolid41 = !0, g.workers.estateNavKey = null);
}
function campJoineryBuild41(g) {
  let s = g.joinery41;
  return !s || s.built || !campJoineryOpen41(g) || !campJoineryNear41(g) || g.coins < 38 ? !1 : (g.coins -= 38, s.built = !0, campJoinerySolids41(g, s), g.estateCommitted = !0, !0);
}
function campJoineryHire41(g) {
  let s = g.joinery41;
  return !s?.built || s.staff || !s.handmade || !campJoineryNear41(g) || g.township38.level < 2 || g.coins < 64 || g.yard38.stock.meals < 1 ? !1 : (campYardTakeMeals38(g, 1), g.coins -= 64, s.mealOrder = 1, s.staff = !0, s.auto = !0, campJoinerySolids41(g, s), g.estateCommitted = !0, !0);
}
function campJoinerySupply41(g) {
  let s = g.joinery41;
  return !s?.built || s.ready >= campJoineryLimit41 ? !1 : !!(s.auto || !s.handmade || g.joinGuide41 || campJoineryNear41(g, campJoineryRack41, 2.1));
}
function campJoineryStage41(g) {
  if (!campJoinerySupply41(g)) return;
  let m = g.township38.mill, s = g.joinery41;
  for (campStoreStage44(g); s.parts.length < 3 && m.ready.length; )
    s.parts.push(m.ready.shift()), g.estateCommitted = !0;
}
function campJoineryFeed41(g) {
  if (!campJoinerySupply41(g)) return;
  let m = g.township38.mill, line = g.forestLine38, s = g.joinery41, forest = line.concession40;
  if (!(!forest?.open || !forest.stock || m.job || !(m.food || m.portions) || line.ridge.length || s.parts.length + m.ready.length + (g.store44?.stock.length || 0) >= 3))
    for (let i = 0; i < campForestKinds40.length; i++) {
      let index = (s.species + i) % campForestKinds40.length, id2 = campForestKinds40[index];
      if (forest.mix[id2]) {
        forest.mix[id2]--, forest.stock--, line.ridge.push("log_" + id2), s.species = (index + 1) % campForestKinds40.length, g.estateCommitted = !0;
        return;
      }
    }
}
function campJoineryMeals41(g, at) {
  let s = g.joinery41;
  if (!s?.staff) return;
  if (at === "ridge") {
    let n = Math.min(s.mealWagon, 3 - s.rations);
    n && (s.rations += n, s.mealWagon -= n, g.estateCommitted = !0);
    return;
  }
  if (at !== "camp") return;
  let prepaid = Math.min(s.mealOrder, 3 - s.mealWagon - s.rations);
  if (prepaid > 0 && (s.mealOrder -= prepaid, s.mealWagon += prepaid, g.estateCommitted = !0), !s.auto) return;
  let add = Math.max(0, Math.min(2 - s.rations - s.mealWagon, g.yard38.stock.meals - 2));
  add && (s.mealWagon += campYardTakeMeals38(g, add), g.estateCommitted = !0);
}
function campJoineryBegin41(g, s, hand, wood) {
  s.job = { hand, wood, total: hand ? 6 : 8, left: hand ? 6 : 8 }, hand || (s.worker.phase = "bench"), g.estateCommitted = !0;
}
function campJoineryHand41(g, s) {
  if (s.auto && !s.hand.length || s.worker.load.length || s.ready >= campJoineryLimit41) return;
  let bench = campJoineryNear41(g), rack = campJoineryNear41(g, campJoineryRack41, 1.1);
  if (!s.hand.length && (bench || rack)) {
    if (campJoineryBag41(g) + (rack ? s.parts.length : 0) < 3) return;
    for (let id2 of campWoodKinds38) {
      let n = Math.min(3 - s.hand.length, campYardBagFree38(g, id2));
      for (let i = 0; i < n; i++)
        g.bag.splice(g.bag.lastIndexOf(id2), 1), s.hand.push(id2);
      if (s.hand.length === 3) break;
    }
    if (rack) for (; s.hand.length < 3; ) s.hand.push(s.parts.shift());
    g.estateCommitted = !0;
  }
  bench && s.hand.length === 3 && campJoineryBegin41(g, s, !0, s.hand.splice(0));
}
function campJoineryStaff41(g, s, dt) {
  let w = s.worker;
  if (w.walking = !1, !s.staff || s.hand.length) return;
  if (w.load.length) {
    campYardWalk38(g, w, campJoineryPlace41, dt, 1.72, 0.35) && (w.walking = !1, w.rot = 2.34, campJoineryBegin41(g, s, !1, w.load.splice(0)));
    return;
  }
  let canPay = s.shifts > 0 || s.rations > 0 && g.coins >= 3;
  if (!s.auto || s.ready >= campJoineryLimit41 || s.parts.length < 3 || !canPay) {
    w.phase = "home", campYardWalk38(g, w, campJoineryHome41, dt, 1.57, 0.45);
    return;
  }
  w.phase = "collect", campYardWalk38(g, w, campJoineryRack41, dt, 2.16, 0.45) && (s.shifts || (s.rations--, s.fed++, g.coins -= 3, s.wages += 3, s.shifts = 3), s.shifts--, w.load = s.parts.splice(0, 3), w.phase = "toBench", w.walking = !1, g.estateCommitted = !0);
}
function campJoineryTick41(g, dt, away = !1) {
  let s = g.joinery41;
  if (!(!s?.built || !campJoineryOpen41(g) || !(dt > 0))) {
    if (campJoinerySolids41(g, s), campStoreGround44(g), campPlankTick50(g, dt), campJoineryStage41(g), s.job) {
      let job = s.job;
      if (job.hand && (away || !campJoineryNear41(g)) || (job.left = Math.max(0, job.left - dt), job.left || s.ready >= campJoineryLimit41)) return;
      s.kits50.push(campKitWood50(job.wood)), s.ready++, s.made++, job.hand && s.handmade++, s.job = null, s.worker.phase = "home", s.worker.walking = !1, g.estateCommitted = !0;
      return;
    }
    away || campJoineryHand41(g, s), s.job || campJoineryStaff41(g, s, dt);
  }
}
function campSlobodaStamp42(kind) {
  return hi(kind === "grain" ? '<path d="m20 52 24-39m-15 26-8-21m14 13 15-14" fill="none" stroke="#83653d" stroke-width="3"/><path d="M29 37Q15 35 17 23q12 1 12 14ZM34 29Q22 26 25 15q11 3 9 14ZM39 21q-6-12 5-16 5 10-5 16Z" fill="#e5af4e"/><path d="M30 36q4-14 17-13-2 12-17 13ZM37 26q4-12 15-13-1 11-15 13Z" fill="#f4cd6e"/><path d="m22 46 9 5-3 4-9-5Z" fill="#91a16c"/>' : kind === "bread" ? '<path d="M7 37q3-14 16-21Q37 9 49 15q10 6 9 20-1 10-14 16-16 7-30 0Q6 47 7 37Z" fill="#ae763f"/><path d="M8 37q3-14 16-20Q38 9 49 16q9 5 8 13 0 9-11 14-14 7-29 3Q9 43 8 37Z" fill="#e1ab65"/><path d="M18 26q5 0 9 7m2-13q6 1 10 8m1-11q6 1 9 7" fill="none" stroke="#fff0c3" stroke-width="3.5"/>' : '<path d="m8 21 32-6 16 7-1 18-31 9-15-8Z" fill="#a7794b"/><path d="m8 22 16 7 32-7-16-7Z" fill="#d9b982"/><path d="m24 29 31-7v17l-31 9Z" fill="#758b74"/><path d="m28 32 23-6m-23 12 23-6" stroke="#b6c5a0" stroke-width="2"/><path d="m7 43 17 9 33-10" fill="none" stroke="#584d3c"/><circle cx="26" cy="52" r="4" fill="#58625d"/><circle cx="48" cy="46" r="4" fill="#58625d"/>');
}
function campSlobodaRole42(i) {
  return estateWords(...[["земледельца", "farmer"], ["пекаря", "baker"], ["возчика", "carter"]][i]);
}
function campRaftStamp43() {
  return hi('<path d="M4 41q6-5 12 0t12 0 12 0 12 0q4-3 8-1v8q-6 5-12 0-6 5-12 0-6 5-12 0-5 5-11 0-5 4-9 0Z" fill="#739f9a"/><g fill="#9e764d" stroke="#674b34" stroke-width="1.7" stroke-linejoin="round"><path d="m8 32 29-17q4-2 8 2l-1 4-30 18q-6 0-6-7Z"/><path d="m16 36 29-17q4-2 8 2l-1 4-30 18q-6 0-6-7Z"/><path d="m24 40 29-17q4-2 7 2l-1 4-29 18q-6 0-6-7Z"/></g><g fill="#e6c485" stroke="#8d6842" stroke-width="1.5"><ellipse cx="11" cy="35" rx="3.5" ry="4"/><ellipse cx="19" cy="39" rx="3.5" ry="4"/><ellipse cx="27" cy="43" rx="3.5" ry="4"/></g><path d="m17 27 21 11m-3-22 21 11" fill="none" stroke="#dac495" stroke-width="3.4" stroke-linecap="round"/><path d="m18 31 2-20 10-6" fill="none" stroke="#765c42" stroke-linecap="round" stroke-width="2.5"/>');
}
function campRaftDistrict43(g, pos) {
  return campRaftReady43(g) ? campForestNear40(pos, campRaftBoom43, 3.4) ? "raft43" : campForestNear40(pos, campRaftMill43, 4.5) ? "raftMill43" : "" : "";
}
function campInnAtDoor44(g, spot) {
  return !!spot && campInnOpen44(g) && campForestNear40(spot, campInnDoor44, 3.25);
}
function campInnStamp44() {
  return hi('<path d="M8 32 31 10l24 21-4 4-20-17-19 18Z" fill="#724b34" stroke="#493a2c" stroke-width="2"/><path d="m15 32 16-14 17 14v21H15Z" fill="#b27d4f"/><path d="M17 36h28m-28 7h28m-28 7h28" fill="none" stroke="#896344" stroke-width="2"/><path d="M19 32h11v11H19zm17 0h8v11h-8Z" fill="#f4d58b" stroke="#604736" stroke-width="2"/><path d="M30 37h6v16h-6zM10 54h42v3H10z" fill="#6c5440"/><path d="M39 15V7h6v14" fill="#8c6854"/>');
}
function campInnKey44() {
  return '<svg aria-hidden="true" viewBox="0 0 38 50"><path d="M11 10a8 8 0 0 1 16 0v6h-3v-6a5 5 0 0 0-10 0v6h-3z" fill="#97734d"/><path d="m6 15 4-4h18l4 4v27l-4 4H10l-4-4z" fill="var(--tag)" stroke="var(--edge)" stroke-width="1.6"/><path d="M10 17h18v23H10z" fill="none" stroke="var(--edge)" stroke-width=".7"/><path fill="var(--mark)" d="M12 23h2v7h11v-4l-5-2h-4v5h-2v-7h-2zm0 8h14v5h-2v-2H14v2h-2z"/></svg>';
}
function campInnTastingBoard44() {
  let b = new CampTimberBatch();
  b.box(0, 9e-3, 0, 0.215, 0.018, 0.145, "#b69264"), b.box(0.119, 9e-3, 0, 0.045, 0.017, 0.051, "#b69264");
  let cut = (x, z, turn) => {
    let side = "#894b39", rim = "#a9674c", flesh = "#c68165", c = Math.cos(turn), s = Math.sin(turn), p = (a, k, y) => [x + k * (0.044 * Math.cos(a) * c - 0.059 * Math.sin(a) * s), y, z + k * (0.044 * Math.cos(a) * s + 0.059 * Math.sin(a) * c)];
    for (let i = 0; i < 9; i++) {
      let a = i * Math.PI * 2 / 9, d = (i + 1) * Math.PI * 2 / 9;
      b.quad(p(a, 1, 0.019), p(a, 1, 0.034), p(d, 1, 0.034), p(d, 1, 0.019), side), b.quad(p(a, 1, 0.034), p(a, 0.8, 0.0345), p(d, 0.8, 0.0345), p(d, 1, 0.034), rim), b.face([x, 0.0345, z], p(d, 0.8, 0.0345), p(a, 0.8, 0.0345), flesh);
    }
    b.box(x + 8e-3, 0.035, z + 4e-3, 0.032, 2e-3, 4e-3, "#e5b493", turn);
  };
  cut(-0.062, -8e-3, -0.22), cut(1e-3, 3e-3, -0.03), cut(0.066, 1e-3, 0.2);
  for (let i = 0; i < 4; i++) b.face([-0.081, 0.022, 0.05], [-0.072 + i * 0.011, 0.029, 0.067], [-0.057 + i * 8e-3, 0.023, 0.047], i % 2 ? "#667c49" : "#84965b");
  return b.mesh("Woodland inn · smoked game on a board");
}
function campInnServeVisual44(view, patio, built, t, i) {
  let show = built && t?.phase === "supper" && t.smoked > i;
  if (show && !patio.special) {
    let s = campInnRooms44[i], m = campInnTastingBoard44();
    m.position.set(s.x + 0.054, 0.74, s.z + 2.09), m.rotation.y = -0.115, patio.special = m, view.land.add(m);
  }
  patio.special && (patio.special.visible = show);
}
function campInnMenu44(el2, g, save) {
  let w = estateWords;
  el2.innerHTML = '<details class="wh43"><summary><span class="in44-menu-icon" aria-hidden="true">' + ia("meat_smoked") + '</span><strong></strong><small></small></summary><p></p><button type="button"></button></details>';
  let q = (k) => el2.querySelector(k), btn = q("button"), label = (node, v) => {
    node.textContent !== v && (node.textContent = v);
  };
  function draw() {
    let s = g.inn44;
    if (el2.hidden = !campInnSpecialOpen44(g), el2.hidden) return;
    let t = s.trip, n = t?.smoked || t?.servedSmoked || 0;
    label(q("strong"), w("Копчёная дичь", "Smoked game")), label(q("small"), s.special ? w("В меню", "On menu") : w("В меню ужина", "Supper menu"));
    let status = n ? (t.smoked ? w("Для гостей в этом рейсе · ", "On this run · ") : w("За ужином подано · ", "Served at supper · ")) + n : w("Излишки в коптильне · ", "Spare at the smokehouse · ") + campInnSpecialFree44(g);
    label(q("p"), status + w(". К ночлегу прибавляется 26 монет за съеденную порцию.", ". Each serving adds 26 coins at checkout.")), label(btn, s.special ? w("Убрать из следующих заказов", "Omit from future bookings") : w("Подавать к ужину", "Serve with supper")), btn.setAttribute("aria-pressed", String(s.special));
  }
  return btn.onclick = () => {
    campInnSpecialToggle44(g) && (save(), draw());
  }, draw(), draw;
}
var CampInnDesk44 = class {
  constructor(g, hud, journal, save) {
    Object.assign(this, { g, hud, journal, save });
  }
  open(failed = !1) {
    if (this.stop(), this.routeFailed = failed, !campInnOpen44(this.g)) {
      this.hud.openJoinery41();
      return;
    }
    let w = estateWords;
    this.panel = this.hud.mountSheet(
      "inn44",
      campInnStamp44(),
      w("Лесная гостиница", "Woodland inn"),
      '<div class="in44-register"><div class="in44-keys" aria-hidden="true">' + [0, 1, 2].map(() => campInnKey44()).join("") + '</div><div class="in44-stay"><b></b><small></small></div></div><p class="in44-note" role="status"></p><progress class="in44-work" hidden></progress><div class="in44-buttons">' + ["main", "alt", "extend", "repeat"].map((id2) => '<button type="button" data-in44="' + id2 + '" hidden></button>').join("") + '</div><div class="in44-menu"></div>',
      "nr38-sheet inn44-sheet"
    ), this.menu44 = campInnMenu44(this.panel.querySelector(".in44-menu"), this.g, this.save), this.panel.addEventListener("click", (e) => {
      let button = e.target.closest("[data-in44]");
      button && !button.disabled && this.act(this.actions[button.dataset.in44]);
    }), this.draw();
  }
  stop() {
    this.guide?.listener.abort(), this.guide = null;
  }
  near(pos, r = 1.15) {
    let g = this.g;
    return !!pos && !g.passenger39?.aboard && !HarborLogic.sailing(g) && campForestNear40(g.world.hero, pos, r);
  }
  move(pos) {
    return pos && (this.near(pos, 0.45) || this.journal.navigateToTask({ spot: pos }));
  }
  route(kind, pos) {
    if (this.stop(), !this.move(pos)) {
      this.routeFailed = !0, this.draw();
      return;
    }
    this.routeFailed = !1;
    let listener = new AbortController(), opts = { capture: !0, signal: listener.signal };
    this.guide = { kind, pos, listener, at: this.g.time }, document.addEventListener("pointerdown", () => this.stop(), opts), window.addEventListener("keydown", (e) => {
      ["Escape", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyA", "KeyW", "KeyS", "KeyD"].includes(e.code) && this.stop();
    }, opts), this.hud.closeSheet();
  }
  tick() {
    let g = this.g, s = g.inn44, q = this.guide;
    if (q)
      if (!s || g.passenger39?.aboard || this.hud.sheetOpen || g.time - q.at > 360)
        this.stop();
      else if (q.kind === "watch" || q.kind === "hire")
        this.near(campInnDoor44) && (q.kind === "hire" && campInnHire44(g) && this.confirm(), this.open());
      else {
        if (q.kind === "order" && this.near(campInnDoor44)) {
          if (!campInnJob44(g)) {
            this.open();
            return;
          }
          if (this.confirm(), q.kind = "fit", s.host) {
            this.open();
            return;
          }
        }
        if (q.kind === "fit") {
          if (!s.fit) {
            this.save(), this.open();
            return;
          }
          let next = campInnTarget44(g);
          if (!next || !s.fit.hand && next.kind === "shop" && !campInnKits44(g)) {
            this.open();
            return;
          }
          (next.x !== q.pos.x || next.z !== q.pos.z) && (this.move(next) ? q.pos = next : this.open(!0));
        }
      }
    let t = performance.now();
    this.panel?.isConnected && t >= (this.paintAt || 0) && (this.paintAt = t + 220, this.draw());
  }
  confirm() {
    this.save(), pt.play("upgrade_bought", { vol: 0.38 });
  }
  act(key) {
    let g = this.g, s = g.inn44;
    if (!(!key || g.passenger39?.aboard)) {
      if (this.routeFailed = !1, key === "order") {
        if (!this.near(campInnDoor44)) {
          this.route("order", campInnDoor44);
          return;
        }
        if (campInnJob44(g) && (this.confirm(), !s.host && campInnKits44(g))) {
          this.route("fit", campInnTarget44(g));
          return;
        }
      } else if (key === "fit") {
        this.route(key, campInnTarget44(g));
        return;
      } else if (key === "hire") {
        if (!this.near(campInnDoor44)) {
          this.route(key, campInnDoor44);
          return;
        }
        campInnHire44(g) && this.confirm();
      } else if (key === "book")
        campInnBook44(g) && (this.save(), pt.play("merchant_bell", { vol: 0.44 }));
      else if (key === "repeat")
        campInnAuto44(g) && this.save();
      else if (key === "shop") {
        this.hud.openJoinery41();
        return;
      } else if (key === "food") {
        this.hud.openYard38();
        return;
      } else if (key === "cash") {
        this.hud.campWalkToTill();
        return;
      } else if (key === "watch") {
        this.route(key, campInnDoor44);
        return;
      }
      this.draw();
    }
  }
  draw() {
    let g = this.g, s = g.inn44, p = this.panel;
    if (!s || !p?.isConnected) return;
    let w = estateWords, q = (k) => p.querySelector(k), set = (el2, str) => {
      el2.textContent !== str && (el2.textContent = str);
    };
    this.menu44?.();
    let t = s.trip, f = s.fit, cost = campInnCosts44[s.rooms], meal = g.yard38.stock.meals, count = t?.size || 0, inside = t && ["supper", "toRoom", "stay"].includes(t.phase);
    p.querySelectorAll(".in44-keys svg").forEach((n, i) => {
      n.classList.toggle("in44-built", i < s.rooms), n.classList.toggle("in44-occupied", inside && i < count), n.classList.toggle("in44-fitting", !!f && i === s.rooms);
    }), set(q(".in44-stay b"), w("Номера", "Guest rooms") + " · " + s.rooms + "/3"), set(q(".in44-stay small"), s.guests ? w("Гостей · ", "Guests · ") + s.guests + w(" Выручка · ", " Takings · ") + s.gross + w(" мон.", " coins") : s.rooms ? w("Обед и ночлег · 38 мон.", "Dinner and lodging · 38 coins") : w("На Сосновом разъезде", "Pine Siding"));
    let actions = { main: "", alt: "", extend: "", repeat: "" }, texts = {
      order: s.rooms ? w("Пристроить номер", "Add a room") : w("Открыть первый номер", "Open the first room"),
      fit: f && f.placed >= f.need ? w("Установить мебель", "Fit the room") : f?.hand ? w("Отвезти мебель в гостиницу", "Bring the kit to the inn") : w("Забрать комплект у столяра", "Collect the joiner’s kit"),
      hire: w("Поселить хозяина · 36 мон. и обед", "Hire innkeeper · 36 coins and lunch"),
      book: w("Пригласить гостей", "Invite guests"),
      repeat: s.auto ? w("Приостановить приглашения", "Pause invitations") : w("Приглашать следующие группы", "Invite the next groups"),
      watch: w("К крыльцу гостиницы", "Walk to the inn"),
      food: w("В лесную кладовую", "Visit the pantry"),
      cash: w("К кассе за выручкой", "Walk to the till"),
      shop: w("В столярную мастерскую", "Visit the joiner")
    };
    cost && (texts.order += " · " + cost.coins + w(" мон.", " coins") + (s.rooms ? w(" и ", " + ") + cost.kits + w(" компл.", " kits") : ""));
    let note = "", missing = "", progress = null, canExpand = cost && s.guests >= cost.guests;
    if (f) {
      let supplied = f.placed + "/" + f.need;
      note = f.hand ? w("Комплект в вашей тележке. Подвезите его к крыльцу.", "A kit is on your cart. Bring it to the porch.") : s.h?.load ? w("Хозяин везёт мебель от столяра.", "The innkeeper is bringing a kit from the joiner.") : f.placed >= f.need ? w("У крыльца собирают мебель.", "The furniture is being fitted by the porch.") : campInnKits44(g) ? w("Готовая мебель ждёт у столяра.", "Finished furniture is waiting at the joinery.") : g.joinery41.ready && !campInnKits44(g) ? w("Первый комплект отложен для ярмарки. Гостиница получит следующий.", "The fair has reserved the first kit. The next one can go to the inn.") : w("Столяр собирает комплекты из трёх досок любой породы.", "The joiner makes each kit from three planks of any species."), note += " " + w("Установлено · ", "Installed · ") + supplied + ".", progress = { val: f.placed, max: f.need, label: w("Установлено комплектов", "Kits fitted") }, s.host ? (actions.main = this.near(campInnDoor44) ? "" : "watch", !s.h?.load && !campInnKits44(g) && !f.hand && (actions.alt = "shop")) : actions.main = f.hand || f.placed >= f.need || campInnKits44(g) ? "fit" : "shop";
    } else s.rooms || (note = w("Один комплект от столяра обставит первый номер. Гости приедут поездом.", "One kit from the joiner furnishes the first room. Guests arrive by train."), actions.main = "order");
    if (s.rooms) {
      if (t) {
        let guestText = {
          out: w("Гости идут из лагеря к поезду.", "Guests are walking to the camp train."),
          waitCamp: w("Гости ждут поезд в лагере. С собой возьмут обед для каждого.", "Guests are waiting for the camp train. Each will bring a meal."),
          rideNorth: w("Гости едут на Сосновый разъезд.", "Guests are on the train to Pine Siding."),
          toInn: w("Гости сошли на разъезде и идут к гостинице.", "The party is walking from the siding to the inn."),
          supper: w("На крыльце подают ужин из лагерной кладовой.", "Dinner from the camp pantry is being served."),
          toRoom: w("Гости расходятся по номерам.", "The guests are going to their rooms."),
          stay: w("Гости отдыхают в номерах. Расчёт при выезде.", "The guests are resting. They pay at checkout."),
          back: w("Гости расплатились и идут на разъезд. Выручка · ", "Guests checked out and are walking to the siding. Paid · ") + String(count * campInnRate44) + w(" мон.", " coins."),
          waitTown: w("Гости ждут обратный поезд.", "Guests are waiting for their train home."),
          rideHome: w("Поезд везёт гостей в лагерь.", "The train is taking the party home."),
          home: w("Гости возвращаются с вокзала.", "The guests are walking home from the station.")
        };
        f || (note = guestText[t.phase] || "");
        let mealsNeeded = count + (s.host && !s.credit ? 1 : 0) + (s.auto ? 2 : 0);
        !f && t.phase === "waitCamp" && (meal < mealsNeeded ? (note = w("Для отправления в кладовой нужны обеды · ", "Meals needed before departure · ") + meal + "/" + mealsNeeded + (s.auto ? w(". Два останутся в лагере.", ". Two will stay in camp.") : "."), actions.main = "food") : s.host && g.coins < 2 && (note = w("На смену хозяина нужны две монеты.", "The innkeeper needs two coins for this shift."), actions.main = "cash")), !actions.main && !this.near(campInnDoor44) && (actions.main = "watch");
      } else !s.auto && !f ? (actions.main = "book", note = w("Каждому гостю нужны свободная комната и обед. Оплата при выезде · 38 монет с гостя.", "Each guest needs a room and a meal. Each pays 38 coins at checkout.")) : f || (note = w("Хозяин встречает группы. На смену нужны две монеты и обед.", "The innkeeper welcomes each party for two coins and one meal."));
      !f && cost && canExpand && (actions.extend = "order"), !s.host && s.stays > 0 && !f && (actions.alt = "hire", t || (note = w("Хозяин сможет приглашать группы и возить мебель. На смену нужны две монеты и обед.", "The innkeeper can invite groups and haul kits. Each shift takes two coins and one meal."))), s.host && (actions.repeat = "repeat"), !f && cost && !canExpand && s.stays && !t && !s.auto && (note += " " + w("Для пристройки нужно принять гостей · ", "Guests needed for the next room · ") + s.guests + "/" + cost.guests + ".");
    }
    cost && actions.main === "order" && (g.coins < cost.coins ? (missing = "cash", note = w("На открытие номера · ", "Room budget · ") + g.coins + "/" + cost.coins + w(" монет.", " coins.")) : !campInnKits44(g) && !f && (actions.alt = "shop"), missing && (actions.alt = missing)), actions.alt === "hire" && (g.coins < 36 || meal < 1) && (note += " " + w("Для найма хозяина нужны 36 монет и обед.", "Hiring the innkeeper takes 36 coins and one lunch."), actions.alt = g.coins < 36 ? "cash" : "food", actions.alt === actions.main && (actions.alt = "")), this.routeFailed && (note = w("Тропа к гостинице пока закрыта.", "The path to the inn is still closed.")), set(q(".in44-note"), note);
    let bar = q(".in44-work");
    bar.hidden = !progress, progress && (bar.max = progress.max, bar.value = progress.val, bar.setAttribute("aria-label", progress.label)), this.actions = actions;
    for (let [slot, key] of Object.entries(actions)) {
      let btn = q("[data-in44=" + slot + "]");
      btn.hidden = !key, key && (set(btn, texts[key]), btn.disabled = !!g.passenger39?.aboard || key === "order" && g.coins < cost.coins || key === "hire" && (g.coins < 36 || meal < 1), key === "repeat" && btn.setAttribute("aria-pressed", String(s.auto)));
    }
  }
};
function campLocalGuide44(g, goal, stage) {
  if (!goal || g.estateWaypoint || g.estateFollow) return goal;
  let h = g.world.hero;
  if (!((h.x - goal.x) ** 2 + (h.z - goal.z) ** 2 > 256)) return goal;
  let inn = campInnOpen44(g) && Math.abs(h.x - campInnRooms44[1].x) < 6 && Math.abs(h.z - campInnDoor44.z) < 4.6, rack = campStoreOpen44(g) && campForestNear40(h, campStoreSite44, 4.8);
  if (!inn && !rack) return goal;
  let chosen = stage.walkRing44;
  return chosen?.visible && campForestNear40(chosen.position, goal, 2) || goal.id && g.journeyWalk?.site === goal.id ? goal : null;
}
var CampRaftDesk43 = class {
  constructor(g, hud, journal, save) {
    Object.assign(this, { g, hud, journal, save });
  }
  open(notice = "") {
    if (this.stop(), !campRaftReady43(this.g)) {
      this.hud.openConcession40();
      return;
    }
    this.notice = notice;
    let w = estateWords, stamp = campRaftStamp43(), cards = [[it.log, w("У весов", "At scales")], [stamp, w("На реке", "On river")], [it.plank, w("На складе", "On rack")]].map(([icon, title]) => '<div><i aria-hidden="true">' + icon + "</i><b></b><small>" + title + "</small></div>").join("");
    this.panel = this.hud.mountSheet(
      "raft43",
      stamp,
      w("Лесосплав", "Timber rafting"),
      '<div class="rf43-stocks">' + cards + '</div><div class="rf43-band"><b></b><span></span></div><p class="rf43-note" role="status"></p><progress class="rf43-progress" max="1" hidden></progress><div class="rf43-actions"><button type="button" data-rf43="main"></button><button type="button" data-rf43="other" hidden></button><button type="button" data-rf43="upgrade" hidden></button><button type="button" data-rf43="pause" hidden></button></div><div class="rf43-contract" hidden></div>',
      "nr38-sheet rf43-sheet"
    ), this.panel.addEventListener("click", (e) => {
      let btn = e.target.closest("button[data-rf43]");
      btn && !btn.disabled && this.act(btn.dataset.rf43);
    }), this.paintWharf = typeof campWharfDesk43 == "function" ? campWharfDesk43(this.panel.querySelector(".rf43-contract"), this.g, this.hud, this.save) : null, this.draw();
  }
  stop() {
    this.guide?.listener.abort(), this.guide = null;
  }
  near(spot, r) {
    return campRaftNear43(this.g, spot, r);
  }
  go(spot) {
    return this.near(spot, 0.45) || this.journal.navigateToTask({ spot });
  }
  start(action, spot) {
    if (this.stop(), !spot || !this.go(spot)) {
      this.notice = estateWords("К этому берегу пока нет открытой тропы.", "There is no open path to this bank yet."), this.draw();
      return;
    }
    let s = this.g.raft43, listener = new AbortController(), opts = { capture: !0, signal: listener.signal };
    this.guide = { action, spot, listener, launched: !!s.raft?.manual, before: s.manualRuns, started: this.g.time }, document.addEventListener("pointerdown", () => this.stop(), opts), window.addEventListener("keydown", (e) => {
      ["Escape", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code) && this.stop();
    }, opts), this.hud.closeSheet();
  }
  price(key) {
    let level = this.g.raft43.level;
    if (key === "build") return { coins: 45, planks: 4 };
    if (key === "hire") return { coins: 54, meal: 1 };
    let next = campRaftKits43[level];
    return next ? { coins: next.coins, planks: next.boards, proof: next.produced } : null;
  }
  need(key) {
    let g = this.g, s = g.raft43, p = this.price(key), planks = campRaftFreePlanks43(g) + (key === "upgrade" ? campRaftCount43(s.boards) : 0);
    return key === "upgrade" && s.produced < p.proof ? { help: "", have: s.produced, want: p.proof } : g.coins < p.coins ? { help: "till", have: g.coins, want: p.coins } : p.planks && planks < p.planks ? { help: "depot", have: planks, want: p.planks } : p.meal && g.yard38.stock.meals < 1 ? { help: "pantry", have: 0, want: 1 } : null;
  }
  complete(key) {
    let g = this.g, n = key === "take" ? campRaftPickup43(g) : key === "build" ? campRaftBuild43(g) : key === "hire" ? campRaftHire43(g) : campRaftUpgrade43(g);
    return n && (this.save(), pt.play(key === "take" ? "pickup_log" : "upgrade_bought", { vol: 0.4 })), key === "take" && n ? estateWords("Доски в рюкзаке · ", "Planks in the pack · ") + n : "";
  }
  act(slot) {
    let g = this.g, s = g.raft43, key = this.actions?.[slot];
    if (!(!key || g.passenger39?.aboard)) {
      if (this.notice = "", ["build", "hire", "upgrade", "take"].includes(key)) {
        if (key !== "take" && this.need(key)) return;
        let spot = key === "take" || key === "upgrade" ? campRaftMill43 : campRaftBoom43;
        if (!this.near(spot)) {
          this.start(key, spot);
          return;
        }
        this.notice = this.complete(key);
      } else if (key === "work") {
        this.start("work", campRaftTarget43(g));
        return;
      } else if (key === "watch") {
        this.start("watch", campRaftMill43);
        return;
      } else if (key === "forest") {
        this.hud.openConcession40();
        return;
      } else if (key === "pantry") {
        this.hud.openYard38();
        return;
      } else if (key === "depot") {
        this.hud.openTimberDepot38();
        return;
      } else if (key === "till") {
        this.hud.campWalkToTill();
        return;
      } else key === "pause" && s.worker && (campRaftToggle43(g), this.save());
      this.draw();
    }
  }
  tick() {
    let g = this.g, s = g.raft43, q = this.guide;
    if (q)
      if (!s || g.passenger39?.to || this.hud.sheetOpen || g.time - q.started > 210)
        this.stop();
      else if (q.action !== "work") {
        if (this.near(q.spot)) {
          let notice = q.action === "watch" ? "" : this.complete(q.action);
          this.open(notice);
        }
      } else {
        q.launched = q.launched || !!s.raft?.manual || s.manualRuns > q.before;
        let next = q.launched ? campRaftMill43 : campRaftTarget43(g);
        next ? next.x !== q.spot.x || next.z !== q.spot.z ? this.go(next) ? q.spot = next : this.open() : q.launched && this.near(campRaftMill43) && s.manualRuns > q.before && (this.save(), this.open(estateWords("Плот принят. Водяное колесо подаёт брёвна на пилу.", "The raft has arrived. The waterwheel feeds the logs to the saw."))) : this.open();
      }
    let now = performance.now();
    this.panel?.isConnected && now >= (this.nextPaint || 0) && (this.nextPaint = now + 220, this.draw());
  }
  draw() {
    let g = this.g, s = g.raft43, p = this.panel;
    if (!s || !p?.isConnected) return;
    let w = estateWords, q = (k) => p.querySelector(k), set = (el2, value) => {
      let text = String(value);
      el2.textContent !== text && (el2.textContent = text);
    }, count = campRaftCount43, hand = count(s.hand), load = count(s.carrier.load), afloat = s.raft ? count(s.raft.cargo) : 0, ready = count(s.boards), intake = count(s.intake), room = campRaftRoom43(g), available = campRaftAvailable43(g), target = campRaftTarget43(g), rail = g.yard38.stock.meals, cells = p.querySelectorAll(".rf43-stocks b");
    [g.forestLine38.concession40.stock, afloat, ready + "/" + room].forEach((v, i) => set(cells[i], v));
    let work = target && ["scales", "boom"].includes(target.kind) ? "work" : "", canTake = ready > 0 && g.bag.length + g.pending.length < g.cap, actions = { main: "", other: "", upgrade: "", pause: s.worker ? "pause" : "" }, note = "", status = "", hint = "";
    s.built ? (status = s.worker ? w("Сплавщик · ", "Raftsman · ") + (s.auto ? w("на смене", "on duty") : w("выходной", "off duty")) : w("Ручной сплав", "Hand rafting"), hint = w("Распилено · ", "Sawn · ") + s.produced, hand ? note = w("Брёвна в вашей тележке · ", "Logs on your cart · ") + hand + w(". Отвезите их от весов к запани.", ". Haul them from the scales to the boom.") : afloat ? note = w("Плот идёт к водяной пилораме. На нём брёвен · ", "The raft is heading to the watermill. Logs aboard · ") + afloat : load ? note = w("Сплавщик везёт от весов к реке брёвна · ", "The raftsman is hauling logs to the river · ") + load : ready >= room ? note = w("Полки заполнены. Заберите доски у пилы или отправьте покупателю.", "The rack is full. Take the planks at the mill or ship them to a buyer.") : s.worker && s.auto && !s.shifts && (!s.rations || g.coins < 2) ? s.rations ? note = w("На следующие два сплава нужны 2 монеты и один обед.", "The next two runs need two coins and one meal.") : note = s.mealWagon ? w("Обед сплавщика в поезде.", "The raftsman’s lunch is on the train.") : s.mealOrder ? w("Первый обед ждёт погрузки в лагере.", "The first lunch is waiting for the train at camp.") : w("Сплавщик ждёт обед из лагерной кладовой.", "The raftsman is waiting for lunch from the camp pantry.") : available ? s.worker && s.auto && available < 4 ? note = w("Для рейса сплавщик ждёт четыре свободных бревна у весов.", "The raftsman waits for four spare logs at the scales.") : s.saw || intake ? note = w("Колесо крутит пилу. Каждое бревно даёт доску той же породы.", "The wheel drives the saw. Each log yields one plank of the same species.") : s.manualRuns ? s.worker ? s.auto ? note = w("Обед и 2 монеты оплачивают два сплава.", "One lunch and two coins pay for two runs.") : note = w("Сплавщик отдыхает. Можно самому отвезти брёвна.", "The raftsman is off duty. You can haul the next load.") : note = w("Первый плот принят. Можно поселить сплавщика у запани.", "Your first raft arrived. A raftsman can now move in by the boom.") : note = w("Заберите свободные брёвна у весов и отвезите к воде. Плот пойдёт сам.", "Collect spare logs at the scales and bring them to the water. The raft floats downstream.") : note = w("Свободных брёвен пока нет. У весов остаётся запас для мастерских и оплаченных заказов.", "No logs are free yet. The scales keep timber for workshops and existing orders."), hand ? actions.main = "work" : afloat && !this.near(campRaftMill43) ? actions.main = "watch" : !s.worker && s.manualRuns ? actions.main = "hire" : work ? actions.main = "work" : canTake ? actions.main = "take" : !available && !(s.saw || intake || afloat || load) ? actions.main = "forest" : this.near(campRaftMill43) || (actions.main = "watch"), !s.worker && s.manualRuns && actions.main !== "hire" ? actions.other = "hire" : canTake && actions.main !== "take" ? actions.other = "take" : work && actions.main !== "work" ? actions.other = "work" : s.worker && s.auto && !s.shifts && !s.rations && !s.mealOrder && !s.mealWagon && rail <= 2 && (actions.other = "pantry"), s.level < 2 && s.produced >= this.price("upgrade").proof ? actions.upgrade = "upgrade" : s.level < 2 && !this.notice && !actions.upgrade && s.manualRuns && (hint = s.produced + "/" + this.price("upgrade").proof + " " + w("дос. до навеса", "planks to expand"))) : (actions.main = "build", status = w("Верхняя запань", "Upper log boom"), note = w("У верхнего берега строят запань. Ниже по течению плот примет водяная пилорама.", "Build the log boom upstream. The watermill receives the timber downstream."));
    let missing = ["build", "hire"].includes(actions.main) ? this.need(actions.main) : null;
    missing && (missing.help === "till" ? note = w("В кошельке ", "In the purse ") + missing.have + "/" + missing.want + w(" монет.", " coins.") : missing.help === "depot" ? note = w("Доступные доски · ", "Available planks · ") + missing.have + "/" + missing.want + w(". Подойдёт любая порода.", ". Any species will do.") : missing.help === "pantry" && (note = w("Для первой смены нужен обед из кладовой лесного двора.", "The first shift needs a meal from the forest yard pantry.")), actions.other || (actions.other = missing.help)), set(q(".rf43-band b"), status), set(q(".rf43-band span"), hint), set(q(".rf43-note"), this.notice || note);
    let bar = q(".rf43-progress");
    bar.hidden = !s.raft, s.raft && (bar.value = s.raft.p, bar.setAttribute("aria-label", w("Путь плота", "Raft passage"))), this.actions = actions;
    let upgrade = s.level < 2 ? this.price("upgrade") : null, names = {
      build: w("Поставить запань · 45 мон. + 4 дос.", "Build log boom · 45 coins + 4 planks"),
      hire: w("Поселить сплавщика · 54 мон. + обед", "House raftsman · 54 coins + lunch"),
      work: hand ? w("Отвезти брёвна на реку", "Haul logs to the river") : w("Отправить плот от весов", "Haul timber from the scales"),
      watch: w("К водяной пилораме", "Walk to the watermill"),
      take: w("Взять доски у пилы", "Collect sawn planks"),
      pause: s.auto ? w("Дать выходной", "Give a rest day") : w("Вернуть сплавщика", "Resume rafting"),
      till: w("К кассе", "Go to the till"),
      pantry: w("К кладовой", "View the pantry"),
      forest: w("К лесным делянкам", "Visit the woodlots"),
      depot: w("На склад досок", "View plank depot"),
      upgrade: upgrade ? w("Расширить склад · ", "Expand rack · ") + upgrade.coins + w(" мон. + ", " coins + ") + upgrade.planks + w(" дос.", " planks") : ""
    };
    for (let [slot, key] of Object.entries(actions)) {
      let btn = q("[data-rf43=" + slot + "]");
      btn.hidden = !key, key && (set(btn, names[key]), btn.disabled = !!g.passenger39?.aboard || ["build", "hire", "upgrade"].includes(key) && !!this.need(key), key === "pause" && btn.setAttribute("aria-pressed", String(s.auto)));
    }
    this.paintWharf?.();
  }
}, CampSlobodaDesk42 = class {
  constructor(g, hud, journal, save) {
    Object.assign(this, { g, hud, journal, save });
  }
  open(notice = "") {
    let g = this.g, w = estateWords;
    if (!campSlobodaReady42(g)) {
      this.hud.openHabitat38("town");
      return;
    }
    this.stop(), this.notice = notice;
    let stores = [["grain", w("Снопы", "Sheaves")], ["bread", w("В пекарне", "At the oven")], ["rail", w("В пути", "In transit")]].map(([icon, label]) => '<div><span aria-hidden="true">' + campSlobodaStamp42(icon) + "</span><strong></strong><small>" + label + "</small></div>").join("");
    this.panel = this.hud.mountSheet(
      "sloboda42",
      campSlobodaStamp42("bread"),
      w("Хлебная слобода", "Bakers’ hamlet"),
      '<div class="sl42-stores">' + stores + '</div><div class="sl42-town"><b></b><span></span></div><p class="sl42-hint" role="status"></p><progress class="sl42-progress" max="1" hidden></progress><div class="sl42-actions"><button type="button" data-sl42="main"></button><button type="button" data-sl42="other" hidden></button><button type="button" data-sl42="pause" hidden></button></div><div class="sl42-contract" hidden><p></p><button type="button" data-sl42="contract"></button></div><div class="sl42-fair" hidden></div>',
      "nr38-sheet sl42-sheet"
    ), campBreadMount46(this), this.paintFair42 = typeof campBreadFairDesk42 == "function" ? campBreadFairDesk42(this.panel.querySelector(".sl42-fair"), g, this.hud, this.save) : null, this.panel.addEventListener("click", (e) => {
      let id2 = e.target.closest("[data-sl42]")?.dataset.sl42;
      id2 && this.act(id2);
    }), this.draw();
  }
  stop() {
    this.guide?.listener.abort(), this.guide = null;
  }
  route(spot) {
    return campSlobodaNear42(this.g, spot, 0.48) ? !0 : this.journal.navigateToTask({ spot });
  }
  start(kind, spot) {
    if (this.stop(), !this.route(spot)) {
      this.notice = estateWords("До этой площадки пока нет тропы.", "This plot has no open path yet."), this.draw();
      return;
    }
    let s = this.g.sloboda42, listener = new AbortController(), opts = { capture: !0, signal: listener.signal };
    this.guide = {
      kind,
      spot,
      listener,
      start: this.g.time,
      handBaked: s.handBaked,
      handHarvest: s.handHarvest,
      people: s.people.length,
      houses: s.houses,
      hadBread: !!s.handBread,
      hadGrain: !!s.handGrain
    }, document.addEventListener("pointerdown", () => this.stop(), opts), window.addEventListener("keydown", (e) => {
      ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Escape"].includes(e.code) && this.stop();
    }, opts), this.hud.closeSheet();
  }
  expansion() {
    let s = this.g.sloboda42;
    return s.houses === s.people.length && s.houses < 3 ? "build" : s.houses > s.people.length && s.handBaked ? "hire" : "";
  }
  price(kind) {
    let s = this.g.sloboda42;
    return kind === "build" ? campSlobodaCosts42[s.houses] : { coins: campSlobodaFees42[s.people.length], boards: 0 };
  }
  missing(kind) {
    let g = this.g, cost = this.price(kind);
    return !cost || g.coins < cost.coins ? "till" : kind === "build" && campSlobodaBoards42(g) < cost.boards ? "depot" : kind === "hire" && g.yard38.stock.meals < 1 ? "pantry" : "";
  }
  buy(kind) {
    let ok = kind === "build" ? campSlobodaBuild42(this.g) : campSlobodaHire42(this.g);
    return ok && (this.save(), pt.play("upgrade_bought", { vol: 0.49 })), ok;
  }
  act(id2) {
    let g = this.g, s = g.sloboda42;
    if (g.passenger39?.aboard) return;
    let key = ["contract", "pause"].includes(id2) ? id2 : this.buttons?.[id2];
    if (this.notice = "", key === "build" || key === "hire") {
      if (key !== this.expansion() || this.missing(key)) {
        this.draw();
        return;
      }
      if (!campSlobodaNear42(g, campSlobodaOffice42)) {
        this.start(key, campSlobodaOffice42);
        return;
      }
      this.buy(key);
    } else if (key === "work") {
      let spot = campSlobodaTarget42(g);
      if (spot) {
        this.start("work", spot);
        return;
      }
    } else if (key === "contract")
      typeof campStreetToggle42 == "function" && campStreetToggle42(g) && this.save();
    else if (key === "pause")
      s.people.length && (s.auto = !s.auto, g.estateCommitted = !0, this.save());
    else if (key === "till") {
      this.hud.campWalkToTill();
      return;
    } else if (key === "depot") {
      this.hud.openTimberDepot38();
      return;
    } else if (key === "pantry") {
      this.hud.openYard38();
      return;
    } else if (key === "visit") {
      this.start("visit", campSlobodaOven42);
      return;
    }
    this.draw();
  }
  tick() {
    let g = this.g, s = g.sloboda42, q = this.guide;
    if (!s) return;
    if (q)
      if (g.passenger39?.to || this.hud.sheetOpen || g.time - q.start > 220)
        this.stop();
      else if (q.kind === "build" || q.kind === "hire")
        campSlobodaNear42(g, campSlobodaOffice42) && (s.people.length === q.people && s.houses === q.houses && this.expansion() === q.kind && this.buy(q.kind), this.open());
      else if (q.kind === "visit")
        campSlobodaNear42(g, q.spot) && this.open();
      else {
        s.handBread && (q.hadBread = !0), s.handGrain && (q.hadGrain = !0);
        let target = campSlobodaTarget42(g), atOven = campSlobodaNear42(g, campSlobodaOven42);
        q.hadBread && !s.handBread && campSlobodaNear42(g, campSlobodaStation42, 2.1) ? (this.save(), this.open(estateWords("Хлеб на платформе. Его заберёт поезд в лагерь.", "Bread is on the platform for the next train to camp."))) : s.oven?.hand && atOven ? q.spot = campSlobodaOven42 : target && (q.spot.kind !== target.kind || q.spot.x !== target.x || q.spot.z !== target.z) ? this.route(target) ? q.spot = target : this.open() : !target && !s.oven?.hand && (q.hadGrain || s.handHarvest > q.handHarvest || s.handBaked > q.handBaked) && this.open();
      }
    let now = performance.now();
    this.panel?.isConnected && now >= (this.next || 0) && (this.next = now + 220, this.draw());
  }
  plan() {
    let g = this.g, s = g.sloboda42, w = estateWords, n = s.people.length, target = s.houses ? campSlobodaTarget42(g) : null, expand = this.expansion(), work = target ? "work" : "", firstRun = !s.delivered && (s.handBread || s.bread || s.oven?.hand || !s.handBaked), main = "", other = "", note = "";
    !s.contract?.active && expand && (!s.houses || (!firstRun || !work) && !s.handGrain && !s.handBread) ? (main = expand, other = work) : (main = work, other = expand), s.houses ? s.handBread ? note = w("Хлеб у вас. Отнесите корзину на платформу разъезда.", "Carry your bread basket to the siding platform.") : s.oven?.hand ? note = w("Побудьте у печи, пока хлеб подрумянится.", "Stay by the oven while your bread browns.") : s.handGrain ? note = w("Отнесите снопы от поля к печи. Трёх хватит на четыре буханки.", "Carry your grain to the oven. Three sheaves bake four loaves.") : !s.handHarvest && s.houses ? note = w("Подойдите к золотым колосьям. Потом отнесите снопы к печи.", "Walk up to the golden wheat, then take the sheaves to the oven.") : s.bread && !n || target?.kind === "station" ? note = w("От разъезда хлеб едет в кладовую лесного двора.", "The train takes bread from the siding to the forest yard pantry.") : s.oven ? note = w("Пекарь следит за печью. Из трёх снопов будет четыре буханки.", "The baker is tending the oven. Three sheaves make four loaves.") : s.dock || s.wagon ? note = s.wagon ? w("Хлеб в поезде. На остановке в лагере его примет кладовая.", "Bread is on the train. The pantry receives it at camp.") : w("Корзины ждут поезда на Сосновом разъезде.", "The bread baskets are waiting for the train at Pine siding.") : n && !s.auto ? note = w("У жителей выходной. Поле и печь открыты для вас.", "The residents are off duty. The field and oven are yours to use.") : n && s.auto && g.coins < 2 ? note = w("Новая смена стоит 2 монеты и один обед.", "A fresh shift costs two coins and one meal.") : !target && s.beds.every((b) => b.growth < 1) ? note = w("Рожь набирает силу. На спелых колосьях появится золотое зерно.", "The rye is growing. Ripe ears turn gold.") : s.handBaked ? n ? note = w("Обед и 2 монеты оплачивают четыре работы одного жителя.", "One meal and two coins cover four tasks for a resident.") : note = w("Первый хлеб готов. В свободный дом можно поселить земледельца.", "Your first bread is ready. A farmer can move into the vacant cottage.") : note = w("У печи три снопа превращаются в четыре буханки.", "Three sheaves at the oven make four loaves.") : note = w("Дом, поле и общая печь у Соснового разъезда. Подойдут доски любой породы.", "A cottage, a field and a shared oven at Pine siding. Any plank species will do."), s.auto && n && !s.handBread && !s.handGrain && !s.oven && !s.people.some((p) => p.load) && s.people.every((p) => !p.shifts) && !s.rations && !s.people.some((p) => p.mealCredit) && (note = s.mealWagon ? w("Обеды для жителей едут на разъезд.", "Lunches for the residents are on the train.") : s.mealOrder ? w("Первый обед ждёт поезда в лагере.", "The first lunch is awaiting pickup in camp.") : w("Жителям нужен обед. Поезд везёт излишки из кладовой лагеря.", "The residents need a meal. The train brings spare food from the pantry."), !s.mealWagon && !s.mealOrder && !other && (other = "pantry"));
    let growLabel = () => {
      let cost = this.price(expand);
      return expand === "hire" ? w("Поселить ", "Hire a ") + campSlobodaRole42(n) + " · " + cost.coins + w(" мон. + 1 обед", " coins + 1 meal") : w("Построить дом", "Build cottage") + " · " + cost.coins + w(" мон. + ", " coins + ") + cost.boards + " " + w("дос.", "planks");
    }, names = { work: target?.kind === "field" ? w("Сжать рожь", "Reap the rye") : target?.kind === "station" ? w("Отнести хлеб к поезду", "Take bread to the train") : s.handGrain ? w("Отнести снопы к печи", "Take grain to the oven") : s.bread ? w("Взять хлеб у печи", "Collect baked bread") : w("К печи", "Go to the oven"), visit: w("К пекарне", "Visit the bakery"), till: w("К кассе", "Go to the till"), depot: w("На склад досок", "View plank depot"), pantry: w("К кладовой двора", "View the pantry") };
    if (expand && (names[expand] = growLabel()), main === expand && expand) {
      let missing = this.missing(expand), price = this.price(expand);
      missing ? (missing === "till" && (note = w("В кошельке ", "In your purse ") + g.coins + "/" + price.coins + w(" монет. Выручка ждёт в кассе.", " coins. Collect earnings at the till.")), missing === "depot" && (note = w("Доски для дома · ", "Planks for the cottage · ") + campSlobodaBoards42(g) + "/" + price.boards + w(". Подойдёт любая порода.", ". All wood species count.")), missing === "pantry" && (note = w("Для новосёла нужен готовый обед из кладовой лесного двора.", "A new resident needs one meal from the forest yard pantry.")), other = work || missing) : expand === "hire" && !s.oven && !s.handBread && (note = [w("Земледелец сожнёт рожь и принесёт снопы к печи.", "The farmer reaps the rye and brings grain to the oven."), w("Пекарь будет выпекать хлеб и относить его к поезду.", "The baker bakes bread and takes it to the train."), w("Возчик заберёт хлеб у печи. Пекарь сможет сразу начать следующую партию.", "The carter takes bread to the train, freeing the baker for another batch.")][n]);
    }
    return !main && !campSlobodaNear42(g, campSlobodaOven42) && (main = "visit"), { main, other, note, names };
  }
  draw() {
    let p = this.panel;
    if (!p?.isConnected) return;
    let g = this.g, s = g.sloboda42, w = estateWords, q = (k) => p.querySelector(k), set = (el2, v) => {
      v = String(v), el2.textContent !== v && (el2.textContent = v);
    }, plan = this.plan();
    this.buttons = { main: plan.main, other: plan.other };
    let bar = q(".sl42-progress");
    bar.hidden = !s.oven, s.oven && (bar.value = 1 - s.oven.left / s.oven.total, bar.setAttribute("aria-label", w("Выпечка", "Baking")));
    for (let id2 of ["main", "other"]) {
      let key = this.buttons[id2], b = q("[data-sl42=" + id2 + "]");
      b.hidden = !key, key && (set(b, plan.names[key]), b.disabled = !!g.passenger39?.aboard || (key === "hire" || key === "build") && !!this.missing(key));
    }
    let pause = q("[data-sl42=pause]");
    pause.hidden = !s.people.length, pause.hidden || (pause.disabled = !!g.passenger39?.aboard, pause.setAttribute("aria-pressed", String(s.auto)), set(pause, s.auto ? w("Дать выходной", "Give a rest day") : w("Вернуть на смену", "Resume work")));
    let c = s.contract, section = q(".sl42-contract"), available = !!c && typeof campStreetToggle42 == "function" && s.people.length > 0, moving = c ? c.out.length + c.dock.length + c.carrier.load.length : 0;
    if (section.hidden = !available || s.people.length >= 3 && !c.fund && !moving && !c.back.length && !c.returnDock.length && !c.site.length, !section.hidden) {
      let btn = q("[data-sl42=contract]"), need = campStreetNeed42(s), line = "";
      if (c.active) {
        let price = need ? campSlobodaCosts42[s.houses].coins : campSlobodaFees42[s.people.length];
        line = (need ? w("Дом ", "Cottage ") + (s.houses + 1) : w("Заселение", "Move-in")) + " · " + Math.min(c.fund, price) + "/" + price + w(" мон.", " coins"), c.fund > price && (line += w(" · остаток ", " · surplus ") + (c.fund - price)), need || (line += w(" · обед ", " · meal ") + Math.min(1, s.rations) + "/1"), need && (line += w(" · доски ", " · planks ") + c.site.length + "/" + need), moving && (line += w(" · в пути ", " · arriving ") + moving);
      } else (c.back.length || c.returnDock.length || moving || c.site.length) && (line = w("Неиспользованные доски возвращаются на склад.", "Unused planks are returning to the depot."));
      let balance = section.querySelector("p");
      balance.hidden = !line, line && set(balance, line), btn.setAttribute("aria-pressed", String(c.active)), btn.disabled = !!g.passenger39?.aboard || s.people.length >= 3 && !c.active, set(btn, w("Доля выручки · 25%", "Trade share · 25%"));
    }
    this.paintFair42?.(), campBreadDraw46(this, plan);
  }
};
function campJoineryFocusSource50(d) {
  let p = d.panel;
  requestAnimationFrame(() => {
    if (!p?.isConnected) return;
    let rail = p.querySelector(".jn50-rail");
    if (!rail || rail.hidden) return;
    rail.closest("details").open = !0;
    let control = rail.querySelector("[data-plank50=send]"), target = control && !control.hidden && !control.disabled ? control : rail;
    rail.scrollIntoView({ block: "center" }), target.focus({ preventScroll: !0 });
  });
}
function campJoineryBack50(hud, p, label, action) {
  let head = p.querySelector(".sheet-h"), back = head.querySelector(".eh46-back");
  if (!back) {
    back = hud.estate46.backButton("join", action), head.prepend(back);
    let icon = head.querySelector(".ico");
    icon && (icon.hidden = !0);
  }
  back.onclick = action, back.title = label, back.setAttribute("aria-label", label);
}
function campJoineryWharf50(d) {
  let hud = d.hud, branch = d.panel?.dataset.ebranch, depot = d.panel?.plankDepotBranch50;
  hud.openRaft43();
  let p = hud.sheet, tab = p?.querySelector("[data-rv46tab=wharf]");
  tab && (tab.click(), campJoineryBack50(hud, p, estateWords("Назад в столярную", "Back to joinery"), () => {
    depot !== void 0 ? campJoineryFromDepot50(d, depot) : branch ? hud.estate46.into(branch, () => d.open()) : d.open();
    let intake = d.panel?.querySelector("[data-stock44=accept]");
    requestAnimationFrame(() => {
      intake?.isConnected && (intake.scrollIntoView({ block: "nearest" }), intake.focus({ preventScroll: !0 }));
    });
  }));
}
function campJoineryFromDepot50(d, depotBranch = null) {
  let hud = d.hud;
  if (!campPlankInfo50(d.g).open) return !1;
  let fromDepot = hud.sheet?.querySelector(".dep38-sheet") || depotBranch !== null, origin = depotBranch ?? hud.sheet?.reopenMillRack56 ?? hud.sheet?.dataset.ebranch ?? "";
  d.open();
  let p = d.panel;
  return p?.isConnected ? (fromDepot && (p.plankDepotBranch50 = origin, campJoineryBack50(hud, p, estateWords("Назад на лесной склад", "Back to the timber depot"), () => {
    typeof origin == "function" ? origin() : origin ? hud.estate46.into(origin, () => hud.openTimberDepot38()) : hud.openTimberDepot38();
    let entry = hud.sheet?.querySelector("[data-plank50-entry]");
    entry && !entry.hidden && (entry.scrollIntoView({ block: "nearest" }), entry.focus({ preventScroll: !0 }));
  })), campJoineryFocusSource50(d), !0) : !1;
}
function campJoinerySourceVisit50(d) {
  let branch = d.panel?.dataset.ebranch, depot = d.panel?.plankDepotBranch50;
  if (d.walk(campPlankSaw50, "planks50")) {
    d.guide.branch50 = branch, d.guide.depotBranch50 = depot;
    return;
  }
  d.plankWalkError50 = performance.now() + 2200, d.draw();
}
function campJoinerySourceArrived50(d) {
  let { branch50, depotBranch50 } = d.guide;
  if (d.cancel(), depotBranch50 !== void 0) {
    campJoineryFromDepot50(d, depotBranch50);
    return;
  }
  branch50 && d.hud.estate46 ? d.hud.estate46.into(branch50, () => d.open()) : d.open(), campJoineryFocusSource50(d);
}
function campJoineryRouteText50(info, w) {
  let number = (n) => n ? " · " + n : "", left = info.platform ? w(" · ждут ", " · waiting ") + info.platform : "";
  switch (info.phase) {
    case "loading":
    case "toCamp":
      return w("К станции", "To the station") + number(info.cart);
    case "waitCamp":
      return (info.waiting === "wagon" ? w("Ждёт вагона", "Awaiting wagon space") : w("На платформе", "At the platform")) + number(info.platform);
    case "up":
      return w("В поезде", "On the train") + number(info.wagon) + left;
    case "toShop":
      return w("К столярной", "To the joinery") + number(info.cart) + left;
    case "unload":
      return (info.waiting === "rack" ? w("Склад полон", "Stockroom full") : w("Разгрузка", "Unloading")) + number(info.cart);
    case "toRidge":
    case "waitRidge":
    case "down":
    case "back":
      return info.platform ? w("За остатком", "Returning for planks") + number(info.platform) : w("Возвращается", "Returning");
  }
  return info.waiting === "rack" || info.space < 1 ? w("Склад полон", "Stockroom full") : info.waiting === "food" ? w("Нужен обед", "Needs a meal") : info.waiting === "reserve" || info.stock && !info.free ? w("Доски под заказ", "Boards reserved") : info.free ? w("Можно взять · ", "Available · ") + info.free : w("Ждём доски", "Awaiting boards");
}
function campJoineryDelivery50(d, det) {
  let g = d.g, w = estateWords, text = campTownText46, row = document.createElement("section");
  row.className = "jn50-rail", row.tabIndex = -1, row.innerHTML = '<div class="jn50-source">' + campEstateIcon46("train") + '<div><b></b><small data-plank50="status"></small></div><button type="button" data-plank50="send"></button></div><div class="jn50-hire"><div><b></b><small></small></div><button type="button" data-plank50="staff"></button></div>';
  let p = (k) => row.querySelector("[data-plank50=" + k + "]"), go2 = p("send"), status = p("status"), team = row.querySelector(".jn50-hire"), staff = p("staff");
  row.querySelector(".jn50-source b").textContent = w("С пилорамы лагеря", "From the camp mill"), team.querySelector("b").textContent = w("Экспедитор", "Freight porter");
  let paint = () => {
    let i = campPlankInfo50(g);
    if (row.hidden = !i.open, row.hidden) return;
    let free = Math.min(i.free, i.capacity, i.space), home = i.phase === "home", aboard = !!g.passenger39?.aboard;
    text(status, performance.now() < (d.plankWalkError50 || 0) ? w("Путь занят", "Path blocked") : campJoineryRouteText50(i, w));
    let next = i.canOrder ? "send" : home && !i.near && !aboard && free > 0 ? "visit" : "";
    if (row.dataset.inTransit = String(!home), go2.hidden = !home, go2.disabled = !next, go2.dataset.action = next, text(go2, next === "visit" ? w("К пиле", "To the mill") : free > 0 ? w("Отправить · ", "Send · ") + free : w("Отправить", "Send")), team.hidden = !i.trips, team.hidden) return;
    let canVisit = !i.near && !aboard && g.coins >= i.cost && i.food >= i.mealCost;
    staff.dataset.action = i.hired ? i.canToggle ? "toggle" : "" : i.canHire ? "hire" : canVisit ? "visit" : "", staff.disabled = !staff.dataset.action, text(team.querySelector("small"), i.hired ? i.auto ? w("На смене", "On duty") : w("Выходной", "Off duty") : i.cost + w(" мон. · ", " coins · ") + i.mealCost + w(" обед", " meal")), i.hired ? (staff.setAttribute("role", "switch"), staff.setAttribute("aria-checked", String(i.auto)), staff.setAttribute("aria-label", w("Автоподвоз досок", "Automatic plank deliveries"))) : (staff.removeAttribute("role"), staff.removeAttribute("aria-checked"), staff.removeAttribute("aria-label")), text(staff, i.hired ? w("Авто", "Auto") : staff.dataset.action === "visit" ? w("К пиле", "To the mill") : w("Нанять", "Hire"));
  };
  return row.onclick = (e) => {
    let btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    if (btn.dataset.action === "visit") {
      campJoinerySourceVisit50(d);
      return;
    }
    let fn2 = { send: campPlankOrder50, hire: campPlankHire50, toggle: campPlankToggle50 }[btn.dataset.action];
    fn2 && fn2(g) && (d.save(), btn.dataset.action !== "toggle" && pt.play("upgrade_bought", { vol: 0.36 })), d.draw();
  }, det.querySelector(".wh43-buttons").before(row), paint;
}
function campJoineryOrderText50(g) {
  let w = estateWords, s = g.benchOrders41, t = s.ticket;
  return t ? t.worker.phase === "fit" ? s.orders < 3 ? w("Сборка на месте", "Fitting the bench") : w("Приёмка мебели", "Receiving furniture") : t.landed || t.worker.load ? w("У заказчика", "At the destination") : t.car ? w("Поезд везёт · ", "On the train · ") + t.car : t.dock ? w("На платформе · ", "At the platform · ") + t.dock : s.picker.load ? w("Носильщик у поезда", "Porter to the train") : w("Ждёт комплект", "Awaiting a kit") : s.exit ? s.exit.cart ? w("Возчик едет в гостиницу", "Cart to the inn") : w("Заказ оплачен", "Order paid") : s.orders >= 3 && !g.market40.open ? w("Нужны торговые ряды", "Open the market") : w("Свободный заказ", "Available order");
}
function campJoineryFinish50(d, wrap, ui2) {
  let w = estateWords, g = d.g, text = campTownText46, { maker, recipe, staff, main, det, gauge } = ui2;
  wrap.querySelector(".sheet").classList.add("jn50-sheet"), maker.classList.add("jn50-maker");
  let boardArts = [...recipe.querySelectorAll("[data-art=plank]")], cells = boardArts.map((art) => {
    let box = document.createElement("span");
    box.className = "jn50-piece", art.before(box), box.append(art);
    let label = document.createElement("small");
    return box.append(label), { box, art, label };
  }), result = recipe.querySelector("[data-art=kit]");
  result.setAttribute("role", "img"), result.removeAttribute("aria-hidden"), result.setAttribute("aria-label", w("Мебельный комплект", "Furniture kit"));
  let bar50 = document.createElement("span");
  bar50.className = "jn50-amount", gauge.append(bar50);
  let shipping = wrap.querySelector(".join41-shipping"), repeat = shipping.querySelector("[data-bench41=auto]");
  shipping.addEventListener("click", () => {
    wrap.isConnected && d.draw();
  });
  let crew = document.createElement("div");
  crew.className = "jn50-crew", maker.append(crew), crew.append(staff);
  let hire = wrap.querySelector("[data-join41=hire]");
  crew.append(hire);
  let river = det.querySelector("[data-stock44=accept]"), expand = det.querySelector("[data-stock44=expand]");
  river.addEventListener("click", () => {
    wrap.isConnected && d.draw();
  });
  let water = document.createElement("div");
  water.className = "jn50-river", water.innerHTML = campEstateIcon46("wheel") + "<b></b>", water.querySelector("b").textContent = w("С водопилки", "From the watermill"), river.before(water), water.append(river);
  let delivery = campJoineryDelivery50(d, det), lower = det.querySelector(".rv46-more"), keys = ["plank_pine", "plank_birch", "plank_spruce", "plank_oak"], names = [w("Сосна", "Pine"), w("Берёза", "Birch"), w("Ель", "Spruce"), w("Дуб", "Oak")];
  return () => {
    let s = g.joinery41, local = campJoineryNear41(g), raw = campJoineryRecipe50(g);
    cells.forEach(({ box, label }, i) => {
      let n = keys.indexOf(raw[i]);
      box.dataset.species = n === -1 ? "empty" : raw[i].slice(6), text(label, n === -1 ? "" : names[n]), box.title = n === -1 ? w("Доска любой породы", "Plank of any species") : names[n];
    }), text(main, s.built ? s.hand.length || s.job?.hand ? w("К верстаку", "To the bench") : !s.auto && s.ready < campJoineryLimit41 && !s.worker.load.length ? w("Собрать", "Assemble") : w("К верстаку", "To the bench") : local ? w("Построить · 38", "Build · 38") : w("К площадке", "Visit site")), main.setAttribute("aria-label", main.textContent), text(staff, s.job ? w("Сборка · ", "Assembly · ") + Math.ceil(s.job.left) + w(" с", " s") : s.hand.length ? w("Доски в руках", "Carrying boards") : s.worker.load.length ? w("Столяр несёт доски", "Fetching planks") : s.built ? s.ready >= campJoineryLimit41 ? w("Полка полна", "Kit shelf full") : s.staff ? s.auto ? s.rations || s.shifts ? w("Столяр на смене", "Joiner on duty") : w("Ждёт обед", "Awaiting lunch") : w("Столяр отдыхает", "Joiner off duty") : w("Ручная сборка", "Hand assembly") : w("Нужен верстак", "Workbench needed")), hire.hidden || text(hire, s.staff ? s.auto ? w("Выходной", "Give leave") : w("На смену", "Start shift") : local ? w("Нанять · 64 + обед", "Hire · 64 + meal") : w("К столяру", "Visit joiner")), repeat.hidden || (text(repeat, w("Автозаказы", "Auto orders")), repeat.setAttribute("role", "switch"), repeat.setAttribute("aria-checked", String(g.benchOrders41.auto)));
    let riverOpen = campWharfReady43(g);
    water.hidden = !riverOpen;
    let hired = g.wharf43.hired && g.wharf43.line;
    riverOpen && (text(river, hired ? w("Приём", "Intake") : w("К пристани", "To the wharf")), hired ? (river.setAttribute("role", "switch"), river.setAttribute("aria-checked", String(g.store44.accept)), river.setAttribute("aria-label", w("Приём с реки", "Accept river planks"))) : (river.removeAttribute("role"), river.removeAttribute("aria-checked"), river.removeAttribute("aria-label")));
    let k = campStoreKits44[g.store44.tier], cap = campStoreSizes44[g.store44.tier];
    if (!expand.hidden && k) {
      let near = campJoineryNear41(g, campJoineryBench41, 1.6);
      text(expand, (near ? w("Расширить до ", "Expand to ") : w("К пристройке · ", "Visit annex · ")) + campStoreSizes44[g.store44.tier + 1] + "  ·  " + k.price + w(" мон. + ", " coins + ") + k.wood + w(" дос.", " planks"));
    }
    text(bar50, g.store44.stock.length + " / " + cap), lower && (lower.hidden = !riverOpen), delivery();
  };
}
var CampJoineryDesk41 = class {
  constructor(g, hud, line, save) {
    Object.assign(this, { g, hud, line, save });
  }
  open() {
    let g = this.g, w = estateWords;
    if (!campJoineryOpen41(g)) {
      this.hud.openHabitat38("town");
      return;
    }
    this.cancel(), this.panel = this.hud.mountSheet(
      "joinery41",
      it.plank,
      w("Столярная пристройка", "Joinery workshop"),
      '<div class="join41-stock"><div><b></b><small></small></div><div><b></b><small></small></div><div><b></b><small></small></div></div><p class="join41-hint" role="status"></p><progress class="join41-progress" value="0" max="1" hidden></progress><div class="nr38-actions join41-actions"><button type="button" data-join41="main"></button><button type="button" data-join41="hire" hidden></button><button type="button" data-join41="supply" hidden></button></div><div class="join41-store44"></div><div class="join41-shipping"></div><button type="button" class="inn44-link" hidden></button>',
      "nr38-sheet join41-sheet"
    );
    let cells = this.panel.querySelectorAll(".join41-stock small");
    [w("Доски", "Planks"), w("Комплекты", "Bench kits"), w("Обеды", "Meals")].forEach((v, i) => cells[i].textContent = v), this.panel.addEventListener("click", (e) => {
      let key = e.target.closest("button[data-join41]")?.dataset.join41;
      key && !g.passenger39?.aboard && this.act(key);
    });
    let inn = this.panel.querySelector(".inn44-link");
    inn.onclick = () => this.hud.openInn44(), this.storeDraw44 = campStoreControls44(this.panel.querySelector(".join41-store44"), g, this), this.shipping41 = typeof campBenchControl41 == "function" ? campBenchControl41(this.panel.querySelector(".join41-shipping"), this.g, this.hud, this.save) : null, this.draw();
  }
  cancel() {
    this.guide && (this.guide.listener.abort(), this.guide = null, this.g.joinGuide41 = !1);
  }
  walk(spot, mode) {
    let g = this.g;
    if (!this.line.journal.navigateToTask({ spot }))
      return this.cancel(), !1;
    this.cancel();
    let listener = new AbortController(), opts = { capture: !0, signal: listener.signal };
    return this.guide = { mode, start: g.time, listener, before: g.joinery41.handmade }, g.joinGuide41 = mode === "boards" || mode === "finish", document.addEventListener("pointerdown", () => this.cancel(), opts), window.addEventListener("keydown", (e) => {
      ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Escape"].includes(e.code) && this.cancel();
    }, opts), this.hud.closeSheet(), !0;
  }
  act(key) {
    let g = this.g, s = g.joinery41, near = campJoineryNear41(g);
    if (key === "supply") {
      this.missing === "food" ? this.hud.openYard38() : this.hud.openConcession40();
      return;
    }
    if (key === "hire")
      if (s.staff)
        s.auto = !s.auto, g.estateCommitted = !0, this.save();
      else if (near)
        campJoineryHire41(g) && (pt.play("upgrade_bought"), this.save());
      else {
        this.walk(campJoineryBench41, "visit");
        return;
      }
    else if (s.built)
      if (s.hand.length || s.job?.hand || !s.auto && !s.worker.load.length && campJoineryBag41(g) >= 3) {
        this.walk(campJoineryBench41, "finish");
        return;
      } else if (!s.auto && !s.job && !s.worker.load.length && s.ready < campJoineryLimit41) {
        this.walk(campJoineryRack41, "boards");
        return;
      } else {
        this.walk(campJoineryBench41, "visit");
        return;
      }
    else {
      if (!near) {
        this.walk(campJoineryBench41, "visit");
        return;
      }
      campJoineryBuild41(g) && (pt.play("upgrade_bought"), this.save());
    }
    this.draw();
  }
  tick() {
    let g = this.g, s = g.joinery41, guide = this.guide;
    if (!s) return;
    guide && (g.passenger39?.to || this.hud.sheetOpen || g.time - guide.start > 240 ? this.cancel() : guide.mode === "planks50" && campPlankInfo50(g).near ? campJoinerySourceArrived50(this) : guide.mode === "expand44" && campJoineryNear41(g, campJoineryBench41, 1.6) ? (this.cancel(), campStoreExpand44(g) && (this.save(), pt.play("upgrade_bought", { vol: 0.48 })), this.open()) : guide.mode === "boards" && s.hand.length ? this.line.journal.navigateToTask({ spot: campJoineryBench41 }) ? guide.mode = "finish" : this.cancel() : (guide.mode === "finish" && s.handmade > guide.before || guide.mode === "visit" && campJoineryNear41(g)) && (this.cancel(), this.open()));
    let now = performance.now();
    this.panel?.isConnected && now >= (this.next || 0) && (this.next = now + 240, this.draw());
  }
  draw() {
    let p = this.panel;
    if (!p?.isConnected) return;
    let inn = this.panel.querySelector(".inn44-link");
    inn.hidden = !campInnOpen44(this.g), inn.hidden || (inn.textContent = estateWords("К лесной гостинице", "Visit the woodland inn")), this.shipping41?.(), this.storeDraw44?.();
    let g = this.g, s = g.joinery41, m = g.township38.mill, w = estateWords, local = campJoineryNear41(g), bag = campJoineryBag41(g), buttons = (k) => p.querySelector("[data-join41=" + k + "]"), set = (e, text) => {
      e.textContent !== text && (e.textContent = text);
    }, cells = p.querySelectorAll(".join41-stock b");
    set(cells[0], s.parts.length + "/3"), set(cells[1], s.ready + "/" + campJoineryLimit41), set(cells[2], String(s.rations) + (s.mealOrder + s.mealWagon ? " +" + (s.mealOrder + s.mealWagon) : ""));
    let available = s.parts.length + (s.auto ? 0 : bag), job = s.job, missingLogs = !m.job && !m.ready.length && !g.forestLine38.ridge.length && !campForestStock40(g), unpaid = s.staff && s.auto && !s.shifts, starved = unpaid && !s.rations, noSawFood = !m.food && !m.inMeal && !m.portions && !m.job;
    this.missing = "";
    let note = "";
    s.built ? job ? note = job.hand && !local ? w("Вернитесь к верстаку, чтобы закончить свою скамью.", "Return to the bench to finish your kit.") : job.hand ? w("Вы собираете первую секцию и притягиваете крепёж.", "You are fitting the slats and tightening the hardware.") : w("Столяр подгоняет ножки и планки сиденья.", "The joiner is fitting the legs and seat slats.") : s.hand.length ? note = w("Три доски у вас. Отнесите их от пилы к верстаку.", "You have three planks. Carry them from the saw to the bench.") : s.worker.load.length ? note = w("Столяр несёт доски от пилы к верстаку.", "The joiner is bringing planks from the saw.") : s.ready >= campJoineryLimit41 ? note = w("Полка заполнена. Отправьте комплекты заказчику.", "The shelf is full. Dispatch the finished kits.") : available < 3 && g.wharf43?.dray.task === "shop" && g.wharf43.dray.load.length ? note = w("Извозчик везёт доски с реки к столярному складу.", "The carter is bringing river boards to the joinery.") : available < 3 && missingLogs ? (note = w("Пиле нужны брёвна. Лесники пополняют штабель у весов Дальнего бора.", "The saw needs logs. Foresters deliver them to the Far Forest scales."), this.missing = "wood") : available < 3 && noSawFood ? (note = w("Пила ждёт обед с поезда. Пополните кладовую лесного двора.", "The saw crew is waiting for lunch by train. Stock the forest yard pantry."), this.missing = "food") : available < 3 ? note = w("Пилорама режет древесину и откладывает первые три доски.", "The mill is sawing timber and setting aside three boards.") : starved ? (note = s.mealWagon ? w("Обед для столяра едет в вагоне.", "The joiner’s lunch is on the train.") : s.mealOrder ? w("Первый обед заказан на платформе лагеря.", "The first lunch is waiting at the camp platform.") : w("Столяр ждёт обед из лагеря. Для новой отправки в кладовой нужны три блюда.", "The joiner needs a meal from camp. Keep three meals in the pantry to send another."), this.missing = "food") : unpaid && g.coins < 3 ? note = w("Для новой смены нужны 3 монеты. Выручку можно забрать в кассе.", "The next shift costs 3 coins. Collect your sales at the till.") : s.auto ? note = w("Столяр забирает доски у пилы. Одной смены хватает на три комплекта.", "The joiner collects planks at the saw. One shift makes three kits.") : note = w("Заберите три доски у пилы и подойдите к верстаку.", "Pick up three planks at the saw and bring them to the bench.") : note = w("Здесь из трёх досок любой породы собирают садовую скамью.", "Three planks of any species make a garden bench here."), set(p.querySelector(".join41-hint"), note);
    let progress = p.querySelector(".join41-progress");
    progress.hidden = !job, job && (progress.value = 1 - job.left / job.total);
    let move = s.hand.length || job?.hand ? w("К верстаку", "Go to the bench") : bag >= 3 ? w("Собрать скамью", "Assemble a bench") : w("Взять доски и собрать скамью", "Collect planks and build a bench"), main = buttons("main");
    set(main, s.built ? s.ready < campJoineryLimit41 && !s.auto && !s.worker.load.length && (!job || job.hand) ? move : w("К верстаку", "Visit the workshop") : local ? w("Поставить верстак · 38 монет", "Build the bench · 38 coins") : w("К месту пристройки", "Visit the worksite")), main.hidden = !!(s.built && local && (s.auto && !s.hand.length && !job?.hand || job?.hand || s.ready >= campJoineryLimit41)), main.disabled = !!g.passenger39?.aboard || !s.built && local && g.coins < 38;
    let hire = buttons("hire");
    hire.hidden = !s.handmade || !s.built, set(hire, s.staff ? s.auto ? w("Дать столяру выходной", "Give the joiner leave") : w("Вернуть на смену", "Resume the shift") : local ? w("Поселить столяра · 64 монеты и обед", "House a joiner · 64 coins and lunch") : w("К дому столяра", "Visit the joiner’s home")), hire.disabled = !!g.passenger39?.aboard || !s.staff && local && (g.coins < 64 || g.yard38.stock.meals < 1), s.staff && hire.setAttribute("aria-pressed", String(s.auto));
    let more = buttons("supply");
    more.hidden = !this.missing, set(more, this.missing === "food" ? w("К кладовой двора", "Open the pantry") : w("К лесным делянкам", "Open the woodlots"));
  }
}, campNurseryNames48 = { pine: ["Сосна", "Pine"], birch: ["Берёза", "Birch"], spruce: ["Ель", "Spruce"], oak: ["Дуб", "Oak"] };
function campNurseryGo48(d, mode, index) {
  let g = d.g, panel = d.nurseryPanel48, spot = mode === "cut" ? campNurserySites48[index] : mode === "haul" ? campForestScales40 : campNurseryGate48, src = panel.nurserySource48, branch = panel.dataset.ebranch, manual = campNurseryInfo48(g).manual;
  if (!d.go({ spot }, "nursery48")) {
    panel.nurseryFailure48 = performance.now() + 2600, campNurseryPaintDesk48(d);
    return;
  }
  Object.assign(d.guide, { task48: mode, index48: index, source48: src, branch48: branch, manual48: manual });
}
function campNurseryFollow48(d) {
  let guide = d.guide, g = d.g, info = campNurseryInfo48(g);
  if (guide.task48 === "cut") {
    info.manual > guide.manual48 ? d.line.journal.navigateToTask({ spot: campForestScales40 }) ? guide.task48 = "haul" : d.stopGuide() : info.plots[guide.index48]?.phase !== "grown" && d.stopGuide();
    return;
  }
  if (!(guide.task48 === "haul" ? campForestNear40(g.world.hero, campForestScales40, 1.7) : info.near)) return;
  d.stopGuide();
  let open = () => d.hud.openNursery48(guide.source48);
  guide.branch48 && d.hud.estate46 ? d.hud.estate46.into(guide.branch48, open) : open();
}
function campNurserySheet48(d, source) {
  let g = d.g, h = d.hud, w = estateWords;
  if (!campNurseryInfo48(g).open) return;
  d.stopGuide();
  let art = campEstateIcon46, seeds = Object.keys(campNurseryNames48).map((k) => '<button type="button" data-n48seed="' + k + '" aria-pressed="false"><i aria-hidden="true" class="ns48-icon" data-species="' + k + '"></i><span>' + w(...campNurseryNames48[k]) + "</span></button>").join(""), beds = campNurserySites48.map((_, i) => '<button data-n48bed="' + i + '" type="button"><i aria-hidden="true" class="ns48-plot"></i><span></span></button>').join(""), panel = h.mountSheet(
    "nursery48",
    art("nursery48"),
    w("Лесной питомник", "Forest nursery"),
    '<div class="ns48-body"><section class="ns48-field"><div class="ns48-fieldhead"><strong>' + w("Делянки", "Planting beds") + '</strong><b data-n48count></b></div><div class="ns48-beds">' + beds + '</div></section><section class="ns48-sow"><div class="ns48-row"><h3>' + w("Саженцы", "Saplings") + '</h3><small class="ns48-preview"><i aria-hidden="true" class="ns48-clock"></i><b data-n48seconds></b>' + art("log") + '<b data-n48yield></b></small></div><div class="ns48-seeds" role="group" aria-label="' + w("Порода дерева", "Tree species") + '">' + seeds + '</div><button class="ns48-action" type="button" data-n48main></button></section><button type="button" class="ns48-cart" data-n48haul hidden>' + art("cart") + '<b></b><i aria-hidden="true">›</i></button><button class="ns48-worker" type="button" data-n48staff><i aria-hidden="true" class="ns48-face"></i><span><b>' + w("Лесовод", "Nursery keeper") + '</b><small></small></span><strong></strong></button><div class="ns48-avenue" data-n48avenue hidden><span><b>' + w("Аллея разъезда", "Siding avenue") + '</b><small></small></span><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i></div></div>',
    "ns48-sheet"
  );
  d.nurseryPanel48 = panel, panel.nurserySource48 = source;
  let head = panel.querySelector(".sheet-h");
  if (source === "forest") {
    let back = head.querySelector(".eh46-back");
    back || (back = h.estate46.backButton("", () => {
    }), head.querySelector(".ico").hidden = !0, head.prepend(back)), back.title = w("Назад в Дальний бор", "Back to Far Forest"), back.setAttribute("aria-label", back.title), back.onclick = () => {
      h.openConcession40();
      let entry = d.panel?.querySelector("[data-n48entry]");
      entry?.focus({ preventScroll: !0 }), entry?.scrollIntoView({ block: "nearest" });
    };
  }
  panel.addEventListener("click", (ev) => {
    let b = ev.target.closest("button");
    if (!b || b.disabled || !panel.isConnected) return;
    let info = campNurseryInfo48(g);
    if ("n48seed" in b.dataset)
      campNurserySelect48(g, b.dataset.n48seed) && d.save();
    else if ("n48bed" in b.dataset) {
      let i = Number(b.dataset.n48bed);
      info.plots[i]?.phase === "grown" && campNurseryGo48(d, "cut", i);
    } else if ("n48haul" in b.dataset) campNurseryGo48(d, "haul");
    else if ("n48main" in b.dataset) {
      let action = b.dataset.action;
      if (action === "plant" && campNurseryPlant48(g, info.selected) && (pt.play("pickup_log", { vol: 0.25 }), d.save()), action === "walk" && campNurseryGo48(d, "gate"), action === "cut") {
        let i = info.plots.findIndex((p) => p.phase === "grown");
        i >= 0 && campNurseryGo48(d, "cut", i);
      }
      action === "haul" && campNurseryGo48(d, "haul");
    } else if ("n48staff" in b.dataset)
      info.hired ? campNurseryToggle48(g) && d.save() : campNurseryHire48(g) && (pt.play("upgrade_bought"), d.save());
    else return;
    panel.isConnected && campNurseryPaintDesk48(d);
  }), campNurseryPaintDesk48(d);
}
function campNurseryPaintDesk48(d) {
  let g = d.g, panel = d.nurseryPanel48;
  if (!panel?.isConnected) return;
  let q = (sel) => panel.querySelector(sel), info = campNurseryInfo48(g), w = estateWords, text = campTownText46, cart = campForestCount40(g.forestLine38.concession40.hand), aboard = !!g.passenger39?.aboard, plots = info.plots, grown = plots.find((p) => p.phase === "grown"), free = plots.some((p) => p.phase === "empty");
  text(q("[data-n48count]"), plots.length - plots.filter((p) => p.phase === "empty").length + " / " + plots.length), plots.forEach((plot, i) => {
    let b = q('[data-n48bed="' + i + '"]'), pic = b.firstChild, label = b.lastChild, empty = plot.phase === "empty", ready = plot.phase === "grown", canCarry = 32 - cart >= campNurseryRules48[plot.kind].yield;
    b.disabled = !ready || !canCarry || aboard, b.dataset.phase = plot.phase, pic.dataset.species = empty ? "" : plot.kind;
    let scale = plot.phase === "growing" ? 0.32 + 0.68 * plot.progress : 1;
    pic.style.setProperty("--tree-scale", scale.toFixed(2));
    let status = empty ? w("Свободно", "Empty") : ready ? w("Рубить", "Cut") : plot.phase === "falling" ? w("Срублено", "Felled") : Math.ceil(plot.remaining) + w(" с", " s");
    text(label, status), b.setAttribute("aria-label", w("Делянка ", "Bed ") + (i + 1) + " · " + (empty ? status : w(...campNurseryNames48[plot.kind]) + " · " + status));
  });
  let rule = campNurseryRules48[info.selected];
  text(q("[data-n48seconds]"), rule.seconds + w(" с", " s")), text(q("[data-n48yield]"), "×" + rule.yield), q(".ns48-preview").setAttribute("aria-label", rule.seconds + w(" секунд, ", " seconds, ") + rule.yield + w(" брёвен", " logs"));
  for (let b of panel.querySelectorAll("[data-n48seed]")) b.setAttribute("aria-pressed", String(info.selected === b.dataset.n48seed));
  let action = free ? info.near ? "plant" : "walk" : grown ? 32 - cart >= campNurseryRules48[grown.kind].yield ? "cut" : "haul" : "wait", labels = { plant: w("Посадить", "Plant"), walk: w("К питомнику", "Go to nursery"), cut: w("К спелому дереву", "Go to a mature tree"), haul: w("Отвезти к весам", "Haul to the scales"), wait: w("Деревья растут", "Trees are growing") }, btn = q("[data-n48main]");
  btn.dataset.action = action, btn.disabled = aboard || action === "wait" || action === "plant" && !info.canPlant, text(btn, performance.now() < panel.nurseryFailure48 ? w("Тропа пока закрыта", "Path unavailable") : aboard ? w("В поезде", "Aboard the train") : labels[action]);
  let haul = q("[data-n48haul]");
  haul.hidden = !cart || action === "haul", haul.disabled = aboard, text(haul.querySelector("b"), w("К весам", "To the scales") + " · " + cart);
  let staff = q("[data-n48staff]");
  staff.disabled = info.hired ? !info.canToggle : !info.canHire, staff.dataset.hired = String(info.hired);
  let note;
  if (info.hired)
    staff.setAttribute("role", "switch"), staff.setAttribute("aria-checked", String(info.auto)), note = info.auto ? info.workerPhase === "haul" ? w("Везёт брёвна", "Hauling logs") : !info.rations && !info.food ? w("Ждёт паёк у станции", "Waiting for a ration") : ["harvest", "cut"].includes(info.workerPhase) ? w("На рубке", "Felling timber") : ["plant", "tend"].includes(info.workerPhase) ? w("Сажает деревья", "Planting trees") : w("На смене", "On duty") : w("Выходной", "Off duty"), text(staff.lastChild, "");
  else {
    staff.removeAttribute("role"), staff.removeAttribute("aria-checked");
    let price = info.hirePrice + w(" мон. · ", " coins · ") + info.hireMeal + w(" обед", " meal");
    note = info.manual ? price : w("После первой рубки", "After your first harvest"), text(staff.lastChild, info.manual ? w("Нанять", "Hire") : "");
  }
  text(staff.querySelector("small"), note);
  let avenue = q("[data-n48avenue]"), state = typeof campAvenueInfo48 == "function" && campAvenueInfo48(g);
  avenue.hidden = !(state && info.harvested > 0), avenue.hidden || (text(avenue.querySelector("small"), campAvenueCaption48(g)), avenue.querySelectorAll("i").forEach((tree, i) => {
    tree.dataset.growth = i < state.planted ? "full" : i < state.reserved ? "inbound" : "next";
  }));
}
function campActionDock49(parent) {
  let dock = document.createElement("div");
  dock.className = "camp-actions49";
  let controls = parent.querySelectorAll(":scope > .cj-worksite,:scope > .ride39-local,:scope > .ride39-ticket,:scope > .camp-strike");
  controls.length && (dock.append(...controls), parent.append(dock));
}
function campFreightEntryDesk49(h, source, station) {
  let b = document.createElement("button");
  return b.type = "button", b.className = "fy49-entry", b.dataset.fy49entry = source, b.innerHTML = campEstateIcon46("train") + "<b>" + estateWords("Грузовой двор", "Freight yard") + '</b><i aria-hidden="true">›</i>', b.onclick = () => h.openFreightYard49(source, station?.()), b;
}
function campFreightWalkDesk49(d) {
  let p = d.freightPanel49, source = p.freightSource49, station = p.freightStation49, branch = p.dataset.ebranch;
  d.go({ spot: campForestScales40 }, "freight49") ? Object.assign(d.guide, { source49: source, station49: station, branch49: branch }) : (p.freightError49 = performance.now() + 2500, campFreightPaintDesk49(d));
}
function campFreightFollowDesk49(d) {
  if (!campFreightInfo49(d.g).near) return;
  let guide = d.guide;
  d.stopGuide();
  let open = () => d.hud.openFreightYard49(guide.source49, guide.station49);
  guide.branch49 && d.hud.estate46 ? d.hud.estate46.into(guide.branch49, open) : open();
}
function campFreightDesk49(d, source, station) {
  let g = d.g, h = d.hud, w = estateWords, art = campEstateIcon46;
  if (!campFreightInfo49(g).open) return;
  d.stopGuide();
  let p = h.mountSheet(
    "freight49",
    art("train"),
    w("Грузовой двор", "Freight yard"),
    '<div class="fy49-body"><section class="fy49-journey"><div class="fy49-art"><span class="fy49-tag" data-fy49phase></span></div><div class="fy49-itinerary" role="img"><div class="fy49-track"><i></i><i></i><i></i>' + art("train") + '</div><div class="fy49-stops"><b>' + campRideName39("ridge") + "</b><span>" + w("Разъезд", "Siding") + "</span><b>" + campRideName39("camp") + '</b></div></div></section><section class="fy49-batch"><div class="fy49-quantity">' + art("log") + '<span><strong data-fy49title></strong><small data-fy49stock></small></span><b data-fy49count></b></div><button type="button" class="fy49-main" data-fy49main></button></section><button type="button" class="fy49-worker" data-fy49staff><i class="fy49-face" aria-hidden="true"></i><span><b>' + w("Стропальщик", "Yard loader") + '</b><small data-fy49staffnote></small></span><strong></strong></button><section class="fy49-receipt" data-fy49receipt hidden>' + art("cart") + "<div><b data-fy49last></b><small data-fy49totals></small></div></section></div>",
    "fy49-sheet"
  );
  if (d.freightPanel49 = p, p.freightSource49 = source, p.freightStation49 = station, source === "forest" || source === "rail") {
    let head = p.querySelector(".sheet-h"), back = head.querySelector(".eh46-back");
    back || (back = h.estate46.backButton("", () => {
    }), head.querySelector(".ico").hidden = !0, head.prepend(back)), back.title = source === "forest" ? w("В Дальний бор", "Back to Far Forest") : w("На Северную линию", "Back to Northern line"), back.setAttribute("aria-label", back.title), back.onclick = () => {
      source === "forest" ? h.openConcession40() : h.openForestLine38(station || "camp");
      let target = h.sheet?.querySelector('[data-fy49entry="' + source + '"]');
      target?.focus({ preventScroll: !0 }), target?.scrollIntoView({ block: "nearest" });
    };
  }
  p.addEventListener("click", (e) => {
    let b = e.target.closest("[data-fy49main],[data-fy49staff]");
    if (!b || b.disabled || !p.isConnected) return;
    let action = b.dataset.action;
    if (action === "go") {
      campFreightWalkDesk49(d);
      return;
    }
    action === "send" && campFreightOrder49(g) && (pt.play("pickup_log", { vol: 0.28 }), d.save()), action === "hire" && campFreightHire49(g) && (pt.play("upgrade_bought"), d.save()), action === "toggle" && campFreightToggle49(g) && d.save(), campFreightPaintDesk49(d);
  }), campFreightPaintDesk49(d);
}
function campFreightPaintDesk49(d) {
  let p = d.freightPanel49;
  if (!p?.isConnected) return;
  let g = d.g, info = campFreightInfo49(g), line = g.forestLine38, local = campFreightDeliveryInfo49(g), w = estateWords, text = campTownText46, q = (s) => p.querySelector(s), n = Math.min(info.available, info.capacity), status = {
    idle: info.trips ? w("Выгружено в лагере", "Delivered to camp") : w("Готов к погрузке", "Ready to load"),
    haul: w("Тележка к поезду", "Cart to the train"),
    platform: w("На платформе бора", "At the forest platform"),
    train: w("В вагоне", "On the train"),
    mixed: w("Частичная погрузка", "Partly loaded")
  }, phase = info.phase === "idle" && !info.trips && !n ? w("Ждём древесину", "Awaiting timber") : status[info.phase];
  text(q("[data-fy49phase]"), phase + (info.cargo ? " · " + info.cargo : ""));
  let t = campNorthTrack38, v = Math.max(0, Math.min(t.end, line.distance)), at = v > t.woods ? 0.5 * (t.end - v) / (t.end - t.woods) : 1 - 0.5 * v / t.woods;
  q(".fy49-track").style.setProperty("--fy49-train", (100 * at).toFixed(2) + "%");
  let dock = campRideDock39(line);
  q(".fy49-itinerary").setAttribute("aria-label", w("Поезд", "Train") + " · " + (dock ? campRideName39(dock) : w("В пути", "In transit"))), text(q("[data-fy49title]"), info.cargo ? w("Брёвна в рейсе", "Logs in transit") : w("Брёвна к отправке", "Logs for dispatch")), text(q("[data-fy49count]"), info.cargo ? String(info.cargo) : n + " / " + info.capacity);
  let sub = info.cargo && info.phase !== "haul" ? w("Платформа", "Platform") + " " + info.platform + " · " + w("Вагон", "Wagon") + " " + info.wagon : info.reserved ? w("У весов", "At scales") + " " + info.stock + " · " + w("Резерв", "Reserved") + " " + info.reserved : w("У весов", "At scales") + " · " + info.stock;
  text(q("[data-fy49stock]"), sub);
  let staff = q("[data-fy49staff]"), primary = q("[data-fy49main]"), aboard = !!g.passenger39?.aboard, mayWalk = !aboard && !g.uf && !info.near, action = info.phase === "idle" && n > 0 ? info.canOrder ? "send" : mayWalk ? "go" : "" : "";
  primary.dataset.action = action, primary.disabled = !action;
  let schedule = "";
  if (info.cargo) {
    let toCamp = info.wagon > 0, stop = toCamp ? "camp" : "ridge", sec = campRideSeconds39(line, stop);
    schedule = sec ? (toCamp ? w("До лагеря", "Train to camp") : w("Поезд у весов через", "Train due in")) + " " + sec + w(" с", " s") : toCamp ? w("Поезд в лагере", "Train at camp") : w("Поезд у платформы", "Train at platform");
  }
  let orderText = action === "send" ? w("Отправить", "Dispatch") + " · " + n : action === "go" ? w("К весам", "Go to scales") : info.cargo ? schedule : aboard ? w("Вы в поезде", "Aboard the train") : info.waiting === "reserve" ? w("Лес зарезервирован", "Timber reserved") : w("Нужны брёвна", "Bring logs");
  text(primary, performance.now() < p.freightError49 ? w("Тропа закрыта", "Path unavailable") : orderText);
  let staffAction = "", hint = "", button = "";
  if (info.hired)
    staffAction = info.canToggle ? "toggle" : "", staff.setAttribute("role", "switch"), staff.setAttribute("aria-checked", String(info.auto)), hint = info.auto ? info.waiting === "food" ? w("Ждёт паёк у станции", "Awaiting a ration") : info.waiting === "stock" ? w("Ждёт древесину", "Awaiting timber") : info.waiting === "reserve" ? w("Ждёт свободные брёвна", "Waiting for spare logs") : w("На смене", "On duty") + " · " + w("1 обед на 3 партии", "1 meal per 3 loads") : w("Выходной", "Off duty");
  else if (staff.removeAttribute("role"), staff.removeAttribute("aria-checked"), info.trips === 0) hint = w("После первой поставки", "After the first delivery");
  else {
    let funded = g.coins >= info.cost && (g.yard38?.stock.meals || 0) >= info.mealCost;
    hint = info.cost + w(" монет · ", " coins · ") + info.mealCost + w(" обед", " meal"), staffAction = info.canHire ? "hire" : funded && mayWalk ? "go" : "", button = staffAction === "go" ? w("К весам", "Scales") : w("Нанять", "Hire");
  }
  staff.disabled = !staffAction, staff.dataset.action = staffAction, staff.dataset.hired = String(info.hired), text(q("[data-fy49staffnote]"), hint), text(staff.lastChild, button);
  let receipt = q("[data-fy49receipt]"), caption = campFreightDeliveryCaption49(g);
  if (receipt.hidden = !(local.landed || caption), !receipt.hidden) {
    text(q("[data-fy49last]"), caption || w("Принято в лагере", "Received at camp"));
    let totals = [];
    local.saw && totals.push(w("Приняла пилорама", "Delivered to mill") + " · " + local.saw), local.stored && totals.push(w("На склад доставлено", "Delivered to depot") + " · " + local.stored), !totals.length && local.inCart && totals.push(w("В тележке", "In cart") + " · " + local.inCart);
    let el2 = q("[data-fy49totals]");
    el2.hidden = !totals.length, text(el2, totals.join(" / "));
  }
}
var CampForestDesk40 = class {
  constructor(g, hud, line, save) {
    Object.assign(this, { g, hud, line, save });
  }
  stopGuide() {
    this.guide?.listener.abort(), this.guide = null;
  }
  open() {
    let g = this.g;
    g.forestLine38?.rail && (this.stopGuide(), this.notice = "", this.panel = this.hud.mountSheet(
      "concession40",
      it.log ?? it.bag,
      estateWords("Дальний бор", "Far Forest"),
      '<div class="f40-tally"><b></b><span></span><progress max="100" value="0"></progress></div><p class="f40-balance"></p><p class="f40-tip"></p><div class="nr38-actions"><button type="button" data-forest40="main"></button><button type="button" data-forest40="hire"></button><button type="button" data-forest40="mill"></button><button type="button" data-forest40="joinery"></button><button type="button" data-forest40="raft43"></button><button type="button" data-forest40="inn44"></button><button type="button" data-forest40="empire"></button></div>',
      "nr38-sheet f40-sheet"
    ), this.panel.addEventListener("click", (e) => {
      let id2 = e.target.closest("[data-forest40]")?.dataset.forest40;
      id2 && !g.passenger39?.aboard && this.act(id2);
    }), this.last = "", this.draw());
  }
  go(plan, mode = "") {
    if (!this.line.journal.navigateToTask(plan))
      return this.notice = estateWords("Тропа пока закрыта.", "The path is closed for now."), this.panel?.isConnected && this.draw(), !1;
    if (this.stopGuide(), mode) {
      let listener = new AbortController();
      this.guide = { mode, listener, start: this.g.time };
      let cancel = () => this.stopGuide(), opts = { signal: listener.signal, capture: !0 };
      document.addEventListener("pointerdown", cancel, opts), window.addEventListener("keydown", (e) => {
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Escape"].includes(e.code) && cancel();
      }, opts);
    }
    return this.hud.closeSheet(), !0;
  }
  act(id2) {
    let g = this.g, a = g.forestLine38.concession40, near = campForestNear40(g.world.hero, campForestScales40, 2.1);
    if (id2 === "inn44") {
      this.hud.openInn44();
      return;
    }
    if (id2 === "raft43") {
      this.hud.openRaft43();
      return;
    }
    if (id2 === "joinery") {
      this.hud.openJoinery41();
      return;
    }
    if (id2 === "empire") {
      this.hud.openEmpire70();
      return;
    }
    if (!a.open && !campForestReady40(g)) {
      this.hud.openHabitat38("town");
      return;
    }
    if (id2 === "main" && a.open && a.stock >= campForestCapacity40(a) && g.forestLine38.started) {
      this.hud.openFreightYard49("forest");
      return;
    }
    if (id2 === "main" && a.open && !campForestCount40(a.hand)) {
      let tree = campForestTarget40(g, null);
      tree && this.go({ trees: [tree] }, "cut");
      return;
    }
    if (!near) {
      this.go({ spot: campForestScales40 }, "desk");
      return;
    }
    if (id2 === "main" && !a.open && campForestOpen40(g) && (pt.play("upgrade_bought"), this.save()), id2 === "hire" && campForestHire40(g) && (pt.play("upgrade_bought"), this.save()), id2 === "mill") {
      let n = campForestTransfer40(g);
      n && (this.save(), this.notice = estateWords("На настил для поезда · ", "Loaded at the platform · ") + n);
    }
    this.draw();
  }
  tick() {
    let g = this.g, a = g.forestLine38?.concession40;
    this.guide && (g.passenger39?.to || this.hud.sheetOpen || g.time - this.guide.start > 180 ? this.stopGuide() : this.guide.mode === "freight49" ? campFreightFollowDesk49(this) : this.guide.mode === "nursery48" ? campNurseryFollow48(this) : this.guide.mode === "cut" && campForestCount40(a.hand) > 0 ? this.line.journal.navigateToTask({ spot: campForestScales40 }) ? this.guide.mode = "desk" : this.stopGuide() : this.guide.mode === "desk" && campForestNear40(g.world.hero, campForestScales40, 1.8) && (this.stopGuide(), this.open())), this.freightPanel49?.isConnected && g.time >= (this.freightNext49 || 0) && (this.freightNext49 = g.time + 0.25, campFreightPaintDesk49(this)), this.nurseryPanel48?.isConnected && g.time >= (this.nurseryNext48 || 0) && (this.nurseryNext48 = g.time + 0.25, campNurseryPaintDesk48(this)), this.panel?.isConnected && g.time >= (this.next || 0) && (this.next = g.time + 0.26, this.draw());
  }
  draw() {
    let a = this.g.forestLine38.concession40, g = this.g, w = estateWords, near = campForestNear40(g.world.hero, campForestScales40, 2.1), tier = campForestTier40(a), next = [100, 1e3, 1e4][tier], r = a.residents.length, cart = campForestCount40(a.hand), residentLoad = a.residents.reduce((n, p) => n + p.load, 0), cash = g.coins, meals = g.yard38?.stock.meals || 0, ready = campForestReady40(g), load = campForestTrainLoad64(g), full = a.stock >= campForestCapacity40(a) && g.forestLine38.started, waiting = r > 0 && !a.larder && a.residents.some((worker) => worker.phase === "idle" && !worker.ration && !worker.load), signature = [qa(), a.open, a.harvested, a.stock, near, r, tier, cart, residentLoad, meals, cash, a.manual, a.larder, a.mealOrder, a.mealWagon, waiting, load, full, this.notice, g.township38?.level, g.forestLine38.ridge.length, g.passenger39?.aboard].join("|");
    if (this.last === signature) return;
    this.last = signature;
    let set = (q, t) => {
      let el2 = this.panel.querySelector(q);
      el2.textContent !== t && (el2.textContent = t);
    };
    set(".f40-tally b", [w("Лесной отвод", "Timber claim"), w("Промысловая делянка", "Commercial woodlot"), w("Лесная артель", "Forestry cooperative"), w("Большое лесничество", "Forest estate")][tier]);
    let total = a.harvested.toLocaleString(qa());
    set(".f40-tally span", next ? total + " / " + next.toLocaleString(qa()) + " " + w("брёвен", "logs") : w("Заготовлено · ", "Harvested · ") + total);
    let bar = this.panel.querySelector("progress");
    bar.max = next || 1e4, bar.value = Math.min(bar.max, a.harvested), bar.setAttribute("aria-label", next ? w("Заготовка до следующего уровня", "Harvest for the next tier") : w("Высший уровень лесничества", "Highest forestry tier")), set(".f40-balance", a.open ? w("У весов ", "At the scales ") + a.stock + "/" + campForestCapacity40(a) + "  ·  " + w("В тележках ", "On carts ") + (cart + residentLoad) + "  ·  " + w("Лесники ", "Foresters ") + r : w("Сосна · ель · берёза · дуб", "Pine · spruce · birch · oak"));
    let room = Math.min(3, g.township38.level >= 3 && tier >= 2 ? 3 : Math.min(g.township38.level - 1, 1 + tier)), hint = a.open ? full ? w("Весы заполнены. Освободите место, отправив партию в лагерь.", "The scales are full. Send a load to camp to make room.") : cart ? w("Подойдите с тележкой к весам Ключевого бора.", "Roll the cart up to the Springwood scales.") : a.manual ? waiting ? a.mealWagon ? w("Обеды едут в вагоне до Ключевого бора.", "The train is bringing lunches to Springwood.") : a.mealOrder || meals > 2 ? w("Обед для смены ждёт поезда на платформе лагеря.", "Shift lunches are waiting at the camp platform.") : w("Смена ждёт обед. В кладовой лесного двора оставляют два обеда для посёлка.", "The shift needs lunch. Two pantry meals stay in town.") : r >= room && r < 3 ? tier < r ? w("Следующая стоянка лесников откроется после заготовки ", "The next forester camp opens at ") + next.toLocaleString(qa()) + w(" брёвен.", " logs.") : w("Для следующего лесника нужны торговые ряды у разъезда.", "Build the junction marketplace to house the next forester.") : w("Лесник возит древесину к весам. Один обед из кладовой кормит его на три рубки.", "Foresters haul timber to the scales. One pantry meal covers three trees.") : w("Первая ходка — ваша. Подойдите к дереву, затем отвезите брёвна к весам.", "Make the first run. Approach a tree, then bring its load to the scales.") : ready ? w("Оформите отвод у весов Ключевого бора. Взрослое дерево даёт от 7 до 15 брёвен.", "Claim the woodland at the Springwood scales. Each mature tree yields 7–15 logs.") : w("Нужны дома у Соснового разъезда.", "Build cottages at Pine siding.");
    set(".f40-tip", this.notice || hint);
    let btn = (id2, label, on2, enabled) => {
      let e = this.panel.querySelector("[data-forest40=" + id2 + "]"), hidden = !on2, disabled = !enabled || !!g.passenger39?.aboard;
      e.hidden !== hidden && (e.hidden = hidden), e.disabled !== disabled && (e.disabled = disabled), e.textContent !== label && (e.textContent = label);
    };
    btn("main", a.open ? full ? w("К грузовому двору", "Open freight yard") : cart ? w("Отвезти к весам", "Haul to the scales") : w("Срубить и отвезти", "Cut and haul") : ready ? near ? w("Открыть делянку · 60 монет", "Open woodlot · 60 coins") : w("К весам Ключевого бора", "Walk to the scales") : w("К посёлку", "View settlement"), !0, a.open || !near || !ready || cash >= 60);
    let price = [42, 80, 145][r], hire = near ? w("Поселить лесника · ", "House a forester · ") + price + w(" монет · 1 обед", " coins · 1 meal") : w("К весам · наём", "Walk to hire");
    btn("hire", hire, a.open && a.manual > 0 && r < room, !near || cash >= price && meals > 0), btn("inn44", w("Лесная гостиница", "Woodland inn"), campInnOpen44(g), !0), btn("raft43", w("Лесосплав", "Timber rafting"), campRaftReady43(g), !0), btn("joinery", w("Столярная пристройка", "Joinery workshop"), !!g.township38?.mill?.built, !0), btn("empire", w("Лесная империя", "Timber empire") + " · " + (g.estateEmpire70?.regions.length || 0), campEmpireOpen70(g), !0);
    let mill = load ? (near ? w("На пилораму · ", "Load mill train · ") : w("К весам · ", "Go to scales · ")) + load : g.forestLine38.ridge.length >= 18 ? w("Платформа заполнена", "Platform full") : w("Брёвна в резерве", "Logs reserved");
    btn("mill", mill, a.open && a.stock > 0, load > 0);
  }
};
function campNorthSite38(g, key) {
  return campNorthStops38[key] || campNorthStops38.woods;
}
function campNorthOpen38(g, key) {
  return g.isBuilt("gate_oak") && (key !== "ridge" || !!g.forestLine38?.rail);
}
function campNorthClear38(x, z, buffer = 0) {
  if (x > -15 - buffer && x < 0.2 + buffer && z > -72.2 - buffer && z < -58.9 + buffer || x > 13 - buffer && x < 26 + buffer && z > -81 - buffer && z < -56 + buffer || Math.hypot(x - 4.1, z + 57.5) < 4.2 + buffer || Math.hypot(x + 17, z + 88) < 4.7 + buffer || x > -31 - buffer && x < -20 + buffer && z > -105 - buffer && z < -93 + buffer) return !0;
  let pts = campNorthTrack38.pts, r22 = (2.1 + buffer) ** 2;
  for (let i = 0; i < pts.length; i += 3) {
    let p = pts[i];
    if ((p[0] - x) ** 2 + (p[1] - z) ** 2 < r22) return !0;
  }
  return !1;
}
function campNorthSeed38(g) {
  let rng = new za(382055), added = [];
  for (let n = 0; n < campNorthAreas38.length; n++) {
    let a = campNorthAreas38[n], target = n ? 73 : 53;
    for (let i = 0, tries = 0; i < target && tries < 6e3; tries++) {
      let x = a.x0 + 1.1 + rng.next() * (a.x1 - a.x0 - 2.2), z = a.z0 + 1.1 + rng.next() * (a.z1 - a.z0 - 2.2);
      if (campNorthClear38(x, z, 0.45) || added.some((t3) => (t3.x - x) ** 2 + (t3.z - z) ** 2 < 2.9 ** 2)) continue;
      let v = rng.next(), kind = x > 12 ? v < 0.72 ? "birch" : "pine" : x < -11 ? v < 0.52 ? "spruce" : v < 0.78 ? "oak" : "pine" : v < 0.55 ? "pine" : v < 0.79 ? "spruce" : "birch", hp2 = B.trees[kind].hp, t = { id: "nr38-" + n + "-" + i, idx: g.trees.length, x, z, r: kind === "oak" ? 0.48 : 0.42, hp: hp2, maxHp: hp2, state: "grown", t: 0, fallX: 0, fallZ: 1, hitT: 0, by: 0, kind, zone: a.id };
      added.push(t), g.trees.push(t), i++;
    }
  }
  campRailServiceClearTrees150(added), g.northTrees38 = added, campForestSeed40(g);
}
function campNorthGround38(g) {
  if (campForestGround40(g), !!g.isBuilt("gate_oak"))
    for (let [i, a] of campNorthAreas38.entries()) {
      if (i && !g.forestLine38?.rail) break;
      if (!g.world.areas.some((s) => s.id === a.id)) {
        g.world.areas.push(a);
        for (let tree of g.northTrees38) tree.zone === a.id && g.world.addObstacle({ x: tree.x, z: tree.z, r: tree.r });
      }
    }
}
var campPlankSaw50 = { x: -3.11, z: 7.55 }, campPlankCamp50 = { x: 0.12, z: -11.51 }, campPlankRidge50 = { x: -18.4, z: -89.95 }, campPlankShop50 = { x: -22.66, z: -95.59 }, campPlankPrice50 = 52, campPlankLegs50 = ["home", "loading", "toCamp", "waitCamp", "up", "toShop", "unload", "toRidge", "waitRidge", "down", "back"];
function campPlankRestore50(raw, occupied) {
  let v = raw || {}, wood = (xs2, n) => Array.isArray(xs2) ? xs2.filter((k) => campWoodKinds38.includes(k)).slice(0, n) : [], wagon = wood(v.wagon, Math.max(0, 12 - occupied)), cart = wood(v.cart, 12 - wagon.length), platform = wood(v.platform, 12 - wagon.length - cart.length), delivered = campForestInt40(v.delivered, 1e10), trips = Math.min(delivered, campForestInt40(v.trips, 1e9)), phase = campPlankLegs50.includes(v.phase) ? v.phase : "home";
  wagon.length ? phase = "up" : cart.length && !["loading", "toCamp", "toShop", "unload"].includes(phase) ? phase = "toCamp" : !cart.length && ["loading", "toCamp", "toShop", "unload", "up"].includes(phase) && (phase = platform.length ? "waitCamp" : "back"), platform.length && !wagon.length && !cart.length && phase === "home" && (phase = "waitCamp");
  let hired = v.hired === !0 && trips > 0;
  return {
    phase,
    worker: campMarketPerson40(v.worker, phase === "waitCamp" ? campPlankCamp50 : campPlankSaw50),
    wagon,
    cart,
    platform,
    wait: campForestLimit40(v.wait, 2),
    delivered,
    trips,
    sent: delivered + wagon.length + cart.length + platform.length,
    cursor: campForestInt40(v.cursor, 3),
    hired,
    auto: hired && v.auto === !0,
    credits: hired ? campForestInt40(v.credits, 3) : 0,
    meals: campForestInt40(v.meals, 1e9)
  };
}
function campPlankOpen50(g) {
  let s = g.forestLine38;
  return !!(s?.started && s.rail && g.joinery41?.built && g.pads.get("saw_out")?.built && campJoineryOpen41(g));
}
function campPlankHeld50(g) {
  let d = g.forestLine38?.plank50;
  return d ? d.platform.length + d.cart.length + d.wagon.length : 0;
}
function campPlankSpace50(g) {
  let s = g.store44;
  if (!s) return 0;
  let w = g.wharf43?.dray, river = w?.task === "shop" ? w.load.length : 0;
  return Math.max(0, campStoreSizes44[s.tier] - s.stock.length - campPlankHeld50(g) - river);
}
function campPlankFree50(g) {
  let available = campWoodKinds38.reduce((sum, id2) => sum + campDepotFree38(g, id2), 0), town = g.township38, street = g.sloboda42, contract = street?.contract, civic = town?.auto ? Math.max(0, Math.min(4, campTownDemand38(town).boards - town.paid.boards - town.hand.boards - town.wagon.boards)) : 0, promised = contract?.active ? Math.max(0, Math.min(3, campStreetNeed42(street) - campWharfForStreet43(g) - contract.site.length - contract.out.length - contract.dock.length - (contract.carrier.phase === "backDock" ? 0 : contract.carrier.load.length))) : 0;
  return Math.max(0, available - civic - promised);
}
function campPlankInfo50(g) {
  let s = g.forestLine38, d = s?.plank50, open = campPlankOpen50(g), st = g.store44, near = open && campRaftNear43(g, campPlankSaw50, 2.15), phase = d?.phase || "home", capacity = 6 + 3 * (g.timberDepot38?.boards || 0), pad = g.pads.get("saw_out"), stock = open ? pad.stock.length : 0, free = open ? campPlankFree50(g) : 0, space = open ? campPlankSpace50(g) : 0, batch = campPlankHeld50(g), food = g.yard38?.stock.meals || 0, hired = !!d?.hired, auto = !!d?.auto, credits = d?.credits || 0, waiting = phase === "waitCamp" && campFreightTrainRoom49(s, !0) === 0 ? "wagon" : ["waitCamp", "waitRidge"].includes(phase) ? "train" : phase === "unload" && st.stock.length >= campStoreSizes44[st.tier] ? "rack" : phase !== "home" ? "" : !space || auto && space < 3 ? "rack" : !free || auto && free < 3 ? stock ? "reserve" : "stock" : auto && !credits && !food ? "food" : "";
  return {
    open,
    near,
    phase,
    capacity,
    stock,
    free,
    reserved: stock - free,
    space,
    batch,
    cart: d?.cart.length || 0,
    wagon: d?.wagon.length || 0,
    platform: d?.platform.length || 0,
    hired,
    auto,
    credits,
    food,
    cost: campPlankPrice50,
    mealCost: 1,
    rack: st?.stock.length || 0,
    rackCap: st ? campStoreSizes44[st.tier] : 9,
    sent: d?.sent || 0,
    delivered: d?.delivered || 0,
    trips: d?.trips || 0,
    canOrder: near && phase === "home" && !batch && free > 0 && space > 0,
    canHire: near && !hired && d.trips > 0 && g.coins >= campPlankPrice50 && food > 0,
    canToggle: open && hired,
    waiting
  };
}
function campPlankLeg50(g, d, phase, wait = 0) {
  d.phase = phase, d.wait = wait, d.worker.walking = !1, g.estateCommitted = !0;
}
function campPlankStart50(g, d, limit) {
  let capacity = 6 + 3 * (g.timberDepot38?.boards || 0), n = Math.min(capacity, limit, campPlankSpace50(g));
  for (let i = 0; i < n; i++) {
    let chosen = !1;
    for (let j = 0; j < campWoodKinds38.length; j++) {
      let index = (d.cursor + j) % 4, id2 = campWoodKinds38[index];
      if (campDepotTake38(g, id2, 1) === 1) {
        d.cart.push(id2), d.cursor = (index + 1) % 4, chosen = !0;
        break;
      }
    }
    if (!chosen) break;
  }
  return d.cart.length ? (d.sent += d.cart.length, campPlankLeg50(g, d, "loading", 1), !0) : !1;
}
function campPlankOrder50(g) {
  let info = campPlankInfo50(g);
  return !!(info.canOrder && campPlankStart50(g, g.forestLine38.plank50, info.free));
}
function campPlankHire50(g) {
  if (!campPlankInfo50(g).canHire || campYardTakeMeals38(g, 1) !== 1) return !1;
  let d = g.forestLine38.plank50;
  return g.coins -= campPlankPrice50, d.hired = d.auto = !0, d.credits = 3, d.meals++, g.estateCommitted = !0, !0;
}
function campPlankToggle50(g) {
  let d = g.forestLine38?.plank50;
  return d?.hired ? (d.auto = !d.auto, g.estateCommitted = !0, !0) : !1;
}
function campPlankSetStation50(d, spot) {
  d.worker.x = spot.x, d.worker.z = spot.z, d.worker._path = null, d.worker.walking = !1;
}
function campPlankRail50(g, stop) {
  let line = g.forestLine38, d = line?.plank50;
  if (!d || !line.rail) return;
  if (stop === "ridge") {
    d.phase === "up" ? (d.cart.push(...d.wagon.splice(0)), campPlankSetStation50(d, campPlankRidge50), campPlankLeg50(g, d, "toShop")) : d.phase === "waitRidge" && campPlankLeg50(g, d, "down");
    return;
  }
  if (stop !== "camp" || (d.phase === "down" && (campPlankSetStation50(d, campPlankCamp50), campPlankLeg50(g, d, d.platform.length ? "waitCamp" : "back")), d.phase !== "waitCamp" || !d.platform.length)) return;
  let n = Math.min(d.platform.length, campFreightTrainRoom49(line, !0));
  n && (d.wagon.push(...d.platform.splice(0, n)), campPlankLeg50(g, d, "up"));
}
function campPlankTick50(g, dt) {
  let d = g.forestLine38?.plank50;
  if (!d || !(dt > 0) || !campPlankOpen50(g)) return;
  if (d.phase === "home") {
    if (!d.auto || !d.hired) return;
    if (d.wait > 0) {
      d.wait = Math.max(0, d.wait - dt);
      return;
    }
    if (d.wait = 1, !d.credits && !g.yard38.stock.meals || campPlankSpace50(g) < 3) return;
    let free = campPlankFree50(g);
    if (free < 3 || !campPlankStart50(g, d, free)) return;
    d.credits || (campYardTakeMeals38(g, 1), d.credits = 3, d.meals++), d.credits--;
    return;
  }
  if (d.phase === "waitCamp" || d.phase === "waitRidge") {
    let dock = campRideDock39(g.forestLine38);
    dock && campPlankRail50(g, dock);
    return;
  }
  if (d.phase === "up" || d.phase === "down") return;
  if (d.phase === "loading" || d.phase === "unload") {
    if (d.wait > 0 && (d.wait = Math.max(0, d.wait - dt), d.wait))
      return;
    if (d.phase === "loading") {
      campPlankLeg50(g, d, "toCamp");
      return;
    }
    let rack = g.store44, n = Math.max(0, Math.min(d.cart.length, campStoreSizes44[rack.tier] - rack.stock.length));
    if (n && (rack.stock.push(...d.cart.splice(0, n)), d.delivered += n, g.estateCommitted = !0), d.cart.length) {
      d.wait = 0.8;
      return;
    }
    d.platform.length || d.trips++, campPlankLeg50(g, d, "toRidge");
    return;
  }
  let dest = d.phase === "toCamp" ? campPlankCamp50 : d.phase === "toShop" ? campPlankShop50 : d.phase === "toRidge" ? campPlankRidge50 : campPlankSaw50;
  campYardWalk38(g, d.worker, dest, dt, d.cart.length ? 2.55 : 2.78, 0.44) && (d.phase === "toCamp" ? (d.platform.push(...d.cart.splice(0)), campPlankLeg50(g, d, "waitCamp")) : d.phase === "toShop" ? campPlankLeg50(g, d, "unload", 1) : d.phase === "toRidge" ? campPlankLeg50(g, d, "waitRidge") : campPlankLeg50(g, d, "home"));
}
function campNorthRestore38(raw = {}) {
  raw = raw || {};
  let num = (k, max) => Math.min(max, Math.max(0, Number(raw[k]) || 0)), goods = (k, max) => Array.isArray(raw[k]) ? raw[k].filter((v) => campNorthGoods38.has(v)).slice(0, max) : [], logs = goods("load", 12), concession40 = campForestRestore40(raw.concession40, logs.length), plank50 = campPlankRestore50(raw.plank50, logs.length + concession40.freight49.wagon.length), empireRail75 = typeof campEmpireRailRestore75 == "function" ? campEmpireRailRestore75(raw.empireRail75, logs.length + concession40.freight49.wagon.length + plank50.wagon.length) : void 0;
  return {
    concession40,
    plank50,
    empireRail75,
    started: raw.started === !0,
    crew: raw.crew === !0,
    rail: raw.rail === !0,
    queue: goods("queue", 28),
    ridge: goods("ridge", 18),
    load: logs,
    distance: num("distance", campNorthTrack38.end),
    next: ["camp", "woods", "ridge", "return"].includes(raw.next) ? raw.next : "woods",
    wait: num("wait", 8),
    work: num("work", 20),
    manual: Math.floor(num("manual", 1e7)),
    delivered: Math.floor(num("delivered", 1e8)),
    trips: Math.floor(num("trips", 1e6)),
    shiftFood: Math.floor(num("shiftFood", 2)),
    cuts: Math.floor(num("cuts", 1e7)),
    fed: Math.floor(num("fed", 1e6)),
    pick: Math.floor(num("pick", 1e6)),
    seen: raw.seen === !0
  };
}
function campNorthPut38(g, item) {
  let pad = g.pads.get("saw_in");
  if (pad?.built && pad.spot.accepts.includes(item) && pad.stock.length < pad.cap - g.sawKeepFree() && g.padRoom(pad, item))
    return pad.stock.push(item), 1;
  if (typeof campDepotReceive38 == "function") return campDepotReceive38(g, item, 1);
  let stock = g.pads.get("pad_wood");
  return !stock?.built || stock.stock.length >= stock.cap || !g.padRoom(stock, item) ? 0 : (stock.stock.push(item), g.itemSeen[item] ??= g.time, 1);
}
function campNorthTick38(g, dt) {
  if (!campNorthOpen38(g, "woods")) return;
  let s = g.forestLine38, h = g.world.hero, t = campNorthTrack38;
  if (!s || !dt) return;
  let ridge = s.rail && Math.hypot(h.x + 17, h.z + 88) < 1.8, woods = Math.hypot(h.x - 4.1, h.z + 57.5) < 1.8, queue = ridge ? s.ridge : s.queue;
  if (!g.passenger39?.aboard && (woods || ridge)) {
    s.seen = !0;
    for (let i = 0; i < g.bag.length && queue.length < (ridge ? 18 : 28); ) {
      if (!campNorthGoods38.has(g.bag[i])) {
        i++;
        continue;
      }
      queue.push(g.bag.splice(i, 1)[0]), s.manual++, s.started || (s.started = !0, s.distance = t.woods, s.wait = 1.8, s.next = "woods");
    }
  }
  if (s.started) {
    if (s.crew) {
      let remote = s.rail && s.cuts % 3 !== 0, stop = remote ? campNorthStops38.ridge : campNorthStops38.woods, dest = remote ? s.ridge : s.queue, limit = remote ? 18 : 28, locals = g.northWorkers38 ??= {}, w = locals[remote ? "ridge" : "woods"] ??= { x: stop.x + 1, z: stop.z - 2, rot: 0, speed: 0, max: 2.3, bag: [] };
      if (w.speed = 0, dest.length <= limit - 2) {
        if (!w.tree || w.tree.state !== "grown" || w.tree.hp < w.tree.maxHp || w.tree.golden || g.workers.list.some((v) => v.tree === w.tree)) {
          let choices = g.northTrees38.filter((a) => a.zone === (remote ? "ridge38" : "north38") && a.state === "grown" && a.hp >= a.maxHp && !a.golden && Math.hypot(a.x - stop.x, a.z - stop.z) < 24 && Math.hypot(a.x - h.x, a.z - h.z) > 2.3 && !g.workers.list.some((v) => v.tree === a)).sort((a, b) => Math.hypot(a.x - w.x, a.z - w.z) - Math.hypot(b.x - w.x, b.z - w.z));
          w.tree = choices[s.pick++ % Math.min(choices.length || 1, 5)] || null;
        }
        if (w.tree) {
          let a = w.tree, dx2 = a.x - w.x, dz = a.z - w.z, distance = Math.hypot(dx2, dz);
          if (w.rot = Math.atan2(dx2, dz), distance > 1.04) {
            let move = Math.min(distance - 0.99, 1.7 * dt);
            w.x += dx2 * move / distance, w.z += dz * move / distance, w.speed = 1.7, w.workTree = null;
          } else if (s.work += dt, w.workTree = a, w.workPhase = s.work * 0.94 % 1, s.work >= (s.shiftFood ? 4.5 : 8.5) && B.trees[a.kind].logs <= limit - dest.length) {
            let logs = B.trees[a.kind].logs;
            g.fellTree(a, w.x, w.z, -38);
            for (let n = 0; n < logs; n++) dest.push("log_" + a.kind);
            s.cuts++, s.work = 0, s.shiftFood && s.shiftFood--, w.tree = null, w.workTree = null;
          }
        }
      }
    }
    campNorthMove38(g, dt);
  }
}
function campNorthMove38(g, dt) {
  let s = g.forestLine38, t = campNorthTrack38;
  if (campRideService39(g), s.wait > 0) {
    campFreightCrane49(g, dt), s.wait = Math.max(0, s.wait - dt);
    return;
  }
  let goal = s.next === "camp" ? 0 : s.next === "ridge" ? t.end : t.woods, speed = s.rail ? 4.1 : 2.38, sign = Math.sign(goal - s.distance);
  if (Math.abs(goal - s.distance) > dt * speed) {
    s.distance += sign * speed * dt, g.passenger39?.aboard && campRideSetHero39(g, campRidePose39(g));
    return;
  }
  if (s.distance = goal, campRideService39(g, campRideStopNext39(s)), campForestMealStop40(g, s.next), campStreetRail42(g, s.next), campRaftRail43(g, s.next), campSlobodaRail42(g, s.next), campBenchRail41(g, s.next), campInnRail44(g, s.next), campWharfTrain43(g, s.next), campFairRail42(g, s.next), campShopFreightRail47(g, s.next), campAvenueRail48(g, s.next), campMarketTrain40(g, s.next), campOutingArrival39(g, s.next), campTownMillStop38(g, s.next), campJoineryMeals41(g, s.next), s.wait = s.rail ? 2.6 : 2, s.next === "camp") {
    let original = s.load.length, hadDelivery = s.delivered > 0 || s.trips > 0;
    for (let i = 0; i < s.load.length; )
      campNorthPut38(g, s.load[i]) ? (s.load.splice(i, 1), s.delivered++) : i++;
    let accepted = original - s.load.length;
    s.rail && accepted > 0 && !CampRevealQueue195.has(g, "north.logs") && (!hadDelivery || CampRevealQueue195.has(g, "north.rail")) && CampRevealQueue195.add(g, "north.logs", { cargo: accepted });
    let yardMoved = campFreightArrive49(g);
    s.delivered += yardMoved;
    let industrialMoved = typeof campEmpireRailStop75 == "function" ? campEmpireRailStop75(g, "camp") : 0;
    s.delivered += industrialMoved, (original > s.load.length || yardMoved || industrialMoved) && s.trips++, s.rail && typeof campTownTrain38 == "function" && campTownTrain38(g, "load"), campPlankRail50(g, "camp"), s.crew && !s.shiftFood && typeof campYardTakeMeals38 == "function" && campYardTakeMeals38(g, 1) && (s.shiftFood = 2, s.fed++), s.next = "woods";
    return;
  }
  if (s.next === "woods" && s.rail && typeof campTownTrain38 == "function" && campTownTrain38(g, "unload"), s.next === "ridge" || s.next === "return" || !s.rail) {
    let buffer = s.next === "ridge" ? s.ridge : s.queue, millHold = s.next === "ridge" ? Math.min(buffer.length, campTownMillLogsDue38(g)) : 0;
    s.next === "ridge" && (typeof campEmpireRailStop75 == "function" && campEmpireRailStop75(g, "ridge"), campPlankRail50(g, "ridge"), campFreightLift49(g, buffer.length - millHold));
    let free = campFreightTrainRoom49(s, !0), count = Math.min(free, buffer.length - millHold);
    count && s.load.push(...buffer.splice(millHold, count));
  }
  s.next = s.next === "woods" && s.rail ? "ridge" : s.next === "ridge" ? "return" : "camp";
}
function campNorthCone38(b, x, z, base, height, rad, color, turn = 0, edges = 8) {
  let top = [x, base + height, z];
  for (let i = 0; i < edges; i++) {
    let a = turn + i * Math.PI * 2 / edges, c = turn + (i + 1) * Math.PI * 2 / edges, point = (v) => [x + Math.cos(v) * rad, base + Math.sin(v * 3) * height * 0.035, z + Math.sin(v) * rad];
    b.face(point(c), point(a), top, color, 0.94 + 0.095 * Math.cos(a)), b.face([x, base, z], point(a), point(c), color, 0.76);
  }
}
function campNorthPine38(b, x, z, h, seed) {
  b.box(x, h * 0.27, z, h * 0.078, h * 0.54, h * 0.076, "#775b41");
  let cols = seed % 3 === 0 ? ["#355f51", "#45775c", "#63906b"] : seed % 3 === 1 ? ["#30574b", "#406855", "#537b5d"] : ["#426a56", "#557f5d", "#709367"];
  for (let i = 0; i < 3; i++) campNorthCone38(b, x, z, h * (0.2 + i * 0.2), h * (0.47 - i * 0.035), h * (0.245 - i * 0.047), cols[i], seed + i * 0.45, 7);
}
function campSidingPlatform251(b, x, z) {
  let oak = "#ad845d", dark = "#634835", trim = "#b98e67", pine = "#536c5d";
  for (let dz of [-1.74, -0.86, 0, 0.86, 1.74]) b.box(x, 0.15, z + dz, 1.84, 0.29, 0.2, dark);
  let planks = ["#b49169", "#a9825b", "#bf9a72", "#a57f5b", "#ba946b"];
  for (let i = 0; i < 17; i++) {
    let zz = z - 1.86 + i * 0.232;
    b.box(x, 0.33, zz, 2, 0.12, 0.216, planks[(i * 3 + (i >> 2)) % planks.length]);
    for (let k = 0; k < 2; k++) {
      let a = x - 0.86 + (i * 37 + k * 53) % 73 * 0.014, L = 0.36 + (i * 17 + k * 13) % 31 * 0.022, q = zz + (k ? -0.043 : 0.049) + (i % 3 - 1) * 8e-3, y = 0.391 + k * 35e-5;
      b.quad([a, y, q], [a + 0.44 * L, y, q + 9e-3], [a + L, y, q - 6e-3], [a + 0.44 * L, y, q + 9e-3 + 65e-4], k ? "#937051" : "#ceac80", 0.91);
    }
  }
  for (let i = 0; i < 5; i++) {
    let q = z + (i - 2) * 0.718;
    b.box(x + 1.015, 0.264, q, 0.055, 0.121, 0.684, i % 3 ? "#765940" : "#826247");
    let u = x + 1.082 + (i % 2 ? 0.019 : 0), a = [u - 0.105, 0.025, q - 0.135], c = [u + 0.095, 0.025, q + 0.109], v = [u + 0.128, 0.025, q - 0.078], w = [u - 0.083, 0.025, q + 0.146], A = [u - 0.08, 0.114, q - 0.091], C = [u + 0.072, 0.098, q + 0.087], V = [u + 0.081, 0.121, q - 0.061], W = [u - 0.057, 0.094, q + 0.107];
    b.quad(A, W, C, V, i % 2 ? "#858472" : "#918778"), b.quad(a, A, V, v, "#736d60"), b.quad(v, V, C, c, "#706e60"), b.quad(c, C, W, w, "#7c7e68"), b.quad(w, W, A, a, "#6e7460");
  }
  for (let i = 0; i < 12; i++) b.box(x - 0.934, 0.401, z - 1.69 + i * 0.306, 0.057, 0.036, 0.255, i % 2 ? "#d3b780" : "#d9be85");
  for (let dx2 of [-0.79, 0.77]) for (let dz of [-1.43, 1.43])
    b.box(x + dx2, 1.4, z + dz, 0.135, 2, 0.136, dark), b.box(x + dx2, 0.46, z + dz, 0.191, 0.148, 0.184, "#807668"), b.box(x + dx2, 1.99, z + dz, 0.49, 0.078, 0.12, trim, dx2 < 0 ? 0.65 : -0.65);
  let roofY = 2.29, peakY = 2.74, roofW = 2.46, roofD = 3.9;
  for (let s of [-1, 1]) {
    let ee = x + s * roofW * 0.5;
    b.quad([ee, roofY, z - roofD * 0.5], [ee, roofY, z + roofD * 0.5], [x, peakY, z + roofD * 0.5], [x, peakY, z - roofD * 0.5], pine, 0.91);
    for (let i = 0; i < 16; i++) {
      let zz = z - roofD * 0.5 + 0.245 * i;
      b.quad(
        [ee, roofY + 0.022, zz],
        [ee, roofY + 0.022, zz + 0.229],
        [x, peakY + 0.023, zz + 0.229],
        [x, peakY + 0.023, zz],
        ["#4a655a", "#59796a", "#607a69", "#516f63"][i % 4],
        1
      );
    }
    b.box(ee, roofY, z, 0.085, 0.106, roofD + 0.06, dark);
  }
  b.box(x, peakY + 0.035, z, 0.14, 0.08, roofD + 0.1, trim);
  for (let dz of [-0.46, 0.46]) b.box(x + 0.56, 0.51, z + dz, 0.27, 0.25, 0.094, dark);
  for (let dx2 of [0.46, 0.65]) b.box(x + dx2, 0.67, z, 0.155, 0.075, 1.27, trim);
  b.box(x + 0.69, 0.91, z, 0.08, 0.124, 1.28, oak), b.box(x + 0.71, 1.07, z, 0.084, 0.12, 1.28, oak), b.box(x, 1.93, z + 1.5, 1.73, 0.37, 0.057, dark);
}
function campSidingApproach253(labels, paint) {
  let post = new CampTimberBatch();
  for (let dx2 of [0.34])
    post.box(3.89 + dx2, 0.55, -58.47 - 0.025, 0.115, 1.1, 0.11, "#765a3b"), post.box(3.89 + dx2, 0.12, -58.47 - 0.025, 0.132, 0.21, 0.148, "#777464");
  for (let y of [0.56, 0.93])
    post.box(3.89, y, -58.47, 1.56, 0.35, 0.062, "#765131"), post.box(3.89, y + 0.19, -58.47 - 0.014, 1.63, 0.047, 0.127, "#57442f");
  let fixture = post.mesh("Pine siding · Approach sign posts");
  fixture.castShadow = !1, labels.add(fixture);
  for (let [id2, y, row] of [["boarding", 0.93, 0], ["freight", 0.56, 1]]) {
    let plane = new Zi(1.53, 0.334), uv = plane.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 0.5 + (row === 0 ? 0.5 : 0));
    let face = new Ft(plane, paint);
    face.name = "Pine siding approach · " + id2, face.position.set(3.89, y, -58.47 + 0.056), face.rotation.x = -0.1, face.userData.sidingApproach253 = id2, labels.add(face);
  }
}
function campSidingSigns251(root) {
  let c = document.createElement("canvas");
  c.width = 512, c.height = 192;
  let cx2 = c.getContext("2d"), teal = "#385f54", rust = "#8c633c";
  function stamp(y, label, glyph, color) {
    cx2.fillStyle = "#5c462e", cx2.fillRect(0, y, 512, 96), cx2.fillStyle = "#be9a67", cx2.fillRect(5, y + 5, 502, 86), cx2.fillStyle = color, cx2.fillRect(10, y + 10, 492, 76), cx2.fillStyle = "#e7d4a8", cx2.fillRect(110, y + 18, 2, 60);
    for (let x of [24, 487]) for (let yy of [y + 21, y + 75])
      cx2.beginPath(), cx2.arc(x, yy, 3, 0, Math.PI * 2), cx2.fill();
    if (cx2.textAlign = "center", cx2.textBaseline = "middle", cx2.fillStyle = "#fff0ce", cx2.font = "bold 50px system-ui, sans-serif", cx2.fillText(label, 300, y + 51, 340), glyph === "seat")
      cx2.strokeStyle = "#fff0ce", cx2.lineWidth = 8, cx2.lineJoin = "round", cx2.lineCap = "round", cx2.beginPath(), cx2.moveTo(44, y + 27), cx2.lineTo(51, y + 56), cx2.lineTo(83, y + 56), cx2.moveTo(54, y + 57), cx2.lineTo(49, y + 73), cx2.moveTo(76, y + 57), cx2.lineTo(81, y + 73), cx2.stroke();
    else
      for (let [x, z] of [[58, y + 37], [47, y + 60], [70, y + 60]])
        cx2.fillStyle = "#d1ac6a", cx2.beginPath(), cx2.arc(x, z, 12, 0, Math.PI * 2), cx2.fill(), cx2.strokeStyle = "#725336", cx2.lineWidth = 2, cx2.beginPath(), cx2.arc(x, z, 7, 0, Math.PI * 2), cx2.stroke();
  }
  let w = estateWords;
  stamp(0, w("ПОСАДКА", "BOARDING"), "seat", teal), stamp(96, w("ПОГРУЗКА", "TIMBER"), "wood", rust);
  let map = new _o(c);
  map.colorSpace = Qe, map.anisotropy = 2;
  let paint = new we({ map, side: mn, toneMapped: !1 });
  paint.name = "pine-siding-passenger-and-timber-signs251";
  let rows = [
    { id: "boarding", x: 7.65, y: 1.93, z: -56.218, width: 1.66, row: 0 },
    { id: "freight", x: 7.977, y: 1.48, z: -60.25, width: 1.46, row: 1, yaw: -Math.PI / 2 }
  ], labels = new rt();
  labels.name = "Pine siding · Boarding and timber signs";
  for (let v of rows) {
    let geom = new Zi(v.width, 0.32), uv = geom.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 0.5 + (v.row === 0 ? 0.5 : 0));
    let sign = new Ft(geom, paint);
    sign.name = "Pine siding · " + v.id, sign.userData.wayfinding251 = v.id, sign.position.set(v.x, v.y, v.z), sign.rotation.y = v.yaw || 0, labels.add(sign);
  }
  return campSidingApproach253(labels, paint), root.add(labels), labels;
}
function campNorthDeck38(b, x, z, ridge = !1) {
  let wood = "#ad8055", frame = "#664d38", trim = "#ddd09d", roof = "#446d67";
  for (let dz of [-1.74, -0.86, 0, 0.86, 1.74]) b.box(x, 0.15, z + dz, 1.84, 0.29, 0.2, frame);
  for (let i = 0; i < 17; i++) b.box(x, 0.33, z - 1.86 + i * 0.232, 2, 0.12, 0.218, i % 3 ? wood : "#bb9060");
  for (let dx2 of [-0.78, 0.76]) for (let dz of [-1.42, 1.43])
    b.box(x + dx2, 1.42, z + dz, 0.13, 2.03, 0.13, frame), b.box(x + dx2, 1.99, z + dz, 0.49, 0.09, 0.13, trim, dx2 < 0 ? 0.66 : -0.66);
  b.box(x, 2.41, z, 2.48, 0.24, 3.94, roof, -0.07);
  for (let i = 0; i < 12; i++) b.box(x, 2.55, z - 1.83 + i * 0.33, 2.54, 0.042, 0.048, "#638780", -0.07);
  b.box(x + 0.02, 2.13, z + 1.49, 1.55, 0.32, 0.1, "#e4c38b");
  for (let dx2 of [-0.24, 0.25]) campCookRod35(b, [x + dx2, 2.12, z + 1.55], [x + dx2, 2.12, z + 1.62], 0.12, 0.12, "#785335", 9);
  campCookRod35(b, [x, 2.26, z + 1.55], [x, 2.26, z + 1.62], 0.115, 0.115, "#785335", 9), b.box(x - 0.33, 0.71, z + 0.4, 0.45, 0.56, 0.68, "#977149"), b.box(x - 0.33, 0.91, z + 0.4, 0.46, 0.055, 0.69, trim), ridge && (b.box(x - 0.36, 0.6, z - 0.9, 0.6, 0.36, 0.77, "#8a7254"), b.box(x - 0.36, 0.8, z - 0.9, 0.64, 0.05, 0.82, frame));
}
function campNorthVehicle38(rail, wagon = !1) {
  let root = new rt(), b = new CampTimberBatch(), wheels = [], loads = [], frame = "#553f33", steel = "#38464a", gold = "#dbb676", cream = "#f2d69a", body = "#397168";
  if (b.box(0, 0.45, 0, 1.07, 0.14, 1.85, frame), b.box(0, 0.54, 0, 1.16, 0.095, 1.92, "#bd8b5c"), rail && !wagon) {
    b.box(0, 0.88, 0.24, 0.71, 0.68, 0.97, body), campCookRod35(b, [0, 1.12, -0.1], [0, 1.12, 0.72], 0.345, 0.345, body, 13);
    for (let z of [0.05, 0.54]) campCookRod35(b, [0, 1.12, z], [0, 1.12, z + 0.075], 0.351, 0.351, gold, 13);
    campCookRod35(b, [0, 1.32, 0.51], [0, 1.78, 0.51], 0.085, 0.124, steel, 10), campCookRod35(b, [0, 1.75, 0.51], [0, 1.84, 0.51], 0.16, 0.17, frame, 10), b.box(0, 0.85, -0.55, 0.92, 0.5, 0.6, body);
    for (let x of [-0.41, 0.41]) for (let z of [-0.86, -0.27]) b.box(x, 1.4, z, 0.092, 0.64, 0.09, gold);
    b.box(0, 1.78, -0.56, 1.13, 0.14, 0.84, "#3e504e"), b.box(0, 0.66, 0.91, 0.89, 0.17, 0.15, "#a7543d"), campCookRod35(b, [0, 1.17, 0.76], [0, 1.17, 0.87], 0.16, 0.17, gold, 12), campCookRod35(b, [0, 1.17, 0.88], [0, 1.17, 0.91], 0.13, 0.13, "#fff1ba", 12);
  } else {
    for (let x of [-0.48, 0.48]) for (let z of [-0.76, 0.77]) b.box(x, 0.84, z, 0.07, 0.61, 0.09, "#866946");
    rail || (b.box(0, 0.69, 0.84, 0.94, 0.15, 0.1, frame), b.box(0.39, 0.87, 0.8, 0.09, 0.44, 0.11, steel), b.box(0, 1.07, 0.8, 0.84, 0.07, 0.09, gold));
  }
  let group = b.mesh(rail ? wagon ? "north-freight-flatcar" : "north-locomotive" : "north-timber-trolley");
  root.add(group);
  for (let z of [-0.63, 0.63]) for (let side of [-1, 1]) {
    let wheel = new CampTimberBatch(), x = side * 0.47, r = rail ? 0.235 : 0.264;
    campCookRod35(wheel, [-0.069, 0, 0], [0.069, 0, 0], r, r, rail ? steel : "#795b3f", 12), campCookRod35(wheel, [-0.081, 0, 0], [0.081, 0, 0], r * 0.66, r * 0.66, rail ? "#8b6d4e" : "#c69e70", 12);
    for (let j = 0; j < 3; j++) {
      let a = j * Math.PI / 3;
      campCookRod35(wheel, [side * 0.087, Math.cos(a) * r * 0.69, Math.sin(a) * r * 0.69], [side * 0.087, -Math.cos(a) * r * 0.69, -Math.sin(a) * r * 0.69], 0.018, 0.018, steel, 5);
    }
    let w = wheel.mesh("north-wheel");
    root.add(w), w.position.set(x, r + 0.06, z), wheels.push(w);
  }
  if (!rail || wagon)
    for (let i = 0; i < (rail ? 12 : 4); i++) {
      let b3 = new CampTimberBatch(), row = i % 4, stack = Math.floor(i / 4), x = (row - 1.5) * 0.234, y = 0.67 + stack * 0.195, z = row % 2 * 0.05;
      campCookRod35(b3, [x, y, -0.78 + z], [x, y, 0.79 + z], 0.124, 0.124, ["#886447", "#aa8a64", "#8b755d", "#8a6349"][row], 8), campCookRod35(b3, [x, y, 0.785 + z], [x, y, 0.795 + z], 0.108, 0.104, "#e3c797", 8), campCookRod35(b3, [x, y, 0.793 + z], [x, y, 0.803 + z], 0.05, 0.051, "#ad885c", 8);
      let log = b3.mesh("north-log-" + i);
      root.add(log), loads.push(log);
    }
  return { root, wheels, loads, lamp190: campNorthLamp190(root, rail, wagon) };
}
var CAMP_TERRAIN_187 = (() => {
  let H = new Float32Array(675), stride = 25, clamp = (t) => Math.max(0, Math.min(1, t)), ease = (t) => (t = clamp(t), t * t * (3 - 2 * t)), inside = (x, z) => x > -15 && x < -15 + 24 * 0.5 && z > -56.5 && z < -56.5 + 26 * 0.5, shape = (x, z) => {
    let fade = ease(Math.min(x - -15, -3 - x, z - -56.5, -43.5 - z) / 2.1), mound = (a, b, rx2, rz) => Math.exp(-(((x - a) / rx2) ** 2 + ((z - b) / rz) ** 2));
    return fade * Math.max(0, 0.13 + 0.82 * mound(-11.2, -51.35, 2.71, 3.55) + 0.62 * mound(-6.57, -47.31, 2.22, 2.5) - 0.15 * mound(-7.75, -51.56, 1.63, 2.65) + 0.039 * Math.sin(x * 1.91 + z * 0.8) + 0.022 * Math.cos(z * 1.53 - x * 0.63));
  };
  for (let j = 0; j <= 26; j++) for (let i = 0; i <= 24; i++) H[j * stride + i] = shape(-15 + i * 0.5, -56.5 + j * 0.5);
  let cell = (x, z) => {
    let u = (x - -15) / 0.5, v = (z - -56.5) / 0.5, i = Math.floor(u), j = Math.floor(v);
    return [j * stride + i, u - i, v - j];
  };
  function offsetAt(x, z) {
    if (!inside(x, z)) return 0;
    let u = (x - -15) * 2, v = (z - -56.5) * 2, i = Math.floor(u), j = Math.floor(v), k = j * stride + i, f = u - i, g = v - j, a = H[k], b = H[k + 1], c = H[k + stride], d = H[k + stride + 1];
    return f >= g ? a + (b - a) * f + (d - b) * g : a + (d - c) * f + (c - a) * g;
  }
  function normalAt(x, z) {
    if (!inside(x, z)) return [0, 1, 0];
    let [k, f, g] = cell(x, z), a = H[k], b = H[k + 1], c = H[k + stride], d = H[k + stride + 1], dx2 = (f >= g ? b - a : d - c) / 0.5, dz = (f >= g ? d - b : c - a) / 0.5, r = 1 / Math.hypot(dx2, 1, dz);
    return [-dx2 * r, r, -dz * r];
  }
  return {
    x0: -15,
    z0: -56.5,
    nx: 24,
    nz: 26,
    step: 0.5,
    base: 0.024,
    inside,
    offsetAt,
    normalAt,
    vertex: (i, j) => H[j * stride + i],
    heightAt: (x, z) => inside(x, z) ? 0.024 + offsetAt(x, z) : 0,
    surfaceAt: (x, z) => inside(x, z) ? offsetAt(x, z) > 0.53 ? "needle-duff" : "forest-soil" : "native",
    biomeAt: (x, z) => inside(x, z) ? "pine-siding" : "native",
    walkableAt: (world, x, z) => world.inAreas(x, z)
  };
})();
function campTerrainOffset187(g, x, z) {
  return CAMP_TERRAIN_187.inside(x, z) && g?.isBuilt("gate_oak") ? CAMP_TERRAIN_187.offsetAt(x, z) : CAMP_START_FLOOR_238.offsetAt(x, z) + campWoodlandY202(x, z);
}
var campForestTile189 = null;
function campForestMaskPixels189() {
  let data = new Uint8Array(65536), seed = 1526444359, rng = () => (seed = Math.imul(seed, 1664525) + 1013904223 | 0, (seed >>> 0) / 4294967296), sample = (x, z, i) => ((z & 127) * 128 + (x & 127)) * 4 + i, put = (x, z, c, v) => {
    let i = sample(x, z, c);
    data[i] = Math.max(data[i], v);
  }, coarse = Array.from({ length: 16 }, () => rng()), medium = Array.from({ length: 64 }, () => rng()), noise = (x, z, m, sc2) => {
    let u = x * sc2 / 128, v = z * sc2 / 128, i = u | 0, j = v | 0, W = sc2 - 1, a = u - i, b = v - j;
    a = a * a * (3 - 2 * a), b = b * b * (3 - 2 * b);
    let f = (X, Z) => m[(Z & W) * sc2 + (X & W)];
    return (f(i, j) * (1 - a) + f(i + 1, j) * a) * (1 - b) + (f(i, j + 1) * (1 - a) + f(i + 1, j + 1) * a) * b;
  };
  for (let z = 0; z < 128; z++) for (let x = 0; x < 128; x++) {
    let lo2 = noise(x, z, coarse, 4), hi2 = noise(x, z, medium, 8), grain = rng();
    data[sample(x, z, 0)] = Math.round(48 + 117 * lo2 + 63 * hi2 + 31 * grain), data[sample(x, z, 3)] = Math.round(65 + 83 * hi2 + 106 * grain);
  }
  for (let i = 0; i < 380; i++) {
    let x = rng() * 128, z = rng() * 128, theta = rng() * Math.PI * 2, dx2 = Math.cos(theta), dz = Math.sin(theta), long = 2.3 + rng() * (i % 17 === 0 ? 11 : 6), tone = 92 + rng() * 151;
    for (let j = 0; j < long * 1.5; j++) {
      let t = j / 1.5, bend = Math.sin(t / long * Math.PI) * (i % 2 ? 0.32 : -0.48), a = Math.floor(x + dx2 * t - dz * bend), b = Math.floor(z + dz * t + dx2 * bend);
      put(a, b, 1, tone), i % 17 === 0 && put(a + 1, b, 1, tone * 0.47);
    }
  }
  for (let i = 0; i < 322; i++) {
    let x = Math.floor(rng() * 128), z = Math.floor(rng() * 128), r = 0.3 + rng() * 1.9, k = 70 + 175 * rng();
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++)
      a * a + b * b <= r * r && put(x + a, z + b, 2, k * (0.65 + 0.32 * Math.cos(a - b)));
  }
  return data;
}
function campForestTileFetch189() {
  if (campForestTile189) return campForestTile189;
  let data = campForestMaskPixels189(), tile = campForestTile189 = new Nu(data, 128, 128, vi, gn);
  return tile.name = "forest-floor-mask-tile189", tile.wrapS = tile.wrapT = 1e3, tile.magFilter = 1006, tile.minFilter = 1008, tile.generateMipmaps = !0, tile.needsUpdate = !0, tile;
}
function campForestSurfaceWeights189(x, z, field) {
  let rim = Math.min(x - field.x0, field.x0 + field.nx * field.step - x, z - field.z0, field.z0 + field.nz * field.step - z), limit = (t) => Math.max(0, Math.min(1, t)), ease = (t) => {
    let a = limit(t);
    return a * a * (3 - 2 * a);
  }, h = field.offsetAt(x, z), n = field.normalAt(x, z), undulation = 0.5 + 0.28 * Math.sin(x * 0.72 + z * 0.43) + 0.17 * Math.cos(x * 1.26 - z * 0.66), sheltered = 0.5 + 0.45 * Math.cos(z * 0.93 + x * 0.54), damp = limit(0.76 - h * 0.64 + (sheltered - 0.5) * 0.38), moss = limit((damp * 0.75 + undulation * 0.55 + (n[1] - 0.92) * 0.45 - 0.4) * 1.95), scree = limit((1 - n[1]) * 5.4 + (undulation - 0.64) * 0.55);
  return [moss, damp, scree, ease(rim / 1.24)];
}
function campForestMaterial189(geometry) {
  let p = geometry.getAttribute("position"), weights = [];
  for (let i = 0; i < p.count; i++) weights.push(...campForestSurfaceWeights189(p.getX(i), p.getZ(i), CAMP_TERRAIN_187));
  geometry.setAttribute("forestSurface189", new ce(weights, 4));
  let tile = campForestTileFetch189(), mat = new _s({ vertexColors: !0 });
  return mat.customProgramCacheKey = () => "forest-material189-pilot", mat.userData.surface189 = tile, mat.onBeforeCompile = (q) => {
    q.uniforms.forestTile189 = { value: tile }, q.vertexShader = q.vertexShader.replace(
      "#include <common>",
      `#include <common>
attribute vec4 forestSurface189; varying vec4 vForest189; varying vec2 vForestXZ189;`
    ).replace("#include <begin_vertex>", `#include <begin_vertex>
vForest189=forestSurface189;vForestXZ189=position.xz;`), q.fragmentShader = q.fragmentShader.replace(
      "#include <common>",
      `#include <common>
uniform sampler2D forestTile189; varying vec4 vForest189; varying vec2 vForestXZ189;`
    ).replace("#include <color_fragment>", `#include <color_fragment>
    vec4 marks=texture2D(forestTile189,vForestXZ189*.46);
    float moss=smoothstep(.17,.83,vForest189.x+(marks.a-.52)*.45);
    vec3 dry=vec3(.227,.147,.079),wet=vec3(.124,.088,.053);
    vec3 ground=mix(dry,wet,vForest189.y*.85);
    ground*=(.71+marks.r*.59);
    ground=mix(ground,vec3(.342,.216,.101),marks.g*(.58-.25*vForest189.y));
    vec3 leafMoss=mix(vec3(.090,.152,.045),vec3(.220,.310,.097),marks.a);
    ground=mix(ground,leafMoss,moss*.92);
    ground=mix(ground,vec3(.237,.225,.169),marks.b*(.25+vForest189.z*.43));
    diffuseColor.rgb=mix(diffuseColor.rgb,ground,vForest189.w);
   `);
  }, mat;
}
function campTerrainArt187(root, points, land) {
  let field = CAMP_TERRAIN_187, p = [], color = [], index = [], swatches = land.map((s) => new lt(s)), humus = new lt("#818456"), crest = new lt("#88935d"), baseColor = (x, z) => {
    let tint = (q) => {
      let grass = 0.5 + 0.24 * Math.sin(q[0] * 0.12 + q[2] * 0.052) + 0.23 * Math.cos(q[2] * 0.11 - q[0] * 0.041);
      return swatches[Math.min(4, Math.max(0, Math.floor(grass * 4.99)))];
    }, lookup = (a, b, c) => {
      let u = b[0] - a[0], v = b[2] - a[2], r = c[0] - a[0], s = c[2] - a[2], dx2 = x - a[0], dz = z - a[2], det = u * s - r * v, A = (dx2 * s - r * dz) / det, B3 = (u * dz - dx2 * v) / det, C = 1 - A - B3;
      return Math.min(A, B3, C) < -1e-5 ? null : tint(a).clone().multiplyScalar(C).add(tint(b).clone().multiplyScalar(A)).add(tint(c).clone().multiplyScalar(B3));
    }, ix2 = Math.floor((x + 55) / 4), iz = Math.floor((z + 131) / 4);
    for (let j = iz - 1; j <= iz + 1; j++) for (let i = ix2 - 1; i <= ix2 + 1; i++) {
      if (!points[j]?.[i + 1] || !points[j + 1]?.[i + 1] || i < 0) continue;
      let a = points[j][i], b = points[j + 1][i], c = points[j + 1][i + 1], d = points[j][i + 1], q = lookup(a, b, c) || lookup(a, c, d);
      if (q) return q;
    }
    return swatches[2].clone();
  };
  for (let j = 0; j <= field.nz; j++) for (let i = 0; i <= field.nx; i++) {
    let x = field.x0 + field.step * i, z = field.z0 + field.step * j, h = field.vertex(i, j), shade = baseColor(x, z), w = 0.48 + 0.27 * Math.cos(x * 0.51 + z * 0.88);
    shade.lerp(humus, Math.min(h * 0.63, 0.52) * w).lerp(crest, Math.min(h * 0.31, 0.25) * (1 - w)), p.push(x, field.base + h, z), color.push(shade.r, shade.g, shade.b);
  }
  let row = field.nx + 1;
  for (let j = 0; j < field.nz; j++) for (let i = 0; i < field.nx; i++) {
    let a = j * row + i, b = a + 1, c = a + row, d = c + 1;
    index.push(a, c, d, a, d, b);
  }
  let geo = new ke();
  geo.setIndex(index), geo.setAttribute("position", new ce(p, 3)), geo.setAttribute("color", new ce(color, 3)), geo.computeVertexNormals(), geo.computeBoundingSphere();
  let mesh = new Ft(geo, campForestMaterial189(geo));
  return mesh.name = "living-forest-pine-pilot187", mesh.receiveShadow = !0, root.add(mesh), mesh;
}
function campTerrainLiftBatch187(b, from, x, z) {
  let lift = CAMP_TERRAIN_187.offsetAt(x, z) + campWoodlandY202(x, z);
  if (lift) for (let i = from + 1; i < b.ps.length; i += 3) b.ps[i] += lift;
}
function campSidingGround250(mesh, g) {
  let mat = mesh.material, readLevel = { value: Math.max(0, Math.min(3, g.township38?.level || 0)) }, texture = { value: campForestTileFetch189() };
  mat.customProgramCacheKey = () => "pine-siding-platform-verge219", mat.onBeforeCompile = (s) => {
    s.uniforms.sidingTile250 = texture, s.uniforms.sidingLevel250 = readLevel, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec2 vSidingGround250;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vSidingGround250=(modelMatrix*vec4(position,1.)).xz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
     uniform sampler2D sidingTile250;uniform float sidingLevel250;varying vec2 vSidingGround250;
     float sidingSeg250(vec2 p,vec2 a,vec2 b){
      vec2 u=b-a,v=p-a;return length(v-u*clamp(dot(v,u)/max(.001,dot(u,u)),0.,1.));
     }`).replace("#include <color_fragment>", `#include <color_fragment>
     vec2 p=vSidingGround250;
     if(p.x>-3.7&&p.x<17.8&&p.y>-65.7&&p.y<-51.){
      vec4 marks=texture2D(sidingTile250,p*.83+vec2(.19,.46));
      float boundary=smoothstep(-3.7,.8,p.x)*(1.-smoothstep(13.6,17.8,p.x))
                    *smoothstep(-65.7,-62.6,p.y)*(1.-smoothstep(-54.2,-51.,p.y));
      float folds=.52+.22*sin(dot(p,vec2(.76,.52)))+.16*cos(dot(p,vec2(.53,-1.36)));
      float d=sidingSeg250(p,vec2(8.44,-55.3),vec2(8.55,-58.72));
      d=min(d,sidingSeg250(p,vec2(8.55,-58.72),vec2(10.07,-61.20))+.05);
      float deck=1.-smoothstep(.70,2.36,length((p-vec2(7.85,-57.77))*vec2(1.35,.83))+(marks.r-.5)*.24);
      float cargo=1.-smoothstep(.56,2.10,length((p-vec2(8.86,-60.30))*vec2(1.09,.90))+(marks.g-.5)*.21);
      float spur=sidingSeg250(p,vec2(8.57,-56.92),vec2(9.78,-55.76));
      d=min(d,spur+.09);
      float shoulder=1.-smoothstep(.39,1.14,d+(.5-marks.a)*.30);
      float packed=1.-smoothstep(.18,.56,d);
      float railClear=smoothstep(7.82,8.52,p.x);
      float apron=max(max(deck*.86,cargo*.9),(.34*shoulder+.61*packed)*railClear);
      float humidity=smoothstep(.29,.78,folds+(marks.a-.5)*.31);
      float moss=smoothstep(.44,.69,folds*.65+marks.a*.45);
      vec3 litter=mix(vec3(.207,.149,.076),vec3(.107,.086,.046),humidity);
      litter*=.83+marks.r*.35;
      litter=mix(litter,vec3(.301,.211,.107),smoothstep(.31,.77,marks.g)*.47);
      vec3 mossColor=mix(vec3(.100,.169,.052),vec3(.188,.251,.092),marks.r);
      vec3 woodland=mix(litter,mossColor,moss*.82);
      vec3 grit=mix(vec3(.238,.174,.106),vec3(.397,.330,.225),smoothstep(.28,.78,marks.b));
      grit=mix(grit,vec3(.474,.402,.285),packed*railClear*smoothstep(.48,.78,marks.b)*.72);
      grit=mix(grit,vec3(.249,.204,.132),shoulder*(1.-packed)*marks.g*.33);
      woodland=mix(woodland,grit,apron);
      diffuseColor.rgb=mix(diffuseColor.rgb,woodland,boundary*(.56+.33*max(humidity,apron)));
     }
     if(p.x>-14.4&&p.x<4.68&&p.y>-70.8&&p.y<-56.55){
      vec4 tile=texture2D(sidingTile250,p*.78+vec2(.36,.12));
      float sn=.52+.23*sin(dot(p,vec2(3.8,2.4)))+.17*cos(dot(p,vec2(2.1,-5.6)));
      float tread=sidingSeg250(p,vec2(4.10,-57.50),vec2(1.10,-59.95))+.04;
      tread=min(tread,sidingSeg250(p,vec2(1.10,-59.95),vec2(-1.,-63.)));
      tread=min(tread,sidingSeg250(p,vec2(-1.,-63.),vec2(-5.20,-63.05)));
      tread=min(tread,sidingSeg250(p,vec2(-5.20,-63.05),vec2(-9.60,-62.94)));
      tread=min(tread,sidingSeg250(p,vec2(-9.60,-62.94),vec2(-12.55,-63.)));
      tread=min(tread,sidingSeg250(p,vec2(-12.55,-63.),vec2(-13.7,-62.72)));
      float doorway=sidingSeg250(p,vec2(-4.65,-63.08),vec2(-4.65,-66.14))+.18;
      if(sidingLevel250>1.5){
        doorway=min(doorway,sidingSeg250(p,vec2(-8.83,-63.05),vec2(-8.83,-65.88))+.22);
        doorway=min(doorway,sidingSeg250(p,vec2(-12.48,-63.04),vec2(-12.48,-65.88))+.26);
      }
      if(sidingLevel250>2.5){
        doorway=min(doorway,sidingSeg250(p,vec2(-6.38,-63.06),vec2(-6.38,-61.14))+.17);
        doorway=min(doorway,sidingSeg250(p,vec2(-10.65,-63.02),vec2(-10.65,-61.14))+.17);
      }
      float t=min(tread,doorway)+.10*(tile.r-.50)+.12*(sn-.52);
      float core=1.-smoothstep(.30,.77,t);
      float edge=1.-smoothstep(.49,1.06,t+(.50-tile.a)*.22);
      float shed=1.-smoothstep(.72,1.54,length((p-vec2(-4.65,-65.3))*vec2(.78,1.18)));
      float stalls=sidingLevel250>2.5?(1.-smoothstep(.59,1.05,length((p-vec2(-8.52,-61.86))*vec2(.26,1.48)))):0.;
      float rack=max(shed*.53,stalls*.40)*smoothstep(.21,.59,tile.r);
      float granular=smoothstep(.25,.76,.62*tile.r+.38*sn);
      float grit=smoothstep(.34,.73,tile.b);
      float oldNeedles=smoothstep(.36,.73,tile.g);
      vec3 soil=mix(vec3(.235,.183,.111),vec3(.403,.327,.216),granular);
      soil=mix(soil,vec3(.541,.472,.342),grit*.29);
      soil=mix(soil,vec3(.242,.179,.106),oldNeedles*(.12+.22*(1.-core)));
      float grassA=(.55+.45*smoothstep(.19,.57,.66*tile.a+.34*tile.r));
      float railMargin=1.-smoothstep(4.36,4.68,p.x);
      float w=clamp(max(edge*.76*grassA,core*.89+edge*.075)+rack*(1.-edge),0.,1.)*railMargin;
      diffuseColor.rgb=mix(diffuseColor.rgb,soil,w);
     }`);
  }, mesh.userData.sidingGround250 = { localBox: [-14.4, 4.68, -70.8, -56.55], usesPublishedForestTile: !0 }, mesh.userData.sidingLevel250 = readLevel;
}
function campSidingEdge252(root, g, rails) {
  let b = new CampTimberBatch(), rng = new za(252603), r = () => rng.next(), marks = [], paths = [
    [[4.1, -57.5], [1.1, -59.95], [-1, -63], [-13.7, -62.72]],
    [[4, -57.5], [12, -61], [19, -65], [23, -74]],
    [[8.44, -55.3], [8.55, -58.72], [10.07, -61.2]]
  ], clear = (x, z, s) => x > 6.1 - s && x < 10.41 + s && z > -61.45 - s && z < -55.65 + s || Math.hypot(x - 4.1, z + 57.5) < 2.05 + s || paths.some((p) => campFloorLine175(x, z, p) < 0.95 + s) || rails.some((t) => x > t.x0 - 2 && x < t.x1 + 2 && z > t.z0 - 2 && z < t.z1 + 2 && campFenceDistance171(x, z, [t]).m < 1.34 + s) ? !1 : !g.northTrees38.some((t) => Math.hypot(t.x - x, t.z - z) < t.r + s), groups = [
    { x: 10.15, z: -54.43, r: 1.28 },
    { x: 11.65, z: -57.38, r: 1.22 },
    { x: 12.5, z: -62.9, r: 1.36 },
    { x: 1.34, z: -55.04, r: 1.18 },
    { x: 8.12, z: -63.97, r: 0.92 }
  ];
  for (let [j, c] of groups.entries()) {
    let count = 0;
    for (let i = 0; i < 26 && count < 8; i++) {
      let a = r() * Math.PI * 2, w = c.r * (0.21 + 0.79 * Math.sqrt(r())), x = c.x + Math.cos(a) * w, z = c.z + Math.sin(a) * w * 0.69;
      if (!clear(x, z, 0.3) || marks.some((p) => Math.hypot(p.x - x, p.z - z) < 0.29)) continue;
      let start = b.ps.length, type = count === 0 || count === 4 ? "fern" : count === 2 ? "stone" : "litter";
      if (type === "fern") campFloorFern175(b, x, z, r, 1.11 + r() * 0.49);
      else if (type === "stone") {
        let h = 0.11 + r() * 0.1;
        campNorthCone38(b, x, z, 0.025, h, 0.17 + r() * 0.12, j % 2 ? "#777b62" : "#8a8772", i, 7);
      } else for (let k = 0; k < 5; k++) campFloorLeaf175(b, x + (r() - 0.5) * 0.3, z + (r() - 0.5) * 0.31, r, !0);
      campTerrainLiftBatch187(b, start, x, z), marks.push({ x, z, type }), count++;
    }
  }
  let mesh = b.mesh("Pine siding · Fern and litter patches");
  mesh.castShadow = !1, mesh.userData.sidingEdge252 = { marks, triangles: b.ps.length / 9 }, root.add(mesh);
}
function campSidingWildEdge183(root, g, rails) {
  let rng = new za(183710), r = () => rng.next(), b = new CampTimberBatch(), ranges = [], features = [], paths = [
    [[4.1, -57.5], [1.1, -59.95], [-1, -63], [-13.7, -62.72]],
    [[4, -57.5], [12, -61], [19, -65], [23, -74]],
    [[8.44, -55.3], [8.55, -58.72], [10.07, -61.2]]
  ], floor = (x, z) => CAMP_TERRAIN_187.inside(x, z) ? CAMP_TERRAIN_187.heightAt(x, z) : 0.022, clear = (x, z, radius) => !g.world.inAreas(x, z, radius + 0.08) || z > -44.1 || z < -56.25 || x > 5.8 - radius && x < 11.05 + radius && z < -54.3 + radius || campFenceDistance171(x, z, rails).m < 1.66 + radius || paths.some((p) => campFloorLine175(x, z, p) < 1.05 + radius) ? !1 : !g.world.obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < o.r + radius + 0.12), add = (kind, x, z, buffer, draw, animate = !1) => {
    if (!clear(x, z, buffer)) return !1;
    let start = b.ps.length, y = floor(x, z);
    return draw(), animate && ranges.push([start, b.ps.length, x, z, y]), features.push({ kind, x, z, buffer, start, end: b.ps.length }), !0;
  };
  function mushroom(x, z, h, w, col) {
    let y = floor(x, z), spin = r() * 6.28, rings = [[0.01, 0.13], [0.62, 0.17], [0.78, 0.53], [0.95, 1], [1.04, 0.5]], pt2 = (j, i) => {
      let [v, k] = rings[j], a = spin + i * Math.PI / 4, d = w * k * (1 + 0.115 * Math.sin(i * 2.4 + spin));
      return [x + Math.cos(a) * d + h * v * 0.19, y + h * (v + Math.sin(a * 2) * 0.066), z + Math.sin(a) * d];
    };
    for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) b.quad(pt2(j, i), pt2(j, i + 1), pt2(j + 1, i + 1), pt2(j + 1, i), j === 0 ? "#cb9f5c" : j === 1 ? "#a56c31" : col, 0.87 + 0.22 * r());
    for (let i = 0; i < 8; i++) b.face(pt2(4, i), pt2(4, i + 1), [x + h * 0.19, y + h * 0.93, z], col, 0.91 + 0.15 * r());
  }
  function deadwood(x, z, L, a) {
    let c = Math.cos(a), s = Math.sin(a), end = [floor(x - c * L * 0.47, z - s * L * 0.47), floor(x + c * L * 0.47, z + s * L * 0.47)], pt2 = (j, i) => {
      let u = j / 3 - 0.5, w = 0.112 * (1 - 0.34 * j / 3) * (1 + 0.11 * Math.sin(i * 2.3 + j)), t = i * Math.PI / 5, along = L * u + (j === 3 ? 0.045 * Math.sin(i * 1.83) : 0);
      return [x + along * c - s * w * Math.cos(t), end[0] + (end[1] - end[0]) * j / 3 + 0.075 + w * Math.sin(t), z + along * s + c * w * Math.cos(t)];
    }, bark = ["#6c5240", "#8c6947", "#473a2c", "#96734f"];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) {
      let moss = (i === 2 || i === 3) && j !== 1;
      b.quad(pt2(j, i), pt2(j + 1, i), pt2(j + 1, i + 1), pt2(j, i + 1), moss ? i === 2 ? "#7a8649" : "#596941" : bark[(i + j) % 4], 0.9 + 0.2 * r());
    }
    for (let j of [0, 3]) for (let i = 0; i < 10; i++) {
      let p = pt2(j, i), q = pt2(j, i + 1), k = j / 3 - 0.5, h = [x + c * L * k, end[j / 3] + 0.083, z + s * L * k], mid = p.map((p3, n) => 0.65 * p3 + 0.35 * h[n]), other = q.map((p3, n) => 0.65 * p3 + 0.35 * h[n]);
      b.quad(p, q, other, mid, i % 2 ? "#a67d52" : "#98764f"), b.face(mid, other, h, i % 3 ? "#795839" : "#bf9365");
    }
  }
  let banks = [
    [-11.1, -51.3],
    [-8.15, -50.7],
    [-6.32, -48.45],
    [-4.23, -52.35],
    [-1.9, -54.07],
    [1.9, -51.45],
    [9.14, -49.82],
    [10.97, -52.82]
  ];
  for (let [i, [cx2, cz]] of banks.entries()) {
    let f = 0;
    for (let k = 0; k < 12 && f < 2; k++) {
      let x = cx2 + (r() - 0.5) * 1.55, z = cz + (r() - 0.5) * 1.15;
      add("fern", x, z, 0.94, () => {
        let j = b.ps.length;
        campFloorFern175(b, x, z, r, 1.3 + r() * 0.46);
        for (let a = j + 1; a < b.ps.length; a += 3) b.ps[a] += floor(x, z) - 0.027;
      }, !0) && f++;
    }
    for (let k = 0; k < 6; k++) {
      let x = cx2 + (r() - 0.5) * 1.9, z = cz + (r() - 0.5) * 1.25;
      add("litter", x, z, 0.32, () => {
        let j = b.ps.length;
        k % 3 ? campFloorLeaf175(b, x, z, r, !0) : campFloorStone175(b, x, z, r);
        for (let q = j; q < b.ps.length; q += 3) b.ps[q + 1] += floor(b.ps[q], b.ps[q + 2]) - 0.024;
      });
    }
  }
  for (let [cx2, cz] of banks) {
    for (let [dx2, dz] of [[0.2, 0.46], [-0.32, -0.39], [0.53, -0.33], [-0.6, 0.18], [0, 0]]) {
      let x = cx2 + dx2, z = cz + dz;
      if (!features.some((f) => f.kind === "chanterelles" && Math.hypot(f.x - x, f.z - z) < 1.8) && add("chanterelles", x, z, 0.43, () => {
        for (let j = 0; j < 5; j++) {
          let t = j * 2.399, w = 0.045 + j * 0.028;
          mushroom(x + w * Math.cos(t), z + w * Math.sin(t), 0.09 + r() * 0.13, 0.037 + r() * 0.052, j % 2 ? "#d4aa50" : "#b98036");
        }
      }))
        break;
    }
    if (features.filter((f) => f.kind === "chanterelles").length >= 4) break;
  }
  for (let [cx2, cz, l, a] of [[-9.2, -51.7, 1.65, 0.45], [-5.05, -50.18, 1.35, -0.83], [9.44, -51.56, 1.47, 0.9]])
    for (let [dx2, dz] of [[0, 0], [0.4, -0.6], [-0.6, 0.42], [0.15, -1.03]]) {
      let x = cx2 + dx2, z = cz + dz;
      if (add("fallen wood", x, z, l * 0.5 + 0.19, () => deadwood(x, z, l, a))) break;
    }
  if (!b.ps.length) return;
  let m = b.mesh("Pine siding · mossy deadwood and forest edge");
  m.castShadow = !1, campFernBrush196(m, b, ranges, g.world.hero), m.userData.sidingWild183 = { features, triangles: b.ps.length / 9 }, root.add(m);
}
var CampMineYard187 = /* @__PURE__ */ (() => {
  let builds = [{ boards: 18, coins: 6200, total: 15, seconds: 15 }, { boards: 26, coins: 9800, total: 22, seconds: 22 }, { boards: 36, coins: 14300, total: 29, seconds: 29 }], storage = [{ coal: 48, metal: 16 }, { coal: 96, metal: 34 }, { coal: 152, metal: 58 }, { coal: 220, metal: 88 }], rock = [{ coal: 96, metal: 24 }, { coal: 122, metal: 32 }, { coal: 153, metal: 43 }, { coal: 192, metal: 56 }], costs = { wagon: [7300, 11300, 15900], crew: [5600, 8600, 12800], shaft: [6500, 9700, 14500] }, gates = { wagon: [1, 2, 3], crew: [1, 1, 2], shaft: [1, 2, 3] }, upgrades = { wagonUp: "wagon", crewUp: "crew", shaftUp: "shaft" }, prices = { coal: 4, metal: 19 }, maxCash = 9e12, duration = { load: 4.8, out: 12, return: 10 }, plank = /* @__PURE__ */ new Set(["plank", "plank_pine", "plank_birch", "plank_oak", "plank_spruce"]), finite = (v, max) => Number.isFinite(v) ? Math.max(0, Math.min(max, v)) : 0, int = (v, max) => Math.floor(finite(v, max)), level = (s) => int(s?.yard?.level, 3), tier = (s, k) => int(s?.yard?.[k], 3), capacity = (s) => storage[level(s)], mineCapacity = (s) => rock[tier(s, "shaft")], trainCapacity = (s) => 12 + 6 * tier(s, "wagon"), rate = (s) => 1 + 0.18 * tier(s, "crew"), home = () => ({ phase: "home", time: 0, total: 0, coal: 0, metal: 0 }), fresh = () => ({ level: 0, deposited: 0, build: null, wagon: 0, crew: 0, shaft: 0, train: home(), runs: 0 });
  function restore(raw) {
    let y = fresh();
    if (!raw || typeof raw != "object") return y;
    y.level = int(raw.level, 3);
    let b = builds[y.level];
    y.deposited = int(raw.deposited, b?.boards ?? 0), b && raw.build && Number.isFinite(raw.build.left) && (y.build = { left: finite(raw.build.left, b.total), total: b.total }, y.deposited = 0);
    for (let k of ["wagon", "crew", "shaft"]) {
      let max = gates[k].filter((g) => g <= y.level).length;
      y[k] = int(raw[k], max);
    }
    y.runs = int(raw.runs, 1e9);
    let t = raw.train;
    if (y.level && t && ["load", "out", "return"].includes(t.phase)) {
      let total = duration[t.phase], lim = trainCapacity({ yard: y }), coal = t.phase === "return" ? 0 : int(t.coal, lim), metal = t.phase === "return" ? 0 : int(t.metal, lim - coal);
      (coal + metal > 0 || t.phase === "return") && (y.train = { phase: t.phase, time: finite(t.time, total), total, coal, metal });
    }
    return y;
  }
  let ready = (g, s) => !!(s?.phase === 3 && g?.forestLine38?.rail && g?.township38?.level >= 3);
  function can(g, s, key) {
    if (!ready(g, s)) return "needDrill";
    let y = s.yard ?? fresh(), b = builds[y.level], money = Number.isFinite(g.coins) ? g.coins : 0;
    if (key === "yardDeposit" || key === "yardBuild")
      return y.build ? "building" : b ? key === "yardDeposit" ? y.deposited >= b.boards ? "boardsFull" : g.bag?.some((x) => plank.has(x)) ? "ok" : "noBoards" : y.deposited < b.boards ? "needBoards" : money < b.coins ? "needCoins" : "ok" : "complete";
    if (!y.level) return "needWarehouse";
    if (key === "railSend")
      return y.train.phase !== "home" ? "trainBusy" : s.haul?.store?.coal + s.haul?.store?.metal > 0 ? "ok" : "noCargo";
    let kind = upgrades[key];
    if (!kind) return "unknown";
    let n = y[kind];
    return n >= 3 ? "complete" : y.level < gates[kind][n] ? "needWarehouseLevel" : money < costs[kind][n] ? "needCoins" : "ok";
  }
  function act(g, s, key) {
    let code = can(g, s, key);
    if (code !== "ok") return { ok: !1, code };
    let y = s.yard ??= fresh(), b = builds[y.level];
    if (key === "yardDeposit") {
      let n = 0, need = b.boards - y.deposited;
      for (let i = 0; i < g.bag.length && n < need; )
        plank.has(g.bag[i]) ? (g.bag.splice(i, 1), n++) : i++;
      return y.deposited += n, { ok: !0, code: "deposited", count: n };
    }
    if (key === "yardBuild")
      return g.coins -= b.coins, y.deposited = 0, y.build = { left: b.total, total: b.total }, { ok: !0, code: "started", value: b.coins };
    if (key === "railSend") {
      let h = s.haul.store, lim = trainCapacity(s), metal = Math.min(h.metal, Math.ceil(lim / 3)), coal = Math.min(h.coal, lim - metal);
      return metal += Math.min(lim - coal - metal, h.metal - metal), h.coal -= coal, h.metal -= metal, y.train = { phase: "load", time: 0, total: duration.load, coal, metal }, { ok: !0, code: "reserved", count: coal + metal, value: coal * prices.coal + metal * prices.metal };
    }
    let kind = upgrades[key], value = costs[kind][y[kind]];
    return g.coins -= value, y[kind]++, { ok: !0, code: "upgraded", count: y[kind], value };
  }
  function tick(s, dt) {
    if (!s.yard || !Number.isFinite(dt) || dt <= 0) return !1;
    let y = s.yard, t = y.train, left = Math.min(dt, 3600), dirty = !1;
    y.build && (y.build.left = Math.max(0, y.build.left - left), y.build.left < 1e-7 && (y.level = Math.min(3, y.level + 1), y.build = null, dirty = !0));
    for (let guard = 0; left > 1e-8 && t.phase !== "home" && guard < 4; guard++) {
      let step = Math.min(left, Math.max(0, t.total - t.time));
      if (t.time += step, left -= step, t.time < t.total - 1e-8) break;
      if (t.phase === "load") {
        t.phase = "out", t.time = 0, t.total = duration.out, dirty = !0;
        continue;
      }
      if (t.phase === "out") {
        let value = t.coal * prices.coal + t.metal * prices.metal;
        if (s.cash + value > maxCash) break;
        s.cash += value, s.soldCoal = Math.min(maxCash, s.soldCoal + t.coal), s.soldMetal = Math.min(maxCash, s.soldMetal + t.metal), y.runs = Math.min(1e9, y.runs + 1), t.coal = t.metal = 0, t.phase = "return", t.time = 0, t.total = duration.return, dirty = !0;
        continue;
      }
      y.train = home(), dirty = !0;
      break;
    }
    return dirty;
  }
  return { fresh, restore, can, act, tick, capacity, mineCapacity, trainCapacity, rate, builds, costs, gates, prices, duration };
})(), CampMineHaul185 = /* @__PURE__ */ (() => {
  let cap = { coal: 48, metal: 16 }, limit = 6, trip = 6.4, back = 4.8, dump = 1.05, amount = (n, max) => Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0;
  function fresh() {
    return { at: "face", seconds: 0, coal: 0, metal: 0, iron: 0, store: { coal: 0, metal: 0, iron: 0 }, runs: 0 };
  }
  function restore(raw, s) {
    let h = fresh();
    if (!raw || typeof raw != "object")
      return h.store.coal = s.coal, h.store.metal = s.metal, s.coal = s.metal = 0, h;
    h.coal = amount(raw.coal, limit), h.metal = amount(raw.metal, limit - h.coal);
    let capacity = CampMineYard187.capacity(s);
    h.store.coal = amount(raw.store?.coal, Math.max(96, capacity.coal)), h.store.metal = amount(raw.store?.metal, Math.max(24, capacity.metal)), h.iron = amount(raw.iron, limit - h.coal - h.metal), h.store.iron = amount(raw.store?.iron, CampIronMine193.depot(s)), h.runs = amount(raw.runs, 1e9);
    let full = h.coal + h.metal + h.iron > 0;
    h.at = full ? raw.at === "dock" ? "dock" : "out" : raw.at === "back" ? "back" : "face";
    let span = h.at === "out" ? trip : h.at === "back" ? back : h.at === "dock" ? dump : 0;
    return h.seconds = Math.max(0, Math.min(span, Number.isFinite(raw.seconds) ? raw.seconds : 0)), h;
  }
  function tick(s, dt) {
    let h = s.haul;
    if (!h || !(dt > 0) || !s.phase) return !1;
    let cap2 = CampMineYard187.capacity(s), left = Math.min(dt, 3600), changed = !1;
    for (let guard = 0; guard < 64; guard++) {
      if (h.at === "face") {
        let ironRoom = Math.max(0, CampIronMine193.depot(s) - h.store.iron), coalRoom = Math.max(0, cap2.coal - h.store.coal), metalRoom = Math.max(0, cap2.metal - h.store.metal);
        if (h.iron = Math.min(ironRoom, s.iron, 4), h.metal = Math.min(metalRoom, s.metal, 2, limit - h.iron), h.coal = Math.min(coalRoom, s.coal, limit - h.iron - h.metal), h.iron += Math.min(ironRoom - h.iron, s.iron - h.iron, limit - h.iron - h.coal - h.metal), h.metal += Math.min(metalRoom - h.metal, s.metal - h.metal, limit - h.iron - h.coal - h.metal), h.coal + h.metal + h.iron === 0) break;
        s.iron -= h.iron, s.coal -= h.coal, s.metal -= h.metal, h.at = "out", h.seconds = 0, changed = !0;
      }
      if (h.at === "out" || h.at === "back") {
        let d = h.at === "out" ? trip : back, step = Math.min(left, d - h.seconds);
        if (h.seconds += step, left -= step, h.seconds < d - 1e-8) break;
        h.at = h.at === "out" ? "dock" : "face", h.seconds = 0, changed = !0;
      }
      if (h.at === "dock") {
        if (h.coal && h.store.coal + h.coal > cap2.coal || h.metal && h.store.metal + h.metal > cap2.metal || h.iron && h.store.iron + h.iron > CampIronMine193.depot(s)) break;
        let step = Math.min(left, dump - h.seconds);
        if (h.seconds += step, left -= step, h.seconds < dump - 1e-8) break;
        h.store.coal += h.coal, h.store.metal += h.metal, h.store.iron += h.iron, h.coal = h.metal = h.iron = 0, h.runs = Math.min(1e9, h.runs + 1), h.at = "back", h.seconds = 0, changed = !0;
      }
      if (left <= 0) break;
    }
    return changed;
  }
  function progress(h) {
    let t = h.at === "out" ? h.seconds / trip : h.at === "back" ? 1 - h.seconds / back : h.at === "dock" ? 1 : 0;
    return t * t * (3 - 2 * t);
  }
  return { fresh, restore, tick, progress, cap };
})();
function campMineFence185(world, p, runs) {
  if (!(world.mineMask184 >= 7)) return runs;
  let corridors = [[-57.55, -47.95, -96.26, -95.16]];
  world.mineMask184 >= 31 && corridors.push([-57.35, -18, -103.12, -101.68]);
  for (let [x02, x12, z02, z12] of corridors) {
    let lo2 = p.vertical ? z02 : x02, hi2 = p.vertical ? z12 : x12;
    p.line < (p.vertical ? x02 : z02) || p.line > (p.vertical ? x12 : z12) || (runs = runs.flatMap(([a, b]) => b <= lo2 || a >= hi2 ? [[a, b]] : [[a, Math.min(b, lo2)], [Math.max(a, hi2), b]].filter(([u, v]) => v - u > 0.06)));
  }
  return runs;
}
var CampDay190 = /* @__PURE__ */ (() => {
  let ease = (q) => (q = Math.max(0, Math.min(1, q)), q * q * (3 - 2 * q)), restore = (v) => Number.isFinite(v) ? (v % 270 + 270) % 270 : 65, night = (v) => (v = restore(v), ease((v - 169) / 35) * (1 - ease((v - 246) / 24)));
  function tick(g, dt) {
    dt > 0 && Number.isFinite(dt) && (g.lightClock190 = restore((g.lightClock190 ?? 65) + dt));
  }
  return { span: 270, restore, night, tick };
})();
function campDayFrame190(stage, g) {
  let n = CampDay190.night(g?.lightClock190);
  const warmth = sunlight(CampDay190.restore(g?.lightClock190));
  if (stage.night190 = n, n === stage.lastNight190 && warmth === stage.warmth) return n;
  stage.warmth = warmth;
  stage.lastNight190 = n;
  let a = stage.palette190 ??= (() => {
    let sky2 = stage.daySky190;
    return {
      sun: stage.sun.color.clone(),
      sky: stage.hemi.color.clone(),
      land: stage.hemi.groundColor.clone(),
      fog: stage.scene.fog.color.clone(),
      dusk: new lt("#ffa65e"),
      haze: new lt("#ffb58c"),
      amethyst: new lt("#bbaddd"),
      nsun: new lt("#b5c8ef"),
      nsky: new lt("#9fb9e9"),
      nland: new lt("#739592"),
      nfog: new lt("#405678"),
      top: sky2?.uTop.value.clone(),
      mid: sky2?.uMid.value.clone(),
      hor: sky2?.uHor.value.clone(),
      ntop: new lt("#132b51"),
      nmid: new lt("#304f7b"),
      nhor: new lt("#5e759a")
    };
  })(), sun = stage.sun, hemi = stage.hemi, sky = stage.daySky190;
  return sun.color.copy(a.sun).lerp(a.dusk, warmth).lerp(a.nsun, n), sun.intensity = 2.1 - 1.67 * n, hemi.color.copy(a.sky).lerp(a.amethyst, warmth*.55).lerp(a.nsky, n), hemi.groundColor.copy(a.land).lerp(a.nland, n), hemi.intensity = 0.95 - 0.23 * n, stage.scene.fog.color.copy(a.fog).lerp(a.haze, warmth).lerp(a.nfog, n), stage.scene.environmentIntensity = 0.32 - 0.14 * n, sky && (sky.uTop.value.copy(a.top).lerp(a.ntop, n), sky.uMid.value.copy(a.mid).lerp(a.nmid, n), sky.uHor.value.copy(a.hor).lerp(a.haze, warmth).lerp(a.nhor, n), sky.uDay190.value = 1 - n * 0.95), n;
}
function campLightPool190(parent, x, y, z, w, h, angle = 0) {
  let material = new xn({
    transparent: !0,
    depthWrite: !1,
    uniforms: { power: { value: 0 }, color: { value: new lt("#ffad53") } },
    vertexShader: "varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 tex;uniform float power;uniform vec3 color;void main(){float d=length((tex-.5)*2.);float q=1.-smoothstep(.05,1.,d);gl_FragColor=vec4(color,q*q*power);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
  }), plane = new Ft(new Zi(w, h), material);
  return plane.rotation.set(-Math.PI / 2, 0, angle), plane.position.set(x, y, z), plane.renderOrder = 2, plane.visible = !1, parent.add(plane), (n) => {
    plane.visible = n > 5e-3, material.uniforms.power.value = n;
  };
}
function campNorthLamp190(root, rail, wagon) {
  if (!rail) return null;
  let mat = new _s({ color: "#f8dca0", emissive: "#ffa847", emissiveIntensity: 0.09 }), v = new Ft(new ki(wagon ? 0.062 : 0.112, 12, 8), mat);
  v.name = wagon ? "Northern train · warm caboose lamp" : "Northern train · dusk headlamp", v.position.set(wagon ? 0.38 : 0, wagon ? 0.89 : 1.17, wagon ? -0.91 : 0.952), root.add(v);
  let ground = wagon ? null : campLightPool190(root, 0, 0.088, 2.64, 1.64, 3.4);
  return (n) => {
    mat.emissiveIntensity = 0.09 + n * (wagon ? 1.2 : 2.6), ground && ground(n * 0.31);
  };
}
function campVillageLamps190(stage, g, n) {
  if (!stage.campLanterns190) {
    if (!n) return;
    let b = new CampTimberBatch(), root = new rt();
    root.name = "Camp · awning lamps and paths";
    let lampArt = new CampTimberBatch(), nodes = [[-4.5, 5.85], [4.65, 1.95], [0.55, -9.45]], light = [];
    for (let [x, z] of nodes)
      b.box(x, 0.89, z, 0.115, 1.78, 0.115, "#675740"), b.box(x, 1.66, z, 0.34, 0.085, 0.16, "#514a3a"), b.box(x + 0.15, 1.54, z, 0.2, 0.074, 0.2, "#4d524a"), b.box(x + 0.15, 1.3, z, 0.19, 0.06, 0.19, "#4d524a"), lampArt.box(x + 0.15, 1.42, z, 0.151, 0.2, 0.151, "#f1c686"), light.push(campLightPool190(root, x + 0.14, 0.051, z, 2.9, 2.75));
    let posts = b.mesh("Camp lantern posts");
    posts.castShadow = !1, root.add(posts);
    let lamps = lampArt.mesh("Camp · lantern glass");
    lamps.castShadow = !1, lamps.material.emissive = new lt("#ffac63"), root.add(lamps), stage.scene.add(root), stage.campLanterns190 = { root, lamps, light };
  }
  let v = stage.campLanterns190, h = g.world.hero;
  v.root.visible = h.x > -22 && h.x < 24 && h.z > -24 && h.z < 18, v.lamps.material.emissiveIntensity = 0.06 + 1.25 * n;
  for (let f of v.light) f(n * 0.26);
}
var CampLighting190 = /* @__PURE__ */ (() => {
  let grid = { mine: [{ coins: 880, phase: 1 }, { coins: 2460, phase: 3 }], yard: [{ coins: 1400, level: 1 }, { coins: 3600, level: 2 }] }, level = (v) => Number.isFinite(v) ? Math.max(0, Math.min(2, Math.floor(v))) : 0, get = (s, k) => level(k === "mine" ? s.light190 : s.yard?.light190), next = (s, k) => grid[k]?.[get(s, k)], can = (g, s, k) => {
    let spec = next(s, k);
    return spec ? k === "mine" && s.phase < spec.phase || k === "yard" && (s.yard?.level || 0) < spec.level ? "locked" : g.coins >= spec.coins ? "ok" : "needCoins" : "complete";
  };
  return { get, next, can, buy: (g, s, k) => can(g, s, k) !== "ok" ? !1 : (g.coins -= next(s, k).coins, k === "mine" ? s.light190 = get(s, k) + 1 : s.yard.light190 = get(s, k) + 1, !0), level };
})();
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
  }
  fitted(0, -53.967, -93.47, 1.98, 0.84), fitted(0, -56.665, -96.43, 1.89, 0.75), fitted(0, -59.165, -93.57, 1.91, 0.72), fitted(1, -53.967, -96.53, 1.98, 0.84, 1), fitted(1, -56.665, -93.57, 1.89, 0.75, 1), fitted(2, -59.165, -96.43, 1.91, 0.74, 2), fitted(2, -58.94, -95, 2.49, 0.91, 2);
  let emit = tiers.map((tier, i) => {
    let body = cases[i].mesh("Mine lanterns · mounting plates, caps and guards"), panes = glass[i].mesh("Mine lanterns · amber glass");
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
var CampIronMine193 = /* @__PURE__ */ (() => {
  let phaseCap = [0, 30, 40, 48], amount = (n, max) => Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0, cap = (s) => phaseCap[s.phase] + (s.phase ? 6 * (s.yard?.shaft || 0) : 0), depot = (s) => [18, 28, 42, 60][s.yard?.level || 0], deep = (s) => s.phase === 3 && (s.yard?.level || 0) >= 2 && (s.yard?.shaft || 0) >= 2, fresh = () => ({ cargo: 0, time: 0, delivered: 0 }), restore = (q) => ({ cargo: amount(q?.cargo, 6), time: Math.min(26, Math.max(0, Number(q?.time) || 0)), delivered: amount(q?.delivered, 1e9) }), room = (g, p) => !!(p?.built && p.spot.accepts.includes("ore") && p.stock.length < p.cap && g.padRoom(p, "ore"));
  function can(g, s) {
    return g.pads?.get("smelt_ore")?.built ? s.iron193.cargo ? "ironBusy" : s.haul.store.iron > 0 ? "ok" : "noIron" : "needSmelter";
  }
  function send(s) {
    let count = Math.min(6, s.haul.store.iron);
    return s.haul.store.iron -= count, s.iron193.cargo = count, s.iron193.time = 0, { ok: !0, code: "ironSent", count };
  }
  function arrive(s, g, dt) {
    let m = s.iron193;
    if (!g || !m?.cargo || !(dt > 0) || (m.time = Math.min(26, m.time + dt), m.time < 26)) return !1;
    let p = g.pads?.get("smelt_ore"), moved = 0;
    for (; m.cargo && room(g, p); )
      p.stock.push("ore"), m.cargo--, m.delivered = Math.min(1e9, m.delivered + 1), moved++;
    return moved && g.itemSeen && (g.itemSeen.ore ??= g.time), m.cargo || (m.time = 0), moved > 0;
  }
  return { trip: 26, load: 6, cap, depot, deep, fresh, restore, can, send, arrive };
})(), CampMine184 = (() => {
  let stages = Object.freeze([
    Object.freeze({ name: "Шахтный портал", coins: 1650, boards: 12, seconds: 12 }),
    Object.freeze({ name: "Шахтёрский посёлок", coins: 3700, boards: 20, seconds: 18 }),
    Object.freeze({ name: "Буровая установка", coins: 7800, boards: 28, seconds: 24 })
  ]), prices = Object.freeze({ coal: 3, metal: 16 }), caps = Object.freeze({ coal: 96, metal: 24 }), ceil = 9e12, int = (v, cap = ceil) => Number.isFinite(v) ? Math.max(0, Math.min(cap, Math.floor(v))) : 0, time = (v, cap) => Number.isFinite(v) ? Math.max(0, Math.min(v, cap)) : 0, newState = () => ({ phase: 0, building: null, boards: 0, miners: 0, iron: 0, iron193: CampIronMine193.fresh(), coal: 0, metal: 0, cash: 0, workClock: 0, cooldown: 0, cuts: 0, soldCoal: 0, soldMetal: 0, haul: CampMineHaul185.fresh(), yard: CampMineYard187.fresh(), light190: 0 }), maxMiners = (s) => s.phase === 0 ? 0 : s.phase === 1 ? 1 : s.phase === 2 ? 3 : 4, hirePrice = (s) => [720, 1150, 1650, 2200][s.miners] ?? 0, ready = (g) => !!(g?.forestLine38?.rail && (g?.township38?.level >= 3 || g.isBuilt?.("smelter") && g.isBuilt?.("gate_oak"))), period = (s) => (s.phase === 3 ? 5 : 11) / CampMineYard187.rate(s), yardActions = /* @__PURE__ */ new Set(["yardDeposit", "yardBuild", "railSend", "wagonUp", "crewUp", "shaftUp"]), planks = /* @__PURE__ */ new Set(["plank", "plank_pine", "plank_birch", "plank_oak", "plank_spruce"]);
  function restore(src) {
    let r = src && typeof src == "object" ? src : {}, s = newState();
    s.phase = int(r.phase, 3), s.yard = CampMineYard187.restore(r.yard), s.light190 = CampLighting190.level(r.light190), s.yard.light190 = CampLighting190.level(r.yard?.light190), s.boards = int(r.boards, stages[s.phase]?.boards || 0), s.miners = int(r.miners, maxMiners(s));
    let max = CampMineYard187.mineCapacity(s);
    s.coal = int(r.coal, max.coal), s.metal = int(r.metal, max.metal), s.cash = int(r.cash), s.cuts = int(r.cuts), s.soldCoal = int(r.soldCoal), s.soldMetal = int(r.soldMetal), s.iron = int(r.iron, CampIronMine193.cap(s)), s.iron193 = CampIronMine193.restore(r.iron193), s.iron193.cargo || (s.iron193.time = 0), s.workClock = time(r.workClock, period(s)), s.cooldown = time(r.cooldown, 2.5);
    let build = stages[s.phase];
    return build && r.building?.phase === s.phase + 1 && Number.isFinite(r.building.left) && (s.building = { phase: s.phase + 1, left: time(r.building.left, build.seconds), total: build.seconds }, s.boards = 0), s.haul = CampMineHaul185.restore(r.haul, s), s;
  }
  function can(g, s, key) {
    if (!ready(g)) return "locked";
    if (yardActions.has(key)) {
      let code = CampMineYard187.can(g, s, key);
      return code === "ok" && key === "shaftUp" && s.yard.shaft === 1 && !g.isBuilt?.("smelter2") ? "needSmelterII" : code;
    }
    let next = stages[s.phase], budget = Number.isFinite(g.coins) ? g.coins : 0;
    return key === "deposit" || key === "build" ? next ? s.building ? "building" : s.phase === 1 && s.iron193.delivered < 4 && s.soldCoal + s.soldMetal < 1 ? "needFirstIron" : s.phase === 2 && (g.township38?.level || 0) < 2 ? "needTownII" : s.phase === 2 && s.miners < 2 ? "needMiners" : key === "deposit" ? s.boards >= next.boards ? "boardsFull" : Array.isArray(g.bag) && g.bag.some((x) => planks.has(x)) ? "ok" : "noBoards" : s.boards < next.boards ? "needBoards" : budget < next.coins ? "needCoins" : "ok" : "complete" : s.phase ? key === "hire" ? s.miners >= maxMiners(s) ? "crewFull" : budget < hirePrice(s) ? "needCoins" : "ok" : key === "sendIron193" ? CampIronMine193.can(g, s) : key === "dig" ? s.cooldown > 0 ? "cooldown" : working(s) ? "ok" : "stockFull" : key === "sellCoal" ? s.haul.store.coal && s.cash + prices.coal <= ceil ? "ok" : s.haul.store.coal ? "cashFull" : "noCoal" : key === "sellMetal" ? s.haul.store.metal && s.cash + prices.metal <= ceil ? "ok" : s.haul.store.metal ? "cashFull" : "noMetal" : "unknown" : "needMine";
  }
  function working(s) {
    let c = CampMineYard187.mineCapacity(s);
    return s.phase > 0 && (s.iron < CampIronMine193.cap(s) || s.phase >= 2 && s.coal < c.coal || CampIronMine193.deep(s) && s.metal < c.metal);
  }
  function extract(s, workers) {
    let caps2 = CampMineYard187.mineCapacity(s), depth = CampIronMine193.deep(s), k = s.phase, n = Math.min(CampIronMine193.cap(s) - s.iron, (k === 1 || k === 2 ? 3 : 2) * workers), fuel = k >= 2 ? Math.min(caps2.coal - s.coal, (k === 3 ? 2 : 1) * workers) : 0, next = s.cuts + 1, metal = depth && s.metal < caps2.metal && next % 3 === 0 ? 1 : 0;
    return n <= 0 && fuel <= 0 && !metal && (!depth || s.metal >= caps2.metal) ? !1 : (s.cuts = next >= ceil ? next % 3 : next, s.iron += n, s.coal += fuel, s.metal += metal, n > 0 || fuel > 0 || metal > 0);
  }
  function action(g, s, key) {
    let reason = can(g, s, key);
    if (reason !== "ok") return { ok: !1, code: reason };
    if (yardActions.has(key)) return CampMineYard187.act(g, s, key);
    if (key === "sendIron193") return CampIronMine193.send(s);
    let next = stages[s.phase];
    if (key === "deposit") {
      let count2 = 0, need = next.boards - s.boards;
      for (let i = 0; i < g.bag.length && count2 < need; ) {
        if (!planks.has(g.bag[i])) {
          i++;
          continue;
        }
        g.bag.splice(i, 1), count2++;
      }
      return s.boards += count2, { ok: !0, code: "deposited", count: count2 };
    }
    if (key === "build")
      return g.coins -= next.coins, s.boards = 0, s.building = { phase: s.phase + 1, left: next.seconds, total: next.seconds }, { ok: !0, code: "started", count: s.building.phase, value: next.coins };
    if (key === "hire") {
      let value2 = hirePrice(s);
      return g.coins -= value2, s.miners++, { ok: !0, code: "hired", count: s.miners, value: value2 };
    }
    if (key === "dig")
      return extract(s, 1), s.cooldown = 2.5, { ok: !0, code: "dug" };
    let type = key === "sellCoal" ? "coal" : "metal", stat = type === "coal" ? "soldCoal" : "soldMetal", count = Math.min(s.haul.store[type], Math.floor((ceil - s.cash) / prices[type])), value = count * prices[type];
    return s.haul.store[type] -= count, s[stat] = int(s[stat] + count), s.cash += value, { ok: !0, code: "sold", count, value };
  }
  function work(s, dt, g) {
    if (!(dt > 0 && Number.isFinite(dt))) return !1;
    let left = Math.min(dt, 3600), changed = !1;
    s.cooldown = Math.max(0, s.cooldown - left);
    let mine = (t) => {
      if (s.phase < 1 || !s.miners || !(t > 0)) return;
      if (!working(s)) {
        s.workClock = 0;
        return;
      }
      let cycle = period(s);
      for (s.workClock += t; s.workClock >= cycle; )
        if (s.workClock -= cycle, changed = extract(s, s.miners) || changed, !working(s)) {
          s.workClock = 0;
          break;
        }
    };
    if (s.building) {
      let t = Math.min(left, s.building.left);
      mine(t), left -= t, s.building.left = Math.max(0, s.building.left - t), s.building.left <= 1e-7 && (s.phase = s.building.phase, s.building = null, s.workClock = 0, changed = !0);
    }
    mine(left);
    let arrived = CampMineHaul185.tick(s, dt), yard = CampMineYard187.tick(s, dt), delivered = CampIronMine193.arrive(s, g, dt);
    return arrived || yard || delivered || changed;
  }
  return Object.freeze({ stages, prices, caps, newState, restore, ready, work, action, can, maxMiners, hirePrice, working });
})();
function campMineCurve186(t) {
  return t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t);
}
function campMineRock186(i, now, type) {
  let wait = 0.44 + i * 0.026, t = now - wait;
  if (t < 0 || t > 0.51) return null;
  let u = Math.min(1, t / 0.33), v = Math.max(0, (t - 0.33) / 0.18);
  return {
    x: (type === "coal" ? -1 : 1) * (0.19 + 0.49 * u) + Math.sin(i * 2.39) * (0.06 + 0.13 * u),
    y: 0.4 * (1 - u) + 0.23 * u + 0.74 * u * (1 - u) + 0.085 * Math.sin(Math.PI * v) * (1 - v),
    z: -0.22 - 0.79 * u - 0.085 * v,
    a: i * 1.51 + 12 * t,
    size: (0.055 + i % 4 * 0.012) * (1 - 0.26 * v)
  };
}
function campMineFx186(stage, root, drillX, drillZ, unloadX, unloadZ) {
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
  let quiet = matchMedia("(prefers-reduced-motion: reduce)"), oldCuts = null, lastCut = null, manual = 1;
  function tick(state, dt, drillPhase, drive) {
    let h = state?.haul, near = stage.gameRef?.world?.hero;
    oldCuts !== null && state?.phase > 0 && state.cuts !== oldCuts && near && Math.hypot(near.x + 57.5, near.z + 95) < 2.2 && state.cooldown > 1.6 && (lastCut = { x: -57.5, z: -94.1 }, manual = 0), oldCuts = state?.cuts ?? 0, manual += Math.max(0, dt || 0);
    let n = 0, k = 0, low = stage.level === "low" || stage.level === "lite", emit = (x, y, z, ax2, size, col) => {
      n >= 18 || (t.set(x, y, z), q.setFromAxisAngle(axis, ax2), sc2.set(size, size * 0.71, size * 0.87), m.compose(t, q, sc2), stone.setMatrixAt(n, m), stone.setColorAt(n, color.set(col)), n++);
    }, plume = (x, y, z, age, power) => {
      if (!(low || quiet.matches || age < 0 || age > 1.05))
        for (let i = 0; i < 7 && k < 16; i++) {
          let u = age - i * 0.06;
          if (u <= 0 || u > 0.68) continue;
          let h3 = i * 2.399, dr2 = (0.12 + u * 0.56) * power;
          a.setXYZ(k, x + Math.cos(h3) * dr2, y + u * (0.55 + i * 0.042), z + Math.sin(h3) * dr2), f.setXY(k, 0.28 + u * 0.93, (1 - u / 0.68) * 0.25), k++;
        }
    };
    if (h?.at === "dock" && h.seconds > 0.42 && !quiet.matches) {
      let ncoal = Math.min(6, h.coal * 2), nmetal = Math.min(6, h.metal * 2);
      for (let [key, count] of [["coal", ncoal], ["metal", nmetal]]) for (let i = 0; i < count; i++) {
        let r = campMineRock186(i, h.seconds, key);
        r && emit(unloadX + r.x, r.y, unloadZ + r.z, r.a, r.size, key === "coal" ? "#343330" : i % 3 ? "#9e875c" : "#d5b665");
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
    if (lastCut && manual < 0.6 && !quiet.matches) {
      for (let i = 0; i < (low ? 3 : 5); i++) {
        let u = Math.max(0, manual - i * 0.035);
        emit(lastCut.x + (i - 2) * (0.037 + u * 0.115), 0.49 + Math.max(0, 0.92 * u - 2.8 * u * u), lastCut.z - u * (0.43 + i % 2 * 0.39), i + u * 10, 0.037 + i * 6e-3, i % 2 ? "#b39b65" : "#534c43");
      }
      plume(lastCut.x, 0.53, lastCut.z - 0.18, manual, 0.55);
    }
    stone.count = n, stone.visible = n > 0, n && (stone.instanceMatrix.clearUpdateRanges(), stone.instanceMatrix.addUpdateRange(0, n * 16), stone.instanceMatrix.needsUpdate = !0, stone.instanceColor && (stone.instanceColor.clearUpdateRanges(), stone.instanceColor.addUpdateRange(0, n * 3), stone.instanceColor.needsUpdate = !0)), dust.visible = k > 0, dustGeo.setDrawRange(0, k), k && (a.needsUpdate = !0, f.needsUpdate = !0, mat.uniforms.ratio.value = stage.campPixelRatio);
  }
  return { tick, stone, dust };
}
function campYardMotion188(yard) {
  let t = yard?.train || {}, mode = t.phase || "home", ease = (x) => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), q = t.total ? Math.max(0, Math.min(1, (t.time || 0) / t.total)) : 0, count = 2 + ((yard?.wagon || 0) > 0 ? 1 : 0), capacity = 12 + 6 * Math.min(3, yard?.wagon || 0), hold = Math.ceil(capacity / count), coal = Math.max(0, t.coal || 0), metal = Math.max(0, t.metal || 0), sacks = Array.from({ length: count }, (_, i) => {
    let start = i * hold, end = start + hold;
    return { coal: Math.max(0, Math.min(end, coal) - start), metal: Math.max(0, Math.min(end, coal + metal) - Math.max(start, coal)) };
  }), loaded = Math.max(1, Math.ceil((coal + metal) / hold)), f = q * loaded, slot = Math.min(loaded - 1, Math.floor(f)), p = f - slot, shift = mode === "load" ? 3.202 * (slot + (slot < loaded - 1 ? ease((p - 0.83) / 0.17) : 0)) : mode === "out" ? 3.202 * (loaded - 1) : 0, sway = mode === "load" ? Math.sin(p * Math.PI * 5) * 0.033 * ease((p - 0.16) / 0.15) * (1 - ease((p - 0.68) / 0.12)) : 0;
  return { mode, q, sacks, count, slot, p, shift, sway };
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
  let timber = "#a57a52", dark = "#634e39", trim = "#cba77b", iron = "#506265", rim = "#878a75", safety = "#c79442", roof = ["#526960", "#4c645d", "#60756a", "#586c60"], railZ = -102.4, lHome = -44.9, lFar = -21.3, craneX = -48.5, apronZ = -97.2, batch = () => new CampTimberBatch(), mesh = (parent, b, name, shadow = !0) => {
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
  tracks.box(tx2, 0.036, railZ, tw, 0.088, 1.87, "#6c695b"), tracks.box(tx2, 0.052, railZ, tw, 0.075, 1.51, "#898573");
  for (let i = 0; i < 48; i++) {
    let x3 = -56.93 + i * 0.803, rx2 = x3 + 0.805;
    for (let f of [-1, 1]) {
      let r12 = (1.03 + 0.14 * rand188(i + f * 5.1)) * f, r22 = (1.03 + 0.14 * rand188(i + 1 + f * 5.1)) * f;
      tracks.quad([x3, 0.044, railZ + r12], [rx2, 0.044, railZ + r22], [rx2, 0.089, railZ + 0.75 * f], [x3, 0.089, railZ + 0.75 * f], i % 3 ? "#777467" : "#807a6a"), chip188(tracks, x3 + 0.2 + 0.34 * rand188(i + f * 0.73), 0.073, railZ + (0.77 + 0.2 * rand188(i - 0.71 * f)) * f, 0.052 + 0.075 * rand188(i + 3.3 * f), i + f * 0.67);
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
  finish(mesh(group, tracks, "Stone Pass · broad gauge rails", !1), "stone");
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
  let consoleMesh = mesh(buildRoot, hookStand, "Stone Pass · loaders control stand", !1), trainRoot = new rt(), engine = new rt(), wheels = [], wagons = [], cargo = [];
  trainRoot.name = "Stone Pass · mine freight consist", group.add(trainRoot), trainRoot.add(engine);
  function wheel(parent, x3, z3, r, palette) {
    let b = batch(), pivot = new rt();
    parent.add(pivot), pivot.position.set(x3, 0.229 + r, z3), rod(b, [0, 0, -0.048], [0, 0, 0.048], r, r, iron, 10), rod(b, [0, 0, -0.069], [0, 0, 0.069], r * 0.66, r * 0.66, palette, 9), rod(b, [0, 0, -0.079], [0, 0, 0.079], r * 0.31, r * 0.31, "#b1a58e", 7);
    for (let i = 0; i < 4; i++) {
      let th2 = i * Math.PI * 0.5;
      rod(b, [0, 0, z3 > 0 ? 0.075 : -0.075], [Math.cos(th2) * r * 0.61, Math.sin(th2) * r * 0.61, z3 > 0 ? 0.075 : -0.075], 0.029, 0.026, "#78867e", 5);
    }
    mesh(pivot, b, "Stone Pass · rotating freight wheel", !1), wheels.push([pivot, r]);
  }
  let loco = batch(), en2 = "#58746b", yl2 = "#bc965d";
  loco.box(0, 0.58, 0, 3.12, 0.235, 1.27, iron);
  for (let dx2 of [-1.65, 1.45]) for (let dz of [-0.36, 0.36]) loco.box(dx2, 0.53, dz, 0.19, 0.122, 0.15, rim);
  loco.box(-0.48, 1.118, 0, 1.91, 0.816, 1.04, en2), loco.box(0.921, 0.957, 0, 1, 0.54, 1.07, en2), loco.box(1.005, 1.26, 0, 0.91, 0.112, 1.16, "#45635b"), loco.box(-0.83, 1.565, 0, 1.24, 0.615, 1.055, en2), loco.box(-0.845, 1.902, 0, 1.401, 0.135, 1.245, "#3f5a53");
  for (let side of [-1, 1]) {
    let rz = side * 0.543;
    loco.box(-0.88, 1.604, rz, 0.82, 0.391, 0.056, rim), loco.box(-0.88, 1.604, rz + side * 0.032, 0.732, 0.335, 0.033, "#425751"), loco.box(-0.915, 1.604, rz + side * 0.055, 0.048, 0.336, 0.042, en2), loco.box(0.371, 1.024, rz, 1.162, 0.096, 0.041, yl2);
    for (let i = 0; i < 6; i++) loco.box(0.383 + i * 0.108, 1.115, rz + side * 0.012, 0.038, 0.165, 0.022, "#435954");
  }
  for (let zp2 of [-0.25, 0.25])
    loco.box(-1.466, 1.603, zp2, 0.035, 0.314, 0.344, "#536d6c"), loco.box(-1.493, 1.618, zp2, 0.024, 0.255, 0.258, "#5f7771");
  loco.box(1.466, 0.698, 0, 0.182, 0.254, 1.34, yl2), loco.box(1.481, 1.021, 0, 0.178, 0.352, 0.85, "#758675");
  for (let i = 0; i < 7; i++) loco.box(1.574, 1.019, -0.33 + 0.109 * i, 0.082, 0.281, 0.025, iron);
  for (let zp2 of [-0.31, 0.31])
    rod(loco, [1.532, 1.255, zp2], [1.636, 1.255, zp2], 0.087, 0.083, "#e6cb8e", 7), loco.box(-1.545, 0.866, zp2, 0.069, 0.112, 0.139, "#965d4b");
  rod(loco, [0.73, 1.189, -0.27], [0.73, 1.57, -0.27], 0.091, 0.082, iron, 7), loco.box(-1.716, 0.485, 0, 0.185, 0.146, 0.156, iron), finish(mesh(engine, loco, "Stone Pass · industrial mine locomotive"), "steel");
  for (let xx2 of [-1.07, 0.94]) for (let zz of [-0.553, 0.553]) wheel(engine, xx2, zz, 0.239, yl2);
  for (let i = 0; i < 3; i++) {
    let wagon = new rt(), body = batch(), c = batch(), o = batch();
    wagon.position.x = -3.608 - i * 3.202, trainRoot.add(wagon), wagons.push(wagon), body.box(0, 0.488, 0, 2.84, 0.168, 1.148, iron), body.box(0, 0.642, 0, 2.68, 0.136, 1.075, dark), body.box(0, 0.716, 0, 2.42, 0.078, 0.95, "#736651");
    for (let side of [-1, 1]) {
      let rz = side * 0.514;
      body.box(0, 0.923, rz, 2.699, 0.42, 0.108, i % 2 ? "#98764e" : "#a98151"), body.box(0, 1.134, rz, 2.76, 0.077, 0.133, iron), body.box(0, 0.728, rz, 2.7, 0.075, 0.13, rim);
      for (let dx2 of [-1.261, -0.787, -0.266, 0.261, 0.786, 1.265])
        body.box(dx2, 0.926, rz + side * 0.057, 0.105, 0.41, 0.091, iron), body.box(dx2, 0.926, rz + side * 0.11, 0.034, 0.035, 0.018, rim);
      body.box(side * 1.274, 0.923, 0, 0.127, 0.42, 1.025, "#81664a"), body.box(side * 1.474, 0.513, 0, 0.308, 0.128, 0.182, iron), body.box(side * 1.478, 0.557, 0, 0.126, 0.025, 0.262, "#717b70");
    }
    stonePile(c, -0.61, 0.773, 0, !1, 0.96), stonePile(c, 0.61, 0.773, 0, !1, 0.9), stonePile(o, -0.61, 0.773, 0, !0, 0.96), stonePile(o, 0.61, 0.773, 0, !0, 0.9), finish(mesh(wagon, body, "Stone Pass · open ore wagon " + (i + 1)), "steel"), cargo.push([mesh(wagon, c, "Stone Pass · coal in wagon", !1), mesh(wagon, o, "Stone Pass · precious ore in wagon", !1)]);
    for (let xx2 of [-0.89, 0.89]) for (let zz of [-0.553, 0.553]) wheel(wagon, xx2, zz, 0.188, yl2);
  }
  let ease = (t) => {
    let f = Math.max(0, Math.min(1, t));
    return f * f * (3 - 2 * f);
  }, segment = (p, a, b) => ease((p - a) / (b - a)), step = (m, p, at, d3, h) => {
    let q = segment(p, at, at + d3), tick = Math.max(0, Math.min(1, (p - at) / d3));
    m.visible = q > 1e-3, m.position.y = (1 - q) * h + Math.max(0, Math.sin((tick - 0.77) * Math.PI / 0.23)) * 0.034 * (tick > 0.77 ? 1 - tick : 0);
  }, light190 = campYardLightArt190(stage, buildRoot, trainRoot, frontHouse), route192 = campYardRoute192(buildRoot, glow192);
  function update(state, night = 0, dt = 0) {
    let yard = state?.yard, t = yard?.train, level = Number(yard?.level) || 0, b = yard?.build, build = level > 0 ? 1 : b?.total ? Math.max(0, Math.min(1, 1 - b.left / b.total)) : 0;
    if (group.visible = !!(level || b), light190.update(state, night), route192.update(state, night), !group.visible) return;
    step(padMesh, build, 0, 0.19, 0.34), step(frameMesh, build, 0.14, 0.3, 0.89), step(wallMesh, build, 0.34, 0.29, 0.71), step(roofMesh, build, 0.57, 0.3, 0.93), rackSign.visible = wallMesh.visible, rackSign.position.y = wallMesh.position.y, step(craneMesh, build, 0.7, 0.27, 1.08), trolley.visible = person.visible = consoleMesh.visible = trucksDanger.visible = build > 0.97;
    for (let i = 0; i < extensions.length; i++) {
      let target = i + 2, extension = extensions[i], grow = level >= target ? 1 : level === target - 1 && b?.total ? ease((1 - b.left / b.total - 0.12) / 0.83) : 0;
      extension.visible = grow > 1e-3, extension.scale.y = Math.max(0.02, grow), extension.position.y = (1 - grow) * 0.035;
    }
    let motion = campYardMotion188(yard), { mode, q, p: cycle, slot, shift, sway } = motion, trip = mode === "out" ? ease(q) : mode === "return" ? 1 - ease(q) : 0, travel = (lFar - lHome) * trip + shift * (1 - trip);
    trainRoot.visible = level > 0, trainRoot.position.set(lHome + travel, 0, railZ);
    for (let [wheel2, r] of wheels) wheel2.rotation.z = -travel / r;
    for (let i = 0; i < wagons.length; i++) {
      wagons[i].visible = i < motion.count;
      let received = mode === "out" || mode === "load" && (i < slot || i === slot && cycle >= 0.76), { coal, metal } = motion.sacks[i] || { coal: 0, metal: 0 }, cm2 = cargo[i][0], mm2 = cargo[i][1], mixed = coal > 0 && metal > 0;
      cm2.visible = received && coal > 0, mm2.visible = received && metal > 0, cm2.scale.x = mm2.scale.x = mixed ? 0.49 : 1, cm2.position.x = mixed ? -0.646 : 0, mm2.position.x = mixed ? 0.646 : 0;
    }
    let active = mode === "load" && level > 0, move = active ? segment(cycle, 0.24, 0.54) - segment(cycle, 0.79, 0.96) : 0, grabDepth = active ? (segment(cycle, 0, 0.12) - segment(cycle, 0.15, 0.27)) * 2.54 : 0, dropDepth = active ? (segment(cycle, 0.56, 0.71) - segment(cycle, 0.76, 0.83)) * 2.34 : 0;
    trolley.position.set(craneX, gy - 0.19, apronZ - 0.44 + (railZ - apronZ + 0.44) * move);
    let len = 0.42 + grabDepth + dropDepth;
    rope.scale.y = len, sled.position.y = -len - 0.078, rope.rotation.x = sway, sled.position.z = -Math.sin(sway) * len, sled.rotation.x = sway * 0.68, sled.rotation.z = active ? Math.sin(cycle * 19) * 0.019 : 0;
    let sling = active && cycle >= 0.13 && cycle < 0.76, packet = motion.sacks[slot];
    slingCoal.visible = sling && packet.coal > 0, slingOre.visible = sling && packet.metal > 0;
    let mix = slingCoal.visible && slingOre.visible;
    slingCoal.scale.x = slingOre.scale.x = mix ? 0.62 : 1, slingCoal.position.x = mix ? -0.115 : 0, slingOre.position.x = mix ? 0.115 : 0, gantryMan194.update(person.visible, active, cycle, Math.max(0, Math.min(0.1, dt)), night), person.rotation.y = active ? Math.sin(q * Math.PI) * -0.46 : 0;
  }
  return update(null), { root: group, update, trainRoot, buildRoot, trolley, sled, wagons, staff: person, gantryMan194, frontHouse, light190, route192 };
}
var CAMP_MINE_BUILDINGS189 = {
  warehouse: { x: -40, z: -97.48, yaw: 0.55 },
  crew: { x: -46.85, z: -91.6, yaw: 2.49 }
};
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
  let sign = new Ft(new Zi(w, h), new _s({ map: tex, emissive: new lt(warning ? "#806638" : "#61705b"), emissiveIntensity: 0.2 }));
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
})(), campMineLooks194 = [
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
      let native = E2.forester.palette, ch2 = new _n(model, { ...native, Shirt: shirt, Jacket: shirt, Top: shirt, Vest: vest, Pants: pants, Skin: skin, Boots: "#51483c", Scarf: vest }, height, !1, { hide: ["Hat", "HatBrown", "HatLightBrown", "ClothCap", "Hair"] });
      if (slot !== 2) {
        q2(ch2, null, !0);
        let detail = ch2.model.getObjectByName("forester-details"), tone = ["#513c32", "#76533d", "#563b2f", "#4e3b33", "#514c40"][slot];
        detail?.traverse((o) => {
          o.isMesh && o.name !== "outline" && o.material.color.set(tone);
        });
      }
      v.helmet = campMineHelmet194(ch2, hat), ch2.model.traverse((o) => {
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
  let ground = new CampTimberBatch(), stone = new CampTimberBatch(), timber = new CampTimberBatch(), town = new CampTimberBatch(), plant = new CampTimberBatch(), rand = new za(184368), r = () => rand.next(), Y = 0.037, Z = -95, board = "#936740", pale = "#c59a62", iron = "#455854", ochre = "#b68539", rod = (b, a, c, x, y, col, n = 8) => campCookRod35(b, a, c, x, y, col, n), add = (parent, b, name, shadow = !0) => {
    let m = b.mesh(name);
    return m.castShadow = shadow, parent.add(m), m;
  }, grass = ["#84905e", "#75875d", "#828b61", "#777c5b", "#908f6c"], erosion = ["#a49370", "#9b8966", "#8a7b60", "#95856a"], border = (x, z) => {
    let q = Math.min(1, Math.max(0, (-x - 39) / 14)), d = Math.abs(z - Z);
    return Y + q * Math.max(0, (d - 2.8) * 0.035) * (0.64 + 0.31 * Math.sin(z * 0.74 + x * 0.47));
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
    [-67.1, -95, 6.4, 7.2, 16.8],
    [-52.4, -105.1, 1.95, 1.37, 2.23],
    [-51.3, -90.4, 2.16, 1.58, 2.25],
    [-45.5, -100.9, 1.2, 0.9, 0.86],
    [-40.7, -88.9, 1.62, 1.04, 0.96]
  ].entries()) massif(...p, i + 1);
  let cut = [[0, -1.72], [1.42, -1.68], [2.72, -1.34], [3.51, -0.77], [3.75, -0.04], [3.52, 0.76], [2.63, 1.38], [1.38, 1.68], [0, 1.74]], archOuter = [[-0.08, -4.45], [1.97, -4.12], [4.72, -3.86], [6.46, -2.79], [7.65, 0.32], [6.4, 2.83], [4.5, 3.91], [2.3, 4.29], [-0.08, 4.61]].map(([y, z], i) => [-55.95 - 0.8 * Math.sin(i * 0.86), y, Z + z]), lip = cut.map(([y, z], i) => [-54.4 - 0.45 * Math.sin(i * 0.68), y + Y, Z + z]), archColors = ["#6e786e", "#82867a", "#929385", "#656f66", "#7f8274"];
  for (let i = 0; i < cut.length - 1; i++) {
    let mid = lip[i].map((v, k) => (v + archOuter[i][k]) * 0.5), next = lip[i + 1].map((v, k) => (v + archOuter[i + 1][k]) * 0.5);
    mid[0] += 0.67 + (r() - 0.5) * 0.54, next[0] += 0.41, stone.quad(lip[i], lip[i + 1], next, mid, archColors[i % 5], 0.91 + r() * 0.19), stone.quad(mid, next, archOuter[i + 1], archOuter[i], archColors[(i + 2) % 5], 0.94 + r() * 0.16);
  }
  let inside = new CampTimberBatch(), rings = [lip];
  for (let [x, k, h] of [[-56.35, 1, 0.02], [-58.6, 1.15, 0.24], [-61.8, 1.24, 0.38]])
    rings.push(cut.map(([y, z], i) => [x - 0.18 * Math.sin(i * 2.3), y * (0.9 + h) + Y, Z + z * k]));
  for (let j = 0; j < 3; j++) {
    let a = rings[j], b = rings[j + 1];
    for (let i = 0; i < a.length - 1; i++) inside.quad(a[i], b[i], b[i + 1], a[i + 1], ["#303a34", "#232c27", "#202824"][j], 0.83 + r() * 0.16);
    inside.quad(a[0], a.at(-1), b.at(-1), b[0], ["#6f624e", "#4d463a", "#443e34"][j]);
  }
  let last = rings.at(-1), back = [-62.15, 1.17, Z];
  for (let i = 0; i < last.length - 1; i++) inside.face(last[i], last[i + 1], back, i % 2 ? "#212322" : "#272924");
  inside.face(last[0], last.at(-1), back, "#272924");
  for (let side of [-1, 1]) for (let i = 0; i < 9; i++) {
    let x = -57 - r() * 3.6, y = 0.45 + r() * 1.32, z = Z + side * (1.58 + 0.075 * (-x - 57)), c = i % 3 ? "#454a41" : side < 0 ? "#242b28" : "#a2874b", d = 0.07 + r() * 0.17;
    inside.face([x - d, y - d, z], [x + 0.12, y + d, z - 0.09 * side], [x + d, y - d * 0.5, z - 0.06 * side], c, 1.12);
  }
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
    let door = "#4e4538", base = "#615345";
    b.box(x, 0.18, z, w + 0.15, 0.29, d + 0.17, base);
    for (let k = 0; k < 11; k++) {
      let cy = 0.36 + (k + 0.5) * 0.156, cl2 = ["#9c7854", "#b0865d", "#a48058"][k % 3];
      b.box(x - w * 0.5, cy, z, 0.14, 0.14, d, cl2), b.box(x + w * 0.5, cy, z, 0.14, 0.14, d, cl2), b.box(x, cy, z - d * 0.5, w, 0.14, 0.14, cl2), b.box(x, cy, z + d * 0.5, w, 0.14, 0.14, cl2);
    }
    for (let dx3 of [-1, 1]) for (let dz2 of [-1, 1]) b.box(x + dx3 * w * 0.5, 1.19, z + dz2 * d * 0.49, 0.132, 1.94, 0.17, board);
    b.box(x, 1.09, z + d * 0.5 + 0.083, 0.52, 1.52, 0.045, door);
    for (let dx3 of [-0.84, 0.84])
      b.box(x + dx3, 1.45, z + d * 0.5 + 0.079, 0.58, 0.55, 0.061, pale), b.box(x + dx3, 1.45, z + d * 0.5 + 0.114, 0.43, 0.4, 0.033, "#4a5951"), b.box(x + dx3, 1.45, z + d * 0.5 + 0.139, 0.029, 0.4, 0.03, board), b.box(x + dx3, 1.45, z + d * 0.5 + 0.14, 0.43, 0.028, 0.03, board);
    for (let j = 0; j < 13; j++) {
      let a = z - d * 0.5 - 0.17 + (d + 0.34) * j / 13, bz2 = z - d * 0.5 - 0.17 + (d + 0.34) * (j + 1) / 13, skirt = w * 0.54 + 0.17, peak = 2.79, lipY = 2.09;
      for (let side of [-1, 1])
        b.quad([x + side * skirt, lipY, a], [x + side * skirt, lipY, bz2], [x, peak, bz2], [x, peak, a], ["#53665d", "#697568", "#586f63"][(j + seed) % 3]);
    }
    for (let dz2 of [-1, 1]) b.face([x - w * 0.52, 2.05, z + dz2 * d * 0.5], [x + w * 0.52, 2.05, z + dz2 * d * 0.5], [x, 2.74, z + dz2 * d * 0.5], board);
    b.box(x, 2.81, z, 0.11, 0.1, d + 0.38, door), b.box(x + w * 0.31, 2.66, z - d * 0.23, 0.37, 1, 0.35, base), b.box(x + w * 0.31, 3.17, z - d * 0.23, 0.44, 0.14, 0.42, "#65574b"), b.box(x, 0.2, z + d * 0.5 + 0.3, 0.69, 0.16, 0.46, pale);
  }
  let forehouse = new rt(), crewBoard = new CampTimberBatch();
  forehouse.name = "Stone Pass · crew house facade 189", stage2.add(forehouse);
  let bx2 = -45.45, bz = -99.4;
  cabin(crewBoard, bx2, bz, 3.61, 2.43, 0);
  for (let i = 0; i < 9; i++) crewBoard.box(bx2 - 1.7 + i * 0.422, 0.081, bz + 1.22, 0.4, 0.157, 0.225, i % 2 ? "#777265" : "#898171");
  crewBoard.box(bx2, 2.26, bz + 1.242, 1.78, 0.4, 0.112, "#815c3f"), add(forehouse, crewBoard, "Stone Pass · crew house timber and stone foot"), campMinePlaque189(forehouse, "Stone Pass · crew house sign", ["БРИГАДА|ГОРНЫЙ УЧАСТОК", "CREW HOUSE|MINE WORKERS"], bx2, 2.26, bz + 1.304, 1.72, 0.355), campMinePlace189(forehouse, bx2, bz, CAMP_MINE_BUILDINGS189.crew);
  let crewGlow190 = [-0.84, 0.84].map((x) => campWindowGlow190(forehouse, bx2 + x, 1.45, bz + 1.37, 0.39, 0.353));
  cabin(town, -42.2, -91, 2.89, 2.29, 1);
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
  stage3.add(carriage), rod(moving, [0, 0.26, 0], [0, 2.56, 0], 0.081, 0.062, "#788681", 8), moving.box(0, 0.97, 0, 0.43, 0.31, 0.44, "#b49259"), moving.box(0, 1.14, 0, 0.32, 0.062, 0.34, "#d0aa65"), add(carriage, moving, "Mine drill · travelling ram", !1), plant.box(dx2 + 1.01, 0.57, dz - 0.66, 0.7, 0.5, 0.68, ochre), plant.box(dx2 + 1.02, 0.85, dz - 0.66, 0.49, 0.085, 0.58, "#b3975c"), rod(plant, [dx2 + 0.99, 0.62, dz - 0.64], [dx2 + 0.99, 1.52, dz - 0.64], 0.086, 0.07, iron);
  let cz = -95.71, sx2 = -57.1, ex2 = -48.5, track = new CampTimberBatch(), skip = new CampTimberBatch(), body = new CampTimberBatch(), depot = new CampTimberBatch();
  for (let i = 0; i < 23; i++) track.box(-57.4 + i * 0.42, 0.086, cz, 0.105, 0.065, 0.74, board);
  for (let side of [-1, 1]) track.box(-52.8, 0.144, cz + side * 0.252, 9.53, 0.05, 0.07, iron);
  skip.box(0, 0.312, 0, 1.02, 0.112, 0.55, iron);
  let car = new rt(), hopper = new rt(), wheels = [];
  car.add(hopper), stage1.add(car);
  let bas = 0.45;
  for (let x of [-0.34, 0.34]) for (let z of [-0.26, 0.26]) {
    let wb2 = new CampTimberBatch();
    rod(wb2, [0, 0, -0.045], [0, 0, 0.045], 0.123, 0.123, iron, 9), rod(wb2, [0, 0, -0.059], [0, 0, 0.059], 0.051, 0.051, "#b5ab89", 7);
    let wheel = add(car, wb2, "Mine cart wheel", !1);
    wheel.position.set(x, 0.24, z), wheels.push(wheel);
  }
  body.box(0, bas, 0, 0.92, 0.122, 0.47, "#605647");
  for (let side of [-1, 1])
    body.box(0, bas + 0.172, side * 0.242, 0.99, 0.23, 0.072, ochre), body.box(side * 0.465, bas + 0.17, 0, 0.075, 0.235, 0.47, ochre), body.box(0, bas + 0.3, side * 0.25, 1.035, 0.062, 0.075, iron);
  body.box(0, bas + 0.061, 0, 0.72, 0.088, 0.38, "#4d4e43"), add(car, skip, "Mine cart chassis", !1), add(hopper, body, "Mine cart tipping bin", !1);
  let loads = { coal: [], metal: [], iron: [] }, makePacket = (x, z, y, col, dim) => {
    let b = new CampTimberBatch();
    for (let j = 0; j < 4; j++) {
      let u = x + (j % 2 - 0.5) * dim * 0.36, v = z + (Math.floor(j / 2) - 0.5) * dim * 0.3, d = dim * (0.19 + 0.13 * r()), a = [u - d, y, v], c = [u + d * 0.81, y, v - d * 0.79], e = [u + d * 0.43, y, v + d * 0.94], top = [u + d * 0.03, y + d * (0.67 + 0.45 * r()), v + d * 0.13];
      b.face(a, c, top, col[0], 0.89 + r() * 0.12), b.face(c, e, top, col[1]), b.face(e, a, top, col[2]);
    }
    return b;
  }, minerals = { coal: ["#343936", "#50534a", "#282d2a"], metal: ["#897951", "#c6a962", "#6b624d"], iron: ["#915b48", "#ac7662", "#594a46"] };
  for (let key of ["coal", "metal", "iron"]) {
    let d = key === "coal" ? -1 : key === "iron" ? 0 : 1;
    for (let i = 0; i < 3; i++)
      loads[key].push(add(hopper, makePacket(d * 0.21 + i % 2 * 0.128, (i - 1) * 0.095, bas + 0.12 + i * 0.018, minerals[key], 0.38), "Ore cart cargo " + key, !1));
  }
  let piles = {};
  for (let [i, key] of ["coal", "metal", "iron"].entries()) {
    let x = ex2 - 0.68 + i * 1.34, z = cz - 1;
    depot.box(x, 0.138, z, 1.29, 0.19, 0.92, board), depot.box(x, 0.33, z - 0.48, 1.29, 0.43, 0.13, board);
    for (let e of [-0.62, 0.62]) depot.box(x + e, 0.294, z, 0.135, 0.39, 0.94, iron);
    depot.box(x, 0.38, z - 0.547, 0.36, 0.14, 0.018, key === "coal" ? "#343c37" : key === "iron" ? "#a26047" : "#be9a4d"), piles[key] = add(stage1, makePacket(x, z, 0.237, minerals[key], 0.78), "Mine receiving bay " + key, !1);
  }
  add(stage1, track, "Mine tram rails", !1), add(stage1, depot, "Coal and precious ore receiving bays", !1);
  let rotor = new CampTimberBatch();
  rod(rotor, [0, -0.21, 0], [0, 0.31, 0], 0.157, 0.102, "#6f817b", 10);
  for (let j = 0; j < 15; j++) {
    let a = j * 0.63, x = Math.cos(a), z = Math.sin(a), y = -0.235 + j * 0.042;
    rod(rotor, [x * 0.031, y, z * 0.031], [x * 0.205, y + 0.055, z * 0.205], 0.045, 0.018, j % 2 ? "#9a9e89" : iron, 5);
  }
  let bit = add(carriage, rotor, "Mine drill · spiral bit", !1);
  bit.position.y = 0.14;
  let placard = new CampTimberBatch();
  placard.box(-53.9, 2.99, -95, 0.18, 0.37, 1.4, "#78563a"), placard.box(-53.79, 2.99, -95, 0.042, 0.24, 1.18, "#a88154");
  for (let y of [2.85, 3.14]) placard.box(-53.77, y, -95, 0.029, 0.038, 1.29, "#c3a270");
  for (let z of [-95.57, -94.43]) placard.box(-53.76, 2.985, z, 0.033, 0.08, 0.08, "#4a4942");
  add(stage1, placard, "Mine entrance · heavy lintel and carved sign");
  let header189 = campMinePlaque189(stage1, "Stone Pass · portal name", ["КАМЕННЫЙ|ПЕРЕВАЛ", "STONE|PASS"], -53.745, 2.99, -95, 1.16, 0.247);
  header189.rotation.y = Math.PI / 2, campMineHazardPost189(stage1, -51.17, -93.71, 1.15, ["ОСТОРОЖНО|ВАГОНЕТКИ", "CAUTION|ORE CARTS"], "Stone Pass · tram warning");
  let mineLamps = campMineLightArt190(stage, root), yardGlow192 = { value: new te(0, 0) };
  function surface(mesh, mode) {
    let mat = mesh.material;
    mat.customProgramCacheKey = () => `ore192-${mode}`, mat.onBeforeCompile = (program) => {
      program.uniforms.yardGlow192 = yardGlow192, program.uniforms.mineBounce191 = mineLamps.bounce, program.uniforms.mineFill191 = mineLamps.mineFill, program.vertexShader = program.vertexShader.replace("#include <common>", `#include <common>
varying vec3 oreP188;`).replace("#include <begin_vertex>", `#include <begin_vertex>
oreP188=(modelMatrix*vec4(position,1.0)).xyz;`), program.fragmentShader = program.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 oreP188;
uniform vec2 mineBounce191;uniform float mineFill191;
${mode === "floor" ? campYardPools192 : ""}
float oreHash188(vec3 p){p=fract(p*.3183099+.071);p*=16.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float oreNoise188(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(oreHash188(i),oreHash188(i+vec3(1,0,0)),f.x),mix(oreHash188(i+vec3(0,1,0)),oreHash188(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(oreHash188(i+vec3(0,0,1)),oreHash188(i+vec3(1,0,1)),f.x),mix(oreHash188(i+vec3(0,1,1)),oreHash188(i+vec3(1,1,1)),f.x),f.y),f.z);}
`).replace("#include <color_fragment>", `#include <color_fragment>
vec3 p188=oreP188;
float n188=oreNoise188(p188*1.28),fleck188=oreNoise188(p188*14.5);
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
` : `
 float fold188=p188.y+.135*p188.x-.094*p188.z+.84*oreNoise188(p188*.51);
 float bed188=fract(fold188*1.34);
 float seam188=smoothstep(.00,.065,bed188)*(1.-smoothstep(.07,.22,bed188));
 float calcite188=smoothstep(.024,.073,abs(bed188-.11));
 float quartz188=(1.-calcite188)*smoothstep(.52,.77,n188);
 float joint188=abs(fract((p188.x*.63-p188.z*.38+p188.y*.22+n188*.58)*1.52)-.50);
 float crevice188=(1.-smoothstep(.016,.061,joint188))*smoothstep(.24,.61,n188);
 diffuseColor.rgb*=.71+.34*n188+.18*fleck188-.19*seam188-.30*crevice188;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.30,1.16,.82),quartz188*.86);
 ${mode === "cliff" ? `
 float moss188=(1.-smoothstep(.06,1.28,p188.y))*smoothstep(.43,.72,n188+.27*fleck188);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.123,.151,.069),moss188*.62);` : `
 float damp188=smoothstep(.34,.74,n188)*(.22+.78*seam188);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.91,1.00),damp188*.61);`}
`}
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
 ${mode === "floor" ? "outgoingLight+=yardLight192(oreP188,diffuseColor.rgb);" : ""}
 #include <opaque_fragment>
`);
    };
  }
  surface(add(root, ground, "Ore Ridge · connected woodland floor", !1), "floor"), surface(add(root, stone, "Ore Ridge · cliffs, scree and open portal"), "cliff"), surface(add(root, inside, "Ore Ridge · hollow tunnel", !1), "inside"), add(stage1, timber, "Mine · timber supports and stores"), add(stage2, town, "Miners’ settlement · bunkhouse and depot"), add(stage3, plant, "Mine · derrick and motor"), stage.scene.add(root);
  let clock = 0, crew193 = campMineCrewArt193(stage, root), yard = campMineYardArt187(stage, root, yardGlow192), fx2 = campMineFx186(stage, root, dx2, dz, ex2, cz), calm = matchMedia("(prefers-reduced-motion: reduce)");
  function update(state, dt = 0) {
    let p = Number(state?.phase || 0), build = state?.building;
    for (let i = 0; i < phaseArt193.length; i++) {
      let g3 = phaseArt193[i], built = p > i, progress = !built && build?.phase === i + 1 && build.total ? Math.max(0, Math.min(1, 1 - build.left / build.total)) : 0;
      g3.visible = built || progress > 0.1;
      let rise = campMineCurve186((progress - 0.1) / 0.89), height = i === 2 ? 0.68 : 1;
      g3.scale.y = height * (built || calm.matches ? 1 : 0.16 + 0.84 * rise), g3.position.y = built || calm.matches ? 0 : -0.16 * (1 - rise);
    }
    car.visible = p >= 1;
    let workers = Array.isArray(state?.miners) ? state.miners.length : Number(state?.miners || 0), drive = p >= 3 && workers > 0 && CampMine184.working(state);
    drive && (clock += Math.max(0, Math.min(0.1, Number(dt) || 0)));
    let drill = clock % 2.4 / 2.4, stroke = drive ? 0.44 - (0.44 - 0.083) * campMineCurve186((drill - 0.14) / 0.29) * (1 - campMineCurve186((drill - 0.63) / 0.28)) : 0.44, shiver = drive && !calm.matches && drill > 0.43 && drill < 0.63 ? 8e-3 * Math.sin(clock * 79) : 0;
    carriage.position.set(dx2 + shiver, 0.48 + stroke, dz), bit.rotation.y = clock * 9.1;
    let h = state?.haul ?? CampMineHaul185.fresh(), pr2 = CampMineHaul185.progress(h);
    car.position.set(sx2 + (ex2 - sx2) * pr2, 0, cz);
    for (let wheel of wheels) wheel.rotation.z = -pr2 * (ex2 - sx2) / 0.123;
    let tip = h.at === "dock" ? Math.sin(Math.min(1, h.seconds / 1.05) * Math.PI * 0.55) : h.at === "back" ? Math.max(0, 1 - h.seconds / 0.55) : 0;
    hopper.rotation.x = -tip * 0.82, hopper.position.y = tip * 0.19;
    for (let key of ["coal", "metal", "iron"])
      loads[key].forEach((mesh, i) => {
        mesh.visible = i * 2 < h[key] && (h.at !== "dock" || h.seconds < 0.46 + i * 0.065);
      }), piles[key].visible = h.store[key] > 0, piles[key].position.y = Math.min(0.21, h.store[key] * 8e-3);
    let night = stage.night190 ?? 0;
    yard.update(state, night, dt), crew193.update(state, dt), mineLamps.update(state, night);
    for (let f of crewGlow190) f(night);
    fx2.tick(state, dt, drill, drive);
  }
  return update({}), { root, update, car, hopper, bit, carriage, fx: fx2, yard, mineLamps, crew193 };
}
var campMineIcon184 = '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d="M4 39 10 21 17 9 27 5 37 14 44 39Z" fill="#677469" stroke="#a9aa81" stroke-width="2"/><path d="m10 21 10-3 7-13-10 4zm19-2 8-5 7 25-6-7z" fill="#84957a"/><path d="M13 39V31a11 11 0 0 1 22 0v8" fill="#28342a" stroke="#cdab72" stroke-width="4"/><path d="M11 39h26l5 4H6z" fill="#a7804b"/><path d="M26 36l4-7 3 2-2 6z" fill="#d8b56a"/></svg>', CAMP_MINE_OFFICE184 = { x: -50.5, z: -95 }, CAMP_MINE_DIG184 = { x: -57.5, z: -95 }, CAMP_MINE_ZONE184 = { id: "mine184-yard", x0: -54.75, x1: -32.65, z0: -105, z1: -82 }, CAMP_MINE_ADIT184 = { id: "mine184-adit", x0: -59.7, x1: -53.6, z0: -96.24, z1: -93.76 };
function campMineGround184(g) {
  let w = g.world, s = g.mine184, unlocked = !!s && CampMine184.ready(g);
  if (!w || !s) return;
  let mask = unlocked ? s.phase > 0 ? 3 + 4 * s.phase + 16 * (s.yard?.level || 0) : 1 : 0;
  if (w.mineMask184 === mask) return;
  w.mineMask184 = mask;
  for (let [bit, area] of [[1, CAMP_MINE_ZONE184], [2, CAMP_MINE_ADIT184]]) {
    let i = w.areas.findIndex((a) => a.id === area.id);
    mask & bit ? i < 0 && w.areas.push({ ...area }) : i >= 0 && w.areas.splice(i, 1);
  }
  for (let i = w.obstacles.length - 1; i >= 0; i--) w.obstacles[i].mine184 && w.obstacles.splice(i, 1);
  let place189 = (k, r, step) => {
    let a = CAMP_MINE_BUILDINGS189[k], co2 = Math.cos(a.yaw), si2 = Math.sin(a.yaw);
    for (let u of [-step, 0, step]) w.addObstacle({ x: a.x + co2 * u, z: a.z - si2 * u, r, mine184: !0 });
  };
  if (unlocked && s.phase >= 2) {
    place189("crew", 1.03, 0.91);
    for (let [x, z, r] of [[-42.2, -91, 1.02], [-41.51, -91, 0.91], [-42.89, -91, 0.91]]) w.addObstacle({ x, z, r, mine184: !0 });
  }
  unlocked && s.phase >= 3 && w.addObstacle({ x: -59.59, z: -95.06, r: 0.56, mine184: !0 }), unlocked && s.yard?.level && place189("warehouse", 1.02, 1.17), unlocked && s.yard?.level >= 2 && w.addObstacle({ x: -37.46, z: -100.1, r: 0.72, mine184: !0 }), unlocked && s.yard?.level >= 3 && w.addObstacle({ x: -35.31, z: -100.1, r: 0.72, mine184: !0 }), w.contactCache = null, w.meadowRails = null, g.workers && (g.workers.estateNavKey = null);
}
